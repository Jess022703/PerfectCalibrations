"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import type { mount } from "./renderer";
import styles from "./scenes.module.css";

const spanishIds: Record<string, string> = {
  "maquinas-de-recubrimiento": "coating-machines",
  "prensas-de-tabletas": "tablet-presses",
  "calibracion-de-instrumentos": "instrument-calibration",
  "calificacion-de-equipos": "equipment-qualification",
  "control-de-procesos": "process-control",
  "cumplimiento-cgmp": "cgmp-support",
};
const descriptions: Record<string, [string, string]> = {
  "coating-machines": [
    "Tablet coater with a hinged inspection door.",
    "Recubridora con puerta de inspección abatible.",
  ],
  "tablet-presses": [
    "Punches travel above the rotating die table.",
    "Los punzones se desplazan sobre la mesa rotativa de matrices.",
  ],
  "instrument-calibration": [
    "Two gauges respond to the same simulated pressure.",
    "Dos manómetros responden a la misma presión simulada.",
  ],
  "equipment-qualification": [
    "Explore the installation, operation and performance checks.",
    "Explora las verificaciones de instalación, operación y desempeño.",
  ],
  "process-control": [
    "Liquid level changes as the inlet valve turns.",
    "El nivel de líquido cambia al girar la válvula de entrada.",
  ],
  "cgmp-support": [
    "The instrument tag links the gauge to its sample calibration record.",
    "La etiqueta vincula el manómetro con su registro de calibración de ejemplo.",
  ],
};
const stages = [
  ["IQ · Verify pipe connections", "IQ · Verificar las conexiones"],
  ["OQ · Check valve travel", "OQ · Probar el recorrido de la válvula"],
  ["PQ · Observe the operating level", "PQ · Observar el nivel en operación"],
];
export default function ServiceScene({ id, lang }: { id: string; lang: Lang }) {
  const key = spanishIds[id] ?? id,
    es = lang === "es",
    index = es ? 1 : 0;
  const coating = key === "coating-machines",
    qualification = key === "equipment-qualification";
  const canvas = useRef<HTMLCanvasElement>(null),
    engine = useRef<ReturnType<typeof mount> | null>(null);
  const lastX = useRef<number | null>(null);
  const [active, activate] = useState(false),
    [ready, setReady] = useState(false),
    [error, setError] = useState(false);
  const [playing, play] = useState(false),
    [detail, setDetail] = useState(0);
  const poster = descriptions[key];
  useEffect(() => {
    if (!active || !canvas.current) return;
    const target = canvas.current;
    let cancelled = false;
    import("./renderer")
      .then(({ mount }) => {
        if (cancelled) return;
        engine.current = mount(target, key);
        setReady(true);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
      engine.current?.destroy();
      engine.current = null;
    };
  }, [active, key]);
  useEffect(() => {
    engine.current?.play(playing);
    engine.current?.detail(detail);
  }, [playing, detail, ready]);
  if (!poster) return null;
  function start(inside: boolean) {
    setError(false);
    setReady(false);
    setDetail(inside ? 1 : 0);
    play(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    activate(true);
  }
  const insideText = es ? "Ver por dentro" : "See inside";
  const caption =
    ready && coating && detail
      ? es
        ? "Las boquillas rocían las tabletas mientras gira el tambor."
        : "The nozzles spray the tablets as the drum turns."
      : ready && qualification
        ? stages[detail][index]
        : poster[index];
  return (
    <figure className={styles.figure}>
      <div className={styles.stage}>
        {/* A still from the same model keeps the section usable without WebGL. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={"/service-scenes/" + key + ".webp"}
          alt={poster[index]}
          loading="lazy"
          hidden={ready}
        />
        {active && (
          <canvas
            ref={canvas}
            aria-label={caption}
            role="img"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                engine.current?.rotate(e.key === "ArrowLeft" ? -0.17 : 0.17);
              }
            }}
            onPointerDown={(e) => {
              lastX.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (lastX.current !== null) {
                engine.current?.rotate((e.clientX - lastX.current) * 0.012);
                lastX.current = e.clientX;
              }
            }}
            onPointerUp={() => {
              lastX.current = null;
            }}
            onPointerCancel={() => {
              lastX.current = null;
            }}
          />
        )}
      </div>
      <figcaption>
        <p aria-live="polite">
          {error
            ? es
              ? "La vista 3D requiere WebGL."
              : "The 3D view requires WebGL."
            : caption}
        </p>
        <div className={styles.actions}>
          {!active ? (
            <>
              <button onClick={() => start(coating)}>
                {coating ? insideText : es ? "Explorar en 3D" : "Explore in 3D"}
              </button>
            </>
          ) : (
            <>
              {ready && (
                <>
                  {coating && (
                    <button onClick={() => setDetail(detail ? 0 : 1)}>
                      {detail
                        ? es
                          ? "Ver exterior"
                          : "See exterior"
                        : insideText}
                    </button>
                  )}
                  {qualification &&
                    stages.map(([name], i) => (
                      <button
                        key={name}
                        aria-pressed={detail === i}
                        onClick={() => setDetail(i)}
                      >
                        {name.slice(0, 2)}
                      </button>
                    ))}
                  <button onClick={() => play(!playing)}>
                    {playing
                      ? es
                        ? "Pausar"
                        : "Pause"
                      : es
                        ? "Reproducir"
                        : "Play"}
                  </button>
                </>
              )}
              {!ready && !error && (
                <span role="status">{es ? "Cargando…" : "Loading…"}</span>
              )}
              <button
                onClick={() => {
                  activate(false);
                  setReady(false);
                  setError(false);
                }}
              >
                {es ? "Cerrar" : "Close"}
              </button>
            </>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
