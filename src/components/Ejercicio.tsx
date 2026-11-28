"use client";
import { CircleCheck, CircleX, Lightbulb, ListOrdered } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Ejercicio as Ej } from "@/domain/types";
import { cerca, leerNumero, num } from "@/lib/fisica";
import { cn } from "@/lib/utils";
import { PasoAPaso } from "./PasoAPaso";
import { Etiqueta } from "./ui/basicos";
import { MathText, Tex } from "./ui/Tex";

type Estado = "pendiente" | "ok" | "mal";

/** Un ejercicio para resolver en papel: escribes los resultados, pides pistas o ves la solución. */
export function Ejercicio({ ej, onComprobar, sinAyuda = false }: { ej: Ej; onComprobar?: (ok: boolean) => void; sinAyuda?: boolean }) {
  const [valores, setValores] = useState<string[]>(() => ej.respuestas.map(() => ""));
  const [estados, setEstados] = useState<Estado[]>(() => ej.respuestas.map(() => "pendiente"));
  const [pistas, setPistas] = useState(0);
  const [solucion, setSolucion] = useState(false);
  const [intentado, setIntentado] = useState(false);

  const comprobar = () => {
    const nuevos = ej.respuestas.map((r, i): Estado => {
      const v = leerNumero(valores[i]);
      return v !== null && cerca(v, r.valor, r.tol) ? "ok" : "mal";
    });
    setEstados(nuevos);
    const ok = nuevos.every((e) => e === "ok");
    if (!intentado) onComprobar?.(ok);
    setIntentado(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-semibold">{ej.titulo}</h3>
        {ej.ref && <Etiqueta tono="accent">Tipo {ej.ref} del repaso</Etiqueta>}
      </div>
      <p className="leading-relaxed">
        <MathText text={ej.enunciado} />
      </p>
      <p className="text-xs text-muted-foreground">
        Resuélvelo en tu hoja y escribe el resultado. Acepta coma decimal y notación como <code>3.5e6</code> o <code>3.5x10^6</code>; se permite un 2 % de diferencia por redondeo.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {ej.respuestas.map((r, i) => (
          <label key={i} className="space-y-1">
            <span className="flex items-center gap-1.5 text-sm">
              <Tex>{r.etiqueta}</Tex>
              {r.unidad && (
                <span className="text-muted-foreground">
                  (<Tex>{`\\mathrm{${r.unidad}}`}</Tex>)
                </span>
              )}
              {estados[i] === "ok" && <CircleCheck className="size-4 text-ok" />}
              {estados[i] === "mal" && <CircleX className="size-4 text-bad" />}
            </span>
            <Input
              inputMode="decimal"
              value={valores[i]}
              placeholder="tu resultado"
              className={cn(estados[i] === "ok" && "border-ok", estados[i] === "mal" && "border-bad")}
              onChange={(e) => {
                const v = [...valores];
                v[i] = e.target.value;
                setValores(v);
              }}
              onKeyDown={(e) => e.key === "Enter" && comprobar()}
            />
            {(solucion || estados[i] === "ok") && (
              <span className="text-xs text-muted-foreground">
                Respuesta: <Tex>{`${num(r.valor, 4)}${r.unidad ? `\\,\\mathrm{${r.unidad}}` : ""}`}</Tex>
              </span>
            )}
          </label>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button onClick={comprobar}>Comprobar</Button>
        {!sinAyuda && pistas < 3 && (
          <Button variant="outline" onClick={() => setPistas((p) => p + 1)}>
            <Lightbulb /> {pistas === 0 ? "Dame una pista" : "Otra pista"}
          </Button>
        )}
        {(!sinAyuda || intentado) && !solucion && (
          <Button variant="ghost" onClick={() => setSolucion(true)}>
            <ListOrdered /> Ver solución paso a paso
          </Button>
        )}
      </div>

      {estados.some((e) => e === "mal") && !solucion && (
        <p className="rounded-lg bg-bad/10 px-3 py-2 text-sm">Revisa los marcados en rojo: ¿convertiste unidades? ¿usaste la distancia desde el centro? Puedes pedir una pista.</p>
      )}

      {pistas > 0 && (
        <ol className="space-y-2">
          {ej.pistas.slice(0, pistas).map((p, i) => (
            <li key={i} className="flex gap-2 rounded-lg bg-warn/10 px-3 py-2 text-sm">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-warn" />
              <MathText text={p} />
            </li>
          ))}
        </ol>
      )}

      {solucion && (
        <div className="rounded-xl border bg-muted/40 p-3">
          <PasoAPaso pasos={ej.pasos} />
        </div>
      )}
    </div>
  );
}
