# Memoria académica — Versión final editable

> **Declaración:** documento preparado con asistencia de IA y validado técnicamente. El estudiante debe realizar la lectura personal final exigida por las normas académicas.

---

## 1. Portada

**Título:** Desarrollo de un sistema de gestión de lotería mediante Angular: tutorial práctico de un framework frontend

**Asignatura:** Desarrollo de Aplicaciones en Red

**Titulación:** Grado en Ingeniería Informática

**Universidad:** Universidad Internacional de La Rioja (UNIR)

**Estudiante:** David Gómez-Monedero González

**Fecha:** 14 de diciembre de 2026

**Repositorio:** https://github.com/dgmgz/sanjuanlottery

**Aplicación publicada:** https://dgmgz.github.io/sanjuanlottery/

---

## 2. Introducción y objetivos

La actividad consiste en investigar y explicar un framework de desarrollo frontend mediante un tutorial navegable y una aplicación de ejemplo. El framework seleccionado ha sido Angular, y ambos elementos se han integrado en una única aplicación web.

El caso práctico elegido nace de un entorno cercano: la campaña de lotería de Navidad vinculada a la Cofradía de San Juan Evangelista de Ocaña. No se trata de aplicar Angular a un ejemplo genérico, sino de explorar cómo una herramienta sencilla podría ayudar a ordenar una actividad comunitaria en la que participan personas, comercios y colaboradores durante varias semanas. La aplicación no se conecta con sistemas reales ni reproduce el funcionamiento interno exacto de la Cofradía; todos los vendedores, operaciones e importes acumulados son ficticios.

Los objetivos del proyecto son:

1. Explicar qué es Angular, para qué sirve y cómo se utiliza.
2. Documentar la instalación, ejecución y compilación de una aplicación Angular.
3. Mostrar una progresión desde un Hello World hasta una aplicación estructurada.
4. Implementar un caso funcional con componentes, servicios, formularios, routing, Signals, JSON y persistencia local.
5. Relacionar cada explicación teórica con código real del proyecto.
6. Publicar y verificar el proyecto en GitHub y GitHub Pages.

---

## 3. Contexto y motivación

San Juan Evangelista forma parte de la identidad de Ocaña desde hace más de tres siglos. La Cofradía es heredera de la antigua Hermandad de Pajes de San Juan Apóstol y Evangelista, cuyas constituciones fueron aprobadas en 1714, y fue rehabilitada en 1946 después de la pérdida de sus enseres durante la guerra. Tiene su sede canónica en la iglesia de Santa María, acompaña al titular en la mañana del Viernes Santo y mantiene como señas visuales el grana y el blanco. También desarrolla actividades de convivencia, asistencia y caridad. Esa continuidad histórica hace que el proyecto no parta solo de una organización, sino de una comunidad local reconocible, la de los «sanjuanitos», sostenida por el trabajo compartido de distintas generaciones.

La lotería de Navidad encaja especialmente bien en este contexto. Además de contribuir a la financiación de actividades, acerca la Cofradía a hermanos, familias, vecinos y establecimientos colaboradores. Detrás de cada décimo hay una relación de confianza: alguien lo recibe para ofrecerlo, otra persona confirma la venta y, al terminar la campaña, hay que saber con claridad qué se ha vendido, qué sigue disponible y qué debe devolverse o reasignarse.

Ahí aparece el problema que inspira la aplicación. Una campaña puede reunir muchas series, cientos de décimos y varios puntos de distribución. Cuando la información se reparte entre anotaciones, mensajes o listados separados, resulta más difícil contestar preguntas muy sencillas: quién tiene cada décimo, cuántos quedan por vender, qué vendedor ha realizado una devolución o si una venta ya fue registrada. Una corrección tardía también puede alterar los totales y obliga a reconstruir lo ocurrido. El riesgo no está únicamente en equivocarse en una cifra, sino en perder tiempo revisando datos, duplicar una asignación o no disponer de una visión común cuando la campaña entra en sus últimos días.

El prototipo convierte ese flujo en un recorrido único y comprensible. Cada décimo pasa por estados controlados: sin asignar, disponible, vendido o devuelto. La aplicación permite asignarlo a un vendedor, registrar o revertir la venta, devolverlo, reasignarlo y conservar un historial de cada cambio. El panel calcula los totales desde el estado real de los décimos, de modo que no sea necesario mantener contadores paralelos. El objetivo no es sustituir el trato personal que da sentido a la campaña, sino reducir la carga de control para dedicar más tiempo a las personas y menos a comprobar listas.

La motivación académica no ha sido construir un producto comercial ni afirmar que estos problemas describen exactamente el procedimiento actual de la Cofradía. Se ha creado una simulación segura que traduce necesidades plausibles de organización en reglas verificables y, al mismo tiempo, permite demostrar el aprendizaje de Angular mediante un caso con significado personal. El dominio permite explicar de forma natural:

- Modelado de entidades con TypeScript.
- Componentes reutilizables.
- Estado compartido entre pantallas.
- Formularios validados.
- Navegación entre vistas.
- Persistencia tras recargar.
- Actualización automática de indicadores.
- Pruebas de reglas críticas.

El resultado debe entenderse como una simulación educativa independiente y no como una plataforma real de venta. Aun así, el caso aporta una dirección clara: una futura versión autorizada podría incorporar usuarios, almacenamiento seguro, copias de respaldo y controles de protección de datos, conservando la sencillez necesaria para que cualquier colaborador pueda utilizarla.

---

## 4. Justificación tecnológica

Angular es un framework frontend basado en TypeScript que proporciona una arquitectura integrada para construir aplicaciones SPA. Entre sus capacidades se encuentran componentes, plantillas declarativas, inyección de dependencias, routing, formularios reactivos, cliente HTTP, tooling de compilación y soporte moderno de reactividad mediante Signals.

Se ha elegido Angular por las siguientes razones:

- Ofrece convenciones claras y una arquitectura completa.
- Facilita el uso de TypeScript estricto.
- Integra soluciones oficiales para routing, formularios y HTTP.
- Permite explicar una aplicación completa sin depender de múltiples librerías de terceros.
- Es una tecnología habitual en aplicaciones empresariales.
- Su enfoque basado en componentes favorece la reutilización y mantenibilidad.

Frente a React, Angular reduce el número de decisiones externas necesarias porque incorpora más funcionalidades oficiales. Frente a Vue, presenta una curva inicial más exigente, pero una estructura especialmente clara para proyectos tipados y equipos que valoran convenciones. Flutter Web no se ajusta igualmente al objetivo de trabajar tecnologías web estándar.

---

## 5. Arquitectura y diseño

La aplicación se ha organizado como una SPA Angular con dos áreas integradas:

1. **Aplicación de gestión:** campaña, vendedores, series, asignaciones, ventas, devoluciones, portal e historial.
2. **Tutorial:** índice, capítulos, ejemplos de código y demostraciones interactivas.

La arquitectura distingue tres niveles principales:

- **Motor de dominio:** funciones TypeScript puras en `lottery-engine.ts` para generación, asignación, ventas, devoluciones, métricas y validación.
- **Store Angular:** `LotteryStoreService`, que utiliza Signals, computed, HttpClient y LocalStorage.
- **Presentación:** componentes standalone y pantallas agrupadas por funcionalidad.

Los indicadores no se almacenan como valores independientes. Se calculan a partir del estado real de los décimos, lo que evita inconsistencias. Las operaciones relevantes quedan registradas en un historial para mantener trazabilidad.

El sistema visual utiliza Bootstrap 5 como base responsive y una identidad académica propia inspirada en los colores grana y blanco asociados a San Juan Evangelista de Ocaña, con dorado discreto como acento. No reproduce ni pretende sustituir ningún distintivo oficial de la Hermandad.

---

## 6. Desarrollo de la aplicación

La aplicación implementa una campaña ficticia de Lotería de Navidad 2026 con el número 85812, 60 series y 10 décimos por serie. Los vendedores son personajes o entidades inventadas. Las funcionalidades desarrolladas en código son:

- Panel con indicadores dinámicos.
- Consulta y edición validada de campaña.
- Listado, búsqueda, filtrado, ordenación y edición de vendedores.
- Consulta de series y fracciones.
- Selección y asignación de décimos.
- Registro y reversión de ventas simuladas.
- Devolución y reasignación de décimos.
- Portal simplificado de vendedor sin autenticación.
- Historial de operaciones.
- Persistencia en LocalStorage.
- Reinicio de datos de demostración.

Las reglas críticas impiden vender décimos no asignados, asignar dos veces un mismo décimo, reasignar ventas sin revertirlas o desactivar vendedores con décimos asignados.

---

## 7. Organización del tutorial

El tutorial se encuentra integrado en la propia aplicación y consta de 20 capítulos progresivos. Comienza con la justificación, prerrequisitos e instalación; continúa con Hello World, estructura del proyecto, TypeScript, componentes, binding, templates, comunicación, servicios, Signals, routing, formularios, datos JSON, persistencia, accesibilidad, testing y compilación; finaliza con conclusiones.

Cada lección incluye, según corresponda:

- Nivel y duración estimada.
- Objetivos y prerrequisitos.
- Explicación conceptual.
- Aplicación concreta al proyecto San Juan.
- Ejemplo de código.
- Profundización guiada.
- Comprobación esperada.
- Errores habituales.
- Referencias.
- Navegación anterior y siguiente.

También se han implementado once demostraciones interactivas: componentes, binding/eventos, control de flujo, comunicación, servicios, Signals, routing, formularios reactivos, JSON, persistencia y responsive/accesibilidad. Estas demos están aisladas cuando es necesario para no alterar accidentalmente los datos principales.

El contenido educativo supera 5.000 palabras en los cuerpos de las lecciones, sin contar todos los ejemplos de código. La calidad pedagógica debe ser revisada por el estudiante antes de la entrega.

---

## 8. Pruebas y preparación del despliegue

Se ha preparado una suite de pruebas con Vitest para reglas críticas del dominio: generación de series, identificadores únicos, asignación, prevención de doble asignación, venta, reversión, devolución, reasignación, bloqueo de operaciones inválidas, cálculo de métricas, serialización y reinicio.

La revisión posterior migró el proyecto a Angular 21, generó `package-lock.json`, verificó `npm ci`, ejecutó 20 pruebas Vitest, 14 E2E Playwright y 11 auditorías axe-core WCAG 2.2 A/AA, y completó el build de producción. En navegador se comprobaron edición de campaña, vendedores, asignación, venta, reversión, devolución, reasignación, portal, historial y persistencia, sin errores de consola. El panel se revisó en cinco anchos y se regeneraron 14 capturas reales.

Para GitHub Pages se aplicó hash routing y un workflow que usa Node 22, pruebas y build bajo la subruta real. El repositorio y la aplicación pública se verificaron en las URL indicadas en la portada.

---

## 9. Cumplimiento de la rúbrica y declaración de uso de IA

La matriz completa de trazabilidad se encuentra en `RUBRIC_TRACEABILITY.md`. De forma resumida:

- **C1:** el tutorial cubre todas las secciones oficiales mediante 20 capítulos.
- **C2:** la aplicación de ejemplo implementa un caso de gestión amplio.
- **C3:** el alcance abarca instalación, uso, arquitectura, calidad y despliegue.
- **C4:** las explicaciones se conectan con código y demostraciones reales.
- **C5:** se incluye documentación técnica, académica y de traspaso.

La verificación técnica no determina por sí sola la calificación académica; la valoración corresponde al profesorado y permanece la lectura personal del estudiante.

Se utilizaron asistentes de IA como apoyo en la estructuración inicial, el desarrollo y la revisión técnica. El estudiante definió el tema, el alcance y las decisiones finales, y conserva la responsabilidad de revisar y defender el trabajo. La declaración completa está en `AI_USAGE.md`.

---

## 10. Conclusiones, referencias y enlaces

El proyecto demuestra cómo Angular permite construir una aplicación frontend completa sin backend, utilizando componentes, servicios, formularios, routing, reactividad y persistencia local. El caso de lotería aporta un dominio comprensible y suficientemente rico para explicar conceptos reales en lugar de ejemplos aislados.

Entre las ventajas observadas se encuentran la estructura clara, el tipado, la reutilización y el tooling integrado. Entre las limitaciones se encuentran la curva inicial de aprendizaje, la verbosidad de algunas configuraciones y la necesidad de comprender varios conceptos antes de obtener una aplicación completa.

El resultado está verificado localmente y publicado como aplicación y tutorial. La memoria final se ha maquetado en un PDF A4 de nueve páginas. Solo permanece la lectura personal del estudiante antes de entregar.

### Referencias bibliográficas

- Angular. Documentación oficial: https://angular.dev/
- TypeScript. Documentación oficial: https://www.typescriptlang.org/docs/
- Node.js. Documentación oficial: https://nodejs.org/docs/latest/api/
- npm. Documentación oficial: https://docs.npmjs.com/
- Bootstrap. Documentación oficial: https://getbootstrap.com/docs/5.3/getting-started/introduction/
- GitHub Pages. Documentación oficial: https://docs.github.com/es/pages
- MDN Web Docs: https://developer.mozilla.org/es/docs/Web
- Junta de Cofradías de Ocaña. «San Juan Evangelista»: https://www.juntadecofradiasocana.com/portfolio/san-juan-evangelista/

### Enlaces finales

- Repositorio: https://github.com/dgmgz/sanjuanlottery
- Aplicación: https://dgmgz.github.io/sanjuanlottery/

### Capturas definitivas

Las catorce capturas reales están incluidas en `docs/screenshots/` y se regeneran con `npm run screenshots`.

### Validación personal del estudiante

Antes de entregar, el estudiante debe realizar una última lectura personal para confirmar que la memoria refleja su comprensión y criterio académico.
