"use client";
import { motion } from "framer-motion";

export default function ProfileOrbit() {
  return (
    <motion.div 
      className="orbit-container"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <div className="orbit-ring"></div>
      
      <div className="orbit-avatar">
        <img src="/profile.png" alt="Profile" />
      </div>

      <motion.div 
        className="orbit-badge b-1"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <span>🤖</span> AI/ML Eng
      </motion.div>

      <motion.div 
        className="orbit-badge b-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
      >
        <span>⚡</span> Next.js
      </motion.div>

      <motion.div 
        className="orbit-badge b-3"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 1.4 }}
      >
        <span>🐍</span> Python
      </motion.div>
    </motion.div>
  );
}
