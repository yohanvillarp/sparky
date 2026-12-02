# Despliegue gratuito de Sparky en producción (Render Free)

Sparky está configurado para desplegarse como **un único servicio Node.js 24 con Docker** que sirve la aplicación web compilada (`apps/web/dist`), la puerta de acceso privada de 2 claves y el servidor de control remoto Socket.IO sobre **HTTPS**.

## 1. Roles y claves de acceso

| Variable de entorno | Rol | Permisos |
|---|---|---|
| `ADMIN_PASSWORD` | **Admin** (tú) | Acceso completo: Biblioteca, Fuentes, Estilos, Visor, **Editor** y Control remoto por QR. |
| `GROUP_PASSWORD` | **Grupo** | Acceso a Biblioteca, Fuentes, Estilos, Visor y Control remoto por QR. **Sin acceso al Editor**. |
| `SESSION_SECRET` | Interno | Firma HMAC-SHA256 de las cookies `HttpOnly` (Render lo genera automáticamente). |
| `ALLOWED_ORIGIN` | Seguridad | URL pública de tu app (ej. `https://sparky-presentaciones.onrender.com`) para restringir CORS de Socket.IO. |

> **Celular / Control remoto:** al escanear el QR (`/control?token=...`), el servidor valida que el token pertenezca a una sesión activa y permite abrir el control remoto **sin pedir la contraseña del grupo** en el teléfono, pero sin dar acceso a las diapositivas ni al resto de la app.

## 2. Pasos para subirlo gratis a Render (sin tarjeta de crédito)

1. Sube este repositorio a **GitHub** (puede ser un repositorio **privado**).
2. Entra a [render.com](https://render.com) e inicia sesión con GitHub.
3. Haz clic en **New + → Blueprint** (o **Web Service**) y selecciona tu repositorio `sparky`.
4. Render detectará automáticamente `render.yaml` y `Dockerfile`.
5. Cuando Render te pida las variables marcadas con `sync: false`, ingresa:
   - `ADMIN_PASSWORD`: tu clave personal.
   - `GROUP_PASSWORD`: la clave que compartirás con tu grupo.
   - `ALLOWED_ORIGIN`: puedes dejarlo vacío en el primer despliegue y, una vez que Render te dé tu URL (ej. `https://sparky-presentaciones.onrender.com`), pegarla ahí.
6. Haz clic en **Apply / Deploy** y espera ~2–3 minutos a que construya la imagen Docker.

## 3. Cómo usar Sparky el día de la exposición

1. **Un minuto antes de exponer**, abre `https://tu-app.onrender.com` en la computadora del auditorio (el plan gratuito de Render entra en reposo tras 15 min sin visitas y tarda ~30–50 s en despertar la primera vez; una vez abierta la sesión remota, los pings de Socket.IO lo mantienen activo continuamente).
2. Inicia sesión con tu clave `ADMIN_PASSWORD` (o tus compañeros con `GROUP_PASSWORD`).
3. Abre la presentación y haz clic en **Remoto** (icono smartphone) para generar el QR.
4. Escanea el QR desde tu celular Android (funciona con **Wi-Fi o datos móviles 4G/5G**, sin Firewall de Windows ni problemas de aislamiento Wi-Fi).
5. Al terminar en una PC compartida, haz clic en **Salir** en la barra superior para cerrar tu sesión.

## 4. Probar el modo producción localmente antes de subir

```powershell
pnpm build
$env:ADMIN_PASSWORD="mi-clave-admin"
$env:GROUP_PASSWORD="clave-del-grupo"
pnpm start:prod
```

Luego abre `http://localhost:4174` para probar la pantalla de acceso con ambas claves.
