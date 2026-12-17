# NorthFront · Piloto privado de cuentas

La página del piloto es privada y tiene una segunda comprobación de acceso en Supabase. El dueño del sitio entra con ChatGPT, elige **Crear mi cuenta**, escribe el correo inscrito y abre el enlace en el mismo navegador. En el segundo dispositivo usa **Entrar con mi correo**. Se usa una contraseña exclusiva del aula. Si se olvida, se puede solicitar un enlace de recuperación desde el segundo dispositivo.

El piloto sirve al Grupo 3. Las clases, los libros y las preguntas se obtienen después de comprobar la inscripción. Es una copia del catálogo en la fecha de prueba. El sitio principal conserva el acceso de siempre. Las sesiones de prueba, los datos de alumnos y los secretos de administración quedan fuera del código fuente.

## Datos y acceso

- Supabase Auth verifica el correo y maneja la contraseña. La lista de invitados se administra en la tabla privada de inscripciones. El alta se hace antes del registro. Una cuenta se asocia a un grupo. Dos cuentas pueden tener el mismo apodo.
- La sesión normal del navegador termina al recargar. El servidor limita la sesión a 12 horas. **Recordarme** amplía el plazo a un máximo de 30 días desde el inicio. Desde **Mi perfil** se puede modificar el nombre y el emblema, consultar el último guardado y cerrar las demás sesiones del aula. La revocación se comprueba en la siguiente operación con el servidor.
- El cuaderno guarda favoritos, marcas, posiciones, apuntes, borradores y autoevaluaciones. Las calificaciones de autoevaluación sirven para estudiar. Los viajes, las piezas, las compras y las recompensas se validan en el servidor por separado. Un cambio simultáneo en otro dispositivo produce un aviso. Copiar los apuntes pendientes antes de volver a entrar.
- El viaje se recupera al iniciar sesión. La práctica de radio, parejas, andén y convoy en línea se limita a la visita. El primer viaje a Dallas tiene cinco paradas. El servidor valida el pago por destino y semana de Nuevo Laredo.
- La utilidad para copiar un perfil anterior requiere el navegador y dominio de origen, la contraseña local y el mismo correo verificado. Solicita confirmación, omite conflictos y conserva los intentos de las autoevaluaciones compatibles. El piloto privado está en otro dominio y no ofrece esa copia. Los datos originales siguen donde estaban. No se importan saldos ni viajes del dispositivo.

## Despliegue de pruebas

El proyecto alojado ya tiene aplicadas las cinco migraciones. No volver a aplicarlas sobre ese proyecto. El servicio asignó sus versiones de instalación en orden cronológico. Las tres primeras conservan los identificadores históricos del repositorio. La cuarta adapta la función de carrera existente en instalaciones nuevas. La instalación alojada ya usa la función privada.

1. Para una instalación independiente, usar un proyecto vacío y exclusivo para pruebas, aplicar las cinco migraciones por orden y mantener el esquema privado fuera de la API. El filtro de registro limita todas las altas del proyecto a invitados. Para dar acceso agregar el correo normalizado y el código del grupo en la tabla privada de inscripciones. Desactivar la fila para retirar acceso sin eliminar progreso.
2. Mantener la confirmación de correo y contraseña activas. En Auth, definir la dirección HTTPS de la raíz del piloto y permitir únicamente los retornos con sufijos `?nf_auth=confirm` y `?nf_auth=recovery`. Configurar y probar SMTP antes de invitar alumnos externos. Proteger el sitio con acceso exclusivo para su propietario.
3. Con Node 22 o superior, `node tests/cloud-classroom.mjs index.html catalog` genera datos privados del curso por salida estándar. Transferirlos directamente con parámetros a la columna JSON de la fila de Grupo 3 de la tabla privada de aulas. Evitar registros y archivos públicos. La portada se extrae por separado. El portal solo usa una clave pública de proyecto vinculada al origen del piloto en `portal/cloud/config.js`.
4. `node tests/build-private-pilot.mjs index.html /ruta/al/sitio/dist` prepara el sitio estático en un directorio de salida vacío. Incluye el SDK con integridad comprobada. Solo desplegarlo en el sitio privado. La dirección del aula habitual sigue fuera de la configuración.
5. Para retirar el piloto basta con retirar su publicación privada y desactivar las inscripciones de prueba. No se requiere modificar la página principal o borrar los datos.

## Pruebas

Con Playwright y Chromium disponibles, desde la raíz del repositorio se ejecutan las siguientes pruebas. Se puede indicar el ejecutable con CHROMIUM_PATH.

```sh
npm install --prefix /tmp/northfront-tests --ignore-scripts --no-audit --no-fund @electric-sql/pglite@0.6.3 @supabase/supabase-js@2.120.1
export PGLITE_DIR=/tmp/northfront-tests SUPABASE_JS_DIR=/tmp/northfront-tests
node tests/cloud-run.mjs
node tests/cloud-auth.test.mjs
node tests/cloud-devices.test.mjs
node tests/cloud-game.test.mjs
node tests/cloud-portal.test.mjs
node --test tests/cloud-transfer.test.mjs
```

Las pruebas de navegador usan el SDK real, dos contextos móviles independientes, PostgreSQL local y un proveedor de identidad simulado. Solo usan identidades de ejemplo. Las pruebas SQL se ejecutan con transacciones reversibles. No ejecutar las pruebas de desarrollo sobre datos de alumnos.

Para validar el piloto con una cuenta nueva, confirmar el correo, añadir un favorito y una nota, editar el emblema e iniciar Dallas. Tras la primera parada, abrir la misma cuenta en otro navegador, confirmar la nota y terminar la entrega. Volver a entrar en el primero y cotejar el saldo. Comprobar recuperación de contraseña y cierre de las demás sesiones antes de abrir el piloto a otros usuarios.
