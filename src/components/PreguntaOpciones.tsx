"use client";
import { CircleCheck, CircleX } from "lucide-react";
import { useState } from "react";
import type { Pregunta } from "@/domain/types";
import { cn } from "@/lib/utils";
import { MathText } from "./ui/Tex";

/** Pregunta de opción múltiple: al elegir muestra si es correcta y el porqué. */
export function PreguntaOpciones({ p, onRespondida }: { p: Pregunta; onRespondida?: (ok: boolean) => void }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const ok = elegida === p.correcta;
  return (
    <div className="space-y-3">
      <p className="font-medium">
        <MathText text={p.enunciado} />
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {p.opciones.map((o, i) => {
          const marcada = elegida === i;
          const mostrar = elegida !== null && (i === p.correcta || marcada);
          return (
            <button
              key={i}
              type="button"
              disabled={elegida !== null}
              onClick={() => {
                setElegida(i);
                onRespondida?.(i === p.correcta);
              }}
              className={cn(
                "rounded-lg border bg-card px-3 py-2 text-left text-sm transition-colors enabled:hover:border-primary enabled:hover:bg-accent",
                mostrar && i === p.correcta && "border-ok bg-ok/10",
                mostrar && marcada && i !== p.correcta && "border-bad bg-bad/10",
              )}
            >
              <MathText text={o} />
            </button>
          );
        })}
      </div>
      {elegida !== null && (
        <div className={cn("flex gap-2 rounded-lg px-3 py-2 text-sm", ok ? "bg-ok/10" : "bg-bad/10")}>
          {ok ? <CircleCheck className="mt-0.5 size-4 shrink-0 text-ok" /> : <CircleX className="mt-0.5 size-4 shrink-0 text-bad" />}
          <p>
            <strong>{ok ? "¡Correcto! " : "No exactamente. "}</strong>
            <MathText text={p.porQue} />
          </p>
        </div>
      )}
    </div>
  );
}
