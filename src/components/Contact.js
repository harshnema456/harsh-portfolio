"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request for demonstration
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    e.target.reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="section-header">
        <p className="section-eyebrow">Let's talk</p>
        <h2 className="section-title">
          <span className="text-white-inline">Get In</span>
          <span className="gradient-text-heavy-alt">Touch</span>
        </h2>
      </div>

      <div className="contact-layout">
        <motion.div
          className="contact-links-wrap"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="contact-sub" style={{ marginBottom: "32px", textAlign: "left" }}>
            I'm open to roles and collaborations in generative AI, LLM applications, and full-stack systems. Reach out directly or use the form.
          </p>

          <div className="contact-links" style={{ marginTop: 0, display: "flex", flexDirection: "column" }}>
            <a href="mailto:harshnema456@gmail.com" className="contact-link glass-panel">
              <span className="contact-link-label">Email</span>
              <span className="contact-link-value">harshnema456@gmail.com</span>
            </a>

            <a href="tel:+916265894147" className="contact-link glass-panel">
              <span className="contact-link-label">Phone</span>
              <span className="contact-link-value">+91 62658 94147</span>
            </a>

            <a href="https://www.linkedin.com/in/harshnema456" className="contact-link glass-panel" target="_blank" rel="noopener noreferrer">
              <span className="contact-link-label">LinkedIn</span>
              <span className="contact-link-value">linkedin.com/in/harshnema456</span>
            </a>

            <a href="https://github.com/harshnema456" className="contact-link glass-panel" target="_blank" rel="noopener noreferrer">
              <span className="contact-link-label">GitHub</span>
              <span className="contact-link-value">github.com/harshnema456</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-form-card">
            <h3 className="contact-form-title">Connect With Me 🚀</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input 
                type="email" 
                name="email"
                placeholder="Your Email" 
                className="contact-input" 
                required 
              />
              <input 
                type="text" 
                name="name"
                placeholder="Your Name" 
                className="contact-input" 
                required 
              />
              <input 
                type="text" 
                name="subject"
                placeholder="Subject" 
                className="contact-input" 
                required 
              />
              <textarea 
                name="message"
                placeholder="Message" 
                className="contact-input" 
                required 
              />
              <button 
                type="submit" 
                className="btn-gradient" 
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : isSuccess ? "Sent Successfully!" : "Send"}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
