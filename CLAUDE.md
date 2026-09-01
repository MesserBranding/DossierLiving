# Messer Living — Dossier de propuesta residencial · guía operativa

Landing privada con la propuesta de Messer Living para un edificio residencial
(gate con contraseña, modelo de servicios, propuesta económica y tabla de
costes de operación descargable en PDF). Astro 5 + Tailwind v4, estático.

Este archivo existe para que cualquier persona del equipo pueda montar una
propuesta nueva hablando con Claude, sin conocer el código.

## La regla de oro

**La identidad de la propuesta vive en un único archivo:
[`src/content/client.ts`](src/content/client.ts)** — `id`, `name` y
`password`. El nombre del proyecto aparece además escrito en los textos
(`index.astro`, `costes-operacion.astro`, `global.css`): al personalizar,
buscar y reemplazar el nombre anterior en `src/` completa el cambio.

## Tarea 1 — Propuesta para un cliente nuevo

1. **Rama propia** (nunca en `main`, ver «Modelo de ramas»):
   `git checkout main && git pull && git checkout -b cliente-<slug>`
2. Editar `src/content/client.ts`: `id` (slug en minúsculas), `name`,
   `password`. Cambiar el `id` hace que el navegador vuelva a pedir la
   contraseña aunque se hubiera entrado antes con otra propuesta.
3. Buscar el nombre del cliente anterior en `src/` y reemplazarlo en los
   textos (título de la página, footer, menciones en secciones).
4. Revisar los importes (Tarea 2) y las imágenes (Tarea 3).

## Tarea 2 — Importes

- **Planes** (Consultoría / Operación): en `src/pages/index.astro`, buscar
  `plan__amount`. Todos los importes van «+ IVA».
- **Tabla de costes de operación**: en
  `src/pages/costes-operacion.astro`, arrays `niveles` y `extras` del
  frontmatter. La nota del onboarding obligatorio está justo debajo.

No inventar cifras: si el equipo no las ha dado, se dejan las actuales y se
avisa de que hay que revisarlas antes de enviar.

## Tarea 3 — Imágenes

- Viven en `public/assets/img/` y se referencian con `img("nombre.ext")`.
- **Toda imagen nueva se convierte a WebP antes de publicar** (las fotos en
  PNG llegan a pesar 5 MB y arruinan la carga — ya pasó). Con `sharp` (está
  en `node_modules`), calidad 80 y máx. 1800 px de ancho. Verificar el peso
  final: una foto no debería superar ~200 KB.
- `ImageFrame` recorta con `object-fit: cover` al `ratio` indicado: si una
  imagen debe verse entera, el `ratio` del marco debe coincidir con la
  proporción real del archivo (p. ej. foto 1920×1080 → `ratio="16/9"`).

## Verificación — obligatoria antes de desplegar

```bash
npm run build     # tiene que terminar sin errores
```

Después, arrancar el dev server (hay configuración en `.claude/launch.json`)
y comprobar en el navegador lo que se haya tocado. Siempre: la pantalla de
contraseña (borrar la clave `<id>_access_ok` de localStorage para verla),
los importes y `/costes-operacion` con su botón de PDF. Tras desplegar,
verificar la URL en ventana de incógnito (la caché engaña).

## Desplegar — cada propuesta, su proyecto de Vercel

El despliegue se hace con la CLI de Vercel desde la sesión iniciada en este
ordenador (`vercel login`, una sola vez).

**Cada propuesta (rama) tiene su propio proyecto de Vercel**, llamado
`living-<slug>`, con URL `https://living-<slug>.vercel.app`. El vínculo
carpeta→proyecto vive en `.vercel/` (no versionado) y **no cambia al cambiar
de rama**: antes de desplegar hay que comprobar SIEMPRE que `.vercel/project.json`
apunta al proyecto de la rama actual, y si no, re-vincular:

```bash
vercel link --yes --project living-<slug>   # crea el proyecto si no existe
vercel deploy --prod --yes
```

Desplegar la rama A sobre el proyecto de la rama B pisa la propuesta de otro
cliente: ese es el único error grave posible aquí — el check anterior lo evita.

> La producción original de Biubay (`messer-living-experience.vercel.app`)
> vive en la cuenta de Vercel de Miguel; no se toca desde otros equipos.

## Modelo de ramas

- **`main` es la base común de diseño** (hoy, la propuesta de Biubay). Las
  mejoras generales de diseño o contenido van a `main`.
- **Cada cliente, su rama** (`cliente-<slug>`), donde solo se tocan
  `client.ts`, textos con el nombre, importes e imágenes propias. Para
  recoger mejoras de main: «trae a esta rama los últimos cambios de main»
  (`git merge main`).
- Push siempre a `origin` (`MesserBranding/DossierLiving`): el repo es la
  copia de seguridad y lo que ve el resto del equipo.

## Reglas que no se negocian

1. **No inventar contenido ni cifras.** Si falta material, se pide.
2. **La contraseña es disuasoria, no criptográfica**: viaja en el
   JavaScript. Nada verdaderamente confidencial entra aquí.
3. **Un cliente por despliegue.** Nunca se cambia el cliente en `main`.
4. **Sistema visual Messer**: los divisores son verticales, nunca
   horizontales; sobre todo junto a cifras.
5. **Peso**: nada de PNG fotográficos ni imágenes >300 KB (Tarea 3).

## Mapa del código (por si hay que ir más allá)

- `src/content/client.ts` — identidad de la propuesta (lo primero que se toca)
- `src/pages/index.astro` — la landing completa, una sección por bloque
  comentado (`<!-- 01 · PORTADA -->`…)
- `src/pages/costes-operacion.astro` — tabla de costes, imprimible a PDF
- `src/components/Gate.astro` — pantalla de contraseña (lee `client.ts`)
- `src/components/` — Nav (índice de secciones), Section, ImageFrame
- `src/styles/global.css` — tokens de marca y todos los estilos
- `public/embeds/se42-funciones.html` — demo embebida de la app de gestión
  (2,8 MB autocontenidos; carga lazy — no tocar sin motivo)
- Trampa conocida de Astro: los estilos con `scoped` no llegan a componentes
  hijos ni a marcado inyectado por script — usar `global.css` en esos casos.
