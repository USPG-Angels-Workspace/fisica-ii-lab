"use client";
import { useEffect, useSyncExternalStore } from "react";
import { useProgreso } from "@/store/progreso";

let pedido = false;

/** Carga el progreso guardado (localStorage) solo en el cliente, para no desajustar el HTML del servidor. */
export function useHidratado() {
  const hidratado = useSyncExternalStore(
    (cb) => useProgreso.persist.onFinishHydration(cb),
    () => useProgreso.persist.hasHydrated(),
    () => false,
  );
  useEffect(() => {
    if (pedido || useProgreso.persist.hasHydrated()) return;
    pedido = true;
    void Promise.resolve(useProgreso.persist.rehydrate()).then(() => {
      // primera visita: semilla aleatoria para que los ejercicios varíen
      if (useProgreso.getState().semilla === 1) useProgreso.setState({ semilla: Math.floor(Math.random() * 1e6) + 2 });
    });
  }, []);
  return hidratado;
}
