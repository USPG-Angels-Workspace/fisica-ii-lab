import { num, u } from "@/lib/fisica";
import { definir, lista, rango } from "./comun";

export const MATERIALES = [
  { nombre: "acero", Y: 2.0e11 },
  { nombre: "aluminio", Y: 7.0e10 },
  { nombre: "cobre", Y: 1.1e11 },
  { nombre: "latón", Y: 9.0e10 },
] as const;

/** F·6: barra de sección cuadrada, se pide esfuerzo, deformación y alargamiento. */
export const alargamiento = definir({
  tipo: "ela-alargamiento",
  modulo: "elasticidad",
  nombre: "Esfuerzo y alargamiento",
  ref: "F·6",
  ejemplo: { lado: 10, L0: 2, F: 20000, mat: 0 },
  params: (r) => ({ lado: r.pick([5, 8, 10, 12, 15, 20]), L0: rango(r, 1, 4, 0.5), F: rango(r, 5000, 40000, 2500), mat: r.int(0, MATERIALES.length - 1) }),
  resolver: ({ lado, L0, F, mat }) => {
    const { nombre, Y } = MATERIALES[mat];
    const A = (lado * 1e-3) ** 2;
    const sigma = F / A;
    const eps = sigma / Y;
    const dL = eps * L0;
    return {
      titulo: "Barra de sección cuadrada en tensión",
      enunciado: `Una barra de ${nombre} ($Y=${u(Y, "Pa")}$) de $${num(L0)}\\,\\mathrm{m}$ de largo tiene sección **cuadrada** de $${lado}\\,\\mathrm{mm}$ de lado. Se jala con una fuerza de $${u(F, "N")}$. Calcula **a)** el esfuerzo $\\sigma$, **b)** la deformación unitaria $\\varepsilon$ y **c)** cuánto se alarga, en milímetros.`,
      respuestas: [
        { etiqueta: "\\sigma", valor: sigma, unidad: "Pa" },
        { etiqueta: "\\varepsilon", valor: eps, unidad: "" },
        { etiqueta: "\\Delta L", valor: dL * 1000, unidad: "mm" },
      ],
      pistas: [
        "Primero pasa el lado a metros y calcula el área $A=\\ell^2$. Cuidado: los mm se elevan al cuadrado también.",
        "$\\sigma=\\frac{F}{A}$, $\\varepsilon=\\frac{\\sigma}{Y}$ y $\\Delta L=\\varepsilon\\,L_0$.",
        `$A=(${num(lado * 1e-3)})^2=${u(A, "m^2")}$, $\\sigma=\\frac{${num(F)}}{${num(A)}}$`,
      ],
      pasos: [
        {
          titulo: "1. Datos y conversiones",
          texto: lista([`$F=${u(F, "N")}$, $L_0=${u(L0, "m")}$, $Y=${u(Y, "Pa")}$`, `Lado: $\\ell=${lado}\\,\\mathrm{mm}=${u(lado * 1e-3, "m")}$`]),
        },
        {
          titulo: "2. Área de la sección",
          pregunta: {
            enunciado: `El lado mide $${lado}\\,\\mathrm{mm}$. ¿Cuál es el área en $\\mathrm{m^2}$?`,
            opciones: [`$${num(lado * lado * 1e-3)}\\,\\mathrm{m^2}$`, `$${num(lado * 1e-3)}\\,\\mathrm{m^2}$`, `$${num(A)}\\,\\mathrm{m^2}$`, `$${num(lado * lado * 1e-2)}\\,\\mathrm{m^2}$`],
            correcta: 2,
            porQue: `$1\\,\\mathrm{mm}=10^{-3}\\,\\mathrm{m}$, así que $1\\,\\mathrm{mm^2}=(10^{-3})^2=10^{-6}\\,\\mathrm{m^2}$. El error más común es multiplicar por $10^{-3}$ una sola vez. $A=${lado}^2\\times10^{-6}=${num(A)}\\,\\mathrm{m^2}$.`,
          },
          texto: `$$A=\\ell^2=(${num(lado * 1e-3)}\\,\\mathrm{m})^2=${u(A, "m^2")}$$`,
        },
        {
          titulo: "3. Esfuerzo",
          texto: `El esfuerzo es la fuerza repartida en el área (como una presión):\n$$\\sigma=\\frac{F}{A}=\\frac{${num(F)}}{${num(A)}}=${u(sigma, "Pa")}$$`,
        },
        {
          titulo: "4. Deformación unitaria",
          texto: `El módulo de Young dice cuánto esfuerzo hace falta para deformar: $Y=\\frac{\\sigma}{\\varepsilon}$, así que\n$$\\varepsilon=\\frac{\\sigma}{Y}=\\frac{${num(sigma)}}{${num(Y)}}=${num(eps)}$$\nNo tiene unidades: es «metros de estiramiento por cada metro de barra».`,
        },
        {
          titulo: "5. Alargamiento",
          texto: `$$\\Delta L=\\varepsilon\\,L_0=(${num(eps)})(${num(L0)})=${u(dL, "m")}=${u(dL * 1000, "mm")}$$\nEs lo mismo que usar directo $\\Delta L=\\frac{F\\,L_0}{Y\\,A}$.`,
        },
        {
          titulo: "6. ¿Tiene sentido?",
          texto: `La deformación es de ${num(eps * 100)} %: los metales se estiran **muy poco** antes de deformarse permanentemente (típicamente menos de 0.2 %). ${eps > 0.002 ? "Aquí pasaría del 0.2 %: en la vida real la barra quedaría dañada." : "✔"}`,
        },
      ],
    };
  },
});

/** F·8: diámetro mínimo de un cable circular para no pasar de cierto alargamiento. */
export const diametro = definir({
  tipo: "ela-diametro",
  modulo: "elasticidad",
  nombre: "Diámetro de un cable",
  ref: "F·8",
  ejemplo: { F: 5000, L0: 3, dLmm: 1.5, mat: 0 },
  params: (r) => ({ F: rango(r, 1000, 12000, 500), L0: rango(r, 1, 6, 0.5), dLmm: r.pick([0.5, 1, 1.5, 2, 2.5, 3]), mat: r.int(0, MATERIALES.length - 1) }),
  resolver: ({ F, L0, dLmm, mat }) => {
    const { nombre, Y } = MATERIALES[mat];
    const dL = dLmm * 1e-3;
    const A = (F * L0) / (Y * dL);
    const d = Math.sqrt((4 * A) / Math.PI);
    return {
      titulo: "¿Qué tan grueso debe ser el cable?",
      enunciado: `Un cable de ${nombre} ($Y=${u(Y, "Pa")}$) de $${num(L0)}\\,\\mathrm{m}$ debe sostener una carga de $${u(F, "N")}$ sin estirarse más de $${num(dLmm)}\\,\\mathrm{mm}$. Calcula **a)** el área mínima de su sección y **b)** su diámetro mínimo en milímetros.`,
      respuestas: [
        { etiqueta: "A", valor: A, unidad: "m^2" },
        { etiqueta: "d", valor: d * 1000, unidad: "mm" },
      ],
      pistas: [
        "Ahora la incógnita es el área: despeja $A$ de la fórmula del módulo de Young.",
        "$A=\\frac{F\\,L_0}{Y\\,\\Delta L}$ y, como es circular, $A=\\frac{\\pi d^2}{4}\\Rightarrow d=\\sqrt{\\frac{4A}{\\pi}}$.",
        `$A=\\frac{(${num(F)})(${num(L0)})}{(${num(Y)})(${num(dL)})}$`,
      ],
      pasos: [
        {
          titulo: "1. Datos",
          texto: lista([`$F=${u(F, "N")}$, $L_0=${u(L0, "m")}$, $Y=${u(Y, "Pa")}$`, `$\\Delta L=${num(dLmm)}\\,\\mathrm{mm}=${u(dL, "m")}$`, "Piden: $A$ y $d$."]),
        },
        {
          titulo: "2. Despejar el área",
          texto: "Partimos de $Y=\\frac{F\\,L_0}{A\\,\\Delta L}$. El área está abajo; la pasamos multiplicando y $Y$ pasa dividiendo:\n$$A=\\frac{F\\,L_0}{Y\\,\\Delta L}$$",
        },
        { titulo: "3. Sustituir", texto: `$$A=\\frac{(${num(F)})(${num(L0)})}{(${num(Y)})(${num(dL)})}=${u(A, "m^2")}$$` },
        {
          titulo: "4. Del área al diámetro",
          pregunta: {
            enunciado: "La sección es un círculo. ¿Cómo se relaciona el área con el **diámetro**?",
            opciones: ["$A=\\pi d^2$", "$A=\\frac{\\pi d^2}{4}$", "$A=2\\pi d$", "$A=\\pi d$"],
            correcta: 1,
            porQue: "$A=\\pi r^2$ y $r=\\frac{d}{2}$, entonces $A=\\pi\\frac{d^2}{4}$. Olvidar el 4 da un diámetro el doble de pequeño… y un cable que se estira de más.",
          },
          texto: `$$d=\\sqrt{\\frac{4A}{\\pi}}=\\sqrt{\\frac{4(${num(A)})}{\\pi}}=${u(d, "m")}=${u(d * 1000, "mm")}$$`,
        },
        {
          titulo: "5. ¿Tiene sentido?",
          texto: "Es el diámetro **mínimo**: un cable más grueso tiene más área, menos esfuerzo y se estira menos. Si te pidieran escoger un cable comercial, tomarías el siguiente tamaño **hacia arriba**. ✔",
        },
      ],
    };
  },
});
