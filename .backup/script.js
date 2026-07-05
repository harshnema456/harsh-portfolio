// ============================================================
// Console typing animation — mimics a RAG pipeline query/response
// ============================================================
(function () {
  const queries = [
    {
      q: "who is harsh nema?",
      r: "Harsh Nema — AI/ML Engineer specializing in Generative AI, RAG\npipelines, AI agents, and full-stack systems. Built on\nPython · JavaScript/TypeScript · Next.js · FastAPI.\n\nCurrently: open to AI/ML & Gen-AI engineering roles."
    },
    {
      q: "what has he built recently?",
      r: "→ HeallyMate — AI healthcare assistant (LLM workflows)\n→ ASTRO-IGNIS — astronaut health telemetry & predictive AI\n→ AI LBW Tracker — computer-vision cricket decision system"
    },
    {
      q: "show core skills",
      r: "RAG · LLMOps · MLOps · AI Agents · Computer Vision\nNext.js · React.js · Node.js · FastAPI\nMongoDB · Vector DBs · Docker"
    }
  ];

  const queryEl = document.getElementById("console-query");
  const responseEl = document.getElementById("console-response");

  if (!queryEl || !responseEl) return;

  let qi = 0;

  function typeText(el, text, speed, done) {
    el.textContent = "";
    let i = 0;
    const t = setInterval(() => {
      el.textContent += text[i];
      i++;
      if (i >= text.length) {
        clearInterval(t);
        if (done) done();
      }
    }, speed);
  }

  function runCycle() {
    const item = queries[qi % queries.length];
    queryEl.textContent = "";
    responseEl.innerHTML = "";

    typeText(queryEl, item.q, 45, () => {
      setTimeout(() => {
        typeText(responseEl, item.r, 12, () => {
          setTimeout(() => {
            qi++;
            runCycle();
          }, 3200);
        });
      }, 350);
    });
  }

  // Respect reduced motion: just show the first response statically
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    queryEl.textContent = queries[0].q;
    responseEl.textContent = queries[0].r;
  } else {
    runCycle();
  }
})();

// ============================================================
// Smooth-scroll nav (fallback for browsers without CSS support)
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});

// ============================================================
// Placeholder social links — update these with real profile URLs
// ============================================================
document.getElementById("linkedin-link")?.setAttribute(
  "href",
  "https://www.linkedin.com/in/harsh-nema/"
);
document.getElementById("github-link")?.setAttribute(
  "href",
  "https://github.com/harsh-nema"
);
