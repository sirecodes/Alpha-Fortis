import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import useScrollAnimation from "@/hooks/useScrollAnimation";

interface Product {
  id: string;
  name: string;
  positioning: string;
  description: string;
}

const products: Product[] = [
  {
    id: "corelid",
    name: "CoreLid",
    positioning: "One-Piece Induction Seal",
    description:
      "Innovative one-piece induction seal providing hermetic, tamper-evident closure for leak-proof reliability and extended shelf-life protection. Engineered for applications requiring maximum product integrity and consumer confidence.",
  },
  {
    id: "fortiseal",
    name: "Fortiseal",
    positioning: "Two-Piece Hermetic Seal",
    description:
      "Innovative hermetic two-piece induction seal that minimizes oxygen ingress and ensures ultimate product freshness protection. Designed for sensitive products requiring extended preservation and barrier performance.",
  },
  {
    id: "zentraseal",
    name: "ZentraSeal",
    positioning: "Pharmaceutical-Grade Seal",
    description:
      "Pharmaceutical-grade induction seal providing hermetic, tamper-evident closure for uncompromised product integrity and optimized preservation. Meets stringent regulatory requirements for pharmaceutical and nutraceutical applications.",
  },
  {
    id: "thermion",
    name: "Thermion",
    positioning: "Vented Pressure-Equalizing Seal",
    description:
      "Vented induction seal with gas-permeable membrane that equalizes pressure, preventing shrinkage and ultimately ensuring container stability. Ideal for products that undergo temperature variations during storage and transport.",
  },
  {
    id: "evolok",
    name: "EvoLok",
    positioning: "Ring-Peel Consumer Seal",
    description:
      "Innovative ring-peel induction seal featuring ergonomic tab for easy, leak-proof opening, ensuring convenience and freshness. Combines tamper-evidence with superior user experience for consumer-facing products.",
  },
];

const ProductsSection = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const toggleProduct = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="products" className="section-padding bg-background overflow-hidden">
      <div ref={ref} className="container-editorial">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="label-institutional mb-6"
          >
            Product Catalog
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-foreground mb-6"
          >
            Induction Sealing Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="prose-editorial text-muted-foreground"
          >
            CoreLid, Fortiseal, ZentraSeal, Thermion, and EvoLok deliver trusted sealing 
            solutions with proven strength, precision, and reliability across every application.
          </motion.p>
        </div>

        {/* Product Catalog - Interactive Archival Style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="border-t border-border"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="border-b border-border relative"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Hover Background */}
              <motion.div
                className="absolute inset-0 bg-cream-dark/50 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredId === product.id ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />

              {/* Active Indicator Line */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: expandedId === product.id || hoveredId === product.id ? 1 : 0 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ originY: 0 }}
              />

              <button
                onClick={() => toggleProduct(product.id)}
                className="w-full py-8 px-4 flex items-start justify-between text-left group relative z-10"
              >
                <div className="flex items-baseline gap-6">
                  <motion.span
                    className="text-sm text-muted-foreground font-medium tabular-nums"
                    animate={{
                      color: expandedId === product.id || hoveredId === product.id 
                        ? "hsl(var(--accent))" 
                        : "hsl(var(--muted-foreground))",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </motion.span>
                  <div>
                    <motion.h3
                      className="font-serif text-2xl font-medium text-foreground"
                      animate={{
                        x: hoveredId === product.id ? 8 : 0,
                      }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                      {product.name}
                    </motion.h3>
                    <motion.p
                      className="mt-1 text-sm text-muted-foreground"
                      animate={{
                        opacity: hoveredId === product.id ? 1 : 0.7,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {product.positioning}
                    </motion.p>
                  </div>
                </div>
                <motion.div
                  animate={{
                    rotate: expandedId === product.id ? 180 : 0,
                  }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              </button>

              {/* Expandable Description with AnimatePresence */}
              <AnimatePresence initial={false}>
                {expandedId === product.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      initial={{ y: -10 }}
                      animate={{ y: 0 }}
                      exit={{ y: -10 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      className="pl-14 md:pl-20 pr-12 pb-8"
                    >
                      <p className="text-muted-foreground leading-relaxed max-w-2xl">
                        {product.description}
                      </p>
                      <motion.a
                        href="#contact"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.3 }}
                        className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-primary hover:text-accent transition-colors group"
                      >
                        <span>Request specifications</span>
                        <motion.span
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                          →
                        </motion.span>
                      </motion.a>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Precision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-border/40"
        >
          <p className="text-sm text-muted-foreground italic max-w-2xl">
            Each seal we craft — from CoreLid to EvoLok — reflects our dedication to quality, 
            innovation, and performance, engineered for precision in the most critical applications.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
