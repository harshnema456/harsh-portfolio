"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProfileOrbit from "./ProfileOrbit";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "AI/ML Engineer";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <main id="top">
      <section className="hero">
        <div className="hero-inner">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="status-badge">
              <div className="status-dot"></div> Available for Opportunities
            </div>
            
            <p className="hero-intro">Hello, It's Me</p>
            <h1 className="hero-title">
              <span className="gradient-text-heavy">Harsh</span>
              <span className="gradient-text-heavy-alt">Nema</span>
            </h1>
            
            <div className="hero-typing">
              I'm an <span>{text}</span>
              <motion.span 
                animate={{ opacity: [1, 0] }} 
                transition={{ repeat: Infinity, duration: 0.8 }}
                style={{ color: 'var(--text)', marginLeft: '2px', fontWeight: 400 }}
              >|</motion.span>
            </div>
            
            <p className="hero-sub">
              Generative AI developer and full-stack engineer passionate about building 
              responsive, scalable, and intelligent web applications using Python, 
              Next.js, RAG pipelines, and AI Agents.
            </p>
            
            <div className="hero-actions">
              <a href="/Harsh_Nema_Resume.pdf" className="btn btn-primary" download>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                Download Resume
              </a>
              <a href="#contact" className="btn btn-ghost">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                Contact Me
              </a>
            </div>
            
            <div className="social-icons">
              <a href="https://github.com/harshnema456" target="_blank" rel="noopener noreferrer" className="social-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              <a href="https://www.linkedin.com/in/harshnema456" target="_blank" rel="noopener noreferrer" className="social-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className="social-btn">
                {/* Leetcode / other icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
              </a>
            </div>
          </motion.div>
          
          <ProfileOrbit />
        </div>
      </section>
    </main>
  );
}
