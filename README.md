# Alexis Allendez — Portafolio

Web de una sola página para mostrar mis trabajos y servicios. HTML, CSS y JavaScript sin frameworks.

## Estructura

```
index.html                 página principal
css/
  variables.css            colores, tipografías y medidas
  reset.css                base común
  style.css                tipografía, botones y secciones
  components/
    header.css             cabecera y menú
    projects.css           sección Trabajos
    footer.css             pie y botón flotante de WhatsApp
    animations.css         entrada del hero y aparición al hacer scroll
js/
  main.js                  punto de entrada (importa los módulos)
  modules/
    config.js              número de WhatsApp
    whatsapp.js            links y formulario a WhatsApp
    navigation.js          menú en celular
    projects.js            pestañas de Trabajos
    animations.js          activa las animaciones (respeta "reducir movimiento")
assets/
  img/
    projects/              capturas de cada trabajo (.webp, 1280 px de ancho)
    icons/                 favicon (favicon.svg)
    profile/               foto personal (alexis.webp, 840×1050)
  fonts/  docs/  videos/
demos/                     demos ocultas para clientes (no se enlazan; ver Publicación)
  kimba-bosque/            propuesta de rediseño de Kimba Bosque
  sirenas/                 propuesta para Cabañas Las Sirenas
robots.txt  sitemap.xml    para buscadores (sin las demos)
vercel.json                redirige los links viejos /propuestas/ a /demos/
```

Los CSS se cargan en este orden desde `index.html`: variables → reset → style → components.

## Cómo verla

El JS usa módulos (`type="module"`), que no funcionan abriendo el archivo con doble clic.
Hay que servirla con un servidor local, por ejemplo:

```bash
npx http-server -p 5500 -c-1
```

y abrir http://localhost:5500. También sirve la extensión Live Server de VS Code.

## Publicación

El sitio se publica en Vercel desde la rama `main`, en https://alexisallendez.com.ar.
Si cambia el dominio, actualizar las URLs de `index.html` (canonical, Open Graph y datos estructurados),
`robots.txt`, `sitemap.xml` y la vista previa de cada demo en `demos/`.

Las demos no se enlazan desde el portafolio ni van en el sitemap, y llevan `noindex`:
solo se llega a ellas con el link, por ejemplo https://alexisallendez.com.ar/demos/kimba-bosque/.

## Agregar un trabajo

1. Guardar la captura en `assets/img/projects/` (ideal: WebP, 1280 px de ancho).
2. En `index.html`, sección `#trabajos`, copiar un `<li>` de la lista y un `<article class="case">`, y cambiar los `id` (`tab-…` / `caso-…`).
