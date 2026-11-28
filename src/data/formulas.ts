import type { ModuloId } from "@/domain/types";

export interface Formula {
  modulo: ModuloId | "constantes";
  nombre: string;
  tex: string;
  /** Cómo se lee en palabras / cuándo usarla. */
  lectura: string;
}

/** Basado en Formularios/Formulario_Examen_Final.tex (amplía el formulario de la docente). */
export const FORMULAS: Formula[] = [
  { modulo: "constantes", nombre: "Constante de gravitación", tex: "G=6.67\\times10^{-11}\\,\\mathrm{N\\,m^2\\,kg^{-2}}", lectura: "Siempre la misma, en todo el universo." },
  { modulo: "constantes", nombre: "Tierra", tex: "M_T=5.97\\times10^{24}\\,\\mathrm{kg}\\quad R_T=6.37\\times10^{6}\\,\\mathrm{m}\\quad g=9.81\\,\\mathrm{m/s^2}", lectura: "Datos de la Tierra." },
  { modulo: "constantes", nombre: "Conversiones", tex: "1\\,\\mathrm{mm^2}=10^{-6}\\,\\mathrm{m^2}\\quad 1\\,\\mathrm{GPa}=10^9\\,\\mathrm{Pa}\\quad 1\\,\\mathrm{UA}=1.496\\times10^{11}\\,\\mathrm{m}\\quad 1\\,\\mathrm{rpm}=\\tfrac{2\\pi}{60}\\,\\mathrm{rad/s}", lectura: "Las que más se olvidan." },

  { modulo: "engranajes", nombre: "Momento angular", tex: "L=I\\omega\\qquad\\tau=\\frac{\\Delta L}{\\Delta t}", lectura: "El «momento» de lo que gira; un torque lo cambia." },
  { modulo: "engranajes", nombre: "Conservación de L", tex: "I_1\\omega_1=I_2\\omega_2", lectura: "Sin torque externo: si I baja, ω sube." },
  { modulo: "engranajes", nombre: "Engranajes (rapidez)", tex: "v=\\omega_1r_1=\\omega_2r_2\\qquad N_1\\omega_1=N_2\\omega_2", lectura: "Mismo borde, misma velocidad lineal. El grande gira más lento." },
  { modulo: "engranajes", nombre: "Engranajes (torque)", tex: "\\frac{\\tau_2}{\\tau_1}=\\frac{r_2}{r_1}=\\frac{N_2}{N_1}=\\frac{\\omega_1}{\\omega_2}", lectura: "El grande tiene más torque." },
  { modulo: "engranajes", nombre: "Potencia y eficiencia", tex: "P=\\tau\\omega\\qquad\\eta=\\frac{P_{sal}}{P_{ent}}", lectura: "ω en rad/s para que P salga en watts." },

  { modulo: "equilibrio", nombre: "Condiciones de equilibrio", tex: "\\textstyle\\sum F_x=0\\quad\\sum F_y=0\\quad\\sum\\tau_O=0", lectura: "Ni se traslada ni gira." },
  { modulo: "equilibrio", nombre: "Torque", tex: "\\tau=F\\,d=F\\,r\\sin\\phi", lectura: "Fuerza por brazo de palanca perpendicular. Antihorario +." },
  { modulo: "equilibrio", nombre: "Componentes", tex: "F_x=F\\cos\\theta\\quad F_y=F\\sin\\theta\\quad(3\\text{-}4\\text{-}5:\\ \\cos\\theta=\\tfrac45,\\ \\sin\\theta=\\tfrac35)", lectura: "Descompón toda fuerza inclinada." },
  { modulo: "equilibrio", nombre: "Barra con bisagra y cable (F·7)", tex: "T=\\frac{LW+\\tfrac{L}{2}W_b}{x_T\\sin\\theta}\\quad A_x=T\\cos\\theta\\quad A_y=W+W_b-T\\sin\\theta", lectura: "Torques en la bisagra, luego fuerzas." },
  { modulo: "equilibrio", nombre: "Centro de gravedad", tex: "x_{cg}=\\frac{\\sum W_ix_i}{\\sum W_i}", lectura: "Promedio de posiciones pesado por los pesos." },
  { modulo: "equilibrio", nombre: "Fricción estática", tex: "f_s\\le\\mu_sN", lectura: "Máxima fuerza antes de deslizar." },

  { modulo: "elasticidad", nombre: "Esfuerzo y deformación", tex: "\\sigma=\\frac{F}{A}\\qquad\\varepsilon=\\frac{\\Delta L}{L_0}", lectura: "Fuerza por área; estiramiento por metro." },
  { modulo: "elasticidad", nombre: "Módulo de Young", tex: "Y=\\frac{\\sigma}{\\varepsilon}=\\frac{FL_0}{A\\,\\Delta L}", lectura: "Rigidez del material." },
  { modulo: "elasticidad", nombre: "Despejes", tex: "\\Delta L=\\frac{FL_0}{YA}\\quad A=\\frac{FL_0}{Y\\Delta L}\\quad F=\\frac{YA\\Delta L}{L_0}", lectura: "Según lo que pidan." },
  { modulo: "elasticidad", nombre: "Áreas", tex: "A=\\ell^2\\qquad A=\\pi r^2=\\frac{\\pi d^2}{4}\\qquad d=\\sqrt{\\frac{4A}{\\pi}}", lectura: "Cuadrada o circular." },
  { modulo: "elasticidad", nombre: "Hooke y energía", tex: "F=k\\Delta L\\quad k=\\frac{YA}{L_0}\\quad U=\\tfrac12k\\Delta L^2", lectura: "La barra es un resorte." },
  { modulo: "elasticidad", nombre: "Corte y volumen", tex: "S=\\frac{F_\\parallel/A}{x/h}\\qquad B=-\\frac{\\Delta p}{\\Delta V/V_0}", lectura: "Deformación lateral y por presión." },

  { modulo: "gravitacion", nombre: "Ley de gravitación", tex: "F_g=G\\frac{m_1m_2}{r^2}", lectura: "Inversa al cuadrado de la distancia entre centros." },
  { modulo: "gravitacion", nombre: "Gravedad de un planeta", tex: "g=\\frac{GM}{r^2}\\qquad g(h)=\\frac{GM}{(R+h)^2}\\qquad g=\\tfrac43\\pi G\\rho r", lectura: "Baja al alejarse." },
  { modulo: "gravitacion", nombre: "Densidad", tex: "\\rho=\\frac{M}{V}\\quad V=\\tfrac43\\pi r^3\\quad\\frac{\\rho_p}{\\rho_T}=\\frac{M_p}{M_T}\\left(\\frac{r_T}{r_p}\\right)^3", lectura: "Comparación de planetas (F·1)." },
  { modulo: "gravitacion", nombre: "Punto de fuerza nula (F·5)", tex: "x=\\frac{\\sqrt{M_A}}{\\sqrt{M_A}+\\sqrt{M_B}}\\,D", lectura: "Medido desde A; más cerca del menos masivo." },
  { modulo: "gravitacion", nombre: "Energía potencial", tex: "U=-\\frac{GMm}{r}\\qquad K_i+U_i=K_f+U_f", lectura: "Vale cero en el infinito." },
  { modulo: "gravitacion", nombre: "Caída / escape (F·9)", tex: "v_f=\\sqrt{v_0^2+2GM\\left(\\frac1{r_f}-\\frac1{r_i}\\right)}\\qquad v_{esc}=\\sqrt{\\frac{2GM}{r}}", lectura: "Conservación de energía con U general." },
  { modulo: "gravitacion", nombre: "Órbita circular", tex: "v=\\sqrt{\\frac{GM}{r}}\\qquad T=2\\pi\\sqrt{\\frac{r^3}{GM}}", lectura: "La gravedad es la fuerza centrípeta." },
  { modulo: "gravitacion", nombre: "Energía orbital (F·4)", tex: "E=-\\frac{GMm}{2r}\\qquad\\Delta E=\\frac{GMm}{2}\\left(\\frac1{r_i}-\\frac1{r_f}\\right)", lectura: "R → 4R: ΔE = 3GMm/8R." },

  { modulo: "kepler", nombre: "Elipse (1.ª ley)", tex: "c^2=a^2-b^2\\quad e=\\frac{c}{a}\\quad b=a\\sqrt{1-e^2}", lectura: "Sol en un foco." },
  { modulo: "kepler", nombre: "Perihelio y afelio (F·3)", tex: "a=\\frac{r_p+r_a}{2}\\quad e=\\frac{r_a-r_p}{r_a+r_p}\\quad r_p=a(1-e)\\quad r_a=a(1+e)", lectura: "Extremos del eje mayor." },
  { modulo: "kepler", nombre: "Ley de las áreas (F·2)", tex: "\\frac{A_1}{t_1}=\\frac{A_2}{t_2}\\qquad r_pv_p=r_av_a", lectura: "Rápido cerca, lento lejos." },
  { modulo: "kepler", nombre: "3.ª ley", tex: "T^2=\\frac{4\\pi^2}{GM}a^3\\qquad T^2=a^3\\ (\\text{años, UA})", lectura: "Periodo a la 2 ∝ semieje a la 3." },
];
