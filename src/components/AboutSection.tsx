import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { AnimatedLine } from "@/components/ui/animated-section";

const highlights = [
  { keyword: "Quality-driven", description: "Rigorous standards at every stage" },
  { keyword: "Compliance-first", description: "ISO 9001 & Halal certified" },
  { keyword: "Globally sourced", description: "Premium materials worldwide" },
  { keyword: "Customization-focused", description: "Tailored to your needs" },
];

const AboutSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      id="about"
      ref={containerRef}
      className="section-padding bg-cream-dark overflow-hidden relative z-10"
    >
      <div ref={sectionRef} className="container-editorial">
        {/* Section Label */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="label-institutional mb-6"
        >
          About the Company
        </motion.p>

        {/* Two Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - Headline */}
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-foreground"
            >
              A Forward-Thinking Company Committed to Excellence
            </motion.h2>

            {/* Scroll-synced Highlights */}
            <div className="mt-12 space-y-6 hidden lg:block">
              {highlights.map((item, index) => (
                <HighlightItem
                  key={item.keyword}
                  keyword={item.keyword}
                  description={item.description}
                  index={index}
                  scrollProgress={scrollYProgress}
                />
              ))}
            </div>
          </div>

          {/* Right Column - Editorial Content */}
          <div className="lg:col-span-7 prose-editorial">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-muted-foreground"
            >
              At Alpha Fortis, we take pride in being a newly established yet forward-thinking 
              company committed to excellence and innovation. Our core strength lies in the import 
              of high-quality raw materials sourced from globally renowned suppliers, ensuring 
              superior standards in every product we deliver.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-muted-foreground"
            >
              We specialize in delivering customer-customized solutions tailored to meet the unique 
              demands of the Food, Pharmaceutical, and Lubricant industries. Whether it's formulation, 
              functionality, or packaging – we deliver precision-engineered materials that meet your 
              exact requirements.
            </motion.p>

            <div className="mt-10 pt-10 border-t border-border/60">
              <AnimatedLine
                className="h-px bg-primary/30 mb-4 w-16"
                delay={0.5}
              />
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-lg font-serif font-medium text-foreground mb-4"
              >
                Our Commitment to Quality
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-muted-foreground"
              >
                Our commitment to quality is reinforced by strict adherence to international standards 
                and certifications. We proudly comply with Halal Certification and ISO 9001 protocols 
                to guarantee safety, traceability, and consistency across all our offerings.
              </motion.p>
            </div>

            <div className="mt-10 pt-10 border-t border-border/60">
              <AnimatedLine
                className="h-px bg-primary/30 mb-4 w-16"
                delay={0.7}
              />
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-lg font-serif font-medium text-foreground mb-4"
              >
                Global Sourcing Excellence
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-muted-foreground"
              >
                Through strategic partnerships with internationally recognized suppliers, we ensure 
                that every raw material meets the rigorous standards demanded by regulated industries. 
                Our global network enables us to source the finest materials while maintaining 
                cost-effectiveness and reliability.
              </motion.p>
            </div>

            {/* Mobile Highlights */}
            <div className="mt-12 space-y-4 lg:hidden">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.keyword}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="font-serif font-medium text-foreground">{item.keyword}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface HighlightItemProps {
  keyword: string;
  description: string;
  index: number;
  scrollProgress: ReturnType<typeof useTransform<number, number>> extends ReturnType<typeof useScroll>["scrollYProgress"]
    ? ReturnType<typeof useScroll>["scrollYProgress"]
    : any;
}

const HighlightItem = ({ keyword, description, index, scrollProgress }: HighlightItemProps) => {
  const start = 0.1 + index * 0.15;
  const end = start + 0.2;
  
  const opacity = useTransform(scrollProgress, [start, end], [0.3, 1]);
  const x = useTransform(scrollProgress, [start, end], [-20, 0]);
  const lineWidth = useTransform(scrollProgress, [start, end], ["0%", "100%"]);

  return (
    <motion.div style={{ opacity, x }} className="group">
      <div className="flex items-start gap-4">
        <motion.div
          style={{ width: lineWidth }}
          className="h-px bg-accent mt-3 min-w-0 max-w-8"
        />
        <div>
          <p className="font-serif font-medium text-foreground">{keyword}</p>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutSection;
