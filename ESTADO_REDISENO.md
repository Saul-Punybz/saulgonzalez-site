# Rediseño saulgonzalez.pro → política pública (desde 9 dic 2026)

Meta: publicar a mediados de enero 2027. Rama: `rediseno-politica`. Producción sigue con el sitio viejo hasta aprobación.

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
