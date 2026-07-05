"use client";
import { motion } from "framer-motion";
import { 
  Code2, 
  Terminal, 
  Cpu, 
  Database, 
  Boxes, 
  GitBranch, 
  Container, 
  Palette,
  Zap,
  Box,
  BrainCircuit,
  LayoutTemplate
} from "lucide-react";

const skills = [
  { name: "Python", icon: <Terminal size={40} strokeWidth={1.5} color="var(--cyan)" /> },
  { name: "JavaScript", icon: <Code2 size={40} strokeWidth={1.5} color="var(--purple)" /> },
  { name: "Next.js", icon: <Zap size={40} strokeWidth={1.5} color="var(--text)" /> },
  { name: "React", icon: <LayoutTemplate size={40} strokeWidth={1.5} color="var(--cyan)" /> },
  { name: "MongoDB", icon: <Database size={40} strokeWidth={1.5} color="var(--green-text)" /> },
  { name: "Node.js", icon: <Boxes size={40} strokeWidth={1.5} color="var(--green-text)" /> },
  { name: "AI/ML", icon: <BrainCircuit size={40} strokeWidth={1.5} color="var(--cyan-bright)" /> },
  { name: "C++ / Java", icon: <Cpu size={40} strokeWidth={1.5} color="var(--purple)" /> },
  { name: "Git & GitHub", icon: <GitBranch size={40} strokeWidth={1.5} color="var(--text)" /> },
  { name: "Docker", icon: <Container size={40} strokeWidth={1.5} color="var(--cyan)" /> },
  { name: "FastAPI", icon: <Box size={40} strokeWidth={1.5} color="var(--cyan-bright)" /> },
  { name: "Tailwind CSS", icon: <Palette size={40} strokeWidth={1.5} color="var(--purple)" /> }
];

export default function Stack() {
  return (
    <section className="section-padding" id="stack">
      <div className="section-header">
        <p className="section-eyebrow">WHAT I KNOW</p>
        <h2 className="section-title">
          <span className="text-white-inline">My</span> 
          <span className="gradient-text-heavy-alt">Skills</span>
        </h2>
      </div>
      
      <div className="skills-grid">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            className="skill-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
            style={{ perspective: 1000 }}
          >
            <span className="skill-icon">{skill.icon}</span>
            <span className="skill-name">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
