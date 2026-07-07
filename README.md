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
│       ├── logo.png        # Logo oficial de AP (usado en header y footer)
│       ├── logo.svg        # Versión vectorial de respaldo del logo
│       ├── favicon.svg     # Ícono de la pestaña
│       └── og-image.svg    # Imagen para redes sociales
├── robots.txt              # SEO
├── sitemap.xml             # SEO
└── vercel.json             # Config de despliegue (headers y caché)
```

## Datos de contacto configurados

Ya están puestos los datos reales:

- **Teléfono / WhatsApp:** +52 341 150 8127
- **Correo:** administracion@aprefrigerados.com

El único texto genérico que puedes ajustar es la **ubicación** (actualmente
"México · Cobertura nacional"), en `index.html`, sección `#contacto` y el footer.
Si cambias de número, actualiza también la variable `WHATSAPP_NUMBER` en
`assets/js/main.js` (formato: `52` + 10 dígitos, sin espacios).

### Sobre el logo

El logo oficial (`assets/img/logo.png`) se usa en el header y en el footer (sobre
una placa blanca para conservar el color). Si más adelante tienes una versión en
**SVG**, guárdala y cambia las dos referencias `assets/img/logo.png` de
`index.html` por el nuevo archivo para que escale perfecto en cualquier pantalla.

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
