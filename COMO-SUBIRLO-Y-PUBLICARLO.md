# Cómo subir y publicar la web en GitHub Pages

En la carpeta `guia-vpn` está el proyecto completo de VitePress, ya probado: `npm run docs:build` compila sin errores.
En `guia-vpn/README.md` está la explicación de cómo se ha hecho cada parte del trabajo.

Hay dos formas de subirlo. La **opción A**, con la terminal, es la recomendada.

---

## Antes de empezar
- Hace falta una cuenta de GitHub.
- Para la opción A, hay que tener instalados **Git** (https://git-scm.com) y **Node.js 18 o superior** (https://nodejs.org).

## Paso 1: Crear el repositorio
1. Entra en https://github.com/new
2. En **Repository name** escribe exactamente: `guia-vpn`
3. Marca **Public**.
4. **No** marques "Add a README" ni ninguna otra opción, así el repositorio se crea vacío.
5. Pulsa **Create repository**.

> ⚠️ El nombre importa. En `docs/.vitepress/config.mts` está puesto `base: '/guia-vpn/'`.
> Si llamas al repositorio de otra forma, cambia esa línea a `base: '/NOMBRE-DEL-REPO/'`.

## Paso 2 (opción A): Subirlo con la terminal
Descomprime el zip, abre una terminal **dentro de la carpeta `guia-vpn`** y ejecuta:

```bash
# (Opcional) comprobar que compila
npm install
npm run docs:build

# Subirlo a GitHub (cambia TU-USUARIO por tu usuario de GitHub)
git init
git add .
git commit -m "Guía VPN con VitePress"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/guia-vpn.git
git push -u origin main
```

Si al hacer `git push` te pide la contraseña, GitHub ya no acepta la contraseña normal.
Inicia sesión desde la ventana del navegador que se abre, o crea un token en
https://github.com/settings/tokens y úsalo como contraseña.

## Paso 2 (opción B): Subirlo desde la web, sin terminal
1. En la página del repositorio vacío, pulsa **"uploading an existing file"**.
2. Arrastra **todo el contenido** de la carpeta `guia-vpn`, no la carpeta en sí. Es decir: `docs`, `package.json`, `README.md`, `.gitignore`...
3. Pulsa **Commit changes**.
4. La carpeta `.github` está oculta y a veces no se sube al arrastrar. Compruébalo: si en el repositorio no aparece `.github/workflows/deploy.yml`, créalo a mano:
   - **Add file → Create new file**
   - Como nombre escribe `.github/workflows/deploy.yml`
   - Pega el contenido del archivo `deploy.yml` que viene en el zip (`guia-vpn/.github/workflows/deploy.yml`).
   - **Commit changes**.

## Paso 3: Activar GitHub Pages
1. En el repositorio entra en **Settings → Pages**.
2. En **Build and deployment → Source** elige **GitHub Actions**.

## Paso 4: Comprobar el despliegue
1. Ve a la pestaña **Actions** del repositorio.
2. Verás el workflow **"Desplegar VitePress en GitHub Pages"**. Si no ha arrancado solo, ábrelo y pulsa **Run workflow**.
3. Espera 1-2 minutos hasta que aparezca el ✅ verde.
4. La web queda publicada en:

   **https://TU-USUARIO.github.io/guia-vpn/**

   El enlace también aparece en Settings → Pages.

## Si algo falla
| Problema | Solución |
|---|---|
| La web sale sin estilos o en blanco | El `base` de `config.mts` no coincide con el nombre del repositorio. |
| El workflow falla en "npm install" | Revisa que `package.json` esté en la raíz del repositorio. |
| Error 404 al abrir la web | Comprueba que en Settings → Pages esté elegido "GitHub Actions" y espera un par de minutos. |
| No aparece nada en Actions | Falta el archivo `.github/workflows/deploy.yml` (ver opción B, punto 4). |
