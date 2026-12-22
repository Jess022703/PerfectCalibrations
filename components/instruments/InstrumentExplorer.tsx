"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { instruments, type Instrument } from "./catalog";
import { simulate } from "./simulator";
import styles from "./instruments.module.css";

const labels = {
  es: { select: "Elija una calibración", play: "Ver demo", pause: "Pausar demo", drag: "Deslice para ajustar", value: "Lectura simulada", needle: "Mueva la aguja" },
  en: { select: "Choose a calibration", play: "Play demo", pause: "Pause demo", drag: "Slide to adjust", value: "Simulated reading", needle: "Drag the needle" },
};

function Viewer({ instrument, lang }: { instrument: Instrument; lang: Lang }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const reading = useRef<HTMLSpanElement>(null);
  const simulation = useRef<ReturnType<typeof simulate>>(undefined);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const { min, max, digits, unit, id } = instrument;
  const text = labels[lang];
  const name = instrument[lang][1];
  const initial = (min + max) / 2;

  useEffect(() => {
    const demo = simulate(surface.current!, slider.current!, reading.current!, instrument, setPlaying);
    simulation.current = demo;
    return () => demo?.destroy();
  }, [instrument]);

  return (
    <figure className={styles.viewer} data-instrument={id}>
      <div className={styles.stage}>
        <svg aria-hidden="true" viewBox="0 0 660 650" fill="none" stroke="currentColor">
          <circle cx="330" cy="325" r="285" strokeDasharray="4 8" />
          <circle cx="330" cy="325" r="266" opacity=".5" />
          <path opacity=".6" d="M22 325h616M330 9v632M74 40v570M586 40v570M45 69h570M45 581h570" />
          <path strokeWidth="2" d="M60 69h28m-14-14v28m498-14h28m-14-14v28M60 581h28m-14-14v28m498-14h28m-14-14v28M31 325h28m-14-14v28m542-14h28m-14-14v28" />
        </svg>
        <canvas ref={surface} aria-hidden="true" width="660" height="650" />
      </div>
      <figcaption className={styles.controls}>
        <div className={styles.caption}>
          <strong aria-live="polite">{name}</strong>
          <span ref={reading} aria-hidden="true">{initial.toFixed(digits)} {unit}</span>
        </div>
        <input ref={slider} type="range" min={min} max={max} step={10 ** -digits}
          defaultValue={initial} aria-label={text.value + " · " + name}
          disabled={playing === null} />
        <div className={styles.actions}>
          <button type="button" onClick={() => simulation.current?.toggle()} disabled={playing === null}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d={playing ? "M8.5 8h2.5v8H8.5zm5 0H16v8h-2.5z" : "M9 7v10l8-5z"} />
            </svg>
            {playing ? text.pause : text.play}
          </button>
          <span>{id === "pressure" ? text.needle : text.drag}</span>
        </div>
      </figcaption>
    </figure>
  );
}

export default function InstrumentExplorer({ lang, children }: { lang: Lang; children: ReactNode }) {
  const [active, select] = useState<Instrument>(instruments[0]);
  const viewer = useRef<HTMLDivElement>(null);

  function choose(item: Instrument) {
    select(item);
    if (matchMedia("(max-width: 48rem)").matches) {
      viewer.current?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <div className={styles.explorer}>
      <div>
        {children}
        <fieldset className={styles.choices}>
          <legend>{labels[lang].select}</legend>
          <div>
            {instruments.map(item => (
              <button type="button" key={item.id} onClick={() => choose(item)}
                aria-pressed={active === item}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
                {item[lang][0]}
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M3 10h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div ref={viewer}>
        <Viewer key={active.id} instrument={active} lang={lang} />
      </div>
    </div>
  );
}
