const btn = document.getElementById("startBtn");
const overlay = document.getElementById("startOverlay");
const music = document.getElementById("bgMusic");

btn.addEventListener("click", () => {
  music.volume = 0.4;
  music.play();
  overlay.style.display = "none";
});
