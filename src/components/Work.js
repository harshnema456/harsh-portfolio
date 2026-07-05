"use client";
import { motion } from "framer-motion";

const works = [
  {
    title: "HeallyMate",
    tag: "LLMs · AI Workflows · Full Stack",
    year: "2026",
    desc: "An AI-powered healthcare assistant platform. LLM workflows drive intelligent symptom analysis, healthcare guidance, and conversational interactions, backed by a real-time Next.js / Node.js architecture with secure auth and responsive dashboards.",
    meta: ["Next.js", "Node.js", "LLM Workflows", "Auth"],
  },
  {
    title: "ASTRO-IGNIS",
    tag: "AI Analytics · Telemetry",
    year: "2026",
    desc: "An AI-driven astronaut health monitoring system. Telemetry analysis feeds fatigue detection and predictive analytics for continuous health assessment, surfaced through real-time dashboards built on scalable backend services.",
    meta: ["Telemetry", "Predictive AI", "Dashboards"],
  },
  {
    title: "AI LBW Tracker",
    tag: "Computer Vision",
    year: "2026",
    desc: "A cricket decision-analysis system. Computer-vision tracking pipelines and motion analytics estimate ball trajectory for LBW prediction, with real-time visualization for impact analysis.",
    meta: ["OpenCV", "Trajectory Estimation"],
  }
];

export default function Work() {
  return (
    <section className="section-padding" id="work">
      <div className="section-header">
        <p className="section-eyebrow">WHAT I'VE BUILT</p>
        <h2 className="section-title">
          <span className="text-white-inline">My</span> 
          <span className="gradient-text-heavy-alt">Projects</span>
        </h2>
      </div>

      <div className="bento-grid">
        {works.map((work, i) => (
          <motion.article
            key={i}
            className="work-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            whileHover={{ scale: 1.02, rotateY: -2, rotateX: 2 }}
            style={{ perspective: 1000 }}
          >
            <div className="work-card-top">
              <span className="work-tag">{work.tag}</span>
              <span className="work-year">{work.year}</span>
            </div>
            <h3 className="work-name">{work.title}</h3>
            <p className="work-desc">{work.desc}</p>
            <ul className="work-meta">
              {work.meta.map((m, j) => (
                <li key={j}>{m}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
