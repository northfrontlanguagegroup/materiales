# NorthFront · Piloto privado de cuentas

La página del piloto es privada y tiene una segunda comprobación de acceso en Supabase. El dueño del sitio entra con ChatGPT, elige **Crear mi cuenta**, escribe el correo inscrito y abre el enlace en el mismo navegador. En el segundo dispositivo usa **Entrar con mi correo**. Se usa una contraseña exclusiva del aula. Si se olvida, se puede solicitar un enlace de recuperación desde el segundo dispositivo.

El piloto sirve a Grupo 2, Grupo 3, Grupo 4 y Avanzado, incluidas las sesiones históricas de Grupo 1. Las clases individuales se mantienen aparte. Las clases, los libros y las preguntas se obtienen después de comprobar la inscripción. Es una copia del catálogo en la fecha de prueba. El sitio principal conserva el acceso de siempre. Las sesiones de prueba, los datos de alumnos y los secretos de administración quedan fuera del código fuente.

## Administración de alumnos

El titular del proyecto asigna la función de administrador a la inscripción de un profesor desde la base privada. El panel no permite conceder permisos. Se debe verificar el correo inscrito y abrir el aula con ese perfil. El botón **Administrar alumnos** aparece en el inicio. También se puede entrar por `/#alumnos` con sesión iniciada o iniciando sesión por contraseña.

- En **Dar de alta**, indicar nombre, correo y grupo. El alta deja la inscripción pendiente hasta el primer acceso. No crea una contraseña, no envía invitaciones y no cambia la audiencia del sitio. El piloto continúa limitado a su propietario.
- En la ficha se puede cambiar de grupo, suspender con **Dar de baja** y **Reactivar**. La baja y el cambio cierran las sesiones del aula en el servidor. Un dispositivo que ya tiene la página abierta detecta el cambio en la próxima consulta. El contenido que ya había descargado no puede retirarse a distancia.
- El historial conserva el grupo y la fecha de cada operación. Al regresar a un grupo se recuperan su cuaderno, autoevaluaciones, habilidades y viaje pendiente. El saldo y las compras siguen al perfil en los cambios de grupo.
- En **Clases**, el selector permite consultar grupos anteriores. El promedio usa el mejor resultado de cada autoevaluación entregada. Las marcas de estudio las hace el alumno. Los apuntes, el texto de los borradores y las respuestas individuales no se muestran al profesor. **Carrera** presenta los resultados validados por el servidor. Solo se informa de actividad guardada en el piloto.

## Datos y acceso

- Supabase Auth verifica el correo y maneja la contraseña. El profesor administra la lista de invitados desde **Administrar alumnos**. El alta se hace antes del registro. Una cuenta se asocia a un grupo. Dos cuentas pueden tener el mismo apodo.
- La sesión normal del navegador termina al recargar. El servidor limita la sesión a 12 horas. **Recordarme** amplía el plazo a un máximo de 30 días desde el inicio. Desde **Mi perfil** se puede modificar el nombre y el emblema, consultar el último guardado y cerrar las demás sesiones del aula. La revocación se comprueba en la siguiente operación con el servidor.
- El cuaderno guarda favoritos, marcas, posiciones, apuntes, borradores y autoevaluaciones. Las calificaciones de autoevaluación sirven para estudiar. Los viajes, las piezas, las compras y las recompensas se validan en el servidor por separado. Un cambio simultáneo en otro dispositivo produce un aviso. Copiar los apuntes pendientes antes de volver a entrar.
- El viaje se recupera al iniciar sesión. La práctica de radio, parejas, andén y convoy en línea se limita a la visita. El primer viaje a Dallas tiene cinco paradas. El servidor valida el pago por destino y semana de Nuevo Laredo.
- La utilidad para copiar un perfil anterior requiere el navegador y dominio de origen, la contraseña local y el mismo correo verificado. Solicita confirmación, omite conflictos y conserva los intentos de las autoevaluaciones compatibles. El piloto privado está en otro dominio y no ofrece esa copia. Los datos originales siguen donde estaban. No se importan saldos ni viajes del dispositivo.

## Despliegue de pruebas

El proyecto alojado ya tiene aplicadas las ocho migraciones. No volver a aplicarlas sobre ese proyecto. El servicio asignó sus versiones de instalación en orden cronológico. Las tres primeras conservan los identificadores históricos del repositorio. La cuarta adapta la función de carrera existente en instalaciones nuevas. La instalación alojada ya usa la función privada. Las últimas tres migraciones añaden la administración, eliminan los bloqueos de escritura al consultar el catálogo y restauran la fecha de guardado al volver a un grupo.

1. Para una instalación independiente, usar un proyecto vacío y exclusivo para pruebas, aplicar las ocho migraciones por orden y mantener el esquema privado fuera de la API. El filtro de registro limita todas las altas del proyecto a invitados. Para el primer profesor, crear una inscripción en `private.nf_enrollments` con su correo normalizado, grupo asignado e `is_admin` activado. Reservar este atributo al titular autorizado.
2. Mantener la confirmación de correo y contraseña activas. En Auth, definir la dirección HTTPS de la raíz del piloto y permitir únicamente los retornos con sufijos `?nf_auth=confirm` y `?nf_auth=recovery`. Configurar y probar SMTP antes de invitar alumnos externos. Proteger el sitio con acceso exclusivo para su propietario.
3. Con Node 22 o superior, `node tests/cloud-classroom.mjs index.html list` muestra los conteos. Usar `node tests/cloud-classroom.mjs index.html catalog g3` con cada código compartido (`g2`, `g3`, `g4`, `av`) para generar datos privados por salida estándar. Transferirlos directamente con parámetros a la columna JSON de la fila correspondiente de `private.nf_classrooms`. No importar la modalidad individual en grupos compartidos. Evitar registros y archivos públicos. La portada se extrae por separado. El portal solo usa una clave pública de proyecto vinculada al origen del piloto en `portal/cloud/config.js`.
4. `node tests/build-private-pilot.mjs index.html /ruta/al/sitio/dist` prepara el sitio estático en un directorio de salida vacío. Incluye el SDK con integridad comprobada. Solo desplegarlo en el sitio privado. La dirección del aula habitual sigue fuera de la configuración.
5. Para retirar el piloto basta con retirar su publicación privada y desactivar las inscripciones de prueba. No se requiere modificar la página principal o borrar los datos.

## Pruebas

Con Playwright y Chromium disponibles, desde la raíz del repositorio se ejecutan las siguientes pruebas. Se puede indicar el ejecutable con CHROMIUM_PATH.

```sh
npm install --prefix /tmp/northfront-tests --ignore-scripts --no-audit --no-fund @electric-sql/pglite@0.6.3 @supabase/supabase-js@2.120.1
export PGLITE_DIR=/tmp/northfront-tests SUPABASE_JS_DIR=/tmp/northfront-tests
node tests/cloud-run.mjs
for suite in tests/*.test.mjs; do node "$suite" || exit 1; done
dist="$(mktemp -d)/dist"
node tests/build-private-pilot.mjs index.html "$dist"
NF_PILOT_DIST="$dist" node tests/cloud-devices.test.mjs
```

Las pruebas de navegador usan el SDK real, dos contextos móviles independientes, PostgreSQL local y un proveedor de identidad simulado. Solo usan identidades de ejemplo. Las pruebas SQL se ejecutan con transacciones reversibles. No ejecutar las pruebas de desarrollo sobre datos de alumnos.

Para validar el piloto con una cuenta nueva, confirmar el correo, añadir un favorito y una nota, editar el emblema e iniciar Dallas. Tras la primera parada, abrir la misma cuenta en otro navegador, confirmar la nota y terminar la entrega. Volver a entrar en el primero y cotejar el saldo. Comprobar recuperación de contraseña y cierre de las demás sesiones antes de abrir el piloto a otros usuarios.
