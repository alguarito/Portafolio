---
titulo: ATLAS.ti ya puede conversar con la inteligencia artificial: qué es el MCP y cómo usarlo con criterio
titulo_seo: ATLAS.ti y Claude por MCP: qué es, para qué sirve y cómo usarlo
fecha: 2026-12-23
bajada: Una conexión llamada MCP permite que un asistente como Claude trabaje dentro de un proyecto de ATLAS.ti. Esta guía explica qué es, para qué sirve, cuándo conviene y cómo usarla sin entregarle la interpretación.
descripcion: Qué es el MCP de ATLAS.ti, cómo conectarlo con Claude, para qué sirve en la investigación cualitativa, cuándo conviene y qué cuidados exige.
palabras_clave: ATLAS.ti MCP, ATLAS.ti con Claude, inteligencia artificial en investigación cualitativa, análisis cualitativo con IA, codificación cualitativa, Model Context Protocol, tesis cualitativa
servicio: asesoria-de-tesis
facebook: https://www.facebook.com/share/p/1CetjsdnQo/
imagen: _articulos/img/atlas-ti-claude-mcp-investigacion-cualitativa.jpg
imagen_alt: Pintura al óleo de una mujer que lee y subraya transcripciones junto a una ventana con montañas al atardecer; sobre la mesa hay notas de colores, fotografías, una grabadora y un cuaderno, y unos hilos de luz unen los papeles con un computador y una nube de datos
---
Quien ha hecho una investigación cualitativa conoce la escena: decenas de entrevistas transcritas, una lista de códigos que creció más de la cuenta y notas escritas en momentos distintos. El trabajo de fondo es interpretar, pero buena parte del tiempo se va en ordenar, buscar y comparar.

Los asistentes de inteligencia artificial parecían una ayuda evidente. Tenían, sin embargo, un límite: al pegar una entrevista en un chat, el asistente ve el texto, pero no el trabajo que usted ya hizo con él. Eso cambió con una conexión llamada **MCP**, que ATLAS.ti incluye desde su versión 26.1.

> Sirve para ordenar, consultar y proponer. Interpretar sigue siendo tarea de quien investiga.

## Tres nombres que conviene distinguir

**ATLAS.ti** es un programa para el análisis cualitativo. Reúne textos, imágenes, audios y videos, y permite marcar fragmentos (citas), asignarles etiquetas conceptuales (códigos), escribir notas de análisis (memos) y relacionarlo todo. No analiza por usted: organiza la evidencia para que su análisis pueda hacerse, revisarse y explicarse.

**Claude** es un asistente de inteligencia artificial de la empresa Anthropic. Recibe instrucciones en lenguaje corriente y puede leer, comparar, resumir y redactar. También puede equivocarse con mucha seguridad.

**MCP** son las siglas de *Model Context Protocol*, un estándar abierto que Anthropic presentó en 2024 para conectar asistentes con programas y datos. Piense en un idioma común: si el programa y el asistente lo hablan, pueden trabajar juntos.

## Cómo funciona la conexión

Usted le escribe a Claude. Claude le pide a ATLAS.ti lo que necesita, lo procesa y devuelve una respuesta o una acción, como crear un memo o asignar un código. El resultado queda en el proyecto, no perdido en un chat.

![Recorrido de los datos: ATLAS.ti y el asistente se comunican dentro de su computador. Con Claude, los fragmentos leídos salen a internet; con un modelo local, no salen.](/assets/articulos/atlas-ti-claude-mcp-investigacion-cualitativa-esquema.webp)

Hay un detalle que no se puede pasar por alto. La conexión ocurre en su computador, pero Claude funciona en internet: **los fragmentos que lee se envían a su proveedor**. Si los datos no pueden salir del equipo, la alternativa es un modelo local, instalado en el propio computador.

## Qué cambia frente a pegar textos en un chat

La diferencia no es solo de comodidad. Al pegar una entrevista en un chat, el asistente trabaja con un fragmento suelto. No sabe qué códigos existen, cómo los definió usted, qué otras entrevistas hay ni qué escribió en sus memos. Además, la respuesta se queda en la conversación y toca pasarla a mano.

Con el MCP, el asistente consulta el proyecto completo. Puede leer la definición de un código antes de aplicarlo, comparar un caso con otro y dejar el resultado en el lugar que corresponde. Eso también aumenta el riesgo: si se equivoca, el error ya no queda en un chat, sino dentro de su investigación.

## Para qué sirve

El asistente puede consultar el proyecto y también modificarlo. Estas son seis tareas útiles, con una instrucción de ejemplo y lo que usted debe revisar en cada una.

### 1. Orientarse en el proyecto

*«Enumera los documentos, los grupos y los códigos de este proyecto».*

Es la mejor manera de empezar, porque solo consulta y no cambia nada. Compare los totales con los que muestra ATLAS.ti. Si no coinciden, no avance.

### 2. Preparar el corpus

*«Crea grupos de documentos por tipo de instrumento y clasifica cada documento».*

Sirve cuando hay entrevistas, diarios de campo y grupos focales mezclados. Revise que cada documento haya quedado en su grupo, sobre todo los que tienen nombres parecidos.

### 3. Depurar los códigos

*«Señala códigos que parezcan duplicados y explica por qué. No los fusiones».*

La última frase es la importante. «Miedo» y «desconfianza» pueden parecer sinónimos y no serlo en su estudio. El asistente señala; la decisión es suya.

### 4. Hacer una primera codificación

*«Propón citas para este código según su definición y justifica cada una».*

Es la tarea más delicada. Lea cada cita en su contexto y busque también lo que no propuso.

### 5. Comparar casos

*«Compara lo que dicen estos dos grupos sobre el mismo código, con citas textuales».*

Compruebe que las citas existan tal como aparecen. Pida además los casos que contradicen la comparación: suelen ser los más interesantes.

### 6. Documentar el proceso

*«Redacta un memo con los cambios de esta sesión y sus razones».*

Un buen registro permite explicar después cómo se llegó a cada hallazgo. Verifique que cuente lo que en realidad pasó.

## Cuándo conviene y cuándo no

Conviene cuando hay mucho material que ordenar, los códigos ya tienen definiciones claras, los datos están protegidos y usted tiene tiempo para revisar.

No conviene cuando:

- se espera que reemplace la lectura de las entrevistas;
- el corpus es pequeño y leerlo despacio es parte del análisis;
- todavía no hay preguntas ni categorías propias y se quiere que la herramienta las decida;
- los participantes no autorizaron este uso de sus datos;
- la universidad, la revista o el director de tesis no lo aceptan.

También depende del enfoque. Si su estudio parte de categorías previas, el asistente puede proponer una primera codificación que luego se contrasta. Si trabaja desde un enfoque reflexivo, donde la mirada de quien investiga es parte del análisis, es más coherente limitarlo a ordenar y consultar, o no usarlo.

### Lo que discuten los especialistas

No hay acuerdo. En una declaración, 419 investigadores de 32 países rechazaron la IA generativa en los enfoques reflexivos, porque consideran que esa interpretación es una práctica humana (Jowsey et al., 2025). Otros autores proponen tratarla como interlocutora y no como codificadora (Nguyen-Trung y Friese, 2025).

Hay una advertencia que conviene tomar en serio. Al codificar entrevistas con personas refugiadas y sus comunidades de acogida, los errores de los modelos no fueron aleatorios, sino que dependían de las características de quien hablaba (Ashwin et al., 2025). Es decir, la herramienta puede entender peor a unas personas que a otras.

## Cómo conectar ATLAS.ti con Claude

Necesita ATLAS.ti de escritorio, versión 26.1 o posterior, con licencia vigente, y la aplicación de escritorio de Claude. La versión web de ATLAS.ti no incluye esta conexión, y en Mac se requiere macOS 15 o posterior. El MCP no tiene costo adicional; el asistente se contrata aparte.

![Captura de los ajustes de ATLAS.ti para Mac, en español, con dos marcas: el botón para activar el servidor MCP y el botón para añadirlo a Claude Desktop](/assets/articulos/atlas-ti-claude-mcp-investigacion-cualitativa-ajustes.webp)

*Captura de ATLAS.ti 26.3 para Mac. El botón a la derecha indica que el servidor está activo.*

1. Abra los ajustes de ATLAS.ti. En Mac están en el menú *ATLAS.ti > Ajustes*; en Windows, en *File > Options > ATLAS.ti*. Busque la sección del servidor MCP y actívelo.
2. En esa misma sección, elija *Añadir a Claude Desktop*.
3. En Mac, Claude se abre y pide instalar la extensión: pulse *Install* y confirme. En Windows, guarde el archivo e instálelo desde Claude, en *File > Settings > Extensions > Advanced Settings > Install Extension*.
4. Con ATLAS.ti abierto, escriba en Claude: «Enumera mis proyectos de ATLAS.ti». Si aparecen, la conexión funciona.

### Si no funciona

- **Claude no encuentra ATLAS.ti.** Abra primero ATLAS.ti. Después reinicie Claude, o desactive y vuelva a activar la extensión.
- **Se conecta, pero no abre los proyectos.** Revise la licencia. Sin una vigente, ATLAS.ti pasa a un modo limitado y el asistente solo puede consultar el estado del programa.
- **Los menús no coinciden.** Pueden cambiar con las actualizaciones. Estos corresponden a diciembre de 2026.

ATLAS.ti también ha probado otros asistentes, como Codex, Gemini CLI y LM Studio, que permite usar modelos locales.

## Un ejemplo, paso a paso

Para mostrar el proceso sin exponer a nadie, se usa aquí una entrevista ficticia a una docente que usa inteligencia artificial para planear sus clases. Las figuras que siguen son ilustraciones, no capturas del programa.

### 1. Proteger y orientar

Retire los nombres y los datos que identifiquen a las personas, y exporte una copia del proyecto. Luego explíquele al asistente la pregunta de investigación y el enfoque, y pídale que describa lo que encuentra. Corrija lo que haya entendido mal antes de seguir.

### 2. Definir los códigos

Este trabajo es suyo. Un código sin definición obliga al asistente a adivinar. Escriba qué significa, qué incluye, qué excluye y un ejemplo.

![Ficha del código Verificación: definición, qué incluye, qué excluye y un ejemplo](/assets/articulos/atlas-ti-claude-mcp-investigacion-cualitativa-codigo.webp)

En ATLAS.ti, la ficha se guarda en el comentario del código. Así el asistente puede leerla.

### 3. Pedir con precisión

Una buena instrucción dice qué leer, con qué reglas, cómo justificar, qué no hacer y qué buscar en contra.

![Las cinco partes de una instrucción: el material, las reglas, la justificación, los límites y los casos contrarios](/assets/articulos/atlas-ti-claude-mcp-investigacion-cualitativa-instruccion.webp)

Esta es la instrucción completa, para copiar y adaptar:

*«Lee solo el documento Entrevista 01. Usa únicamente los códigos del grupo Categorías previas, según su definición. Propón citas textuales, asígnales el código que corresponda y añade a todas el código Propuesta IA. En el comentario de cada cita, explica en una frase por qué la elegiste. No crees códigos nuevos, no fusiones ni elimines nada. Si dudas, dímelo en lugar de decidir. Al final, señala los fragmentos que contradicen las categorías».*

### 4. Recibir propuestas, no resultados

Cada cita debe llegar con su código, con la marca «Propuesta IA» y con una justificación. La marca separa lo que sugirió la máquina de lo que usted ya decidió.

![Fragmento de la entrevista ficticia con una cita resaltada, el código Verificación, la marca Propuesta IA y el comentario que la justifica](/assets/articulos/atlas-ti-claude-mcp-investigacion-cualitativa-propuesta.webp)

Empiece con un solo documento. Si la prueba sale mal, ajuste las definiciones y repita. Es más fácil corregir tres citas que trescientas.

### 5. Validar

Lea cada propuesta en su contexto y decida: aceptar, corregir o eliminar. Después hágase la pregunta que la herramienta no puede responder por usted: ¿qué faltó?

![Revisión de tres propuestas: una se acepta, otra se elimina y otra se corrige; al final se anota lo que faltó](/assets/articulos/atlas-ti-claude-mcp-investigacion-cualitativa-validacion.webp)

En el ejemplo, la respuesta más importante era la más corta. Una revisión que solo mira lo propuesto no la habría encontrado. Quite la marca «Propuesta IA» únicamente de lo que haya revisado.

### 6. Registrar

Cierre la sesión con un memo. No hace falta que sea largo, pero sí que otra persona pueda entender qué se hizo.

![Memo de la sesión: fecha y versiones, qué se pidió, qué se decidió, qué cambió y qué queda pendiente](/assets/articulos/atlas-ti-claude-mcp-investigacion-cualitativa-memo.webp)

## Cuatro cuidados que no son opcionales

- **Los datos de las personas.** En Colombia, la Ley 1581 de 2012 protege de manera especial los datos sensibles y los de niños, niñas y adolescentes. Informe en el consentimiento que usará IA, use seudónimos y consulte al comité de ética. Revise también las condiciones del asistente: cuánto tiempo conserva las conversaciones y si puede usarlas para entrenar sus modelos.
- **Las copias.** El asistente puede renombrar y eliminar. Exporte el proyecto antes de cada sesión y no confíe solo en el botón de deshacer.
- **La confirmación circular.** Si el asistente ordenó los datos con un supuesto, ese orden no puede presentarse después como prueba del supuesto.
- **La segunda mirada.** Si otra persona va a codificar, que lo haga sin ver las propuestas de la máquina. De lo contrario, el acuerdo entre ambas dice poco.

## Cómo declararlo en la tesis o en el artículo

El uso de IA va en el método, no en los agradecimientos. Este modelo sirve de punto de partida; complete los corchetes y borre lo que no haya hecho:

*«En la fase de [primera codificación] se usó [Claude, modelo y versión], conectado a ATLAS.ti [versión] mediante MCP, entre [fechas]. El asistente [propuso citas para un libro de códigos definido por el equipo]. Los documentos se seudonimizaron antes de su uso. El equipo revisó [todas] las propuestas: aceptó [n], corrigió [n] y eliminó [n]. La interpretación y las conclusiones son responsabilidad de los autores».*

Si no puede completar esos números, falta registrar mejor el proceso.

## Preguntas frecuentes

**¿Necesito saber programar?** No. La conexión se hace con botones y las instrucciones se escriben en lenguaje corriente.

**¿Puedo usar ChatGPT?** Según el manual de ATLAS.ti, a julio de 2026 no podía conectarse, porque solo admite servidores publicados en internet.

**¿Mis entrevistas quedan en internet?** El proyecto sigue en su computador, pero lo que Claude lee se envía a su proveedor. Con un modelo local, no.

**¿Sirve para una tesis?** Sí, si su universidad lo permite, el director lo sabe y usted puede explicar cada decisión. Pregunte antes de empezar, no al entregar.

## La evidencia más cerca, la pregunta en sus manos

El MCP lleva el asistente al lugar donde ocurre el trabajo cualitativo. Eso ahorra pasos y abre posibilidades, pero todavía faltan estudios independientes que lo evalúen en proyectos reales: buena parte de la información disponible proviene del propio fabricante.

Antes de usarlo, hágase una pregunta: ¿podría defender cada hallazgo si la herramienta no estuviera? Si la respuesta es sí, tiene un buen apoyo. Si es no, todavía falta leer.

## Fuentes

- Anthropic. (2024, 25 de noviembre). [*Introducing the Model Context Protocol*](https://www.anthropic.com/news/model-context-protocol).
- Ashwin, J., Chhabra, A. y Rao, V. (2025). [Using large language models for qualitative analysis can introduce serious bias](https://doi.org/10.1177/00491241251338246). *Sociological Methods & Research*, 55(3), 795-839.
- ATLAS.ti. (2026). [*AI integration via MCP*](https://manuals.atlasti.com/Mac/en/manual/MCP/MCPIntroduction.html), [*Setting up an AI client*](https://manuals.atlasti.com/Mac/en/manual/MCP/MCPSettingUp.html) y [*Tested AI clients*](https://manuals.atlasti.com/Mac/en/manual/MCP/MCPTestedClients.html). Manual de ATLAS.ti.
- Congreso de la República de Colombia. (2012). *Ley 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales*.
- Jowsey, T., Braun, V., Clarke, V., Lupton, D. y Fine, M. (2025). [We reject the use of generative artificial intelligence for reflexive qualitative research](https://doi.org/10.1177/10778004251401851). *Qualitative Inquiry*, 32(10), 931-935.
- Nguyen-Trung, K. y Friese, S. (2025). [*Towards a methodologically congruent framework for GenAI use in nonpositivist qualitative research*](https://doi.org/10.2139/ssrn.5874482) [Prepublicación]. SSRN.

*Nota de transparencia.* Claude, una de las herramientas que aquí se describen, apoyó la búsqueda de fuentes, la redacción del borrador y las figuras. La entrevista del ejemplo es ficticia. Este artículo no tiene vínculo comercial con ATLAS.ti ni con Anthropic.
