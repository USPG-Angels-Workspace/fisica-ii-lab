import { G, M_L, M_T, R_T, num, u } from "@/lib/fisica";
import { definir, lista, rango } from "./comun";

/** F·1: planeta con k veces la masa de la Tierra y la misma g en la superficie. */
export const planeta = definir({
  tipo: "grav-planeta",
  modulo: "gravitacion",
  nombre: "Planeta con la misma g",
  ref: "F·1",
  ejemplo: { k: 3 },
  params: (r) => ({ k: r.pick([2, 3, 4, 5, 6, 9]) }),
  resolver: ({ k }) => {
    const rr = Math.sqrt(k);
    const rho = 1 / Math.sqrt(k);
    return {
      titulo: "Un planeta más masivo con la misma gravedad",
      enunciado: `Un planeta tiene una masa $M_P=${k}M_T$ (${k} veces la de la Tierra) y, sin embargo, en su superficie la gravedad es la misma que en la Tierra: $g_P=g_T$. **a)** ¿Cuántas veces el radio terrestre mide su radio, $r_P/r_T$? **b)** ¿Cuánto vale la razón de densidades $\\rho_P/\\rho_T$?`,
      respuestas: [
        { etiqueta: "r_P/r_T", valor: rr, unidad: "" },
        { etiqueta: "\\rho_P/\\rho_T", valor: rho, unidad: "" },
      ],
      pistas: [
        "La gravedad en la superficie es $g=\\frac{GM}{r^2}$. Escríbela para los dos planetas e iguálalas.",
        `$\\frac{G(${k}M_T)}{r_P^2}=\\frac{GM_T}{r_T^2}$. Para la densidad: $\\rho=\\frac{M}{\\frac43\\pi r^3}$, divide una entre otra.`,
        `$r_P=\\sqrt{${k}}\\,r_T$ y $\\frac{\\rho_P}{\\rho_T}=${k}\\left(\\frac{r_T}{r_P}\\right)^3=\\frac{${k}}{(\\sqrt{${k}})^3}$`,
      ],
      pasos: [
        { titulo: "1. Datos", texto: lista([`$M_P=${k}M_T$`, "$g_P=g_T$", "Piden: $r_P$ en función de $r_T$ y la razón de densidades. No hacen falta números de la Tierra: todo sale como **razón**."]) },
        {
          titulo: "2. Igualar las gravedades",
          texto: `La gravedad en la superficie de un planeta es $g=\\frac{GM}{r^2}$. Como son iguales:\n$$\\frac{G\\,M_P}{r_P^2}=\\frac{G\\,M_T}{r_T^2}\\ \\Rightarrow\\ \\frac{${k}M_T}{r_P^2}=\\frac{M_T}{r_T^2}$$\n$G$ y $M_T$ se cancelan (están en los dos lados).`,
        },
        {
          titulo: "3. Despejar el radio",
          pregunta: {
            enunciado: `Si el planeta tiene ${k} veces la masa pero la misma $g$, su radio debe ser…`,
            opciones: [`${k} veces el de la Tierra`, `$\\sqrt{${k}}$ veces el de la Tierra`, `${k * k} veces el de la Tierra`, "Igual al de la Tierra"],
            correcta: 1,
            porQue: `$g$ depende de $\\frac{M}{r^2}$. Si $M$ se multiplica por ${k}, para que el cociente no cambie $r^2$ también debe multiplicarse por ${k}, o sea $r$ por $\\sqrt{${k}}$.`,
          },
          texto: `$$${k}\\,r_T^2=r_P^2\\ \\Rightarrow\\ r_P=\\sqrt{${k}}\\,r_T\\approx${num(rr)}\\,r_T$$`,
        },
        {
          titulo: "4. Razón de densidades",
          texto: `Densidad = masa / volumen, con $V=\\frac43\\pi r^3$:\n$$\\frac{\\rho_P}{\\rho_T}=\\frac{M_P/\\frac43\\pi r_P^3}{M_T/\\frac43\\pi r_T^3}=\\frac{M_P}{M_T}\\left(\\frac{r_T}{r_P}\\right)^3$$\n$$\\frac{\\rho_P}{\\rho_T}=${k}\\left(\\frac{1}{\\sqrt{${k}}}\\right)^3=\\frac{${k}}{${k}\\sqrt{${k}}}=\\frac{1}{\\sqrt{${k}}}\\approx${num(rho)}$$`,
        },
        {
          titulo: "5. ¿Tiene sentido?",
          texto: `El planeta es más grande y más masivo, pero **menos denso** (${num(rho * 100)} % de la densidad terrestre): su masa está más «esparcida». Con más masa y menos densidad, la misma $g$ es posible. ✔`,
        },
      ],
    };
  },
});

/** F·5: punto entre dos masas donde la fuerza gravitacional neta es cero. */
export const puntoNulo = definir({
  tipo: "grav-punto-nulo",
  modulo: "gravitacion",
  nombre: "Punto de fuerza neta cero",
  ref: "F·5",
  ejemplo: { MA: M_T, MB: M_L, D: 3.84e8, nA: "la Tierra", nB: "la Luna" },
  params: (r) => {
    const k = r.pick([4, 9, 16, 25, 36, 49, 64, 81]);
    const MB = rango(r, 1, 9, 1) * 1e22;
    return { MA: k * MB, MB, D: rango(r, 1, 6, 0.5) * 1e8, nA: "el cuerpo A", nB: "el cuerpo B" };
  },
  resolver: ({ MA, MB, D, nA, nB }) => {
    const sA = Math.sqrt(MA);
    const sB = Math.sqrt(MB);
    const x = (sA / (sA + sB)) * D;
    return {
      titulo: "¿Dónde se anulan las dos atracciones?",
      enunciado: `${nA[0].toUpperCase() + nA.slice(1)} ($M_A=${u(MA, "kg")}$) y ${nB} ($M_B=${u(MB, "kg")}$) están separados $D=${u(D, "m")}$ (centro a centro). ¿A qué distancia de ${nA} debe colocarse una nave sobre la línea que los une para que la fuerza gravitacional **neta** sobre ella sea cero?`,
      respuestas: [{ etiqueta: "x", valor: x, unidad: "m" }],
      pistas: [
        "En ese punto las dos atracciones tienen el **mismo tamaño** y sentidos opuestos. Llama $x$ a la distancia desde $A$; entonces desde $B$ es $D-x$.",
        "$\\frac{GM_Am}{x^2}=\\frac{GM_Bm}{(D-x)^2}$. Saca raíz cuadrada a ambos lados para quitar los cuadrados.",
        `$x=\\frac{\\sqrt{M_A}}{\\sqrt{M_A}+\\sqrt{M_B}}\\,D$`,
      ],
      pasos: [
        { titulo: "1. Datos", texto: lista([`$M_A=${u(MA, "kg")}$`, `$M_B=${u(MB, "kg")}$`, `$D=${u(D, "m")}$`, "Nave de masa $m$ (no hace falta: se cancela)."]) },
        {
          titulo: "2. Plantear",
          texto: "Distancia de la nave a $A$: $x$. A $B$: $D-x$. Fuerza neta cero ⇒ las dos fuerzas miden lo mismo:\n$$\\frac{G\\,M_A\\,m}{x^2}=\\frac{G\\,M_B\\,m}{(D-x)^2}$$\n$G$ y $m$ se cancelan.",
        },
        {
          titulo: "3. Sacar raíz",
          texto: "$$\\frac{M_A}{x^2}=\\frac{M_B}{(D-x)^2}\\ \\Rightarrow\\ \\frac{\\sqrt{M_A}}{x}=\\frac{\\sqrt{M_B}}{D-x}$$\nTomamos la raíz **positiva** porque buscamos un punto *entre* los dos cuerpos (ahí $x$ y $D-x$ son positivos). La otra solución queda fuera del segmento, donde las fuerzas apuntan al mismo lado y no se anulan.",
        },
        {
          titulo: "4. Despejar x",
          texto: `$$\\sqrt{M_A}(D-x)=\\sqrt{M_B}\\,x\\ \\Rightarrow\\ x=\\frac{\\sqrt{M_A}}{\\sqrt{M_A}+\\sqrt{M_B}}\\,D$$\n$$x=\\frac{${num(sA)}}{${num(sA)}+${num(sB)}}\\,(${num(D)})=${u(x, "m")}$$`,
        },
        {
          titulo: "5. ¿Tiene sentido?",
          pregunta: {
            enunciado: "¿De cuál de los dos cuerpos debería quedar más cerca ese punto?",
            opciones: ["Del más masivo", "Del menos masivo", "Justo a la mitad", "Depende de la masa de la nave"],
            correcta: 1,
            porQue: "El cuerpo pequeño atrae menos, así que para «empatar» hay que estar más cerca de él. La masa de la nave no importa porque se cancela.",
          },
          texto: `$x=${num(x / D)}\\,D$: el punto está a ${num((x / D) * 100)} % del camino desde ${nA}, o sea **más cerca de ${nB}** (el menos masivo). ✔`,
        },
      ],
    };
  },
});

const ORBITAS = [
  { h: 400e3, nombre: "la Estación Espacial (≈400 km)" },
  { h: 800e3, nombre: "un satélite meteorológico (800 km)" },
  { h: 2000e3, nombre: "un satélite a 2 000 km" },
  { h: 20200e3, nombre: "un satélite GPS (20 200 km)" },
  { h: 35786e3, nombre: "un satélite geoestacionario (35 786 km)" },
];

/** Órbita circular: velocidad y periodo. */
export const orbita = definir({
  tipo: "grav-orbita",
  modulo: "gravitacion",
  nombre: "Órbita circular",
  ref: "F·4",
  ejemplo: { o: 0 },
  params: (r) => ({ o: r.int(0, ORBITAS.length - 1) }),
  resolver: ({ o }) => {
    const { h, nombre } = ORBITAS[o];
    const rr = R_T + h;
    const v = Math.sqrt((G * M_T) / rr);
    const T = (2 * Math.PI * rr) / v;
    return {
      titulo: "Velocidad y periodo de un satélite",
      enunciado: `Considera ${nombre} en órbita circular a $h=${u(h, "m")}$ sobre la superficie terrestre. Usa $G=6.67\\times10^{-11}$, $M_T=5.97\\times10^{24}\\,\\mathrm{kg}$ y $R_T=6.37\\times10^{6}\\,\\mathrm{m}$. Calcula **a)** su rapidez orbital y **b)** su periodo en horas.`,
      respuestas: [
        { etiqueta: "v", valor: v, unidad: "m/s" },
        { etiqueta: "T", valor: T / 3600, unidad: "h" },
      ],
      pistas: [
        "El radio de la órbita se mide desde el **centro** de la Tierra: $r=R_T+h$.",
        "La gravedad hace de fuerza centrípeta: $\\frac{GMm}{r^2}=\\frac{mv^2}{r}\\Rightarrow v=\\sqrt{\\frac{GM}{r}}$. Periodo: $T=\\frac{2\\pi r}{v}$.",
        `$r=${num(rr, 4)}\\,\\mathrm{m}$, $v=\\sqrt{\\frac{(6.67\\times10^{-11})(5.97\\times10^{24})}{${num(rr, 4)}}}$`,
      ],
      pasos: [
        {
          titulo: "1. Radio de la órbita",
          pregunta: {
            enunciado: "¿Qué $r$ va en las fórmulas de gravitación?",
            opciones: ["La altura $h$", "La distancia al **centro** de la Tierra, $R_T+h$", "El radio terrestre $R_T$", "$R_T-h$"],
            correcta: 1,
            porQue: "La ley de Newton usa la distancia **entre centros**. Usar solo $h$ es el error más frecuente: daría una velocidad absurda.",
          },
          texto: `$$r=R_T+h=6.37\\times10^6+${num(h)}=${u(rr, "m", 4)}$$`,
        },
        {
          titulo: "2. Gravedad = fuerza centrípeta",
          texto: "Lo único que jala al satélite hacia el centro es la gravedad, y eso es justo lo que lo mantiene girando:\n$$\\frac{G\\,M\\,m}{r^2}=\\frac{m\\,v^2}{r}\\ \\Rightarrow\\ v=\\sqrt{\\frac{GM}{r}}$$\nLa masa del satélite se cancela: cualquier objeto a esa altura orbita a la misma velocidad.",
        },
        { titulo: "3. Velocidad", texto: `$$v=\\sqrt{\\frac{(6.67\\times10^{-11})(5.97\\times10^{24})}{${num(rr, 4)}}}=${u(v, "m/s", 4)}$$` },
        {
          titulo: "4. Periodo",
          texto: `Una vuelta es la circunferencia $2\\pi r$ recorrida a rapidez $v$:\n$$T=\\frac{2\\pi r}{v}=\\frac{2\\pi(${num(rr, 4)})}{${num(v, 4)}}=${u(T, "s", 4)}=${u(T / 3600, "h")}$$`,
        },
        {
          titulo: "5. ¿Tiene sentido?",
          texto: `Más lejos ⇒ más lento y con periodo más largo. ${o === 4 ? "Un geoestacionario tarda ≈24 h: justo un día, por eso «se queda quieto» sobre el mismo punto. ✔" : o === 0 ? "La Estación da una vuelta en ≈1.5 h a casi 8 km/s. ✔" : "✔"}`,
        },
      ],
    };
  },
});

/** F·4: energía para pasar de una órbita circular a otra. */
export const cambioOrbita = definir({
  tipo: "grav-cambio-orbita",
  modulo: "gravitacion",
  nombre: "Energía para subir de órbita",
  ref: "F·4",
  ejemplo: { m: 1000, n1: 1, n2: 4 },
  params: (r) => ({ m: rango(r, 500, 3000, 100), n1: r.pick([1, 2]), n2: r.pick([3, 4, 5, 6]) }),
  resolver: ({ m, n1, n2 }) => {
    const r1 = n1 * R_T;
    const r2 = n2 * R_T;
    const E1 = (-G * M_T * m) / (2 * r1);
    const E2 = (-G * M_T * m) / (2 * r2);
    const dE = E2 - E1;
    const ra = (q: number) => (q === 1 ? "R_T" : `${q}R_T`);
    return {
      titulo: "Subir un satélite a una órbita más alta",
      enunciado: `Un satélite de $${u(m, "kg")}$ está en órbita circular de radio $${ra(n1)}$ (medido desde el centro de la Tierra). ¿Cuánta energía hay que darle para pasarlo a una órbita circular de radio $${ra(n2)}$? Usa $G=6.67\\times10^{-11}$, $M_T=5.97\\times10^{24}\\,\\mathrm{kg}$, $R_T=6.37\\times10^6\\,\\mathrm{m}$.`,
      respuestas: [{ etiqueta: "\\Delta E", valor: dE, unidad: "J" }],
      pistas: [
        "En una órbita circular la energía total es $E=K+U$, y se puede escribir solo con $r$.",
        "$E=-\\frac{GMm}{2r}$. Entonces $\\Delta E=E_f-E_i=\\frac{GMm}{2}\\left(\\frac1{r_i}-\\frac1{r_f}\\right)$.",
        `$\\Delta E=\\frac{GMm}{2R_T}\\left(\\frac1{${n1}}-\\frac1{${n2}}\\right)$`,
      ],
      pasos: [
        { titulo: "1. Datos", texto: lista([`$m=${u(m, "kg")}$`, `$r_i=${ra(n1)}=${u(r1, "m")}$`, `$r_f=${ra(n2)}=${u(r2, "m")}$`]) },
        {
          titulo: "2. Energía de una órbita circular",
          texto: "De $\\frac{GMm}{r^2}=\\frac{mv^2}{r}$ sale $mv^2=\\frac{GMm}{r}$, así que:\n$$K=\\tfrac12mv^2=\\frac{GMm}{2r}\\qquad U=-\\frac{GMm}{r}$$\n$$E=K+U=-\\frac{GMm}{2r}$$",
          pregunta: {
            enunciado: "La energía total $E$ de un satélite en órbita circular es…",
            opciones: ["Positiva", "Cero", "Negativa", "Infinita"],
            correcta: 2,
            porQue: "Negativa: el satélite está **ligado** a la Tierra (no tiene energía para escapar a $r\\to\\infty$, donde $U=0$). Mientras más negativa, más «atrapado» está.",
          },
        },
        {
          titulo: "3. Diferencia de energías",
          texto: `$$\\Delta E=E_f-E_i=-\\frac{GMm}{2r_f}+\\frac{GMm}{2r_i}=\\frac{GMm}{2R_T}\\left(\\frac1{${n1}}-\\frac1{${n2}}\\right)$$`,
        },
        {
          titulo: "4. Sustitución",
          texto: `$$\\frac{GMm}{2R_T}=\\frac{(6.67\\times10^{-11})(5.97\\times10^{24})(${num(m)})}{2(6.37\\times10^6)}=${u((G * M_T * m) / (2 * R_T), "J")}$$\n$$\\Delta E=${num((G * M_T * m) / (2 * R_T))}\\times${num(1 / n1 - 1 / n2)}=${u(dE, "J")}$$`,
        },
        {
          titulo: "5. ¿Tiene sentido?",
          texto: "$\\Delta E>0$: hay que **dar** energía para subir. Curioso: en la órbita alta el satélite va **más lento** ($K$ baja), pero $U$ sube el doble de lo que baja $K$, así que el total aumenta. ✔",
        },
      ],
    };
  },
});

/** F·9: rapidez de impacto usando conservación de energía con U = −GMm/r. */
export const caida = definir({
  tipo: "grav-caida",
  modulo: "gravitacion",
  nombre: "Caída desde gran altura",
  ref: "F·9",
  ejemplo: { hkm: 0, v0: 2000 },
  params: (r) => ({ hkm: r.pick([0, 1000, 2000, 3000, 5000, 6370]), v0: r.pick([0, 0, 1000, 2000, 3000]) }),
  resolver: ({ hkm, v0 }) => {
    const desdeInf = hkm === 0;
    const ri = desdeInf ? Infinity : R_T + hkm * 1e3;
    const inv = desdeInf ? 0 : 1 / ri;
    const vf = Math.sqrt(v0 * v0 + 2 * G * M_T * (1 / R_T - inv));
    const origen = desdeInf ? "desde muy lejos (prácticamente desde el infinito)" : `desde una altura de $${num(hkm)}\\,\\mathrm{km}$ sobre la superficie`;
    return {
      titulo: "¿A qué velocidad llega al suelo?",
      enunciado: `Un meteorito cae hacia la Tierra ${origen}, con una rapidez inicial de $${u(v0, "m/s")}$. Ignorando el aire, ¿con qué rapidez llega a la superficie? Usa $G=6.67\\times10^{-11}$, $M_T=5.97\\times10^{24}\\,\\mathrm{kg}$, $R_T=6.37\\times10^6\\,\\mathrm{m}$.`,
      respuestas: [{ etiqueta: "v_f", valor: vf, unidad: "m/s" }],
      pistas: [
        "Solo actúa la gravedad: la energía mecánica se conserva. Pero a esta altura $g$ no es constante, así que usa $U=-\\frac{GMm}{r}$.",
        "$\\tfrac12mv_0^2-\\frac{GMm}{r_i}=\\tfrac12mv_f^2-\\frac{GMm}{R_T}$. La masa del meteorito se cancela.",
        desdeInf ? "$v_f=\\sqrt{v_0^2+\\frac{2GM}{R_T}}$" : `$v_f=\\sqrt{v_0^2+2GM\\left(\\frac1{R_T}-\\frac1{${num(ri, 4)}}\\right)}$`,
      ],
      pasos: [
        {
          titulo: "1. ¿Por qué no usar $v^2=v_0^2+2gh$?",
          pregunta: {
            enunciado: "¿Por qué aquí **no** sirve $v^2=v_0^2+2gh$?",
            opciones: ["Porque no hay aire", "Porque $g$ cambia con la altura: solo es constante cerca del suelo", "Porque la masa es desconocida", "Sí sirve, es lo mismo"],
            correcta: 1,
            porQue: "$g=\\frac{GM}{r^2}$ disminuye al alejarse. Para alturas de miles de km hay que usar la energía potencial general $U=-\\frac{GMm}{r}$.",
          },
          texto: "Usamos conservación de energía con la potencial gravitacional general:\n$$K_i+U_i=K_f+U_f\\qquad U=-\\frac{GMm}{r}$$",
        },
        {
          titulo: "2. Datos",
          texto: lista([
            `$v_0=${u(v0, "m/s")}$`,
            desdeInf ? "$r_i\\to\\infty\\Rightarrow U_i=0$" : `$r_i=R_T+h=${u(ri, "m", 4)}$ (desde el centro)`,
            "$r_f=R_T=6.37\\times10^6\\,\\mathrm{m}$",
          ]),
        },
        {
          titulo: "3. Plantear y cancelar la masa",
          texto: `$$\\tfrac12mv_0^2-\\frac{GMm}{r_i}=\\tfrac12mv_f^2-\\frac{GMm}{R_T}$$\nDividimos entre $m$ y multiplicamos por 2:\n$$v_f^2=v_0^2+2GM\\left(\\frac1{R_T}-\\frac1{r_i}\\right)$$${desdeInf ? "\nCon $r_i\\to\\infty$, $\\frac1{r_i}\\to0$: $v_f^2=v_0^2+\\frac{2GM}{R_T}$." : ""}`,
        },
        {
          titulo: "4. Sustitución",
          texto: `$$2GM=2(6.67\\times10^{-11})(5.97\\times10^{24})=${num(2 * G * M_T, 4)}$$\n$$v_f=\\sqrt{(${num(v0)})^2+${num(2 * G * M_T, 4)}\\left(${num(1 / R_T, 4)}-${num(inv, 4)}\\right)}=${u(vf, "m/s", 4)}$$`,
        },
        {
          titulo: "5. ¿Tiene sentido?",
          texto: `Llega a ≈${num(vf / 1000)} km/s. ${desdeInf ? "Desde el reposo en el infinito llegaría justo a la **velocidad de escape**, $\\sqrt{2GM/R_T}\\approx11.2$ km/s; con $v_0$ llega un poco más rápido. ✔" : "Es menos que la velocidad de escape (11.2 km/s) más $v_0$, porque no viene desde el infinito. ✔"}`,
        },
      ],
    };
  },
});
