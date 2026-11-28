"use client";
import { useState } from "react";
import { num } from "@/lib/fisica";
import { Dato, Deslizador, useReloj } from "./controles";

const MOD = 3.2; // px por diente (módulo)

function pathEngranaje(N: number) {
  const r = (N * MOD) / 2;
  const ro = r + MOD;
  const ri = r - 1.25 * MOD;
  const pts: string[] = [];
  for (let k = 0; k < N; k++) {
    const a = (2 * Math.PI * k) / N;
    const d = Math.PI / N;
    const p = (ang: number, rad: number) => `${(rad * Math.cos(ang)).toFixed(2)},${(rad * Math.sin(ang)).toFixed(2)}`;
    pts.push(p(a - d * 0.5, ri), p(a - d * 0.3, ro), p(a + d * 0.3, ro), p(a + d * 0.5, ri));
  }
  return `M${pts.join("L")}Z`;
}

export function EngranajesViz() {
  const [N1, setN1] = useState(16);
  const [N2, setN2] = useState(40);
  const [n1, setN1rpm] = useState(1200);
  const tau1 = 10;
  const w1vis = (n1 / 1200) * 1.6; // rad/s en pantalla (más lento que el real)
  // el reloj integra la rapidez: cambiar n₁ no produce saltos
  const { t: a1, boton } = useReloj(w1vis);
  const r1 = (N1 * MOD) / 2;
  const r2 = (N2 * MOD) / 2;
  const a2 = -a1 * (N1 / N2) + Math.PI / N2;
  const cx1 = 30 + r1 + MOD;
  const cx2 = cx1 + r1 + r2;
  const ancho = cx2 + r2 + MOD + 20;
  const n2 = (N1 * n1) / N2;
  const tau2 = (tau1 * N2) / N1;
  const P = tau1 * ((n1 * 2 * Math.PI) / 60);
  const deg = (a: number) => (a * 180) / Math.PI;

  return (
    <div className="space-y-4">
      <svg viewBox={`0 0 ${ancho} ${2 * Math.max(r1, r2) + 40}`} className="w-full rounded-xl border bg-card" role="img" aria-label="Dos engranajes acoplados">
        {[
          { cx: cx1, r: r1, N: N1, a: a1, c: "var(--chart-1)" },
          { cx: cx2, r: r2, N: N2, a: a2, c: "var(--chart-3)" },
        ].map((g, i) => (
          <g key={i} transform={`translate(${g.cx} ${Math.max(r1, r2) + 20}) rotate(${deg(g.a)})`}>
            <path d={pathEngranaje(g.N)} fill={g.c} fillOpacity={0.25} stroke={g.c} strokeWidth={1.5} />
            <circle r={4} fill={g.c} />
            <line x1={0} y1={0} x2={g.r * 0.75} y2={0} stroke={g.c} strokeWidth={3} strokeLinecap="round" />
          </g>
        ))}
        <circle cx={cx1 + r1} cy={Math.max(r1, r2) + 20} r={4} fill="var(--bad)" />
      </svg>
      <p className="text-xs text-muted-foreground">El punto rojo es el contacto: ahí los dos bordes avanzan con la misma velocidad lineal. Mira cómo el grande gira más lento y en sentido contrario.</p>
      <div className="grid gap-4 sm:grid-cols-3">
        <Deslizador etiqueta="N_1\ (\text{dientes})" valor={N1} min={8} max={40} paso={2} onChange={setN1} />
        <Deslizador etiqueta="N_2\ (\text{dientes})" valor={N2} min={8} max={60} paso={2} onChange={setN2} />
        <Deslizador etiqueta="n_1\ (\text{rpm})" valor={n1} min={300} max={3000} paso={100} onChange={setN1rpm} />
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <Dato tex={`n_2=\\frac{N_1}{N_2}n_1=${num(n2)}\\,\\mathrm{rpm}`}>Rapidez del engranaje 2</Dato>
        <Dato tex={`\\tau_2=\\tau_1\\frac{N_2}{N_1}=${num(tau2)}\\,\\mathrm{N\\,m}`}>con τ₁ = 10 N·m</Dato>
        <Dato tex={`P=\\tau_1\\omega_1=${num(P)}\\,\\mathrm{W}`}>Igual en los dos (sin pérdidas)</Dato>
      </div>
      {boton}
    </div>
  );
}

/** Vista desde arriba de una patinadora: brazos más cerca ⇒ gira más rápido. */
export function PatinadoraViz() {
  const [r, setR] = useState(0.9);
  const I0 = 1.2; // cuerpo
  const mb = 3; // masa de cada brazo (kg) concentrada en la mano
  const I = I0 + 2 * mb * r * r;
  const Iref = I0 + 2 * mb * 0.9 * 0.9;
  const wRef = 1; // rev/s con brazos extendidos
  const w = (Iref * wRef) / I;
  // el reloj integra ω: el ángulo avanza con la rapidez actual
  const { t: vueltas, boton } = useReloj(w * 0.4);
  const ang = { a: vueltas * 2 * Math.PI };
  const px = 70 * r + 20;
  return (
    <div className="space-y-4">
      <svg viewBox="0 0 240 240" className="mx-auto w-full max-w-60 rounded-xl border bg-card" role="img" aria-label="Patinadora vista desde arriba">
        <circle cx={120} cy={120} r={100} fill="none" stroke="var(--border)" strokeDasharray="4 4" />
        <g transform={`translate(120 120) rotate(${(ang.a * 180) / Math.PI})`}>
          <line x1={-px} y1={0} x2={px} y2={0} stroke="var(--chart-1)" strokeWidth={5} strokeLinecap="round" />
          <circle r={18} fill="var(--chart-1)" fillOpacity={0.3} stroke="var(--chart-1)" strokeWidth={2} />
          <circle cx={-px} r={7} fill="var(--chart-3)" />
          <circle cx={px} r={7} fill="var(--chart-3)" />
        </g>
      </svg>
      <Deslizador etiqueta="r\ \text{de las manos al eje (m)}" valor={r} min={0.2} max={0.9} paso={0.05} onChange={setR} mostrar={`${r.toFixed(2)} m`} />
      <div className="grid gap-2 sm:grid-cols-3">
        <Dato tex={`I=${num(I)}\\,\\mathrm{kg\\,m^2}`} />
        <Dato tex={`\\omega=\\frac{I_1\\omega_1}{I}=${num(w)}\\,\\mathrm{rev/s}`} />
        <Dato tex={`L=I\\omega=${num(I * w)}\\ \\text{(constante)}`} />
      </div>
      {boton}
    </div>
  );
}
