import { num, u } from "@/lib/fisica";
import { definir, lista, rango } from "./comun";

/** F·7: barra con bisagra en A, cable 3-4-5 sujeto en x_T y carga W en el extremo. */
export const barraCable = definir({
  tipo: "eq-barra-cable",
  modulo: "equilibrio",
  nombre: "Barra con bisagra y cable",
  ref: "F·7",
  ejemplo: { L: 4, xT: 3, W: 500, Wb: 200 },
  params: (r) => {
    const L = r.pick([4, 6, 8]);
    return { L, xT: r.pick([L, (3 * L) / 4]), W: rango(r, 200, 800, 50), Wb: rango(r, 100, 400, 50) };
  },
  resolver: ({ L, xT, W, Wb }) => {
    const s = 0.6;
    const c = 0.8;
    const T = (L * W + (L / 2) * Wb) / (xT * s);
    const Ax = T * c;
    const Ay = W + Wb - T * s;
    const enExtremo = xT === L;
    return {
      titulo: "Barra horizontal sostenida por un cable",
      enunciado: `Una barra horizontal uniforme de $${num(L)}\\,\\mathrm{m}$ y peso $W_b=${u(Wb, "N")}$ está unida a una pared por una **bisagra** en $A$. Del extremo derecho cuelga una carga $W=${u(W, "N")}$. Un cable sujeto a la barra ${enExtremo ? "en su extremo" : `a $${num(xT)}\\,\\mathrm{m}$ de la bisagra`} sube hasta la pared formando un triángulo **3-4-5** (sube 3 por cada 4 horizontales). Calcula la tensión $T$ del cable y las componentes $A_x$, $A_y$ de la fuerza de la bisagra.`,
      respuestas: [
        { etiqueta: "T", valor: T, unidad: "N" },
        { etiqueta: "A_x", valor: Ax, unidad: "N" },
        { etiqueta: "A_y", valor: Ay, unidad: "N" },
      ],
      pistas: [
        "Dibuja el DCL: peso de la barra en el centro, carga en el extremo, tensión inclinada y la bisagra con dos componentes desconocidas.",
        "Toma torques respecto a la bisagra $A$: $x_T\\,T\\sin\\theta-L\\,W-\\frac{L}{2}W_b=0$, con $\\sin\\theta=\\frac35$ y $\\cos\\theta=\\frac45$. Luego $\\sum F_x=0$ y $\\sum F_y=0$.",
        `$T=\\frac{(${num(L)})(${num(W)})+(${num(L / 2)})(${num(Wb)})}{(${num(xT)})(0.6)}$, $A_x=0.8\\,T$, $A_y=${num(W)}+${num(Wb)}-0.6\\,T$`,
      ],
      pasos: [
        {
          titulo: "1. Diagrama de cuerpo libre",
          texto: lista([
            `Peso de la barra $W_b=${u(Wb, "N")}$ ↓ en el **centro**: $x=${num(L / 2)}\\,\\mathrm{m}$ (la barra es uniforme).`,
            `Carga $W=${u(W, "N")}$ ↓ en el extremo: $x=${num(L)}\\,\\mathrm{m}$.`,
            `Tensión $T$ en $x_T=${num(xT)}\\,\\mathrm{m}$, inclinada hacia la pared y hacia arriba.`,
            "Bisagra en $A$ ($x=0$): no sabemos hacia dónde empuja, así que ponemos **dos** incógnitas $A_x$ y $A_y$ (si sale negativa, era al revés).",
          ]),
        },
        {
          titulo: "2. Descomponer la tensión",
          texto: "En el triángulo 3-4-5 la hipotenusa es 5:\n$$\\cos\\theta=\\tfrac45=0.8\\qquad\\sin\\theta=\\tfrac35=0.6$$\n$$T_x=-0.8\\,T\\ (\\text{hacia la pared})\\qquad T_y=+0.6\\,T\\ (\\text{hacia arriba})$$",
        },
        {
          titulo: "3. ¿Dónde tomar los torques?",
          pregunta: {
            enunciado: "¿Qué punto conviene para la suma de torques $\\sum\\tau=0$?",
            opciones: ["El centro de la barra", "La bisagra $A$", "El punto donde cuelga la carga", "Da igual, ninguno simplifica"],
            correcta: 1,
            porQue:
              "En $A$ actúan **dos incógnitas** ($A_x$ y $A_y$). Su brazo de palanca respecto a $A$ es cero, así que **desaparecen** de la ecuación y queda una sola incógnita: $T$. Elegir bien el punto es lo que hace el problema fácil.",
          },
          texto: "Tomamos torques respecto a $A$ (antihorario +). Solo la componente vertical $T_y$ hace girar la barra; $T_x$ apunta a lo largo de la barra y su brazo es cero.\n$$\\sum\\tau_A:\\quad x_T\\,(0.6\\,T)-L\\,W-\\tfrac{L}{2}\\,W_b=0$$",
        },
        {
          titulo: "4. Despejar y calcular T",
          texto: `$$T=\\frac{L\\,W+\\tfrac{L}{2}W_b}{0.6\\,x_T}=\\frac{(${num(L)})(${num(W)})+(${num(L / 2)})(${num(Wb)})}{0.6\\,(${num(xT)})}=\\frac{${num(L * W + (L / 2) * Wb, 5)}}{${num(0.6 * xT)}}=${u(T, "N", 4)}$$`,
        },
        {
          titulo: "5. Suma de fuerzas en x",
          texto: `$$\\sum F_x=0:\\quad A_x-0.8\\,T=0\\ \\Rightarrow\\ A_x=0.8\\,(${num(T, 4)})=${u(Ax, "N", 4)}$$\nPositiva: la bisagra **empuja la barra alejándola de la pared** (el cable la jala hacia la pared).`,
        },
        {
          titulo: "6. Suma de fuerzas en y",
          texto: `$$\\sum F_y=0:\\quad A_y+0.6\\,T-W-W_b=0$$\n$$A_y=${num(W)}+${num(Wb)}-0.6\\,(${num(T, 4)})=${u(Ay, "N", 4)}$$`,
          pregunta:
            Ay < 0
              ? {
                  enunciado: "Si $A_y$ sale **negativa**, ¿qué significa?",
                  opciones: ["Que hay un error de cálculo", "Que la bisagra jala la barra hacia **abajo**", "Que la barra no está en equilibrio", "Que se toma el valor absoluto y ya"],
                  correcta: 1,
                  porQue: "El signo solo dice que el **sentido supuesto** (hacia arriba) era al revés. El cable sostiene tanto que la bisagra tiene que jalar hacia abajo para equilibrar. El valor es correcto; se reporta con su signo o diciendo «hacia abajo».",
                }
              : undefined,
        },
        {
          titulo: "7. ¿Qué significan los resultados?",
          texto: `${Ay < 0 ? "La bisagra jala hacia **abajo**" : "La bisagra empuja hacia **arriba**"} con $${num(Math.abs(Ay), 4)}\\,\\mathrm{N}$ y hacia afuera con $${num(Ax, 4)}\\,\\mathrm{N}$. Comprobación rápida: la parte vertical del cable $0.6\\,T=${num(0.6 * T, 4)}\\,\\mathrm{N}$ más $A_y$ da $${num(W + Wb)}\\,\\mathrm{N}=W+W_b$. ✔`,
        },
      ],
    };
  },
});

/** Viga simplemente apoyada en sus extremos con una carga puntual. */
export const vigaApoyos = definir({
  tipo: "eq-viga",
  modulo: "equilibrio",
  nombre: "Viga sobre dos apoyos",
  ejemplo: { L: 6, d: 2, W: 700, Wb: 300 },
  params: (r) => {
    const L = r.int(4, 10);
    return { L, d: r.int(1, L - 1), W: rango(r, 400, 900, 50), Wb: rango(r, 200, 600, 100) };
  },
  resolver: ({ L, d, W, Wb }) => {
    const RB = (W * d + Wb * (L / 2)) / L;
    const RA = W + Wb - RB;
    return {
      titulo: "Persona sobre una tabla apoyada en dos soportes",
      enunciado: `Una tabla uniforme de $${num(L)}\\,\\mathrm{m}$ y peso $${u(Wb, "N")}$ descansa sobre dos soportes, $A$ en el extremo izquierdo y $B$ en el derecho. Una persona de peso $${u(W, "N")}$ está parada a $${num(d)}\\,\\mathrm{m}$ de $A$. ¿Qué fuerza hace cada soporte?`,
      respuestas: [
        { etiqueta: "R_A", valor: RA, unidad: "N" },
        { etiqueta: "R_B", valor: RB, unidad: "N" },
      ],
      pistas: [
        "Hay dos incógnitas ($R_A$ y $R_B$). Si tomas torques en uno de los soportes, esa reacción desaparece.",
        "$\\sum\\tau_A:\\ R_B\\,L-W\\,d-W_b\\frac{L}{2}=0$ y luego $\\sum F_y:\\ R_A+R_B=W+W_b$.",
        `$R_B=\\frac{(${num(W)})(${num(d)})+(${num(Wb)})(${num(L / 2)})}{${num(L)}}$`,
      ],
      pasos: [
        {
          titulo: "1. Diagrama de cuerpo libre",
          texto: lista([
            `$R_A$ ↑ en $x=0$ y $R_B$ ↑ en $x=${num(L)}\\,\\mathrm{m}$ (incógnitas).`,
            `Peso de la persona $${u(W, "N")}$ ↓ en $x=${num(d)}\\,\\mathrm{m}$.`,
            `Peso de la tabla $${u(Wb, "N")}$ ↓ en su centro, $x=${num(L / 2)}\\,\\mathrm{m}$.`,
          ]),
        },
        {
          titulo: "2. Torques respecto a A",
          pregunta: {
            enunciado: "Si tomamos torques respecto al soporte $A$, ¿qué fuerza **no** aparece en la ecuación?",
            opciones: ["$R_B$", "$R_A$", "El peso de la tabla", "El peso de la persona"],
            correcta: 1,
            porQue: "$R_A$ actúa justo en $A$: su brazo de palanca es 0, así que su torque es 0. Por eso conviene elegir $A$: queda solo $R_B$ como incógnita.",
          },
          texto: `Antihorario +. $R_B$ hace girar la tabla en sentido antihorario alrededor de $A$; los pesos, en sentido horario:\n$$R_B\\,(${num(L)})-(${num(W)})(${num(d)})-(${num(Wb)})(${num(L / 2)})=0$$`,
        },
        { titulo: "3. Despejar R_B", texto: `$$R_B=\\frac{${num(W * d + Wb * (L / 2), 5)}}{${num(L)}}=${u(RB, "N", 4)}$$` },
        { titulo: "4. Suma de fuerzas verticales", texto: `$$R_A+R_B=${num(W)}+${num(Wb)}\\ \\Rightarrow\\ R_A=${num(W + Wb)}-${num(RB, 4)}=${u(RA, "N", 4)}$$` },
        {
          titulo: "5. ¿Tiene sentido?",
          texto:
            d < L / 2
              ? "La persona está más cerca de $A$, así que $A$ carga más: $R_A>R_B$. ✔"
              : d > L / 2
                ? "La persona está más cerca de $B$, así que $B$ carga más: $R_B>R_A$. ✔"
                : "La persona está en el centro, así que ambos soportes cargan lo mismo. ✔",
        },
      ],
    };
  },
});
