# Auditoría de accesibilidad: webentrega-1.html

Revisión del HTML y CSS, con inspección en navegador en modo claro y oscuro y navegación con teclado. Es una revisión inicial: las referencias usadas resumen pautas y no bastan para declarar conformidad WCAG 2.2 AA ni para verificar umbrales de contraste.

| problema | dónde | criterio WCAG | gravedad | propuesta | fiabilidad |
|---|---|---|---|---|---|
| En modo oscuro, el foco de los enlaces del menú no se distingue: el contorno y el fondo son ambos oscuros. | Navegación superior, enlaces `.site-header__link` al usar el teclado. | WCAG 2.2 AA — Operable: teclado y foco visible. | Alta | Ajustar el indicador de foco para que contraste con el enlace y el fondo en ambos modos. | seguro |
| En modo claro, la pista blanca del control de tema no se distingue del fondo blanco; conviene comprobar que el componente se perciba claramente en los dos modos. No se confirma un incumplimiento de contraste. | Control `.theme-toggle__input` y su pista, modo claro y oscuro. | WCAG 2.2 AA — Perceptible: contraste de componentes interactivos. | Media | Comprobar manualmente el contraste y la visibilidad del control en ambos modos. | comprobar a mano |
| «Contact us» se repite en dos enlaces con destinos distintos: el menú lleva a la sección de contacto y el botón abre otra página. En una lista de enlaces podría no quedar claro cuál lleva al formulario. | Menú superior y botón de la sección de contacto. | WCAG 2.2 AA — Operable: navegación y orientación. | Baja | Comprobar manualmente la claridad de ambos enlaces fuera de su contexto visual; si hace falta, distinguir sus textos. | comprobar a mano |

## Los 3 problemas más importantes

1. **Confirmado — foco del menú en modo oscuro:** no se distingue visualmente al navegar con teclado.
2. **Pendiente de comprobación — control de tema:** revisar que se perciba con claridad en modo claro y oscuro.
3. **Pendiente de comprobación — enlaces «Contact us»:** confirmar que sus destinos distintos se entiendan al navegar por una lista de enlaces.

Solo el primer problema está confirmado; los otros dos son comprobaciones pendientes, no incumplimientos constatados.

## Otras comprobaciones

- El título de página, el idioma (`en`), el único `<h1>`, el orden de encabezados y los textos alternativos están presentes y son descriptivos.
- El enlace para saltar al contenido aparece primero en la navegación con teclado y se muestra al recibir el foco.
- El control de tema se expone como switch con nombre accesible y muestra un indicador de foco al recibirlo.
- Esta página no contiene formularios. No se observó otro problema confirmado con ARIA ni con el uso del teclado.
