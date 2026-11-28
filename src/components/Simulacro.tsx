"use client";
import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SIMULACRO, generadorPorTipo } from "@/generators";
import { useProgreso } from "@/store/progreso";
import { Ejercicio } from "./Ejercicio";
import { useHidratado } from "./Hidratar";
import { Barra, Tarjeta } from "./ui/basicos";

/** Los 9 tipos del repaso final con números nuevos, sin pistas. */
export function Simulacro() {
  const hidratado = useHidratado();
  const semillaBase = useProgreso((s) => s.semilla);
  const nuevaSemilla = useProgreso((s) => s.nuevaSemilla);
  const guardar = useProgreso((s) => s.guardarSimulacro);
  const anterior = useProgreso((s) => s.simulacro);
  const [semilla, setSemilla] = useState<number | null>(null);
  const [res, setRes] = useState<Record<number, boolean>>({});
  if (!hidratado) return <p className="text-muted-foreground">Cargando…</p>;
  const s = semilla ?? semillaBase;
  const ejercicios = SIMULACRO.map((t, i) => generadorPorTipo(t)!.generar(s * 13 + i));
  const hechos = Object.keys(res).length;
  const aciertos = Object.values(res).filter(Boolean).length;

  return (
    <div className="space-y-4">
      <Tarjeta className="space-y-3">
        <p className="text-sm">
          Los mismos 9 tipos de ejercicio del <strong>repaso final</strong> (F·1 a F·9), con números nuevos. Sin pistas: resuelve en papel con tu formulario y calculadora. Después de comprobar puedes ver la solución paso a paso.
        </p>
        <div className="flex items-center gap-3 text-sm">
          <span className="shrink-0">
            {aciertos}/{hechos} correctos · {hechos}/9 intentados
          </span>
          <Barra valor={hechos / 9} />
        </div>
        {anterior && <p className="text-xs text-muted-foreground">Último simulacro terminado: {anterior.aciertos}/{anterior.total}.</p>}
        <Button
          variant="outline"
          onClick={() => {
            setSemilla(nuevaSemilla());
            setRes({});
          }}
        >
          <RefreshCw /> Nuevo simulacro
        </Button>
      </Tarjeta>
      {ejercicios.map((ej, i) => (
        <Tarjeta key={ej.id}>
          <p className="mb-2 text-xs font-semibold text-primary">Ejercicio {i + 1} de 9</p>
          <Ejercicio
            ej={ej}
            sinAyuda
            onComprobar={(ok) =>
              setRes((r) => {
                const n = { ...r, [i]: ok };
                if (Object.keys(n).length === 9) guardar(Object.values(n).filter(Boolean).length, 9);
                return n;
              })
            }
          />
        </Tarjeta>
      ))}
    </div>
  );
}
