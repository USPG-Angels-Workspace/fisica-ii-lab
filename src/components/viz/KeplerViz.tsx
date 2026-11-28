"use client";
import { useMemo, useState } from "react";
import { num } from "@/lib/fisica";
import { Dato, Deslizador, useReloj } from "./controles";

const SECTORES = 12;

/** Resuelve la ecuación de Kepler M = E − e·sin E (Newton). */
function anomaliaExcentrica(M: number, e: number) {
  let E = e < 0.8 ? M : Math.PI;
  for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return E;
}

/** Órbita elíptica: Sol en un foco, áreas iguales en tiempos iguales y rapidez variable. */
export function KeplerViz() {
  const [e, setE] = useState(0.6);
  const [vel, setVel] = useState(1);
  const [areas, setAreas] = useState(true);
  const { t, boton } = useReloj(vel * 0.12);
  const a = 150;
  const b = a * Math.sqrt(1 - e * e);
  const c = a * e;
  const cx = 200;
  const cy = 130;
  const sol = { x: cx + c, y: cy };
  // posición: x = a cos E, y = b sin E (respecto al centro)
  const punto = (M: number) => {
    const E = anomaliaExcentrica(M, e);
    return { x: cx + a * Math.cos(E), y: cy - b * Math.sin(E) };
  };
  const M = ((t % 1) + 1) % 1 * 2 * Math.PI;
  const p = punto(M);
  const r = Math.hypot(p.x - sol.x, p.y - sol.y);
  const vRel = Math.sqrt(2 / r - 1 / a) / Math.sqrt(1 / a); // relativa a la media

  // sectores de igual tiempo: de M_k a M_{k+1}
  const sectores = useMemo(() => {
    return Array.from({ length: SECTORES }, (_, k) => {
      const pts: string[] = [`${sol.x},${sol.y}`];
      for (let j = 0; j <= 16; j++) {
        const Mj = ((k + j / 16) / SECTORES) * 2 * Math.PI;
        const E = anomaliaExcentrica(Mj, e);
        pts.push(`${(cx + a * Math.cos(E)).toFixed(1)},${(cy - b * Math.sin(E)).toFixed(1)}`);
      }
      return pts.join(" ");
    });
  }, [e, b, sol.x, sol.y]);
  const actual = Math.floor((M / (2 * Math.PI)) * SECTORES);

  return (
    <div className="space-y-4">
      <svg viewBox="0 0 400 260" className="w-full rounded-xl border bg-card" role="img" aria-label="Órbita elíptica con áreas barridas">
        {areas &&
          sectores.map((pts, k) => (
            <polygon key={k} points={pts} fill={k % 2 ? "var(--chart-1)" : "var(--chart-3)"} fillOpacity={k === actual ? 0.45 : 0.15} stroke="none" />
          ))}
        <ellipse cx={cx} cy={cy} rx={a} ry={b} fill="none" stroke="var(--muted-foreground)" strokeWidth={1.5} />
        <line x1={cx - a} y1={cy} x2={cx + a} y2={cy} stroke="var(--border)" strokeDasharray="3 3" />
        <circle cx={cx} cy={cy} r={2.5} fill="var(--muted-foreground)" />
        <circle cx={cx - c} cy={cy} r={3} fill="none" stroke="var(--muted-foreground)" />
        <circle cx={sol.x} cy={sol.y} r={10} fill="var(--warn)" />
        <line x1={sol.x} y1={sol.y} x2={p.x} y2={p.y} stroke="var(--foreground)" strokeOpacity={0.5} />
        <circle cx={p.x} cy={p.y} r={7} fill="var(--chart-1)" stroke="var(--background)" strokeWidth={2} />
        <text x={cx + a - 34} y={cy + 16} fontSize={11} fill="currentColor">perihelio</text>
        <text x={cx - a + 4} y={cy + 16} fontSize={11} fill="currentColor">afelio</text>
      </svg>
      <p className="text-xs text-muted-foreground">
        Cada sector coloreado se barre en el <strong>mismo tiempo</strong> (1/12 del periodo). Cerca del Sol los sectores son cortos y anchos; lejos, largos y angostos: tienen la misma área.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Deslizador etiqueta="e\ \text{(excentricidad)}" valor={e} min={0} max={0.9} paso={0.01} onChange={setE} mostrar={e.toFixed(2)} />
        <Deslizador etiqueta="\text{velocidad de la animación}" valor={vel} min={0.25} max={3} paso={0.25} onChange={setVel} mostrar={`×${vel}`} />
      </div>
      <div className="grid gap-2 sm:grid-cols-4">
        <Dato tex={`a=${a}`}>semieje mayor (px)</Dato>
        <Dato tex={`b=a\\sqrt{1-e^2}=${num(b)}`} />
        <Dato tex={`c=ae=${num(c)}`}>centro → Sol</Dato>
        <Dato tex={`v/\\bar v=${num(vRel)}`}>rapidez ahora</Dato>
      </div>
      <div className="flex flex-wrap gap-2">
        {boton}
        <button type="button" className="text-sm text-primary underline-offset-4 hover:underline" onClick={() => setAreas((x) => !x)}>
          {areas ? "Ocultar" : "Mostrar"} áreas
        </button>
      </div>
    </div>
  );
}
