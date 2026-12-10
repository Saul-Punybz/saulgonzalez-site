# Rediseño saulgonzalez.pro → política pública (desde 9 dic 2026)

Meta: publicar a mediados de enero 2027. Rama: `rediseno-politica`. **EN PRODUCCIÓN desde 10 dic 2026** (Saul aprobó). La rama se mergea a main antes de cada `vercel --prod`.

## Decisiones (9 dic)
- Diseño: Expressive editorial (Fraunces + Roboto Flex). Paleta azul marino, naranja, gris y negro (10 dic). Tokens en `app/sitio.css` bajo `.sg`.
- Posicionamiento: viene del ecosistema de startups y negocios, entiende los números; no es político. Se queda levantar capital (sin etiquetas de ronda) y ALPFA PR (VP de Operaciones).
- Levanta ELIMINADO por completo (10 dic): código, rutas y dependencias. /tools y /levanta redirigen a /.
- Idioma: ES en `/`, EN en `/en` (ambas reales, hreflang).
- Interactivos v1: Cheque vs. silla, Simulador de incentivos, Infografía de 5 modelos.

## Hecho
- `components/sitio/`, texto en `lib/sitio/contenido.ts`, hechos con fuente en `lib/sitio/modelos.ts`, JSON-LD en `lib/sitio/jsonld.ts`.
- Contacto → `/api/contact`, servicio "Política pública · …".
- Build OK, rutas 200.

## Pendiente
1. Revisar preview y aprobar texto ES/EN.
2. Confirmar fuente original del 76%/14% (Gough).
3. (hecho) Imagen OG generada en app/opengraph-image.tsx.
4. CV en PDF y sección charlas/medios.
5. Policy brief en inglés.
6. Revisar textos de /privacidad y /terminos.

## Blog (10 dic)
- Sección Blog en el inicio: posts con `featured: true`, primero los del idioma de la página.
- 6 artículos nuevos (preview, falta OK para producción): propiedad-no-limosna, uso-los-incentivos-que-critico, si-no-llega-a-arecibo, no-soy-politico (ES); ownership-not-handouts-cooperative-ai, ai-governance-non-sovereign-economies (EN).
- Posts viejos de consultoría (nearshore x2, act-60 tech stack, el-problema-que-resuelve-punybz) siguen en /blog; decidir si se quitan.

## Visibilidad y pulido (10 dic)
- Hallmark instalado (~/.agents/skills/hallmark). Lint estático aplicado (sin --render: no abrir navegador). Waivers: tokens viven en `.sg` (gate 48), sin sello (20), barra del simulador anima width (10a).
- Contenido visible sin JS (`.js` en <html> antes de pintar), hreflang en sitemap, Person @id en artículos, OG generado por artículo (`app/blog/[slug]/opengraph-image.tsx`).
- Al pasar a producción: ping IndexNow (llave en public/), reenviar sitemap en GSC y Bing, revisar Inspección de URL.
- Hairline (21st.dev) necesita llave/cuenta de 21st.dev: pendiente de Saul.

## Prototipo hero "Elias" (10 dic 2026)
- Componente de 21st.dev en `components/ui/elias-author-hero.tsx` (deps: motion, lucide-react). Adaptado: `locale`, `lastScale` para apellidos largos, `a11y`, `href` por libro, `h-19` → `h-[76px]` (Tailwind 3).
- Ya es el hero del inicio (/ y /en). La barra vieja del sitio se esconde hasta pasar el hero.
- Foto recortada con Vision de macOS: `public/saul-recorte.webp`.
- En producción desde el 10 dic (commit c2f1557), junto con el blog, los 6 artículos y el icono nuevo (`app/icon.svg`, `app/apple-icon.tsx`: SG sobre azul marino).

## Tanda de 8 artículos (10 dic 2026)
- Reglas de Saul para el blog: solo se nombran él y Puny.bz (nada de ALPFA, Parallel18, clientes ni inversionistas); nada de "levanté capital"; estilo propuesta filosófica: libros, puntos débiles, modelos de afuera, cómo se criolliza, por qué mueren los planes en PR, por qué propone lo suyo.
- Nuevos (ES): acceso-a-la-ia-nueva-alfabetizacion, de-quien-es-el-robot, lo-que-le-falta-al-ingreso-universal, la-dignidad-no-se-transfiere, mondragon-no-nacio-en-un-powerpoint, por-que-en-puerto-rico-los-planes-mueren, metricas-que-no-mienten, un-fondo-que-sea-de-todos.
- Verificación: 208 enlaces, todos responden (los 403 son GAO/BLS/IMF/Rutgers, que bloquean bots). 72 de 81 cifras en texto de enlace halladas en la página fuente; las otras 9 están en sitios que no dejan leer por script.
- La cifra 1,161,760 socios es correcta; el enlace bueno es la nota de Primera Hora "crece-la-industria-de-cooperativas".
- Falta: OK de Saul para publicar los 8 en producción. Desplegar producción siempre desde un checkout limpio.

## Plantilla única y reescritura (10 dic 2026, tarde)
- Saul pidió: fuera Arecibo de los escritos, pilotos en San Juan, "más carne", y la misma estructura en todos. Plantilla en `content/PLANTILLA_ARTICULOS.md` (7 secciones).
- El blog pinta gráficas (`:::grafica`) y tablas markdown (`app/blog/[slug]/page.tsx`, `app/blog/blog.css`).
- 14 artículos reescritos (12 ES + 2 EN), ~3,200 a 3,500 palabras. En rama `rediseno-politica` y preview; producción sigue con las versiones cortas de los 6 publicados. Los 8 nuevos siguen sin publicar.
- Título y slug nuevos en producción: el-acceso-no-puede-ser-un-privilegio (redirige el viejo).
- Quitada la cifra de Gough 76/14 (UNESCO muerto) de todos.
- Sin tocar: bio del sitio ("De Arecibo"), posts viejos de negocio, puerto-rico-tiene-capital.
- Falta: OK de Saul para producción (desde checkout limpio).

## 10 dic 2026 (tarde): voz de debate y Puny.bz solo en la bio
- Producción (`main`): portada completa en tono de debate (preguntas, cifras, otros países), ES y EN. Puny.bz solo en Proyectos y Bio.
- Rama `rediseno-politica`: los 14 artículos con plantilla de 7 secciones, gráficas, pasada de voz y sin nombrar la empresa. **Sin publicar**; esperan el "publica" de Saúl. Los artículos en vivo siguen siendo las versiones cortas con la voz anterior.
- Reglas nuevas en `content/PLANTILLA_ARTICULOS.md`: voz de debate; Puny.bz solo en la bio; Arecibo fuera; pilotos en San Juan.
- Abierto: ¿la tarjeta de Puny.bz en "Proyectos" se queda?; ¿se quita Arecibo de la bio?; posts viejos de negocios siguen nombrando la empresa.

## 10 dic 2026, tarde: portada en producción
- En producción (`main`): interactivo «¿Qué es progreso?» (cinco ejes, `lib/sitio/progreso.ts`), sección del principio con el marco capitalista y de equidad, y la carta del hero sin la línea de incentivos (ahora: la IA y los robots como ecualizadores).
- Sigue solo en la rama `rediseno-politica`: los 14 artículos reescritos (plantilla de siete secciones, gráficas, voz de debate). Suben juntos cuando Saul diga «publica».
- Por decidir: el «libro» del hero «¿Incentivos sin contrato?» y la política 1 de la agenda «Incentivos con contrato».

## 10 dic 2026, noche: glosario en producción
- En producción: glosario interactivo (`lib/sitio/glosario.ts`, 40 términos es/en; `components/sitio/Glosario.tsx`), sección `#glosario` en la portada (8 términos) y páginas `/glosario` y `/en/glossary` con JSON-LD `DefinedTermSet`.
- Franja animada de gente (`components/ui/skiper39.tsx`, gsap). El sprite se carga desde el CDN de 21st.dev (no está en el repo). Crédito visible a Open Peeps y Skiper UI: lo exige la licencia gratis.
- Ningún término lleva enlace de fuente ni cifras. Pendiente: que Saul lo vea en pantalla.

## Cierre del 10 dic 2026
- Producción (`main`) y la rama `rediseno-politica` tienen el mismo contenido: portada en voz de debate, «¿Qué es progreso?», glosario, franja de gente y los 14 artículos reescritos.
- Para seguir: (1) que Saul revise en pantalla glosario, franja, interactivo y artículos; (2) decidir si la tarjeta de Puny.bz sigue en «Proyectos» y quitar «en Arecibo» de la tarjeta de Ngen; (3) decidir el «libro» del hero «¿Incentivos sin contrato?» y la política 1 de la agenda; (4) guardar el sprite de la franja en el sitio (requiere OK para descargarlo); (5) IndexNow y sitemap en Search Console; (6) CV en PDF, charlas y medios.
