import { Users, DollarSign, Globe, Award } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const stats = [
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Funded Managers",
    description: "Traders on their career path",
  },
  {
    icon: DollarSign,
    value: 15,
    prefix: "$",
    suffix: "M+",
    label: "Capital Managed",
    description: "Earned by our managers",
  },
  {
    icon: Globe,
    value: 45,
    suffix: " Days",
    label: "Avg. First Payout",
    description: "Time to start earning",
  },
  {
    icon: Award,
    value: 12,
    suffix: "+",
    label: "Institutional Graduates",
    description: "Now managing hedge funds",
  },
];

const CountUp = ({ end, duration = 2, prefix = "", suffix = "" }: { 
  end: number; 
  duration?: number;
  prefix?: string;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};

export const StatsSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-16 lg:py-24 bg-card border-y border-border relative overflow-hidden">
      {/* Background animation */}
      <motion.div 
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.1), transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={containerRef}>
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card group cursor-pointer"
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.9 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    ease: [0.25, 0.4, 0.25, 1],
                  },
                },
              }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 40px hsla(187, 100%, 50%, 0.15)",
              }}
            >
              <motion.div 
                className="feature-icon mx-auto mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <stat.icon className="w-6 h-6" />
              </motion.div>
              <p className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-1">
                <CountUp 
                  end={stat.value} 
                  prefix={stat.prefix} 
                  suffix={stat.suffix}
                />
              </p>
              <p className="text-foreground font-medium mb-1">{stat.label}</p>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
