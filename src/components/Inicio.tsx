"use client";
import { ArrowRight, Sigma, Timer } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MODULOS, ORDEN } from "@/content/modulos";
import { ETAPAS, useProgreso } from "@/store/progreso";
import { ICONOS } from "./AppSidebar";
import { useHidratado } from "./Hidratar";
import { NOMBRE_ETAPA } from "./ModuloView";
import { Etiqueta, Tarjeta } from "./ui/basicos";

export function Inicio() {
  const hidratado = useHidratado();
  const modulos = useProgreso((s) => s.modulos);
  const siguiente = ORDEN.find((m) => (modulos[m]?.completadas.length ?? 0) < ETAPAS.length) ?? ORDEN[0];

  return (
    <div className="space-y-5">
      <Card className="gap-3 bg-gradient-to-br from-primary/15 via-card to-card py-6">
        <CardHeader>
          <CardTitle className="text-2xl sm:text-3xl">Física II, paso a paso</CardTitle>
          <CardDescription className="text-base">
            Los temas desde el final del parcial 2 hasta hoy, explicados desde cero. El examen final es <strong>idéntico al repaso final</strong> (ejercicios F·1 a F·9): aquí los resuelves renglón por renglón, con otros números para practicar.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-wrap gap-2 px-6">
          <Button asChild>
            <Link href={`/modulo/${siguiente}`}>
              {hidratado && modulos[siguiente] ? "Continuar" : "Empezar"}: {MODULOS[siguiente].corto} <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/simulacro">
              <Timer /> Simulacro
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/formulas">
              <Sigma /> Fórmulas
            </Link>
          </Button>
        </div>
      </Card>

      <Tarjeta>
        <h2 className="mb-2 font-semibold">Cómo usar cada tema</h2>
        <ol className="grid gap-2 text-sm sm:grid-cols-5">
          {ETAPAS.map((e, i) => (
            <li key={e} className="rounded-lg bg-muted/50 px-3 py-2">
              <span className="font-semibold text-primary">{i + 1}. {NOMBRE_ETAPA[e]}</span>
              <p className="text-xs text-muted-foreground">
                {
                  {
                    idea: "Qué significa cada fórmula, desde cero.",
                    ejemplos: "Ejemplos del repaso, revelados renglón por renglón.",
                    visual: "Mueve controles y mira la física.",
                    practica: "Otros números, con pistas y solución.",
                    check: "Preguntas rápidas de concepto.",
                  }[e]
                }
              </p>
            </li>
          ))}
        </ol>
      </Tarjeta>

      <div className="space-y-3">
        <h2 className="font-semibold">Temas en el orden en que se vieron</h2>
        {ORDEN.map((m, i) => {
          const mod = MODULOS[m];
          const n = hidratado ? (modulos[m]?.completadas.length ?? 0) : 0;
          return (
            <Link key={m} href={`/modulo/${m}`} className="block">
              <Tarjeta className="transition-colors hover:border-primary">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary [&_svg]:size-5">{ICONOS[m]}</div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">
                        {i + 1}. {mod.titulo}
                      </h3>
                      <Etiqueta>{mod.clase}</Etiqueta>
                    </div>
                    <p className="text-sm text-muted-foreground">{mod.resumen}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <Progress value={(n / ETAPAS.length) * 100} className="h-1.5" />
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {n}/{ETAPAS.length}
                      </span>
                    </div>
                  </div>
                </div>
              </Tarjeta>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
