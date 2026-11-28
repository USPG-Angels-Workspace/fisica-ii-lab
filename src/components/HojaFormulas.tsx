"use client";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { MODULOS, ORDEN } from "@/content/modulos";
import { FORMULAS } from "@/data/formulas";
import { Tarjeta } from "./ui/basicos";
import { Tex } from "./ui/Tex";

const quitarAcentos = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function HojaFormulas() {
  const [q, setQ] = useState("");
  const filtro = quitarAcentos(q);
  const grupos = (["constantes", ...ORDEN] as const).map((m) => ({
    m,
    titulo: m === "constantes" ? "Constantes y conversiones" : MODULOS[m].titulo,
    items: FORMULAS.filter((f) => f.modulo === m && (!filtro || quitarAcentos(`${f.nombre} ${f.lectura} ${f.tex}`).includes(filtro))),
  }));
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Resumen del formulario del examen final. El día del examen solo se permite el formulario con fórmulas, sin anotaciones.</p>
      <label className="relative block">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar: escape, Young, torque…" className="pl-9" />
      </label>
      {grupos
        .filter((g) => g.items.length)
        .map((g) => (
          <Tarjeta key={g.m}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="font-semibold">{g.titulo}</h2>
              {g.m !== "constantes" && (
                <Link href={`/modulo/${g.m}`} className="text-xs text-primary hover:underline">
                  ir al tema →
                </Link>
              )}
            </div>
            <ul className="divide-y">
              {g.items.map((f) => (
                <li key={f.nombre} className="space-y-1 py-2.5">
                  <p className="text-sm font-medium">{f.nombre}</p>
                  <div className="overflow-x-auto">
                    <Tex display>{f.tex}</Tex>
                  </div>
                  <p className="text-xs text-muted-foreground">{f.lectura}</p>
                </li>
              ))}
            </ul>
          </Tarjeta>
        ))}
    </div>
  );
}
