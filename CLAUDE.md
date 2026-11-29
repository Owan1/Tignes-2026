# Notas del proyecto para Claude Code

Web estática del viaje a Tignes 2026 de un grupo de 22 amigos. Sin frameworks, sin build, sin npm.

## Reglas
- El contenido vive en `data/viaje.js` (objeto `window.VIAJE`). Cambios de gente, coches, pisos, menú o compra van ahí, no en el HTML.
- `js/app.js` pinta las secciones con `textContent` (nunca `innerHTML` con datos).
- `data/viaje.js` se carga como script (no `fetch`) para que la web funcione abriendo el archivo directamente.
- Diseño en `css/styles.css`: fondo noche `#0A0F1C`, degradado `--grad` (rojo → naranja → ámbar), tipografías Unbounded (titulares) e Inter (texto).
- Respeta `prefers-reduced-motion`: toda animación nueva debe desactivarse ahí.
- Web pública: solo nombres de pila (los nombres repetidos, con el apellido entero para distinguirlos, decidido por el grupo), nada de DNI, otros apellidos, datos de salud con nombre ni enlaces de pago. Excepción: el enlace al Tricount del viaje (`tricount` en `data/viaje.js`), decidido por el grupo.
- Textos en español.

## Probar
Abrir `index.html` en el navegador y revisar a 1440 px y a 390 px de ancho.
