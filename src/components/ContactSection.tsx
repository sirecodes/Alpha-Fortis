import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Submitted",
      description: "Thank you for your inquiry. Our team will respond within 24-48 hours.",
    });
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      industry: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClasses = "w-full px-4 py-3 bg-transparent border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-all duration-300";

  return (
    <section id="contact" className="section-padding bg-background overflow-hidden">
      <div ref={ref} className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="label-institutional mb-6"
            >
              Contact
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-foreground mb-8"
            >
              Submit an Inquiry
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="prose-editorial text-muted-foreground mb-12"
            >
              For product inquiries, technical specifications, or partnership opportunities, 
              please contact our team directly or submit the inquiry form.
            </motion.p>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-8 border-t border-border pt-8"
            >
              {[
                {
                  label: "Address",
                  value: (
                    <>
                      Plot No. B 197, Sector 6 - F,<br />
                      Mehran Town, Korangi,<br />
                      Karachi - 74900, Pakistan
                    </>
                  ),
                },
                { label: "Telephone", value: "+92 21 35146242" },
                { label: "Mobile", value: "+92 335 8468777" },
                {
                  label: "Email",
                  value: (
                    <a
                      href="mailto:info@alphafortis.net"
                      className="hover:text-primary transition-colors"
                    >
                      info@alphafortis.net
                    </a>
                  ),
                },
                {
                  label: "Website",
                  value: (
                    <a
                      href="https://alphafortis.net"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      alphafortis.net
                    </a>
                  ),
                },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    {item.label}
                  </p>
                  <p className="text-sm text-foreground leading-relaxed">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { name: "name", label: "Full Name *", type: "text", required: true },
                  { name: "company", label: "Company Name *", type: "text", required: true },
                ].map((field, index) => (
                  <motion.div
                    key={field.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="relative"
                  >
                    <label
                      htmlFor={field.name}
                      className="block text-xs uppercase tracking-widest text-muted-foreground mb-2"
                    >
                      {field.label}
                    </label>
                    <motion.div
                      animate={{
                        scale: focusedField === field.name ? 1.01 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <input
                        type={field.type}
                        id={field.name}
                        name={field.name}
                        required={field.required}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                        onFocus={() => setFocusedField(field.name)}
                        onBlur={() => setFocusedField(null)}
                        className={inputClasses}
                      />
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <label
                    htmlFor="email"
                    className="block text-xs uppercase tracking-widest text-muted-foreground mb-2"
                  >
                    Email Address *
                  </label>
                  <motion.div
                    animate={{ scale: focusedField === "email" ? 1.01 : 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      className={inputClasses}
                    />
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <label
                    htmlFor="phone"
                    className="block text-xs uppercase tracking-widest text-muted-foreground mb-2"
                  >
                    Phone Number
                  </label>
                  <motion.div
                    animate={{ scale: focusedField === "phone" ? 1.01 : 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => setFocusedField(null)}
                      className={inputClasses}
                    />
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                <label
                  htmlFor="industry"
                  className="block text-xs uppercase tracking-widest text-muted-foreground mb-2"
                >
                  Industry Sector *
                </label>
                <motion.div
                  animate={{ scale: focusedField === "industry" ? 1.01 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <select
                    id="industry"
                    name="industry"
                    required
                    value={formData.industry}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("industry")}
                    onBlur={() => setFocusedField(null)}
                    className={`${inputClasses} appearance-none cursor-pointer`}
                  >
                    <option value="">Select Industry</option>
                    <option value="food">Food & Beverage</option>
                    <option value="pharma">Pharmaceuticals</option>
                    <option value="lubricants">Lubricants & Chemicals</option>
                    <option value="other">Other</option>
                  </select>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-widest text-muted-foreground mb-2"
                >
                  Inquiry Details *
                </label>
                <motion.div
                  animate={{ scale: focusedField === "message" ? 1.01 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    className={`${inputClasses} resize-none`}
                  />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                <motion.button
                  type="submit"
                  className="btn-corporate-primary w-full md:w-auto relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">Submit Inquiry</span>
                  <motion.span
                    className="absolute inset-0 bg-accent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                </motion.button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
