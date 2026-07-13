# Transportes Refrigerados AP — aprefrigerados.com

Sitio web (landing page) para **Transportes Refrigerados AP**: transporte con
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
│   ├── js/i18n.js          # Traducciones ES/EN y selector de idioma
│   ├── js/main.js          # Menú móvil, animaciones y formulario → WhatsApp
│   └── img/
│       ├── logo.png        # Logo oficial de AP (usado en header y footer)
│       ├── logo.svg        # Versión vectorial de respaldo del logo
│       ├── favicon.svg     # Ícono de la pestaña
│       ├── og-image.svg    # Imagen para redes sociales
│       └── fleet-1..3.jpg  # Fotos reales de la flota (sección "Nuestra flota")
├── email/                  # Firma de correo de marca + guía de alias rutas@/ventas@
│   ├── firma-william-soto.html
│   └── README.md
├── robots.txt              # SEO
├── sitemap.xml             # SEO
└── vercel.json             # Config de despliegue (headers y caché)
```

## Datos de contacto configurados

Ya están puestos los datos reales:

- **Teléfono / WhatsApp:** +52 341 150 8127
- **Correo:** administracion@aprefrigerados.com

El único texto genérico que puedes ajustar es la **ubicación** (actualmente
"Ciudad Guzmán, Jalisco"), en `index.html`, sección `#contacto`.
Si cambias de número, actualiza también la variable `WHATSAPP_NUMBER` en
`assets/js/main.js` (formato: `52` + 10 dígitos, sin espacios).

## Sitio bilingüe (español / inglés)

El sitio es **bilingüe**. En el header hay un selector **ES / EN** que cambia todo
el contenido al instante (incluye el título, la descripción SEO, el formulario y
el mensaje de WhatsApp). Además:

- **Recuerda** la preferencia del visitante (localStorage).
- **Detecta** el idioma del navegador en la primera visita: si está en inglés
  muestra inglés, en cualquier otro caso muestra español.

Los textos viven en **`assets/js/i18n.js`**, en el objeto `T` con dos bloques:
`es` y `en`. Cada texto tiene una clave (p. ej. `hero_subtitle`). Para cambiar una
frase, edita su valor en **ambos** idiomas. En el HTML, cada elemento traducible
lleva un atributo `data-i18n="clave"` (o `data-i18n-html`, `data-i18n-ph` para
campos con placeholder, `data-i18n-aria`).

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
