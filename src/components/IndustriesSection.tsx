import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useScrollAnimation from "@/hooks/useScrollAnimation";

interface Industry {
  id: string;
  name: string;
  challenges: string;
  solution: string;
  icon: string;
}

const industries: Industry[] = [
  {
    id: "food",
    name: "Food & Beverage",
    icon: "🍃",
    challenges:
      "Contamination risks, spoilage, regulatory compliance with food safety standards, and maintaining product freshness throughout the supply chain pose significant challenges.",
    solution:
      "Our hermetic sealing solutions provide tamper-evident protection and extended shelf life, meeting FDA and international food safety requirements while ensuring product integrity from production to consumption.",
  },
  {
    id: "pharma",
    name: "Pharmaceuticals",
    icon: "⚕",
    challenges:
      "Stringent regulatory requirements, product sterility, dosage accuracy, and protection against counterfeiting demand the highest standards in packaging integrity.",
    solution:
      "ZentraSeal and other pharmaceutical-grade solutions deliver uncompromised barrier performance, meeting cGMP standards with full traceability documentation for audit compliance.",
  },
  {
    id: "lubricants",
    name: "Lubricants & Chemicals",
    icon: "⚙",
    challenges:
      "Aggressive chemical compatibility, transportation stress, pressure variations, and leak prevention require specialized packaging solutions built for durability.",
    solution:
      "Our pressure-equalizing Thermion seals and robust CoreLid solutions withstand demanding environments, preventing contamination and ensuring safe handling throughout distribution.",
  },
];

const IndustriesSection = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="industries" className="section-padding bg-primary overflow-hidden">
      <div ref={ref} className="container-editorial">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="label-institutional mb-6 text-primary-foreground/60"
          >
            Industries We Serve
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-primary-foreground mb-6"
          >
            Trusted by Regulated Industries
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="prose-editorial text-primary-foreground/70"
          >
            We understand the unique challenges facing regulated industries. Our solutions 
            are engineered to meet the most stringent requirements for safety, compliance, 
            and performance.
          </motion.p>
        </div>

        {/* Industries - Interactive Institutional Blocks */}
        <div className="space-y-0">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
              className={`relative ${
                index !== industries.length - 1
                  ? "border-b border-primary-foreground/10"
                  : ""
              }`}
              onMouseEnter={() => setHoveredId(industry.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Hover Background */}
              <motion.div
                className="absolute inset-0 bg-primary-foreground/5 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredId === industry.id ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              />

              <div
                className="py-12 relative z-10 cursor-pointer"
                onClick={() => setExpandedId(expandedId === industry.id ? null : industry.id)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                  {/* Industry Name */}
                  <div className="lg:col-span-4">
                    <div className="flex items-start gap-4">
                      <motion.span
                        className="text-xs text-primary-foreground/40 tracking-widest uppercase"
                        animate={{
                          color: hoveredId === industry.id 
                            ? "hsl(var(--accent))" 
                            : "hsl(var(--primary-foreground) / 0.4)",
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </motion.span>
                      <div>
                        <motion.h3
                          className="font-serif text-2xl font-medium text-primary-foreground"
                          animate={{
                            x: hoveredId === industry.id ? 8 : 0,
                          }}
                          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                        >
                          {industry.name}
                        </motion.h3>
                        
                        {/* Hover hint */}
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{
                            opacity: hoveredId === industry.id ? 1 : 0,
                            height: hoveredId === industry.id ? "auto" : 0,
                          }}
                          transition={{ duration: 0.3 }}
                          className="text-xs text-accent mt-2"
                        >
                          Click to explore
                        </motion.p>
                      </div>
                    </div>
                  </div>

                  {/* Challenges & Solutions - Basic View */}
                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    <div>
                      <motion.p
                        className="text-xs text-primary-foreground/50 uppercase tracking-widest mb-3"
                        animate={{
                          opacity: hoveredId === industry.id ? 1 : 0.7,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        Industry Challenges
                      </motion.p>
                      <p className="text-primary-foreground/70 text-sm leading-relaxed line-clamp-3">
                        {industry.challenges}
                      </p>
                    </div>
                    <div>
                      <motion.p
                        className="text-xs text-primary-foreground/50 uppercase tracking-widest mb-3"
                        animate={{
                          opacity: hoveredId === industry.id ? 1 : 0.7,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        Our Solution
                      </motion.p>
                      <p className="text-primary-foreground/70 text-sm leading-relaxed line-clamp-3">
                        {industry.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedId === industry.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8 mt-8 border-t border-primary-foreground/10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                          <div className="lg:col-span-4">
                            <motion.span
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 0.1, duration: 0.4 }}
                              className="text-4xl"
                            >
                              {industry.icon}
                            </motion.span>
                          </div>
                          <div className="lg:col-span-8">
                            <motion.p
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2, duration: 0.4 }}
                              className="text-primary-foreground/80 leading-relaxed"
                            >
                              {industry.challenges} {industry.solution}
                            </motion.p>
                            <motion.a
                              href="#contact"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3, duration: 0.4 }}
                              className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-accent hover:text-primary-foreground transition-colors group"
                            >
                              <span>Learn more about our solutions</span>
                              <motion.span
                                animate={{ x: [0, 4, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                              >
                                →
                              </motion.span>
                            </motion.a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
