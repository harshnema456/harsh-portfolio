"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const queries = [
  {
    q: "who is harsh nema?",
    r: "Harsh Nema — AI/ML Engineer specializing in Generative AI, RAG\npipelines, AI agents, and full-stack systems. Built on\nPython · JavaScript/TypeScript · Next.js · FastAPI.\n\nCurrently: open to AI/ML & Gen-AI engineering roles.",
  },
  {
    q: "what has he built recently?",
    r: "→ HeallyMate — AI healthcare assistant (LLM workflows)\n→ ASTRO-IGNIS — astronaut health telemetry & predictive AI\n→ AI LBW Tracker — computer-vision cricket decision system",
  },
  {
    q: "show core skills",
    r: "RAG · LLMOps · MLOps · AI Agents · Computer Vision\nNext.js · React.js · Node.js · FastAPI\nMongoDB · Vector DBs · Docker",
  },
];

export default function ConsoleSimulation() {
  const [queryIndex, setQueryIndex] = useState(0);
  const [queryText, setQueryText] = useState("");
  const [responseText, setResponseText] = useState("");
  const [phase, setPhase] = useState("typingQuery");

  useEffect(() => {
    let timeout;
    const currentItem = queries[queryIndex % queries.length];

    if (phase === "typingQuery") {
      setResponseText("");
      if (queryText.length < currentItem.q.length) {
        timeout = setTimeout(() => {
          setQueryText(currentItem.q.slice(0, queryText.length + 1));
        }, 45);
      } else {
        timeout = setTimeout(() => setPhase("typingResponse"), 350);
      }
    } else if (phase === "typingResponse") {
      if (responseText.length < currentItem.r.length) {
        timeout = setTimeout(() => {
          setResponseText(currentItem.r.slice(0, responseText.length + 1));
        }, 12);
      } else {
        timeout = setTimeout(() => {
          setPhase("typingQuery");
          setQueryText("");
          setQueryIndex((i) => i + 1);
        }, 3200);
      }
    }

    return () => clearTimeout(timeout);
  }, [queryText, responseText, phase, queryIndex]);

  return (
    <motion.div
      className="console"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <div className="console-bar">
        <span className="console-dot red"></span>
        <span className="console-dot yellow"></span>
        <span className="console-dot green"></span>
        <span className="console-title">rag_pipeline.query()</span>
      </div>
      <div className="console-body">
        <div className="console-line">
          <span className="console-prompt">&gt;</span> <span>{queryText}</span>
          <span className="console-cursor">▍</span>
        </div>
        <div className="console-response">{responseText}</div>
      </div>
    </motion.div>
  );
}
