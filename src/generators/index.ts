import type { Generador, ModuloId } from "@/domain/types";
import { patinadora, transmision } from "./engranajes";
import { barraCable, vigaApoyos } from "./equilibrio";
import { alargamiento, diametro } from "./elasticidad";
import { caida, cambioOrbita, orbita, planeta, puntoNulo } from "./gravitacion";
import { areas, elipse, tercera, velocidades } from "./kepler";

export const GENERADORES: Generador[] = [
  transmision,
  patinadora,
  barraCable,
  vigaApoyos,
  alargamiento,
  diametro,
  planeta,
  puntoNulo,
  orbita,
  cambioOrbita,
  caida,
  elipse,
  areas,
  velocidades,
  tercera,
];

export const generadorPorTipo = (tipo: string) => GENERADORES.find((g) => g.tipo === tipo);
export const generadoresDe = (m: ModuloId) => GENERADORES.filter((g) => g.modulo === m);

/** Los 9 tipos del repaso final (idénticos al examen), en orden F·1 … F·9. */
export const SIMULACRO: string[] = [
  "grav-planeta",
  "kep-areas",
  "kep-elipse",
  "grav-cambio-orbita",
  "grav-punto-nulo",
  "ela-alargamiento",
  "eq-barra-cable",
  "ela-diametro",
  "grav-caida",
];
