import { drawGauge, pressureAt } from "@/components/gauge/model";
import { SITE } from "@/lib/site";
import type { Instrument } from "./catalog";
import { Studio } from "./studio";
import { gasMeter, hygrometer, multimeter, thermometer } from "./meters";
import { balance, micrometer, tachometer } from "./mechanical";

const models = {
  electrical: multimeter, temperature: thermometer, humidity: hygrometer, gas: gasMeter,
  mass: balance, dimensions: micrometer, speed: tachometer,
};

export function simulate(
  canvas: HTMLCanvasElement, slider: HTMLInputElement, reading: HTMLElement,
  instrument: Instrument, setPlaying: (running: boolean) => void,
) {
  const context = canvas.getContext("2d");
  if (!context?.createConicGradient) return;
  const c = context;
  const { min, max, digits, id, unit } = instrument;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const logo = new Image();
  let playing = !motion.matches;
  let visible = false;
  let frame = 0;
  let lastTime = 0;
  let phase = 0;
  let fraction = 0.5;
  let from = fraction;
  let target = 0.75;
  let direction = 1;
  let elapsed = 0;
  let yaw = -0.32;
  let pitch = -0.12;
  let hover: { x: number; y: number } | undefined;
  let inverse: DOMMatrix | undefined;
  let drag: { x: number; y: number; start: number } | undefined;

  function paint() {
    const value = (min + fraction * (max - min)).toFixed(digits);
    const label = value + " " + unit;
    if (slider.getAttribute("aria-valuetext") !== label) {
      slider.value = value;
      slider.setAttribute("aria-valuetext", label);
      reading.textContent = label;
    }
    c.clearRect(0, 0, 660, 650);
    c.save();
    if (id === "pressure") {
      inverse = drawGauge(c, logo, Number(value), yaw * 180 / Math.PI, pitch * 180 / Math.PI);
    } else {
      const roll = id === "mass" ? 0 : id === "dimensions" ? -0.16 : 0.09;
      const s = new Studio(c, logo, yaw, id === "mass" ? pitch - 0.15 : pitch, roll);
      models[id](s, value, fraction, phase);
    }
    c.restore();
  }

  function schedule() {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(tick);
  }

  function tick(time: number) {
    frame = 0;
    if (time - lastTime < 16) return schedule();
    const dt = Math.min(50, time - lastTime);
    lastTime = time;
    const old = fraction;
    if (playing) {
      elapsed += dt;
      const t = Math.min(1, elapsed / 1650);
      fraction = from + (target - from) * t * t * (3 - 2 * t);
      if (elapsed >= 2900) {
        elapsed = 0;
        from = target;
        if (target === 1 || target === 0) direction = target === 1 ? -1 : 1;
        target += direction * 0.25;
      }
    }
    const spin = playing && id === "speed" && !motion.matches && fraction > 0;
    if (spin) phase = (phase + dt * fraction * 0.006) % (Math.PI * 2);
    const goalYaw = hover ? -0.3 + hover.x * 0.45 : -0.42 + fraction * 0.22;
    const goalPitch = hover ? -0.12 + hover.y * 0.32 : -0.12;
    const turning = !motion.matches && !drag && Math.abs(yaw - goalYaw) + Math.abs(pitch - goalPitch) > 0.001;
    if (turning) {
      const ease = 1 - Math.exp(-dt / 145);
      yaw += (goalYaw - yaw) * ease;
      pitch += (goalPitch - pitch) * ease;
    }
    if (turning || spin || old !== fraction) paint();
    if (turning || playing) schedule();
  }

  function play(on: boolean) {
    playing = on;
    setPlaying(on);
    if (playing) schedule();
  }

  function adjust(position: number) {
    if (playing) play(false);
    fraction = from = Math.max(0, Math.min(position, 1));
    elapsed = 0;
    direction = fraction === 1 ? -1 : 1;
    target = fraction === 1 ? 0.75 : (Math.floor(fraction * 4) + 1) / 4;
    paint();
  }

  function move(event: PointerEvent) {
    if (!event.isPrimary) return;
    const box = canvas.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    if (drag) {
      if (inverse) {
        const point = inverse.transformPoint({ x: x * canvas.width, y: y * canvas.height });
        if (Math.hypot(point.x, point.y) < 25 || point.y > 1.4 * Math.abs(point.x)) return;
        adjust(pressureAt(point) / 10);
      } else {
        adjust(drag.start + (event.clientX - drag.x) / (box.width * 0.62));
      }
    } else if (!motion.matches && event.pointerType === "mouse") {
      hover = { x: x - 0.5, y: y - 0.5 };
      schedule();
    }
  }

  function resize() {
    const scale = Math.min(2, canvas.clientWidth * Math.max(1.5, devicePixelRatio) / 660);
    canvas.width = Math.round(660 * scale);
    canvas.height = Math.round(650 * scale);
    c.setTransform(canvas.width / 660, 0, 0, canvas.height / 650, 0, 0);
    paint();
  }

  function visibility() {
    if (visible && !document.hidden) schedule();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  const controller = new AbortController();
  const options = { signal: controller.signal };
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY, start: fraction };
    if (inverse) move(event);
  }, options);
  // A fast horizontal swipe can start inertial scrolling in Chromium and
  // consume the next tap. Keep vertical swipes and pinch zoom native.
  canvas.addEventListener("touchmove", event => {
    if (!drag || !event.cancelable || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (Math.abs(touch.clientX - drag.x) > Math.abs(touch.clientY - drag.y)) {
      event.preventDefault();
    }
  }, { ...options, passive: false });
  canvas.addEventListener("pointermove", move, options);
  canvas.addEventListener("lostpointercapture", () => { drag = undefined; }, options);
  canvas.addEventListener("pointerleave", () => { hover = undefined; schedule(); }, options);
  slider.addEventListener("input", () => adjust((slider.valueAsNumber - min) / (max - min)), options);
  document.addEventListener("visibilitychange", visibility, options);
  motion.addEventListener("change", () => { if (motion.matches) play(false); }, options);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visibility();
  });
  const size = new ResizeObserver(resize);
  observer.observe(canvas);
  size.observe(canvas);
  logo.onload = paint;
  logo.src = SITE.logo;
  resize();
  play(playing);
  return {
    toggle: () => play(!playing),
    destroy() {
      logo.onload = null;
      controller.abort();
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}
