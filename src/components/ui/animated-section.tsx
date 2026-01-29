import { motion } from "framer-motion";
import { ReactNode } from "react";
import useScrollAnimation from "@/hooks/useScrollAnimation";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const AnimatedSection = ({
  children,
  className = "",
  delay = 0,
}: AnimatedSectionProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggeredTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const StaggeredText = ({
  text,
  className = "",
  delay = 0,
}: StaggeredTextProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const words = text.split(" ");

  return (
    <motion.span ref={ref} className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.5,
            delay: delay + index * 0.08,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

interface AnimatedLineProps {
  className?: string;
  delay?: number;
  direction?: "horizontal" | "vertical";
}

export const AnimatedLine = ({
  className = "",
  delay = 0,
  direction = "horizontal",
}: AnimatedLineProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{
        scaleX: direction === "horizontal" ? 0 : 1,
        scaleY: direction === "vertical" ? 0 : 1,
      }}
      animate={
        isVisible
          ? { scaleX: 1, scaleY: 1 }
          : {
              scaleX: direction === "horizontal" ? 0 : 1,
              scaleY: direction === "vertical" ? 0 : 1,
            }
      }
      transition={{
        duration: 1,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      style={{ originX: 0, originY: 0 }}
      className={className}
    />
  );
};

export default AnimatedSection;
