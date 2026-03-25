import { Check, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { redirectToCheckout, STRIPE_PRICE_IDS } from "@/lib/stripe";
import { useToast } from "@/hooks/use-toast";

const accounts = [
  {
    name: "Emerging Manager",
    price: "$99",
    capital: "$10,000",
    priceId: STRIPE_PRICE_IDS.starter,
    features: [
      "10% Profit Target",
      "10% Max Drawdown",
      "5% Daily Loss Limit",
      "No Minimum Trading Days",
      "80% Profit Split",
      "MT4 & MT5 Access",
    ],
    popular: false,
    stage: "Entry Level",
  },
  {
    name: "Rising Manager",
    price: "$299",
    capital: "$50,000",
    priceId: STRIPE_PRICE_IDS.standard,
    features: [
      "10% Profit Target",
      "10% Max Drawdown",
      "5% Daily Loss Limit",
      "No Minimum Trading Days",
      "85% Profit Split",
      "All Platforms Access",
    ],
    popular: true,
    stage: "Growth Stage",
  },
];

export const AccountsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [loadingIndex, setLoadingIndex] = useState<number | null>(null);
  const { user, signInWithGoogle } = useAuth();
  const { toast } = useToast();

  const handleGetStarted = async (priceId: string, accountName: string, index: number) => {
    // Check if user is authenticated
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in with Google to purchase an account.",
        variant: "default",
      });
      // Trigger sign in
      try {
        await signInWithGoogle();
        // After sign in, user can click again
        toast({
          title: "Signed in successfully",
          description: "You can now proceed with your purchase.",
        });
      } catch (error) {
        toast({
          title: "Sign in failed",
          description: "Please try again.",
          variant: "destructive",
        });
      }
      return;
    }

    // Start checkout process
    setLoadingIndex(index);
    
    try {
      await redirectToCheckout({
        priceId,
        userId: user.uid,
        userEmail: user.email || "",
      });
    } catch (error) {
      console.error("Checkout error:", error);
      toast({
        title: "Checkout failed",
        description: error instanceof Error ? error.message : "An error occurred. Please try again.",
        variant: "destructive",
      });
      setLoadingIndex(null);
    }
  };

  return (
    <section id="accounts" className="py-20 lg:py-32 bg-card relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--primary) / 0.05), transparent 70%)",
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            Choose Your Starting Point
          </motion.span>
          <motion.h2 
            className="font-display text-3xl lg:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Begin Your <span className="gradient-text-accent">Management Career</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Choose the capital level that matches your experience. 
            Every hedge fund manager started with their first account.
          </motion.p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {accounts.map((account, index) => (
            <motion.div
              key={index}
              className={`glass-card p-6 lg:p-8 relative ${
                account.popular ? "border-primary" : ""
              }`}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={{ 
                scale: 1.05,
                boxShadow: account.popular 
                  ? "0 0 60px hsla(187, 100%, 50%, 0.3)"
                  : "0 0 40px hsla(187, 100%, 50%, 0.15)",
              }}
            >
              {account.popular && (
                <motion.div 
                  className="absolute -top-3 left-1/2 -translate-x-1/2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <motion.span 
                    className="px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full uppercase tracking-wide flex items-center gap-1"
                    animate={{ 
                      boxShadow: ["0 0 10px hsla(187, 100%, 50%, 0.3)", "0 0 20px hsla(187, 100%, 50%, 0.5)", "0 0 10px hsla(187, 100%, 50%, 0.3)"]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </motion.span>
                </motion.div>
              )}

              <div className="text-center mb-6">
                <span className="text-xs text-accent/80 uppercase tracking-wider font-medium">
                  {(account as any).stage || ""}
                </span>
                <h3 className="font-display text-xl font-bold text-foreground mb-2 mt-1">
                  {account.name}
                </h3>
                <motion.p 
                  className="text-4xl font-display font-bold gradient-text mb-1"
                  animate={hoveredIndex === index ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {account.capital}
                </motion.p>
                <p className="text-muted-foreground text-sm">Capital Under Management</p>
              </div>

              <div className="text-center mb-6 pb-6 border-b border-border">
                <span className="text-3xl font-display font-bold text-foreground">
                  {account.price}
                </span>
                <span className="text-muted-foreground"> one-time</span>
              </div>

              <ul className="space-y-3 mb-8">
                {account.features.map((feature, i) => (
                  <motion.li 
                    key={i} 
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.8 + i * 0.05 }}
                  >
                    <motion.div 
                      className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"
                      whileHover={{ scale: 1.2, backgroundColor: "hsla(var(--primary), 0.4)" }}
                    >
                      <Check className="w-3 h-3 text-primary" />
                    </motion.div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant={account.popular ? "hero" : "outline"}
                  className="w-full"
                  onClick={() => handleGetStarted(account.priceId, account.name, index)}
                  disabled={loadingIndex !== null}
                >
                  {loadingIndex === index ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Get Started"
                  )}
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 1 }}
        >
          <p className="text-muted-foreground">
            All tiers include free retry • Scale up as you prove yourself •{" "}
            <span className="text-primary">Your track record follows you</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};
