import { motion } from "framer-motion";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Industries", href: "#industries" },
    { label: "Compliance", href: "#compliance" },
  ];

  const products = ["CoreLid", "Fortiseal", "ZentraSeal", "Thermion", "EvoLok"];

  return (
    <footer ref={ref} className="bg-primary py-16 overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="md:col-span-4"
          >
            <p className="font-serif text-xl font-semibold text-primary-foreground mb-4">
              ALPHA FORTIS
            </p>
            <p className="text-sm text-primary-foreground/60 leading-relaxed max-w-xs">
              Your trusted partner in quality, compliance, and customization for regulated industries.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="md:col-span-2"
          >
            <p className="text-xs uppercase tracking-widest text-primary-foreground/40 mb-4">
              Navigation
            </p>
            <nav className="space-y-3">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                  className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors relative group"
                >
                  <span>{link.label}</span>
                  <motion.span
                    className="absolute left-0 bottom-0 h-px bg-accent"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="md:col-span-3"
          >
            <p className="text-xs uppercase tracking-widest text-primary-foreground/40 mb-4">
              Products
            </p>
            <nav className="space-y-3">
              {products.map((product, index) => (
                <motion.span
                  key={product}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  className="block text-sm text-primary-foreground/70"
                >
                  {product}
                </motion.span>
              ))}
            </nav>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="md:col-span-3"
          >
            <p className="text-xs uppercase tracking-widest text-primary-foreground/40 mb-4">
              Contact
            </p>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <p>+92 21 35146242</p>
              <motion.a
                href="mailto:info@alphafortis.net"
                className="block hover:text-primary-foreground transition-colors"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                info@alphafortis.net
              </motion.a>
              <p>Karachi, Pakistan</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-primary-foreground/10 relative"
        >
          {/* Animated line */}
          <motion.div
            className="absolute top-0 left-0 h-px bg-accent/50"
            initial={{ width: 0 }}
            animate={isVisible ? { width: "30%" } : {}}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-primary-foreground/40">
              © {currentYear} Alpha Fortis. All rights reserved.
            </p>
            <div className="flex gap-6">
              <span className="text-xs text-primary-foreground/40">ISO 9001:2015</span>
              <span className="text-xs text-primary-foreground/40">Halal Certified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
