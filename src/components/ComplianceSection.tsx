import { motion } from "framer-motion";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import isoCertification from "@/assets/iso-certification.png";
import halalCertification from "@/assets/halal-certification.png";

const certifications = [
  {
    id: "iso",
    title: "ISO 9001:2015",
    description:
      "Quality Management System certification ensuring consistent processes, continuous improvement, and customer satisfaction across all operations.",
    image: isoCertification,
  },
  {
    id: "halal",
    title: "Halal Certified",
    description:
      "Compliance with Halal standards ensuring all materials and processes meet Islamic dietary and ethical requirements for applicable products.",
    image: halalCertification,
  },
  {
    id: "traceability",
    title: "Full Traceability",
    description:
      "Complete documentation and tracking from raw material sourcing through production to delivery, enabling full audit trails for regulatory compliance.",
    icon: "T",
  },
  {
    id: "quality",
    title: "Quality Assurance",
    description:
      "Rigorous testing protocols and quality control measures at every stage of production, ensuring consistent performance and reliability.",
    icon: "Q",
  },
];

const ComplianceSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="compliance" className="section-padding bg-cream-dark overflow-hidden">
      <div ref={ref} className="container-editorial">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="label-institutional mb-6"
          >
            Quality & Compliance
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-foreground mb-6"
          >
            Commitment to International Standards
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="prose-editorial text-muted-foreground"
          >
            Our commitment to quality is reinforced by strict adherence to international 
            standards and certifications. We guarantee safety, traceability, and consistency 
            across all offerings.
          </motion.p>
        </div>

        {/* Compliance Grid - Animated */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="bg-cream-dark p-10 md:p-12 group"
            >
              <motion.div
                className="flex items-start gap-6"
                whileHover={{ x: 8 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {/* Icon/Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.5 + index * 0.15,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="flex-shrink-0"
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-20 h-20 object-contain"
                    />
                  ) : (
                    <motion.div
                      className="w-20 h-20 flex items-center justify-center border border-border"
                      whileHover={{
                        borderColor: "hsl(var(--primary))",
                        transition: { duration: 0.3 },
                      }}
                    >
                      <span className="font-serif text-2xl text-primary">{cert.icon}</span>
                    </motion.div>
                  )}
                </motion.div>

                {/* Content */}
                <div>
                  <motion.h3
                    className="font-serif text-xl font-medium text-foreground mb-3"
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
                  >
                    {cert.title}
                  </motion.h3>
                  
                  {/* Animated underline */}
                  <motion.div
                    className="h-px bg-accent mb-3 origin-left"
                    initial={{ scaleX: 0 }}
                    animate={isVisible ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.7 + index * 0.15 }}
                    style={{ width: "40px" }}
                  />
                  
                  <motion.p
                    className="text-sm text-muted-foreground leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.15 }}
                  >
                    {cert.description}
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Formal Statement with animated line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 pt-8 relative"
        >
          {/* Animated horizontal line */}
          <motion.div
            className="absolute top-0 left-0 h-px bg-border"
            initial={{ width: 0 }}
            animate={isVisible ? { width: "100%" } : {}}
            transition={{ duration: 1.2, delay: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          />
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="text-sm text-muted-foreground max-w-3xl"
          >
            Alpha Fortis maintains comprehensive quality management systems and regularly 
            undergoes third-party audits to ensure continued compliance with all applicable 
            regulatory requirements. Documentation and certificates are available upon request 
            for qualified inquiries.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default ComplianceSection;
