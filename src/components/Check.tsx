"use client";
import { useState } from "react";
import type { Pregunta } from "@/domain/types";
import { PreguntaOpciones } from "./PreguntaOpciones";
import { Boton } from "./ui/basicos";

/** Preguntas conceptuales del módulo; al contestarlas todas se puede marcar como hecho. */
export function Check({ preguntas, onListo }: { preguntas: Pregunta[]; onListo: () => void }) {
  const [res, setRes] = useState<Record<number, boolean>>({});
  const n = Object.keys(res).length;
  const aciertos = Object.values(res).filter(Boolean).length;
  return (
    <div className="space-y-6">
      {preguntas.map((p, i) => (
        <div key={i} className="border-b pb-5 last:border-0">
          <PreguntaOpciones p={p} onRespondida={(ok) => setRes((r) => ({ ...r, [i]: ok }))} />
        </div>
      ))}
      {n === preguntas.length && (
        <div className="space-y-3 rounded-xl bg-accent p-4">
          <p className="font-medium">
            {aciertos}/{preguntas.length} correctas.{" "}
            {aciertos === preguntas.length ? "¡Dominas las ideas!" : "Repasa la pestaña «Idea» en lo que fallaste y vuelve a intentarlo cuando quieras."}
          </p>
          <Boton onClick={onListo}>Marcar módulo como completado</Boton>
        </div>
      )}
    </div>
  );
}
