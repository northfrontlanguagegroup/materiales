# Publicación de NorthFront

El archivo `index.html` de la raíz sigue siendo la exportación íntegra de Muse. Para una nueva clase se actualiza solo ese archivo en la rama principal. Es preferible reemplazarlo en un solo commit. El nombre de los demás archivos y el destino de GitHub Pages se conservan.

## Perfiles en línea

El aula de Pages permite registrar alumnos y abrir el [panel del profesor](https://northfrontlanguagegroup.github.io/materiales/#alumnos). El alta requiere el código enviado por correo. Las bajas suspenden la cuenta en línea y conservan su progreso. Ver [cuentas y despliegue](supabase/README.md) antes de modificar el catálogo, las claves de los grupos o los servicios de correo.

### Actividad y privacidad

El [informe de actividad](https://northfrontlanguagegroup.github.io/materiales/#actividad) requiere una cuenta administradora. Se actualiza cada 15 segundos mientras la pestaña está visible y hay conexión. El seguimiento requiere un perfil en línea activo. El tiempo es una estimación que excluye pestañas ocultas y deja de acumularse tras un minuto sin interacción. Una visita a un examen, una entrega y una calificación son eventos distintos. No interpretar una visita como evidencia de que el alumno completó el ejercicio. No se registran las respuestas escritas, los apuntes ni las grabaciones de voz.

### Ediciones y ejercicios

El cliente de Pages es `portal/estudio.js`. Conserva `portal/aula.js` para la recuperación de perfiles locales con `?local=1`. Cada edición se verifica contra la grabación antes de mostrar el libro y el examen. Una nueva exportación de Muse puede incorporar sesiones sin una nueva edición. En ese caso se conserva el material disponible de Muse.

Las autoevaluaciones del aula se corrigen en el navegador y el alumno puede inspeccionar sus datos. Las fuentes docentes, los archivos de trabajo, los datos personales y las tablas para validar los viajes se conservan fuera del repositorio. No guardar estas colecciones en archivos públicos, ejemplos ni pruebas. Antes de reemplazar los materiales de un grupo, conservar el campo de práctica. Validar el catálogo, los audios y la continuidad del progreso en un entorno local.

Para pruebas completas, usar `NF_STUDY_DIR` con las ediciones, `NF_PRACTICE_DIR` con los ejercicios de los cinco cursos y `NF_CAREER_FIXTURE` con datos de prueba para la base local. Una prueba con datos sintéticos solo comprueba el comportamiento de la aplicación.

## Qué publica Pages

Jekyll usa `aula.html` para insertar los recursos de `portal/` en el HTML de Muse. La salida ocupa la misma dirección. El archivo `_config.yml` evita que la copia sin procesar suplante a la página generada. Mantener habilitado Jekyll. La vista clásica sigue disponible al añadir `?clasico=1` a la dirección del aula.

Si se borra temporalmente el archivo de entrada durante una carga, esa compilación puede fallar. Pages sigue sirviendo la última versión válida. Comprobar la ejecución de la revisión final que contiene el nuevo `index.html`.

## Comprobación después de una carga

1. Comparar el archivo exportado con el contenido de `index.html` del commit en GitHub. La página publicada incorpora los recursos de presentación y su tamaño total cambia.
2. Confirmar que el despliegue de esa revisión en Pages terminó bien y que `portal/version.txt` y el parámetro `v` de la hoja de estilos del aula corresponden a la revisión publicada. El número de caracteres es informativo.
3. Abrir la liga de siempre en móvil y comprobar el grupo, la fecha, el título, todas las partes de la grabación, el libro y el examen en la vista del alumno.
4. Para cotejar el HTML publicado con el original, retirar el bloque delimitado por `<!--nf:begin-->` y `<!--nf:end-->` (incluidos los marcadores) y retirar únicamente los marcadores `<!--nf:fonts` y `nf:fonts-->` que conservan las líneas de fuentes anteriores. Comparar el resultado y la exportación con el mismo fin de línea.

## Continuidad

La interfaz conserva la numeración de Muse. Los avances se asocian a la grabación y los borradores se retoman si coincide la versión del examen. Verificar la correspondencia antes de sustituir una grabación o modificar el formato.

Para volver al diseño anterior, retirar juntos en una nueva revisión los archivos de integración de esta publicación, sin cambiar el último `index.html`. Nunca restaurar la rama completa sobre cambios de clases posteriores.


## Modo carrera

Desde Zona de práctica, Modo carrera carga los módulos de `portal/career/`. Las cuentas en línea reciben las actividades de su grupo al abrir el aula. Los invitados practican con tarjetas bilingües del material disponible para el grupo. Los complementos se excluyen de los juegos. El taller conserva las 29 piezas del camión, incluso las pendientes de estudiar. Para comprobar la lógica de los cinco grupos, ejecutar `node tests/career.test.mjs` con Playwright y Chromium. Se puede indicar el ejecutable mediante `CHROMIUM_PATH`.

### Para el profesor

1. Pedir al grupo que reconstruya una frase de salida y otra de llegada. Comparar la respuesta con el ejemplo de la sesión indicada.
2. En el taller, elegir el tracto y escribir una compañía ficticia si se comparte el dispositivo. En Partes del camión, tocar un número y practicar cómo nombrar y ubicar la pieza. Al terminar, describir una falla completa en inglés.
3. En Mi progreso, revisar aciertos al primer intento en salida, llegada y clase. Usar Practicar en el área más débil. Repasar frases recupera errores sin gastar monedas.

### Compatibilidad

- Conservar los índices de las seis primeras rutas, las claves de ejercicios y los primeros índices de Modelo, Pintura, Rines y Accesorios. Agregar nuevas opciones al final. Los viajes anteriores conservan entre tres y cinco paradas. Los nuevos incluyen despacho y recibo en bodega.
- Los perfiles guardan su partida mediante el mecanismo existente del aula. El avance de invitados se comparte en el mismo grupo y navegador. Solo se guardan identificadores, progreso y personalización. No se guardan grabaciones ni respuestas escritas de los retos. Los sellos por ciudad y las estadísticas nuevas comienzan con esta versión.
- Los destinos aportan el contexto visual. Los ejercicios y las pistas proceden del grupo. Conservar los identificadores de las partidas al actualizar el contenido.

### Práctica corta, recompensas y compañeros

- Partes del camión tiene 29 términos entre frente, costado y caja seca. Cada pareja de aciertos al nombrar y ubicar vale 5 monedas y 5 XP una sola vez por término, incluso en rondas distintas. Hay prácticas de dos o seis preguntas en tres niveles. Radio, parejas y andén pagan solo la mejora del récord personal.
- Cada destino da monedas, XP y crédito de entrega una vez por semana local, al acertar al menos la mitad de las paradas al primer intento. Si faltan aciertos se puede volver a intentar. El bono semanal de 25 monedas se gana una vez al alcanzar 100 XP. Comprar conserva la XP.
- Las compras nuevas de 1 a 39 monedas requieren una pieza dominada o un examen entregado. De 40 a 99 piden dos piezas o un examen. Desde 100 piden cuatro piezas o dos exámenes distintos del grupo. Las metas se conservan y en una compra conjunta se usa la más alta entre los artículos nuevos. Se respetan compras anteriores.
- Mi convoy ofrece cinco preguntas por semana y tarjetas voluntarias con el diseño, apodo de juego y avance. Se actualizan al intercambiar el código de nuevo. El control de errores del código detecta fallos al copiar. Las marcas son amistosas, se guardan en el navegador y no otorgan moneda, XP ni calificación. Para jugar por separado en el mismo teléfono hay que usar perfiles distintos.
- Ejecutar también `node tests/parts.test.mjs` y `node tests/convoy.test.mjs`. Al modificar los módulos de piezas o convoy, actualizar su versión en los dos imports de `workshop.js`.

### Referencias visuales del taller

Las ilustraciones son interpretaciones originales para practicar vocabulario. Se escogieron perfiles de distintas épocas por su forma y su presencia en el transporte norteamericano. Los precios del taller son puntos de juego. Las proporciones y piezas son ilustrativas.

- [Kenworth W900L y T800, vistas acotadas](https://www.kenworth.com/media/0ghpbu4f/hd-t800-w900-c500-body-builder-manual-kenworth.pdf#page=32) y [T800 en México, Revista TyT](https://www.tyt.com.mx/nota/2022-marco-la-despedida-del-kenworth-t800).
- [Kenworth T680, manual de carrocería](https://www.kenworth.com/media/mvca1owa/kenworth-t680-t880-body-builder-manual-2019.pdf#page=40) y [K100, galería histórica](https://www.kenworth.com/media/pcmntv21/90thanniversaryvintagekenworthtrucks.pdf#page=5).
- [Peterbilt 389, planos de cabina](https://www.peterbilt.com/static-assets/documents/resources/2021_hd_body_builder_manual_v4.pdf#page=29).
- [Volvo VNL 860, vistas acotadas](https://www.volvotrucks.us/media/vtna/files/shared/body-builder/manuals/2026/volvo-section-0-general-information-approved.pdf#page=65).
- [Freightliner Cascadia, configuraciones](https://www.freightliner.com/trucks/cascadia/specifications/) e [International LoneStar, presentación del diseño](https://news.international.com/news?item=116).

## Avanzado y práctica de vocabulario

- En ruta con el oficial recorre Laredo–Chicago con 12 preguntas de ocho temas. Cuatro vueltas cubren el banco completo de cada recorrido. Normal ofrece mensajes breves y pistas en español. Más reto permite cambiar de nivel sin perder la pregunta. La escritura y el repaso son opcionales. Cada respuesta mueve el camión una vez.
- Inglés para la vida diaria tiene 16 temas, cada uno con tres niveles de seis expresiones, práctica contextual, escritura y conversación de autoevaluación. Un segundo acierto independiente consolida la expresión. Las respuestas abiertas se descartan al salir. Los retos combinados tienen 12 preguntas y el repaso se inicia por separado.
- En Avanzado cada parada se cuenta una sola vez y los errores se pueden practicar después de la entrega.
- La lectura en voz alta de los casos y expresiones usa la voz de inglés del navegador cuando está disponible. Los diálogos se pueden leer sin audio.
- Cada pestaña guarda su vuelta, la cola de próximas preguntas y el récord de 12 para el perfil local o, para invitados, en el navegador compartido de Avanzado. Se conserva el historial anterior de 48 y se priorizan sus casos pendientes por tema en el primer ciclo. Las distintas escalas se mantienen separadas.
- Usar `node tests/advanced.test.mjs` para comprobar avance del camión, correcciones, reanudación y resultados. El juego Une las parejas ahora muestra las dos columnas y permite comenzar con cualquiera de los dos idiomas.

### Repaso de Avanzado

Para el repaso se usan sesiones con fuentes previas del histórico del Grupo 1 y de Avanzado. La cobertura del catálogo de lectura es más amplia. Al añadir una sesión al juego se debe comprobar el contenido original antes de actualizar las referencias de `portal/advanced/content.js`.

## Exámenes entregados

En el índice de Sesiones y Exámenes, `portal/exam-status.js` añade la palomita cuando la fila ya muestra la calificación del alumno, incluido 0/100. El estado de sesión estudiada es independiente. Las prácticas y los borradores sin entregar no generan esa marca. Si se inicia otro intento, la entrega anterior se conserva y el texto del borrador aclara que es nuevo.

El indicador utiliza únicamente la calificación visible en `.num`. No consulta el almacenamiento de invitados ni escribe en el perfil. Si cambia el formato de las filas en `rows()`, revisar el indicador y ejecutar `node tests/exam-status.test.mjs`. El script se carga con la revisión del aula mediante `aula.html`.

## Acceso en teléfonos y regreso al aula

- El botón Atrás de una práctica o sesión devuelve al alumno al aula. En el inicio del grupo se pide confirmar la salida. El historial no recibe respuestas, contraseñas ni un paso por pregunta.
- Mantener mi sesión requiere elegir la opción en un dispositivo de confianza. Durante 30 días permite reabrir un perfil en ese navegador sin volver a escribir los datos de entrada. Solo se recuerda un perfil. Cambiar de grupo, cerrar el perfil o quitar la opción retira ese permiso. Quien tenga acceso al navegador puede usar la sesión recordada.
- El acceso opcional usa una clave no exportable en IndexedDB y una marca de consentimiento local. Al reabrir se comprueban el plazo, el grupo y la versión de la clave del grupo. Si faltan permisos se mantiene el ingreso manual. Los perfiles anteriores conservan su formato.
- En Mi perfil, el alumno puede generar un código de recuperación tras confirmar su contraseña. Debe guardarlo antes de necesitarlo. Crear otro invalida el anterior. Para usarlo se entra al mismo grupo y navegador, se elige Tengo un código de recuperación y se define una contraseña nueva. El código se usa una sola vez. Borrar los datos del sitio elimina también la copia local necesaria para recuperar el perfil.
- Los avisos de novedades comparan las sesiones, grabaciones, libros y exámenes del grupo con la última versión vista por el perfil. Aparecen dentro del aula al volver a cargarla. Los avisos del aula no usan el correo. La recuperación por correo es opcional para perfiles locales.
- Ejecutar `node tests/access.test.mjs` desde la raíz con Playwright y Chromium. Usar siempre grupos y datos ficticios para las pruebas de acceso.

### Recuperación de perfiles locales anteriores

Para recuperar por correo un perfil de navegador con dirección verificada, usar la opción de recuperación local en el dispositivo original. Las cuentas en línea usan su propio flujo de verificación y recuperación.

1. Crear un proyecto de Google Apps Script de la escuela y copiar `mail-service/Code.gs`. Implementarlo como aplicación web, ejecutar como propietario, permitir el acceso de alumnos sin inicio de sesión de Google y autorizar el envío de mensajes. Conservar siempre el proyecto original y sus propiedades privadas al actualizarlo. Nunca publicar las propiedades del proyecto.
2. Mantener el cliente anterior como vía de recuperación. No incluir credenciales de correo ni claves de servidor en archivos públicos.
3. Los códigos se usan una vez y vencen a los diez minutos. Los límites son cinco intentos, un minuto entre envíos, seis mensajes por buzón y noventa en total en 24 horas, sujetos a la cuota de Google. El servicio recibe solo el correo, un identificador aleatorio, la operación y el código cuando procede. El proveedor de envío procesa el destinatario. Las propiedades del proyecto guardan el secreto del servicio y datos temporales de validación y cuotas, sin direcciones en claro.
4. La dirección verificada se conserva dentro del perfil cifrado en este navegador. El usuario puede vincular, sustituir o retirar su dirección. La recuperación por correo cambia la contraseña y conserva el vínculo. Al usar el código local hay que volver a vincular el correo. Ningún método recupera el almacenamiento eliminado del dispositivo. Las notificaciones de nuevas clases permanecen dentro del aula.
5. Ejecutar `node tests/mail-service.test.mjs`, `node tests/mail-access.test.mjs` y `node tests/access.test.mjs`. Los envíos de las pruebas se simulan. La aplicación de producción solo acepta una confirmación del servidor.
