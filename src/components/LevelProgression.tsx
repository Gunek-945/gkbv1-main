import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sprout, TrendingUp, Shield, Crown } from "lucide-react";

type LevelId = "novice" | "apprentice" | "journeyman" | "adept" | "expert";

interface Level {
  id: LevelId;
  name: string;
  subtitle: string;
  description?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
  glowColor: string;
}

const levels: Level[] = [
  {
    id: "novice",
    name: "Novice Trader",
    subtitle: "Level 1",
    description: "Explore our trading platform",
    icon: Compass,
    color: "from-cyan-400 to-blue-500",
    glowColor: "hsla(187, 100%, 50%, VAR)",
  },
  {
    id: "apprentice",
    name: "Apprentice Trader",
    subtitle: "Level 2",
    description: "We fund you <US$50K",
    icon: Sprout,
    color: "from-emerald-400 to-cyan-500",
    glowColor: "hsla(160, 80%, 50%, VAR)",
  },
  {
    id: "journeyman",
    name: "Journeyman Trader",
    subtitle: "Level 3",
    description: "We fund you with higher capital as you prove consistency",
    icon: TrendingUp,
    color: "from-blue-400 to-indigo-500",
    glowColor: "hsla(220, 80%, 55%, VAR)",
  },
  {
    id: "adept",
    name: "Adept Trader",
    subtitle: "Level 4",
    description: undefined,
    icon: Shield,
    color: "from-violet-400 to-purple-500",
    glowColor: "hsla(270, 70%, 55%, VAR)",
  },
  {
    id: "expert",
    name: "Expert Trader",
    subtitle: "Level 5 — Professional",
    description: "Manage institutional money Capital",
    icon: Crown,
    color: "from-amber-400 to-yellow-500",
    glowColor: "hsla(45, 93%, 58%, VAR)",
  },
];

const currentLevelId: LevelId = "novice";

export const LevelProgression = () => {
  const [hoveredId, setHoveredId] = useState<LevelId | null>(null);
  const currentIndex = levels.findIndex((l) => l.id === currentLevelId);
  const hoveredIndex = hoveredId
    ? levels.findIndex((l) => l.id === hoveredId)
    : -1;

  return (
    <div className="relative w-full mt-8 pb-4">
      {/* SVG connector lines behind everything */}
      <svg
        className="timeline-svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="glow-dim">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-bright">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(187 100% 50%)" />
            <stop offset="50%" stopColor="hsl(220 80% 55%)" />
            <stop offset="100%" stopColor="hsl(45 93% 58%)" />
          </linearGradient>
        </defs>

        {/* Background dim line spanning full width */}
        <line
          x1="10%"
          y1="50%"
          x2="90%"
          y2="50%"
          stroke="url(#lineGrad)"
          strokeWidth="2"
          strokeOpacity="0.15"
          filter="url(#glow-dim)"
        />

        {/* Completed / progress line */}
        <line
          x1="10%"
          y1="50%"
          x2={`${10 + (currentIndex / (levels.length - 1)) * 80}%`}
          y2="50%"
          stroke="url(#lineGrad)"
          strokeWidth="3"
          strokeOpacity="0.7"
          filter="url(#glow-bright)"
          className="timeline-progress-line"
        />

        {/* Animated energy pulse traveling along the line */}
        <line
          x1="10%"
          y1="50%"
          x2="90%"
          y2="50%"
          stroke="url(#lineGrad)"
          strokeWidth="2"
          strokeDasharray="8 24"
          strokeOpacity="0.5"
          filter="url(#glow-dim)"
          className="timeline-energy-dash"
        />

        {/* Segment highlights on hover */}
        {levels.map((_, i) => {
          if (i === levels.length - 1) return null;
          const x1Pct = 10 + (i / (levels.length - 1)) * 80;
          const x2Pct = 10 + ((i + 1) / (levels.length - 1)) * 80;
          const isNearHover =
            hoveredIndex >= 0 && (i === hoveredIndex || i === hoveredIndex - 1);
          return (
            <line
              key={`seg-${i}`}
              x1={`${x1Pct}%`}
              y1="50%"
              x2={`${x2Pct}%`}
              y2="50%"
              stroke="url(#lineGrad)"
              strokeWidth={isNearHover ? "4" : "0"}
              strokeOpacity={isNearHover ? "0.9" : "0"}
              filter="url(#glow-bright)"
              style={{ transition: "all 0.3s ease" }}
            />
          );
        })}
      </svg>

      {/* The 5 level nodes */}
      <div className="timeline-grid">
        {levels.map((level, index) => {
          const Icon = level.icon;
          const isCurrent = level.id === currentLevelId;
          const isHovered = level.id === hoveredId;
          const isPast = index < currentIndex;
          const isReached = isPast || isCurrent;

          return (
            <div key={level.id} className="timeline-column">
              <motion.div
                className={`timeline-node ${isHovered ? "timeline-node-hover" : ""} ${
                  isCurrent ? "timeline-node-current" : ""
                } ${isPast ? "timeline-node-past" : ""}`}
                onMouseEnter={() => setHoveredId(level.id)}
                onMouseLeave={() =>
                  setHoveredId((p) => (p === level.id ? null : p))
                }
                onClick={() =>
                  setHoveredId((p) => (p === level.id ? null : level.id))
                }
                whileHover={{ scale: 1.06, y: -6 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 340, damping: 24 }}
              >
                {/* Glow ring behind icon */}
                <div
                  className={`timeline-icon-ring ${isReached ? "timeline-icon-ring-reached" : ""}`}
                >
                  <div
                    className={`timeline-icon-orb bg-gradient-to-br ${level.color}`}
                  >
                    <Icon className="w-6 h-6 text-white drop-shadow-lg" />
                  </div>
                </div>

                {/* "You are here" badge */}
                {isCurrent && (
                  <motion.span
                    className="you-are-here-badge mt-3"
                    animate={{
                      opacity: [0.65, 1, 0.65],
                      scale: [1, 1.06, 1],
                    }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  >
                    You are here
                  </motion.span>
                )}

                {/* Level info */}
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mt-4">
                  {level.subtitle}
                </p>
                <p className="text-sm md:text-base font-display font-bold leading-tight mt-1">
                  {level.name}
                </p>

                {/* Hover description popover */}
                <AnimatePresence>
                  {isHovered && level.description && (
                    <motion.div
                      className="timeline-popover"
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                    >
                      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                        {level.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
