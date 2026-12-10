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
- Vista previa en `/prototipo/hero` (noindex, fuera del sitemap). Contenido en `components/sitio/HeroElias.tsx`; colores y letras en `app/prototipo/hero/hero.css`.
- Foto recortada con Vision de macOS: `public/saul-recorte.webp`.
- Pendiente: que Saul decida si reemplaza el hero del inicio.
