import { num, u } from "@/lib/fisica";
import { definir, lista, rango } from "./comun";

/** Patinadora / banquito giratorio: se conserva L = Iω. */
export const patinadora = definir({
  tipo: "ang-conservacion",
  modulo: "engranajes",
  nombre: "Conservación de L (patinadora)",
  ejemplo: { I1: 4.8, w1: 1.5, I2: 1.6 },
  params: (r) => {
    const I1 = rango(r, 3, 6, 0.4);
    const f = r.pick([2, 2.5, 3, 4]);
    return { I1, w1: r.pick([0.5, 1, 1.5, 2]), I2: Number((I1 / f).toFixed(2)) };
  },
  resolver: ({ I1, w1, I2 }) => {
    const w2 = (I1 * w1) / I2;
    const rK = I1 / I2;
    return {
      titulo: "Patinadora que recoge los brazos",
      enunciado: `Una patinadora gira con los brazos extendidos: su momento de inercia es $I_1=${u(I1, "kg\\,m^2")}$ y da $\\omega_1=${u(w1, "rev/s")}$. Recoge los brazos y su momento de inercia baja a $I_2=${u(I2, "kg\\,m^2")}$. **a)** ¿Con qué rapidez angular $\\omega_2$ gira ahora? **b)** ¿Cuántas veces cambia su energía cinética, $K_2/K_1$?`,
      respuestas: [
        { etiqueta: "\\omega_2", valor: w2, unidad: "rev/s" },
        { etiqueta: "K_2/K_1", valor: rK, unidad: "" },
      ],
      pistas: [
        "Sobre el hielo no hay torque externo que la frene o la acelere. ¿Qué cantidad no puede cambiar entonces?",
        "Se conserva el momento angular: $I_1\\omega_1=I_2\\omega_2$. Para la energía usa $K=\\tfrac12 I\\omega^2$.",
        `$\\omega_2=\\frac{I_1\\omega_1}{I_2}=\\frac{${num(I1)}\\cdot${num(w1)}}{${num(I2)}}$ y $\\frac{K_2}{K_1}=\\frac{I_1}{I_2}$.`,
      ],
      pasos: [
        {
          titulo: "1. Datos",
          texto: lista([
            `Antes: $I_1=${u(I1, "kg\\,m^2")}$, $\\omega_1=${u(w1, "rev/s")}$`,
            `Después: $I_2=${u(I2, "kg\\,m^2")}$, $\\omega_2=\\,?$`,
            "No hace falta convertir rev/s a rad/s: la ecuación es una **proporción**, así que $\\omega_2$ sale en las mismas unidades que $\\omega_1$.",
          ]),
        },
        {
          titulo: "2. ¿Qué se conserva?",
          pregunta: {
            enunciado: "Cuando la patinadora recoge los brazos, ¿qué cantidad se mantiene igual?",
            opciones: ["La energía cinética $K$", "El momento angular $L=I\\omega$", "La velocidad angular $\\omega$", "El momento de inercia $I$"],
            correcta: 1,
            porQue:
              "No hay **torque externo** (el hielo casi no tiene fricción y el peso pasa por el eje de giro), y si $\\tau_{ext}=0$ entonces $L$ no cambia. La energía **sí** cambia: sus músculos hacen trabajo al jalar los brazos hacia adentro.",
          },
          texto: "Sin torque externo, el momento angular se conserva:\n$$L_i=L_f\\quad\\Rightarrow\\quad I_1\\omega_1=I_2\\omega_2$$\nIdea: si la masa se acerca al eje ($I$ baja), tiene que girar más rápido ($\\omega$ sube) para que el producto siga igual.",
        },
        { titulo: "3. Despeje", texto: "Dividimos ambos lados entre $I_2$:\n$$\\omega_2=\\frac{I_1\\,\\omega_1}{I_2}$$" },
        {
          titulo: "4. Sustitución",
          texto: `$$\\omega_2=\\frac{(${num(I1)})(${num(w1)})}{${num(I2)}}=${u(w2, "rev/s")}$$`,
        },
        {
          titulo: "5. Energía cinética",
          texto: `$K=\\tfrac12 I\\omega^2$. Como $\\omega_2=\\frac{I_1}{I_2}\\omega_1$:\n$$\\frac{K_2}{K_1}=\\frac{\\tfrac12 I_2\\omega_2^2}{\\tfrac12 I_1\\omega_1^2}=\\frac{I_2}{I_1}\\left(\\frac{I_1}{I_2}\\right)^2=\\frac{I_1}{I_2}=${num(rK)}$$\nLa energía **aumenta** ${num(rK)} veces: ese extra lo aportan sus brazos al recogerlos.`,
        },
        {
          titulo: "6. ¿Tiene sentido?",
          texto: `$I$ bajó ${num(rK)} veces y $\\omega$ subió ${num(rK)} veces: el producto $I\\omega$ quedó igual. ✔ Además gira **más rápido**, que es justo lo que se ve en el patinaje.`,
        },
      ],
    };
  },
});

/** Dos engranajes: misma velocidad lineal en el contacto. */
export const transmision = definir({
  tipo: "eng-transmision",
  modulo: "engranajes",
  nombre: "Transmisión por engranajes",
  ejemplo: { N1: 20, N2: 60, n1: 1200, t1: 15 },
  params: (r) => {
    const N1 = r.pick([12, 15, 16, 18, 20, 24]);
    return { N1, N2: N1 * r.pick([2, 3, 4]), n1: r.pick([600, 900, 1200, 1500, 1800]), t1: rango(r, 8, 40, 2) };
  },
  resolver: ({ N1, N2, n1, t1 }) => {
    const n2 = (N1 * n1) / N2;
    const t2 = (t1 * N2) / N1;
    const w1 = (n1 * 2 * Math.PI) / 60;
    const P = t1 * w1;
    return {
      titulo: "Motor con un par de engranajes",
      enunciado: `Un motor mueve un engranaje de $N_1=${N1}$ dientes que gira a $${n1}\\,\\mathrm{rpm}$ con un torque de $\\tau_1=${u(t1, "N\\,m")}$. Engrana con otro de $N_2=${N2}$ dientes. Suponiendo que no hay pérdidas, calcula **a)** la rapidez del segundo engranaje en rpm, **b)** su torque $\\tau_2$ y **c)** la potencia transmitida.`,
      respuestas: [
        { etiqueta: "n_2", valor: n2, unidad: "rpm" },
        { etiqueta: "\\tau_2", valor: t2, unidad: "N\\,m" },
        { etiqueta: "P", valor: P, unidad: "W" },
      ],
      pistas: [
        "En el punto donde se tocan los dientes, los dos bordes avanzan juntos. ¿Qué es igual en ambos?",
        "$v=\\omega_1r_1=\\omega_2r_2$ y como el radio es proporcional a los dientes: $N_1\\omega_1=N_2\\omega_2$. Torque: $\\frac{\\tau_2}{\\tau_1}=\\frac{N_2}{N_1}$. Potencia: $P=\\tau\\omega$ con $\\omega$ en rad/s.",
        `$n_2=\\frac{${N1}\\cdot${n1}}{${N2}}$, $\\tau_2=${num(t1)}\\cdot\\frac{${N2}}{${N1}}$, $P=${num(t1)}\\cdot\\frac{${n1}\\cdot2\\pi}{60}$`,
      ],
      pasos: [
        {
          titulo: "1. Datos",
          texto: lista([
            `Engranaje motor: $N_1=${N1}$, $n_1=${n1}\\,\\mathrm{rpm}$, $\\tau_1=${u(t1, "N\\,m")}$`,
            `Engranaje conducido: $N_2=${N2}$`,
            "Piden: $n_2$, $\\tau_2$ y $P$.",
          ]),
        },
        {
          titulo: "2. La clave del contacto",
          pregunta: {
            enunciado: "En el punto donde encajan los dientes, ¿qué es igual para los dos engranajes?",
            opciones: ["La velocidad angular $\\omega$", "La velocidad lineal $v$ del borde", "El torque $\\tau$", "Nada, cada uno va a lo suyo"],
            correcta: 1,
            porQue:
              "Los dientes están trabados: si el borde de uno avanzara más rápido que el del otro, se patinarían o se romperían. Por eso la **velocidad lineal** del borde es la misma. La angular **no**: el grande necesita girar menos para recorrer la misma distancia.",
          },
          texto: `$$v=\\omega_1r_1=\\omega_2r_2$$\nComo todos los dientes son del mismo tamaño, el radio es proporcional al número de dientes ($r\\propto N$), así que:\n$$N_1\\,\\omega_1=N_2\\,\\omega_2$$`,
        },
        {
          titulo: "3. Rapidez del engranaje 2",
          texto: `Despejamos y sustituimos (las rpm se pueden usar directo porque es una proporción):\n$$n_2=\\frac{N_1}{N_2}\\,n_1=\\frac{${N1}}{${N2}}\\,(${n1})=${u(n2, "rpm")}$$`,
        },
        {
          titulo: "4. Torque del engranaje 2",
          texto: `La fuerza entre dientes es la misma para los dos: $F=\\frac{\\tau_1}{r_1}=\\frac{\\tau_2}{r_2}$. Entonces:\n$$\\tau_2=\\tau_1\\frac{r_2}{r_1}=\\tau_1\\frac{N_2}{N_1}=(${num(t1)})\\frac{${N2}}{${N1}}=${u(t2, "N\\,m")}$$`,
        },
        {
          titulo: "5. Potencia",
          pregunta: {
            enunciado: "Para usar $P=\\tau\\omega$, ¿en qué unidades debe ir $\\omega$?",
            opciones: ["rpm", "rad/s", "rev/s", "grados/s"],
            correcta: 1,
            porQue: "$P=\\tau\\omega$ da watts solo si $\\omega$ está en **rad/s**. Se convierte: $1\\,\\mathrm{rpm}=\\frac{2\\pi}{60}\\,\\mathrm{rad/s}$.",
          },
          texto: `$$\\omega_1=${n1}\\cdot\\frac{2\\pi}{60}=${u(w1, "rad/s")}$$\n$$P=\\tau_1\\omega_1=(${num(t1)})(${num(w1)})=${u(P, "W")}$$`,
        },
        {
          titulo: "6. ¿Tiene sentido?",
          texto: `El engranaje grande gira ${num(N2 / N1)} veces **más lento** pero con ${num(N2 / N1)} veces **más torque** (como la primera velocidad de una bici). Comprobación: $P_2=\\tau_2\\omega_2$ da lo mismo que $P_1$, porque sin pérdidas la potencia no se crea ni se pierde. ✔`,
        },
      ],
    };
  },
});
