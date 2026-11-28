import type { Ejercicio, Generador, ModuloId } from "@/domain/types";
import { crearRng, type Rng } from "./rng";

type Contenido = Omit<Ejercicio, "id" | "tipo" | "ref">;

interface Definicion<P> {
  tipo: string;
  modulo: ModuloId;
  nombre: string;
  ref?: string;
  /** Datos del ejemplo resuelto (repaso o clase). */
  ejemplo: P;
  /** Datos aleatorios «bonitos». */
  params: (r: Rng) => P;
  /** Arma enunciado, respuestas, pistas y pasos a partir de los datos. */
  resolver: (p: P) => Contenido;
}

/** Une datos + resolución en un generador con semilla. */
export function definir<P>(d: Definicion<P>): Generador {
  const armar = (p: P, id: string): Ejercicio => ({ id, tipo: d.tipo, ref: d.ref, ...d.resolver(p) });
  return {
    tipo: d.tipo,
    modulo: d.modulo,
    nombre: d.nombre,
    ref: d.ref,
    ejemplo: () => armar(d.ejemplo, `${d.tipo}:ejemplo`),
    generar: (semilla) => armar(d.params(crearRng(semilla)), `${d.tipo}:${semilla}`),
  };
}

/** Elige un valor de una lista con paso fijo: rango(r, 2, 6, 0.5). */
export function rango(r: Rng, min: number, max: number, paso: number): number {
  const n = Math.round((max - min) / paso);
  return Number((min + r.int(0, n) * paso).toFixed(6));
}

/** Lista en Markdown simple: cada línea con viñeta. */
export const lista = (items: string[]) => items.map((t) => `• ${t}`).join("\n");
