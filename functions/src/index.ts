import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import Stripe from "stripe";
import cors from "cors";

// Initialize Firebase Admin
admin.initializeApp();
const db = admin.firestore();

// Initialize Stripe with secret key from environment
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
});

// CORS middleware
const corsHandler = cors({ origin: true });

// Product metadata mapping (matches frontend account data)
const productMetadata: Record<string, {
  name: string;
  capital: string;
  profitSplit: string;
  maxDrawdown: string;
}> = {
  // Starter - $99
  "price_1SveV7JxLdt8Yw9exgitgfth": {
    name: "Starter",
    capital: "$10,000",
    profitSplit: "80%",
    maxDrawdown: "10%",
  },
  // Standard - $299
  "price_1SvebwJxLdt8Yw9e4yhzVxq7": {
    name: "Standard",
    capital: "$50,000",
    profitSplit: "85%",
    maxDrawdown: "10%",
  },
};

/**
 * Creates a Stripe Checkout Session for the given price
 * Called from the frontend when user clicks "Get Started"
 */
export const createCheckoutSession = functions
  .runWith({ secrets: ["STRIPE_SECRET_KEY"] })
  .https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    // Only allow POST requests
    if (req.method !== "POST") {
      res.status(405).json({ error: "Method not allowed" });
      return;
    }

    try {
      const { priceId, userId, userEmail } = req.body;

      // Validate required fields
      if (!priceId || !userId || !userEmail) {
        res.status(400).json({ 
          error: "Missing required fields: priceId, userId, userEmail" 
        });
        return;
      }

      // Get the base URL from the request or use default
      const origin = req.headers.origin || "http://localhost:8080";

      // Create Stripe Checkout Session
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        // Use subscription mode because Stripe prices are recurring
        mode: "subscription",
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/checkout/cancel`,
        customer_email: userEmail,
        client_reference_id: userId,
        metadata: {
          userId: userId,
          priceId: priceId,
        },
      });

      res.status(200).json({ 
        sessionId: session.id,
        url: session.url 
      });
    } catch (error) {
      console.error("Error creating checkout session:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });
});

/**
 * Stripe Webhook Handler
 * Processes payment events from Stripe (e.g., checkout.session.completed)
 */
export const stripeWebhook = functions
  .runWith({ secrets: ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET"] })
  .https.onRequest(async (req, res) => {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  
  if (!webhookSecret) {
    console.error("Stripe webhook secret not configured");
    res.status(500).send("Webhook secret not configured");
    return;
  }

  const sig = req.headers["stripe-signature"];
  
  if (!sig) {
    console.error("No Stripe signature found in request");
    res.status(400).send("No signature");
    return;
  }

  let event: Stripe.Event;

  try {
    // Verify the webhook signature
    event = stripe.webhooks.constructEvent(
      req.rawBody,
      sig,
      webhookSecret
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    res.status(400).send(`Webhook Error: ${err instanceof Error ? err.message : "Unknown error"}`);
    return;
  }

  // Handle the event
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      await handleCheckoutSessionCompleted(session);
      break;
    }
    
    case "payment_intent.payment_failed": {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log("Payment failed:", paymentIntent.id);
      // You could notify the user or log this for analysis
      break;
    }

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  res.status(200).json({ received: true });
});

/**
 * Handle successful checkout session
 * Creates purchase record and updates user document
 */
async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  const userId = session.client_reference_id;
  const priceId = session.metadata?.priceId;
  
  if (!userId || !priceId) {
    console.error("Missing userId or priceId in session metadata");
    return;
  }

  // Get product metadata
  const product = productMetadata[priceId] || {
    name: "Unknown Product",
    capital: "N/A",
    profitSplit: "N/A",
    maxDrawdown: "N/A",
  };

  // Create purchase record
  const purchaseData = {
    userId: userId,
    userEmail: session.customer_email || "",
    productName: product.name,
    priceId: priceId,
    amount: session.amount_total ? session.amount_total / 100 : 0,
    currency: session.currency || "usd",
    stripeSessionId: session.id,
    stripePaymentIntentId: session.payment_intent as string,
    status: "completed",
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    metadata: {
      capital: product.capital,
      profitSplit: product.profitSplit,
      maxDrawdown: product.maxDrawdown,
    },
  };

  try {
    // Add purchase to purchases collection
    const purchaseRef = await db.collection("purchases").add(purchaseData);
    console.log("Purchase recorded:", purchaseRef.id);

    // Update user document with purchase reference
    const userRef = db.collection("users").doc(userId);
    await userRef.update({
      purchases: admin.firestore.FieldValue.arrayUnion(purchaseRef.id),
      activeAccount: product.name,
      lastPurchaseAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    console.log("User document updated:", userId);
  } catch (error) {
    console.error("Error recording purchase:", error);
    throw error;
  }
}
