# Sparky — Guía de Control Remoto Local mediante QR

El sistema de control remoto de Sparky funciona completamente en **red local (LAN)** sin necesidad de conexión a Internet, cuentas ni servicios externos.

## 1. Arquitectura en el monorepo

- `apps/web` (`@sparky/web`): visor de presentaciones, modal de vinculación QR e interfaz móvil independiente (`/control`).
- `apps/server` (`@sparky/server`): servidor local ligero en Node.js + Socket.IO para sesiones temporales en memoria, detección de IPv4 locales y sincronización bidireccional en tiempo real.

Vite proxifica `/api/remote` y `/socket.io` hacia `apps/server`, de modo que el celular solo necesita acceder a un único puerto de tu computadora (`5173` en desarrollo o `4173` en modo producción/preview).

## 2. Cómo iniciar Sparky con un solo comando

Desde la raíz del proyecto (`sparky/`):

```bash
pnpm dev
```

Para ejecutar con la compilación de producción (recomendado el día de la exposición):

```bash
pnpm build
pnpm start
```

- En `pnpm dev`, el visor queda disponible en `http://localhost:5173` (y en tu IP local `:5173`).
- En `pnpm start`, el visor queda disponible en `http://localhost:4173` (y en tu IP local `:4173`).

## 3. Cómo vincular un celular Android

1. Conecta la computadora y el celular a la **misma red Wi-Fi** (o crea un **punto de acceso móvil / Hotspot** desde el celular y conecta la laptop a ese Hotspot; no necesita datos móviles).
2. Abre la presentación en la computadora (por ejemplo `/ver/auditoria-siga-ha`).
3. Haz clic en el botón **Remoto** (icono de smartphone) en la barra inferior del visor.
4. Verifica que la IPv4 detectada corresponda a tu red Wi-Fi/Hotspot (si existen varias interfaces, como WSL o VirtualBox, selecciona la de Wi-Fi o ingrésala manualmente).
5. Escanea el **código QR** con la cámara de Android (o abre la **URL manual** en Chrome).
6. El celular mostrará el estado **Conectado**, la diapositiva actual, las notas del expositor y los controles táctiles (**Siguiente**, **Anterior**, **Oscurecer**).

## 4. Configuración del Firewall de Windows

Si el celular no logra cargar la página al escanear el QR, casi siempre se debe al **Firewall de Windows Defender** bloqueando conexiones entrantes hacia Node.js o el puerto web.

### Opción A: Reglas rápidas con PowerShell (como Administrador)

Abre PowerShell **como Administrador** y ejecuta:

```powershell
# Permitir puerto de desarrollo (pnpm dev)
New-NetFirewallRule -DisplayName "Sparky Web Dev (5173)" -Direction Inbound -Protocol TCP -LocalPort 5173 -Action Allow -Profile Private

# Permitir puerto de producción/preview (pnpm start)
New-NetFirewallRule -DisplayName "Sparky Web Preview (4173)" -Direction Inbound -Protocol TCP -LocalPort 4173 -Action Allow -Profile Private
```

> **Importante:** Asegúrate de que la red Wi-Fi o Hotspot en Windows esté marcada como **Red privada** (*Configuración → Red e Internet → Wi-Fi → Propiedades de la red → Perfil de red: Privado*). Si la red está en perfil **Público** y no puedes cambiarla (por ejemplo, en un auditorio), cambia `-Profile Private` por `-Profile Private,Public` solo durante la exposición y elimina las reglas al terminar:
>
> ```powershell
> Remove-NetFirewallRule -DisplayName "Sparky Web Dev (5173)"
> Remove-NetFirewallRule -DisplayName "Sparky Web Preview (4173)"
> ```

### Opción B: Desde la interfaz gráfica de Windows

1. Abre **Seguridad de Windows → Firewall y protección de red → Permitir una aplicación a través del firewall**.
2. Haz clic en **Cambiar la configuración**.
3. Busca **Node.js JavaScript Runtime** y marca la casilla **Privada** (y **Pública** solo si usas una red temporal de auditorio).
4. Guarda los cambios con **Aceptar**.

## 5. Solución de problemas: aislamiento de clientes Wi-Fi (AP Isolation)

Muchas redes Wi-Fi universitarias, corporativas o de auditorios habilitan **AP Isolation / Client Isolation**, una medida de seguridad que impide que dos dispositivos conectados al mismo Wi-Fi se comuniquen entre sí (aunque ambos tengan Internet).

### Síntomas típicos

- El código QR apunta a una IP correcta (ej. `192.168.x.x:5173`), el firewall de Windows permite el puerto, pero el celular se queda cargando hasta dar *ERR_CONNECTION_TIMED_OUT* o *No se puede acceder a este sitio*.

### Solución recomendada para exposiciones académicas (100% fiable y sin Internet)

1. Activa el **Punto de acceso Wi-Fi (Hotspot)** en tu celular Android (puedes desactivar los datos móviles si no quieres consumo).
2. Conecta la laptop al Hotspot de tu celular.
3. En Sparky, haz clic en **Detectar** dentro del modal de **Control remoto por QR** y selecciona la nueva IP asignada por el Hotspot (usualmente `192.168.43.x` o `192.168.x.x`).
4. Escanea el QR o abre la URL manual desde el mismo celular.

Esta configuración elimina por completo el aislamiento de clientes de la red del auditorio y garantiza latencia mínima sin depender de Internet.

### Otras comprobaciones rápidas

- **Varias interfaces de red:** Si tienes Docker, WSL, Hyper-V o VirtualBox, Windows puede tener varias IPv4 (`172.x.x.x`). Elige siempre la interfaz `Wi-Fi` o `WLAN` en el modal de QR, o confirma con `ipconfig` en la terminal cuál es la IPv4 del adaptador Wi-Fi.
- **No usar `localhost`:** El modal bloquea `localhost` y `127.0.0.1` en el QR porque desde el celular apuntaría al propio teléfono y no a la computadora.
- **Desbloqueo del celular:** Si el celular se bloquea durante la exposición, al desbloquearlo la interfaz reconecta automáticamente y resincroniza la diapositiva actual sin interrumpir el visor de la computadora.
