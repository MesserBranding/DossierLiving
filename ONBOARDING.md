# Dossier Living — guía para el equipo

Bienvenida. Este proyecto es la landing privada de las propuestas de **Messer
Living**: la que enviamos a cada promotora/edificio con contraseña, modelo de
servicios, propuesta económica y tabla de costes descargable en PDF. Está
pensada para que montes propuestas nuevas **hablando con Claude**, sin tocar
código.

## Qué puedes configurar

1. **El cliente**: nombre del proyecto/edificio y su contraseña de acceso.
2. **Los importes**: la inversión de consultoría y la tabla de costes de
   operación (niveles de actividad y extras).
3. **Las imágenes**: fotos del edificio, renders y material propio de cada
   propuesta.

## Puesta en marcha (una sola vez)

Necesitas cuatro cosas. En orden (así el Terminal no te pide contraseñas que
GitHub ya no acepta):

**1. Acceso a GitHub.** Acepta la invitación al repositorio
`MesserBranding/DossierLiving` (te llega por correo). Después instala
**GitHub Desktop** (https://desktop.github.com), entra con tu cuenta
(*Sign in* abre el navegador) y clona el proyecto: *File → Clone
repository → pestaña GitHub.com → DossierLiving → Clone*. Además de
descargarte el proyecto, GitHub Desktop deja el Terminal autorizado — a
partir de aquí `git push` funciona sin pedir nada.

> Ojo: GitHub **ya no acepta usuario y contraseña en el Terminal**. Si
> `git clone` te pide «Password» y falla con *Authentication failed*, no es
> tu contraseña: es que falta este paso.

**2. Node.** Descárgalo en https://nodejs.org (el botón LTS) e instálalo
como cualquier app. Cierra y vuelve a abrir el Terminal.

**3. Vercel** (donde se publican las propuestas). Crea una cuenta gratuita
en https://vercel.com/signup con tu correo de Messer (elige «Continue with
Email», el plan Hobby vale). Después, en el Terminal:

```bash
sudo npm install -g vercel
```

(pide la contraseña de tu Mac; al escribirla no se ve — es normal). Y entra
en tu cuenta:

```bash
vercel login
```

(elige *Continue with Email*, te llega un correo de confirmación y listo —
esto se hace una sola vez).

**4. Claude Code**, si no lo tienes: https://claude.com/claude-code

Con todo hecho, en el Terminal:

```bash
cd ~/Documents/GitHub/DossierLiving
npm install
```

Y abre Claude Code en esa carpeta (`claude`). Claude ya sabe cómo funciona
todo: las instrucciones del proyecto están en `CLAUDE.md` y las lee solo.

## Cómo se trabaja: pídeselo a Claude

Ejemplos reales de lo que puedes decirle, tal cual:

- «Monta una propuesta nueva para **Torre Alameda**, contraseña
  `LivingAlameda26`.»
- «Cambia la inversión de consultoría a 22.000 € + IVA.»
- «En la tabla de costes, la actividad media pasa a 1.800 €/mes.»
- «Sustituye la foto del edificio por `~/Downloads/alameda.jpg`.»
- «Enséñamelo en el navegador antes de subirlo.»
- «Despliega la propuesta» (crea su URL propia en tu Vercel).
- «Sube los cambios a GitHub.»
- «Trae a esta rama los últimos cambios de main.»

Claude edita, construye, verifica en el navegador y despliega. Pídele
siempre que te lo enseñe antes de desplegar si quieres revisarlo tú.

## Lo que hay que saber

- **Cada propuesta tiene su propia URL**: `https://living-<cliente>.vercel.app`
  (p. ej. `living-torre-alameda.vercel.app`). Esa es la que se envía al
  cliente, con su contraseña. Cada vez que despliegas, se actualiza.
- **La propuesta original de Biubay** vive en `main` y en la cuenta de
  Vercel de Miguel (`messer-living-experience.vercel.app`). Es la base de
  diseño: **las propuestas nuevas nunca se hacen en `main`** — Claude crea
  una rama por cliente automáticamente si se lo pides.
- **Los importes que vienen de serie son los de Biubay.** Revisa las cifras
  con Miguel antes de enviar una propuesta — Claude te lo recordará.
- La contraseña de la propuesta es disuasoria, no cifrado: no metáis nada
  verdaderamente confidencial sin comentarlo antes.
- Las fotos nuevas dáselas a Claude tal cual (JPG, PNG, lo que tengas): él
  las convierte al formato ligero de la web. No las metas a mano en la
  carpeta.

## Si algo se rompe

Todo está en git. Dile a Claude «vuelve al estado anterior» y quedas como
estabas. Los despliegues anteriores siguen en Vercel y se puede volver a
cualquiera desde vercel.com → tu proyecto → *Deployments*.
