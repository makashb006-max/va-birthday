const startDate = new Date("January 1, 2026 00:00:00").getTime();
const targetDate = new Date("January 1, 2027 00:00:00").getTime();

const openBtn = document.getElementById("open-surprise-btn");
const statusText = document.getElementById("status-text");

function updateCountdownPage() {
  const now = Date.now();
  const diff = targetDate - now;

  // Update progress bar
  const totalDuration = targetDate - startDate;
  const elapsed = Math.min(Math.max(now - startDate, 0), totalDuration);
  const percent = ((elapsed / totalDuration) * 100).toFixed(2);
  document.getElementById("progress-fill").style.width = percent + "%";
  document.getElementById("progress-pct").textContent = percent + "%";

  if (diff <= 0) {
    // UNLOCKED
    statusText.textContent = "🎂 It's finally 01-01-2027! Happy Birthday, Varsha! 🎂";
    document.getElementById("cd-days").textContent = "00";
    document.getElementById("cd-hours").textContent = "00";
    document.getElementById("cd-minutes").textContent = "00";
    document.getElementById("cd-seconds").textContent = "00";

    if (openBtn) {
      openBtn.href = "main.html";
      openBtn.classList.remove("locked-btn");
      openBtn.textContent = "Open Birthday Surprise 🎁";
      openBtn.removeAttribute("aria-disabled");
    }
    return;
  }

  // LOCKED
  if (openBtn) {
    openBtn.href = "javascript:void(0)";
    openBtn.classList.add("locked-btn");
    openBtn.textContent = "🔒 Unlocks on 01-01-2027";
    openBtn.setAttribute("aria-disabled", "true");
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-seconds").textContent = String(s).padStart(2, "0");
}

updateCountdownPage();
setInterval(updateCountdownPage, 1000);
