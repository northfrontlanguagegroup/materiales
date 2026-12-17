# NorthFront · Cuentas del aula

El aula habitual se publica en [GitHub Pages](https://northfrontlanguagegroup.github.io/materiales/). El piloto independiente conserva su acceso privado. Ambos comparten Supabase Auth, inscripciones y progreso. El proyecto conserva su nombre de pruebas, pero **ya contiene cuentas de producción**. No ejecutar pruebas ni restablecer la base alojada.

## Primer acceso del alumno

1. Entrar con la contraseña habitual de Grupo 2, Grupo 3, Grupo 4 o Avanzado y elegir **Crear perfil**. La modalidad individual conserva los perfiles locales y no se abre al registro compartido.
2. Escribir el alias, correo y contraseña personal. El alumno recibe un código de NorthFront. Tras validarlo en la misma pantalla, el servidor le da de alta y el aula abre su perfil. Si ya existe una inscripción manual activa debe coincidir el grupo. Un registro nuevo nunca reactiva bajas ni concede permisos de profesor.
3. En los siguientes accesos, elegir **Entrar con mi correo** en la portada. El grupo se determina desde el servidor. Para recuperar la contraseña del alumno se usa un código nuevo. Para la cuenta del profesor se conserva el flujo independiente de recuperación del piloto.
4. Los perfiles locales no se leen de forma remota. Para incorporar avance anterior, abrir **Mi perfil → Abrir mi perfil local** en el navegador de origen, verificar el correo y elegir **Usar mi avance en otros equipos**. Una vez en la cuenta en línea del mismo correo y grupo, ir a **Mi cuenta y dispositivos → Copiar desde mi perfil local**. La vista previa permite confirmar la copia. El original queda en su navegador.

La contraseña compartida y el identificador de versión proceden de una página estática. Sirven para seleccionar el grupo. El correo verificado acredita la identidad de la cuenta. Este sistema no comprueba pagos ni que el dueño de cada buzón pertenezca a una lista escolar externa. La baja afecta a la cuenta en línea. Quienes conocen la contraseña de grupo conservan la visita como invitados y la vista clásica.

## Administración de alumnos

El titular del proyecto asigna la función de administrador a la inscripción de un profesor desde la base privada. El panel no permite conceder permisos. Se debe verificar el correo inscrito y abrir el aula con ese perfil. El botón **Administrar alumnos** aparece en el inicio. También se puede entrar por `/#alumnos` con sesión iniciada o iniciando sesión por contraseña.

- En **Dar de alta**, indicar nombre, correo y grupo. El alta deja la inscripción pendiente hasta el primer acceso. No crea una contraseña, no envía invitaciones y no cambia la audiencia del sitio. El alta manual es opcional para los grupos compartidos.
- En la ficha se puede cambiar de grupo, suspender con **Dar de baja** y **Reactivar**. La baja y el cambio cierran las sesiones del aula en el servidor. Un dispositivo que ya tiene la página abierta detecta el cambio en la próxima consulta. El contenido que ya había descargado no puede retirarse a distancia.
- El historial conserva el grupo y la fecha de cada operación. Al regresar a un grupo se recuperan su cuaderno, autoevaluaciones, habilidades y viaje pendiente. El saldo y las compras siguen al perfil en los cambios de grupo.
- En **Clases**, el selector permite consultar grupos anteriores. El promedio usa el mejor resultado de cada autoevaluación entregada. Las marcas de estudio las hace el alumno. Los apuntes, el texto de los borradores y las respuestas individuales no se muestran al profesor. **Carrera** presenta los resultados validados por el servidor. Solo se informa de actividad guardada en línea.

## Datos y acceso

- Supabase Auth gestiona el acceso con contraseña. NorthFront comprueba el código del correo en el servidor. El profesor gestiona las inscripciones en **Administrar alumnos**. Una cuenta se asocia a un grupo. Dos cuentas pueden tener el mismo apodo.
- La sesión normal del navegador termina al recargar. El servidor limita la sesión a 12 horas. **Recordarme** amplía el plazo a un máximo de 30 días desde el inicio. Desde **Mi perfil** se puede modificar el nombre y el emblema, consultar el último guardado y cerrar las demás sesiones del aula. La revocación se comprueba en la siguiente operación con el servidor.
- El cuaderno guarda favoritos, marcas, posiciones, apuntes, borradores y autoevaluaciones. Las calificaciones de autoevaluación sirven para estudiar. Los viajes, las piezas, las compras y las recompensas se validan en el servidor por separado. Un cambio simultáneo en otro dispositivo produce un aviso. Copiar los apuntes pendientes antes de volver a entrar.
- El viaje se recupera al iniciar sesión. La práctica de radio, parejas, andén y convoy en línea se limita a la visita. El primer viaje a Dallas tiene cinco paradas. El servidor valida el pago por destino y semana de Nuevo Laredo.
- La utilidad para copiar un perfil anterior requiere el navegador y dominio de origen, la contraseña local y el mismo correo verificado. Solicita confirmación, omite conflictos y conserva los intentos de las autoevaluaciones compatibles. El piloto privado está en otro dominio y no ofrece esa copia. Los datos originales siguen donde estaban. No se importan saldos ni viajes del dispositivo.

## Publicación y mantenimiento

- La exportación de Muse se conserva en `index.html`. Jekyll integra los recursos en `aula.html`. El archivo `_config.yml` excluye pruebas, scripts del correo y componentes de servidor. La vista clásica y las cuentas locales siguen disponibles.
- Las nueve migraciones se aplican por orden únicamente en una instalación nueva. Mantener el esquema privado fuera de la API. Crear el primer profesor con una inscripción activa y `is_admin` en el esquema privado. No incluir el correo ni las claves en el repositorio.
- Cuando cambien las clases, cotejar `node tests/cloud-classroom.mjs index.html list`. Actualizar los catálogos del panel y del piloto con `node tests/cloud-classroom.mjs index.html catalog g3` para cada grupo compartido. Pasar su salida directamente como JSON a `private.nf_classrooms.materials`. Las sesiones de Pages se leen del HTML habitual. No importar sesiones individuales.
- Si cambia la contraseña compartida, recalcular las marcas de curso con `node tests/live-groups.mjs index.html` y actualizar de forma privada las filas de `private.nf_signup_groups` por `group_code`. Las marcas no son credenciales personales ni autorizan lecturas del padrón.
- La función `nf-classroom-access` usa su propia verificación antes de crear una cuenta o cambiar su contraseña. Se despliega con los dos archivos de `supabase/functions/nf-classroom-access/` y el control JWT de entrada desactivado para usuarios sin cuenta. Las variables privilegiadas solo provienen del entorno de ejecución. Las operaciones de registro de la base solo admiten el rol del servicio. La clave del navegador es pública. El identificador interno de verificación se comparte únicamente entre servidores. La acción `status` comprueba los cuatro grupos y el rechazo de un mensaje vacío por Apps Script sin enviar correos.
- El servicio de correo existente limita los envíos a 90 mensajes en 24 horas en total y 6 por buzón, con al menos un minuto de espera y sujeto a la cuota de Google. Los códigos caducan a los 10 minutos y aceptan hasta 5 intentos. No se utilizan datos de alumnos para las pruebas.
- Para volver a la interfaz anterior, revertir el cambio en Pages conservando cualquier clase nueva de Muse. Mantener los perfiles, la base y el historial. No restablecer ni borrar tablas. La copia privada de pruebas se construye por separado con `tests/build-private-pilot.mjs`.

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
