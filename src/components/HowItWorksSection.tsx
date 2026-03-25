import { Target, Award, Briefcase, Rocket, ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    icon: Target,
    step: "01",
    title: "Prove Your Strategy",
    description:
      "Demonstrate your edge in the markets. Show us your risk management skills and consistent execution. This is where future fund managers separate themselves.",
    color: "primary",
  },
  {
    icon: Award,
    step: "02",
    title: "Build Your Track Record",
    description:
      "Every successful hedge fund manager has a verified track record. Build yours here with documented, auditable performance data.",
    color: "accent",
  },
  {
    icon: Briefcase,
    step: "03",
    title: "Manage Real Capital",
    description:
      "Graduate to managing significant capital with up to 90% profit split. This is your first step toward institutional-level trading.",
    color: "primary",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Scale to Institutional",
    description:
      "Top performers unlock access to larger capital pools and potential introductions to institutional investors. Your hedge fund journey accelerates here.",
    color: "accent",
  },
];

export const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Animated background lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent"
          animate={{ y: ["-100%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent"
          animate={{ y: ["100%", "-100%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            Your Career Milestones
          </motion.span>
          <motion.h2 
            className="font-display text-3xl lg:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            The Path to <span className="gradient-text">Hedge Fund Manager</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Every successful fund manager started somewhere. Follow these career milestones 
            to transform from retail trader to professional capital manager.
          </motion.p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="relative group"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 + index * 0.15 }}
            >
              <motion.div 
                className="glass-card p-6 lg:p-8 h-full transition-all duration-300 overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                  borderColor: "hsla(var(--primary), 0.3)",
                }}
              >
                {/* Step number */}
                <motion.div 
                  className="mb-4"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.15, type: "spring" }}
                >
                  <span
                    className={`text-5xl font-display font-bold opacity-20 ${
                      step.color === "accent" ? "gradient-text-accent" : "gradient-text"
                    }`}
                  >
                    {step.step}
                  </span>
                </motion.div>

                <div>
                  <motion.div
                    className={`feature-icon mb-4 ${
                      step.color === "accent" ? "bg-accent/10 text-accent" : ""
                    }`}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <step.icon className="w-6 h-6" />
                  </motion.div>

                  <h3 className="font-display text-lg lg:text-xl font-bold mb-2 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
