import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll-driven transforms
  const headlineScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);
  const headlineY = useTransform(scrollYProgress, [0, 0.5], [0, -50]);
  const subtextOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);
  const subtextY = useTransform(scrollYProgress, [0.1, 0.3], [30, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.2, 0.4], [40, 0]);
  const certificationsOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const lineWidth = useTransform(scrollYProgress, [0.25, 0.5], ["0%", "100%"]);
  
  // Background scroll effects
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.3]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.7, 0.85]);

  return (
    <section
      ref={containerRef}
      className="min-h-[200vh] relative z-0"
    >
      {/* Background Image with Parallax - contained within hero */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: 'inset(0)' }}>
        <motion.div
          className="absolute inset-0"
          style={{ y: backgroundY }}
        >
          <motion.img
            src={heroBackground}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ 
              scale: backgroundScale,
              objectPosition: '50% 65%'
            }}
          />
          {/* Dark overlay that intensifies on scroll */}
          <motion.div
            className="absolute inset-0 bg-foreground"
            style={{ opacity: overlayOpacity }}
          />
         <div className="absolute inset-0 bg-gradient-to-b from-foreground/20 via-foreground/10 to-foreground/25" />
        </motion.div>
      </div>

      {/* Sticky container */}
      <div className="sticky top-0 min-h-screen flex items-center pt-20 overflow-hidden relative z-10">
        <div className="container-editorial relative">
          <div className="max-w-4xl">
            {/* Label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-xs uppercase tracking-widest text-primary-foreground/70 font-medium mb-6 sm:mb-8"
              style={{ letterSpacing: "0.15em" }}
            >
              Industrial Sealing Solutions
            </motion.p>

            {/* Main Headline with scroll-driven scale */}
            <motion.h1
              style={{ scale: headlineScale, y: headlineY }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-primary-foreground mb-8 origin-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-tight tracking-tight"
            >
              Your Trusted Partner in Quality, Compliance & Customization
            </motion.h1>

            {/* Supporting Text - fades in as user scrolls */}
            <motion.div
              style={{ opacity: subtextOpacity, y: subtextY }}
              className="prose-editorial"
            >
              <p className="text-primary-foreground/80 text-base sm:text-lg leading-relaxed max-w-2xl">
                Precision-engineered induction sealing solutions for regulated industries 
                where safety, integrity, and compliance are critical. We deliver excellence 
                through meticulous attention to detail and unwavering commitment to quality.
              </p>
            </motion.div>

            {/* CTA - slides in */}
            <motion.div style={{ opacity: ctaOpacity, y: ctaY }} className="mt-12">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 btn-corporate-primary relative overflow-hidden"
              >
                <span className="relative z-10">Submit an Inquiry</span>
                <motion.span
                  className="absolute inset-0 bg-primary-foreground/10"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                />
              </a>
            </motion.div>

            {/* Animated Divider Line */}
            <div className="mt-12 sm:mt-20 overflow-hidden">
              <motion.div
                style={{ width: lineWidth }}
                className="h-px bg-primary-foreground/30"
              />
            </div>

            {/* Certifications - fade in last */}
            <motion.div
              style={{ opacity: certificationsOpacity }}
              className="mt-8"
            >
              <p className="text-xs uppercase tracking-widest text-primary-foreground/60 font-medium mb-4" style={{ letterSpacing: "0.15em" }}>Certifications</p>
              <p className="text-sm text-primary-foreground/70">
                ISO 9001:2015 Certified · Halal Certified · Full Traceability
              </p>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-2 text-primary-foreground/60"
            >
              <span className="text-xs tracking-widest uppercase">Scroll</span>
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
