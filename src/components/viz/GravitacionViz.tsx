"use client";
import { useState } from "react";
import { G, M_T, R_T, num } from "@/lib/fisica";
import { Dato, Deslizador, Flecha, useReloj } from "./controles";

/** Dos cuerpos y una nave que se mueve entre ellos: se ven las dos atracciones y el punto donde se anulan. */
export function PuntoNuloViz() {
  const [k, setK] = useState(81); // M_A / M_B
  const [pos, setPos] = useState(0.5); // posición de la nave (fracción de D)
  const x0 = (Math.sqrt(k) / (Math.sqrt(k) + 1)); // fracción desde A
  const FA = k / (pos * pos);
  const FB = 1 / ((1 - pos) * (1 - pos));
  const ref = k / (x0 * x0);
  const esc = (F: number) => Math.min(120, (F / ref) * 50);
  const ax = 40;
  const bx = 380;
  const X = (f: number) => ax + f * (bx - ax);
  const rA = 10 + Math.cbrt(k) * 5;
  const neta = FA - FB;

  return (
    <div className="space-y-4">
      <svg viewBox="0 0 420 160" className="w-full rounded-xl border bg-card" role="img" aria-label="Punto de fuerza neta cero entre dos masas">
        <line x1={ax} y1={80} x2={bx} y2={80} stroke="var(--border)" strokeDasharray="4 4" />
        <circle cx={ax} cy={80} r={rA} fill="var(--chart-1)" fillOpacity={0.35} stroke="var(--chart-1)" />
        <circle cx={bx} cy={80} r={10} fill="var(--chart-3)" fillOpacity={0.4} stroke="var(--chart-3)" />
        <text x={ax - 5} y={80 + rA + 16} fontSize={12} fill="currentColor">A</text>
        <text x={bx - 5} y={106} fontSize={12} fill="currentColor">B</text>
        <line x1={X(x0)} y1={50} x2={X(x0)} y2={110} stroke="var(--ok)" strokeWidth={2} />
        <text x={X(x0) - 18} y={44} fontSize={11} fill="var(--ok)">F = 0</text>
        <Flecha x1={X(pos)} y1={80} x2={X(pos) - esc(FA)} y2={80} color="var(--chart-1)" texto="FA" dx={-10} dy={-10} />
        <Flecha x1={X(pos)} y1={80} x2={X(pos) + esc(FB)} y2={80} color="var(--chart-3)" texto="FB" dx={-10} dy={20} />
        <rect x={X(pos) - 6} y={74} width={12} height={12} rx={2} fill="var(--foreground)" />
      </svg>
      <div className="grid gap-4 sm:grid-cols-2">
        <Deslizador etiqueta="M_A/M_B" valor={k} min={1} max={100} paso={1} onChange={setK} mostrar={`${k}${k === 81 ? " (≈ Tierra/Luna)" : ""}`} />
        <Deslizador etiqueta="\text{posición de la nave } x/D" valor={pos} min={0.05} max={0.95} paso={0.01} onChange={setPos} mostrar={pos.toFixed(2)} />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Dato tex={`\\frac{x}{D}=\\frac{\\sqrt{M_A}}{\\sqrt{M_A}+\\sqrt{M_B}}=${num(x0)}`}>Punto de fuerza neta cero (línea verde)</Dato>
        <Dato tex={`F_{neta}\\ \\text{hacia}\\ ${Math.abs(neta) / Math.max(FA, FB) < 0.02 ? "\\text{ninguno: } \\approx0" : neta > 0 ? "A" : "B"}`}>Mueve la nave y busca dónde las flechas miden lo mismo</Dato>
      </div>
    </div>
  );
}

/** Satélite en órbita circular: altura → rapidez y periodo. */
export function OrbitaViz() {
  const [hkm, setH] = useState(400);
  const r = R_T + hkm * 1e3;
  const v = Math.sqrt((G * M_T) / r);
  const T = (2 * Math.PI * r) / v;
  const { t: fase, boton } = useReloj((2 * Math.PI * 5400) / T);
  const rTpx = 45;
  // escala comprimida (raíz) para que se vean tanto órbitas bajas como la geoestacionaria
  const rPx = rTpx + 6 + 60 * Math.sqrt(hkm / 36000);
  return (
    <div className="space-y-4">
      <svg viewBox="0 0 260 260" className="mx-auto w-full max-w-72 rounded-xl border bg-card" role="img" aria-label="Satélite en órbita circular (escala comprimida)">
        <circle cx={130} cy={130} r={rPx} fill="none" stroke="var(--border)" strokeDasharray="4 4" />
        <circle cx={130} cy={130} r={rTpx} fill="var(--chart-2)" fillOpacity={0.35} stroke="var(--chart-2)" />
        <circle cx={130 + rPx * Math.cos(fase * 0.2)} cy={130 - rPx * Math.sin(fase * 0.2)} r={6} fill="var(--chart-1)" />
      </svg>
      <Deslizador etiqueta="h\ (\mathrm{km})" valor={hkm} min={200} max={36000} paso={100} onChange={setH} mostrar={`${hkm.toLocaleString("es")} km`} />
      <div className="grid gap-2 sm:grid-cols-3">
        <Dato tex={`r=R_T+h=${num(r)}\\,\\mathrm{m}`} />
        <Dato tex={`v=\\sqrt{\\tfrac{GM}{r}}=${num(v / 1000)}\\,\\mathrm{km/s}`} />
        <Dato tex={`T=\\tfrac{2\\pi r}{v}=${num(T / 3600)}\\,\\mathrm{h}`}>{Math.abs(T / 3600 - 24) < 0.3 ? "¡Geoestacionaria!" : "Prueba h ≈ 35 800 km"}</Dato>
      </div>
      {boton}
    </div>
  );
}
