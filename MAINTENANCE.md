# Publicación de NorthFront

El archivo `index.html` de la raíz sigue siendo la exportación íntegra de Muse. Para una nueva clase se actualiza solo ese archivo en la rama principal. Es preferible reemplazarlo en un solo commit. El nombre de los demás archivos y el destino de GitHub Pages se conservan.

## Qué publica Pages

Jekyll usa `aula.html` para insertar los recursos de `portal/` en el HTML de Muse. La salida ocupa la misma dirección. El archivo `_config.yml` evita que la copia sin procesar suplante a la página generada. Mantener habilitado Jekyll. La vista clásica sigue disponible al añadir `?clasico=1` a la dirección del aula.

Si se borra temporalmente el archivo de entrada durante una carga, esa compilación puede fallar. Pages sigue sirviendo la última versión válida. Comprobar la ejecución de la revisión final que contiene el nuevo `index.html`.

## Comprobación después de una carga

1. Comparar el archivo exportado con el contenido de `index.html` del commit en GitHub. La página publicada incorpora los recursos de presentación y su tamaño total cambia.
2. Confirmar que el despliegue de esa revisión en Pages terminó bien y que `portal/version.txt` muestra la revisión esperada. El número de caracteres es informativo.
3. Abrir la liga de siempre en móvil y comprobar el grupo, la fecha, el título, todas las partes de la grabación, el libro y el examen en la vista del alumno.
4. Para cotejar el HTML publicado con el original, retirar el bloque delimitado por `<!--nf:begin-->` y `<!--nf:end-->` (incluidos los marcadores) y retirar únicamente los marcadores `<!--nf:fonts` y `nf:fonts-->` que conservan las líneas de fuentes anteriores. Comparar el resultado y la exportación con el mismo fin de línea.

## Continuidad

La interfaz lee los grupos y la numeración de la exportación. Los avances se asocian a la grabación. Las revisiones editoriales se aplican solo si coinciden el enunciado y todas las opciones en su orden original. Los borradores de exámenes no se retoman si cambió su versión. Verificar la correspondencia antes de sustituir una grabación o modificar el formato de los datos.

Para volver al diseño anterior, retirar juntos en una nueva revisión los archivos de integración de esta publicación, sin cambiar el último `index.html`. Nunca restaurar la rama completa sobre cambios de clases posteriores.

