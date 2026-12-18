# Incidencias conocidas y limitaciones reales

## Estado final

No quedan errores funcionales conocidos ni bloqueos de entrega. Las listas históricas de esta sección se consideran resueltas por la migración a Angular 21, las suites Playwright/axe-core y la publicación autorizada. Permanecen únicamente las limitaciones deliberadas indicadas más abajo.

## Comprobaciones resueltas

1. **Node LTS.** CI y Pages usan Node 22; la máquina local usa Node 25 solo para validación adicional.
2. **Toolchain.** Angular se migró oficialmente de 19 a 21. Las alertas restantes de `npm audit` son transitivas de herramientas de desarrollo y no forman parte del bundle estático publicado.
3. **Cobertura.** 20 unitarias, 14 E2E y 11 auditorías WCAG superadas.
4. **Accesibilidad.** Axe-core WCAG 2.2 A/AA sin infracciones en once vistas.
5. **Publicación.** Repositorio y Pages definitivos autorizados.

## Limitaciones funcionales

- La aplicación usa LocalStorage; no hay sincronización entre usuarios.
- No existe autenticación ni autorización real.
- El portal del vendedor es una simulación sin control de acceso.
- Las operaciones son ficticias y no representan ventas reales.
- La campaña es única; no hay gestión multicampaña.
- Las asignaciones históricas no implementan cierre complejo de asignaciones anteriores; la trazabilidad principal se conserva mediante operaciones.
- No existe exportación de datos.
- Las pruebas E2E cubren los flujos académicos principales, no todos los escenarios combinatorios posibles.

## Limitaciones visuales y de accesibilidad

- La identidad gráfica es académica y no representa un distintivo oficial de la Hermandad.
- La auditoría axe-core no equivale a una certificación formal de accesibilidad.
- Navegación por teclado, foco, contraste y responsive se verificaron en ejecución.

## Riesgos técnicos residuales

- El build estricto de Angular 21 no detecta errores de templates.
- `bootstrap-icons` puede incrementar el tamaño inicial si se importa completo.
- GitHub Pages usa hash routing y no requiere `404.html` para rutas internas.
- El lockfile debe revisarse para evitar URLs internas o configuraciones no portables si se instala desde un mirror.

## Pendiente de validación humana

- Revisión académica del contenido del tutorial.
- Corrección de estilo y adaptación a la voz del estudiante.
- Validación de comandos y versiones.
- Capturas definitivas.
- Memoria personalizada y convertida a PDF.
- Comprobación de que no se copian recursos protegidos ni datos reales.
