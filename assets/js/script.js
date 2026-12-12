document.addEventListener("DOMContentLoaded", () => {
  setupTyping();
});

function setupTyping() {
  const target = document.querySelector("#typed");
  if (!target) return;
  const phrases = ["Hello, I'm a Researcher", "Hello, I'm an Engineer"];
  let phrase = 0;
  let phase = "hold";
  let timer = 0;
  target.textContent = phrases[0];

  function schedule(delay) {
    clearTimeout(timer);
    if (!document.hidden) timer = setTimeout(tick, delay);
  }

  function tick() {
    const next = phrases[(phrase + 1) % phrases.length];
    if (phase === "hold") {
      phase = "erase";
      schedule(45);
    } else if (phase === "erase") {
      let common = 0;
      while (phrases[phrase][common] === next[common] && common < next.length) common++;
      if (target.textContent.length > common) {
        target.textContent = target.textContent.slice(0, -1);
        schedule(45);
      } else {
        phrase = (phrase + 1) % phrases.length;
        phase = "type";
        schedule(200);
      }
    } else {
      target.textContent = phrases[phrase].slice(0, target.textContent.length + 1);
      if (target.textContent === phrases[phrase]) {
        phase = "hold";
        schedule(1700);
      } else schedule(80);
    }
  }

  document.addEventListener("visibilitychange", () => schedule(500));
  schedule(1700);
}
