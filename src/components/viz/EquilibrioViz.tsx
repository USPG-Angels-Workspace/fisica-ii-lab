"use client";
import { useState } from "react";
import { num } from "@/lib/fisica";
import { Dato, Deslizador, Flecha } from "./controles";

/** Barra con bisagra en la pared, cable inclinado y carga movible. Las reacciones se recalculan en vivo. */
export function EquilibrioViz() {
  const L = 4;
  const [W, setW] = useState(500);
  const [xW, setXW] = useState(4);
  const [xT, setXT] = useState(3);
  const [thDeg, setTh] = useState(37);
  const Wb = 200;
  const th = (thDeg * Math.PI) / 180;
  const T = (xW * W + (L / 2) * Wb) / (xT * Math.sin(th));
  const Ax = T * Math.cos(th);
  const Ay = W + Wb - T * Math.sin(th);

  // geometría en pantalla
  const ox = 50;
  const oy = 190;
  const esc = 75; // px por metro
  const X = (x: number) => ox + x * esc;
  const hCable = xT * Math.tan(th) * esc;
  const f = 0.06; // px por newton
  const lim = (v: number) => Math.max(-110, Math.min(110, v));

  return (
    <div className="space-y-4">
      <svg viewBox="0 0 420 290" className="w-full rounded-xl border bg-card" role="img" aria-label="Barra con bisagra y cable">
        <rect x={ox - 18} y={10} width={18} height={270} fill="var(--muted)" stroke="var(--border)" />
        {/* cable */}
        <line x1={X(xT)} y1={oy} x2={ox} y2={Math.max(12, oy - hCable)} stroke="var(--muted-foreground)" strokeWidth={2} strokeDasharray="5 3" />
        {/* barra */}
        <rect x={ox} y={oy - 6} width={L * esc} height={12} rx={3} fill="var(--chart-5)" fillOpacity={0.35} stroke="var(--chart-5)" />
        <circle cx={ox} cy={oy} r={6} fill="var(--foreground)" />
        <text x={ox + 4} y={oy + 26} fontSize={12} fill="currentColor">A</text>
        {/* carga */}
        <line x1={X(xW)} y1={oy + 6} x2={X(xW)} y2={oy + 40} stroke="var(--muted-foreground)" />
        <rect x={X(xW) - 14} y={oy + 40} width={28} height={22} rx={3} fill="var(--chart-3)" fillOpacity={0.4} stroke="var(--chart-3)" />
        {/* fuerzas */}
        <Flecha x1={X(xT)} y1={oy} x2={X(xT) - lim(T * Math.cos(th) * f)} y2={oy - lim(T * Math.sin(th) * f)} color="var(--chart-1)" texto="T" />
        <Flecha x1={X(L / 2)} y1={oy} x2={X(L / 2)} y2={oy + lim(Wb * f)} color="var(--chart-4)" texto="Wb" dy={14} />
        <Flecha x1={X(xW)} y1={oy + 62} x2={X(xW)} y2={oy + 62 + lim(W * f * 0.5)} color="var(--chart-4)" texto="W" dy={4} />
        <Flecha x1={ox} y1={oy} x2={ox + lim(Ax * f)} y2={oy} color="var(--chart-2)" texto="Aₓ" dy={-8} />
        <Flecha x1={ox} y1={oy} x2={ox} y2={oy - lim(Ay * f)} color="var(--chart-2)" texto="Ay" dx={-30} />
      </svg>
      <p className="text-xs text-muted-foreground">Barra de 4 m y 200 N. Mueve la carga y el cable: si Ay cambia de signo, la flecha verde se voltea (la bisagra pasa de empujar a jalar).</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Deslizador etiqueta="W\ (\mathrm{N})" valor={W} min={100} max={1000} paso={50} onChange={setW} />
        <Deslizador etiqueta="x_W\ \text{posición de la carga (m)}" valor={xW} min={0.5} max={4} paso={0.25} onChange={setXW} />
        <Deslizador etiqueta="x_T\ \text{donde se sujeta el cable (m)}" valor={xT} min={1} max={4} paso={0.25} onChange={setXT} />
        <Deslizador etiqueta="\theta\ \text{del cable}" valor={thDeg} min={15} max={70} paso={1} onChange={setTh} mostrar={`${thDeg}°`} />
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <Dato tex={`T=\\frac{x_WW+\\frac{L}{2}W_b}{x_T\\sin\\theta}=${num(T, 4)}\\,\\mathrm{N}`}>De Σ τ en A</Dato>
        <Dato tex={`A_x=T\\cos\\theta=${num(Ax, 4)}\\,\\mathrm{N}`}>De Σ Fx = 0</Dato>
        <Dato tex={`A_y=W+W_b-T\\sin\\theta=${num(Ay, 4)}\\,\\mathrm{N}`}>{Ay < 0 ? "Negativa: la bisagra jala hacia abajo" : "Positiva: la bisagra empuja hacia arriba"}</Dato>
      </div>
      <p className="text-sm text-muted-foreground">Prueba: con el cable más vertical (θ grande) la tensión baja. Con el cable sujeto más cerca de la pared (xT pequeño), sube muchísimo: tiene menos brazo de palanca.</p>
    </div>
  );
}
