const VIDEO_CONFIG = {
  label: "Ta vidéo surprise",
  src: "kk.mp4", // Mets ici le chemin ou l'URL de ta vidéo MP4
  poster: "media/grace-poster.jpg" // Optionnel : image d'aperçu avant lecture
};

const universe = document.getElementById("universe");
const envelopeArea = document.getElementById("envelopeArea");
const envelope = document.getElementById("envelope");
const instruction = document.getElementById("instruction");
const continueBtn = document.getElementById("continue1");
const toScreen3Btn = document.getElementById("toScreen3");
const restartBtn = document.getElementById("restartBtn");

const videoLabel = document.getElementById("videoLabel");
const videoEl = document.getElementById("videoEl");

let opened = false;

for (let i = 0; i < 80; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 3}s`;
  universe.appendChild(star);
}

function initVideo() {
  videoLabel.textContent = VIDEO_CONFIG.label;
  videoEl.src = VIDEO_CONFIG.src;
  if (VIDEO_CONFIG.poster) videoEl.poster = VIDEO_CONFIG.poster;
}

function petals() {
  const symbols = ["🌹", "🌸", "💗", "💕", "❤️"];
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.className = "petal";
      p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      p.style.left = `${Math.random() * 100}vw`;
      p.style.fontSize = `${15 + Math.random() * 18}px`;
      p.style.animationDuration = `${5 + Math.random() * 4}s`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 9000);
    }, i * 180);
  }
}

function goTo(num) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(`screen${num}`).classList.add("active");
  window.scrollTo(0, 0);
  if (num !== 2) videoEl.pause();
  if (num === 3) petals();
}

envelopeArea.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  instruction.textContent = "Une lettre écrite avec amour... ❤️";
  setTimeout(() => continueBtn.classList.remove("hidden"), 1000);
  petals();
});

continueBtn.addEventListener("click", () => goTo(2));
toScreen3Btn.addEventListener("click", () => goTo(3));

restartBtn.addEventListener("click", () => {
  opened = false;
  videoEl.pause();
  videoEl.currentTime = 0;
  envelope.classList.remove("open");
  continueBtn.classList.add("hidden");
  instruction.textContent = "✨ Touche le sceau pour ouvrir ✨";
  goTo(1);
});

initVideo();

/* ===== Effets wow ===== */

// Étoiles filantes
setInterval(() => {
  const s = document.createElement("div");
  s.className = "shooting";
  s.style.left = `${Math.random() * 70}vw`;
  s.style.top = `${Math.random() * 40}vh`;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1300);
}, 2800);

// Explosion de cœurs à chaque toucher
function burst(x, y, count = 10) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement("span");
    h.className = "burst";
    h.textContent = "♥";
    const a = (i / count) * Math.PI * 2;
    const d = 50 + Math.random() * 70;
    h.style.left = `${x}px`;
    h.style.top = `${y}px`;
    h.style.fontSize = `${12 + Math.random() * 16}px`;
    h.style.setProperty("--x", `${Math.cos(a) * d}px`);
    h.style.setProperty("--y", `${Math.sin(a) * d}px`);
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1000);
  }
}
document.addEventListener("pointerdown", (e) => {
  if (e.target !== videoEl) burst(e.clientX, e.clientY);
});

// La lettre s'écrit toute seule
const letter = document.querySelector(".letter-card p");
const letterText = letter.textContent.replace(/\s+/g, " ").trim();
let typing;
function typeLetter() {
  clearInterval(typing);
  letter.style.minHeight = `${letter.offsetHeight}px`;
  letter.textContent = "";
  let i = 0;
  typing = setInterval(() => {
    letter.textContent = letterText.slice(0, ++i);
    if (i >= letterText.length) clearInterval(typing);
  }, 45);
}
continueBtn.addEventListener("click", typeLetter);

// Grand cœur de particules qui bat
const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");
canvas.width = canvas.height = 720;
let dots = [];
let frame;
function startHeart() {
  cancelAnimationFrame(frame);
  dots = Array.from({ length: 900 }, (_, i) => {
    const t = Math.random() * Math.PI * 2;
    const r = i < 600 ? 0.93 + Math.random() * 0.1 : Math.sqrt(Math.random()) * 0.9;
    return {
      tx: 16 * Math.sin(t) ** 3 * r * 20,
      ty: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * r * 20,
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 1400,
      c: ["#ff3e78", "#ff7aa5", "#ffd1de", "#e8c77a"][i % 4],
    };
  });
  const draw = (time) => {
    if (!document.getElementById("screen3").classList.contains("active")) return;
    ctx.clearRect(0, 0, 720, 720);
    const beat = 1 + 0.07 * Math.max(0, Math.sin(time / 180)) ** 4;
    for (const d of dots) {
      d.x += (d.tx * beat - d.x) * 0.045;
      d.y += (d.ty * beat - d.y) * 0.045;
      ctx.fillStyle = d.c;
      ctx.beginPath();
      ctx.arc(360 + d.x, 340 + d.y, 3, 0, 7);
      ctx.fill();
    }
    ctx.fillStyle = "#fff";
    ctx.font = "700 110px 'Dancing Script', cursive";
    ctx.textAlign = "center";
    ctx.fillText("Grâce", 360, 360);
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
}
toScreen3Btn.addEventListener("click", startHeart);

// Petite mélodie douce (boîte à musique), sans fichier audio
const soundBtn = document.getElementById("soundBtn");
const notes = [523, 659, 784, 1047, 440, 523, 659, 880, 349, 440, 523, 698, 392, 494, 587, 784];
let audio, melody, step = 0;
function playNote() {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = notes[step++ % notes.length];
  gain.gain.setValueAtTime(0.08, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 1.4);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 1.5);
}
function setMusic(on) {
  clearInterval(melody);
  melody = null;
  if (on) {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    melody = setInterval(playNote, 420);
  }
  soundBtn.textContent = on ? "🔇 Couper" : "🎵 Musique";
}
soundBtn.addEventListener("click", () => setMusic(!melody));
envelopeArea.addEventListener("click", () => { if (!melody) setMusic(true); });
videoEl.addEventListener("play", () => setMusic(false));
