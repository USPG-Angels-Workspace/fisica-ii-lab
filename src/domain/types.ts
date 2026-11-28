/**
 * Modelo de datos: Módulo → (idea, ejemplos resueltos, visualización, práctica, check).
 * Un ejercicio es una lista de pasos que se revelan uno a uno; algunos pasos
 * hacen una mini-pregunta antes de mostrarse, para que pienses antes de leer.
 */

export type ModuloId = "engranajes" | "equilibrio" | "elasticidad" | "gravitacion" | "kepler";

export type Etapa = "idea" | "ejemplos" | "visual" | "practica" | "check";

/** Pregunta de opción múltiple con la explicación del porqué. */
export interface Pregunta {
  enunciado: string;
  opciones: string[];
  correcta: number;
  porQue: string;
}

export interface Paso {
  titulo: string;
  /** Texto con $LaTeX$ en línea, $$bloques$$ y **negritas**. */
  texto: string;
  /** Si existe, se pregunta antes de revelar el paso. */
  pregunta?: Pregunta;
}

export interface Respuesta {
  /** Nombre de la incógnita en LaTeX, ej. "\\omega_2". */
  etiqueta: string;
  valor: number;
  /** Unidad en LaTeX (vacía si es adimensional). */
  unidad: string;
  /** Tolerancia relativa (por defecto 2 %). */
  tol?: number;
}

export interface Ejercicio {
  id: string;
  tipo: string;
  titulo: string;
  /** Ejercicio del repaso final que imita (F·1 … F·9). */
  ref?: string;
  enunciado: string;
  respuestas: Respuesta[];
  /** Tres niveles: empujón → fórmula → casi resuelto. */
  pistas: [string, string, string];
  pasos: Paso[];
}

export interface Generador {
  tipo: string;
  modulo: ModuloId;
  nombre: string;
  ref?: string;
  /** El ejercicio con los datos del repaso/clase (para «Paso a paso»). */
  ejemplo: () => Ejercicio;
  /** Un ejercicio nuevo del mismo tipo, reproducible por semilla. */
  generar: (semilla: number) => Ejercicio;
}

export interface Seccion {
  titulo: string;
  texto: string;
}

export interface Modulo {
  id: ModuloId;
  titulo: string;
  corto: string;
  resumen: string;
  /** Fecha de la clase (para ubicar el tema). */
  clase: string;
  idea: Seccion[];
  generadores: string[];
  check: Pregunta[];
}
