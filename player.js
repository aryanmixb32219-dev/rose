// Silent playback for the website. The artwork is a single keyboard-accessible button.
const button = document.querySelector("button");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let playing = !motion.matches;
let elapsed = 0, previous = null, request = 0;
function tick(now) {
  if (previous !== null) elapsed = (elapsed + (now - previous) / 1000) % L;
  previous = now;
  frame(elapsed);
  request = requestAnimationFrame(tick);
}
function update() {
  cancelAnimationFrame(request);
  previous = null;
  button.setAttribute("aria-label", (playing ? "Pause" : "Play") + " A Rose for You");
  button.title = playing ? "Pause" : "Play";
  if (playing && !document.hidden) request = requestAnimationFrame(tick);
}
window.addEventListener("load", async () => {
  try {
    if (languages.length !== 143 || [0,1].some(i => new Set(languages.map(row => row[i])).size !== 143)) {
      throw Error("Expected 143 distinct languages and phrases");
    }
    await init();
    if (playing) frame(0);
    else cover();
    canvas.hidden = false;
    button.disabled = false;
    button.onclick = () => { playing = !playing; update(); };
    motion.addEventListener("change", () => { playing = !motion.matches; update(); });
    document.addEventListener("visibilitychange", update);
    update();
  } catch (error) {
    console.warn("Showing the still cover.", error);
  }
});
