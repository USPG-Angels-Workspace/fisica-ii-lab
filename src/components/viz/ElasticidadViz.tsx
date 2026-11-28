"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MATERIALES } from "@/generators/elasticidad";
import { num } from "@/lib/fisica";
import { Tex } from "@/components/ui/Tex";
import { Dato, Deslizador } from "./controles";

/** Alambre colgado del techo: cambia carga, diámetro, longitud y material. */
export function ElasticidadViz() {
  const [F, setF] = useState(5);
  const [d, setD] = useState(4);
  const [L0, setL0] = useState(2);
  const [m, setM] = useState(0);
  const { Y, nombre } = MATERIALES[m];
  const A = (Math.PI * (d * 1e-3) ** 2) / 4;
  const sigma = (F * 1e3) / A;
  const eps = sigma / Y;
  const dL = eps * L0;
  const EXAG = 400;
  const largoPx = 50 + L0 * 35;
  const extraPx = Math.min(110, dL * EXAG * 35);
  const grosor = 1 + d * 0.8;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
        <svg viewBox="0 0 180 300" className="w-full rounded-xl border bg-card" role="img" aria-label="Alambre estirado por una carga">
          <rect x={20} y={8} width={140} height={10} fill="var(--muted-foreground)" />
          <line x1={60} y1={18} x2={60} y2={18 + largoPx} stroke="var(--border)" strokeWidth={grosor} strokeDasharray="3 3" />
          <text x={8} y={22 + largoPx} fontSize={10} fill="currentColor" opacity={0.6}>L₀</text>
          <line x1={110} y1={18} x2={110} y2={18 + largoPx + extraPx} stroke="var(--chart-1)" strokeWidth={grosor} />
          <rect x={92} y={18 + largoPx + extraPx} width={36} height={26} rx={4} fill="var(--chart-3)" fillOpacity={0.4} stroke="var(--chart-3)" />
          <text x={98} y={36 + largoPx + extraPx} fontSize={11} fill="currentColor">{F} kN</text>
          {extraPx > 2 && <line x1={140} y1={18 + largoPx} x2={140} y2={18 + largoPx + extraPx} stroke="var(--bad)" strokeWidth={2} />}
        </svg>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {MATERIALES.map((mat, i) => (
              <Button key={mat.nombre} size="sm" variant={i === m ? "default" : "outline"} className="rounded-full capitalize" onClick={() => setM(i)}>
                {mat.nombre}
              </Button>
            ))}
          </div>
          <Deslizador etiqueta="F\ (\mathrm{kN})" valor={F} min={0.5} max={20} paso={0.5} onChange={setF} />
          <Deslizador etiqueta="d\ \text{diámetro (mm)}" valor={d} min={1} max={12} paso={0.5} onChange={setD} />
          <Deslizador etiqueta="L_0\ (\mathrm{m})" valor={L0} min={0.5} max={5} paso={0.5} onChange={setL0} />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">El estiramiento (rojo) está exagerado {EXAG} veces: en la realidad sería invisible. Material: {nombre}, <Tex>{`Y=${num(Y)}\\,\\mathrm{Pa}`}</Tex>.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        <Dato tex={`A=\\frac{\\pi d^2}{4}=${num(A)}\\,\\mathrm{m^2}`} />
        <Dato tex={`\\sigma=\\frac{F}{A}=${num(sigma)}\\,\\mathrm{Pa}`} />
        <Dato tex={`\\varepsilon=\\frac{\\sigma}{Y}=${num(eps)}`}>{num(eps * 100)} % de su longitud</Dato>
        <Dato tex={`\\Delta L=\\varepsilon L_0=${num(dL * 1000)}\\,\\mathrm{mm}`} />
      </div>
      <p className="text-sm text-muted-foreground">Experimenta: duplica el diámetro y mira cómo ΔL baja a la cuarta parte; duplica L₀ y ΔL se duplica.</p>
    </div>
  );
}
