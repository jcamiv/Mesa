# Guía para auditar accesibilidad web

## Objetivo y límites

Audita la página frente a WCAG 2.2, nivel AA, usando únicamente estas dos referencias:

- [WAI: Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/)
- [WAI: WCAG 2 at a Glance](https://www.w3.org/WAI/standards-guidelines/wcag/glance/)

Easy Checks ofrece una primera revisión, no una evaluación exhaustiva. El resumen de WCAG presenta pautas, no todos los criterios de éxito ni sus niveles. Por tanto, no declares que la página cumple WCAG 2.2 AA basándote solo en estas comprobaciones. En «criterio WCAG», indica el área y la pauta pertinente; no inventes números de criterios. Señala «comprobar a mano» cuando el código o una revisión automática no basten para confirmar el problema.

## Qué revisar

Revisa el HTML, los estilos y la página en el navegador. Comprueba los estados claro y oscuro; si una interacción o un estado no puede observarse, anótalo como pendiente de revisión manual.

- **Títulos y estructura:** el título de la página debe identificarla. Comprueba que los encabezados describan y organicen el contenido, y que este conserve su sentido al presentarse mediante tecnología asistiva.
- **Texto alternativo:** verifica que cada imagen tenga una alternativa que comunique su propósito; identifica las imágenes decorativas que no necesitan descripción.
- **Contraste:** revisa texto frente al fondo y elementos interactivos frente a su fondo en modo claro y oscuro. No des por válido un resultado si no puedes determinar los colores efectivos o el estado.
- **Foco y teclado:** recorre enlaces, controles y funciones con el teclado. Comprueba que se pueda operar todo, que el foco sea visible y que haya un enlace para saltar al contenido principal.
- **Formularios:** comprueba que los campos tengan etiquetas comprensibles y que los campos obligatorios estén identificados.
- **ARIA y tecnología asistiva:** comprueba que la información y la estructura puedan entenderse con tecnología asistiva y que las etiquetas y estados expuestos describan correctamente los controles. Si no puedes confirmarlo, pide una comprobación manual.
- **Idioma:** comprueba que la página identifique su idioma principal para que la tecnología asistiva pueda pronunciar el contenido correctamente.
- **Textos de enlaces:** comprueba que permitan entender el destino o propósito y ayuden a orientarse. Si hace falta el contexto visual para interpretarlos, marca el hallazgo para revisión manual.

Relaciona los hallazgos con las áreas que resumen las fuentes: **Perceptible**, **Operable**, **Comprensible** y **Robusto**. El nivel AA es el objetivo de la auditoría, no una conclusión que pueda inferirse de esta lista.

## Informe

Guarda un informe por página en `auditorias/auditoria-<página>.md`, reemplazando `<página>` por un nombre corto y legible. Registra problemas observados, no supuestos. Usa una fila por problema y exactamente una de estas opciones de fiabilidad: `seguro` o `comprobar a mano`.

| problema | dónde | criterio WCAG | gravedad | propuesta | fiabilidad |
|---|---|---|---|---|---|
| Descripción concreta del problema | Sección, elemento o ubicación | WCAG 2.2 AA — pauta o área pertinente | Alta, media o baja | Cambio sugerido, sin aplicarlo | seguro / comprobar a mano |

Al final, añade **Los 3 problemas más importantes**, ordenados por gravedad y por el efecto que tienen en el acceso al contenido o a las funciones. Si hay menos de tres problemas confirmados, no inventes otros: indícalo.

## Regla de solo lectura

La auditoría solo informa: **no modifiques archivos, código, contenido ni configuración**. Limítate a inspeccionar y entrega el informe.
