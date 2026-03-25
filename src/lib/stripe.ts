import { loadStripe, Stripe } from "@stripe/stripe-js";

// Initialize Stripe with publishable key
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

let stripePromise: Promise<Stripe | null> | null = null;

export const getStripe = () => {
  if (!stripePromise && stripePublishableKey) {
    stripePromise = loadStripe(stripePublishableKey);
  }
  return stripePromise;
};

// Cloud Functions URL - update this after deployment
// For local development, use Firebase emulator URL
// For production, use your deployed function URL
const FUNCTIONS_BASE_URL = import.meta.env.VITE_FIREBASE_FUNCTIONS_URL || 
  "https://us-central1-xaura-evaluation.cloudfunctions.net";

export interface CheckoutParams {
  priceId: string;
  userId: string;
  userEmail: string;
}

export interface CheckoutResponse {
  sessionId: string;
  url: string;
}

/**
 * Creates a checkout session and redirects to Stripe Checkout
 */
export async function redirectToCheckout({
  priceId,
  userId,
  userEmail,
}: CheckoutParams): Promise<void> {
  try {
    // Call the Cloud Function to create a checkout session
    const response = await fetch(`${FUNCTIONS_BASE_URL}/createCheckoutSession`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        priceId,
        userId,
        userEmail,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to create checkout session");
    }

    const data: CheckoutResponse = await response.json();

    // Redirect to Stripe Checkout
    if (data.url) {
      window.location.href = data.url;
    } else {
      // Fallback: use Stripe.js redirect
      const stripe = await getStripe();
      if (stripe && data.sessionId) {
        const { error } = await stripe.redirectToCheckout({
          sessionId: data.sessionId,
        });
        if (error) {
          throw new Error(error.message);
        }
      }
    }
  } catch (error) {
    console.error("Checkout error:", error);
    throw error;
  }
}

/**
 * Retrieves checkout session details (for success page)
 */
export async function getCheckoutSession(sessionId: string): Promise<{
  customerEmail: string;
  paymentStatus: string;
  amountTotal: number;
}> {
  // Note: You may want to create another Cloud Function to retrieve session details
  // For now, we'll just return basic info parsed from the URL
  return {
    customerEmail: "",
    paymentStatus: "complete",
    amountTotal: 0,
  };
}

// Price IDs for each account tier
// IMPORTANT: Replace these with your actual Stripe Price IDs after creating products
export const STRIPE_PRICE_IDS = {
  starter: "price_1SveV7JxLdt8Yw9exgitgfth",
  standard: "price_1SvebwJxLdt8Yw9e4yhzVxq7",
} as const;

export type AccountTier = keyof typeof STRIPE_PRICE_IDS;
