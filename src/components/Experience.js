"use client";
import { motion } from "framer-motion";

const eduData = [
  {
    year: "Nov 2025 - Dec 2025",
    title: "Generative AI & Full Stack Developer Intern",
    org: "HJ Infotech, Jaipur, Rajasthan",
    metric: "Role: Built AI workflows & RAG pipelines",
  },
  {
    year: "2023 - 2027",
    title: "B.Tech - Computer Science Engineering",
    org: "University Institute of Technology, RGPV",
    metric: "Focus: AI/ML, Full Stack, DSA",
  },
  {
    year: "Hackathons",
    title: "NASA Space Apps & SIH",
    org: "Global Rank < 1100, Winner Internal SIH",
    metric: "Achievements: Multiple top finishes",
  },
  {
    year: "DSA",
    title: "300+ Problems Solved",
    org: "C++ & Java on major platforms",
    metric: "Strong problem solving skills",
  }
];

export default function Experience() {
  return (
    <section className="section-padding" id="experience">
      <div className="section-header">
        <p className="section-eyebrow">ACADEMIC JOURNEY</p>
        <h2 className="section-title">
          <span className="text-white-inline">My</span> 
          <span className="gradient-text-heavy-alt">Education</span>
        </h2>
      </div>

      <div className="edu-grid">
        {eduData.map((item, i) => (
          <motion.div
            key={i}
            className="edu-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ scale: 1.03, rotateY: 3, rotateX: -3 }}
            style={{ perspective: 1000 }}
          >
            <span className="edu-year-pill">{item.year}</span>
            <h3 className="edu-title">{item.title}</h3>
            <p className="edu-org">{item.org}</p>
            <p className="edu-metric">{item.metric}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
