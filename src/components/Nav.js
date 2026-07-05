"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Nav() {
  return (
    <>
      <motion.header
        className="nav"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="nav-inner">
          <a href="#top" className="nav-mark">
            &lt;HarshNema<span className="nav-mark-bracket">/&gt;</span>
          </a>
          <nav className="nav-links">
            <a href="#top" className="active">Home</a>
            <a href="#about">About</a>
            <a href="#experience">Education</a>
            <a href="#stack">Skills</a>
            <a href="#work">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </motion.header>
    </>
  );
}
