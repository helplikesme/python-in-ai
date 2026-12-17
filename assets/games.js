// Reusable interactive games for the Real-Time AI Python Course

function initEventLoopChef() {
  const root = document.getElementById("game-event-loop-chef");
  if (!root) return;
  const out = root.querySelector(".game-output");
  const bars = {
    a: root.querySelector('[data-bar="a"]'),
    b: root.querySelector('[data-bar="b"]'),
    c: root.querySelector('[data-bar="c"]'),
  };

  const resetBars = () => {
    Object.values(bars).forEach((b) => {
      b.style.width = "0%";
      b.classList.remove("done", "blocked");
    });
  };

  const animateBar = (bar, ms, cls = "done") =>
    new Promise((resolve) => {
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(100, ((now - start) / ms) * 100);
        bar.style.width = `${p}%`;
        if (p < 100) requestAnimationFrame(step);
        else {
          bar.classList.add(cls);
          resolve();
        }
      };
      requestAnimationFrame(step);
    });

  root.querySelector('[data-mode="sync"]').addEventListener("click", async () => {
    resetBars();
    out.textContent = "Running SYNC (ek ke baad ek)... Wait for each to finish!";
    const t0 = performance.now();
    await animateBar(bars.a, 800, "blocked");
    await animateBar(bars.b, 800, "blocked");
    await animateBar(bars.c, 800, "blocked");
    const dt = ((performance.now() - t0) / 1000).toFixed(2);
    out.textContent = `SYNC finished in ${dt}s! (Slow: har call ne event loop ko block kiya.)`;
  });

  root.querySelector('[data-mode="async"]').addEventListener("click", async () => {
    resetBars();
    out.textContent = "Running ASYNC TaskGroup (sab ek saath await)...";
    const t0 = performance.now();
    await Promise.all([
      animateBar(bars.a, 800, "done"),
      animateBar(bars.b, 800, "done"),
      animateBar(bars.c, 800, "done"),
    ]);
    const dt = ((performance.now() - t0) / 1000).toFixed(2);
    if (window.awardXP) window.awardXP("game-0001", 30);
    out.textContent = `ASYNC finished in ${dt}s! (Fast: teeno tasks ne ek saath wait kiya! +30 XP)`;
  });
}

function initSchemaGuard() {
  const root = document.getElementById("game-schema-guard");
  if (!root) return;
  const payloadEl = root.querySelector("[data-payload]");
  const out = root.querySelector(".game-output");
  const scoreEl = root.querySelector("[data-score]");
  let idx = 0;
  let score = 0;

  const cases = [
    {
      json: '{ "item": "Masala Chai", "price": "twenty", "qty": 2 }',
      answer: "type",
      msg: 'Pydantic caught it! "price" must be float/int, got string "twenty".',
    },
    {
      json: '{ "item": "Paneer Roll", "price": 120.0, "qty": -3 }',
      answer: "range",
      msg: "Pydantic caught it! Field(gt=0) rejects negative quantity -3.",
    },
    {
      json: '{ "item": "Cold Coffee", "price": 150.0 }',
      answer: "required",
      msg: 'Pydantic caught it! Missing required field "qty".',
    },
  ];

  const renderCase = () => {
    if (idx >= cases.length) {
      payloadEl.textContent = "All LLM payloads validated!";
      if (window.awardXP) window.awardXP("game-0002", 30);
      out.textContent = `Final Score: ${score}/${cases.length}. Aapka AI app ab bad JSON se crash nahi hoga! (+30 XP)`;
      return;
    }
    payloadEl.textContent = cases[idx].json;
    scoreEl.textContent = `Score: ${score}/${cases.length}`;
  };

  root.querySelectorAll("[data-rule]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (idx >= cases.length) return;
      const pick = btn.dataset.rule;
      if (pick === cases[idx].answer) {
        score += 1;
        out.textContent = `PASS: ${cases[idx].msg}`;
      } else {
        out.textContent = `MISS: Try checking the exact field error! (${cases[idx].msg})`;
      }
      idx += 1;
      renderCase();
    });
  });

  root.querySelector("[data-reset]").addEventListener("click", () => {
    idx = 0;
    score = 0;
    out.textContent = "Pick which Pydantic check catches the bad LLM output above.";
    renderCase();
  });

  renderCase();
}

function initTokenStreamer() {
  const root = document.getElementById("game-token-streamer");
  if (!root) return;
  const out = root.querySelector(".game-output");
  const stats = root.querySelector("[data-stats]");
  const tokens = [
    "Namaste!", " ", "Aaj", " ", "hum", " ", "real-time", " ", "AI", " ",
    "streaming", " ", "seekh", " ", "rahe", " ", "hain.", " ", "Token", " ",
    "by", " ", "token", " ", "yield", " ", "karne", " ", "se", " ", "user", " ",
    "ko", " ", "turant", " ", "jawab", " ", "milta", " ", "hai!"
  ];

  root.querySelector('[data-mode="buffer"]').addEventListener("click", () => {
    out.textContent = "(Waiting for entire response to finish...)";
    stats.textContent = "TTFT (Time To First Token): 2.00s — User bored!";
    setTimeout(() => {
      out.textContent = tokens.join("");
    }, 2000);
  });

  root.querySelector('[data-mode="stream"]').addEventListener("click", () => {
    out.textContent = "";
    if (window.awardXP) window.awardXP("game-0003", 30);
    stats.textContent = "TTFT (Time To First Token): 0.05s — Instant feel! (+30 XP)";
    let i = 0;
    const timer = setInterval(() => {
      if (i >= tokens.length) {
        clearInterval(timer);
        return;
      }
      out.textContent += tokens[i];
      i += 1;
    }, 55);
  });
}

function initGuardrailBuilder() {
  const root = document.getElementById("game-guardrail-builder");
  if (!root) return;
  const out = root.querySelector(".game-output");
  const toggles = {
    timeout: root.querySelector('[data-guard="timeout"]'),
    retry: root.querySelector('[data-guard="retry"]'),
    context: root.querySelector('[data-guard="context"]'),
  };

  root.querySelector("[data-simulate]").addEventListener("click", () => {
    const hasT = toggles.timeout.checked;
    const hasR = toggles.retry.checked;
    const hasC = toggles.context.checked;
    if (hasT && hasR && hasC) {
      if (window.awardXP) window.awardXP("game-0004", 30);
      out.textContent =
        "PRODUCTION READY! (+30 XP) 1) async with client closed cleanly, 2) timeout stopped hung call at 3s, 3) @retry succeeded on attempt #2!";
    } else {
      const missing = [];
      if (!hasC) missing.push("async with (leaked HTTP connection!)");
      if (!hasT) missing.push("asyncio.wait_for (hung forever on slow LLM!)");
      if (!hasR) missing.push("@retry (crashed on first 429 rate-limit!)");
      out.textContent = `FAILED IN PROD! Missing: ${missing.join(", ")}`;
    }
  });
}

function initProtocolMatchmaker() {
  const root = document.getElementById("game-protocol-matchmaker");
  if (!root) return;
  const scenarioEl = root.querySelector("[data-scenario]");
  const out = root.querySelector(".game-output");
  let idx = 0;
  let score = 0;

  const scenarios = [
    {
      text: "1. ChatGPT-style live typing response (server -> user only).",
      answer: "SSE",
      why: "SSE (Server-Sent Events) is lightweight and built for 1-way server-to-client token streaming.",
    },
    {
      text: "2. Real-time AI Voice Assistant (user interrupts AI mid-sentence).",
      answer: "WebSocket",
      why: "WebSockets allow full-duplex (2-way) audio/text streaming at the same time.",
    },
    {
      text: "3. Save user profile settings once and return JSON.",
      answer: "REST",
      why: "Standard REST POST/PUT is simplest for one-shot request/response.",
    },
  ];

  const render = () => {
    if (idx >= scenarios.length) {
      if (window.awardXP) window.awardXP("game-0005", 30);
      scenarioEl.textContent = `Finished! Score: ${score}/${scenarios.length} (+30 XP)`;
      return;
    }
    scenarioEl.textContent = scenarios[idx].text;
  };

  root.querySelectorAll("[data-proto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (idx >= scenarios.length) return;
      const pick = btn.dataset.proto;
      if (pick === scenarios[idx].answer) {
        score += 1;
        out.textContent = `CORRECT! ${scenarios[idx].why}`;
      } else {
        out.textContent = `NOT IDEAL. Best choice: ${scenarios[idx].answer}. ${scenarios[idx].why}`;
      }
      idx += 1;
      render();
    });
  });

  root.querySelector("[data-reset]").addEventListener("click", () => {
    idx = 0;
    score = 0;
    out.textContent = "Choose REST, SSE, or WebSocket for each real-time AI scenario.";
    render();
  });

  render();
}

function initBugHunter() {
  const root = document.getElementById("game-bug-hunter");
  if (!root) return;
  const out = root.querySelector(".game-output");
  root.querySelectorAll("[data-bug]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bug = btn.dataset.bug;
      const notes = {
        sleep: "CAUGHT! Line 4 uses time.sleep(2) inside async def — use await asyncio.sleep(2) or async httpx!",
        schema: "CAUGHT! Line 8 trusts raw LLM dict without Pydantic — wrap it in BaseModel.model_validate()!",
        timeout: "CAUGHT! Line 11 awaits external API without asyncio.wait_for(..., timeout=5.0)!",
      };
      if (window.awardXP) window.awardXP(`game-0006-${bug}`, 15);
      out.textContent = notes[bug] || "Keep hunting!";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initEventLoopChef();
  initSchemaGuard();
  initTokenStreamer();
  initGuardrailBuilder();
  initProtocolMatchmaker();
  initBugHunter();
});
