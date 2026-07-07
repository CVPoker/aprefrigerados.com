# AP Transportes Refrigerados — aprefrigerados.com

Sitio web (landing page) para **AP Transportes Refrigerados**: transporte con
cadena de frío, cobertura nacional y transfer a Estados Unidos, monitoreo GPS y
de temperatura, botón de pánico y paro de emergencia.

Es un sitio **estático** (HTML, CSS y JavaScript, sin dependencias ni proceso de
compilación). Se puede publicar en cualquier hosting estático (Vercel, Netlify,
GitHub Pages, etc.).

## Estructura

```
.
├── index.html              # Página principal (todas las secciones)
├── assets/
│   ├── css/styles.css      # Estilos (paleta basada en el azul del logo)
│   ├── js/main.js          # Menú móvil, animaciones y formulario → WhatsApp
│   └── img/
│       ├── logo.svg        # Logo (versión vectorial de referencia)
│       ├── favicon.svg     # Ícono de la pestaña
│       └── og-image.svg    # Imagen para redes sociales
├── robots.txt              # SEO
├── sitemap.xml             # SEO
└── vercel.json             # Config de despliegue (headers y caché)
```

## Personalización rápida (importante)

Reemplaza los datos de ejemplo por los reales. Búscalos por el comentario `TODO`:

1. **Número de WhatsApp** — en `assets/js/main.js`, variable `WHATSAPP_NUMBER`
   (formato internacional solo con dígitos, ej. México: `52` + 10 dígitos).
2. **Teléfono, correo y ubicación** — en `index.html`, sección `#contacto` y el
   footer (etiquetas `tel:`, `mailto:` y el texto de ubicación).
3. **Cifras** (años, unidades, % entregas, estados) — en `index.html`, sección
   `.stats` (atributos `data-count`).
4. **Logo oficial** — ver la nota abajo.

### Reemplazar el logo por el archivo oficial

`assets/img/logo.svg` es una **recreación vectorial** del logo para que el sitio
se vea completo. Para usar el logo original en alta resolución:

- **Opción A (recomendada):** exporta el logo como **SVG** desde el programa de
  diseño y guárdalo como `assets/img/logo.svg` (reemplazando el actual). El SVG
  escala perfecto en cualquier pantalla.
- **Opción B:** guarda el logo como `assets/img/logo.png` (fondo transparente,
  ~400 px de alto) y cambia en `index.html` las dos referencias
  `assets/img/logo.svg` por `assets/img/logo.png`.

> El footer usa un filtro CSS (`brightness(0) invert(1)`) que vuelve blanco el
> logo sobre el fondo oscuro. Funciona mejor con un logo de un solo color y fondo
> transparente. Si tu logo es a color, crea una versión blanca aparte
> (`logo-white.svg`) y cámbiala en la clase `.footer__logo`.

## Ver el sitio localmente

Abre `index.html` en el navegador, o levanta un servidor simple:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Publicar en Vercel

- **Desde la web:** importa este repositorio en Vercel. No requiere configuración
  (framework: *Other*); se sirve como estático.
- **Desde la terminal:** `npm i -g vercel && vercel` en la raíz del proyecto.

Luego apunta el dominio **aprefrigerados.com** al proyecto en Vercel.

## Notas

- El formulario de cotización no usa backend: arma un mensaje y abre **WhatsApp**
  con los datos listos para enviar. Si más adelante quieres recibir los envíos por
  correo o guardarlos en una base de datos, se puede conectar un servicio (por
  ejemplo Formspree, o un endpoint propio).
