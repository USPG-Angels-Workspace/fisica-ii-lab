/** Constantes y utilidades numéricas compartidas por generadores y visualizaciones. */

export const G = 6.67e-11;
export const g0 = 9.81;
export const M_T = 5.97e24;
export const R_T = 6.37e6;
export const M_L = 7.35e22;

/** Redondea a `cifras` significativas. */
export function redondear(x: number, cifras = 3): number {
  if (x === 0 || !Number.isFinite(x)) return x;
  return Number(x.toPrecision(cifras));
}

/** Número en LaTeX: decimal si es «normal», notación científica si es muy grande o muy pequeño. */
export function num(x: number, cifras = 3): string {
  if (x === 0) return "0";
  if (!Number.isFinite(x)) return "\\infty";
  const abs = Math.abs(x);
  if (abs >= 1e-3 && abs < 1e5) {
    const r = redondear(x, cifras);
    // sin ceros de relleno; separador de miles con espacio fino
    const [ent, dec] = String(r).split(".");
    const conMiles = ent.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
    return dec ? `${conMiles}.${dec}` : conMiles;
  }
  const exp = Math.floor(Math.log10(abs));
  let man = redondear(x / 10 ** exp, cifras);
  let e = exp;
  if (Math.abs(man) >= 10) {
    man = redondear(man / 10, cifras);
    e += 1;
  }
  return `${man}\\times10^{${e}}`;
}

/** Valor con unidad en LaTeX. */
export function u(x: number, unidad: string, cifras = 3): string {
  return unidad ? `${num(x, cifras)}\\,\\mathrm{${unidad}}` : num(x, cifras);
}

/**
 * Lee lo que escribe el estudiante: acepta coma decimal, espacios,
 * «e», «x10^», «×10^», «*10^» y potencias como 10^-3.
 */
export function leerNumero(txt: string): number | null {
  let s = txt.trim().replace(/\s+/g, "").replace(/,/g, ".").replace(/−/g, "-");
  if (!s) return null;
  s = s.replace(/(?:[x×*·]|\\times)10\^?\{?(-?\d+)\}?/i, "e$1");
  if (/^10\^\{?-?\d+\}?$/.test(s)) s = "1e" + s.replace(/10\^\{?(-?\d+)\}?/, "$1");
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  const v = Number(s);
  return Number.isFinite(v) ? v : null;
}

/** ¿Coincide con tolerancia relativa? */
export function cerca(valor: number, esperado: number, tol = 0.02): boolean {
  if (esperado === 0) return Math.abs(valor) < 1e-9;
  return Math.abs(valor - esperado) <= Math.abs(esperado) * tol;
}
