import type { Modulo, ModuloId } from "@/domain/types";

export const ORDEN: ModuloId[] = ["engranajes", "equilibrio", "elasticidad", "gravitacion", "kepler"];

export const MODULOS: Record<ModuloId, Modulo> = {
  engranajes: {
    id: "engranajes",
    titulo: "Momento angular y engranajes",
    corto: "Engranajes",
    clase: "26/09 · cierre del parcial 2",
    resumen: "Lo que gira «quiere» seguir girando: el momento angular se conserva, y los engranajes cambian rapidez por fuerza.",
    generadores: ["eng-transmision", "ang-conservacion"],
    idea: [
      {
        titulo: "Del momento lineal al angular",
        texto:
          "En el parcial 1 viste que el **momento lineal** $p=mv$ se conserva si no hay fuerza externa. Para lo que gira existe su «gemelo»: el **momento angular**\n$$L=I\\,\\omega$$\n$I$ es el **momento de inercia** (qué tan difícil es hacer girar algo: depende de la masa **y de qué tan lejos del eje está**) y $\\omega$ la rapidez angular. Unidades: $\\mathrm{kg\\,m^2/s}$.",
      },
      {
        titulo: "¿Cuándo se conserva?",
        texto:
          "Así como una fuerza cambia $p$, un **torque** cambia $L$: $\\tau=\\frac{\\Delta L}{\\Delta t}$. Si no hay torque externo, $L$ no cambia:\n$$I_1\\,\\omega_1=I_2\\,\\omega_2$$\nPor eso una patinadora gira más rápido al recoger los brazos: su $I$ baja y $\\omega$ tiene que subir para que el producto siga igual. Ojo: la **energía cinética** $K=\\tfrac12I\\omega^2$ **no** se conserva (sus músculos hacen trabajo).",
      },
      {
        titulo: "Engranajes: lo que se comparte es el borde",
        texto:
          "Dos engranajes que encajan tienen la **misma velocidad lineal en el contacto** (si no, los dientes se romperían):\n$$v=\\omega_1r_1=\\omega_2r_2\\qquad\\Rightarrow\\qquad N_1\\,\\omega_1=N_2\\,\\omega_2$$\n($N$ = número de dientes, proporcional al radio.) El engranaje **grande gira más lento**.",
      },
      {
        titulo: "Rapidez por torque",
        texto:
          "La fuerza entre los dientes es la misma para los dos, así que el torque $\\tau=F\\,r$ es mayor en el engranaje grande:\n$$\\frac{\\tau_2}{\\tau_1}=\\frac{r_2}{r_1}=\\frac{N_2}{N_1}=\\frac{\\omega_1}{\\omega_2}$$\nSin pérdidas la **potencia** $P=\\tau\\,\\omega$ es la misma en los dos: lo que se gana en torque se pierde en rapidez. Con pérdidas: eficiencia $\\eta=\\frac{P_{sal}}{P_{ent}}$. Recuerda: $\\omega$ en **rad/s** para la potencia ($1\\,\\mathrm{rpm}=\\frac{2\\pi}{60}\\,\\mathrm{rad/s}$).",
      },
    ],
    check: [
      {
        enunciado: "Un engranaje de 10 dientes mueve uno de 40. El de 40 gira…",
        opciones: ["4 veces más rápido", "4 veces más lento", "Igual de rápido", "16 veces más lento"],
        correcta: 1,
        porQue: "$N_1\\omega_1=N_2\\omega_2\\Rightarrow\\omega_2=\\frac{10}{40}\\omega_1=\\frac{\\omega_1}{4}$.",
      },
      {
        enunciado: "En ese mismo par (10 → 40 dientes), el torque del engranaje grande es…",
        opciones: ["La cuarta parte", "Igual", "4 veces mayor", "16 veces mayor"],
        correcta: 2,
        porQue: "$\\frac{\\tau_2}{\\tau_1}=\\frac{N_2}{N_1}=4$. Gira más lento pero con más fuerza de giro.",
      },
      {
        enunciado: "Una persona en una silla giratoria extiende los brazos. ¿Qué pasa?",
        opciones: ["Gira más rápido", "Gira más lento", "Sigue igual", "Se detiene"],
        correcta: 1,
        porQue: "Al extender los brazos aumenta $I$; como $L=I\\omega$ se conserva, $\\omega$ disminuye.",
      },
      {
        enunciado: "Para calcular la potencia con $P=\\tau\\omega$, $\\omega$ debe estar en…",
        opciones: ["rpm", "rev/s", "rad/s", "cualquier unidad"],
        correcta: 2,
        porQue: "Solo con rad/s el resultado sale en watts.",
      },
    ],
  },

  equilibrio: {
    id: "equilibrio",
    titulo: "Equilibrio de cuerpo rígido",
    corto: "Equilibrio",
    clase: "10/10",
    resumen: "Un objeto en equilibrio ni se traslada ni gira: las fuerzas se cancelan y los torques también.",
    generadores: ["eq-barra-cable", "eq-viga"],
    idea: [
      {
        titulo: "Dos condiciones, tres ecuaciones",
        texto:
          "Una partícula está en equilibrio si $\\sum\\vec F=0$. Pero un **cuerpo rígido** (barra, viga, puerta) además puede **girar**, así que necesita dos condiciones:\n$$\\sum F_x=0\\qquad\\sum F_y=0\\qquad\\sum\\tau_O=0$$\nTres ecuaciones ⇒ puedes encontrar hasta **tres incógnitas**.",
      },
      {
        titulo: "Torque: la fuerza que hace girar",
        texto:
          "$$\\tau=F\\,d=F\\,r\\sin\\phi$$\n$d$ es el **brazo de palanca**: la distancia perpendicular del punto de giro a la línea de la fuerza. Por eso abrir una puerta empujando cerca de las bisagras cuesta tanto. Convención: **antihorario +**, horario −. Una fuerza que pasa por el punto $O$ tiene $\\tau=0$.",
      },
      {
        titulo: "El método en 4 fases (como lo pide la docente)",
        texto:
          "**Fase 1 – DCL:** dibuja **todas** las fuerzas: pesos (el de una barra uniforme va en su **centro**, $L/2$), cargas, tensiones de cables y reacciones de apoyos. En una **bisagra** no sabes la dirección: pon $A_x$ y $A_y$.\n**Fase 2 – Punto de torques:** elige el punto donde hay **más incógnitas** (normalmente la bisagra): sus torques valen 0 y desaparecen.\n**Fase 3 – Las tres sumatorias:** descompón fuerzas inclinadas ($F_x=F\\cos\\theta$, $F_y=F\\sin\\theta$) y resuelve.\n**Fase 4 – Interpreta:** si una reacción sale negativa, solo significa que apunta al **revés** de lo que supusiste.",
      },
      {
        titulo: "El triángulo 3-4-5",
        texto: "Muchos cables vienen dados como «sube 3 por cada 4». La hipotenusa es 5, así que:\n$$\\cos\\theta=\\tfrac45\\qquad\\sin\\theta=\\tfrac35$$\nNo necesitas calcular el ángulo: usa directo $T_x=\\tfrac45T$ y $T_y=\\tfrac35T$.",
      },
      {
        titulo: "Centro de gravedad",
        texto: "Si hay varios pesos, el punto donde «actúa» el peso total es\n$$x_{cg}=\\frac{\\sum W_i\\,x_i}{\\sum W_i}$$\nUn objeto apoyado se vuelca cuando su centro de gravedad sale de la base de apoyo.",
      },
    ],
    check: [
      {
        enunciado: "¿Por qué se suelen tomar los torques respecto a la bisagra?",
        opciones: ["Porque ahí el torque es máximo", "Porque las reacciones desconocidas de la bisagra no hacen torque ahí", "Porque lo exige la convención de signos", "Porque ahí está el centro de gravedad"],
        correcta: 1,
        porQue: "Su brazo de palanca es 0: eliminas dos incógnitas de un golpe.",
      },
      {
        enunciado: "El peso de una barra uniforme de 6 m se coloca en…",
        opciones: ["Un extremo", "x = 3 m", "x = 6 m", "Se ignora"],
        correcta: 1,
        porQue: "En una barra uniforme el centro de gravedad está a la mitad: $L/2$.",
      },
      {
        enunciado: "Resolviste y $A_y=-150\\,\\mathrm{N}$. Eso significa que…",
        opciones: ["Te equivocaste", "La reacción apunta hacia abajo con 150 N", "La barra se cae", "Hay que repetir con otro punto"],
        correcta: 1,
        porQue: "El signo indica que el sentido real es opuesto al supuesto.",
      },
      {
        enunciado: "Un cable forma un triángulo 3-4-5 (3 vertical, 4 horizontal). La componente vertical de la tensión es…",
        opciones: ["$\\tfrac45T$", "$\\tfrac35T$", "$\\tfrac34T$", "$T$"],
        correcta: 1,
        porQue: "Cateto opuesto (vertical) entre hipotenusa: $\\sin\\theta=\\frac35$.",
      },
    ],
  },

  elasticidad: {
    id: "elasticidad",
    titulo: "Elasticidad",
    corto: "Elasticidad",
    clase: "24/10",
    resumen: "Los sólidos se estiran un poquito cuando los jalas. El módulo de Young dice cuánto.",
    generadores: ["ela-alargamiento", "ela-diametro"],
    idea: [
      {
        titulo: "Esfuerzo: fuerza repartida",
        texto:
          "No es lo mismo colgar 1000 N de un hilo que de una barra gruesa. Lo que importa es la fuerza **por unidad de área**:\n$$\\sigma=\\frac{F}{A}\\qquad[\\sigma]=\\mathrm{Pa}=\\mathrm{N/m^2}$$\nEs como la presión, pero dentro del material.",
      },
      {
        titulo: "Deformación: qué tanto se estiró, en proporción",
        texto: "$$\\varepsilon=\\frac{\\Delta L}{L_0}$$\nNo tiene unidades. Un $\\varepsilon=0.001$ significa que se estiró 1 mm por cada metro (0.1 %).",
      },
      {
        titulo: "Módulo de Young: la «rigidez» del material",
        texto:
          "En la zona elástica (vuelve a su forma al soltarlo) el esfuerzo es proporcional a la deformación:\n$$Y=\\frac{\\sigma}{\\varepsilon}=\\frac{F\\,L_0}{A\\,\\Delta L}$$\nAcero $\\approx2\\times10^{11}\\,\\mathrm{Pa}$, aluminio $\\approx7\\times10^{10}\\,\\mathrm{Pa}$. Mayor $Y$ ⇒ más difícil de estirar. Despejes útiles:\n$$\\Delta L=\\frac{F\\,L_0}{Y\\,A}\\qquad A=\\frac{F\\,L_0}{Y\\,\\Delta L}\\qquad F=\\frac{Y\\,A\\,\\Delta L}{L_0}$$",
      },
      {
        titulo: "Cuidado con el área",
        texto:
          "Sección **cuadrada**: $A=\\ell^2$. Sección **circular**: $A=\\pi r^2=\\frac{\\pi d^2}{4}$ (¡el diámetro se divide entre 2!).\nY con las unidades: $1\\,\\mathrm{mm^2}=10^{-6}\\,\\mathrm{m^2}$, no $10^{-3}$.",
      },
      {
        titulo: "Es un resorte",
        texto: "Una barra se comporta como un resorte de constante $k=\\frac{YA}{L_0}$: $F=k\\,\\Delta L$ (ley de Hooke) y guarda energía $U=\\tfrac12k\\,\\Delta L^2=\\tfrac12F\\,\\Delta L$.\nOtros módulos: de **corte** $S=\\frac{F_\\parallel/A}{x/h}$ (deformación lateral) y **volumétrico** $B=-\\frac{\\Delta p}{\\Delta V/V_0}$ (compresión por presión).",
      },
    ],
    check: [
      {
        enunciado: "Si duplicas el **diámetro** de un cable y mantienes la carga, el alargamiento…",
        opciones: ["Se reduce a la mitad", "Se reduce a la cuarta parte", "Se duplica", "No cambia"],
        correcta: 1,
        porQue: "$A\\propto d^2$: el área se cuadruplica y $\\Delta L=\\frac{FL_0}{YA}$ baja a la cuarta parte.",
      },
      {
        enunciado: "Si duplicas la **longitud** del cable, el alargamiento…",
        opciones: ["Se duplica", "Se reduce a la mitad", "No cambia", "Se cuadruplica"],
        correcta: 0,
        porQue: "$\\Delta L\\propto L_0$: cada metro se estira lo mismo, y hay el doble de metros.",
      },
      {
        enunciado: "$3\\,\\mathrm{mm^2}$ en $\\mathrm{m^2}$ es…",
        opciones: ["$3\\times10^{-3}$", "$3\\times10^{-6}$", "$9\\times10^{-6}$", "$3\\times10^{-9}$"],
        correcta: 1,
        porQue: "$1\\,\\mathrm{mm^2}=(10^{-3}\\,\\mathrm{m})^2=10^{-6}\\,\\mathrm{m^2}$.",
      },
      {
        enunciado: "Dos alambres iguales, uno de acero y otro de aluminio, con la misma carga. ¿Cuál se estira más?",
        opciones: ["El de acero", "El de aluminio", "Igual", "Depende de la carga"],
        correcta: 1,
        porQue: "El aluminio tiene menor $Y$ (es menos rígido), así que se estira más.",
      },
    ],
  },

  gravitacion: {
    id: "gravitacion",
    titulo: "Gravitación universal",
    corto: "Gravitación",
    clase: "24/10",
    resumen: "Toda masa atrae a toda masa. Con una sola fórmula se explican el peso, las órbitas y la velocidad de escape.",
    generadores: ["grav-planeta", "grav-punto-nulo", "grav-orbita", "grav-cambio-orbita", "grav-caida"],
    idea: [
      {
        titulo: "La ley de Newton",
        texto:
          "$$F_g=G\\,\\frac{m_1\\,m_2}{r^2}\\qquad G=6.67\\times10^{-11}\\,\\mathrm{N\\,m^2/kg^2}$$\n$r$ es la distancia **entre centros**. Si duplicas la distancia, la fuerza baja a la **cuarta parte** (es inversa al cuadrado). Si hay varias masas, las fuerzas se suman como **vectores**.",
      },
      {
        titulo: "La gravedad «g» de un planeta",
        texto:
          "El peso es $mg$ y también $\\frac{GMm}{R^2}$, así que en la superficie:\n$$g=\\frac{GM}{R^2}\\qquad g(h)=\\frac{GM}{(R+h)^2}$$\nCon la densidad $\\rho=\\frac{M}{\\frac43\\pi R^3}$ se puede escribir $g=\\frac43\\pi G\\rho R$. Truco del repaso: cuando dos planetas tienen la misma $g$, iguala $\\frac{M_1}{R_1^2}=\\frac{M_2}{R_2^2}$ y trabaja con **razones** (no hace falta $G$).",
      },
      {
        titulo: "Energía potencial gravitacional",
        texto:
          "Lejos de la superficie $g$ cambia, así que $U=mgh$ ya no sirve. La versión general es\n$$U=-\\frac{GMm}{r}\\qquad(U=0\\text{ en el infinito})$$\nEs negativa: hay que **dar** energía para separar las masas. Con conservación $K_i+U_i=K_f+U_f$ se resuelven caídas desde gran altura y la **velocidad de escape** $v_{esc}=\\sqrt{\\frac{2GM}{R}}$ (11.2 km/s en la Tierra).",
      },
      {
        titulo: "Órbitas circulares",
        texto:
          "La gravedad es la fuerza centrípeta:\n$$\\frac{GMm}{r^2}=\\frac{mv^2}{r}\\ \\Rightarrow\\ v=\\sqrt{\\frac{GM}{r}}\\qquad T=\\frac{2\\pi r}{v}=2\\pi\\sqrt{\\frac{r^3}{GM}}$$\nEnergías: $K=\\frac{GMm}{2r}$, $U=-\\frac{GMm}{r}$, $E=-\\frac{GMm}{2r}$. Para subir de órbita hay que dar $\\Delta E=\\frac{GMm}{2}\\left(\\frac1{r_i}-\\frac1{r_f}\\right)$.",
      },
      {
        titulo: "Punto de fuerza neta cero",
        texto:
          "Entre dos masas $M_A$ y $M_B$ separadas $D$ hay un punto donde las atracciones se cancelan. Iguala, saca raíz y despeja:\n$$\\frac{M_A}{x^2}=\\frac{M_B}{(D-x)^2}\\ \\Rightarrow\\ x=\\frac{\\sqrt{M_A}}{\\sqrt{M_A}+\\sqrt{M_B}}\\,D$$\nSiempre queda más cerca del cuerpo **menos** masivo.",
      },
    ],
    check: [
      {
        enunciado: "Si la distancia entre dos masas se triplica, la fuerza gravitacional…",
        opciones: ["Se triplica", "Baja a 1/3", "Baja a 1/9", "No cambia"],
        correcta: 2,
        porQue: "$F\\propto\\frac1{r^2}$: $\\frac1{3^2}=\\frac19$.",
      },
      {
        enunciado: "Un satélite está a 400 km de altura. En $v=\\sqrt{GM/r}$, $r$ vale…",
        opciones: ["400 km", "$R_T+400$ km", "$R_T$", "$R_T-400$ km"],
        correcta: 1,
        porQue: "Siempre se mide desde el **centro** de la Tierra.",
      },
      {
        enunciado: "Un satélite pasa a una órbita más alta. Su rapidez orbital…",
        opciones: ["Aumenta", "Disminuye", "No cambia", "Se vuelve cero"],
        correcta: 1,
        porQue: "$v=\\sqrt{GM/r}$: más lejos, más lento (aunque su energía total aumenta).",
      },
      {
        enunciado: "La energía potencial gravitacional $U=-\\frac{GMm}{r}$ es negativa porque…",
        opciones: ["Es un error de signo", "Se toma $U=0$ en el infinito y la gravedad atrae", "La masa es negativa", "La gravedad repele"],
        correcta: 1,
        porQue: "Hay que hacer trabajo positivo para llevar el objeto hasta el infinito (donde $U=0$); por eso antes era menor que cero.",
      },
    ],
  },

  kepler: {
    id: "kepler",
    titulo: "Leyes de Kepler",
    corto: "Kepler",
    clase: "31/10 y 07/11",
    resumen: "Tres reglas que describen cómo se mueven los planetas: elipses, áreas iguales y periodos.",
    generadores: ["kep-elipse", "kep-areas", "kep-velocidades", "kep-tercera"],
    idea: [
      {
        titulo: "1.ª ley: órbitas elípticas",
        texto:
          "Los planetas giran en **elipses** con el Sol en uno de los **focos** (no en el centro).\n$$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\qquad c^2=a^2-b^2\\qquad e=\\frac{c}{a}\\qquad b=a\\sqrt{1-e^2}$$\n$a$ = semieje mayor, $b$ = semieje menor, $c$ = distancia del centro al foco, $e$ = excentricidad (0 = círculo, cerca de 1 = muy alargada).",
      },
      {
        titulo: "Perihelio y afelio",
        texto:
          "El punto más cercano al Sol es el **perihelio** $r_p$ y el más lejano el **afelio** $r_a$:\n$$r_p=a(1-e)\\qquad r_a=a(1+e)$$\n$$a=\\frac{r_p+r_a}{2}\\qquad e=\\frac{r_a-r_p}{r_a+r_p}$$",
      },
      {
        titulo: "2.ª ley: áreas iguales en tiempos iguales",
        texto:
          "La línea Sol-planeta barre **áreas iguales en tiempos iguales**:\n$$\\frac{\\Delta A}{\\Delta t}=\\text{constante}\\qquad\\frac{A_1}{t_1}=\\frac{A_2}{t_2}$$\nConsecuencia: cerca del Sol el planeta va **rápido** y lejos va **lento**. Es la conservación del momento angular ($\\frac{dA}{dt}=\\frac{L}{2m}$), y da $r_p\\,v_p=r_a\\,v_a$.",
      },
      {
        titulo: "3.ª ley: periodos",
        texto:
          "El cuadrado del periodo es proporcional al cubo del semieje mayor:\n$$T^2=\\frac{4\\pi^2}{GM}\\,a^3$$\nPara el Sistema Solar, con $T$ en **años** y $a$ en **UA** (1 UA = distancia Tierra-Sol = $1.496\\times10^{11}$ m), queda simplemente $T^2=a^3$. Para comparar dos planetas: $\\frac{T_1^2}{a_1^3}=\\frac{T_2^2}{a_2^3}$.",
      },
    ],
    check: [
      {
        enunciado: "¿En qué punto de su órbita se mueve más rápido un planeta?",
        opciones: ["En el afelio", "En el perihelio", "Siempre igual", "En los extremos del eje menor"],
        correcta: 1,
        porQue: "Cerca del Sol el radio es corto: para barrer la misma área en el mismo tiempo tiene que ir más rápido.",
      },
      {
        enunciado: "Si la excentricidad se acerca a 0, la órbita…",
        opciones: ["Se vuelve una recta", "Se vuelve un círculo", "Se vuelve una parábola", "Se hace más alargada"],
        correcta: 1,
        porQue: "$e=c/a=0$ ⇒ el foco coincide con el centro: es un círculo.",
      },
      {
        enunciado: "Un planeta a 9 UA del Sol tiene un periodo de…",
        opciones: ["9 años", "27 años", "81 años", "3 años"],
        correcta: 1,
        porQue: "$T=\\sqrt{9^3}=\\sqrt{729}=27$ años.",
      },
      {
        enunciado: "La segunda ley de Kepler es consecuencia de la conservación de…",
        opciones: ["La energía cinética", "El momento angular", "El momento lineal", "La masa"],
        correcta: 1,
        porQue: "La gravedad apunta al Sol y no hace torque respecto a él, así que $L$ se conserva; $\\frac{dA}{dt}=\\frac{L}{2m}$.",
      },
    ],
  },
};
