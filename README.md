# Tignes 2026

Web del viaje de esquí a Tignes (4–8 de diciembre de 2026): cuenta atrás a pantalla completa, grupo, coches, ubicación, pisos, comidas y lista de la compra.

Es una web estática sin dependencias ni paso de compilación: HTML, CSS y JavaScript puros.

## Estructura

```
index.html          Estructura de la página y textos fijos (titulares, mapa)
css/styles.css      Todo el diseño
js/app.js           Cuenta atrás, nieve, animaciones y pintado de las secciones
data/viaje.js       TODO el contenido del viaje: gente, coches, pisos, menú, compra
img/                Fotos de los alojamientos
.github/workflows/  Publicación automática en GitHub Pages
```

## Cambiar contenido

Casi todo se cambia en `data/viaje.js`:

- `fechas.salida`: hora objetivo de la cuenta atrás.
- `coches`: olas, coches, horas y pasajeros.
- `pisos`: quién duerme en cada piso y sus fotos.
- `comidas`, `desayuno`, `compra`: menú y lista de la compra.

Los titulares grandes y el mapa están en `index.html`.

## Verlo en local

Abre `index.html` con doble clic: funciona sin servidor.

## Publicar

1. Crea un repositorio en GitHub y sube este proyecto a la rama `main`.
2. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
3. Cada `push` a `main` publica la web en `https://<usuario>.github.io/<repositorio>/`.

## Privacidad

La web es pública para quien tenga el enlace. Por eso usa solo nombres de pila (los que se repiten llevan el apellido para distinguirlos) y no dice a quién corresponde cada dieta. Sí enlaza el Tricount del viaje: quien tenga el enlace de la web puede entrar en él, así que no lo compartas fuera del grupo. Tiene `noindex` para que no salga en buscadores.
