# FINAL HANDOVER - SAN JUAN

Fecha de cierre técnico: 14 de diciembre de 2026.

## Resultado entregado

SAN JUAN es una SPA académica Angular que combina una gestión simulada de lotería con un tutorial práctico de 20 capítulos. Panel, campaña, vendedores, series, ventas, devoluciones, portal e historial son módulos funcionales; el tutorial no es la única parte operativa.

- Repositorio definitivo: <https://github.com/dgmgz/sanjuanlottery>
- Aplicación pública: <https://dgmgz.github.io/sanjuanlottery/>

## Estado técnico

- Angular Core 21.2.27 y CLI 21.2.33.
- TypeScript 5.9.3 y Node 22 LTS en CI.
- 20/20 pruebas Vitest del motor de negocio.
- 14/14 pruebas E2E Playwright.
- 11/11 vistas sin infracciones axe-core WCAG 2.2 A/AA.
- Build estricto de producción superado.
- 14 capturas reales regeneradas.
- Hash routing compatible con GitHub Pages.
- Memoria académica disponible en Markdown, DOCX y PDF A4 de nueve páginas.

## Arquitectura

- Standalone components y rutas lazy.
- Estado central reactivo en `LotteryStoreService` con Signals y computed.
- Reglas puras en `lottery-engine.ts`.
- Persistencia en LocalStorage.
- Datos iniciales y tutorial cargados desde JSON.
- Bootstrap con estilos propios y ajustes de accesibilidad.

## Comandos de mantenimiento

```bash
npm ci
npm start
npm test
npm run test:e2e
npm run test:a11y
npm run test:public
npm run build
npm run screenshots
```

En una máquina nueva, instalar Chromium de pruebas con `npx playwright install chromium`.

## Publicación

La rama `main` activa `.github/workflows/pages.yml`. El workflow usa Node 22, ejecuta las pruebas unitarias y genera el build con la subruta derivada del repositorio. La aplicación no contiene backend ni secretos de despliegue.

## Seguridad y privacidad

La revisión no encontró claves, tokens, contraseñas, correos personales, DNI ni teléfonos reales. Los nombres, comercios y operaciones de demostración se identifican como ficticios. `node_modules`, `dist`, cachés, `.env`, informes Playwright y resultados temporales están excluidos por `.gitignore`.

## Limitaciones conscientes

La aplicación es exclusivamente académica: no autentica usuarios, no sincroniza datos, no vende lotería y no realiza cobros. La identidad gráfica es una interpretación académica, no un distintivo oficial de la Hermandad. Las alertas transitivas que pueda mostrar `npm audit` pertenecen principalmente a herramientas locales de desarrollo y quedan documentadas en `KNOWN_ISSUES.md`.

## Documentación principal

- `README.md`: uso e instalación.
- `ARCHITECTURE.md`: diseño técnico.
- `REQUIREMENTS.md`: alcance.
- `RUBRIC_TRACEABILITY.md`: relación con la rúbrica.
- `TEST_REPORT.md`: evidencias automatizadas.
- `QA_REPORT.md`: validación funcional, visual y accesible.
- `DEPLOYMENT.md`: despliegue y rutas.
- `AI_USAGE.md`: declaración de asistencia de IA.
- `docs/academic/memoria-academica.*`: memoria final.

## Condición de entrega

No quedan tareas técnicas obligatorias pendientes. Cualquier evolución hacia uso real requeriría un análisis nuevo de seguridad, privacidad, autenticación, almacenamiento y normativa aplicable.
