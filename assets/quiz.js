// Shared EdTech UX: Theme Toggle, Code Copy Buttons, Quizzes, XP & Progress

const XP_KEY = "rt_ai_python_xp";
const DONE_KEY = "rt_ai_python_completed";
const THEME_KEY = "rt_ai_python_theme";
const AWARDED_KEY = "rt_ai_python_awarded";

function getJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function setJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage limits
  }
}

window.awardXP = function awardXP(eventId, amount) {
  const awarded = getJSON(AWARDED_KEY, []);
  if (awarded.includes(eventId)) return false;
  awarded.push(eventId);
  setJSON(AWARDED_KEY, awarded);
  const current = Number(localStorage.getItem(XP_KEY) || "0");
  localStorage.setItem(XP_KEY, String(current + amount));
  updateNavbarXP();
  return true;
};

function getLevelTitle(xp) {
  if (xp >= 250) return "Real-Time AI Engineer";
  if (xp >= 120) return "Async Architect";
  if (xp >= 40) return "Python Builder";
  return "Starter";
}

function updateNavbarXP() {
  const xp = Number(localStorage.getItem(XP_KEY) || "0");
  const done = getJSON(DONE_KEY, []).filter((id) => /^000[1-6]$/.test(id)).length;
  document.querySelectorAll("[data-xp-pill]").forEach((el) => {
    el.textContent = `${xp} XP · ${getLevelTitle(xp)} (${done}/6)`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Initialization & Toggle
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    const syncLabel = () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.textContent = isDark ? "Light Mode" : "Dark Mode";
    };
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      if (next === "dark") document.documentElement.setAttribute("data-theme", "dark");
      else document.documentElement.removeAttribute("data-theme");
      localStorage.setItem(THEME_KEY, next);
      syncLabel();
    });
    syncLabel();
  });

  // 2. Inject Copy Buttons on all <pre> code blocks
  document.querySelectorAll("pre").forEach((pre) => {
    if (pre.parentElement && pre.parentElement.classList.contains("code-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.type = "button";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.trim());
        copyBtn.textContent = "Copied!";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1400);
      } catch {
        copyBtn.textContent = "Select & Ctrl+C";
      }
    });
    wrap.appendChild(copyBtn);
  });

  // 3. Interactive Quiz Handler + XP Rewards
  document.querySelectorAll(".quiz-card").forEach((card, idx) => {
    const buttons = card.querySelectorAll(".quiz-btn");
    const feedback = card.querySelector(".quiz-feedback");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-correct", "is-wrong"));
        const isCorrect = btn.dataset.correct === "true";
        btn.classList.add(isCorrect ? "is-correct" : "is-wrong");
        let bonusNote = "";
        if (isCorrect) {
          const gained = window.awardXP(`quiz-${location.pathname}-${idx}`, 20);
          if (gained) bonusNote = " (+20 XP!)";
        }
        if (feedback) {
          feedback.textContent =
            (btn.dataset.feedback || (isCorrect ? "Correct!" : "Not quite — try another option.")) +
            bonusNote;
        }
      });
    });
  });

  // 4. Lesson Completion Progress + XP
  document.querySelectorAll("[data-lesson-toggle]").forEach((btn) => {
    const id = btn.dataset.lessonToggle;
    const render = () => {
      const done = getJSON(DONE_KEY, []).includes(id);
      btn.classList.toggle("is-done", done);
      btn.textContent = done ? "Completed (+50 XP) - Undo" : "Mark Lesson Complete (+50 XP)";
    };
    btn.addEventListener("click", () => {
      const list = getJSON(DONE_KEY, []);
      const idx = list.indexOf(id);
      if (idx >= 0) list.splice(idx, 1);
      else {
        list.push(id);
        window.awardXP(`lesson-${id}`, 50);
      }
      setJSON(DONE_KEY, list);
      render();
      updateNavbarXP();
    });
    render();
  });

  // 5. Index Page Progress Bar & Status Badges
  const progressBar = document.querySelector("[data-course-progress-bar]");
  const progressText = document.querySelector("[data-course-progress-text]");
  if (progressBar && progressText) {
    const total = 6;
    const done = getJSON(DONE_KEY, []);
    const count = done.filter((id) => /^000[1-6]$/.test(id)).length;
    const pct = Math.round((count / total) * 100);
    progressBar.style.width = `${pct}%`;
    progressText.textContent = `${count} / ${total} modules completed (${pct}%)`;
    document.querySelectorAll("[data-module-status]").forEach((el) => {
      const id = el.dataset.moduleStatus;
      if (done.includes(id)) {
        el.textContent = "Completed";
        el.style.background = "var(--ok-soft)";
        el.style.color = "var(--ok)";
      }
    });
  }

  updateNavbarXP();
});
