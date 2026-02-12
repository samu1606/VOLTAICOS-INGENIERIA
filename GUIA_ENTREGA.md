# Guía de Entrega y Despliegue: Voltaicos Ingeniería

Esta guía te ayudará a poner el sitio web en producción de forma gratuita, rápida y profesional.

## 1. Configuración del Formulario (Web3Forms)
Para que el formulario de la página envíe correos directamente, necesitas una **Access Key**:
1. Entra a [web3forms.com](https://web3forms.com/).
2. Pon tu correo (donde quieres recibir los mensajes del cliente).
3. Recibirás una `access_key` en tu email.
4. Abre `index.html`, busca `YOUR_ACCESS_KEY_HERE` y pega tu clave allí.

## 2. Despliegue en Cloudflare Pages (¡Gratis!)
Cloudflare es la mejor opción por su velocidad (CDN) y SSL (HTTPS) automático. **Si aún no tienes dominio, Cloudflare te dará uno gratis tipo `voltaicos-ingenieria.pages.dev`**. Esto es perfecto para que el cliente lo vea antes del lanzamiento oficial.

1. Crea una cuenta en [dash.cloudflare.com](https://dash.cloudflare.com/).
2. Ve a **Workers & Pages** -> **Create application** -> **Pages** -> **Upload assets**.
3. Ponle un nombre al proyecto: `voltaicos-ingenieria`.
4. Sube una carpeta comprimida (ZIP) que contenga todos los archivos de este proyecto (incluyendo la carpeta `favicon`).
5. Dale a **Deploy**.

## 3. Conectar tu Dominio (DonWeb)
Para que `voltaicosingenieria.com` funcione y tengas correo corporativo gratis, usaremos Cloudflare como el panel de control:

1. **En Cloudflare:**
   - Ve a **Websites** -> **Add a site** -> Escribe `voltaicosingenieria.com`.
   - Selecciona el plan **Free** (abajo del todo).
   - Cloudflare te dará dos "Nameservers" (ej: `vera.ns.cloudflare.com` y `todd.ns.cloudflare.com`).
2. **En DonWeb:**
   - Entra a tu cuenta, busca el dominio y selecciona **"Cambiar DNS"** o **"Delegación"**.
   - Borra los que tenga y pega los dos que te dio Cloudflare.
   - *Nota:* El cambio puede tardar de 1 a 24 horas en propagarse.

## 4. Correo Corporativo Profesional (¡Gratis!)
Ahora que no tienes correo, vamos a crear `info@voltaicosingenieria.com` sin pagar nada:

1. En el dashboard de Cloudflare de tu dominio, ve a **Email** -> **Email Routing**.
2. Dale a **Enable Email Routing**. Cloudflare te pedirá añadir unos registros DNS, dale a "Add records automatically".
3. Crea una **Routing Rule**:
   - **Custom address**: `info` (esto crea info@voltaicosingenieria.com)
   - **Destination address**: Tu Gmail personal.
4. **Verificación:** Recibirás un correo en tu Gmail para confirmar la redirección.

> [!TIP]
> **Para responder:** Puedes configurar tu Gmail personal ("Configuración -> Cuentas e Importación") para que cuando respondas, el destinatario vea que el correo viene de `info@voltaicosingenieria.com`. Es totalmente profesional y gratuito.

## 5. Check Final de Calidad
- [ ] ¿Cambié la `access_key` en `index.html`?
- [ ] ¿Probé la página en el celular?
- [ ] ¿El botón de WhatsApp abre el chat con el número 3207299691?
- [ ] ¿Funciona el enlace `/portafolio`? (Debería cargar el portafolio ejecutivo).

---
*Preparado para el éxito de Voltaicos Ingeniería.*
