import { num, u } from "@/lib/fisica";
import { definir, lista, rango } from "./comun";

/** F·3: elipse a partir del perihelio y afelio. */
export const elipse = definir({
  tipo: "kep-elipse",
  modulo: "kepler",
  nombre: "Elipse: semieje y excentricidad",
  ref: "F·3",
  ejemplo: { rp: 147.1, ra: 152.1, cuerpo: "La Tierra" },
  params: (r) => {
    const rp = rango(r, 40, 220, 2);
    return { rp, ra: rp + rango(r, 4, 120, 2), cuerpo: "Un asteroide" };
  },
  resolver: ({ rp, ra, cuerpo }) => {
    const a = (rp + ra) / 2;
    const e = (ra - rp) / (ra + rp);
    const c = a * e;
    const b = a * Math.sqrt(1 - e * e);
    return {
      titulo: "La órbita como elipse",
      enunciado: `${cuerpo} gira alrededor del Sol. Su distancia mínima (perihelio) es $r_p=${num(rp, 4)}$ millones de km y la máxima (afelio) $r_a=${num(ra, 4)}$ millones de km. Calcula **a)** el semieje mayor $a$, **b)** la excentricidad $e$ y **c)** la distancia del centro al foco $c$.`,
      respuestas: [
        { etiqueta: "a", valor: a, unidad: "\\times10^6\\,km" },
        { etiqueta: "e", valor: e, unidad: "", tol: 0.03 },
        { etiqueta: "c", valor: c, unidad: "\\times10^6\\,km", tol: 0.03 },
      ],
      pistas: [
        "El Sol está en un **foco**. El perihelio y el afelio están en los extremos del eje mayor: juntos forman todo el eje mayor, $2a$.",
        "$a=\\frac{r_p+r_a}{2}$, $e=\\frac{r_a-r_p}{r_a+r_p}$, $c=ae$.",
        `$a=\\frac{${num(rp, 4)}+${num(ra, 4)}}{2}$, $e=\\frac{${num(ra - rp, 4)}}{${num(ra + rp, 4)}}$`,
      ],
      pasos: [
        { titulo: "1. Datos", texto: lista([`$r_p=${num(rp, 4)}\\times10^6\\,\\mathrm{km}$ (lo más cerca)`, `$r_a=${num(ra, 4)}\\times10^6\\,\\mathrm{km}$ (lo más lejos)`, "Trabajamos en millones de km; no hace falta convertir."]) },
        {
          titulo: "2. ¿Dónde está el Sol?",
          pregunta: {
            enunciado: "Según la 1.ª ley de Kepler, ¿dónde está el Sol en la órbita elíptica?",
            opciones: ["En el centro de la elipse", "En uno de los focos", "En el perihelio", "Se mueve por la elipse"],
            correcta: 1,
            porQue: "Las órbitas son elipses con el Sol en un **foco**. Por eso hay un punto más cercano (perihelio) y uno más lejano (afelio); si estuviera en el centro, ambas distancias serían iguales.",
          },
          texto: "Perihelio y afelio quedan en lados opuestos del Sol, sobre el eje mayor. Sumados forman el eje mayor completo:\n$$r_p+r_a=2a$$",
        },
        { titulo: "3. Semieje mayor", texto: `$$a=\\frac{r_p+r_a}{2}=\\frac{${num(rp, 4)}+${num(ra, 4)}}{2}=${num(a, 4)}\\times10^6\\,\\mathrm{km}$$` },
        {
          titulo: "4. Excentricidad",
          texto: `$e$ mide qué tan «aplastada» está la elipse (0 = círculo):\n$$e=\\frac{r_a-r_p}{r_a+r_p}=\\frac{${num(ra - rp, 4)}}{${num(ra + rp, 4)}}=${num(e)}$$\nTambién se cumple $r_p=a(1-e)$ y $r_a=a(1+e)$.`,
        },
        {
          titulo: "5. Distancia focal y semieje menor",
          texto: `$$c=a\\,e=(${num(a, 4)})(${num(e)})=${num(c)}\\times10^6\\,\\mathrm{km}$$\n$$b=a\\sqrt{1-e^2}=${num(b, 4)}\\times10^6\\,\\mathrm{km}$$\nComprobación: $c=a-r_p=${num(a - rp, 4)}$. ✔`,
        },
        {
          titulo: "6. ¿Tiene sentido?",
          texto: e < 0.05 ? `Con $e=${num(e)}$ la órbita es casi un círculo ($b\\approx a$), como la de la Tierra. ✔` : `Con $e=${num(e)}$ la órbita ya es visiblemente alargada: el planeta se acerca y se aleja bastante del Sol. ✔`,
        },
      ],
    };
  },
});

/** F·2: segunda ley, áreas proporcionales al tiempo. */
export const areas = definir({
  tipo: "kep-areas",
  modulo: "kepler",
  nombre: "Ley de las áreas",
  ref: "F·2",
  ejemplo: { A1: 120000, t1: 8, t2: 20 },
  params: (r) => ({ A1: rango(r, 20000, 300000, 10000), t1: r.int(2, 12), t2: r.int(3, 40) }),
  resolver: ({ A1, t1, t2 }) => {
    const A2 = (A1 * t2) / t1;
    return {
      titulo: "Áreas iguales en tiempos iguales",
      enunciado: `El radio vector de un planeta barre un área de $A_1=${num(A1)}\\,\\mathrm{km^2}$ en $t_1=${t1}$ días. ¿Qué área barre en $t_2=${t2}$ días?`,
      respuestas: [{ etiqueta: "A_2", valor: A2, unidad: "km^2" }],
      pistas: [
        "La 2.ª ley dice que la rapidez con que se barre área es **constante**.",
        "$\\frac{A_1}{t_1}=\\frac{A_2}{t_2}$",
        `$A_2=\\frac{(${num(A1)})(${t2})}{${t1}}$`,
      ],
      pasos: [
        { titulo: "1. Datos", texto: lista([`$A_1=${num(A1)}\\,\\mathrm{km^2}$ en $t_1=${t1}$ días`, `$t_2=${t2}$ días, $A_2=\\,?$`]) },
        {
          titulo: "2. Segunda ley de Kepler",
          pregunta: {
            enunciado: "La segunda ley de Kepler dice que el radio vector Sol-planeta…",
            opciones: ["Recorre distancias iguales en tiempos iguales", "Barre áreas iguales en tiempos iguales", "Tiene longitud constante", "Gira a velocidad angular constante"],
            correcta: 1,
            porQue: "Lo constante es la **velocidad areolar** $\\frac{\\Delta A}{\\Delta t}$. Cerca del Sol el radio es corto, así que el planeta debe ir más rápido para barrer la misma área; lejos va más lento.",
          },
          texto: "$$\\frac{\\Delta A}{\\Delta t}=\\text{constante}\\ \\Rightarrow\\ \\frac{A_1}{t_1}=\\frac{A_2}{t_2}$$",
        },
        { titulo: "3. Despeje", texto: "$$A_2=\\frac{A_1\\,t_2}{t_1}$$" },
        { titulo: "4. Sustitución", texto: `$$A_2=\\frac{(${num(A1)})(${t2})}{${t1}}=${num(A1 / t1)}\\,\\tfrac{\\mathrm{km^2}}{\\text{día}}\\times${t2}\\,\\text{días}=${u(A2, "km^2", 4)}$$` },
        { titulo: "5. ¿Tiene sentido?", texto: `El tiempo se multiplicó por $\\frac{${t2}}{${t1}}=${num(t2 / t1)}$ y el área también. Las unidades de tiempo (días) se cancelan, por eso no hay que convertirlas. ✔` },
      ],
    };
  },
});

/** Conservación del momento angular en la órbita: r_p v_p = r_a v_a. */
export const velocidades = definir({
  tipo: "kep-velocidades",
  modulo: "kepler",
  nombre: "Rapidez en perihelio y afelio",
  ejemplo: { rp: 0.59, ra: 35, vp: 54.5, cuerpo: "El cometa Halley" },
  params: (r) => {
    const rp = rango(r, 0.5, 2, 0.1);
    return { rp, ra: rp + rango(r, 1, 10, 0.5), vp: rango(r, 20, 60, 1), cuerpo: "Un cometa" };
  },
  resolver: ({ rp, ra, vp, cuerpo }) => {
    const va = (rp * vp) / ra;
    return {
      titulo: "¿Qué tan rápido va en el afelio?",
      enunciado: `${cuerpo} pasa por el perihelio a $r_p=${num(rp)}\\,\\mathrm{UA}$ del Sol con rapidez $v_p=${u(vp, "km/s")}$. Su afelio está a $r_a=${num(ra)}\\,\\mathrm{UA}$. ¿Con qué rapidez pasa por el afelio?`,
      respuestas: [{ etiqueta: "v_a", valor: va, unidad: "km/s" }],
      pistas: ["En perihelio y afelio la velocidad es perpendicular al radio. ¿Qué se conserva?", "Momento angular: $m\\,r_p\\,v_p=m\\,r_a\\,v_a$.", `$v_a=\\frac{(${num(rp)})(${num(vp)})}{${num(ra)}}$`],
      pasos: [
        { titulo: "1. Datos", texto: lista([`$r_p=${num(rp)}\\,\\mathrm{UA}$, $v_p=${u(vp, "km/s")}$`, `$r_a=${num(ra)}\\,\\mathrm{UA}$, $v_a=\\,?$`]) },
        {
          titulo: "2. ¿Qué se conserva?",
          texto: "La gravedad del Sol apunta siempre al Sol, así que no hace torque respecto a él: el **momento angular** $L=m\\,r\\,v_\\perp$ se conserva. En perihelio y afelio $v$ es perpendicular a $r$:\n$$r_p\\,v_p=r_a\\,v_a$$\n(Es la misma 2.ª ley de Kepler: $\\frac{dA}{dt}=\\frac{L}{2m}$.)",
        },
        { titulo: "3. Despeje y sustitución", texto: `$$v_a=\\frac{r_p\\,v_p}{r_a}=\\frac{(${num(rp)})(${num(vp)})}{${num(ra)}}=${u(va, "km/s")}$$\nLas UA se cancelan, no hace falta convertir.` },
        { titulo: "4. ¿Tiene sentido?", texto: `Está ${num(ra / rp)} veces más lejos, así que va ${num(ra / rp)} veces más lento. Lejos del Sol, lento; cerca, rápido. ✔` },
      ],
    };
  },
});

/** Tercera ley: T² = a³ en años y UA. */
export const tercera = definir({
  tipo: "kep-tercera",
  modulo: "kepler",
  nombre: "Tercera ley (periodos)",
  ejemplo: { a: 4 },
  params: (r) => ({ a: r.pick([0.39, 0.72, 1.52, 2.5, 4, 5.2, 9, 9.54, 16, 19.2]) }),
  resolver: ({ a }) => {
    const T = Math.pow(a, 1.5);
    return {
      titulo: "¿Cuánto dura su año?",
      enunciado: `Un planeta gira alrededor del Sol con un semieje mayor de $a=${num(a)}\\,\\mathrm{UA}$. ¿Cuál es su periodo orbital en años terrestres?`,
      respuestas: [{ etiqueta: "T", valor: T, unidad: "años" }],
      pistas: ["Para planetas del Sol, si $a$ va en UA y $T$ en años, la 3.ª ley queda muy simple.", "$T^2=a^3$", `$T=\\sqrt{${num(a)}^3}$`],
      pasos: [
        { titulo: "1. Datos", texto: `$a=${num(a)}\\,\\mathrm{UA}$. Piden $T$ en años.` },
        {
          titulo: "2. Tercera ley",
          texto: "$$T^2=\\frac{4\\pi^2}{GM_\\odot}a^3$$\nPara la Tierra $a=1\\,\\mathrm{UA}$ y $T=1$ año, así que en esas unidades la constante vale 1:\n$$T^2=a^3\\quad(T\\text{ en años},\\ a\\text{ en UA})$$",
          pregunta: {
            enunciado: "Si el semieje mayor $a$ se multiplica por 4, el periodo…",
            opciones: ["Se multiplica por 4", "Se multiplica por 8", "Se multiplica por 16", "Se multiplica por 64"],
            correcta: 1,
            porQue: "$T\\propto a^{3/2}$: $4^{3/2}=(\\sqrt4)^3=2^3=8$. Los planetas lejanos tardan muchísimo más porque recorren más camino **y** van más lento.",
          },
        },
        { titulo: "3. Despeje y cálculo", texto: `$$T=\\sqrt{a^3}=\\sqrt{${num(a)}^3}=\\sqrt{${num(a ** 3, 4)}}=${u(T, "años")}$$` },
        { titulo: "4. ¿Tiene sentido?", texto: a > 1 ? "Está más lejos que la Tierra, así que su año dura más de 1 año. ✔" : "Está más cerca que la Tierra, así que su año dura menos de 1 año. ✔" },
      ],
    };
  },
});
