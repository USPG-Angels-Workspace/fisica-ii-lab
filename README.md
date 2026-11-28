# Entiende Física · Física II

App para **entender paso a paso** los temas de Física II (USPG, 2do semestre 2026) desde el final del parcial 2 hasta el examen final. Versión más simple de [mate-ii-lab](https://github.com/USPG-Angels-Workspace/mate-ii-lab).

Producción: https://fisica.kaled.dev

## Temas

| # | Tema | Clase | Ejercicios del repaso final |
|---|---|---|---|
| 1 | Momento angular y engranajes | 26/09 | — |
| 2 | Equilibrio de cuerpo rígido | 10/10 | F·7 |
| 3 | Elasticidad | 24/10 | F·6, F·8 |
| 4 | Gravitación universal | 24/10 | F·1, F·4, F·5, F·9 |
| 5 | Leyes de Kepler | 31/10 y 07/11 | F·2, F·3 |

## Cómo funciona cada tema

1. **Idea**: qué significa cada fórmula, desde cero.
2. **Paso a paso**: ejemplos con los datos del repaso, revelados renglón por renglón (datos → qué fórmula y por qué → despeje → sustitución → resultado → ¿tiene sentido?). Algunos pasos hacen una pregunta antes de mostrarse.
3. **Visualiza**: engranajes, patinadora, barra con bisagra y cable, alambre que se estira, punto de fuerza nula, órbita circular y órbita elíptica con áreas barridas.
4. **Practica**: ejercicios generados con semilla del mismo tipo, con 3 niveles de pista y solución paso a paso.
5. **Check**: preguntas de concepto con su porqué.

Además: **simulacro** con los 9 tipos del repaso final (F·1 a F·9) con números nuevos, y **hoja de fórmulas** con buscador (basada en `Formularios/Formulario_Examen_Final.tex`).

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind v4 · shadcn/ui · KaTeX · Zustand (progreso en `localStorage`) · SVG para las visualizaciones · Vitest.

## Desarrollo

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm test    # generadores y casos del repaso final
pnpm build
```
