# Guía VPN · VitePress

Web de documentación técnica sobre **Redes Privadas Virtuales (VPN): configuración e interconexión de sedes con WireGuard y OpenVPN**.
Trabajo de clase · Alumno nº 12: López Mariscal, David.

Web publicada: https://zagal4908.github.io/guia-vpn/

## Explicación del proceso

### 1. Inicialización del proyecto
- `npm init -y` y `npm add -D vitepress` para crear el proyecto Node e instalar VitePress.
- `npx vitepress init` eligiendo la carpeta `./docs`. Esto genera `docs/.vitepress/config.mts`, `docs/index.md` y los scripts en `package.json`:
  - `docs:dev` → servidor de desarrollo (`npm run docs:dev`)
  - `docs:build` → compila la web estática en `docs/.vitepress/dist`
  - `docs:preview` → previsualiza la versión compilada

### 2. Configuración (`docs/.vitepress/config.mts`)
- `title` y `description` del sitio, `lang: 'es-ES'`.
- `base: '/guia-vpn/'`: GitHub Pages publica la web en `usuario.github.io/guia-vpn/`, así que todas las rutas deben llevar ese prefijo. **Debe coincidir con el nombre del repositorio.**
- `nav`: menú superior con Inicio, Fundamentos, un desplegable de Configuración e Interconexión de sedes.
- `sidebar`: barra lateral con **3 secciones** (Fundamentos, Configuración, Interconexión de sedes).
- Extras: buscador local, pie de página y textos de la interfaz traducidos al español.

### 3. Portada (`docs/index.md`)
Usa `layout: home` con `hero` (nombre, texto, eslogan `tagline`, imagen) y tres botones de acción (`actions`), más 4 tarjetas `features`.

### 4. Páginas de contenido
| Archivo | Contenido |
|---|---|
| `guia/que-es-una-vpn.md` | Conceptos, tipos de VPN, protocolos |
| `guia/comparativa.md` | WireGuard vs OpenVPN |
| `guia/wireguard.md` | Instalación y configuración de WireGuard |
| `guia/openvpn.md` | PKI con Easy-RSA y servidor OpenVPN |
| `sedes/site-to-site.md` | Interconexión Madrid–Sevilla |
| `sedes/verificacion.md` | Pruebas y resolución de problemas |

### 5. Contenedores
Se usan `::: tip`, `::: info` y `::: warning` en todas las páginas, por ejemplo:
```md
::: warning Protege la clave privada
El fichero servidor.key debe tener permisos 600.
:::
```

### 6. Imágenes
Las imágenes están en `docs/public/capturas/` y se insertan con ruta absoluta (VitePress añade el `base` automáticamente):
```md
![Topología de las sedes](/capturas/topologia-sedes.svg)
```
> Nota: como no se disponía de servidores reales, los diagramas de red y las capturas de terminal (`wg show`, Easy-RSA, `ping`/`traceroute`) se han generado como imágenes ilustrativas con datos de ejemplo.

### 7. Maquetación a 2 columnas (CSS Grid)
En `docs/.vitepress/theme/custom.css` se define la clase `.dos-columnas`:
```css
.dos-columnas {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1.5rem;
}
```
Y en el Markdown (páginas *WireGuard*, *¿Qué es una VPN?* y *Site-to-site*) se usa así, con la imagen a la izquierda y el texto a la derecha:
```md
<div class="dos-columnas" style="display: grid; grid-template-columns: 1fr 2fr;">

![Detalle del túnel](/capturas/tunel-detalle.svg)

<div>

### Cómo viaja un paquete
Texto explicativo...

</div>
</div>
```
El tema se amplía en `docs/.vitepress/theme/index.ts` importando el tema por defecto y el CSS propio.

### 8. Bloques de código
Comandos con ` ```bash ` y ficheros de configuración (`wg0.conf`, `server.conf`) con ` ```ini `, que VitePress resalta con Shiki.

### 9. Compilación
```bash
npm install
npm run docs:build
```
Resultado: `build complete` sin errores; la web queda en `docs/.vitepress/dist`.

### 10. Despliegue en GitHub Pages
1. Crear un repositorio **público** llamado `guia-vpn` en GitHub.
2. Subir el proyecto:
   ```bash
   git init
   git add .
   git commit -m "Guía VPN con VitePress"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/guia-vpn.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` se ejecuta en cada `push` a `main`: instala dependencias, ejecuta `npm run docs:build` y publica `docs/.vitepress/dist`.
5. Verificar en la pestaña **Actions** que el workflow termina en verde y abrir `https://<tu-usuario>.github.io/guia-vpn/`.

> Si el repositorio tiene otro nombre, cambia `base` en `config.mts` a `'/<nombre-del-repo>/'`.
