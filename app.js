// ============================================================
//  Sholay Quiz — Father's Day Gift
// ============================================================

const ALL_QUESTIONS = [
  {
    dialogue: "Aree o Samba!\nKitne aadmi the?",
    options: ["Gabbar Singh", "Jai", "Veeru", "Thakur"],
  },
  {
    dialogue: "Jo dar gaya,\nsamjho mar gaya.",
    options: ["Gabbar Singh", "Jai", "Thakur", "Samba"],
  },
  {
    dialogue: "Basanti, inn kutton ke\nsaamne mat nachna!",
    options: ["Veeru", "Jai", "Gabbar Singh", "Thakur"],
  },
  {
    dialogue: "Chal Dhanno! Aaj teri\nBasanti ki izzat ka sawaal hai.",
    options: ["Basanti", "Radha", "Mausi", "Anarkali"],
  },
  {
    dialogue: "Hum angrezon ke\nzamane ke jailor hain!",
    options: ["Jailor Asrani", "Thakur", "Jai", "Ramlal"],
  },
  {
    dialogue: "Aadhe idhar jao, aadhe\nudhar jao, baaki mere peeche aao!",
    options: ["Jailor Asrani", "Gabbar Singh", "Thakur", "Veeru"],
  },
  {
    dialogue: "Yeh haath humka\nde de, Thakur!",
    options: ["Gabbar Singh", "Samba", "Jai", "Veeru"],
  },
  {
    dialogue: "Kutte, kamine,\nmain tera khoon pee jaoonga!",
    options: ["Veeru", "Jai", "Thakur", "Gabbar Singh"],
  },
  {
    dialogue: "Tumhara naam\nkya hai, Basanti?",
    options: ["Jai", "Veeru", "Thakur", "Gabbar Singh"],
  },
  {
    dialogue: "Itna sannata\nkyun hai bhai?",
    options: ["Rahim Chacha", "Jai", "Veeru", "Thakur"],
  },
  {
    dialogue: "Loha lohe\nko katata hai.",
    options: ["Thakur", "Jai", "Gabbar Singh", "Veeru"],
  },
  {
    dialogue:
      "Kutton ki tarah jeene se toh\nbehtar hai, sheron ki tarah marna.",
    options: ["Thakur", "Jai", "Veeru", "Gabbar Singh"],
  },
  {
    dialogue: "Arre, o Sambha! Yeh haath\nmujhe de de, Thakur jeene nahi dega.",
    options: ["Gabbar Singh", "Veeru", "Jai", "Samba"],
  },
  {
    dialogue: "Suar ke bachcho!\nMujhe zinda chhod diya.",
    options: ["Gabbar Singh", "Thakur", "Jai", "Veeru"],
  },
  {
    dialogue: "Tera kya hoga,\nRe Kaalia?",
    options: ["Gabbar Singh", "Samba", "Jai", "Thakur"],
  },
  {
    dialogue: "Holi kab hai? Holi kab hai?\nKab hai Holi?",
    options: ["Gabbar Singh", "Veeru", "Basanti", "Jai"],
  },
  {
    dialogue: "Bahut yaarana lagta hai,\nsardar humse.",
    options: ["Gabbar Singh", "Jai", "Veeru", "Thakur"],
  },
  // ── Veeru ──────────────────────────────────────
  {
    dialogue: "Main abhi is paani ki\ntaaki se kood jaoonga!",
    options: ["Veeru", "Jai", "Thakur", "Ramlal"],
  },
  {
    dialogue: "Jab tak baithne ko na kaho,\nhum nahi baithenge.",
    options: ["Veeru", "Jai", "Basanti", "Thakur"],
  },
  {
    dialogue: "Basanti! Apna muh\nbandh rakh!",
    options: ["Veeru", "Jai", "Thakur", "Gabbar Singh"],
  },

  // ── Jai ────────────────────────────────────────
  {
    dialogue: "Yaar, sun. Ek kaam karte hain.\nToss karte hain.",
    options: ["Jai", "Veeru", "Thakur", "Basanti"],
  },
  {
    dialogue: "Kya tum hamesha\nyahan akele rehti ho?",
    options: ["Jai", "Veeru", "Thakur", "Ramlal"],
  },
  {
    dialogue: "Veeru, yeh nahi hoga.\nIse chhod do ab.",
    options: ["Jai", "Veeru", "Thakur", "Gabbar Singh"],
  },

  // ── Thakur ─────────────────────────────────────
  {
    dialogue: "Main unhe apne haathon\nse maarna chahta tha.",
    options: ["Thakur", "Jai", "Veeru", "Ramlal"],
  },
  {
    dialogue: "Tumhara kaam sirf\nGabbar ko pakad ke laana hai.",
    options: ["Thakur", "Ramlal", "Jai", "Rahim Chacha"],
  },

  // ── Samba ──────────────────────────────────────
  {
    dialogue: "Sardar!\nTeen the.",
    options: ["Samba", "Kaalia", "Jai", "Veeru"],
  },
  {
    dialogue: "Sardar, woh log toh\nbahut khatarnak lagte hain!",
    options: ["Samba", "Kaalia", "Jai", "Ramlal"],
  },

  // ── Basanti ────────────────────────────────────
  {
    dialogue: "Arey O Dhanno! Lagti hai\ntujhe bhi unse pyaar!",
    options: ["Basanti", "Radha", "Mausi", "Jai"],
  },

  // ── Kaalia ─────────────────────────────────────
  {
    dialogue: "Sardar, unhe chhod do.\nWoh bahut taaqatwar hain.",
    options: ["Kaalia", "Samba", "Veeru", "Ramlal"],
  },
  // ── Samba ──────────────────────────────────────
  {
    dialogue: "Sardar!\nPachaas hazaar!",
    options: ["Samba", "Kaalia", "Veeru", "Jai"],
  },

  // ── Jai ────────────────────────────────────────
  {
    dialogue: "Kya tum roz\nyahan diya jalati ho?",
    options: ["Jai", "Veeru", "Thakur", "Ramlal"],
  },
  {
    dialogue: "Veeru, yeh toh\nhona hi tha.",
    options: ["Jai", "Veeru", "Thakur", "Basanti"],
  },

  // ── Veeru ──────────────────────────────────────
  {
    dialogue: "Ek baar mera dil\nkaha aur main maan gaya.",
    options: ["Veeru", "Jai", "Thakur", "Gabbar Singh"],
  },
  {
    dialogue: "Are yaar! Itna\nbhi mat rona!",
    options: ["Veeru", "Jai", "Basanti", "Samba"],
  },

  // ── Thakur ─────────────────────────────────────
  {
    dialogue: "Gabbar ne mere\nparivar ko barbad kar diya.",
    options: ["Thakur", "Jai", "Ramlal", "Rahim Chacha"],
  },

  // ── Basanti ────────────────────────────────────
  {
    dialogue: "Arre main toh bas\nyahi kehna chahti thi!",
    options: ["Basanti", "Radha", "Mausi", "Jai"],
  },
  {
    dialogue: "Dhanno, aaj toh\nhum bach gaye!",
    options: ["Basanti", "Radha", "Mausi", "Veeru"],
  },

  // ── Radha ──────────────────────────────────────
  {
    dialogue: "Nahin... aap yahan\nnahi ruk sakte.",
    options: ["Radha", "Basanti", "Mausi", "Jai"],
  },

  // ── Mausi ──────────────────────────────────────
  {
    dialogue: "Shaadi pakki! Kal se\ntayyari shuru hogi!",
    options: ["Mausi", "Radha", "Basanti", "Thakur"],
  },

  // ── Kaalia ─────────────────────────────────────
  {
    dialogue: "Sardar, woh dono toh\nbahut shaatir nikle!",
    options: ["Kaalia", "Samba", "Jai", "Ramlal"],
  },
];

const QUESTIONS_PER_ROUND = 10;

let quiz = [];
let qIdx = 0;
let score = 0;
let answered = false;
let difficulty = "hard";
let playerAnswers = [];
let streak = 0;

// ── DOM refs ────────────────────────────────────────────────
const scrDedication = document.getElementById("screen-dedication");
const scrWelcome = document.getElementById("screen-welcome");
const scrQuiz = document.getElementById("screen-quiz");
const scrResult = document.getElementById("screen-result");
const scrReview = document.getElementById("screen-review");
const allScreens = [scrDedication, scrWelcome, scrQuiz, scrResult, scrReview];

const elQCounter = document.getElementById("q-counter");
const elProgressFill = document.getElementById("progress-fill");
const elDialogue = document.getElementById("dialogue-text");
const elOptions = Array.from(document.querySelectorAll(".option-btn"));
const elFeedback = document.getElementById("feedback");
const elFeedbackText = document.getElementById("feedback-text");
const elBtnNext = document.getElementById("btn-next");
const elScoreValue = document.getElementById("score-value");
const elVerdict = document.getElementById("verdict");
const elVerdictSub = document.getElementById("verdict-sub");
const btnLetsGo = document.getElementById("btn-lets-go");
const btnStart = document.getElementById("btn-start");
const btnReplay = document.getElementById("btn-replay");
const btnReview = document.getElementById("btn-review");
const btnReviewBack = document.getElementById("btn-review-back");
const elBestScore = document.getElementById("best-score");
const elStreakBadge = document.getElementById("streak-badge");

// ── Sound effects (Web Audio API — no files needed) ──────────
let audioCtx = null;

function getAudio() {
  if (!audioCtx)
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playCorrect() {
  try {
    const ctx = getAudio();
    // Two rising tones — cheerful "ding-ding"
    [0, 0.12].forEach((delay, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.value = i === 0 ? 523 : 784; // C5 → G5
      gain.gain.setValueAtTime(0.28, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + delay + 0.35,
      );
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.36);
    });
  } catch (e) {}
}

function playWrong() {
  try {
    const ctx = getAudio();
    // Low descending buzz — subtle "uh-oh"
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.33);
  } catch (e) {}
}

// ── Helpers ─────────────────────────────────────────────────
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuiz() {
  const pool =
    difficulty === "easy"
      ? ALL_QUESTIONS.filter((q) => q.options[0] === "Gabbar Singh")
      : ALL_QUESTIONS;
  const picked = shuffle(pool).slice(
    0,
    Math.min(QUESTIONS_PER_ROUND, pool.length),
  );
  quiz = picked.map((q) => {
    const order = shuffle([0, 1, 2, 3]);
    const shuffled = order.map((i) => q.options[i]);
    const correctIdx = order.indexOf(0);
    return { dialogue: q.dialogue, shuffled, correctIdx };
  });
  playerAnswers = [];
  streak = 0;
}

// ── Screen switching ─────────────────────────────────────────
function showScreen(next) {
  allScreens.forEach((s) => {
    s.classList.remove("active", "fade-in");
    s.style.display = "none";
  });
  next.style.display = "flex";
  next.style.opacity = "1";
  void next.offsetWidth;
  next.classList.add("active", "fade-in");
}

// ── Quiz rendering ───────────────────────────────────────────
function renderQuestion() {
  const q = quiz[qIdx];
  answered = false;

  elQCounter.textContent = `Question ${qIdx + 1} / ${quiz.length}`;
  elProgressFill.style.width = `${(qIdx / quiz.length) * 100}%`;
  elDialogue.textContent = q.dialogue;

  elOptions.forEach((btn, i) => {
    btn.classList.remove(
      "border-correct",
      "border-wrong",
      "dimmed",
      "locked",
      "pulse",
    );
    btn.querySelector(".option-label").textContent = q.shuffled[i];
  });

  elFeedback.classList.remove("show");
  elFeedbackText.textContent = "";
}

function handleAnswer(idx) {
  if (answered) return;
  answered = true;
  playerAnswers[qIdx] = idx;

  const q = quiz[qIdx];
  const correct = idx === q.correctIdx;
  if (correct) {
    score++;
    streak++;
    playCorrect();
    if (streak >= 2) showStreakBadge(streak);
  } else {
    streak = 0;
    playWrong();
    elStreakBadge.textContent = "";
    elStreakBadge.classList.remove("streak-pop");
  }

  elOptions.forEach((btn, i) => {
    btn.classList.add("locked");
    if (i === q.correctIdx) btn.classList.add("border-correct");
    else if (i === idx) btn.classList.add("border-wrong");
    else btn.classList.add("dimmed");
  });

  elOptions[idx].classList.add("pulse");
  setTimeout(() => elOptions[idx].classList.remove("pulse"), 460);

  elFeedbackText.textContent = correct
    ? "Sahi jawab! Ekdum sahi!"
    : `Galat! Yeh tha: ${q.shuffled[q.correctIdx]}`;
  elFeedbackText.className = `feedback-text ${correct ? "correct" : "wrong"}`;
  elBtnNext.textContent =
    qIdx + 1 < quiz.length ? "Next question" : "See your score";

  setTimeout(() => elFeedback.classList.add("show"), 120);
}

function goToNext() {
  if (!answered) return;
  if (qIdx + 1 >= quiz.length) {
    showResult();
  } else {
    qIdx++;
    const card = document.querySelector(".dialogue-card");
    const grid = document.getElementById("options");
    elFeedback.classList.remove("show");
    card.classList.add("slide-out");
    grid.classList.add("slide-out");
    setTimeout(() => {
      card.classList.remove("slide-out");
      grid.classList.remove("slide-out");
      renderQuestion();
      card.classList.add("slide-in");
      grid.classList.add("slide-in");
      setTimeout(() => {
        card.classList.remove("slide-in");
        grid.classList.remove("slide-in");
      }, 300);
    }, 220);
  }
}

// ── Result screen ────────────────────────────────────────────
function animateScoreTo(target) {
  const duration = 550;
  const startTime = performance.now();
  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    elScoreValue.textContent = `${Math.round(target * eased)} / ${quiz.length}`;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const colors = [
    "#e76f51",
    "#f4a261",
    "#e9c46a",
    "#2a9d63",
    "#4a1942",
    "#fff3e0",
  ];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: -12 - Math.random() * 40,
    w: Math.random() * 8 + 4,
    h: Math.random() * 5 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 3.5,
    vy: Math.random() * 2.5 + 1.5,
    angle: Math.random() * 360,
    spin: (Math.random() - 0.5) * 6,
    opacity: 1,
  }));

  let raf;
  const startTime = performance.now();

  function draw(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let anyAlive = false;
    pieces.forEach((p) => {
      if (p.opacity <= 0) return;
      anyAlive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.07;
      p.angle += p.spin;
      if (p.y > canvas.height * 0.75) p.opacity -= 0.025;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (anyAlive && now - startTime < 4500) {
      raf = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  raf = requestAnimationFrame(draw);
}

function showStreakBadge(n) {
  elStreakBadge.textContent = `🔥 ${n} in a row!`;
  elStreakBadge.classList.remove("streak-pop");
  void elStreakBadge.offsetWidth;
  elStreakBadge.classList.add("streak-pop");
}

function showResult() {
  showScreen(scrResult);
  elScoreValue.textContent = `0 / ${quiz.length}`;
  setTimeout(() => animateScoreTo(score), 200);

  const pct = score / quiz.length;
  const verdicts = [
    [1.0, "Jai Ho! Perfect score!", "Gabbar khud keh deta — Bahut khoob!"],
    [0.8, "Ek dum mast!", "You know Sholay like the back of your hand."],
    [0.6, "Not bad, not bad.", "Jai and Veeru would be impressed."],
    [0.4, "Thoda aur practice karo.", "Sholay rewatch recommended tonight."],
    [0, "Gabbar is disappointed.", "Koi baat nahi — tap Play again!"],
  ];
  const [, v, s] = verdicts.find(([min]) => pct >= min);
  elVerdict.textContent = v;
  elVerdictSub.textContent = s;

  const bestKey = `sholay_best_${difficulty}`;
  const prev = parseInt(localStorage.getItem(bestKey) || "0", 10);
  if (score > prev) localStorage.setItem(bestKey, score);
  const best = Math.max(score, prev);
  elBestScore.textContent =
    score > prev
      ? `🏆 New best: ${best} / ${quiz.length}!`
      : `Best: ${best} / ${quiz.length}`;

  setTimeout(launchConfetti, 350);
}

function showReview() {
  showScreen(scrReview);
  const list = document.getElementById("review-list");
  list.innerHTML = "";
  quiz.forEach((q, i) => {
    const chosen = playerAnswers[i];
    const isRight = chosen === q.correctIdx;
    const item = document.createElement("div");
    item.className = `review-item ${isRight ? "review-right" : "review-miss"}`;
    item.innerHTML = `
      <div class="review-meta">
        <span class="review-num">Q${i + 1}</span>
        <span class="review-badge">${isRight ? "✓" : "✗"}</span>
      </div>
      <p class="review-dialogue">"${q.dialogue.replace(/\n/g, " ")}"</p>
      ${
        !isRight
          ? `<p class="review-your">You answered: <span class="rw">${q.shuffled[chosen]}</span></p>`
          : ""
      }
      <p class="review-correct">Correct: <span class="rc">${
        q.shuffled[q.correctIdx]
      }</span></p>
    `;
    list.appendChild(item);
  });
}

// ── Start / replay ───────────────────────────────────────────
function startQuiz() {
  buildQuiz();
  qIdx = 0;
  score = 0;
  showScreen(scrQuiz);
  setTimeout(renderQuestion, 50);
}

// ── Init: show dedication screen first ───────────────────────
window.addEventListener("DOMContentLoaded", () => {
  scrDedication.style.display = "flex";
  scrDedication.style.opacity = "1";
  scrDedication.classList.add("active");
});

// ── Events ───────────────────────────────────────────────────
document.querySelectorAll(".diff-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    difficulty = btn.dataset.diff;
    document
      .querySelectorAll(".diff-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});
btnReview.addEventListener("click", showReview);
btnReviewBack.addEventListener("click", startQuiz);

btnLetsGo.addEventListener("click", () => showScreen(scrWelcome));
btnStart.addEventListener("click", startQuiz);
btnReplay.addEventListener("click", startQuiz);
elBtnNext.addEventListener("click", goToNext);
elOptions.forEach((btn) => {
  btn.addEventListener("click", () =>
    handleAnswer(parseInt(btn.dataset.idx, 10)),
  );
});

document.addEventListener("keydown", (e) => {
  if (!scrQuiz.classList.contains("active")) return;
  if (!answered) {
    const map = { a: 0, b: 1, c: 2, d: 3 };
    if (e.key.toLowerCase() in map) handleAnswer(map[e.key.toLowerCase()]);
  } else if (e.key === "Enter" || e.key === " ") {
    goToNext();
  }
});
