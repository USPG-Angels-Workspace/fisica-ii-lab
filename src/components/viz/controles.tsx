"use client";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Tex } from "@/components/ui/Tex";

/** Deslizador con etiqueta en LaTeX y valor formateado. */
export function Deslizador({
  etiqueta,
  valor,
  min,
  max,
  paso,
  onChange,
  mostrar,
}: {
  etiqueta: string;
  valor: number;
  min: number;
  max: number;
  paso: number;
  onChange: (v: number) => void;
  mostrar?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="flex items-baseline justify-between gap-2 text-sm">
        <Tex>{etiqueta}</Tex>
        <span className="font-mono text-xs text-muted-foreground">{mostrar ?? valor}</span>
      </span>
      <input type="range" min={min} max={max} step={paso} value={valor} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-primary" />
    </label>
  );
}

/** Tarjetita de resultado. */
export function Dato({ tex, children }: { tex: string; children?: ReactNode }) {
  return (
    <div className="rounded-lg border bg-muted/40 px-3 py-2 text-sm">
      <Tex>{tex}</Tex>
      {children && <p className="mt-0.5 text-xs text-muted-foreground">{children}</p>}
    </div>
  );
}

/** Reloj de animación: acumula ∫ velocidad·dt mientras esté en marcha (con velocidad 1 es el tiempo en s). */
export function useReloj(velocidad = 1) {
  const [t, setT] = useState(0);
  const [corriendo, setCorriendo] = useState(true);
  const vel = useRef(velocidad);
  useEffect(() => {
    vel.current = velocidad;
  }, [velocidad]);
  useEffect(() => {
    if (!corriendo) return;
    let raf = 0;
    let antes = performance.now();
    const tick = (ahora: number) => {
      const dt = Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      setT((x) => x + dt * vel.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [corriendo]);
  const boton = (
    <Button size="sm" variant="outline" onClick={() => setCorriendo((c) => !c)}>
      {corriendo ? <Pause /> : <Play />} {corriendo ? "Pausar" : "Reanudar"}
    </Button>
  );
  return { t, setT, corriendo, boton };
}

/** Flecha SVG de (x1,y1) a (x2,y2). */
export function Flecha({ x1, y1, x2, y2, color, grosor = 2.5, texto, dx = 6, dy = -6 }: { x1: number; y1: number; x2: number; y2: number; color: string; grosor?: number; texto?: string; dx?: number; dy?: number }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 2) return null;
  const p = 8;
  const a1 = ang + Math.PI - 0.45;
  const a2 = ang + Math.PI + 0.45;
  return (
    <g stroke={color} fill={color}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={grosor} />
      <polygon points={`${x2},${y2} ${x2 + p * Math.cos(a1)},${y2 + p * Math.sin(a1)} ${x2 + p * Math.cos(a2)},${y2 + p * Math.sin(a2)}`} stroke="none" />
      {texto && (
        <text x={x2 + dx} y={y2 + dy} fontSize={12} stroke="none" className="font-sans">
          {texto}
        </text>
      )}
    </g>
  );
}
