# Tu semana — Liss · App para iPhone

Esta carpeta es una versión instalable de tu organizador. Funciona como app en el home screen del iPhone, sin internet, y todo se guarda en el teléfono.

---

## Subirla a GitHub Pages (una sola vez, ~5 min)

1. Entra a [github.com](https://github.com) con tu cuenta y haz clic en **New repository**.
2. **Repository name**: `mi-semana` (o lo que prefieras). Déjalo **Public** (Pages gratis solo funciona en repos públicos).
3. Marca **Add a README file** y crea el repo.
4. En la página del repo, clic en **Add file → Upload files**.
5. Arrastra **TODOS los archivos de esta carpeta** (no la carpeta entera, los archivos sueltos: `index.html`, `manifest.json`, `sw.js`, los `.png`). Confirma con **Commit changes**.
6. Ve a **Settings** (engranaje arriba) → en el menú lateral, **Pages**.
7. En **Source** elige **Deploy from a branch**. En **Branch** elige `main` y carpeta `/ (root)`. Clic en **Save**.
8. Espera 1–2 min. Refresca y verás algo como:
   > Your site is live at `https://TU-USUARIO.github.io/mi-semana/`

Esa es la URL de tu app. Guárdala — la vas a abrir en el iPhone.

---

## Instalarla en el iPhone (al estilo app)

1. Abre **Safari** en el iPhone (no Chrome — para "Add to Home Screen" tiene que ser Safari).
2. Pega la URL de GitHub Pages y entra.
3. Toca el botón de compartir (el cuadrito con la flecha hacia arriba, abajo en el centro).
4. Baja en el menú y elige **Añadir a la pantalla de inicio** / **Add to Home Screen**.
5. Confirma el nombre **Mi semana** y toca **Añadir**.
6. Cierra Safari. En tu home screen ya tienes el ícono de la hojita verde.
7. Ábrelo. Se ve a pantalla completa, sin barra de Safari. Ya es tu app.

A partir de ahí, funciona aunque no tengas internet. El service worker guarda todo en caché.

---

## Cómo se ven tus datos

- Los checks se guardan en `localStorage` de Safari del iPhone.
- **No se sincroniza entre dispositivos.** Si la abres en otro teléfono, empieza desde cero.
- **Se borra si limpias el caché de Safari** o reinstalas iOS.
- Por eso la app tiene en la pestaña **Notas para ti → Respaldo de tus datos**:
  - **Exportar datos**: te baja un `.json` con todos tus checks y rachas. Guárdalo en Notas / iCloud / Drive.
  - **Importar datos**: te lo recarga si cambias de equipo o le pasa algo a Safari.
- Recomendación: exporta una vez al mes, sin obsesión.

---

## Actualizar la app más adelante

Si quieres cambiar algo (agregar un día, cambiar un horario, etc.):

1. Edita los archivos en GitHub (botón **Edit** ✏️ en cada archivo) o vuelve a subirlos.
2. **Importante**: en `sw.js`, cambia `const VERSION = 'liss-v1'` a `liss-v2` (o el que sigue). Eso obliga al iPhone a refrescar el caché.
3. Commit. En el iPhone, abre la app y espera ~10 segundos para que se actualice. Si no se ve el cambio, cierra la app por completo (deslizar arriba) y vuélvela a abrir.

---

## Archivos en esta carpeta

| Archivo                  | Para qué sirve                                |
| ------------------------ | --------------------------------------------- |
| `index.html`             | La app. Esto es lo que se abre.               |
| `manifest.json`          | Le dice al iPhone cómo instalarla.            |
| `sw.js`                  | Service worker — funciona offline.            |
| `icon-192.png`           | Ícono normal (192×192).                       |
| `icon-512.png`           | Ícono normal grande (512×512).                |
| `icon-maskable-512.png`  | Ícono adaptable (Android).                    |
| `apple-touch-icon.png`   | Ícono que aparece en home screen del iPhone.  |
| `favicon-32.png`         | Ícono de la pestaña del navegador.            |
| `README.md`              | Este archivo. Puedes borrarlo en GitHub.      |

---

## Si algo no funciona

- **No me deja "Añadir a la pantalla de inicio"**: tienes que estar en **Safari**, no en Chrome ni dentro de otra app (ej. Instagram). Abre la URL desde Safari directamente.
- **El ícono se ve borroso**: es normal el primer segundo. Si persiste, borra la app del home screen y vuélvela a añadir.
- **Quedó vacía después de instalar**: pasa si la primera carga fue sin internet. Conéctate al wifi una vez y refresca; el service worker se cachea solo.
- **Quiero borrar todo**: ajustes del iPhone → Safari → Avanzado → Datos de sitios web → busca tu dominio → Eliminar. O usa el botón **Limpiar día** dentro de la app para días sueltos.

---

Hecho con cariño. Un hábito a la vez. Progreso, no perfección. 🌿
