# Brief de reescritura (v2): plantilla única para todos los artículos de política pública

Vas a REESCRIBIR un artículo que ya existe en el blog de Saúl González (saulgonzalez.pro). El autor lo leyó y pidió tres cosas:
1. "Más carne en los párrafos."
2. La misma estructura en todos los artículos (abajo).
3. Eliminar Arecibo de los escritos. Para cualquier proyecto, piloto o prueba, el lugar es San Juan.

## Estructura obligatoria: exactamente estos 7 encabezados `##`, en este orden y con este texto

Español:
1. `## El tema`
2. `## El problema`
3. `## A fondo`
4. `## Cómo lo han resuelto en otras partes del mundo`
5. `## Los números`
6. `## Cómo lo implementaría en Puerto Rico`
7. `## Qué esperamos lograr`

Inglés (solo si el artículo está en inglés): `## The topic`, `## The problem`, `## In depth`, `## How other places have solved it`, `## The numbers`, `## How I would implement it in Puerto Rico`, `## What we expect to achieve`.

Qué va en cada una:
- **El tema**: de qué trata y por qué importa ahora. Aquí va la pregunta central (en negrita) y la tesis de Saúl en una frase. 2 a 3 párrafos.
- **El problema**: el problema concreto en Puerto Rico, con datos. Quién lo sufre y cómo se ve en la vida diaria. 3 a 4 párrafos.
- **A fondo**: abunda. Aquí van los libros y autores, lo que aciertan, sus puntos débiles, y el razonamiento filosófico (propiedad, acceso, dignidad, respeto a la persona). Puedes usar `###` para subtítulos. Es la sección más larga.
- **Cómo lo han resuelto en otras partes del mundo**: 3 o 4 modelos reales, cada uno con qué hicieron, qué resultado dio, y dónde falló o qué límite tiene.
- **Los números**: la evidencia junta. OBLIGATORIO: al menos UNA gráfica y UNA tabla (sintaxis abajo), y un párrafo antes y otro después que digan qué muestran y qué no prueban.
- **Cómo lo implementaría en Puerto Rico**: la propuesta criollizada, paso por paso. Empieza con un piloto en San Juan (di por qué: más población, más instituciones, más cooperativas y universidades cerca, más fácil de medir) y luego cómo se extiende al resto de la isla. Incluye aquí por qué en Puerto Rico mueren los planes y la regla de diseño contra cada causa que aplique: se planifica de más y no se aplica, mala ejecución, poco seguimiento, mal mantenimiento, métricas falsas, corrupción, captura por élites, intereses de EE. UU., intereses particulares, límites de ser isla, falta de visión conjunta. Di con honestidad si tendría éxito.
- **Qué esperamos lograr**: 4 a 6 resultados concretos y medibles (qué cambia, para quién, cómo se sabría que funcionó, en qué plazo aproximado). Luego el mejor argumento en contra y la respuesta. Cierra con una frase corta.

Antes del primer `##` va una entrada de 1 o 2 párrafos (gancho). No añadas otros `##`.

## "Más carne"
- Extensión: 2,600 a 3,200 palabras de cuerpo (sin contar URLs).
- Párrafos de 4 a 7 oraciones que desarrollen la idea: afirmación, por qué, ejemplo o dato, qué implica. Nada de párrafos de una línea salvo el cierre. Nada de listas de bullets como sustituto de explicar (las listas solo para pasos o resultados, y cada punto con 2 o 3 oraciones).
- Explica el mecanismo: no basta "funcionó en X"; di por qué funcionó y qué haría falta para que funcione aquí.

## Gráficas y tablas (el blog ya las pinta)
Gráfica de barras: bloque propio, con línea en blanco antes y después, SIN líneas en blanco adentro:

```
:::grafica Hogares con banda ancha en Puerto Rico
2014-2018 | 56.2 | 56.2%
2019-2023 | 76.7 | 76.7%
Fuente: [Censo de EE. UU.](https://...)
:::
```
Cada fila: `Etiqueta | número | texto que se muestra`. El número es solo dígitos y punto decimal (sin $, %, ni comas). Todas las filas de una gráfica deben estar en la MISMA unidad y ser comparables (no mezcles dólares con porcentajes ni años distintos sin decirlo en la etiqueta). 2 a 6 filas. La línea `Fuente:` es obligatoria y con enlace.

Tabla: markdown normal, bloque propio sin líneas en blanco adentro:
```
| Modelo | Qué hizo | Resultado | Límite |
|---|---|---|---|
| ... | ... | ... | ... |
```
No uses `|` dentro de una celda. Máximo 4 columnas.

SOLO puedes graficar o tabular cifras que tengan fuente enlazada en el artículo. No calcules cifras nuevas salvo aritmética simple y dicha como tuya.

## Hechos y fuentes
- Conserva los hechos, cifras y enlaces del artículo actual: ya fueron verificados. No cambies una cifra ni su enlace.
- Si necesitas hechos nuevos para dar más carne, cada uno lleva enlace a una fuente que TÚ abriste y leíste en esta sesión. Si no puedes abrirla, no lo escribas. Nada de memoria.
- Marca como opinión lo que es opinión de Saúl ("mi lectura", "propongo").
- Sin citas textuales largas: máximo una cita de menos de 15 palabras, con atribución.
- Corrupción: solo casos de récord público con fuente, sin adjetivos. No añadas nombres de personas acusadas que no estén ya en el artículo.

## Reglas del autor (no negociables)
- **Arecibo no aparece.** Ni como origen, ni como ejemplo, ni en enlaces de texto. Si el artículo actual usa Arecibo como ejemplo (un negocio, un pueblo sin señal), cámbialo por un ejemplo genérico ("un negocio pequeño fuera del área metropolitana", "un pueblo de la montaña") o por San Juan si es un piloto. No digas dónde se crió Saúl.
- **Pilotos y pruebas: en San Juan.**
- Solo se nombra a Saúl y a Puny.bz (es COO de Puny.bz, empresa que sirve a negocios pequeños; lleva más de quince años fundando y operando empresas en Puerto Rico; ingeniero eléctrico de la UPR Mayagüez). No menciones ALPFA, Parallel18, aceleradoras, clientes, inversionistas, rondas ni que levantó capital. Autores de libros, instituciones y fuentes sí se nombran.
- No inventes anécdotas ni conversaciones.
- Primera persona, español de Puerto Rico claro, sin jerga. Explica cada sigla la primera vez. Enlaces con texto descriptivo (nunca "aquí").
- No uses rayas largas (—) ni punto y coma decorativo. No uses la frase "Si no llega a Arecibo".
- Enlaces internos a otros artículos: usa `/blog/<slug>`. Slugs que existen: propiedad-no-limosna, uso-los-incentivos-que-critico, el-acceso-no-puede-ser-un-privilegio, no-soy-politico, acceso-a-la-ia-nueva-alfabetizacion, de-quien-es-el-robot, lo-que-le-falta-al-ingreso-universal, la-dignidad-no-se-transfiere, mondragon-no-nacio-en-un-powerpoint, por-que-en-puerto-rico-los-planes-mueren, metricas-que-no-mienten, un-fondo-que-sea-de-todos, ownership-not-handouts-cooperative-ai, ai-governance-non-sovereign-economies. Enlaza a 2 o 3 que vengan al caso.

## Frontmatter
Conserva el frontmatter tal cual (title, date, tags, featured, lang si existe). Solo puedes cambiar `excerpt` si mencionaba Arecibo, y `readTime` (calcula: palabras / 220, redondeado, formato "13 min").

## Formato del markdown (el conversor es simple)
- Bloques separados por UNA línea en blanco. Listas con `- `. Negrita `**x**`, cursiva `*x*`, enlaces `[texto](url)`.
- No uses listas numeradas con `1.` anidadas, ni HTML, ni imágenes, ni notas al pie.
- Si una URL contiene paréntesis, codifícalos (%28 y %29).

## Entrega
- Sobrescribe el archivo del artículo (misma ruta, mismo nombre).
- Si añadiste fuentes nuevas, anéxalas a `/private/tmp/claude-501/s/075938684243/scratchpad/blogs/<slug>.fuentes.md` (créalo si no existe) con: afirmación, URL, frase de respaldo.
- No toques ningún otro archivo. No corras git, build ni navegador.
- Informe final corto: conteo de palabras, qué gráfica(s) y tabla(s) pusiste y con qué fuente, hechos NUEVOS añadidos con su fuente, y cualquier cosa débil o que quitaste.

## Voz: debate, no autoridad (Saúl, 10 dic 2026)
- Escribe como alguien que filosofa en un debate: plantea la pregunta, pone las posiciones enfrentadas con su mejor versión, y deja que decidan **los números y lo que otros países ya probaron**.
- Prohibido apoyarse en autoridad personal: nada de "yo lo sé", "por eso sé", "lo sé porque", "vengo de", "he vendido/cobrado", "créanme". La experiencia de Saúl, si aparece, es contexto de una línea, nunca la prueba.
- En vez de afirmar, pregunta y contesta con evidencia: "¿Construye país un incentivo sin contrato? En 2025, 14% de los decretos auditados...". Cada conclusión nombra el dato o el país que la sostiene.
- Las propuestas se presentan como posición en el debate ("la posición que defiendo es...", "queda abierto si..."), no como certeza. Se dice qué evidencia haría cambiar de opinión.
# Guía de voz para saulgonzalez.pro (decisión del autor, 10 dic 2026)

El autor, Saúl González, rechazó frases como «Uso los incentivos que critico. Por eso sé dónde fallan.» y «No soy político. Vengo del lado de los números.» Sus palabras: "no puedes decir cosas así", "trátalo como un debate, como alguien filosofando", "no digas yo lo sé, sino los números y otros países", "que sea algo para hablar, discutirlo, analizar los números, ver noticias, qué es progreso".

## Qué es el sitio
Un lugar para conversar y discutir ideas de política pública sobre tecnología en Puerto Rico: se plantean preguntas, se miran los números, se comentan noticias y casos de otros países, y se discute qué cuenta como progreso. No es un manifiesto ni una hoja de vida.

## Reglas
1. **Nada de autoridad personal ni certezas de púlpito.** Prohibido: "yo sé", "por eso sé", "lo sé porque", "vengo de", "he vendido/cobrado/hecho nómina", "no soy político", "créanme", "la respuesta es", "lo que necesitamos", "la solución", lemas sentenciosos tipo eslogan. La experiencia del autor aparece solo como contexto breve y neutral (qué hace), nunca como prueba.
2. **Preguntas antes que sentencias.** Los títulos y entradas plantean la pregunta en discusión. Ej.: en vez de "Las políticas que necesitamos" → "Seis políticas para discutir"; en vez de "Propiedad, no limosna" como veredicto → "¿Un cheque o una silla en la mesa?".
3. **La evidencia carga el argumento.** Cada conclusión se apoya en un número con su fuente o en lo que hizo otro país, y se dice qué muestra y qué no prueba. Frases tipo: "los datos del DDEC muestran…", "en Irlanda…", "queda abierto si…".
4. **Posiciones, no dogmas.** La propuesta del autor se presenta como una posición en el debate ("la posición que defiendo", "mi hipótesis", "propongo discutir"), se pone al lado de la mejor versión de la posición contraria, y se dice qué evidencia la haría cambiar.
5. **Invitar a discutir.** Donde quepa: "¿Qué opinas?", "Discutámoslo", "¿Qué número falta aquí?". Sin exagerar: una invitación por sección como máximo.
6. **Tono**: sereno, curioso, respetuoso con quien piensa distinto. Español de Puerto Rico claro. Sin jerga, sin superlativos, sin rayas largas (—), sin punto y coma.
7. **No inventar.** No añadas cifras, citas, anécdotas ni hechos nuevos. No cambies ninguna cifra ni enlace existente. Si una frase de autoridad no se puede reescribir con evidencia que ya esté en el texto, conviértela en pregunta o quítala.
8. Siguen vigentes: no mencionar Arecibo en artículos; pilotos en San Juan; no hablar de levantar capital; en artículos solo se nombra a Saúl y a Puny.bz.

## Puny.bz solo en la bio (Saúl, 10 dic 2026)
Puny.bz no se nombra en artículos, portada, interactivos ni llms.txt. Solo en la sección Bio del sitio. Si hace falta divulgar un interés (por ejemplo Ley 60), se dice "la empresa donde trabajo", sin nombre.
8. Siguen vigentes: no mencionar Arecibo en artículos; pilotos en San Juan; no hablar de levantar capital; en artículos solo se nombra a Saúl y a Puny.bz.

## Marco ideológico (Saúl, 10 dic 2026): capitalista, a favor de la equidad
En palabras del autor: "Yo soy capitalista, esto no es una propuesta socialista o comunista. Es una propuesta para traer equidad en un mundo donde, si dejamos a las grandes corporaciones con todo, el resto terminaremos sin nada. La IA y los robots son ecualizadores y deben ser de la humanidad, para ayudarnos a crecer el potencial de todos, no de unos pocos."
- La propuesta es **pro mercado y pro empresa**: más dueños, más competencia, más gente con capital. No es estatizar, expropiar ni repartir por decreto. La propiedad amplia (cooperativas, acciones de empleados, fondos ciudadanos) se presenta como capitalismo con más participantes.
- El riesgo que se discute es la **concentración**: pocas corporaciones muy grandes quedándose con las ganancias de la IA y la automatización. No es "el capital" ni "los empresarios" en general.
- La IA y los robots se describen como **ecualizadores posibles**: herramientas que pueden ampliar el potencial de todos si el acceso y la propiedad son amplios.
- Evitar lenguaje que suene anticapitalista o de lucha de clases ("el capital explota", "los ricos", "redistribuir la riqueza" como fin, "abolir", "colectivizar"). Preferir: equidad, oportunidad, competencia, acceso, participación, dueños.
- Sigue valiendo todo lo anterior: tono de debate, la evidencia carga el argumento, sin autoridad personal.
