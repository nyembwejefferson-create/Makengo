const CARD_CONFIG = {
  mediaType: "audio", // "audio" | "video" | "none"
  mediaLabel: "Vocal / Chanson pour toi",
  mediaSrc: "media/voice.mp3" // ou "media/video.mp4"
};

const universe = document.getElementById("universe");
const envelopeArea = document.getElementById("envelopeArea");
const envelope = document.getElementById("envelope");
const instruction = document.getElementById("instruction");
const continueBtn = document.getElementById("continue1");
const toScreen3Btn = document.getElementById("toScreen3");
const restartBtn = document.getElementById("restartBtn");

const mediaBox = document.getElementById("mediaBox");
const mediaLabel = document.getElementById("mediaLabel");
const audioEl = document.getElementById("audioEl");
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

function initMedia() {
  if (!CARD_CONFIG.mediaSrc || CARD_CONFIG.mediaType === "none") return;
  mediaBox.classList.remove("hidden");
  mediaLabel.textContent = CARD_CONFIG.mediaLabel;

  if (CARD_CONFIG.mediaType === "video") {
    videoEl.classList.remove("hidden");
    videoEl.src = CARD_CONFIG.mediaSrc;
  } else {
    audioEl.classList.remove("hidden");
    audioEl.src = CARD_CONFIG.mediaSrc;
  }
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
  audioEl.pause();
  videoEl.pause();
  envelope.classList.remove("open");
  continueBtn.classList.add("hidden");
  instruction.textContent = "✨ Touche le sceau pour ouvrir ✨";
  goTo(1);
});

initMedia();


