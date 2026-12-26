---
titulo: ¿Su tesis dice lo mismo de principio a fin? Un skill gratuito para revisar la metodología con inteligencia artificial
titulo_seo: Skill gratuito de Claude para revisar la metodología de tesis
fecha: 2026-12-26
bajada: La pregunta busca una cosa, el objetivo otra y la conclusión afirma una tercera. Esta guía presenta una herramienta abierta y en español que ayuda a encontrar esas grietas, y cuenta también lo que se le escapa.
descripcion: Un skill gratuito y en español para Claude que ayuda a diseñar, auditar y entender la metodología de una tesis. Cómo instalarlo, usarlo y qué límites tiene.
palabras_clave: skill de Claude para tesis, auditar metodología de tesis, matriz de consistencia, metodología de la investigación con IA, revisar tesis con inteligencia artificial, tamaño de muestra, Hernández-Sampieri
servicio: asesoria-de-tesis
facebook: https://www.facebook.com/Profe.AlvaroCardenas2021/posts/pfbid0vWE41R6VsSikMTx4aTZQxyJaBmvUrWM8Dyyd9LPtCK3d6Nt8Bq5bSfus3hJEie2el
imagen: _articulos/img/skill-claude-auditar-metodologia-tesis.jpg
imagen_alt: Pintura al óleo de un hombre con una lupa y una mujer pensativa que examinan un libro abierto; de sus páginas sale un puente de cuatro arcos con una pregunta, una diana, unos engranajes y un brote, y el arco de los engranajes está agrietado
---
Una tesis puede tener un buen tema, datos cuidados y una redacción correcta, y aun así no sostenerse. Basta con que el objetivo prometa medir un efecto y el diseño solo permita describir. O con que el método anuncie ocho sesiones y los resultados hablen de seis.

Son fallas difíciles de ver para quien lleva meses dentro del texto. No son raras: un estudio de 120 tesis peruanas de pregrado y posgrado encontró errores al redactar resultados y discusión en más del 80 % (Perdomo y Morales, 2022).

Para ayudar a encontrarlas a tiempo existe ahora **metodologia-investigacion**, un skill gratuito, abierto y en español para Claude.

> Sirve como primer lector. El criterio, y la firma, siguen siendo de quien investiga.

## Qué es un skill

Claude es un asistente de inteligencia artificial de la empresa Anthropic. Un **skill** es una carpeta con instrucciones y materiales de consulta que el asistente abre cuando la tarea lo pide.

La diferencia se nota en el uso. Si usted escribe en un chat «revise mi metodología», cada respuesta puede seguir un camino distinto. Con el skill, el asistente trabaja con un procedimiento escrito: qué comparar, en qué orden y cómo juzgar la gravedad de cada hallazgo. Y como está escrito, usted puede leerlo, discutirlo y corregirlo.

Sus criterios se apoyan en *Metodología de la investigación*, de Hernández-Sampieri y Mendoza Torres (2018). El skill no contiene el libro: recoge ideas con palabras propias y remite a la página, para que usted consulte la obra. También señala los puntos en los que hoy conviene apartarse de ella.

## Para qué sirve

### 1. Diseñar un estudio

*«Quiero investigar si leer en voz alta ayuda a mis estudiantes de sexto. Tengo dos cursos. ¿Por dónde empiezo?».*

El skill recorre las decisiones en orden: problema, pregunta, objetivos, alcance, diseño, muestra, instrumentos y análisis. En este caso debe advertir algo que suele descubrirse tarde: si solo un curso recibe el programa, no se podrá saber si el cambio se debe al programa, al curso o a su docente.

### 2. Auditar un documento

*«Audita este capítulo de metodología. Te adjunto el reglamento de mi programa».*

Entrega los hallazgos con su ubicación, su gravedad y una corrección posible. También dice qué conviene conservar y qué no pudo revisar.

### 3. Explicar un concepto

*«¿Qué diferencia hay entre un preexperimento y un cuasiexperimento?».*

Da una respuesta corta, un ejemplo y la página donde ampliar.

### 4. Calcular una muestra

*«¿Cuántos estudiantes necesito para comparar dos grupos?».*

Incluye una calculadora. Para detectar una diferencia mediana (*d* = 0,5), con los valores habituales de alfa (0,05) y potencia (0,80), se necesitan 64 casos por grupo. Si se prevé perder el 15 %, hay que invitar a 76. Con cursos completos el número aumenta, y la calculadora también lo contempla.

## Un ejemplo: qué encuentra

Para mostrarlo sin exponer a nadie, se escribió un estudio ficticio, con errores a propósito, sobre organizadores gráficos y comprensión lectora en grado séptimo. Otro agente de Claude lo auditó con el skill. Señaló cinco hallazgos altos, ocho medios y tres bajos. Estos son cuatro.

![Cuatro hallazgos de la auditoría. Uno: todas las familias firmaron antes, pero cinco lo hicieron después; gravedad alta. Dos: se declara experimento puro con dos cursos ya formados; gravedad alta. Tres: se concluye que aumentó la motivación, que nunca se midió; gravedad alta. Cuatro: de 9,2 a 13,1 hay 3,9 y no 4,9; gravedad media.](/assets/articulos/skill-claude-auditar-metodologia-tesis-hallazgos.webp)

Fíjese en el último. La resta está mal, pero la dirección del resultado no cambia; por eso su gravedad es media. La gravedad mide el daño que causa el error, no lo llamativo que resulta.

Puede leer el [estudio ficticio](https://github.com/alguarito/skill-metodologia-investigacion/blob/main/ejemplos/estudio-ficticio.md) y el [informe completo](https://github.com/alguarito/skill-metodologia-investigacion/blob/main/ejemplos/informe-de-auditoria.md). En un seminario, una idea es que el grupo audite primero el estudio y compare después su lista con el informe.

## Cómo instalarlo

No hace falta saber programar. Los skills están disponibles también en el plan gratuito de Claude.

1. Descargue el archivo [metodologia-investigacion.zip](https://github.com/alguarito/skill-metodologia-investigacion/releases/latest/download/metodologia-investigacion.zip). No lo descomprima.
2. En Claude, abra *Settings > Capabilities* y compruebe que esté activa la opción *Code execution and file creation*.
3. En la barra lateral, abra *Plugins*, pulse *Add*, elija *Upload plugin* y suba el archivo ZIP. Si en su barra aparece *Customize*, el camino es *Customize > Skills > + > Create skill > Upload a skill*.
4. Escriba su pedido con palabras corrientes, por ejemplo: «Usa el skill de metodología y audita este documento».

Los menús corresponden a diciembre de 2026 y pueden cambiar. Quienes usan Claude Code encuentran sus instrucciones en el [repositorio](https://github.com/alguarito/skill-metodologia-investigacion#instalación).

## Cómo aprovecharlo

![Cinco pasos: quitar los datos personales, adjuntar el reglamento, pedir por partes, comprobar cada hallazgo en el texto y conversar con el asesor.](/assets/articulos/skill-claude-auditar-metodologia-tesis-pasos.webp)

El cuarto paso es el más importante. Un informe ordenado y seguro de sí mismo puede estar equivocado. Vuelva a su texto antes de cambiar una línea, y abra el libro antes de citar una página.

## Lo que no hace bien

Las pruebas se hicieron por rondas, con un mínimo fijado antes de empezar cada una. Conviene conocer lo bueno y lo malo.

- **Funcionó** en cinco documentos preparados con una lista de 8 o 10 defectos: encontró 10 de 10, 8 de 8, 8 de 10, 7 de 8 y 10 de 10.
- **No inventó problemas graves** en dos estudios ficticios bien hechos.
- **Falló en un trabajo final real:** vio una de sus tres incoherencias. Fue en la primera de esas rondas, antes de las últimas correcciones.
- **Falló en una tesis de 60.000 palabras,** en los tres intentos. Cada lectura omitió cosas distintas.

La lección es práctica: si su trabajo es largo, audítelo por capítulos y pida más de una lectura. Es una recomendación razonable, pero todavía no se ha probado cuánto mejora el resultado.

Hay más límites. No lee bien lo que está solo en figuras, no comprueba por su cuenta las fuentes que usted cita y no desarrolla el estudio de caso. Además, las pruebas las hizo el mismo proyecto que creó la herramienta, sin jueces humanos independientes y sin compararla con Claude solo. Por eso **no se puede afirmar todavía cuánto aporta** frente a pedir la revisión sin ella.

No es una dificultad exclusiva de este skill. En un banco de pruebas con errores introducidos en artículos científicos, el mejor de cinco modelos identificó el 39,1 % (Xi et al., 2025).

## Cuatro cuidados

- **Los datos de las personas.** Claude procesa en internet el texto que usted le entrega. Retire antes nombres, documentos de identidad y datos de menores.
- **El permiso.** No suba la tesis de otra persona sin su autorización.
- **La autoría.** El skill puede mostrar que un objetivo quedó sin respuesta. Decidir si se cambia, se amplía el análisis o se declara el límite le corresponde a usted, con su asesor.
- **La declaración.** Consulte las normas de su universidad sobre el uso de inteligencia artificial y diga en el trabajo cómo la empleó.

## Preguntas frecuentes

**¿Tiene costo?** El skill es gratuito y de código abierto. Claude tiene un plan gratuito y otros de pago, con distintos límites de uso.

**¿Escribe la tesis por mí?** No está hecho para eso. Revisa, pregunta y propone; las decisiones son suyas.

**¿Reemplaza al asesor o al jurado?** No. Le ayuda a llegar mejor preparado a esa conversación.

**¿Sirve para cualquier carrera?** El método es general, pero casi todas las pruebas fueron con trabajos de educación. En otros campos conviene revisarlo con más cuidado.

**¿Puedo modificarlo?** Sí. Los textos tienen licencia CC BY-SA 4.0 y los programas, MIT.

## Empiece por una sola pregunta

Antes de instalar nada, haga esta prueba. Copie en una hoja su pregunta, su objetivo general y su conclusión principal, una debajo de otra. Léalas seguidas. ¿Hablan de lo mismo, con el mismo verbo y sobre las mismas personas?

Si la respuesta es sí, su tesis tiene una buena columna. Si duda, ya sabe por dónde empezar. Y si prueba el skill y se equivoca, [cuéntelo en el repositorio](https://github.com/alguarito/skill-metodologia-investigacion/issues), sin datos personales: cada fallo ayuda a mejorarlo.

## Fuentes

- Anthropic. (2026). [*Use skills in Claude*](https://support.claude.com/en/articles/12512180-using-skills-in-claude). Centro de ayuda de Claude.
- Hernández-Sampieri, R. y Mendoza Torres, C. P. (2018). *Metodología de la investigación: las rutas cuantitativa, cualitativa y mixta*. McGraw-Hill.
- Perdomo, B. y Morales, O. A. (2022). [Errores y dificultades en la elaboración de las tesis de pre y postgrado del estudiantado peruano: Implicaciones pedagógicas](https://doi.org/10.15359/ree.26-1.21). *Revista Electrónica Educare*, 26(1), 1-21.
- Xi, S., Rao, V., Payan, J. y Shah, N. B. (2025). [*FLAWS: A benchmark for error identification and localization in scientific papers*](https://arxiv.org/abs/2511.21843) [Prepublicación]. arXiv.

*Nota de transparencia.* El autor de este artículo es también el autor del skill. Claude apoyó la construcción y las pruebas de la herramienta, la redacción del borrador y las figuras. No hay vínculo comercial con Anthropic, con McGraw-Hill ni con los autores del libro.
