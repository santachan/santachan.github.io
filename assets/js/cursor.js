// Behavioural reimplementation based on inspection of https://seooyxx.com/.
// The original site's source file is not copied into this project.
(() => {
  function mountPointerFollower() {
    const follower = document.createElement("div");
    follower.className = "cursor-follower";
    follower.setAttribute("aria-hidden", "true");
    document.body.appendChild(follower);

    const settings = {
      diameter: 15,
      hoverDiameter: 40,
      easing: 0.15,
      attractionMargin: 40,
    };
    const mouse = { x: -100, y: -100 };
    const display = { x: -100, y: -100, scaleX: 1, scaleY: 1, angle: 0 };
    let hasMouse = false;
    let targets = [];
    let attractedTo = null;

    function measureNavigation() {
      targets = Array.from(document.querySelectorAll(".site-name, .site-header nav a"), element => {
        const bounds = element.getBoundingClientRect();
        return {
          element,
          centerX: bounds.left + bounds.width / 2,
          centerY: bounds.top + bounds.height / 2,
          radius: Math.max(bounds.width, bounds.height) / 2 + settings.attractionMargin,
        };
      });
    }

    function trackMouse(event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!hasMouse) {
        hasMouse = true;
        display.x = mouse.x;
        display.y = mouse.y;
      }

      let nearest = null;
      let nearestDistance = Infinity;
      for (const target of targets) {
        const distance = Math.hypot(mouse.x - target.centerX, mouse.y - target.centerY);
        if (distance < target.radius && distance < nearestDistance) {
          nearest = target;
          nearestDistance = distance;
        }
      }
      if (attractedTo && attractedTo !== nearest) attractedTo.element.style.transform = "";
      attractedTo = nearest;
    }

    function render() {
      let x = mouse.x;
      let y = mouse.y;
      let scaleX = 1;
      let scaleY = 1;
      let angle = display.angle;
      let diameter = settings.diameter;

      if (attractedTo) {
        const dx = mouse.x - attractedTo.centerX;
        const dy = mouse.y - attractedTo.centerY;
        x = attractedTo.centerX + dx * 0.3;
        y = attractedTo.centerY + dy * 0.3;
        angle = Math.atan2(dy, dx);
        diameter = settings.hoverDiameter;
        const strain = Math.min(Math.hypot(dx, dy) / (attractedTo.radius * 0.6), 1);
        scaleX = Math.min(1 + strain * 0.25, 1.3);
        scaleY = Math.max(1 - strain * 0.15, 0.8);
        attractedTo.element.style.transition = "none";
        attractedTo.element.style.transform = `translate3d(${dx * 0.15}px, ${dy * 0.15}px, 0)`;
      }

      display.x += (x - display.x) * settings.easing;
      display.y += (y - display.y) * settings.easing;
      display.scaleX += (scaleX - display.scaleX) * settings.easing;
      display.scaleY += (scaleY - display.scaleY) * settings.easing;
      let angleDifference = angle - display.angle;
      while (angleDifference > Math.PI) angleDifference -= 2 * Math.PI;
      while (angleDifference < -Math.PI) angleDifference += 2 * Math.PI;
      display.angle += angleDifference * settings.easing;

      follower.style.width = `${diameter}px`;
      follower.style.height = `${diameter}px`;
      follower.style.transform = `translate3d(${display.x}px, ${display.y}px, 0) translate(-50%, -50%) rotate(${display.angle}rad) scale(${display.scaleX}, ${display.scaleY})`;
      follower.style.opacity = hasMouse ? "1" : "0";
      requestAnimationFrame(render);
    }

    measureNavigation();
    window.addEventListener("resize", measureNavigation);
    window.addEventListener("scroll", measureNavigation, { passive: true });
    window.addEventListener("mousemove", trackMouse);
    setInterval(measureNavigation, 1000);
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPointerFollower);
  else mountPointerFollower();
})();
