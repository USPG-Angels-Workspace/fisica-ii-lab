"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Etapa, ModuloId } from "@/domain/types";

export const ETAPAS: Etapa[] = ["idea", "ejemplos", "visual", "practica", "check"];

interface EstadoModulo {
  etapa: Etapa;
  completadas: Etapa[];
}

interface Estado {
  semilla: number;
  modulos: Partial<Record<ModuloId, EstadoModulo>>;
  /** Aciertos/intentos por tipo de ejercicio. */
  practica: Record<string, { aciertos: number; intentos: number }>;
  simulacro?: { aciertos: number; total: number; fecha: string };
  irEtapa: (m: ModuloId, e: Etapa) => void;
  completarEtapa: (m: ModuloId, e: Etapa) => void;
  registrar: (tipo: string, ok: boolean) => void;
  guardarSimulacro: (aciertos: number, total: number) => void;
  nuevaSemilla: () => number;
  reiniciar: () => void;
}

// constante: los selectores de zustand deben devolver la misma referencia si nada cambió
const VACIO: EstadoModulo = { etapa: "idea", completadas: [] };

export const estadoModulo = (s: Pick<Estado, "modulos">, m: ModuloId): EstadoModulo => s.modulos[m] ?? VACIO;

export const useProgreso = create<Estado>()(
  persist(
    (set, get) => ({
      semilla: 1,
      modulos: {},
      practica: {},
      irEtapa: (m, e) => set((s) => ({ modulos: { ...s.modulos, [m]: { ...estadoModulo(s, m), etapa: e } } })),
      completarEtapa: (m, e) =>
        set((s) => {
          const st = estadoModulo(s, m);
          const completadas = st.completadas.includes(e) ? st.completadas : [...st.completadas, e];
          const sig = ETAPAS[ETAPAS.indexOf(e) + 1] ?? e;
          return { modulos: { ...s.modulos, [m]: { etapa: sig, completadas } } };
        }),
      registrar: (tipo, ok) =>
        set((s) => {
          const p = s.practica[tipo] ?? { aciertos: 0, intentos: 0 };
          return { practica: { ...s.practica, [tipo]: { aciertos: p.aciertos + (ok ? 1 : 0), intentos: p.intentos + 1 } } };
        }),
      guardarSimulacro: (aciertos, total) => set({ simulacro: { aciertos, total, fecha: new Date().toISOString() } }),
      nuevaSemilla: () => {
        const s = (get().semilla * 7919 + 104729) % 1_000_003;
        set({ semilla: s });
        return s;
      },
      reiniciar: () => set({ modulos: {}, practica: {}, simulacro: undefined }),
    }),
    { name: "fisica-ii-progreso", skipHydration: true },
  ),
);
