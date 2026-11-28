"use client";
import { ArrowRight, CircleCheck, RefreshCw } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MODULOS } from "@/content/modulos";
import type { Etapa, ModuloId } from "@/domain/types";
import { generadorPorTipo } from "@/generators";
import { ETAPAS, estadoModulo, useProgreso } from "@/store/progreso";
import { Check } from "./Check";
import { Ejercicio } from "./Ejercicio";
import { useHidratado } from "./Hidratar";
import { PasoAPaso } from "./PasoAPaso";
import { Boton, Etiqueta, Tarjeta } from "./ui/basicos";
import { MathText } from "./ui/Tex";
import { ElasticidadViz } from "./viz/ElasticidadViz";
import { EngranajesViz, PatinadoraViz } from "./viz/EngranajesViz";
import { EquilibrioViz } from "./viz/EquilibrioViz";
import { OrbitaViz, PuntoNuloViz } from "./viz/GravitacionViz";
import { KeplerViz } from "./viz/KeplerViz";

export const NOMBRE_ETAPA: Record<Etapa, string> = {
  idea: "Idea",
  ejemplos: "Paso a paso",
  visual: "Visualiza",
  practica: "Practica",
  check: "Check",
};

const SIGUIENTE: Record<Etapa, string> = {
  idea: "Entendido → ver ejemplos paso a paso",
  ejemplos: "Listo → jugar con la visualización",
  visual: "Listo → practicar",
  practica: "Listo → check de conceptos",
  check: "",
};

const Sub = ({ children }: { children: ReactNode }) => <h3 className="mb-3 font-semibold">{children}</h3>;

const VIZ: Record<ModuloId, () => ReactNode> = {
  engranajes: () => (
    <div className="space-y-8">
      <div>
        <Sub>Engranajes acoplados</Sub>
        <EngranajesViz />
      </div>
      <div>
        <Sub>Patinadora: conservación de L</Sub>
        <PatinadoraViz />
      </div>
    </div>
  ),
  equilibrio: () => <EquilibrioViz />,
  elasticidad: () => <ElasticidadViz />,
  gravitacion: () => (
    <div className="space-y-8">
      <div>
        <Sub>¿Dónde se anulan las atracciones?</Sub>
        <PuntoNuloViz />
      </div>
      <div>
        <Sub>Satélite en órbita circular</Sub>
        <OrbitaViz />
      </div>
    </div>
  ),
  kepler: () => <KeplerViz />,
};

export function ModuloView({ id }: { id: ModuloId }) {
  const mod = MODULOS[id];
  const hidratado = useHidratado();
  const st = useProgreso((s) => estadoModulo(s, id));
  const irEtapa = useProgreso((s) => s.irEtapa);
  const completar = useProgreso((s) => s.completarEtapa);
  const etapa = st.etapa;

  if (!hidratado) return <p className="text-muted-foreground">Cargando…</p>;

  const siguiente = () => {
    completar(id, etapa);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-4">
      <Card className="gap-3 bg-gradient-to-br from-primary/10 via-card to-card py-5">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="text-2xl">{mod.titulo}</CardTitle>
            <Etiqueta>Clase {mod.clase}</Etiqueta>
          </div>
          <CardDescription>{mod.resumen}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Etapa {ETAPAS.indexOf(etapa) + 1} de {ETAPAS.length}: <strong className="text-foreground">{NOMBRE_ETAPA[etapa]}</strong>
            </span>
            <span>
              {st.completadas.length}/{ETAPAS.length} completadas
            </span>
          </div>
          <Progress value={(st.completadas.length / ETAPAS.length) * 100} />
        </CardContent>
      </Card>

      <Tabs value={etapa} onValueChange={(v) => irEtapa(id, v as Etapa)}>
        <TabsList className="grid h-auto w-full grid-cols-5 gap-1 p-1">
          {ETAPAS.map((e, k) => (
            <TabsTrigger
              key={e}
              value={e}
              className="h-9 min-w-0 gap-1 px-1 text-xs sm:text-sm data-active:bg-primary data-active:text-primary-foreground dark:data-active:border-transparent dark:data-active:bg-primary dark:data-active:text-primary-foreground"
            >
              {st.completadas.includes(e) ? <CircleCheck className="hidden size-3.5 shrink-0 sm:block" /> : <span className="hidden shrink-0 opacity-70 sm:inline">{k + 1}</span>}
              <span className="truncate">{NOMBRE_ETAPA[e]}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {etapa === "idea" && (
        <div className="space-y-3">
          {mod.idea.map((s, i) => (
            <Tarjeta key={i}>
              <h2 className="mb-2 text-lg font-semibold">
                <span className="mr-2 text-primary">{i + 1}.</span>
                {s.titulo}
              </h2>
              <div className="leading-relaxed whitespace-pre-line">
                <MathText text={s.texto} />
              </div>
            </Tarjeta>
          ))}
        </div>
      )}

      {etapa === "ejemplos" && <Ejemplos id={id} />}

      {etapa === "visual" && (
        <Tarjeta>
          <p className="mb-4 text-sm text-muted-foreground">Mueve los controles y observa qué cambia. Intenta predecir antes de mover.</p>
          {VIZ[id]()}
        </Tarjeta>
      )}

      {etapa === "practica" && <Practica id={id} />}

      {etapa === "check" && (
        <Tarjeta>
          <Check key={id} preguntas={mod.check} onListo={() => completar(id, "check")} />
        </Tarjeta>
      )}

      {etapa !== "check" && (
        <Boton onClick={siguiente}>
          {SIGUIENTE[etapa]} <ArrowRight />
        </Boton>
      )}
    </div>
  );
}

function Selector({ tipos, actual, onElegir }: { tipos: string[]; actual: string; onElegir: (t: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tipos.map((t) => {
        const g = generadorPorTipo(t)!;
        return (
          <Button key={t} size="sm" variant={t === actual ? "default" : "outline"} className="h-auto min-h-8 rounded-full whitespace-normal" onClick={() => onElegir(t)}>
            {g.nombre}
            {g.ref && <span className="opacity-70">· {g.ref}</span>}
          </Button>
        );
      })}
    </div>
  );
}

function Ejemplos({ id }: { id: ModuloId }) {
  const mod = MODULOS[id];
  const [tipo, setTipo] = useState(mod.generadores[0]);
  const ej = generadorPorTipo(tipo)!.ejemplo();
  return (
    <Tarjeta className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Ejemplos resueltos con los datos del repaso y de clase. Lee el enunciado, intenta el paso en tu hoja y luego pulsa <strong>Siguiente paso</strong>. Cuando aparezca «Piensa antes de seguir», contesta primero.
      </p>
      <Selector tipos={mod.generadores} actual={tipo} onElegir={setTipo} />
      <div className="rounded-xl bg-muted/50 p-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Enunciado</p>
        <p className="leading-relaxed">
          <MathText text={ej.enunciado} />
        </p>
      </div>
      <PasoAPaso key={tipo} pasos={ej.pasos} />
    </Tarjeta>
  );
}

function Practica({ id }: { id: ModuloId }) {
  const mod = MODULOS[id];
  const semillaBase = useProgreso((s) => s.semilla);
  const nuevaSemilla = useProgreso((s) => s.nuevaSemilla);
  const registrar = useProgreso((s) => s.registrar);
  const practica = useProgreso((s) => s.practica);
  const [tipo, setTipo] = useState(mod.generadores[0]);
  const [semilla, setSemilla] = useState(semillaBase);
  const ej = generadorPorTipo(tipo)!.generar(semilla);
  const p = practica[tipo];
  return (
    <Tarjeta className="space-y-4">
      <p className="text-sm text-muted-foreground">Ejercicios nuevos del mismo tipo, con otros números. Resuelve en papel; si te trabas, pide pistas (de menos a más) o mira la solución paso a paso.</p>
      <Selector tipos={mod.generadores} actual={tipo} onElegir={setTipo} />
      {p && (
        <p className="text-xs text-muted-foreground">
          En este tipo llevas {p.aciertos}/{p.intentos} correctos al primer intento.
        </p>
      )}
      <Ejercicio key={ej.id} ej={ej} onComprobar={(ok) => registrar(tipo, ok)} />
      <Button variant="secondary" onClick={() => setSemilla(nuevaSemilla())}>
        <RefreshCw /> Otro ejercicio
      </Button>
    </Tarjeta>
  );
}
