"use client";
export default function StatusStrip() {
  return (
    <div className="status-strip" aria-label="profile status readout">
      <div className="status-track">
        <span className="status-item"><span className="dot dot-live"></span>SYSTEM://harsh-nema &nbsp; STATUS: open-to-work</span>
        <span className="status-item">DSA_SOLVED:&nbsp;<b>300+</b></span>
        <span className="status-item">HACKATHONS_WON:&nbsp;<b>2</b></span>
        <span className="status-item">NASA_SPACE_APPS:&nbsp;<b>top-1100/global</b></span>
        <span className="status-item">CURRENT_FOCUS:&nbsp;<b>RAG · LLMOps · AI Agents</b></span>
        {/* Duplicated for seamless loop */}
        <span className="status-item"><span className="dot dot-live"></span>SYSTEM://harsh-nema &nbsp; STATUS: open-to-work</span>
        <span className="status-item">DSA_SOLVED:&nbsp;<b>300+</b></span>
        <span className="status-item">HACKATHONS_WON:&nbsp;<b>2</b></span>
        <span className="status-item">NASA_SPACE_APPS:&nbsp;<b>top-1100/global</b></span>
        <span className="status-item">CURRENT_FOCUS:&nbsp;<b>RAG · LLMOps · AI Agents</b></span>
      </div>
    </div>
  );
}
