# Informe de validación funcional y visual

Fecha de validación final: 14 de diciembre de 2026.

## Flujos de gestión comprobados

Se ejecutó la SPA y se verificó en navegador: edición de campaña; alta de vendedor ficticio; asignación; venta; reversión; devolución; reasignación; venta desde el portal; persistencia tras recarga; y trazabilidad completa en el historial. El recorrido mostró feedback correcto y ningún error de consola.

## Tutorial y demostraciones

Se verificaron los 20 capítulos y once demos enlazadas: componentes, binding/eventos, control de flujo, comunicación, servicios, Signals, routing, formularios, JSON, persistencia y responsive/accesibilidad. El progreso persistió tras recargar.

## Responsive

Panel comprobado a 1440, 1280, 1024, 768 y 390 px. No hubo desbordamiento horizontal. La navegación completa permanece visible hasta 1024 px; a 768 y 390 px aparece el menú móvil.

## Accesibilidad automatizada

Se añadieron enlace de salto al contenido, `aria-current` en navegación activa, captions accesibles para tablas, foco visible y reducción de movimiento. Axe-core detectó tres contrastes insuficientes de Bootstrap, que se corrigieron. Resultado final: 11/11 vistas sin infracciones WCAG 2.2 A/AA.

## Evidencias y límites

Las 14 capturas reales regeneradas están en `docs/screenshots/`; build y pruebas en `TEST_REPORT.md`. La suite final suma 14/14 E2E y 11/11 auditorías WCAG. El entorno local usa Node 25 no LTS; `.nvmrc` y CI fijan Node 22.
