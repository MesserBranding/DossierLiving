# Messer — Residential Experience

Sistema de landing editorial inspirado en [burocratik.com/studios](https://www.burocratik.com/studios): **monocromo B&N puro**, tipografía display enorme y fotografía a sangre completa en blanco y negro. Construido en **Astro + Tailwind CSS v4**, totalmente responsive y pensado como **plantilla reutilizable** para varias landings de Messer.

Instancia actual poblada con el proyecto **Biubay** (Estepona).

## Arranque

```bash
npm install
npm run dev      # http://localhost:4321 (o el puerto que pases)
npm run build    # genera /dist estático
npm run preview
```

## Stack y decisiones de diseño

- **Astro 5** (islas cero-JS por defecto) + **Tailwind v4** vía `@tailwindcss/vite`.
- **Paleta:** negro `#000` sobre blanco `#fff` estricto (réplica de burocratik). Las secciones `theme="dark"` invierten el lienzo. El único "color" permitido es la fotografía.
- **Tipografía (licenciada, self-hosted en `/public/fonts`):**
  - `PP Editorial Old` (Light 300 / Regular 400) → display y titulares. Escala fluida clonada de burocratik.
  - `PP Neue Montreal` (Regular / Italic / Bold) → cuerpo, UI, etiquetas, números.
  - Énfasis **siempre** en itálica serif (`<em>`), nunca en color ni negrita.
- **Animaciones** (`src/layouts/Base.astro`, respetan `prefers-reduced-motion`):
  intro tipo teclas de piano · reveals con `IntersectionObserver` · títulos cinéticos palabra a palabra (`data-split`) · trazado de SVG (`.draw`) · llave que viaja a la mano con el scroll · barra de progreso · índice/menú generado desde las secciones.

## Estructura

```
src/
├── layouts/Base.astro         # <head>, fuentes, intro+nav+índice, motor de interacción (JS)
├── components/
│   ├── Section.astro          # envoltorio de sección: id, tema, entrada al índice
│   ├── ImageFrame.astro       # imagen B&N con aspect-ratio (evita CLS) + pie
│   ├── Nav.astro              # barra "píldora" flotante estilo burocratik
│   ├── Intro.astro            # cortina de entrada
│   └── IndexOverlay.astro     # índice a pantalla completa
├── pages/index.astro          # composición de las ~26 secciones con el contenido Biubay
└── styles/global.css          # tokens (@theme) + clases del sistema + componentes
public/
├── fonts/*.woff2              # PP Editorial Old + PP Neue Montreal
└── assets/img/*.jpg           # imágenes del proyecto (sustituibles)
```

## Cómo crear otra landing con esta plantilla

El sistema son **primitivos + clases**, no una página cerrada. Para una nueva landing:

1. Duplica `src/pages/index.astro` como `src/pages/<proyecto>.astro`.
2. Cambia los props de `<Base>` (title, brand, introSub) y el contenido de cada `<Section>`.
3. Reutiliza los bloques ya resueltos con las clases del sistema:
   - Titular de sección: `<h2 class="h-lead" data-split>` (cinético) o `<h2 class="h-mid">`.
   - Rejilla de puntos: `<div class="cols c3">` con `.col` → `.num`, `h3`, `p`.
   - Dos columnas: `<div class="split">` (o `.wide-r` / `.wide-l`).
   - Imagen: `<ImageFrame src alt caption ratio />`.
   - Sección oscura: `<Section theme="dark">`.
4. Sustituye imágenes en `public/assets/img/` (mismo nombre, o actualiza `src`).

El índice de navegación se genera solo: cada `<Section ix="Etiqueta">` entra en el menú; `ix="skip"` (o sin `ix`) queda fuera.

### Clases tipográficas del sistema

| Clase | Uso |
|-------|-----|
| `.display` | portada / statement gigante (serif Light) |
| `.h-lead` | lead de sección grande (serif Light) |
| `.h-mid` | título medio (serif Regular) |
| `.lead` | párrafo destacado (sans) |
| `.body` | cuerpo (sans, muted) |
| `.eyebrow` | antetítulo en versalitas tracked |
| `.num` | numeración / etiqueta pequeña |

## Bloques modulares

`#s-portfolio`, `#s-caso` y `#s-clientes` son opcionales por proyecto (marcados con `.modtag`).
Para ocultar uno, comenta su `<Section>` en la página: desaparece también del índice.

## Pendientes / sustituciones para producción

- **Tipografía:** se pidió *PP Editorial New*; las licencias disponibles eran *PP Editorial Old*. El sistema está preparado para intercambiarla: sustituye los `.woff2` en `/public/fonts` y el nombre en `--font-serif` (`global.css`).
- **Logo:** el nav usa `messer-white.svg`. El emblema circular a 20px se lee como marca; si se quiere un wordmark, cambiar el `<img>` en `Nav.astro`.
- **Mockup app:** placeholder `[ Mockup app · editable ]` en la sección Plataforma.
- **Importe:** `[inversión]` en Resumen de costes.
- **Imágenes:** exportar a `webp` + `srcset` para más rendimiento.
