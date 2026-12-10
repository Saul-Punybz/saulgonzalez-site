// Glosario del sitio: definiciones en lenguaje claro, en español e inglés.
// Las definiciones explican; la sección "debate" presenta el mejor argumento de cada lado.

export type CategoriaId = 'ia' | 'trabajo' | 'ingreso' | 'propiedad' | 'gobierno' | 'pr'

export type Bilingue = { es: string; en: string }

export type Termino = {
  /** slug único en minúsculas y con guiones, sin acentos */
  id: string
  categoria: CategoriaId
  termino: Bilingue
  /** siglas u otros nombres con que se conoce */
  tambien?: { es: string[]; en: string[] }
  /** una sola oración, para alguien que nunca oyó el término */
  corta: Bilingue
  /** dos a cuatro párrafos que lo explican a fondo */
  detalle: { es: string[]; en: string[] }
  /** un ejemplo de la vida diaria */
  ejemplo: Bilingue
  /** por qué se discute: el mejor argumento a favor y el mejor en contra */
  debate: Bilingue
  /** ids de otros términos de este glosario */
  relacionados: string[]
  fuente?: { nombre: string; url: string }
}

export const CATEGORIAS: { id: CategoriaId; nombre: Bilingue }[] = [
  { id: 'ia', nombre: { es: 'IA y robots', en: 'AI and robots' } },
  { id: 'trabajo', nombre: { es: 'Trabajo y automatización', en: 'Work and automation' } },
  { id: 'ingreso', nombre: { es: 'Ingreso y servicios', en: 'Income and services' } },
  { id: 'propiedad', nombre: { es: 'Propiedad y capital', en: 'Ownership and capital' } },
  { id: 'gobierno', nombre: { es: 'Política pública', en: 'Public policy' } },
  { id: 'pr', nombre: { es: 'Puerto Rico', en: 'Puerto Rico' } },
]

export const TERMINOS: Termino[] = [
  // ───────────── IA y robots ─────────────
  {
    id: 'inteligencia-artificial',
    categoria: 'ia',
    termino: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
    tambien: { es: ['IA'], en: ['AI'] },
    corta: {
      es: 'Programas de computadora que hacen tareas que antes pedían una persona, como escribir, traducir, reconocer imágenes o contestar preguntas.',
      en: 'Computer programs that do tasks that used to need a person, such as writing, translating, recognizing images or answering questions.',
    },
    detalle: {
      es: [
        'La inteligencia artificial es un nombre amplio para los programas que imitan partes de lo que hace la mente humana. Pueden reconocer una cara en una foto, traducir un texto, recomendar una canción o responder una pregunta. No piensan como una persona. Detectan patrones en muchísimos ejemplos y los usan para dar una respuesta probable. Casi toda la IA de hoy aprende de ejemplos.',
        'Se le muestran millones de textos, imágenes o grabaciones, y el programa ajusta su funcionamiento hasta acertar con frecuencia. Por eso es buena en tareas repetidas y con muchos datos, y puede fallar en situaciones raras que nunca vio. La idea existe desde mediados del siglo veinte, pero avanzó rápido cuando hubo computadoras más potentes y enormes cantidades de datos. Hoy se usa en teléfonos, bancos, hospitales, tiendas y oficinas de gobierno.',
      ],
      en: [
        'Artificial intelligence is a broad name for programs that imitate parts of what the human mind does. They can recognize a face in a photo, translate a text, recommend a song or answer a question. They do not think the way a person does. They find patterns in huge numbers of examples and use them to give a likely answer. Most AI today learns from examples.',
        'It is shown millions of texts, images or recordings, and the program adjusts itself until it is right most of the time. That is why it works well on repeated tasks with plenty of data, and why it can fail in unusual situations it never saw. The idea has existed since the middle of the twentieth century, but it moved fast once computers became more powerful and data became abundant. Today it is used in phones, banks, hospitals, stores and government offices.',
      ],
    },
    ejemplo: {
      es: 'Imagina una panadería en San Juan que usa un programa para predecir cuántas piezas de pan venderá cada día según el clima y el día de la semana. Ese programa es un uso sencillo de IA.',
      en: 'Imagine a bakery in San Juan that uses a program to predict how many loaves it will sell each day based on the weather and the day of the week. That program is a simple use of AI.',
    },
    debate: {
      es: 'Quienes la defienden dicen que baja costos, acelera tareas y puede dar a un negocio pequeño herramientas que antes solo tenían las empresas grandes. Quienes la cuestionan señalan que sus errores son difíciles de ver, que puede reemplazar empleos y que sus beneficios pueden quedar en pocas empresas.',
      en: 'Supporters say it lowers costs, speeds up tasks and can give a small business tools that only large companies used to have. Critics point out that its mistakes are hard to see, that it can replace jobs and that its benefits may end up with a few companies.',
    },
    relacionados: ['ia-generativa', 'algoritmo', 'automatizacion', 'robot'],
  },
  {
    id: 'ia-generativa',
    categoria: 'ia',
    termino: { es: 'IA generativa', en: 'Generative AI' },
    corta: {
      es: 'Un tipo de IA que crea contenido nuevo, como textos, imágenes, audio o código, a partir de lo que una persona le pide.',
      en: 'A type of AI that creates new content, such as text, images, audio or code, from what a person asks of it.',
    },
    detalle: {
      es: [
        'La IA generativa no solo clasifica o predice. Produce algo nuevo. Si le escribes una instrucción, puede redactar una carta, dibujar una imagen o escribir un programa. Lo que produce se parece a los ejemplos con los que aprendió, pero no es una copia exacta. Funciona calculando, paso a paso, qué viene después. En un texto, elige la próxima palabra más probable.',
        'En una imagen, va construyendo los puntos de color. Por eso puede sonar muy segura y aun así equivocarse, porque busca lo plausible y no lo verificado. Se hizo popular entre el público general en los últimos años, cuando los asistentes de conversación se abrieron a cualquier persona con un teléfono o una computadora.',
      ],
      en: [
        'Generative AI does more than sort or predict. It produces something new. If you type an instruction, it can draft a letter, draw an image or write a program. What it produces resembles the examples it learned from, but it is not an exact copy. It works by calculating, step by step, what comes next. In a text, it picks the most likely next word.',
        'In an image, it builds the colored dots a piece at a time. That is why it can sound very sure of itself and still be wrong, because it looks for what is plausible and not for what is verified. It became popular with the general public in recent years, when chat assistants were opened to anyone with a phone or a computer.',
      ],
    },
    ejemplo: {
      es: 'Imagina a la dueña de una tienda en Ponce que le pide a un asistente que escriba la descripción de diez productos nuevos. Ella revisa el texto, corrige un precio equivocado y lo publica.',
      en: 'Imagine a shop owner in Ponce who asks an assistant to write the descriptions of ten new products. She reviews the text, fixes a wrong price and publishes it.',
    },
    debate: {
      es: 'A favor se dice que permite producir más con menos gente y que baja la barrera para quien no tiene presupuesto para contratar diseño o redacción. En contra se dice que puede inventar datos con aparente seguridad, plantea dudas sobre los derechos de autor del material con que aprendió y puede inundar el mundo de contenido de poca calidad.',
      en: 'In favor, people say it lets a few people produce more and lowers the barrier for anyone who cannot afford to hire design or writing help. Against it, people say it can invent facts with apparent confidence, raises questions about the copyright of the material it learned from and can flood the world with low-quality content.',
    },
    relacionados: ['inteligencia-artificial', 'modelo-de-lenguaje', 'agente-de-ia'],
  },
  {
    id: 'modelo-de-lenguaje',
    categoria: 'ia',
    termino: { es: 'Modelo de lenguaje', en: 'Language model' },
    tambien: { es: ['LLM', 'modelo de lenguaje grande'], en: ['LLM', 'large language model'] },
    corta: {
      es: 'Un programa entrenado con enormes cantidades de texto que aprendió a producir y entender lenguaje humano.',
      en: 'A program trained on huge amounts of text that learned to produce and understand human language.',
    },
    detalle: {
      es: [
        'Un modelo de lenguaje es la pieza central de muchos asistentes de conversación. Se entrena leyendo una cantidad inmensa de libros, páginas web y documentos. Con eso aprende cómo se combinan las palabras y qué suele seguir a qué. No guarda una biblioteca que consulta como un buscador. Guarda números, llamados parámetros, que resumen lo que aprendió.',
        'Cuando recibe una pregunta, usa esos números para escribir una respuesta palabra por palabra. Cuanto más grande y mejor entrenado, más versátil suele ser. Entrenar uno grande cuesta mucho dinero y mucha electricidad, y por eso pocas empresas lo hacen. Otras pueden usarlo a través de servicios en internet o instalar versiones abiertas más pequeñas.',
      ],
      en: [
        'A language model is the core piece of many chat assistants. It is trained by reading an immense amount of books, web pages and documents. From that it learns how words fit together and what usually follows what. It does not keep a library that it looks things up in like a search engine. It keeps numbers, called parameters, that summarize what it learned.',
        'When it receives a question, it uses those numbers to write an answer one word at a time. The bigger and better trained it is, the more versatile it tends to be. Training a large one costs a lot of money and a lot of electricity, so few companies do it. Others can use it through internet services or install smaller open versions.',
      ],
    },
    ejemplo: {
      es: 'Imagina un maestro en Mayagüez que le pide a un asistente que explique la fotosíntesis con un ejemplo de su propio patio. El asistente usa un modelo de lenguaje para armar esa explicación.',
      en: 'Imagine a teacher in Mayagüez who asks an assistant to explain photosynthesis using an example from their own backyard. The assistant uses a language model to put that explanation together.',
    },
    debate: {
      es: 'Quienes los defienden dicen que ponen al alcance de cualquiera una ayuda de escritura, traducción y análisis que antes era cara. Quienes los critican dicen que su entrenamiento exige recursos que solo tienen unas pocas empresas y que sus respuestas pueden parecer ciertas sin serlo.',
      en: 'Defenders say they put writing, translation and analysis help within reach of anyone, when it used to be expensive. Critics say their training demands resources that only a few companies have and that their answers can look true without being true.',
    },
    relacionados: ['ia-generativa', 'inteligencia-artificial', 'sesgo-algoritmico'],
  },
  {
    id: 'algoritmo',
    categoria: 'ia',
    termino: { es: 'Algoritmo', en: 'Algorithm' },
    corta: {
      es: 'Una lista de pasos claros que una computadora sigue para resolver un problema o tomar una decisión.',
      en: 'A list of clear steps that a computer follows to solve a problem or make a decision.',
    },
    detalle: {
      es: [
        'Un algoritmo es como una receta de cocina. Dice qué hacer primero, qué hacer después y cuándo parar. La computadora lo sigue al pie de la letra, sin cansarse y sin salirse de lo escrito. Hay algoritmos muy simples, como ordenar una lista de nombres de la A a la Z.',
        'Y hay algoritmos complejos, como el que decide qué publicaciones ves primero en una red social o si un banco aprueba un préstamo. En esos casos importa saber qué datos usa y qué objetivo persigue. La palabra viene de un matemático de la antigüedad, pero hoy se usa sobre todo para hablar de programas que influyen en decisiones de la vida diaria.',
      ],
      en: [
        'An algorithm is like a cooking recipe. It says what to do first, what to do next and when to stop. The computer follows it to the letter, without getting tired and without straying from what is written. Some algorithms are very simple, such as sorting a list of names from A to Z.',
        'Others are complex, such as the one that decides which posts you see first on a social network or whether a bank approves a loan. In those cases it matters what data the algorithm uses and what goal it pursues. The word comes from an ancient mathematician, but today it is mostly used to talk about programs that influence everyday decisions.',
      ],
    },
    ejemplo: {
      es: 'Imagina una aplicación de entregas en San Juan que escoge cuál conductor te llevará el pedido. El algoritmo compara distancia, tiempo y cantidad de pedidos de cada conductor y elige uno.',
      en: 'Imagine a delivery app in San Juan that chooses which driver will bring your order. The algorithm compares distance, time and the number of orders each driver has and picks one.',
    },
    debate: {
      es: 'A favor se dice que un algoritmo aplica la misma regla a todo el mundo y puede ser más consistente que una persona cansada o con prejuicios. En contra se dice que sus reglas pueden ser secretas, que repiten los errores de los datos que usa y que es difícil reclamar una decisión que nadie puede explicar.',
      en: 'In favor, people say an algorithm applies the same rule to everyone and can be more consistent than a tired or prejudiced person. Against it, people say its rules can be secret, that it repeats the mistakes in the data it uses and that it is hard to challenge a decision that nobody can explain.',
    },
    relacionados: ['sesgo-algoritmico', 'inteligencia-artificial', 'rendicion-de-cuentas'],
  },
  {
    id: 'robot',
    categoria: 'ia',
    termino: { es: 'Robot', en: 'Robot' },
    corta: {
      es: 'Una máquina con cuerpo físico que puede hacer tareas en el mundo real, como mover cajas, soldar piezas o limpiar un piso.',
      en: 'A machine with a physical body that can do tasks in the real world, such as moving boxes, welding parts or cleaning a floor.',
    },
    detalle: {
      es: [
        'Un robot es una máquina que se mueve y actúa en el mundo físico. Tiene sensores para percibir lo que lo rodea, un programa que decide qué hacer y piezas, como brazos o ruedas, que ejecutan la acción. No todo robot es una persona de metal. La mayoría tiene forma de brazo, de carrito o de aspiradora. Durante décadas los robots trabajaron en fábricas, repitiendo un mismo movimiento con mucha precisión.',
        'Con la IA, algunos pueden ahora adaptarse a situaciones nuevas, como agarrar objetos de formas distintas o moverse por un almacén con gente. Un robot no es lo mismo que la IA. La IA es el programa que decide. El robot es el cuerpo que actúa. Un robot puede funcionar sin IA y la IA puede funcionar sin ningún robot.',
      ],
      en: [
        'A robot is a machine that moves and acts in the physical world. It has sensors to notice its surroundings, a program that decides what to do and parts, such as arms or wheels, that carry out the action. Not every robot is a metal person. Most look like an arm, a little cart or a vacuum cleaner. For decades robots worked in factories, repeating one movement with great precision.',
        'With AI, some can now adapt to new situations, such as grabbing objects of different shapes or moving through a warehouse with people in it. A robot is not the same thing as AI. AI is the program that decides. The robot is the body that acts. A robot can work without AI, and AI can work without any robot.',
      ],
    },
    ejemplo: {
      es: 'Imagina un almacén cerca del aeropuerto de San Juan donde carritos robotizados llevan las cajas hasta la zona de empaque. Los empleados se quedan revisando pedidos y atendiendo los casos especiales.',
      en: 'Imagine a warehouse near the San Juan airport where robotic carts carry the boxes to the packing area. The employees stay to check orders and handle the special cases.',
    },
    debate: {
      es: 'A favor se dice que los robots hacen el trabajo peligroso o pesado, y que un negocio pequeño con robots puede competir con uno grande. En contra se dice que pueden reemplazar puestos de trabajo y que las ganancias podrían concentrarse en quienes son dueños de las máquinas.',
      en: 'In favor, people say robots do the dangerous or heavy work, and that a small business with robots can compete with a large one. Against it, people say they can replace jobs and that the gains could concentrate among those who own the machines.',
    },
    relacionados: ['automatizacion', 'inteligencia-artificial', 'desplazamiento-laboral'],
  },
  {
    id: 'agente-de-ia',
    categoria: 'ia',
    termino: { es: 'Agente de IA', en: 'AI agent' },
    corta: {
      es: 'Un programa de IA que no solo responde preguntas, sino que realiza una serie de pasos por su cuenta para cumplir un encargo.',
      en: 'An AI program that does not only answer questions but carries out a series of steps on its own to complete an assignment.',
    },
    detalle: {
      es: [
        'Un asistente de conversación normal responde y espera. Un agente de IA recibe una meta y trabaja hacia ella. Puede buscar información, abrir un programa, llenar un formulario, enviar un mensaje y revisar si el resultado quedó bien. Cada paso lo decide el agente, dentro de los permisos que se le dieron.',
        'Para funcionar, el agente combina un modelo de lenguaje con herramientas, como el correo, un calendario o una hoja de cálculo. Lo importante es qué permisos tiene. Un agente que solo puede leer es muy distinto de uno que puede gastar dinero o borrar archivos. Es una idea reciente, y por eso todavía se discute cuánta supervisión humana necesita y quién responde cuando se equivoca.',
      ],
      en: [
        'A normal chat assistant answers and waits. An AI agent receives a goal and works toward it. It can look up information, open a program, fill out a form, send a message and check whether the result came out right. The agent decides each step, within the permissions it was given.',
        'To work, the agent combines a language model with tools, such as email, a calendar or a spreadsheet. What matters is what permissions it has. An agent that can only read is very different from one that can spend money or delete files. It is a recent idea, so people still debate how much human oversight it needs and who is responsible when it makes a mistake.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un dueño de un taller en Caguas que le pide a un agente que consiga tres cotizaciones de un repuesto, las compare y le prepare un borrador de pedido. El dueño lo revisa antes de aprobarlo.',
      en: 'Imagine the owner of a repair shop in Caguas who asks an agent to get three quotes for a spare part, compare them and prepare a draft order. The owner reviews it before approving it.',
    },
    debate: {
      es: 'A favor se dice que los agentes pueden quitar de encima el trabajo de papeleo y darle a un negocio pequeño el apoyo de un equipo completo. En contra se dice que, si se equivocan o los manipulan, pueden hacer daño rápido y que no siempre está claro quién responde.',
      en: 'In favor, people say agents can take paperwork off people’s hands and give a small business the support of a whole team. Against it, people say that if they make mistakes or are manipulated they can do harm quickly, and it is not always clear who is responsible.',
    },
    relacionados: ['modelo-de-lenguaje', 'automatizacion', 'rendicion-de-cuentas'],
  },
  {
    id: 'sesgo-algoritmico',
    categoria: 'ia',
    termino: { es: 'Sesgo algorítmico', en: 'Algorithmic bias' },
    corta: {
      es: 'Cuando un programa trata de forma distinta o injusta a ciertos grupos de personas porque aprendió de datos incompletos o desbalanceados.',
      en: 'When a program treats certain groups of people differently or unfairly because it learned from incomplete or unbalanced data.',
    },
    detalle: {
      es: [
        'Un programa de IA aprende de ejemplos del pasado. Si esos ejemplos reflejan un trato desigual, el programa puede repetirlo sin que nadie se lo haya pedido. También puede fallar con grupos que casi no aparecen en los datos, porque no tiene suficiente información sobre ellos. El sesgo no siempre es intencional.',
        'A veces viene de qué datos se escogieron, de cómo se definió el objetivo o de quién probó el sistema. Detectarlo requiere medir los resultados por grupos y comparar, algo que no siempre se hace. Se ha estudiado en áreas como contratación, crédito, salud y reconocimiento de caras, donde un error tiene consecuencias reales para una persona.',
      ],
      en: [
        'An AI program learns from examples of the past. If those examples reflect unequal treatment, the program can repeat it without anyone asking it to. It can also fail with groups that barely appear in the data, because it has too little information about them. Bias is not always intentional.',
        'Sometimes it comes from which data were chosen, from how the goal was defined or from who tested the system. Finding it requires measuring results by group and comparing them, which is not always done. It has been studied in areas such as hiring, credit, health and face recognition, where a mistake has real consequences for a person.',
      ],
    },
    ejemplo: {
      es: 'Imagina un programa que ayuda a un banco a decidir préstamos y aprendió de décadas de aprobaciones. Si en el pasado se les negaba crédito a ciertos vecindarios, el programa podría seguir haciéndolo, aunque nadie lo haya escrito en sus reglas.',
      en: 'Imagine a program that helps a bank decide on loans and learned from decades of approvals. If certain neighborhoods were denied credit in the past, the program could keep doing so, even though nobody wrote it into its rules.',
    },
    debate: {
      es: 'Quienes piden vigilarlo dicen que las decisiones automáticas necesitan auditorías para que no escondan trato injusto. Quienes piden cautela con las reglas dicen que exigir demasiado puede encarecer el uso de IA para las empresas pequeñas, y que un sistema bien medido puede ser más justo que el juicio humano.',
      en: 'Those who call for monitoring say automatic decisions need audits so they do not hide unfair treatment. Those who urge caution with rules say demanding too much can make AI more expensive for small firms, and that a well-measured system can be fairer than human judgment.',
    },
    relacionados: ['algoritmo', 'rendicion-de-cuentas', 'gobernanza-de-la-tecnologia'],
  },
  {
    id: 'brecha-digital',
    categoria: 'ia',
    termino: { es: 'Brecha digital', en: 'Digital divide' },
    corta: {
      es: 'La distancia entre quienes tienen buen acceso a internet, equipos y conocimientos tecnológicos y quienes no los tienen.',
      en: 'The gap between people who have good access to the internet, devices and tech skills and people who do not.',
    },
    detalle: {
      es: [
        'La brecha digital tiene varias capas. La primera es el acceso: tener internet confiable y una computadora o un teléfono. La segunda es el costo, porque un servicio puede existir y aun así ser muy caro. La tercera son las destrezas, es decir, saber usar las herramientas con seguridad y provecho. Afecta la educación, el empleo y los trámites.',
        'Quien no puede conectarse a una clase en línea, enviar un currículo o hacer un trámite de gobierno desde casa queda en desventaja. Las zonas rurales, las personas mayores y los hogares de menos ingresos suelen estar más expuestos. Con la IA aparece una brecha nueva: la de quienes saben aprovecharla y la de quienes no. Por eso se habla también de alfabetización y de acceso a herramientas.',
      ],
      en: [
        'The digital divide has several layers. The first is access: having reliable internet and a computer or a phone. The second is cost, because a service can exist and still be very expensive. The third is skills, meaning knowing how to use the tools safely and with benefit. It affects education, jobs and paperwork.',
        'Someone who cannot join an online class, send a resume or complete a government procedure from home is at a disadvantage. Rural areas, older people and lower-income households tend to be more exposed. With AI a new gap appears: between those who know how to take advantage of it and those who do not. That is why people also talk about literacy and access to tools.',
      ],
    },
    ejemplo: {
      es: 'Imagina a una señora en un pueblo de la montaña que necesita renovar un permiso. El trámite se hace por internet, pero su señal falla y no tiene una computadora. Tiene que viajar a una oficina lejos de su casa.',
      en: 'Imagine a woman in a mountain town who needs to renew a permit. The procedure is done online, but her signal fails and she has no computer. She has to travel to an office far from home.',
    },
    debate: {
      es: 'A favor de invertir en cerrarla se dice que da a más personas las mismas oportunidades y amplía el mercado de clientes y trabajadores. En contra se dice que el gasto público debe ser medido, y que a veces el mercado y la competencia entre proveedores bajan los precios más rápido que un programa de gobierno.',
      en: 'In favor of investing to close it, people say it gives more people the same opportunities and widens the market of customers and workers. Against it, people say public spending should be measured, and that sometimes the market and competition among providers lower prices faster than a government program.',
    },
    relacionados: ['politica-publica', 'pymes'],
  },
  // ───────────── Trabajo y automatización ─────────────
  {
    id: 'automatizacion',
    categoria: 'trabajo',
    termino: { es: 'Automatización', en: 'Automation' },
    corta: {
      es: 'Usar máquinas o programas para hacer un trabajo que antes hacía una persona.',
      en: 'Using machines or programs to do work that a person used to do.',
    },
    detalle: {
      es: [
        'Automatizar es pasar una tarea a una máquina o a un programa. Puede ser algo físico, como un brazo robótico que empaca cajas, o algo digital, como un sistema que envía facturas solo. En general se automatizan primero las tareas repetitivas y con reglas claras. Casi nunca se automatiza un empleo completo de golpe.',
        'Lo común es que se automaticen partes de las tareas de un puesto, y que la persona pase a hacer el resto, que suele ser más difícil de automatizar. El resultado depende de cada industria y de cada empresa. Ha ocurrido en oleadas desde la revolución industrial, con la imprenta, el tren, la computadora y ahora la IA. Cada oleada cambió qué trabajos existen y cómo se hacen.',
      ],
      en: [
        'To automate is to hand a task to a machine or a program. It can be physical, such as a robotic arm that packs boxes, or digital, such as a system that sends invoices by itself. In general, repetitive tasks with clear rules get automated first. A whole job is almost never automated at once.',
        'What is common is that parts of a job’s tasks get automated, and the person moves on to the rest, which is usually harder to automate. The result depends on each industry and each company. It has happened in waves since the industrial revolution, with the printing press, the train, the computer and now AI. Each wave changed which jobs exist and how they are done.',
      ],
    },
    ejemplo: {
      es: 'Imagina una pequeña oficina contable en Guaynabo cuyo programa ahora clasifica los recibos solo. La contadora dedica ese tiempo a asesorar a sus clientes.',
      en: 'Imagine a small accounting office whose program now sorts receipts by itself. The accountant spends that time advising clients.',
    },
    debate: {
      es: 'A favor se dice que libera a las personas de tareas aburridas, baja precios y permite crecer a negocios que no podían contratar más gente. En contra se dice que puede eliminar puestos más rápido de lo que se crean otros, y que las ganancias pueden quedar en quien es dueño de la tecnología.',
      en: 'In favor, people say it frees people from dull tasks, lowers prices and lets businesses grow that could not hire more people. Against it, people say it can eliminate positions faster than others are created, and that the gains may stay with whoever owns the technology.',
    },
    relacionados: ['desplazamiento-laboral', 'productividad', 'robot', 'readiestramiento'],
  },
  {
    id: 'productividad',
    categoria: 'trabajo',
    termino: { es: 'Productividad', en: 'Productivity' },
    corta: {
      es: 'Cuánto se produce con una cantidad dada de trabajo, tiempo o recursos.',
      en: 'How much gets produced with a given amount of work, time or resources.',
    },
    detalle: {
      es: [
        'La productividad mide cuánto sale de un esfuerzo. Si una persona hacía diez pares de zapatos al día y ahora hace veinte con una máquina, su productividad subió. No significa trabajar más duro. Significa lograr más con lo mismo. Los economistas la consideran una de las claves del bienestar a largo plazo.',
        'Cuando se produce más con lo mismo, hay más bienes y servicios para repartir, y los salarios y las ganancias pueden subir. Pero el aumento no siempre se reparte parejo entre trabajadores, dueños y clientes. La IA y los robots se estudian en gran parte por su posible efecto en la productividad, y por eso importa quién captura ese aumento.',
      ],
      en: [
        'Productivity measures how much comes out of an effort. If a person used to make ten pairs of shoes a day and now makes twenty with a machine, their productivity went up. It does not mean working harder. It means getting more from the same. Economists consider it one of the keys to long-term well-being.',
        'When more is produced with the same inputs, there are more goods and services to share, and wages and profits can rise. But the increase is not always shared evenly among workers, owners and customers. AI and robots are studied largely for their possible effect on productivity, which is why it matters who captures that increase.',
      ],
    },
    ejemplo: {
      es: 'Imagina un restaurante en Santurce donde un sistema de pedidos por tableta reduce los errores y acelera el servicio. Con el mismo personal atienden más mesas por noche.',
      en: 'Imagine a restaurant in Santurce where a tablet ordering system reduces mistakes and speeds up service. With the same staff they serve more tables per night.',
    },
    debate: {
      es: 'A favor se dice que la productividad es la base de que una economía pueda pagar mejores salarios y bajar precios sin que nadie pierda. En contra se dice que el aumento de productividad no garantiza que los salarios suban y que cómo se reparte la ganancia es una decisión aparte.',
      en: 'In favor, people say productivity is the basis for an economy to pay better wages and lower prices without anyone losing. Against it, people say a productivity increase does not guarantee that wages rise and that how the gain is shared is a separate decision.',
    },
    relacionados: ['automatizacion', 'desplazamiento-laboral', 'capital'],
  },
  {
    id: 'desplazamiento-laboral',
    categoria: 'trabajo',
    termino: { es: 'Desplazamiento laboral', en: 'Job displacement' },
    corta: {
      es: 'Cuando una persona pierde su trabajo o parte de sus tareas porque una máquina, un programa u otro cambio económico lo reemplaza.',
      en: 'When a person loses their job or part of their tasks because a machine, a program or another economic change replaces it.',
    },
    detalle: {
      es: [
        'El desplazamiento laboral ocurre cuando un puesto desaparece o se reduce por un cambio tecnológico o económico. No es lo mismo que un despido por mal desempeño. La persona hacía bien su trabajo, pero ya no hace falta o hace falta menos. Suele ser más difícil de lo que parece.',
        'Un trabajador con muchos años en un oficio puede no tener las destrezas que piden los puestos nuevos, o los puestos nuevos pueden estar en otra ciudad. El cambio puede ser rápido para el trabajador aunque sea lento para la economía. Muchos países usan seguro de desempleo, programas de readiestramiento y ayudas para mudarse. Lo que funciona mejor se estudia hace décadas y los resultados varían.',
      ],
      en: [
        'Job displacement happens when a position disappears or shrinks because of a technological or economic change. It is not the same as being fired for poor performance. The person did their job well, but it is no longer needed or is needed less. It is often harder than it looks.',
        'A worker with many years in a trade may not have the skills that new positions ask for, or the new positions may be in another city. The change can be fast for the worker even if it is slow for the economy. Many countries use unemployment insurance, retraining programs and help with moving. What works best has been studied for decades and results vary.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un cajero de un supermercado en Carolina cuyo turno se reduce porque la tienda instaló cajas de autoservicio. Ahora trabaja menos horas, o tendría que aprender otro oficio.',
      en: 'Imagine a supermarket cashier in Carolina whose shift gets cut because the store installed self-checkout lanes. Now they work fewer hours, or they would have to learn another trade.',
    },
    debate: {
      es: 'Quienes ven la tecnología con optimismo dicen que históricamente los cambios han creado más puestos de los que eliminaron, y que frenarla sale caro para todos. Quienes tienen reservas dicen que este cambio puede ser más rápido que los anteriores y que la persona afectada soporta el costo mientras otros reciben el beneficio.',
      en: 'Those optimistic about technology say that historically such changes have created more jobs than they eliminated, and that blocking them is costly for everyone. Those with reservations say this change may be faster than earlier ones and that the affected person bears the cost while others receive the benefit.',
    },
    relacionados: ['automatizacion', 'readiestramiento', 'garantia-de-empleo', 'ingreso-basico-universal'],
  },
  {
    id: 'readiestramiento',
    categoria: 'trabajo',
    termino: { es: 'Readiestramiento', en: 'Retraining' },
    tambien: { es: ['reciclaje laboral'], en: ['reskilling'] },
    corta: {
      es: 'Programas para que una persona aprenda destrezas nuevas y pueda cambiar de oficio o mantenerse vigente.',
      en: 'Programs that help a person learn new skills so they can change trades or stay current.',
    },
    detalle: {
      es: [
        'El readiestramiento es educación para quien ya trabajó. Puede ser un curso corto, un certificado técnico, una práctica en una empresa o clases en la noche. El objetivo es pasar de un oficio que se reduce a otro que tiene demanda. Funciona mejor cuando se conecta con puestos reales.',
        'Si el curso se diseña junto con las empresas que van a contratar, hay más probabilidad de que el egresado consiga empleo. Si el curso enseña algo que nadie pide, la persona pierde tiempo y dinero. Lo ofrecen gobiernos, universidades, sindicatos y empresas. Los resultados varían mucho de un programa a otro, y por eso se insiste en medirlos.',
      ],
      en: [
        'Retraining is education for someone who has already worked. It can be a short course, a technical certificate, an internship at a company or night classes. The goal is to move from a trade that is shrinking to one that is in demand. It works best when it connects to real jobs.',
        'If the course is designed together with the companies that will hire, graduates are more likely to find work. If the course teaches something nobody asks for, the person loses time and money. Governments, universities, unions and companies offer it. Results vary a lot from one program to another, which is why people insist on measuring them.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un mecánico de Humacao que toma un curso de seis meses para reparar vehículos eléctricos. Al terminar, un taller de la zona lo contrata para esa área.',
      en: 'Imagine a mechanic from Humacao who takes a six-month course on repairing electric vehicles. When he finishes, a local shop hires him for that area.',
    },
    debate: {
      es: 'A favor se dice que es la forma de ayudar a la gente a adaptarse sin dar dinero sin condiciones, y que mantiene a la persona activa en el mercado de trabajo. En contra se dice que muchos programas no producen empleos, que no todos pueden cambiar de oficio y que a veces los puestos nuevos no llegan.',
      en: 'In favor, people say it helps people adapt without giving unconditional money, and keeps the person active in the job market. Against it, people say many programs do not produce jobs, that not everyone can switch trades and that sometimes the new positions do not arrive.',
    },
    relacionados: ['desplazamiento-laboral', 'politica-publica', 'indicador'],
  },
  {
    id: 'garantia-de-empleo',
    categoria: 'trabajo',
    termino: { es: 'Garantía de empleo', en: 'Job guarantee' },
    corta: {
      es: 'Una propuesta en la que el gobierno ofrece un trabajo con un salario básico a toda persona que quiera trabajar y no encuentre empleo.',
      en: 'A proposal in which the government offers a job at a basic wage to any person who wants to work and cannot find employment.',
    },
    detalle: {
      es: [
        'La garantía de empleo busca que nadie que quiera trabajar se quede sin hacerlo. El gobierno, directamente o con organizaciones comunitarias, ofrece puestos en tareas útiles, como cuidado de parques, apoyo en escuelas o reparaciones comunitarias. El pago es un salario básico. Se diferencia de un ingreso básico porque exige trabajar a cambio del pago. Quienes la proponen dicen que el trabajo da estructura, experiencia y dignidad.',
        'Hay antecedentes parciales, como los programas de empleo público de la época de la Gran Depresión en Estados Unidos y programas rurales en otros países. Nunca se ha aplicado a escala completa en una economía grande, así que muchos detalles son debatidos, como el salario, el tipo de tareas y cómo evitar competir con empresas privadas.',
      ],
      en: [
        'A job guarantee aims to make sure nobody who wants to work is left without work. The government, directly or with community organizations, offers positions in useful tasks, such as park care, school support or neighborhood repairs. The pay is a basic wage. It differs from a basic income because it asks for work in exchange for pay.',
        'Supporters say work gives structure, experience and dignity. There are partial precedents, such as the public employment programs of the Great Depression era in the United States and rural programs in other countries. It has never been applied at full scale in a large economy, so many details are debated, such as the wage, the kind of tasks and how to avoid competing with private companies.',
      ],
    },
    ejemplo: {
      es: 'Imagina a una joven en un barrio de San Juan que no consigue empleo. Mediante un programa de este tipo, trabaja en la limpieza y el cuidado de un parque comunitario y recibe un salario básico mientras busca algo mejor.',
      en: 'Imagine a young woman in a San Juan neighborhood who cannot find a job. Through a program of this kind, she works on cleaning and caring for a community park and receives a basic wage while she looks for something better.',
    },
    debate: {
      es: 'A favor se dice que da una base de empleo y que el trabajo mantiene destrezas y conexiones. En contra se dice que sería caro de administrar, que el gobierno podría crear puestos poco productivos y que podría presionar los salarios del sector privado.',
      en: 'In favor, people say it provides an employment floor and that work keeps up skills and connections. Against it, people say it would be costly to run, that the government could create low-productivity positions and that it could put pressure on private-sector wages.',
    },
    relacionados: ['ingreso-basico-universal', 'desplazamiento-laboral', 'politica-publica'],
  },
  {
    id: 'economia-de-plataformas',
    categoria: 'trabajo',
    termino: { es: 'Economía de plataformas', en: 'Platform economy' },
    tambien: { es: ['economía de trabajos esporádicos'], en: ['gig economy'] },
    corta: {
      es: 'Un modo de trabajar y comprar en el que una aplicación conecta a clientes con personas que ofrecen un servicio por encargo.',
      en: 'A way of working and buying in which an app connects customers with people who offer a service on demand.',
    },
    detalle: {
      es: [
        'En la economía de plataformas, una aplicación hace de intermediaria. Conecta a quien necesita algo, como un viaje, una entrega o una limpieza, con quien puede hacerlo. La plataforma cobra una comisión por cada trabajo. Quien presta el servicio suele ser contratista independiente, no empleado. Tiene ventajas claras. Hay flexibilidad de horario, es fácil empezar y los clientes encuentran servicios rápido.',
        'También tiene dudas. Los ingresos pueden variar mucho de semana a semana y la persona suele asumir gastos propios, como el vehículo y la gasolina. La plataforma controla las reglas, los precios y los datos. Eso ha provocado discusiones en muchos países sobre cómo clasificar a estos trabajadores y quién debe proteger sus derechos.',
      ],
      en: [
        'In the platform economy, an app acts as the middleman. It connects someone who needs something, such as a ride, a delivery or a cleaning, with someone who can do it. The platform charges a fee for every job. The person providing the service is usually an independent contractor, not an employee. It has clear advantages. Hours are flexible, it is easy to get started and customers find services quickly.',
        'It also has open questions. Income can vary a lot from week to week and the person usually covers their own costs, such as the vehicle and gas. The platform controls the rules, the prices and the data. That has led to debates in many countries about how to classify these workers and who should protect their rights.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un conductor en San Juan que hace entregas a ratos libres usando una aplicación. Le conviene la flexibilidad, pero no tiene vacaciones pagadas ni seguro de salud del trabajo.',
      en: 'Imagine a driver in San Juan who makes deliveries in spare hours using an app. The flexibility suits them, but they have no paid vacation or employer health insurance.',
    },
    debate: {
      es: 'A favor se dice que ofrece ingresos a quien no los tenía y flexibilidad para quien la necesita, y que abre mercado a negocios pequeños. En contra se dice que concentra poder en la plataforma, que traslada riesgos al trabajador y que puede pagar poco una vez que domina el mercado.',
      en: 'In favor, people say it offers income to those who had none and flexibility to those who need it, and opens a market to small businesses. Against it, people say it concentrates power in the platform, shifts risks to the worker and can pay little once it dominates the market.',
    },
    relacionados: ['cooperativa-de-plataforma', 'concentracion-de-mercado', 'pymes'],
  },
  // ───────────── Ingreso y servicios ─────────────
  {
    id: 'ingreso-basico-universal',
    categoria: 'ingreso',
    termino: { es: 'Ingreso básico universal', en: 'Universal basic income' },
    tambien: { es: ['IBU'], en: ['UBI'] },
    corta: {
      es: 'Un pago regular en efectivo que el gobierno da a todas las personas, sin importar si trabajan, y que pueden gastar como quieran.',
      en: 'A regular cash payment that the government gives to every person, whether or not they work, and that they can spend as they wish.',
    },
    detalle: {
      es: [
        'Un ingreso básico universal tiene cuatro rasgos. Es en efectivo, es regular, es para todas las personas y no exige nada a cambio. Cada quien decide en qué lo gasta, ya sea la renta, la comida, un curso o el inicio de un negocio. Quienes lo proponen lo ven como un piso de seguridad que ayuda en tiempos de cambio tecnológico. Hay versiones que reemplazan otras ayudas y versiones que se suman a ellas.',
        'Su costo depende de cuánto se pague y de cómo se financie, ya sea con impuestos, con ingresos de recursos o con otros fondos. Se ha probado en pruebas piloto en varios países y ciudades, con grupos pequeños y por tiempo limitado. Ninguna economía grande lo ha adoptado de manera permanente para toda su población, así que lo que pasaría a gran escala es materia de debate.',
      ],
      en: [
        'A universal basic income has four features. It is in cash, it is regular, it goes to every person and it asks for nothing in return. Each person decides how to spend it, whether on rent, food, a course or starting a business. Supporters see it as a safety floor that helps in times of technological change. Some versions replace other benefits and some are added on top of them.',
        'Its cost depends on how much is paid and how it is financed, whether through taxes, income from resources or other funds. It has been tested in pilot programs in several countries and cities, with small groups and for limited periods. No large economy has adopted it permanently for its whole population, so what would happen at full scale is a matter of debate.',
      ],
    },
    ejemplo: {
      es: 'Imagina una familia en Cayey que recibe cada mes una cantidad fija. La usan para pagar la luz, y un mes, para comprar el equipo que el padre necesita para empezar un pequeño negocio de reparaciones.',
      en: 'Imagine a family in Cayey that receives a fixed amount each month. They use it to pay the electric bill and, one month, to buy the equipment the father needs to start a small repair business.',
    },
    debate: {
      es: 'A favor se dice que da libertad y seguridad, simplifica los trámites y respeta que cada persona sabe mejor qué necesita. En contra se dice que su costo puede ser muy alto, que podría desanimar el trabajo en algunos casos y que ese dinero podría rendir más si se usa en servicios dirigidos.',
      en: 'In favor, people say it gives freedom and security, simplifies paperwork and respects that each person knows best what they need. Against it, people say its cost could be very high, that it could discourage work in some cases and that the money might go further if used on targeted services.',
    },
    relacionados: ['servicios-basicos-universales', 'transferencia-condicionada', 'dividendo-ciudadano', 'garantia-de-empleo'],
  },
  {
    id: 'servicios-basicos-universales',
    categoria: 'ingreso',
    termino: { es: 'Servicios básicos universales', en: 'Universal basic services' },
    tambien: { es: ['SBU'], en: ['UBS'] },
    corta: {
      es: 'La idea de que el gobierno garantice a todos ciertos servicios esenciales, como salud, educación o transporte, en vez de dar dinero en efectivo.',
      en: 'The idea that the government guarantees everyone certain essential services, such as health, education or transport, instead of giving cash.',
    },
    detalle: {
      es: [
        'Con los servicios básicos universales, en lugar de dar dinero, el Estado provee directamente lo esencial. Puede ser atención médica, escuela, transporte público, internet o vivienda. Se financia con impuestos y todos tienen acceso, no solo los de menos ingresos. Quienes lo proponen dicen que ciertos servicios son más baratos cuando se compran en grupo y que dar el servicio asegura que el recurso llegue a su destino.',
        'Quienes prefieren el dinero en efectivo dicen que cada persona sabe mejor qué necesita. En muchos países ya existen servicios universales, como escuelas públicas o sistemas de salud. La discusión actual es si deberían ampliarse a más áreas, y quién debe prestarlos, el gobierno o empresas privadas bajo contrato.',
      ],
      en: [
        'With universal basic services, instead of giving money, the state directly provides the essentials. It can be medical care, school, public transport, internet or housing. It is funded by taxes and everyone has access, not only people with lower incomes. Supporters say certain services are cheaper when bought as a group and that providing the service makes sure the resource reaches its destination.',
        'Those who prefer cash say each person knows best what they need. Many countries already have universal services, such as public schools or health systems. The current debate is whether they should be widened to more areas, and who should provide them, the government or private companies under contract.',
      ],
    },
    ejemplo: {
      es: 'Imagina un pueblo de la isla donde todos los vecinos tienen acceso a internet de buena velocidad que paga el gobierno. Los estudiantes, los comerciantes y los jubilados lo usan sin pagar una factura mensual.',
      en: 'Imagine a town on the island where all residents have access to good-speed internet that the government pays for. Students, shopkeepers and retirees use it without paying a monthly bill.',
    },
    debate: {
      es: 'A favor se dice que asegura lo esencial a todos y que los servicios comprados en grande pueden costar menos que si cada persona los compra por separado. En contra se dice que el gobierno puede prestarlos con poca eficiencia, que reduce la elección y que la competencia entre proveedores privados suele mejorar la calidad.',
      en: 'In favor, people say it secures the essentials for everyone and that services bought at scale can cost less than if each person buys them separately. Against it, people say the government may provide them inefficiently, that it reduces choice and that competition among private providers often improves quality.',
    },
    relacionados: ['ingreso-basico-universal', 'transferencia-condicionada', 'politica-publica'],
  },
  {
    id: 'transferencia-condicionada',
    categoria: 'ingreso',
    termino: { es: 'Transferencia condicionada', en: 'Conditional cash transfer' },
    corta: {
      es: 'Un pago del gobierno a familias de bajos ingresos con una condición, como que los hijos vayan a la escuela o asistan al médico.',
      en: 'A government payment to low-income families with a condition, such as their children attending school or going to the doctor.',
    },
    detalle: {
      es: [
        'En una transferencia condicionada, la familia recibe dinero si cumple con algo acordado. Por ejemplo, que los niños asistan a clases, que se vacunen o que la madre vaya a los chequeos de embarazo. El pago ayuda hoy a la familia y la condición busca mejorar el futuro de los hijos.',
        'Es diferente al ingreso básico universal porque se dirige solo a ciertos hogares y exige algo. Se hizo conocida por programas como Bolsa Família en Brasil y Progresa en México, que luego se estudiaron en muchos países. Su efecto depende del diseño. Funciona mejor si hay escuelas y clínicas accesibles. Si no las hay, la condición se vuelve difícil de cumplir para quien más lo necesita.',
      ],
      en: [
        'In a conditional cash transfer, the family receives money if it meets something agreed upon. For example, children attend class, get vaccinated or the mother goes to prenatal checkups. The payment helps the family today and the condition aims to improve the children’s future. It differs from a universal basic income because it targets only certain households and asks for something.',
        'It became known through programs such as Bolsa Família in Brazil and Progresa in Mexico, which were later studied in many countries. Its effect depends on the design. It works best if schools and clinics are accessible. If they are not, the condition becomes hard to meet for the people who need it most.',
      ],
    },
    ejemplo: {
      es: 'Imagina una madre en un barrio de Ponce que recibe un pago cada mes si sus hijos asisten a la escuela y tienen sus vacunas al día. Usa el dinero para uniformes y transporte.',
      en: 'Imagine a mother in a Ponce neighborhood who receives a payment every month if her children attend school and have their vaccines up to date. She uses the money for uniforms and transportation.',
    },
    debate: {
      es: 'A favor se dice que enfoca el dinero en quien más lo necesita y que la condición fomenta hábitos que dan frutos a largo plazo. En contra se dice que las condiciones pueden ser un trámite pesado y castigar a quien no puede cumplirlas, y que dar el dinero sin condiciones respeta más a las familias.',
      en: 'In favor, people say it focuses money on those who need it most and that the condition encourages habits that pay off in the long run. Against it, people say conditions can be a heavy bureaucratic burden and punish those who cannot meet them, and that giving the money without conditions respects families more.',
    },
    relacionados: ['ingreso-basico-universal', 'servicios-basicos-universales', 'indicador'],
  },
  {
    id: 'dividendo-ciudadano',
    categoria: 'ingreso',
    termino: { es: 'Dividendo ciudadano', en: 'Citizen dividend' },
    tambien: { es: ['Fondo Permanente de Alaska'], en: ['Alaska Permanent Fund Dividend'] },
    corta: {
      es: 'Un pago anual a los residentes de un lugar que sale de las ganancias de un fondo común, como el de los recursos naturales de la región.',
      en: 'A yearly payment to the residents of a place that comes from the earnings of a shared fund, such as one built from the region’s natural resources.',
    },
    detalle: {
      es: [
        'Un dividendo ciudadano funciona como el dividendo de una empresa. Si tienes acciones y la empresa gana, recibes una parte. Aquí los dueños son los residentes, y el fondo es de todos. El gobierno invierte el dinero del fondo y reparte una parte de las ganancias entre la población. El ejemplo más conocido es el Fondo Permanente de Alaska, creado con dinero del petróleo.',
        'Cada año paga un dividendo a los residentes que cumplen los requisitos. Lo interesante es que el fondo se invierte y el pago sale de lo que gana, no del capital original. Se menciona en discusiones sobre cómo repartir los beneficios de la IA, por ejemplo con un fondo que sea dueño de acciones de empresas y reparta lo que gane. Es una idea, no una política que exista en muchos lugares.',
      ],
      en: [
        'A citizen dividend works like a company dividend. If you hold shares and the company earns money, you receive a part. Here the owners are the residents, and the fund belongs to everyone. The government invests the fund’s money and shares a portion of the earnings with the population. The best-known example is the Alaska Permanent Fund, created with oil money. Each year it pays a dividend to residents who meet the requirements.',
        'What is notable is that the fund is invested and the payment comes from what it earns, not from the original capital. It comes up in discussions on how to share the benefits of AI, for example through a fund that owns shares in companies and distributes what it earns. It is an idea, not a policy that exists in many places.',
      ],
    },
    ejemplo: {
      es: 'Imagina un fondo hipotético de la isla que invierte en una parte de las empresas que crecen. Cada año, todos los residentes reciben un pago pequeño con las ganancias, igual para una familia de Lares que para una de Guaynabo.',
      en: 'Imagine a hypothetical island fund that invests in a portion of growing companies. Each year, all residents receive a small payment from the earnings, the same for a family in Lares as for one in Guaynabo.',
    },
    debate: {
      es: 'A favor se dice que hace a todos dueños de una parte de la economía y que el pago sale de ganancias y no de impuestos nuevos. En contra se dice que el fondo puede perder valor, que el gobierno puede usarlo por motivos políticos y que el pago puede ser demasiado pequeño para cambiar la vida de alguien.',
      en: 'In favor, people say it makes everyone an owner of part of the economy and that the payment comes from earnings and not from new taxes. Against it, people say the fund can lose value, that the government can use it for political reasons and that the payment may be too small to change anyone’s life.',
    },
    relacionados: ['fondo-de-capital-ciudadano', 'ingreso-basico-universal', 'capital'],
  },
  // ───────────── Propiedad y capital ─────────────
  {
    id: 'capital',
    categoria: 'propiedad',
    termino: { es: 'Capital', en: 'Capital' },
    corta: {
      es: 'Los bienes y el dinero que se usan para producir más, como máquinas, edificios, programas, terrenos o acciones de una empresa.',
      en: 'The goods and money used to produce more, such as machines, buildings, software, land or shares of a company.',
    },
    detalle: {
      es: [
        'En economía, capital es lo que se tiene para producir riqueza. Una panadería tiene hornos, un local para vender y dinero para comprar harina. Todo eso es capital. Quien trabaja recibe un salario. Quien es dueño del capital recibe ganancias, alquileres o intereses. Hoy el capital incluye cosas que no se tocan, como una marca, un programa o una base de datos.',
        'Con la IA y los robots, el capital puede hacer más trabajo que antes, y por eso cobra importancia saber quién es dueño de él. Una idea frecuente en estos debates es que, si el trabajo humano pesa menos en la producción, conviene que más gente tenga una parte del capital, y no solo un salario.',
      ],
      en: [
        'In economics, capital is what you hold to produce wealth. A bakery has ovens, a storefront to sell from and money to buy flour. All of that is capital. A worker receives a wage. The owner of capital receives profits, rents or interest. Today capital includes things you cannot touch, such as a brand, a program or a database.',
        'With AI and robots, capital can do more of the work than before, so it matters more who owns it. A common idea in these debates is that if human labor weighs less in production, it makes sense for more people to hold a share of capital, and not only a wage.',
      ],
    },
    ejemplo: {
      es: 'Imagina a una mujer en Aguadilla que ahorra y compra una máquina de impresión para su pequeño negocio. La máquina es capital y produce ingresos aunque ella se tome un día libre.',
      en: 'Imagine a woman in Aguadilla who saves up and buys a printing machine for her small business. The machine is capital and produces income even when she takes a day off.',
    },
    debate: {
      es: 'A favor de que más gente tenga capital se dice que reparte mejor los beneficios del crecimiento y que da estabilidad a las familias. En contra se dice que acumular capital exige ahorrar, algo que no todos pueden hacer, y que ampliar su tenencia debe hacerse sin desanimar la inversión.',
      en: 'In favor of more people holding capital, people say it spreads the benefits of growth better and gives families stability. Against it, people say building capital requires saving, which not everyone can do, and that widening ownership must be done without discouraging investment.',
    },
    relacionados: ['fondo-de-capital-ciudadano', 'esop', 'equidad', 'concentracion-de-mercado'],
  },
  {
    id: 'equidad',
    categoria: 'propiedad',
    termino: { es: 'Equidad', en: 'Equity (fairness)' },
    tambien: { es: ['no es lo mismo que igualdad'], en: ['not the same as equality'] },
    corta: {
      es: 'Dar a cada persona lo que necesita para tener una oportunidad real, aunque eso no sea lo mismo para todas.',
      en: 'Giving each person what they need to have a real opportunity, even if that is not the same for everyone.',
    },
    detalle: {
      es: [
        'Igualdad significa dar lo mismo a todos. Equidad significa dar a cada quien lo que necesita para llegar al mismo punto de partida. Si dos personas quieren ver un juego por encima de una verja y una es más baja, igualdad es darles la misma caja. Equidad es darle una caja más alta a la persona más baja. En política y economía, equidad suele referirse a las oportunidades y no al resultado final.',
        'Se trata de que más personas puedan participar, tener un negocio, aprender y ser dueñas de algo. Quienes la defienden suelen hablar de más competencia y más dueños. La palabra también se usa en finanzas con otro sentido, el de tener acciones o una parte de una empresa. En inglés, equity cubre los dos significados, y por eso conviene fijarse en el contexto.',
      ],
      en: [
        'Equality means giving everyone the same. Equity means giving each person what they need to reach the same starting point. If two people want to watch a game over a fence and one is shorter, equality is giving them the same box. Equity is giving the shorter person a taller box. In politics and economics, equity usually refers to opportunities and not to the final result.',
        'It is about more people being able to take part, run a business, learn and own something. Those who defend it often talk about more competition and more owners. The word is also used in finance with another meaning, that of holding shares or a part of a company. In English, equity covers both meanings, so it helps to watch the context.',
      ],
    },
    ejemplo: {
      es: 'Imagina un programa de préstamos para pequeños negocios en la isla. Igualdad sería ofrecer el mismo monto a todos. Equidad sería incluir asesoría y un monto ajustado para quien empieza sin historial de crédito.',
      en: 'Imagine a small-business loan program on the island. Equality would be offering the same amount to everyone. Equity would be including advice and an adjusted amount for someone starting out without a credit history.',
    },
    debate: {
      es: 'A favor se dice que tratar igual a quienes parten de puntos distintos mantiene las diferencias, y que ayudar a que más gente compita beneficia a toda la economía. En contra se dice que decidir quién necesita qué es difícil y puede ser arbitrario, y que las mismas reglas para todos son más fáciles de aplicar y de defender.',
      en: 'In favor, people say treating equally those who start from different points keeps the differences in place, and that helping more people compete benefits the whole economy. Against it, people say deciding who needs what is difficult and can be arbitrary, and that the same rules for everyone are easier to apply and defend.',
    },
    relacionados: ['capital', 'cuentas-de-patrimonio-al-nacer', 'indicador', 'politica-publica'],
  },
  {
    id: 'cooperativa',
    categoria: 'propiedad',
    termino: { es: 'Cooperativa', en: 'Cooperative' },
    corta: {
      es: 'Un negocio que es propiedad de las personas que lo usan o que trabajan en él, y donde cada una tiene un voto.',
      en: 'A business owned by the people who use it or work in it, where each one has a vote.',
    },
    detalle: {
      es: [
        'Una cooperativa es una empresa con dueños múltiples. Los dueños pueden ser los clientes, como en una cooperativa de ahorro y crédito, o los trabajadores, como en una cooperativa de trabajo, o los productores, como en una cooperativa de agricultores. Cada miembro tiene un voto, sin importar cuánto aportó. Las ganancias se reparten entre los miembros según su participación o uso. Vive en el mercado como cualquier otra empresa.',
        'Compite, cobra y paga impuestos según su tipo. Lo que cambia es quién es dueño y quién decide. Hay cooperativas desde hace más de un siglo en muchos países. Una de las más estudiadas es el grupo Mondragón, en España, que reúne cooperativas de industria, comercio y finanzas. En Puerto Rico hay cooperativas de ahorro y crédito, de seguros y de otros sectores.',
      ],
      en: [
        'A cooperative is a business with many owners. The owners can be customers, as in a credit union, or workers, as in a worker cooperative, or producers, as in a farmers’ cooperative. Each member has one vote, no matter how much they contributed. Profits are shared among members according to their participation or use. It lives in the market like any other business.',
        'It competes, charges and pays taxes according to its type. What changes is who owns it and who decides. Cooperatives have existed for over a century in many countries. One of the most studied is the Mondragon group in Spain, which brings together cooperatives in industry, retail and finance. In Puerto Rico there are credit unions, insurance cooperatives and others.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un grupo de caficultores de Yauco que se unen en una cooperativa para tostar, empacar y vender su café. Comparten los costos y cada uno vota en las decisiones de la cooperativa.',
      en: 'Imagine a group of coffee growers from Yauco who join together in a cooperative to roast, pack and sell their coffee. They share the costs and each votes on the cooperative’s decisions.',
    },
    debate: {
      es: 'A favor se dice que reparte la propiedad entre más personas, alinea los intereses de dueños y usuarios y mantiene el negocio arraigado en la comunidad. En contra se dice que conseguir capital para crecer puede ser más difícil y que decidir entre muchos puede ser lento.',
      en: 'In favor, people say it spreads ownership among more people, aligns the interests of owners and users and keeps the business rooted in the community. Against it, people say raising capital to grow can be harder and that deciding among many can be slow.',
    },
    relacionados: ['cooperativa-de-plataforma', 'esop', 'pymes', 'concentracion-de-mercado'],
  },
  {
    id: 'cooperativa-de-plataforma',
    categoria: 'propiedad',
    termino: { es: 'Cooperativa de plataforma', en: 'Platform cooperative' },
    corta: {
      es: 'Una aplicación o servicio en línea que es propiedad de quienes lo usan o trabajan en él, y no de inversionistas externos.',
      en: 'An app or online service owned by the people who use it or work on it, and not by outside investors.',
    },
    detalle: {
      es: [
        'Una cooperativa de plataforma toma la idea de la cooperativa y la lleva a internet. Puede ser una aplicación de transporte cuyos dueños son los conductores, o una plataforma de servicios del hogar cuyos dueños son quienes limpian y reparan. Los miembros votan sobre las comisiones, las reglas y el uso de los datos.',
        'La diferencia con una plataforma común está en quién se queda con las ganancias y quién decide. En la plataforma común, los inversionistas son los dueños. En la cooperativa, los dueños son quienes la usan. Existen ejemplos pequeños en varios países y es un modelo todavía joven. Su mayor reto es competir contra plataformas muy grandes con mucho capital para crecer.',
      ],
      en: [
        'A platform cooperative takes the idea of a cooperative and brings it online. It can be a ride app whose owners are the drivers, or a home services platform whose owners are those who clean and repair. Members vote on fees, rules and how data is used.',
        'The difference from an ordinary platform is who keeps the profits and who decides. In an ordinary platform, investors are the owners. In the cooperative, the owners are those who use it. There are small examples in several countries and it is still a young model. Its biggest challenge is competing against very large platforms with lots of capital to grow.',
      ],
    },
    ejemplo: {
      es: 'Imagina una aplicación de entregas de comida de Río Piedras cuyos dueños son los restaurantes pequeños y los repartidores. La comisión es menor y cualquier ganancia se reparte entre ellos.',
      en: 'Imagine a food delivery app in Río Piedras owned by the small restaurants and the couriers. The fee is lower and any profit is shared among them.',
    },
    debate: {
      es: 'A favor se dice que permite aprovechar la tecnología sin que unos pocos inversionistas se queden con casi todo, y que añade competencia a un mercado dominado por pocas plataformas. En contra se dice que crecer sin inversionistas es difícil, que la tecnología cuesta y que las cooperativas pueden ser lentas para decidir.',
      en: 'In favor, people say it allows taking advantage of technology without a few investors keeping nearly everything, and that it adds competition to a market dominated by a few platforms. Against it, people say growing without investors is hard, that technology costs money and that cooperatives can be slow to decide.',
    },
    relacionados: ['cooperativa', 'economia-de-plataformas', 'concentracion-de-mercado'],
  },
  {
    id: 'fondo-de-capital-ciudadano',
    categoria: 'propiedad',
    termino: { es: 'Fondo de capital ciudadano', en: 'Citizens’ capital fund' },
    tambien: { es: ['fondo soberano de riqueza'], en: ['sovereign wealth fund'] },
    corta: {
      es: 'Un fondo de inversión de todo un país o región que posee acciones y otros bienes y reparte sus ganancias entre la población.',
      en: 'An investment fund for a whole country or region that holds shares and other assets and shares its earnings with the population.',
    },
    detalle: {
      es: [
        'Un fondo soberano de riqueza es un gran fondo de inversión que pertenece a un gobierno. Se nutre de ingresos públicos, como la venta de recursos naturales, y se invierte en acciones, bonos y otros bienes. Las ganancias se usan para el bien común o se reparten a la población. Países como Noruega tienen fondos de este tipo, financiados con el petróleo.',
        'La idea de un fondo de capital ciudadano la lleva más allá: que el fondo sea de los ciudadanos y que se alimente también de aportes de las empresas que se benefician de la IA, como una parte de sus acciones. En todos los casos, lo importante es cómo se gobierna el fondo. Quién decide en qué invierte, cuánto se retira y cómo se informa a la gente, define si funciona o no.',
      ],
      en: [
        'A sovereign wealth fund is a large investment fund owned by a government. It is fed by public income, such as the sale of natural resources, and invested in shares, bonds and other assets. The earnings are used for the common good or shared with the population. Countries such as Norway have funds of this type, financed by oil.',
        'The idea of a citizens’ capital fund takes it further: that the fund belongs to citizens and is also fed by contributions from companies that benefit from AI, such as a portion of their shares. In every case, what matters is how the fund is governed. Who decides what it invests in, how much is withdrawn and how people are informed determines whether it works.',
      ],
    },
    ejemplo: {
      es: 'Imagina un fondo hipotético que recibe una pequeña parte de las acciones de empresas tecnológicas que operan en la isla. Con los años, sus ganancias pagan becas y un dividendo para los residentes.',
      en: 'Imagine a hypothetical fund that receives a small share of the stock of technology companies operating on the island. Over the years, its earnings pay for scholarships and a dividend for residents.',
    },
    debate: {
      es: 'A favor se dice que hace a toda la población dueña de una parte de la economía y que crea una fuente de ingreso que no depende de impuestos nuevos. En contra se dice que un fondo público puede ser mal administrado o politizado y que exigir acciones a las empresas puede ahuyentar la inversión.',
      en: 'In favor, people say it makes the whole population an owner of part of the economy and creates an income source that does not depend on new taxes. Against it, people say a public fund can be poorly managed or politicized and that requiring shares from companies can scare off investment.',
    },
    relacionados: ['dividendo-ciudadano', 'capital', 'cuentas-de-patrimonio-al-nacer', 'rendicion-de-cuentas'],
  },
  {
    id: 'cuentas-de-patrimonio-al-nacer',
    categoria: 'propiedad',
    termino: { es: 'Cuentas de patrimonio al nacer', en: 'Baby bonds' },
    tambien: { es: ['bonos para bebés'], en: ['child trust accounts'] },
    corta: {
      es: 'Una propuesta de que el gobierno abra a cada recién nacido una cuenta de inversión que crece con los años y se puede usar al llegar a adulto.',
      en: 'A proposal that the government open an investment account for each newborn that grows over the years and can be used on reaching adulthood.',
    },
    detalle: {
      es: [
        'Con una cuenta de patrimonio al nacer, el gobierno deposita una cantidad en una cuenta a nombre del bebé. El dinero se invierte y crece con el tiempo. Cuando la persona llega a cierta edad, puede usarlo para algo definido, como estudiar, comprar una vivienda o iniciar un negocio.',
        'La idea es dar a más personas un punto de partida de capital, sin que dependa de la herencia de la familia. Hay versiones que dan más a los niños de familias con menos recursos y versiones que dan lo mismo a todos. Se ha propuesto en varios lugares y existen programas parecidos de ahorro infantil en algunos países. Los resultados de largo plazo siguen siendo estudiados.',
      ],
      en: [
        'With a baby bond, the government deposits an amount in an account in the baby’s name. The money is invested and grows over time. When the person reaches a certain age, they can use it for something defined, such as school, buying a home or starting a business.',
        'The idea is to give more people a capital starting point, without depending on what their family can leave them. Some versions give more to children of lower-resource families and some give the same to all. It has been proposed in several places, and similar child savings programs exist in some countries. Long-term results are still being studied.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un niño que nace en Fajardo y recibe una cuenta con un depósito inicial. Veinte años después, ese dinero ayuda a pagar la entrada de un taller que quiere abrir.',
      en: 'Imagine a child born in Fajardo who receives an account with an initial deposit. Twenty years later, that money helps pay the down payment on a workshop they want to open.',
    },
    debate: {
      es: 'A favor se dice que da a todos una base de capital y fomenta que más gente participe como dueña en la economía. En contra se dice que su costo es alto, que el dinero sin guía puede gastarse mal y que ayudar a las familias en el presente puede rendir más.',
      en: 'In favor, people say it gives everyone a capital base and encourages more people to take part as owners in the economy. Against it, people say its cost is high, that money without guidance can be spent poorly and that helping families in the present may do more.',
    },
    relacionados: ['fondo-de-capital-ciudadano', 'capital', 'equidad', 'dividendo-ciudadano'],
  },
  {
    id: 'esop',
    categoria: 'propiedad',
    termino: { es: 'Plan de acciones para empleados', en: 'Employee stock ownership plan' },
    tambien: { es: ['ESOP'], en: ['ESOP'] },
    corta: {
      es: 'Un plan que permite que los empleados de una empresa sean dueños de una parte de ella mediante acciones.',
      en: 'A plan that lets a company’s employees own part of it through shares.',
    },
    detalle: {
      es: [
        'En un ESOP, la empresa crea un fondo, llamado fideicomiso, que compra acciones de la compañía en nombre de sus empleados. Cada empleado tiene una cuenta, y con los años va acumulando acciones. Cuando se retira o se va, recibe el valor de lo acumulado. Es un mecanismo creado en la ley de Estados Unidos y con apoyo en las leyes de impuestos.',
        'Se usa para que los empleados tengan una parte del negocio, o para que el dueño de una empresa familiar pueda venderla a su gente al retirarse. La diferencia con una cooperativa es que, en general, los votos dependen de las acciones y no hay un voto por persona. Para los empleados, hay un riesgo si todo su ahorro está en la misma empresa que les da el salario.',
      ],
      en: [
        'In an ESOP, the company creates a fund, called a trust, that buys shares of the company on behalf of its employees. Each employee has an account and, over the years, accumulates shares. When they retire or leave, they receive the value of what has built up. It is a mechanism created in United States law and supported by tax rules.',
        'It is used so employees hold part of the business, or so the owner of a family company can sell it to the staff when retiring. The difference from a cooperative is that, in general, votes depend on shares and there is not one vote per person. For employees, there is a risk if all their savings are in the same company that pays their salary.',
      ],
    },
    ejemplo: {
      es: 'Imagina a la dueña de una ferretería en Bayamón que se acerca al retiro. En vez de vender a un extraño, crea un plan para que los empleados vayan comprando la ferretería poco a poco con las ganancias del negocio.',
      en: 'Imagine the owner of a hardware store in Bayamón who is nearing retirement. Instead of selling to a stranger, she sets up a plan for the employees to buy the store little by little with the business’s profits.',
    },
    debate: {
      es: 'A favor se dice que alinea los intereses de la empresa y de su gente, mantiene el negocio local y reparte propiedad sin quitar nada a nadie. En contra se dice que concentra el riesgo del empleado en una sola empresa y que no siempre da voz real en las decisiones.',
      en: 'In favor, people say it aligns the interests of the company and its people, keeps the business local and spreads ownership without taking anything from anyone. Against it, people say it concentrates the employee’s risk in a single company and does not always give a real voice in decisions.',
    },
    relacionados: ['cooperativa', 'capital', 'pymes'],
  },
  {
    id: 'concentracion-de-mercado',
    categoria: 'propiedad',
    termino: { es: 'Concentración de mercado', en: 'Market concentration' },
    corta: {
      es: 'Cuando unas pocas empresas controlan la mayor parte de las ventas en un sector.',
      en: 'When a few companies control most of the sales in a sector.',
    },
    detalle: {
      es: [
        'Un mercado está concentrado cuando pocas empresas dominan un sector. Si hay mil panaderías pequeñas, está muy repartido. Si tres cadenas venden casi todo el pan, está concentrado. Los economistas lo miden con índices, que comparan el tamaño de las empresas entre sí. La concentración no es mala por sí sola. Las empresas grandes pueden bajar costos y ofrecer precios bajos.',
        'Preocupa cuando le quita opciones a los clientes, sube los precios, frena la entrada de competidores nuevos o le da demasiado poder en la negociación con trabajadores y proveedores. La IA añade una pregunta. Entrenar los modelos más grandes cuesta mucho, así que podrían quedarse en pocas manos. Al mismo tiempo, esos modelos pueden dar herramientas baratas a negocios pequeños. Se discute cuál efecto pesa más.',
      ],
      en: [
        'A market is concentrated when a few companies dominate a sector. If there are a thousand small bakeries, it is widely spread out. If three chains sell almost all the bread, it is concentrated. Economists measure it with indexes that compare the size of companies to each other. Concentration is not bad by itself. Large companies can cut costs and offer low prices.',
        'It becomes a worry when it takes options away from customers, raises prices, slows the entry of new competitors or gives too much bargaining power over workers and suppliers. AI adds a question. Training the largest models costs a great deal, so they could stay in a few hands. At the same time, those models can give cheap tools to small businesses. People debate which effect weighs more.',
      ],
    },
    ejemplo: {
      es: 'Imagina que en un pueblo solo queda una cadena de farmacias porque las pequeñas cerraron. Los vecinos no tienen otra opción cerca y la cadena puede subir los precios sin perder clientes.',
      en: 'Imagine that in a town only one pharmacy chain remains because the small ones closed. Residents have no other option nearby and the chain can raise prices without losing customers.',
    },
    debate: {
      es: 'Quienes se preocupan dicen que la competencia es lo que protege a clientes y trabajadores y que se debe vigilar cuando unos pocos dominan. Quienes ven con más calma dicen que las empresas grandes también traen eficiencia y que el mercado puede corregirse solo si entran competidores nuevos.',
      en: 'Those who worry say competition is what protects customers and workers and that it must be watched when a few dominate. Those who are calmer say large companies also bring efficiency and that the market can correct itself if new competitors enter.',
    },
    relacionados: ['monopolio', 'pymes', 'gobernanza-de-la-tecnologia', 'cooperativa-de-plataforma'],
  },
  {
    id: 'monopolio',
    categoria: 'propiedad',
    termino: { es: 'Monopolio', en: 'Monopoly' },
    corta: {
      es: 'Cuando una sola empresa es la única que vende un producto o servicio, o tiene tanto control que los clientes casi no tienen otra opción.',
      en: 'When a single company is the only one selling a product or service, or has so much control that customers have almost no other option.',
    },
    detalle: {
      es: [
        'Un monopolio es el caso extremo de la concentración. Una sola empresa domina un mercado. Sin competencia, puede fijar precios más altos, ofrecer menos calidad o ignorar a sus clientes. Hay monopolios que nacen de una buena idea que nadie igualó, y otros que se forman al comprar a los competidores. Algunos monopolios se aceptan por razones técnicas.',
        'Poner tres redes de tuberías de agua en una misma calle no tendría sentido, así que un servicio así suele ser regulado. En otros casos, las leyes de competencia, llamadas antimonopolio, buscan impedir abusos o romper acuerdos entre empresas. En tecnología, hay mercados donde el que más usuarios tiene atrae a más usuarios. Esto puede llevar a que uno solo domine. Cuándo intervenir en esos casos es un tema discutido.',
      ],
      en: [
        'A monopoly is the extreme case of concentration. A single company dominates a market. Without competition, it can set higher prices, offer lower quality or ignore its customers. Some monopolies are born from a good idea nobody matched, and others form by buying competitors. Some monopolies are accepted for technical reasons.',
        'Putting three water pipe networks on one street would make no sense, so such a service is usually regulated. In other cases, competition laws, called antitrust, aim to stop abuses or break up agreements between companies. In technology, there are markets where the one with the most users attracts even more users. This can lead to one company dominating. When to step in in those cases is a debated topic.',
      ],
    },
    ejemplo: {
      es: 'Imagina que una sola empresa fuera dueña de todos los muelles de carga de la isla. Cualquier negocio que importe mercancía tendría que aceptar sus precios y su horario.',
      en: 'Imagine that a single company owned all the cargo docks on the island. Any business importing goods would have to accept its prices and its schedule.',
    },
    debate: {
      es: 'A favor de vigilarlos se dice que sin competencia suben los precios, baja la calidad y se frena la innovación. En contra se dice que algunos monopolios son temporales porque nuevos competidores los desplazan, y que intervenir de más puede castigar a empresas que ganaron su lugar por hacerlo bien.',
      en: 'In favor of watching them, people say that without competition prices rise, quality falls and innovation slows. Against it, people say some monopolies are temporary because new competitors displace them, and that stepping in too much can punish companies that earned their place by doing well.',
    },
    relacionados: ['concentracion-de-mercado', 'gobernanza-de-la-tecnologia', 'politica-publica'],
  },
  // ───────────── Política pública ─────────────
  {
    id: 'politica-publica',
    categoria: 'gobierno',
    termino: { es: 'Política pública', en: 'Public policy' },
    corta: {
      es: 'Lo que un gobierno decide hacer, o no hacer, para atender un problema que afecta a mucha gente, mediante leyes, programas y presupuestos.',
      en: 'What a government decides to do, or not to do, to address a problem that affects many people, through laws, programs and budgets.',
    },
    detalle: {
      es: [
        'Una política pública es una respuesta del gobierno a un problema de la comunidad. Puede ser una ley, un reglamento, un programa, un incentivo o un cambio en un presupuesto. Hay políticas de educación, de salud, de transporte, de empleo y de tecnología. Se suele pensar en etapas. Primero se identifica el problema. Luego se estudian opciones y sus costos.',
        'Después se decide, se ejecuta y, al final, se mide si funcionó. La última etapa es la que más se olvida, y es la que permite corregir. Las políticas públicas las proponen funcionarios, legisladores, organizaciones, universidades y ciudadanos. Cada una tiene a favor y en contra, y casi siempre implica escoger entre varios objetivos que compiten.',
      ],
      en: [
        'A public policy is a government’s response to a problem in the community. It can be a law, a regulation, a program, an incentive or a change in a budget. There are policies on education, health, transportation, jobs and technology. It is usually thought of in stages. First the problem is identified. Then options and their costs are studied.',
        'After that comes the decision, the carrying out and, at the end, the measurement of whether it worked. The last stage is the one most often forgotten, and it is the one that allows correction. Public policies are proposed by officials, legislators, organizations, universities and citizens. Each has pros and cons, and almost always involves choosing among several competing goals.',
      ],
    },
    ejemplo: {
      es: 'Imagina que el gobierno quiere que más negocios pequeños usen herramientas digitales. Puede dar un incentivo, ofrecer cursos o simplificar permisos. Cada una de esas decisiones es una política pública distinta.',
      en: 'Imagine that the government wants more small businesses to use digital tools. It can give an incentive, offer courses or simplify permits. Each of those decisions is a different public policy.',
    },
    debate: {
      es: 'A favor de una política activa se dice que hay problemas que el mercado no resuelve solo y que reglas claras dan confianza. En contra se dice que el gobierno puede equivocarse, que cada regla tiene un costo y que a veces la mejor política es dejar que la competencia actúe.',
      en: 'In favor of an active policy, people say some problems the market does not solve alone and that clear rules give confidence. Against it, people say the government can be wrong, that every rule has a cost and that sometimes the best policy is to let competition work.',
    },
    relacionados: ['gobernanza-de-la-tecnologia', 'indicador', 'rendicion-de-cuentas', 'incentivo-contributivo'],
  },
  {
    id: 'gobernanza-de-la-tecnologia',
    categoria: 'gobierno',
    termino: { es: 'Gobernanza de la tecnología', en: 'Technology governance' },
    corta: {
      es: 'Las reglas, instituciones y prácticas con que una sociedad decide cómo se desarrolla y se usa una tecnología como la IA.',
      en: 'The rules, institutions and practices a society uses to decide how a technology such as AI is developed and used.',
    },
    detalle: {
      es: [
        'Gobernar una tecnología es decidir quién puede usarla, para qué, bajo qué condiciones y quién responde si algo sale mal. No lo hace solo el gobierno. También participan las empresas con sus normas internas, los organismos de estándares, las universidades y los usuarios. Hay varios enfoques. Uno es dictar leyes detalladas por adelantado. Otro es dejar que las empresas se autorregulen.',
        'Otro es exigir pruebas y reportes solo en usos de alto riesgo, como la salud o el crédito. Muchos países combinan los tres. El reto es que la tecnología cambia más rápido que las leyes. Una regla muy estricta puede quedar vieja o frenar a los negocios pequeños. Una regla muy suelta puede dejar sin protección a las personas.',
      ],
      en: [
        'To govern a technology is to decide who may use it, for what, under which conditions and who is responsible if something goes wrong. The government does not do it alone. Companies with their internal rules, standards bodies, universities and users also take part. There are several approaches. One is to pass detailed laws in advance.',
        'Another is to let companies regulate themselves. Another is to require tests and reports only for high-risk uses, such as health or credit. Many countries combine the three. The challenge is that technology changes faster than laws. A very strict rule can become outdated or hold back small businesses. A very loose rule can leave people unprotected.',
      ],
    },
    ejemplo: {
      es: 'Imagina que un hospital de la isla quiere usar IA para priorizar pacientes. Una regla razonable podría pedir que el sistema se pruebe primero, que un médico revise cada decisión y que los pacientes puedan pedir una explicación.',
      en: 'Imagine that a hospital on the island wants to use AI to prioritize patients. A reasonable rule could require the system to be tested first, a doctor to review each decision and patients to be able to ask for an explanation.',
    },
    debate: {
      es: 'A favor de reglas firmes se dice que protegen a las personas y dan confianza para que más gente adopte la tecnología. En contra se dice que exigir demasiado puede favorecer a las empresas grandes, que son las que pueden pagar el cumplimiento, y frenar a las pequeñas.',
      en: 'In favor of firm rules, people say they protect people and build the trust that helps more people adopt the technology. Against it, people say demanding too much can favor large companies, which can afford compliance, and hold back small ones.',
    },
    relacionados: ['sesgo-algoritmico', 'concentracion-de-mercado', 'soberania-de-datos', 'rendicion-de-cuentas'],
  },
  {
    id: 'incentivo-contributivo',
    categoria: 'gobierno',
    termino: { es: 'Incentivo contributivo', en: 'Tax incentive' },
    tambien: { es: ['decreto contributivo', 'exención'], en: ['tax decree', 'tax exemption'] },
    corta: {
      es: 'Una rebaja de impuestos que el gobierno ofrece a ciertas personas o empresas para que hagan algo que quiere promover, como invertir o contratar.',
      en: 'A tax reduction that the government offers to certain people or companies so that they do something it wants to promote, such as investing or hiring.',
    },
    detalle: {
      es: [
        'Un incentivo contributivo es un trato. El gobierno cobra menos impuestos si la empresa o la persona cumple ciertas condiciones, como abrir una operación en el país, crear empleos o invertir en una zona. Puede ser un crédito, una exención o una tasa más baja. En algunos lugares el incentivo se concede mediante un documento individual, llamado decreto o acuerdo.',
        'El decreto fija qué se promete, por cuánto tiempo y qué se espera a cambio. El gobierno puede revisar si se cumplió lo acordado. Los países y las regiones compiten entre sí con incentivos para atraer inversión. La discusión de fondo es si el beneficio que se recibe en empleos y actividad económica supera lo que se deja de recaudar.',
      ],
      en: [
        'A tax incentive is a deal. The government collects less tax if the company or person meets certain conditions, such as opening an operation in the country, creating jobs or investing in an area. It can be a credit, an exemption or a lower rate. In some places the incentive is granted through an individual document, called a decree or agreement.',
        'The decree sets out what is promised, for how long and what is expected in return. The government can review whether what was agreed was met. Countries and regions compete with each other with incentives to attract investment. The core debate is whether the benefit received in jobs and economic activity outweighs what is not collected.',
      ],
    },
    ejemplo: {
      es: 'Imagina a una empresa de programas informáticos que abre una oficina en San Juan y contrata a veinte personas. A cambio, paga una tasa de impuestos más baja durante varios años, siempre que mantenga los empleos prometidos.',
      en: 'Imagine a software company that opens an office in San Juan and hires twenty people. In exchange, it pays a lower tax rate for several years, as long as it keeps the promised jobs.',
    },
    debate: {
      es: 'A favor se dice que atrae inversión y empleos que de otro modo irían a otro lugar y que, con condiciones claras, los beneficios pueden superar el costo. En contra se dice que reducen lo que se recauda para servicios públicos, pueden favorecer a quienes ya tienen capital y no siempre se miden bien los resultados.',
      en: 'In favor, people say it attracts investment and jobs that would otherwise go elsewhere and that, with clear conditions, the benefits can outweigh the cost. Against it, people say it reduces what is collected for public services, can favor those who already have capital and results are not always measured well.',
    },
    relacionados: ['ley-60', 'seccion-936', 'indicador', 'rendicion-de-cuentas'],
  },
  {
    id: 'indicador',
    categoria: 'gobierno',
    termino: { es: 'Indicador', en: 'Indicator' },
    tambien: { es: ['métrica'], en: ['metric'] },
    corta: {
      es: 'Un dato que se mide con regularidad para saber si algo está mejorando o empeorando.',
      en: 'A figure measured regularly to know whether something is getting better or worse.',
    },
    detalle: {
      es: [
        'Un indicador es una medida que resume una situación. Si quieres saber si un programa de empleo funciona, miras cuántas personas consiguieron trabajo, cuánto ganan y cuánto tiempo duraron en él. Cada una de esas cifras es un indicador. Un buen indicador es claro, se mide siempre de la misma manera y está relacionado con el objetivo.',
        'También hay que tener cuidado. Si solo se mide una cosa, la gente tiende a enfocarse en esa y a descuidar lo demás. Y un número sin contexto puede confundir. Los indicadores permiten comparar antes y después, un lugar con otro o lo prometido con lo logrado. Sin ellos es difícil saber si una política valió la pena.',
      ],
      en: [
        'An indicator is a measure that sums up a situation. If you want to know whether a jobs program works, you look at how many people found work, how much they earn and how long they stayed in it. Each of those figures is an indicator. A good indicator is clear, is always measured the same way and relates to the goal.',
        'You also have to be careful. If only one thing is measured, people tend to focus on it and neglect the rest. And a number without context can mislead. Indicators make it possible to compare before and after, one place with another or what was promised with what was achieved. Without them it is hard to know whether a policy was worth it.',
      ],
    },
    ejemplo: {
      es: 'Imagina un programa de readiestramiento en Mayagüez. Para evaluarlo, el gobierno publica cuántos participantes terminaron, cuántos consiguieron empleo en seis meses y cuánto cambió su salario.',
      en: 'Imagine a retraining program in Mayagüez. To evaluate it, the government publishes how many participants finished, how many found a job within six months and how much their pay changed.',
    },
    debate: {
      es: 'A favor se dice que medir obliga a mostrar resultados y permite corregir lo que no funciona con datos y no con opiniones. En contra se dice que no todo lo importante se puede medir, que los números se pueden manipular y que medir mal puede ser peor que no medir.',
      en: 'In favor, people say measuring forces results to be shown and allows fixing what does not work with data and not opinions. Against it, people say not everything important can be measured, that numbers can be manipulated and that measuring badly can be worse than not measuring.',
    },
    relacionados: ['rendicion-de-cuentas', 'politica-publica', 'readiestramiento'],
  },
  {
    id: 'rendicion-de-cuentas',
    categoria: 'gobierno',
    termino: { es: 'Rendición de cuentas', en: 'Accountability' },
    corta: {
      es: 'La obligación de quien tiene poder o maneja recursos de explicar lo que hizo, mostrar resultados y responder si algo salió mal.',
      en: 'The duty of someone who holds power or manages resources to explain what they did, show results and answer if something went wrong.',
    },
    detalle: {
      es: [
        'Rendir cuentas es explicar y responder. Quien recibió dinero público o tomó decisiones importantes debe decir qué hizo, con qué resultados y qué pasó con lo que se le confió. Si hubo errores, debe haber consecuencias o correcciones. Requiere varias cosas. Información pública y fácil de entender, personas u organismos que revisen, como auditores, la prensa o tribunales, y reglas sobre qué ocurre cuando se incumple.',
        'Una cifra que nadie puede ver ni comparar no sirve para rendir cuentas. También aplica a las empresas y a los sistemas de IA. Cuando un programa toma una decisión que afecta a alguien, la pregunta es quién responde por ella, la empresa que lo hizo, la que lo usó o la persona que lo supervisó.',
      ],
      en: [
        'To be accountable is to explain and to answer. Someone who received public money or made important decisions must say what they did, with what results and what happened to what was entrusted to them. If there were mistakes, there should be consequences or corrections. It requires several things. Public information that is easy to understand, people or bodies that review, such as auditors, the press or courts, and rules about what happens when something is breached.',
        'A figure nobody can see or compare is no use for accountability. It also applies to companies and to AI systems. When a program makes a decision that affects someone, the question is who answers for it: the company that built it, the one that used it or the person who supervised it.',
      ],
    },
    ejemplo: {
      es: 'Imagina que una agencia recibe fondos para un programa de capacitación. Publica cada año un informe con cuánto gastó, cuántas personas participaron y cuántas consiguieron empleo, y un auditor independiente lo revisa.',
      en: 'Imagine an agency that receives funds for a training program. Each year it publishes a report on how much it spent, how many people took part and how many found jobs, and an independent auditor reviews it.',
    },
    debate: {
      es: 'A favor se dice que sin cuentas claras es fácil que se desperdicie dinero o se abuse del poder, y que la transparencia genera confianza. En contra se dice que demasiados informes pueden volverse un trámite pesado, desviar tiempo de la tarea real y castigar a quien se atreve a probar algo nuevo.',
      en: 'In favor, people say that without clear accounts it is easy for money to be wasted or power abused, and that transparency builds trust. Against it, people say too many reports can become a heavy burden, divert time from the real task and punish those who dare to try something new.',
    },
    relacionados: ['indicador', 'politica-publica', 'gobernanza-de-la-tecnologia', 'algoritmo'],
  },
  {
    id: 'soberania-de-datos',
    categoria: 'gobierno',
    termino: { es: 'Soberanía de datos', en: 'Data sovereignty' },
    corta: {
      es: 'La idea de que un país, una comunidad o una persona debe poder decidir dónde se guardan sus datos, quién los usa y bajo qué reglas.',
      en: 'The idea that a country, a community or a person should be able to decide where their data is stored, who uses it and under which rules.',
    },
    detalle: {
      es: [
        'Los datos, como los registros médicos, las compras o las ubicaciones, se guardan en servidores, que son computadoras potentes conectadas a internet. Esos servidores pueden estar en otro país y estar sujetos a las leyes de ese lugar. La soberanía de datos pregunta quién tiene control sobre esa información. Puede significar varias cosas. Que los datos de un país se guarden dentro de sus fronteras.',
        'Que una comunidad decida cómo se usa la información sobre ella. O que cada persona tenga derecho a ver, corregir y llevarse sus propios datos. Importa para la IA porque los modelos aprenden de datos, y los datos valiosos pueden convertirse en una fuente de poder económico. Se debate cómo proteger la privacidad sin frenar la innovación.',
      ],
      en: [
        'Data, such as medical records, purchases or locations, is stored on servers, which are powerful computers connected to the internet. Those servers can be in another country and subject to that place’s laws. Data sovereignty asks who has control over that information. It can mean several things. That a country’s data be stored within its borders.',
        'That a community decide how information about it is used. Or that each person have the right to see, correct and take their own data. It matters for AI because models learn from data, and valuable data can become a source of economic power. People debate how to protect privacy without holding back innovation.',
      ],
    },
    ejemplo: {
      es: 'Imagina una red de clínicas de la isla que guarda los expedientes de sus pacientes. Quiere asegurarse de que esos datos se guarden con reglas claras de acceso y de que los pacientes puedan pedir copia de su información.',
      en: 'Imagine a network of clinics on the island that stores its patients’ records. It wants to make sure the data is kept under clear access rules and that patients can ask for a copy of their information.',
    },
    debate: {
      es: 'A favor se dice que quien genera los datos debe tener control sobre ellos y que guardarlos cerca facilita aplicar las leyes locales. En contra se dice que exigir que los datos se queden en un lugar puede encarecer los servicios y fragmentar internet, y que una buena seguridad importa más que la ubicación física.',
      en: 'In favor, people say whoever generates the data should have control over it and that keeping it close makes it easier to apply local laws. Against it, people say requiring data to stay in one place can raise the cost of services and fragment the internet, and that good security matters more than physical location.',
    },
    relacionados: ['gobernanza-de-la-tecnologia', 'inteligencia-artificial', 'rendicion-de-cuentas'],
  },
  // ───────────── Puerto Rico ─────────────
  {
    id: 'economia-no-soberana',
    categoria: 'pr',
    termino: { es: 'Economía no soberana', en: 'Non-sovereign economy' },
    corta: {
      es: 'La economía de un territorio que no es un país independiente y que, por eso, no controla por completo cosas como su comercio exterior, su moneda o ciertas leyes.',
      en: 'The economy of a territory that is not an independent country and therefore does not fully control things such as its foreign trade, its currency or certain laws.',
    },
    detalle: {
      es: [
        'Un país soberano decide su moneda, sus aranceles y sus acuerdos de comercio. Un territorio como Puerto Rico forma parte de los Estados Unidos en varios aspectos económicos. Usa el dólar, se rige por muchas leyes federales y no negocia por su cuenta tratados comerciales con otros países. Eso tiene ventajas y límites. Entre las ventajas están una moneda estable y la entrada a un gran mercado.',
        'Entre los límites, que algunas herramientas que otros países usan para impulsar su economía, como devaluar la moneda o cobrar aranceles, no están disponibles. Las decisiones de política económica del territorio se mueven, por tanto, dentro de un marco más estrecho, y eso afecta a cómo se diseñan los incentivos, la inversión y la regulación de nuevas tecnologías.',
      ],
      en: [
        'A sovereign country decides its currency, its tariffs and its trade agreements. A territory such as Puerto Rico is part of the United States in several economic respects. It uses the dollar, is governed by many federal laws and does not negotiate trade treaties with other countries on its own. That has advantages and limits.',
        'Among the advantages are a stable currency and entry to a large market. Among the limits, that some tools other countries use to boost their economy, such as devaluing the currency or charging tariffs, are not available. The territory’s economic policy decisions therefore move within a narrower frame, and that affects how incentives, investment and the regulation of new technologies are designed.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un exportador de café de la isla. Vende en dólares y sin aranceles dentro del mercado estadounidense, pero no puede negociar por su cuenta un acuerdo de comercio con otro país para vender más barato allá.',
      en: 'Imagine a coffee exporter on the island. They sell in dollars and without tariffs inside the U.S. market, but cannot negotiate a trade agreement with another country on their own to sell more cheaply there.',
    },
    debate: {
      es: 'Algunos señalan que la relación con Estados Unidos da estabilidad, acceso a un gran mercado y protección legal, y que esas ventajas pesan más. Otros señalan que la falta de control sobre decisiones clave limita la capacidad de la isla para diseñar su propio camino económico.',
      en: 'Some point out that the relationship with the United States brings stability, access to a large market and legal protection, and that these advantages weigh more. Others point out that the lack of control over key decisions limits the island’s ability to design its own economic path.',
    },
    relacionados: ['ley-jones', 'promesa', 'ley-60', 'incentivo-contributivo'],
  },
  {
    id: 'ley-60',
    categoria: 'pr',
    termino: { es: 'Ley 60', en: 'Act 60' },
    tambien: { es: ['Código de Incentivos de Puerto Rico'], en: ['Puerto Rico Incentives Code'] },
    corta: {
      es: 'Una ley de Puerto Rico que reúne en un solo código muchos incentivos contributivos para atraer inversión, negocios y nuevos residentes.',
      en: 'A Puerto Rico law that gathers into one code many tax incentives to attract investment, businesses and new residents.',
    },
    detalle: {
      es: [
        'La Ley 60 es el Código de Incentivos de Puerto Rico. Antes había varias leyes sueltas con incentivos distintos. Esta ley las unió en un solo documento. Incluye beneficios para ciertos tipos de negocios, como servicios que se exportan, la manufactura, el turismo, la agricultura y la inversión. También incluye incentivos dirigidos a personas, por ejemplo para ciertos inversionistas que se mudan a la isla.',
        'Para recibirlos, hay que cumplir requisitos y obtener un decreto, que es un acuerdo individual con el gobierno que fija las condiciones. Ha sido objeto de mucha discusión. Se debate qué tanto se beneficia la economía local, cuánto se deja de recaudar y qué condiciones y controles deberían exigirse.',
      ],
      en: [
        'Act 60 is the Puerto Rico Incentives Code. Before, there were several separate laws with different incentives. This law merged them into a single document. It includes benefits for certain kinds of businesses, such as exported services, manufacturing, tourism, agriculture and investment. It also includes incentives aimed at individuals, for example for certain investors who move to the island.',
        'To receive them, requirements must be met and a decree obtained, which is an individual agreement with the government that sets the conditions. It has been the subject of much debate. People discuss how much the local economy benefits, how much is left uncollected and what conditions and controls should be required.',
      ],
    },
    ejemplo: {
      es: 'Imagina a una empresa pequeña de diseño en San Juan que vende sus servicios a clientes en otros países. Si cumple los requisitos y obtiene su decreto, paga una tasa de impuestos menor sobre esos ingresos.',
      en: 'Imagine a small design company in San Juan that sells its services to clients in other countries. If it meets the requirements and obtains its decree, it pays a lower tax rate on that income.',
    },
    debate: {
      es: 'A favor se dice que atrae inversión, empleos y actividad que de otro modo no llegarían, y que da una ventaja frente a otros lugares. En contra se dice que reduce los ingresos del gobierno, que puede beneficiar más a quienes llegan de afuera que a los residentes y que sus resultados deben medirse con datos públicos.',
      en: 'In favor, people say it attracts investment, jobs and activity that would not otherwise arrive, and gives an edge over other places. Against it, people say it reduces government revenue, that it can benefit newcomers more than residents and that its results should be measured with public data.',
    },
    relacionados: ['incentivo-contributivo', 'seccion-936', 'indicador', 'pymes'],
  },
  {
    id: 'seccion-936',
    categoria: 'pr',
    termino: { es: 'Sección 936', en: 'Section 936' },
    corta: {
      es: 'Una disposición de la ley contributiva federal que durante décadas dio ventajas en impuestos a empresas estadounidenses que operaban en Puerto Rico y que luego fue eliminada.',
      en: 'A provision of the federal tax law that for decades gave tax advantages to U.S. companies operating in Puerto Rico and was later phased out.',
    },
    detalle: {
      es: [
        'La Sección 936 era parte del código de impuestos federal de Estados Unidos. Permitía que ciertas empresas estadounidenses con operaciones en Puerto Rico recibieran un trato favorable sobre las ganancias de esas operaciones. Ayudó a atraer fábricas de productos como medicinas y equipo electrónico. Con el tiempo, el Congreso decidió eliminarla de forma gradual.',
        'Después de su salida, algunas empresas redujeron o cerraron operaciones, y la isla buscó otras formas de atraer inversión, entre ellas los incentivos locales. Hoy se menciona como ejemplo de una economía que dependió mucho de un incentivo federal y de lo que ocurre cuando ese incentivo cambia. Los economistas discuten cuánto pesó su salida frente a otros factores.',
      ],
      en: [
        'Section 936 was part of the U.S. federal tax code. It allowed certain U.S. companies with operations in Puerto Rico to receive favorable treatment on the profits from those operations. It helped attract factories making products such as medicines and electronic equipment. Over time, Congress decided to phase it out gradually.',
        'After it ended, some companies reduced or closed operations, and the island looked for other ways to attract investment, among them local incentives. Today it is mentioned as an example of an economy that depended heavily on a federal incentive and of what happens when that incentive changes. Economists debate how much its end weighed compared with other factors.',
      ],
    },
    ejemplo: {
      es: 'Imagina una fábrica de equipo médico en un pueblo del oeste de la isla que se instaló por una ventaja contributiva. Cuando esa ventaja desaparece, la empresa evalúa si le conviene seguir allí o mudarse.',
      en: 'Imagine a medical equipment plant in a western town of the island that set up because of a tax advantage. When that advantage disappears, the company weighs whether it makes sense to stay or to move.',
    },
    debate: {
      es: 'A favor se dice que el incentivo construyó una base industrial y empleos que no habrían existido. En contra se dice que creó una dependencia de una ventaja que podía cambiar y que mucho del beneficio salió de la isla en forma de ganancias para las empresas.',
      en: 'In favor, people say the incentive built an industrial base and jobs that would not otherwise have existed. Against it, people say it created a dependence on an advantage that could change and that much of the benefit left the island as profits for the companies.',
    },
    relacionados: ['ley-60', 'incentivo-contributivo', 'economia-no-soberana'],
  },
  {
    id: 'ley-jones',
    categoria: 'pr',
    termino: { es: 'Ley Jones', en: 'Jones Act' },
    tambien: { es: ['ley de cabotaje'], en: ['cabotage law'] },
    corta: {
      es: 'Una ley federal que exige que los barcos que llevan carga entre dos puertos de Estados Unidos sean construidos, tripulados y de propiedad estadounidense.',
      en: 'A federal law that requires ships carrying cargo between two U.S. ports to be built, crewed and owned by Americans.',
    },
    detalle: {
      es: [
        'La Ley Jones es una ley de cabotaje, es decir, de transporte de carga por mar entre puertos de un mismo país. Dice que la carga entre puertos de Estados Unidos debe viajar en barcos construidos en el país, con bandera estadounidense, tripulación mayormente estadounidense y dueños estadounidenses. Se aprobó para mantener una flota marítima nacional.',
        'Como Puerto Rico es una isla que importa gran parte de lo que consume, la ley afecta al costo de traer mercancías desde puertos estadounidenses, porque limita qué barcos pueden hacer el viaje. Su efecto sobre los precios en la isla se ha estudiado con resultados que varían según el método. Es un tema que se discute desde hace décadas.',
      ],
      en: [
        'The Jones Act is a cabotage law, that is, a law on moving cargo by sea between ports of the same country. It says cargo between U.S. ports must travel on ships built in the country, flying the U.S. flag, with a mostly American crew and American owners. It was passed to maintain a national merchant fleet.',
        'Because Puerto Rico is an island that imports much of what it consumes, the law affects the cost of bringing goods from U.S. ports, because it limits which ships can make the trip. Its effect on prices on the island has been studied, with results that vary by method. It is a topic debated for decades.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un supermercado de Arroyo que recibe mercancía desde un puerto de la costa este de Estados Unidos. Solo ciertos barcos pueden hacer ese trayecto, y eso influye en cuánto cuesta el flete.',
      en: 'Imagine a supermarket in Arroyo that receives goods from a port on the U.S. east coast. Only certain ships can make that trip, and that affects how much the freight costs.',
    },
    debate: {
      es: 'A favor se dice que sostiene una flota y una industria naviera nacionales, con empleos y capacidad de transporte en emergencias. En contra se dice que limita la competencia en el transporte, puede encarecer los productos en lugares como Puerto Rico y beneficiar a pocos transportistas.',
      en: 'In favor, people say it sustains a national fleet and shipping industry, with jobs and transport capacity in emergencies. Against it, people say it limits competition in shipping, can make goods more expensive in places such as Puerto Rico and benefits a few carriers.',
    },
    relacionados: ['economia-no-soberana', 'monopolio', 'concentracion-de-mercado'],
  },
  {
    id: 'promesa',
    categoria: 'pr',
    termino: { es: 'PROMESA y la Junta de Supervisión Fiscal', en: 'PROMESA and the Financial Oversight and Management Board' },
    tambien: { es: ['la Junta', 'JSF'], en: ['the Board', 'FOMB'] },
    corta: {
      es: 'Una ley federal que creó una junta con poder para supervisar las finanzas del gobierno de Puerto Rico y manejar la reestructuración de su deuda.',
      en: 'A federal law that created a board with power to oversee the finances of the Puerto Rico government and manage the restructuring of its debt.',
    },
    detalle: {
      es: [
        'PROMESA es una ley federal de Estados Unidos que respondió a la crisis de deuda de Puerto Rico. Creó la Junta de Supervisión Fiscal, un organismo con facultades sobre los presupuestos y los planes fiscales del gobierno de la isla. También estableció un proceso para reestructurar la deuda pública. Reestructurar una deuda significa negociar con quienes prestaron el dinero para pagar menos, más tarde o en otras condiciones.',
        'La Junta participa en esa negociación y revisa si los planes y presupuestos cumplen con los objetivos fiscales. La Junta ha sido tema de debate desde su creación. Se discute su alcance, su efecto en servicios públicos y su relación con el gobierno electo. Para quienes piensan en política económica, es un marco que condiciona lo que la isla puede decidir por su cuenta.',
      ],
      en: [
        'PROMESA is a United States federal law that responded to Puerto Rico’s debt crisis. It created the Financial Oversight and Management Board, a body with powers over the island government’s budgets and fiscal plans. It also set up a process to restructure the public debt. To restructure a debt means to negotiate with those who lent the money to pay less, later or on other terms.',
        'The Board takes part in that negotiation and reviews whether plans and budgets meet fiscal goals. The Board has been a topic of debate since its creation. People discuss its reach, its effect on public services and its relationship with the elected government. For those thinking about economic policy, it is a framework that conditions what the island can decide on its own.',
      ],
    },
    ejemplo: {
      es: 'Imagina que una agencia de la isla propone un nuevo programa de ayudas con un costo de varios millones. Para aprobarlo, el programa debe encajar en un presupuesto que la Junta ya revisó.',
      en: 'Imagine that an island agency proposes a new aid program costing several million. To approve it, the program must fit within a budget that the Board has already reviewed.',
    },
    debate: {
      es: 'A favor se dice que dio un camino ordenado para reestructurar una deuda muy grande y que la supervisión impulsa disciplina fiscal. En contra se dice que concentra decisiones en un organismo que los residentes no eligen, y que los recortes pueden afectar servicios que la gente necesita.',
      en: 'In favor, people say it gave an orderly path to restructure a very large debt and that oversight promotes fiscal discipline. Against it, people say it concentrates decisions in a body the residents do not elect, and that cuts can affect services people need.',
    },
    relacionados: ['economia-no-soberana', 'rendicion-de-cuentas', 'politica-publica'],
  },
  {
    id: 'diaspora',
    categoria: 'pr',
    termino: { es: 'Diáspora', en: 'Diaspora' },
    corta: {
      es: 'Las personas de origen puertorriqueño que viven fuera de la isla, sobre todo en Estados Unidos, y su conexión con ella.',
      en: 'People of Puerto Rican origin who live outside the island, mostly in the United States, and their connection to it.',
    },
    detalle: {
      es: [
        'La diáspora puertorriqueña es el conjunto de personas que nacieron en Puerto Rico o tienen raíces en él y viven en otros lugares. Muchas viven en ciudades de Estados Unidos. Se van por empleo, estudios, familia u otras razones, y a veces regresan. Mantienen lazos con la isla.',
        'Envían dinero a sus familias, visitan, invierten, compran productos puertorriqueños y a veces trabajan a distancia para empresas de allá. También pueden aportar contactos, experiencia y capital. Para la economía, la diáspora es a la vez una pérdida de talento y una oportunidad de conexión. Con el trabajo remoto y la IA, hay quienes piensan que será más fácil colaborar a distancia y regresar sin perder oportunidades.',
      ],
      en: [
        'The Puerto Rican diaspora is the group of people who were born in Puerto Rico or have roots in it and live elsewhere. Many live in U.S. cities. They leave for work, study, family or other reasons, and sometimes return. They keep ties with the island.',
        'They send money to their families, visit, invest, buy Puerto Rican products and sometimes work remotely for companies there. They can also contribute contacts, experience and capital. For the economy, the diaspora is both a loss of talent and an opportunity for connection. With remote work and AI, some think it will be easier to collaborate from a distance and to return without losing opportunities.',
      ],
    },
    ejemplo: {
      es: 'Imagina a una ingeniera de Orlando que nació en Utuado. Desde su casa, asesora a una pequeña empresa de la isla en el uso de herramientas de IA, y cada verano viaja a visitar a su familia.',
      en: 'Imagine an engineer in Orlando who was born in Utuado. From her home, she advises a small island company on using AI tools, and each summer she travels to visit her family.',
    },
    debate: {
      es: 'A favor de crear vínculos con la diáspora se dice que aporta talento, mercado y capital que la isla necesita y que muchos desean ayudar. En contra se dice que depender de ella no sustituye la creación de oportunidades dentro de la isla y que los incentivos para regresar deben ser reales y medibles.',
      en: 'In favor of building ties with the diaspora, people say it brings talent, markets and capital the island needs and that many want to help. Against it, people say relying on it does not replace creating opportunities on the island and that incentives to return must be real and measurable.',
    },
    relacionados: ['pymes', 'brecha-digital', 'economia-no-soberana'],
  },
  {
    id: 'pymes',
    categoria: 'pr',
    termino: { es: 'PyMEs', en: 'Small and medium-sized businesses' },
    tambien: { es: ['pequeñas y medianas empresas', 'PyME'], en: ['SMEs', 'small businesses'] },
    corta: {
      es: 'Las pequeñas y medianas empresas, como colmados, talleres, restaurantes y oficinas profesionales, que tienen pocos empleados y dueños locales.',
      en: 'Small and medium-sized businesses, such as corner stores, repair shops, restaurants and professional offices, which have few employees and local owners.',
    },
    detalle: {
      es: [
        'Las PyMEs son los negocios que no son grandes corporaciones. Su tamaño se define por el número de empleados o por sus ventas, y los límites cambian según el país y el sector. En general, son negocios con dueños que participan directamente en el día a día. Importan porque emplean a una buena parte de la gente, mantienen dinero circulando en la comunidad y son una vía para que más personas sean dueñas de algo.',
        'También son las que más sienten el costo de los trámites, del crédito y de adoptar tecnología nueva. La IA y la automatización pueden darles herramientas que antes solo podían pagar las empresas grandes, como atención al cliente automática, contabilidad y análisis de datos. La pregunta es si tendrán acceso, destrezas y apoyo para aprovecharlas.',
      ],
      en: [
        'SMEs are businesses that are not large corporations. Their size is defined by number of employees or by sales, and the limits change by country and sector. In general, they are businesses with owners who take part directly in the daily operation. They matter because they employ a good part of the people, keep money circulating in the community and are a route for more people to own something.',
        'They are also the ones who feel most the cost of paperwork, credit and adopting new technology. AI and automation can give them tools that only large companies could afford before, such as automated customer service, accounting and data analysis. The question is whether they will have access, skills and support to take advantage of them.',
      ],
    },
    ejemplo: {
      es: 'Imagina a un dueño de una pequeña ferretería en Guayama que usa un programa de inventario con IA para saber qué piezas pedir cada semana. Con el mismo personal reduce faltantes y evita comprar de más.',
      en: 'Imagine the owner of a small hardware store in Guayama who uses an AI inventory program to know which parts to order each week. With the same staff he reduces shortages and avoids over-buying.',
    },
    debate: {
      es: 'A favor de apoyarlas se dice que reparten la propiedad, mantienen la competencia y arraigan la economía en la comunidad. En contra se dice que no todas pueden crecer ni son más eficientes que las grandes, y que el apoyo público debe dirigirse a las que muestran resultados y no a todas por igual.',
      en: 'In favor of supporting them, people say they spread ownership, keep competition alive and root the economy in the community. Against it, people say not all can grow or are more efficient than large ones, and that public support should go to those showing results and not to all alike.',
    },
    relacionados: ['concentracion-de-mercado', 'cooperativa', 'automatizacion', 'ley-60'],
  },
]
