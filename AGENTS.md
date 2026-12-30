# Reglas del proyecto

## Página Meal Sharing

- El encabezado debe incluir la marca “Mesa — Meal Sharing” y enlaces a las secciones.
- Asegura que la navegación funcione con teclado y que los enlaces tengan estados de foco visibles. Añade texto alternativo descriptivo a imágenes informativas y `alt=""` a las decorativas.

## Alcance y estructura

- Este proyecto contiene ejercicios estáticos de HTML y CSS. No introduzcas frameworks, dependencias ni herramientas de build salvo que se solicite. El JavaScript solo se añade cuando se pide y va en `js/`.
- Mantén las rutas a páginas y recursos relativas a cada HTML. Las imágenes del proyecto están en `img/`.
- En la página Mesa-MealSharing, conserva el orden de carga: `css/tokens.css` antes de `css/styles.css`.
- En `styleguide.css`, todos los estilos deben comenzar con el prefijo `.sg-` para indicar que son exclusivos de la guía de estilos.

## HTML

- HTML semántico: cada página tiene un único `<h1>` y los encabezados siguen el orden.
- Sin `div` innecesarios: usa un contenedor solo si lo necesita el layout.
- Mantén el idioma declarado en cada documento acorde con su contenido.
- Usa estructura semántica y conserva la configuración de codificación y viewport.
- Siempre que crées una página nueva, añade encabezado y footer
- todas las páginas deben incluir el botton de ligth y dark mode presente en webentrega-1.html
- Todas las paginas exepto `webentrega-1.html` deben tener en la seccion donde se encuentra el `<h1>` `id="top"` el estilo `section-title`

## CSS

- Todas las paginas de estilos exepto `styles.css` deben inlcuir un `main class` que tenga un `margin-top: var(--space-main-top)` para darle la misma distancia a el espacio de navegacion en todas las paginas.
- Usa solo los tokens de `css/tokens.css`. Si falta un valor, no lo inventes: propónmelo.
- Mobile-first: estilos base para móvil y `@media (width >= 48rem)` y `(width >= 64rem)`.
- Maqueta con flex o grid. Nada de `position: absolute` para colocar contenido.
- No copies las medidas del diseño en porcentajes ni en `vw`: el diseño es una referencia, no un plano al píxel.
- Ningún texto por debajo de `--text-xs`.
- La convención de nombres CSS del proyecto es BEM: `bloque`, `bloque__elemento` y modificadores como `bloque--modificador` o `bloque__elemento--modificador`.
- Mantén los nombres de bloques, elementos y modificadores en kebab-case y sigue los patrones existentes.
- En las páginas que comparten el sistema visual, escribe los estilos en `css/styles.css` y carga `css/tokens.css` antes. Reutiliza sus propiedades personalizadas para colores, tipografía, espaciado y layout.
- Si hace falta un valor de diseño compartido que no exista, no debes crearlos. Preguntar primero.
- Crear modo enfoque en todas las paginas y skip link.

- Las transiciones y animaciones usan solo los tokens de movimiento de `css/tokens.css` (`--duration-*` y `--ease-*`). No escribas duraciones ni curvas sueltas.
- Anima solo `transform`, `opacity` y colores.
- Todo movimiento (transición o animación) incluye su regla `@media (prefers-reduced-motion: reduce)`.
- Los componentes interactivos definen `:hover`, `:focus-visible`, `:active` y `:disabled` cuando corresponda, y conservan el foco visible.

## JavaScript

- Solo se escribe JavaScript cuando se solicita. Va en un archivo dentro de `js/` y se carga con `defer`; sin librerías.
- El JavaScript decide cuándo cambia un estado; el CSS decide cómo se ve. Cambia clases y atributos (`classList`, `disabled`) y no escribe estilos en línea.
- Si algo se puede resolver solo con CSS, resuélvelo con CSS.
- Las clases de estado siguen BEM, por ejemplo `form__button--loading`.

## Estados y feedback

- Los estados de carga, éxito y error usan los tokens `--color-success` y `--color-error` de `css/tokens.css`. Si falta otro color de estado, pregunta antes de crearlo.
- El color nunca es la única señal: añade texto, borde o icono.
- El mensaje de error va junto al campo al que se refiere. La confirmación se anuncia a lectores de pantalla.
- Un mensaje a la vez por acción; usa la misma duración y curva en todas las respuestas del proyecto.

## Formularios

- Cada campo tiene un `<label>` visible asociado con `for` e `id` y `name` del `<input>` en cada caso; el placeholder nunca sustituye a la etiqueta.
- Usa el `type` y el `autocomplete` correctos y la validación nativa (`required`, `type`, `min`, `max`, `pattern`) antes de escribir JavaScript.
- Los textos de ayuda van bajo el campo y se asocian con `aria-describedby`. Los mensajes de error van junto al campo.
- Un mensaje de error dice qué pasó y cómo corregirlo; nunca usa solo color.
- Se avisa al salir del campo o al enviar, no mientras la persona escribe.
- No borres lo que la persona ha escrito cuando hay un error.

## Envío y respuestas

- Durante el envío, el botón queda deshabilitado, cambia su texto y el formulario no se puede enviar dos veces.
- Si el envío falla, se conserva lo escrito y se muestra un mensaje de error con una acción para reintentar.
- Si el envío funciona, se confirma con un mensaje de texto visible que se anuncia a lectores de pantalla con una región `aria-live`.
- Si hay errores de validación, el foco va al primer campo con error y JavaScript asocia el mensaje al campo (`aria-invalid` y `aria-describedby`).
- El servidor es simulado: no se envían datos reales.

## Validación

- No hay una configuración de build o pruebas automatizadas en este directorio. Tras los cambios, comprueba las rutas de recursos y revisa la página afectada en un navegador.
