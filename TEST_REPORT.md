# Informe de pruebas

## Resumen ejecutivo

La validación final se ejecutó el 14 de diciembre de 2026: **20/20 pruebas Vitest**, **14/14 E2E Playwright** y **11/11 auditorías axe-core WCAG 2.2 A/AA**. El build Angular 21 de producción y el build bajo subruta de Pages finalizaron correctamente con tipado estricto.

## Estado de ejecución

| Tipo | Estado | Resultado |
|---|---|---|
| Instalación de dependencias | Superada | `npm install` y `npm ci`; lockfile generado |
| Compilación Angular | Superada | Angular 21; build de producción y subruta de Pages |
| Pruebas Vitest | Superada | 1 fichero, 20/20 pruebas, 0 fallos |
| Pruebas end-to-end | Superada | 14/14 Playwright: rutas, alta, filtros, persistencia y móvil |
| Accesibilidad | Superada | 11/11 vistas sin infracciones axe WCAG 2.2 A/AA |
| Comprobación sintáctica TypeScript | Ejecutada | 0 ficheros con errores de sintaxis detectados por `transpileModule` |
| Smoke test independiente del motor de negocio | Ejecutada | Superada: 600 décimos y reglas críticas de asignación, venta, reversión, devolución, reasignación, importes y serialización; evidencia en `docs/testing/offline-smoke-output.txt` |
| Capturas reales | Superada | 14 imágenes en `docs/screenshots/` |
| Validación responsive | Superada | 1440, 1280, 1024, 768 y 390 px sin overflow horizontal |
| Validación funcional | Superada | Flujo completo documentado en `QA_REPORT.md`; sin errores de consola |

## Casos automatizados ejecutados

Todos los casos enumerados quedaron **superados** en la ejecución final 20/20.

| ID | Descripción | Resultado esperado | Estado |
|---|---|---|---|
| T-01 | Generación de series y décimos | 60 series y 600 décimos; 10 por serie | Superada |
| T-02 | Identificadores únicos y consistencia inicial | Sin duplicados ni errores de consistencia | Superada |
| T-03 | Asignación correcta | Décimo queda `available` con vendedor | Superada |
| T-04 | Prevención de doble asignación | Segunda asignación bloqueada | Superada |
| T-05 | Bloqueo por vendedor inactivo | Operación rechazada | Superada |
| T-06 | Rechazo de selección duplicada | Operación rechazada | Superada |
| T-07 | Bloqueo de venta sin asignación | Operación rechazada | Superada |
| T-08 | Registro de venta | Estado `sold`, operación e indicadores correctos | Superada |
| T-09 | Cálculo de importes | 23 € venta, 20 € nominal, 3 € recargo para un décimo | Superada |
| T-10 | Reversión de venta | Vuelve a `available` y vendidos vuelve a cero | Superada |
| T-11 | Bloqueo de reversión inválida | Operación rechazada | Superada |
| T-12 | Devolución | Estado `returned`, limpieza de asignación y trazabilidad | Superada |
| T-13 | Reasignación tras devolución | Estado `available` con nuevo vendedor | Superada |
| T-14 | Bloqueo de reasignación de vendido | Operación rechazada | Superada |
| T-15 | División entre cero | Porcentaje de vendedor sin asignaciones = 0 | Superada |
| T-16 | Métricas por vendedor | Contadores, porcentaje e importes coherentes | Superada |
| T-17 | Validación de importes de campaña | Rechaza venta distinta de base + recargo | Superada |
| T-18 | Bloqueo de desactivación con asignaciones | Operación rechazada | Superada |
| T-19 | Serialización/deserialización | JSON restaurado conserva consistencia | Superada |
| T-20 | Restauración de demo | Estado reseteado consistente y operación `reset` registrada | Superada |

## Comprobaciones funcionales ejecutadas

Además de las suites automáticas, se comprobó:

1. Todas las rutas principales.
2. Todos los enlaces internos del menú y breadcrumbs.
3. Botones de vender, revertir, devolver, asignar y reasignar.
4. Alta, edición, activación y desactivación de vendedores.
5. Edición validada de campaña.
6. Reinicio de demostración.
7. Persistencia tras recarga.
8. Índice y 20 lecciones del tutorial.
9. Las 10 demostraciones interactivas.
10. Estados vacíos y errores.
11. Responsive a 1440, 1024, 768 y 390 px.
12. Navegación por teclado y visibilidad del foco.
13. Consola del navegador sin errores.
14. Build de producción.

## Notas de entorno

- El entorno local usa Node 25.9.0; el CLI advierte que no es LTS. El workflow verifica con Node 22 LTS.
- Playwright cubre componentes integrados, formularios, rutas y LocalStorage real en Chromium.
- La auditoría axe-core complementa, pero no sustituye, una certificación humana de accesibilidad.
