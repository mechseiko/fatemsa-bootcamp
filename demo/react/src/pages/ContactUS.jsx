// FILE: src/pages/ContactUS.jsx | SESSION 7
// TEACHES: handling forms in React with useState + animating components with Framer Motion.
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const cardLeftVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const cardRightVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function ContactUS() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <motion.main
      className="page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 variants={fadeUpVariants}>Contact Us</motion.h1>
      <motion.p className="muted" variants={fadeUpVariants}>
        Have questions about the bootcamp or sessions? Reach out to our team.
      </motion.p>

      <div className="contact-layout">
        <motion.section
          className="card contact-card"
          variants={cardLeftVariants}
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <h2>Send a Message</h2>

          <AnimatePresence>
            {submitted && (
              <motion.div
                className="alert-success"
                initial={{ opacity: 0, y: -10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                Thank you! Your message has been received. We will get back to you soon.
              </motion.div>
            )}
          </AnimatePresence>

          <form className="contact-form" onSubmit={handleSubmit}>
            <motion.label className="form-group" variants={fadeUpVariants}>
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </motion.label>

            <motion.label className="form-group" variants={fadeUpVariants}>
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </motion.label>

            <motion.label className="form-group" variants={fadeUpVariants}>
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this regarding?"
                required
              />
            </motion.label>

            <motion.label className="form-group" variants={fadeUpVariants}>
              <span>Message</span>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
              />
            </motion.label>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.section>

        <motion.aside
          className="card contact-info"
          variants={cardRightVariants}
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <h2>Get in Touch</h2>
          <p className="muted">We usually respond within 1–2 business days.</p>
          <motion.div className="info-item" whileHover={{ x: 4 }}>
            <strong>Email</strong>
            <p>support@fatemsa.org</p>
          </motion.div>
          <motion.div className="info-item" whileHover={{ x: 4 }}>
            <strong>Phone</strong>
            <p>+1 (555) 234-5678</p>
          </motion.div>
          <motion.div className="info-item" whileHover={{ x: 4 }}>
            <strong>Location</strong>
            <p>123 Bootcamp Way, Tech City</p>
          </motion.div>
          <motion.div className="info-item" whileHover={{ x: 4 }}>
            <strong>Hours</strong>
            <p>Mon – Fri: 9:00 AM – 5:00 PM</p>
          </motion.div>
        </motion.aside>
      </div>
    </motion.main>
  );
}

export default ContactUS;
