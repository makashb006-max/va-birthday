let slideIndex = 0;
let autoPlay = true;
let slideTimer = null;

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");
const toggleBtn = document.getElementById("toggleAuto");

// Build navigation dots
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.className = "dot";
  dot.onclick = () => goToSlide(i);
  dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll(".dot");

function pauseAllVideos() {
  document.querySelectorAll("video").forEach((v) => {
    v.pause();
  });
}

function showSlide(index) {
  if (index >= slides.length) slideIndex = 0;
  else if (index < 0) slideIndex = slides.length - 1;
  else slideIndex = index;

  pauseAllVideos();

  slides.forEach((slide) => (slide.style.display = "none"));
  dots.forEach((dot) => dot.classList.remove("active"));

  const currentSlide = slides[slideIndex];
  currentSlide.style.display = "block";
  dots[slideIndex].classList.add("active");

  clearTimeout(slideTimer);

  const video = currentSlide.querySelector("video");
  if (video) {
    // Advance automatically when video finishes (if autoplay is enabled)
    video.currentTime = 0;
    video.onended = () => {
      if (autoPlay) changeSlide(1);
    };
  } else if (autoPlay) {
    // Show photos for 4 seconds
    slideTimer = setTimeout(() => changeSlide(1), 4000);
  }
}

function changeSlide(step) {
  showSlide(slideIndex + step);
}

function goToSlide(index) {
  showSlide(index);
}

toggleBtn.addEventListener("click", () => {
  autoPlay = !autoPlay;
  toggleBtn.textContent = autoPlay ? "⏸ Pause Slideshow" : "▶ Play Slideshow";
  if (autoPlay) {
    showSlide(slideIndex);
  } else {
    clearTimeout(slideTimer);
  }
});

// Start slideshow
showSlide(0);

// Lightweight confetti effect
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let w = (canvas.width = window.innerWidth);
let h = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});

const colors = ["#ff5e99", "#ffd166", "#06d6a0", "#a2d2ff", "#ffffff"];
const pieces = Array.from({ length: 70 }, () => ({
  x: Math.random() * w,
  y: Math.random() * h - h,
  r: Math.random() * 6 + 3,
  d: Math.random() * 2 + 1,
  color: colors[Math.floor(Math.random() * colors.length)],
}));

function drawConfetti() {
  ctx.clearRect(0, 0, w, h);
  pieces.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    p.y += p.d;
    p.x += Math.sin(p.y * 0.02);
    if (p.y > h) {
      p.y = -10;
      p.x = Math.random() * w;
    }
  });
  requestAnimationFrame(drawConfetti);
}
drawConfetti();
// Spawn floating balloons inside the cake stage
const balloonsLayer = document.getElementById("balloons-layer");
if (balloonsLayer) {
  const balloonColors = ["#ff5e99", "#ffd166", "#06d6a0", "#a2d2ff", "#ff99c8"];
  for (let i = 0; i < 8; i++) {
    const b = document.createElement("span");
    b.className = "balloon";
    b.style.left = `${8 + i * 11.5}%`;
    b.style.background = balloonColors[i % balloonColors.length];
    b.style.setProperty("--dur", `${7 + (i % 4) * 1.5}s`);
    b.style.setProperty("--delay", `${-i * 1.1}s`);
    balloonsLayer.appendChild(b);
  }
}

// Extra confetti burst on button click
const burstBtn = document.getElementById("burstBtn");
if (burstBtn && typeof pieces !== "undefined") {
  burstBtn.addEventListener("click", () => {
    for (let i = 0; i < 45; i++) {
      pieces.push({
        x: w * 0.5 + (Math.random() - 0.5) * 180,
        y: h * 0.35 + (Math.random() - 0.5) * 80,
        r: Math.random() * 6 + 3,
        d: Math.random() * 3.5 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    if (pieces.length > 220) {
      pieces.splice(0, pieces.length - 220);
    }
  });
}
// Web Audio "Happy Birthday" chime (no external audio file needed)
let audioCtx = null;
let chimeTimers = [];
let isPlayingChime = false;

const happyBirthdayNotes = [
  // "Hap-py Birth-day to you"
  { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.2 }, { f: 293.66, d: 0.55 },
  { f: 261.63, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 329.63, d: 1.0 },
  // "Hap-py Birth-day to you"
  { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.2 }, { f: 293.66, d: 0.55 },
  { f: 261.63, d: 0.55 }, { f: 392.00, d: 0.55 }, { f: 349.23, d: 1.0 },
  // "Hap-py Birth-day dear Var-sha"
  { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.2 }, { f: 523.25, d: 0.55 },
  { f: 440.00, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 329.63, d: 0.55 },
  { f: 293.66, d: 1.0 },
  // "Hap-py Birth-day to you"
  { f: 466.16, d: 0.35 }, { f: 466.16, d: 0.2 }, { f: 440.00, d: 0.55 },
  { f: 349.23, d: 0.55 }, { f: 392.00, d: 0.55 }, { f: 349.23, d: 1.2 },
];

function stopChime() {
  chimeTimers.forEach((id) => clearTimeout(id));
  chimeTimers = [];
  isPlayingChime = false;
  const musicBtn = document.getElementById("musicBtn");
  if (musicBtn) musicBtn.textContent = "🎵 Play Chime";
}

function playBirthdayChime() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  stopChime();
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === "suspended") audioCtx.resume();

  isPlayingChime = true;
  const musicBtn = document.getElementById("musicBtn");
  if (musicBtn) musicBtn.textContent = "🔇 Stop Chime";

  let offset = 0;
  happyBirthdayNotes.forEach((note) => {
    const startAt = offset;
    const timerId = setTimeout(() => {
      if (!isPlayingChime || !audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(note.f, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + note.d);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + note.d + 0.02);
    }, startAt * 1000);

    chimeTimers.push(timerId);
    offset += note.d + 0.04;
  });

  const endTimer = setTimeout(stopChime, offset * 1000 + 200);
  chimeTimers.push(endTimer);
}

const musicBtn = document.getElementById("musicBtn");
if (musicBtn) {
  musicBtn.addEventListener("click", () => {
    if (isPlayingChime) stopChime();
    else playBirthdayChime();
  });
}

// Auto-stop chime if a slideshow video starts playing
document.querySelectorAll("video").forEach((vid) => {
  vid.addEventListener("play", stopChime);
});
