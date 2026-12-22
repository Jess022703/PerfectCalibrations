"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import type { Lang } from "@/lib/i18n";
import { drawGauge, pressureAt } from "./model";
import styles from "./gauge.module.css";

const labels = {
  en: { pressure: "Simulated pressure in bar", pause: "Pause demo", play: "Play demo", drag: "Drag the needle" },
  es: { pressure: "Presión simulada en bar", pause: "Pausar demo", play: "Ver demo", drag: "Mueva la aguja" },
};

// Move between test points, then hold each reading still long enough to read it.
const readings = [0, 2.5, 5, 7.5, 10, 7.5, 5, 2.5];

export default function PressureGauge({ lang }: { lang: Lang }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const toggle = useRef<() => void>(null);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const text = labels[lang];

  useEffect(() => {
    const surface = canvas.current!;
    const slider = dial.current!;
    const context = surface.getContext("2d");
    if (!context?.createConicGradient) return;
    const ctx = context;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const logo = new Image();
    let running = !motion.matches;
    let visible = false;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let step = running ? 3 : 4;
    let pressure = running ? 2.5 : 7.5;
    let start = pressure;
    let yaw = running ? -38 : -23;
    let pitch = -5;
    let targetYaw = -23;
    let targetPitch = pitch;
    let hovering = false;
    let inverse: DOMMatrix;

    function paint() {
      ctx.clearRect(0, 0, 660, 650);
      inverse = drawGauge(ctx, logo, pressure, yaw, pitch);
      const value = pressure.toFixed(1);
      if (slider.getAttribute("aria-valuenow") !== value) {
        slider.setAttribute("aria-valuenow", value);
        slider.setAttribute("aria-valuetext", value + " bar");
      }
    }

    function requestFrame() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(animate);
    }

    function animate(time: number) {
      frame = 0;
      // Avoid redrawing the entire instrument at high refresh rates.
      if (time - last < 15) return requestFrame();
      const dt = Math.min(time - last, 48);
      last = time;
      // A small change of view as pressure builds also shows the depth on touch screens.
      if (running && !hovering && !motion.matches) targetYaw = -29 + pressure * 1.6;
      const turning = Math.abs(targetYaw - yaw) + Math.abs(targetPitch - pitch) > 0.03;
      if (turning) {
        const ease = 1 - Math.exp(-dt / (hovering ? 115 : 320));
        yaw += (targetYaw - yaw) * ease;
        pitch += (targetPitch - pitch) * ease;
      }
      const before = pressure;
      if (running) {
        elapsed += dt;
        const target = readings[step];
        const duration = 700 + Math.abs(target - start) * 180;
        const t = Math.min(elapsed / duration, 1);
        pressure = start + (target - start) * t * t * (3 - 2 * t);
        if (elapsed > duration + 1450) {
          start = target;
          step = (step + 1) % readings.length;
          elapsed = 0;
        }
      }
      if (before !== pressure || turning) paint();
      if (running || turning) requestFrame();
    }

    function play(on: boolean) {
      running = on;
      setPlaying(on);
      if (running) requestFrame();
      else {
        targetYaw = yaw;
        targetPitch = pitch;
      }
    }

    function manual(value: number) {
      play(false);
      pressure = start = Math.max(0, Math.min(10, Math.round(value * 10) / 10));
      elapsed = 0;
      step = readings.findIndex((point) => point > pressure);
      if (step === -1) step = readings.indexOf(10) + 1;
      paint();
    }

    function aim(event: PointerEvent) {
      const box = surface.getBoundingClientRect();
      const point = inverse.transformPoint({
        x: (event.clientX - box.left) * surface.width / box.width,
        y: (event.clientY - box.top) * surface.height / box.height,
      });
      if (Math.hypot(point.x, point.y) < 25) return;
      // Outside the scale, stay at the nearest stop instead of wrapping 10 to 0.
      if (point.y > 1.5 * Math.abs(point.x)) {
        if (event.type === "pointermove") manual(pressure > 5 ? 10 : 0);
        return;
      }
      manual(pressureAt(point));
    }

    function press(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      slider.setPointerCapture(event.pointerId);
      play(false);
      aim(event);
    }

    function move(event: PointerEvent) {
      if (slider.hasPointerCapture(event.pointerId)) return aim(event);
      if (motion.matches || event.pointerType !== "mouse" || event.buttons) return;
      hovering = true;
      const box = slider.getBoundingClientRect();
      targetYaw = -33 + 29 * (event.clientX - box.left) / box.width;
      targetPitch = -16 + 24 * (event.clientY - box.top) / box.height;
      requestFrame();
    }

    function resetView() {
      hovering = false;
      targetYaw = -23;
      targetPitch = -5;
      requestFrame();
    }

    function key(event: KeyboardEvent) {
      const values: Record<string, number> = {
        Home: 0, End: 10, PageUp: pressure + 1, PageDown: pressure - 1,
        ArrowUp: pressure + 0.1, ArrowRight: pressure + 0.1,
        ArrowDown: pressure - 0.1, ArrowLeft: pressure - 0.1,
      };
      if (!Object.hasOwn(values, event.key)) return;
      event.preventDefault();
      manual(values[event.key]);
    }

    function resize() {
      const scale = Math.min(2, surface.clientWidth * Math.max(1.5, window.devicePixelRatio) / 660);
      surface.width = Math.round(660 * scale);
      surface.height = Math.round(650 * scale);
      ctx.setTransform(surface.width / 660, 0, 0, surface.height / 650, 0, 0);
      paint();
    }

    function visibility() {
      if (visible && !document.hidden) requestFrame();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function preference() {
      if (motion.matches) {
        play(false);
        yaw = targetYaw = -23;
        pitch = targetPitch = -5;
        paint();
      }
    }

    toggle.current = () => play(!running);
    logo.onload = paint;
    logo.src = SITE.logo;
    resize();
    play(running);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibility();
    });
    observer.observe(surface);
    const size = new ResizeObserver(resize);
    size.observe(surface);
    const events = new AbortController();
    const options = { signal: events.signal };
    document.addEventListener("visibilitychange", visibility, options);
    motion.addEventListener("change", preference, options);
    slider.addEventListener("pointerdown", press, options);
    slider.addEventListener("pointermove", move, options);
    slider.addEventListener("pointerleave", resetView, options);
    slider.addEventListener("keydown", key, options);
    return () => {
      events.abort();
      logo.onload = null;
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.instrument} data-ready={playing !== null}>
      <svg className={styles.drawing} viewBox="0 0 660 650" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="330" cy="282" r="263" strokeDasharray="3 7" />
        <circle cx="330" cy="282" r="252" opacity=".6" />
        <path opacity=".7" d="M34 42H626M34 522H626M90 7V546M570 7V546M4 282H656M330 3V537M90 42L570 522M570 42L90 522" />
        <path strokeWidth="1.6" d="M77 42h26m-13-13v26m467-13h26m-13-13v26M77 522h26m-13-13v26m467-13h26m-13-13v26M55 282h24m-12-12v24m514-12h24m-12-12v24M318 19h24m-12-12v24" />
      </svg>
      <canvas ref={canvas} className={styles.model} aria-hidden="true" width="660" height="650" />
      <div ref={dial} className={styles.dial} role="slider" aria-label={text.pressure}
        aria-valuemin={0} aria-valuemax={10} aria-valuenow={7.5} tabIndex={playing === null ? -1 : 0} />
      <button type="button" className={styles.toggle} onClick={() => toggle.current?.()}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d={playing ? "M8.5 8h2.5v8H8.5zm5 0H16v8h-2.5z" : "M9 7v10l8-5z"} />
        </svg>
        {playing ? text.pause : text.play}
      </button>
      <span className={styles.hint} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10a10 10 0 0 1 18 0M3 6v4h4m14-4v4h-4M10 16V9a1.5 1.5 0 0 1 3 0v4l4.5 1.5c1.5.5 1.7 2 1.2 3.5l-1 4h-8l-4-5a1.5 1.5 0 0 1 2-2z" />
        </svg>
        {text.drag}
      </span>
    </div>
  );
}
