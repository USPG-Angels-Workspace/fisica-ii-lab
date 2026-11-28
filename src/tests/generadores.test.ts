import { describe, expect, it } from "vitest";
import { GENERADORES, SIMULACRO, generadorPorTipo } from "@/generators";
import { cerca, leerNumero, num } from "@/lib/fisica";

const valor = (tipo: string, etiqueta: string) => {
  const ej = generadorPorTipo(tipo)!.ejemplo();
  return ej.respuestas.find((r) => r.etiqueta === etiqueta)!.valor;
};

describe("generadores", () => {
  it.each(GENERADORES.map((g) => [g.tipo, g]))("%s: ejercicios bien formados y reproducibles", (_t, g) => {
    for (let s = 1; s <= 40; s++) {
      const a = g.generar(s);
      const b = g.generar(s);
      expect(a).toEqual(b);
      expect(a.pasos.length).toBeGreaterThanOrEqual(4);
      expect(a.pistas).toHaveLength(3);
      for (const r of a.respuestas) expect(Number.isFinite(r.valor)).toBe(true);
      for (const p of a.pasos) {
        if (p.pregunta) expect(p.pregunta.correcta).toBeLessThan(p.pregunta.opciones.length);
        expect(a.enunciado + p.texto).not.toMatch(/NaN|undefined|Infinity/);
      }
    }
  });

  it("el simulacro usa tipos existentes", () => {
    for (const t of SIMULACRO) expect(generadorPorTipo(t)).toBeDefined();
  });
});

describe("casos del repaso final y de clase", () => {
  it("F·1: M=3M_T con la misma g ⇒ r_p=√3 r_T y ρ_p/ρ_T=1/√3", () => {
    expect(valor("grav-planeta", "r_P/r_T")).toBeCloseTo(Math.sqrt(3));
    expect(valor("grav-planeta", "\\rho_P/\\rho_T")).toBeCloseTo(1 / Math.sqrt(3));
  });
  it("F·2: 120 000 km² en 8 días ⇒ 300 000 km² en 20 días", () => {
    expect(valor("kep-areas", "A_2")).toBeCloseTo(300000);
  });
  it("F·4: de R a 4R ⇒ ΔE = 3GMm/8R", () => {
    const esperado = (3 * 6.67e-11 * 5.97e24 * 1000) / (8 * 6.37e6);
    expect(valor("grav-cambio-orbita", "\\Delta E")).toBeCloseTo(esperado, -3);
  });
  it("F·5: Tierra-Luna ⇒ punto nulo a ≈ 0.9 D de la Tierra", () => {
    expect(valor("grav-punto-nulo", "x") / 3.84e8).toBeCloseTo(0.9, 1);
  });
  it("F·7: barra 4 m, cable en 3 m ⇒ T = 1333 N y A_y = −100 N", () => {
    expect(valor("eq-barra-cable", "T")).toBeCloseTo(1333.33, 1);
    expect(valor("eq-barra-cable", "A_x")).toBeCloseTo(1066.67, 1);
    expect(valor("eq-barra-cable", "A_y")).toBeCloseTo(-100, 5);
  });
  it("F·6: acero 10 mm, 2 m, 20 kN ⇒ ΔL = 2 mm", () => {
    expect(valor("ela-alargamiento", "\\Delta L")).toBeCloseTo(2);
  });
  it("F·8: d ≈ 7.98 mm", () => {
    expect(valor("ela-diametro", "d")).toBeCloseTo(7.98, 1);
  });
  it("Engranajes 20→60 dientes a 1200 rpm ⇒ 400 rpm y 45 N·m", () => {
    expect(valor("eng-transmision", "n_2")).toBeCloseTo(400);
    expect(valor("eng-transmision", "\\tau_2")).toBeCloseTo(45);
  });
  it("Tercera ley: a = 4 UA ⇒ T = 8 años", () => {
    expect(valor("kep-tercera", "T")).toBeCloseTo(8);
  });
  it("Órbita de la ISS ≈ 7.67 km/s y ≈ 1.54 h", () => {
    expect(valor("grav-orbita", "v")).toBeCloseTo(7670, -2);
    expect(valor("grav-orbita", "T")).toBeCloseTo(1.54, 1);
  });
});

describe("utilidades numéricas", () => {
  it("lee números como los escribe un estudiante", () => {
    expect(leerNumero("2,5")).toBe(2.5);
    expect(leerNumero("3.5e6")).toBe(3.5e6);
    expect(leerNumero("3.5x10^6")).toBe(3.5e6);
    expect(leerNumero("2×10^-3")).toBe(2e-3);
    expect(leerNumero("-100")).toBe(-100);
    expect(leerNumero("10^5")).toBe(1e5);
    expect(leerNumero("hola")).toBeNull();
  });
  it("tolerancia relativa", () => {
    expect(cerca(1330, 1333.3)).toBe(true);
    expect(cerca(1200, 1333.3)).toBe(false);
  });
  it("formatea en notación científica cuando conviene", () => {
    expect(num(2e8)).toBe("2\\times10^{8}");
    expect(num(1333.333, 4)).toBe("1\\,333");
    expect(num(0.0001)).toBe("1\\times10^{-4}");
  });
});
