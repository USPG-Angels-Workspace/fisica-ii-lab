"use client";
import { ChevronRight, Eye, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Paso } from "@/domain/types";
import { cn } from "@/lib/utils";
import { PreguntaOpciones } from "./PreguntaOpciones";
import { Barra } from "./ui/basicos";
import { MathText } from "./ui/Tex";

/**
 * Revela una solución renglón por renglón. Si un paso trae pregunta,
 * primero hay que contestarla (aunque sea mal) para ver el paso.
 */
export function PasoAPaso({ pasos, onTerminar }: { pasos: Paso[]; onTerminar?: () => void }) {
  // visibles = cuántos pasos ya se muestran completos
  const [visibles, setVisibles] = useState(1);
  const [respondidas, setRespondidas] = useState<Set<number>>(() => new Set());
  const terminado = visibles >= pasos.length;

  const avanzar = () => {
    const n = Math.min(visibles + 1, pasos.length);
    setVisibles(n);
    if (n === pasos.length) onTerminar?.();
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="shrink-0">
          Paso {Math.min(visibles, pasos.length)} de {pasos.length}
        </span>
        <Barra valor={visibles / pasos.length} className="h-1.5" />
      </div>
      <ol className="space-y-3">
        {pasos.slice(0, visibles).map((p, i) => {
          const bloqueado = !!p.pregunta && !respondidas.has(i);
          const ultimo = i === visibles - 1;
          return (
            <li key={i} className={cn("rounded-xl border p-3 sm:p-4", ultimo ? "border-primary/40 bg-primary/5" : "bg-card")}>
              <h4 className="mb-2 text-sm font-semibold text-primary">
                <MathText text={p.titulo} />
              </h4>
              {p.pregunta && (
                <div className={cn("mb-3 rounded-lg border border-dashed p-3", !bloqueado && "opacity-90")}>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-warn">Piensa antes de seguir</p>
                  <PreguntaOpciones p={p.pregunta} onRespondida={() => setRespondidas((s) => new Set(s).add(i))} />
                </div>
              )}
              {!bloqueado && (
                <div className="leading-relaxed whitespace-pre-line">
                  <MathText text={p.texto} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap gap-2">
        {!terminado && (
          <Button onClick={avanzar} disabled={pasos[visibles - 1]?.pregunta && !respondidas.has(visibles - 1)}>
            Siguiente paso <ChevronRight />
          </Button>
        )}
        {!terminado && (
          <Button
            variant="ghost"
            onClick={() => {
              setRespondidas(new Set(pasos.map((_, i) => i)));
              setVisibles(pasos.length);
              onTerminar?.();
            }}
          >
            <Eye /> Ver todo
          </Button>
        )}
        {visibles > 1 && (
          <Button
            variant="outline"
            onClick={() => {
              setVisibles(1);
              setRespondidas(new Set());
            }}
          >
            <RotateCcw /> Empezar de nuevo
          </Button>
        )}
      </div>
    </div>
  );
}
