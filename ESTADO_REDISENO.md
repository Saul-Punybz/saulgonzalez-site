# Rediseño saulgonzalez.pro → política pública (desde 9 dic 2026)

Meta: publicar a mediados de enero 2027. Rama: `rediseno-politica`. Producción sigue siendo Levanta hasta aprobación.

## Decisiones (9 dic)
- Diseño: Expressive editorial (Fraunces + Roboto Flex). Tokens en `app/sitio.css` bajo `.sg`.
- Idioma: ES en `/`, EN en `/en` (ambas reales, hreflang).
- Interactivos v1: Cheque vs. silla, Simulador de incentivos, Infografía de 5 modelos.

## Hecho
- `components/sitio/`, texto en `lib/sitio/contenido.ts`, hechos con fuente en `lib/sitio/modelos.ts`, JSON-LD en `lib/sitio/jsonld.ts`.
- Levanta en `app/levanta`; `middleware.ts` sirve `levanta.saulgonzalez.pro`. Redirección `/tools/*` apagada hasta `LEVANTA_REDIRECT=1`.
- Contacto → `/api/contact`, servicio "Política pública · …".
- Build OK, rutas 200.

## Pendiente
1. Revisar preview y aprobar texto ES/EN.
2. Confirmar fuente original del 76%/14% (Gough).
3. DNS del subdominio `levanta` + dominio en Vercel; luego `LEVANTA_REDIRECT=1`.
4. CV en PDF y sección charlas/medios.
5. Policy brief en inglés.
6. Sitemap y llms.txt hacia la tesis nueva.
7. ¿Quitar también /tools y el subdominio de Levanta? (Saul pidió sacar Levanta del sitio, 9 dic)
