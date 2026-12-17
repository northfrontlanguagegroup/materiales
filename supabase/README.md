# NorthFront • Cuentas de prueba

Esta rama conserva los perfiles locales y agrega cuentas en línea opcionales. La configuración inicial queda apagada. Los datos de alumnos y las credenciales privadas nunca se incluyen en el repositorio.

## Puesta en marcha en pruebas

1. Usar un proyecto de Supabase separado de producción. Aplicar las tres migraciones SQL por orden numérico en una base nueva. La primera solo cambió de nombre para que cada migración tenga un identificador único.
2. Habilitar contraseña y confirmación de correo. Establecer la dirección HTTPS del aula de pruebas en Auth. Autorizar las dos direcciones exactas de retorno con la ruta de esa aula y los sufijos `?nf_auth=confirm` y `?nf_auth=recovery`. El enlace se abre en el navegador que lo pidió. Para enviar a alumnos externos, configurar SMTP y verificar entrega, cuotas y límites.
3. Registrar únicamente correos de prueba controlados en `private.nf_enrollments`, en minúsculas, con el código del grupo actual. Una inscripción por cuenta. El alta y la baja se hacen desde administración. El correo debe coincidir con el confirmado en Supabase. Ejemplo ficticio para la prueba local:

```sql
insert into private.nf_enrollments(email,group_code)
values ('ruta17@example.com','g3'), ('ruta28@example.com','g3');
```

4. En el entorno de pruebas, definir en `portal/cloud/config.js` la URL del proyecto y su clave pública `sb_publishable_` según el ejemplo del archivo. La clave de servicio, la contraseña de la base y los datos de inscripción se mantienen fuera del sitio. Usar la misma compilación Jekyll del aula. Para desactivar el acceso nuevo, volver a `export const config = null;`.
5. Probar registro, confirmación y recuperación reales. Con dos celulares y una misma cuenta, salir de Dallas después de una parada, retomar en el otro celular y cotejar avance, monedas, XP, taller y apuntes. Volver a la primera cuenta tras comprobar que la segunda no ve sus datos. Probar también cerrar sesión y volver a entrar.

## Alcance

La sesión recordada dura hasta 30 días desde el inicio. Por defecto se mantiene en memoria hasta recargar o salir y el servidor limita ese acceso a 12 horas. Al cambiar de equipo se lee el avance al entrar. Los cambios simultáneos se rechazan si la revisión ya cambió. Conservar los apuntes pendientes antes de salir. En la carrera se puede actualizar el viaje desde el tablero.

El servidor valida las paradas contra su catálogo, acredita una entrega por destino y semana de Nuevo Laredo, valida piezas y descuenta compras. Los ejercicios de radio, parejas, andén y convoy son práctica de la visita en línea. Los apuntes y autoevaluaciones se sincronizan por separado y no acreditan recompensas. La importación de partidas locales preexistentes queda pendiente de validación y consentimiento. No se sobreescribe ni borra el perfil anterior. El acceso clásico al contenido del aula conserva su comportamiento previo.

## Pruebas reproducibles sin red tras instalar dependencias

Con Node 22 o superior, Playwright y Chromium disponibles, desde la raíz del repositorio:

```sh
npm install --prefix /tmp/northfront-tests --ignore-scripts --no-audit --no-fund @electric-sql/pglite@0.6.3 @supabase/supabase-js@2.120.1
export PGLITE_DIR=/tmp/northfront-tests SUPABASE_JS_DIR=/tmp/northfront-tests
node tests/cloud-run.mjs
node tests/cloud-auth.test.mjs
node tests/cloud-game.test.mjs
node tests/cloud-portal.test.mjs
```

Se puede indicar el ejecutable con CHROMIUM_PATH. Los ensayos usan PostgreSQL local con identidades ficticias y respuestas HTTP simuladas. Queda por verificar el servicio alojado, los correos y los equipos físicos antes de abrir el piloto.
