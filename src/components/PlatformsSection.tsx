import { Monitor, Smartphone, BarChart3, Zap } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const platforms = [
  {
    name: "MetaTrader 4",
    description: "The industry standard for forex trading with powerful charting and automated trading capabilities.",
    icon: Monitor,
  },
  {
    name: "MetaTrader 5",
    description: "Advanced multi-asset platform with enhanced features, more timeframes, and improved execution.",
    icon: BarChart3,
  },
  {
    name: "cTrader",
    description: "Modern platform designed for serious traders with intuitive interface and advanced order types.",
    icon: Zap,
  },
  {
    name: "DXtrade",
    description: "Web-based platform accessible from any device with no downloads required.",
    icon: Smartphone,
  },
];

export const PlatformsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="platforms" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div>
              <motion.span 
                className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                Trading Platforms
              </motion.span>
              <motion.h2 
                className="font-display text-3xl lg:text-5xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                Trade on Your <span className="gradient-text">Favorite Platform</span>
              </motion.h2>
              <motion.p 
                className="text-lg text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                We support all major trading platforms so you can trade with the tools you already know and love. 
                Switch between platforms anytime.
              </motion.p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {platforms.map((platform, index) => (
                <motion.div
                  key={index}
                  className="glass-card p-5 group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: "hsla(var(--primary), 0.3)",
                  }}
                >
                  <motion.div 
                    className="feature-icon mb-4"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <platform.icon className="w-5 h-5" />
                  </motion.div>
                  <h3 className="font-display font-bold text-foreground mb-2">
                    {platform.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {platform.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <motion.div 
              className="glass-card p-8 lg:p-12"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-destructive"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-accent"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  />
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-primary"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  />
                  <span className="text-sm text-muted-foreground ml-4">Trading Terminal</span>
                </div>

                {/* Mock trading chart */}
                <div className="h-48 lg:h-64 rounded-lg bg-secondary/50 relative overflow-hidden">
                  <motion.svg 
                    className="w-full h-full" 
                    viewBox="0 0 400 200" 
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M0,150 Q50,120 100,130 T200,80 T300,100 T400,60 L400,200 L0,200 Z"
                      fill="url(#chartGradient)"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ duration: 1, delay: 0.8 }}
                    />
                    <motion.path
                      d="M0,150 Q50,120 100,130 T200,80 T300,100 T400,60"
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={isInView ? { pathLength: 1 } : {}}
                      transition={{ duration: 2, delay: 0.5 }}
                    />
                  </motion.svg>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-muted-foreground">
                    <span>EUR/USD</span>
                    <motion.span 
                      className="text-primary font-medium"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      +2.34%
                    </motion.span>
                  </div>
                </div>

                {/* Mock stats row */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Open P&L", value: "+$1,247", color: "text-primary" },
                    { label: "Win Rate", value: "67%", color: "text-foreground" },
                    { label: "Trades", value: "24", color: "text-foreground" },
                  ].map((stat, index) => (
                    <motion.div 
                      key={index}
                      className="text-center p-3 rounded-lg bg-secondary/50"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                      <p className={`text-lg font-display font-bold ${stat.color}`}>{stat.value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating badge */}
            <motion.div 
              className="absolute -top-4 -left-4 px-4 py-2 rounded-lg glass-card"
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1.2, type: "spring" }}
              whileHover={{ scale: 1.1 }}
            >
              <motion.span 
                className="text-sm font-medium text-primary flex items-center gap-2"
                animate={{ opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Live Data
              </motion.span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
