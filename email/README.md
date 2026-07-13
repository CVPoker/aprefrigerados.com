# Correos de Transportes Refrigerados AP

Esta carpeta contiene la **firma de correo** con formato de marca (logo + datos de
contacto) y la guía para crear un correo tipo `rutas@` o `ventas@` **sin pagar otro
usuario de Google Workspace**.

---

## 1) Firma de correo (pie de página)

Archivo: **`firma-william-soto.html`**

Es una firma con el logo oficial de AP, la paleta azul de la marca y los datos de
**William Soto — Coordinador Logístico**. El teléfono es clic-para-WhatsApp y el
correo es clic-para-escribir.

### Cómo instalarla en Gmail

1. Abre `firma-william-soto.html` en tu navegador (doble clic al archivo).
2. Haz clic dentro del recuadro de la firma y selecciona todo con **Ctrl + A**
   (Mac: **Cmd + A**), luego copia con **Ctrl + C** (**Cmd + C**).
3. En Gmail: **⚙️ (arriba a la derecha) → Ver toda la configuración → General**.
4. Baja hasta **Firma → Crear nueva**, ponle un nombre (p. ej. "AP – William") y
   **pega** con **Ctrl + V** (**Cmd + V**).
5. Abajo, en *"Valores predeterminados de la firma"*, selecciónala para
   **correos nuevos** y para **respuestas/reenvíos**.
6. Baja del todo y pulsa **Guardar cambios**.

> **Importante — el logo:** la firma usa el logo publicado en
> `https://aprefrigerados.com/assets/img/logo.png`. Para que la imagen se vea en
> todos los correos, el sitio debe estar publicado en ese dominio (Vercel + dominio
> `aprefrigerados.com`). Si el sitio aún no está en línea, el logo saldrá como
> recuadro roto: publícalo primero, o mientras tanto sube el `logo.png` a Google
> Drive (compartido "cualquiera con el enlace") o insértalo en Gmail con el botón
> **Insertar imagen** del editor de firma.

### Para otras personas (no solo William)

Duplica el archivo y cambia el nombre, el puesto y el teléfono. Todo lo editable
está claramente marcado dentro del bloque `<!-- INICIO DE LA FIRMA -->`.

---

## 2) Un correo `rutas@` o `ventas@` sin pagar otro usuario

En Google Workspace **no necesitas pagar una licencia nueva** para tener otra
dirección. Tienes dos caminos gratuitos; elige según quién debe recibir el correo.

### Opción A — Alias (recomendado si lo maneja una sola persona)

Un **alias** es una dirección extra que cae en el buzón de un usuario que **ya
pagas** (p. ej. `administracion@`). Cada usuario admite hasta **30 alias gratis**.
`rutas@aprefrigerados.com` llegaría al mismo Gmail de `administracion@`.

**Crear el alias** (necesitas ser administrador):

1. Entra a **admin.google.com** con la cuenta de administrador.
2. **Directorio → Usuarios →** abre el usuario `administracion@aprefrigerados.com`.
3. En **Información del usuario**, busca **Direcciones de correo alternativas
   (alias)** → **Añadir alias**.
4. Escribe `rutas` (o `ventas`) y elige el dominio `@aprefrigerados.com` → **Guardar**.
5. Espera unos minutos a que se active.

**Poder ENVIAR como `rutas@` desde Gmail** (para que las respuestas salgan con esa
dirección, no como `administracion@`):

1. En Gmail: **⚙️ → Ver toda la configuración → Cuentas e importación**.
2. En **"Enviar mensajes como"** → **Añadir otra dirección de correo**.
3. Nombre: `Rutas – Transportes Refrigerados AP`; correo:
   `rutas@aprefrigerados.com`. Deja marcada **"Tratar como un alias"** → siguiente
   y confirma. Al ser alias del mismo dominio, **no** pide servidor SMTP.
4. Ya podrás elegir el remitente `rutas@` en el campo **De** al redactar/responder.

> Puedes crear tanto `rutas@` como `ventas@` como alias del mismo buzón.

### Opción B — Grupo / buzón compartido (si lo atienden varias personas)

Un **Grupo de Google** también es **gratis** y funciona como buzón compartido:
`ventas@aprefrigerados.com` reenvía el correo a todos los miembros que elijas.

1. En **admin.google.com → Directorio → Grupos → Crear grupo**.
2. Nombre `Ventas`, correo `ventas@aprefrigerados.com`.
3. Añade como miembros a quienes deban recibirlo (p. ej. William y administración).
4. En **Configuración de acceso**, permite que reciba correo **externo**
   ("Público / cualquiera de internet puede publicar") para que clientes puedan
   escribir.

**Diferencia clave:**

| | Alias (Opción A) | Grupo (Opción B) |
|---|---|---|
| Costo | Gratis | Gratis |
| Lo recibe | 1 buzón existente | Varias personas |
| Responder como esa dirección | Sí (con "Enviar como") | Limitado / requiere config extra |
| Ideal para | 1 responsable (p. ej. William) | Un equipo / bandeja compartida |

**Recomendación:** para empezar, crea `rutas@` (o `ventas@`) como **alias** de
`administracion@` (Opción A). Es lo más rápido y cero costo. Si más adelante lo
atiende un equipo, migras a un **Grupo** (Opción B).
