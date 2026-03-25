import { Briefcase, TrendingUp, Award } from "lucide-react";
import { motion } from "framer-motion";
import { FloatingElement } from "./AnimatedSection";
import { LevelProgression } from "./LevelProgression";

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-gradient overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <motion.div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
        animate={{
          backgroundPosition: ["0px 0px", "50px 50px"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 pt-24 lg:pt-32 pb-20 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-10">
          {/* Title & intro */}
          <motion.div
            className="space-y-6 max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Briefcase className="w-4 h-4 text-accent" />
              </motion.div>
              <span className="text-sm font-medium text-accent">
                Start Your Management Career
              </span>
            </motion.div>

            <motion.h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              A Journey to{" "}
              <motion.span
                className="gradient-text-accent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                managing real money
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Turn your trading skill into a real, professional track record. Prove your
              edge, earn funding, and step onto a path that feels like a video-game skill
              tree – only this one manages real capital.
            </motion.p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            {[
              { value: "500+", label: "traders trained" },
              { value: "$15M+", label: "paid out to trainees" },
              {
                value: "45 Days",
                label: "from signup to first payout",
                isAccent: true,
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <p
                  className={`text-2xl lg:text-3xl font-display font-bold ${
                    stat.isAccent ? "text-accent" : "text-foreground"
                  }`}
                >
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Training journey / horizontal skill tree */}
          <motion.div
            className="w-full pt-4 space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.5 }}
          >
            <p className="career-badge mx-auto inline-flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Training to level up
            </p>
            <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
              Progress through each tier like a quest line. Every level unlocks more
              capital, more responsibility, and a clearer path to managing institutional
              money.
            </p>
            <LevelProgression />
          </motion.div>

          {/* Floating elements around the skill tree */}
          <div className="relative w-full pointer-events-none">
            <FloatingElement
              duration={3}
              distance={10}
              className="hidden lg:block absolute -top-12 -right-6"
            >
              <motion.div
                className="w-20 h-20 rounded-xl glass-card flex items-center justify-center"
                whileHover={{ rotate: 15 }}
              >
                <TrendingUp className="w-8 h-8 text-green-400" />
              </motion.div>
            </FloatingElement>

            <FloatingElement
              duration={4}
              distance={12}
              className="hidden lg:block absolute -bottom-10 -left-4"
            >
              <motion.div
                className="w-16 h-16 rounded-xl glass-card flex items-center justify-center"
                whileHover={{ rotate: -15 }}
              >
                <Award className="w-6 h-6 text-accent" />
              </motion.div>
            </FloatingElement>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-primary"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};
