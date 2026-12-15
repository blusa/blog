# Voxxel.ai · Así se mueve tu operación

El sitio recorre una jornada en minas, plantas y depósitos. La maqueta del cambio de turno abre el relato. Ocho escenas acompañan preguntas concretas. El contacto visible es `hello@datarock.ai`.

## La portada

La ilustración en color de la cantera vira al verde y se convierte en una nube de puntos. El efecto nace alrededor del camión y deja fija la última imagen. Dura 4,2 segundos y se puede pausar, continuar o repetir. Con movimiento reducido, ahorro de datos o un enlace a una sección se muestra directamente el estado final. Si falta la imagen de puntos, queda visible la cantera original.

Las dos parejas de archivos de `docs/assets/` son `quarry.webp` y `points.webp` en horizontal, y `quarry-tall.webp` y `points-tall.webp` en vertical. Conservar el encuadre compartido en cada par y las condiciones de los dos elementos `picture`. El campo de puntos se calculó a partir de la ilustración.

## Maquetas

Las nueve maquetas están animadas en Blender con cámara ortográfica fija y la paleta del patio original. En el cambio de turno, los peatones terminan de cruzar antes de que avancen los camiones. En el vestuario, un operario se coloca el casco. En el depósito al cierre, los faros de la camioneta iluminan el camino.

Cada imagen WebP tiene un MP4 del mismo nombre y dimensiones en `docs/assets/`. El WebP conserva la descripción accesible y coincide con el primer cuadro del video. Los dos llevan la sombra de la maqueta sobre blanco para integrarse al fondo de la página mediante `mix-blend-mode: multiply`. Los MP4 usan H.264 a 24 cuadros por segundo, sin pista de audio.

El navegador pide cada video cuando al menos el 42 % de la figura está a la vista. La reproducción se pausa al salir de pantalla o cambiar de pestaña y conserva el último cuadro al terminar. Se puede tocar la maqueta para pausar, seguir o repetir. Con movimiento reducido o ahorro de datos, el video solo se carga a pedido. Si falla la descarga o falta JavaScript, queda visible el WebP.

| Enlace | Archivo | Qué muestra |
| --- | --- | --- |
| [Cambio de turno](https://voxxel.ai/#solucion) | `turno.webp` | La salida del personal y la fila de camiones |
| [Flujos](https://voxxel.ai/#flujos) | `flujos.webp` | Dos sentidos de circulación en los molinetes |
| [Accesos](https://voxxel.ai/#accesos) | `accesos.webp` | Un cruce al área de mantenimiento |
| [Protección](https://voxxel.ai/#seguridad) | `proteccion.webp` | El paso del vestuario a la planta |
| [Trayectorias](https://voxxel.ai/#trayectorias) | `cruces.webp` | El cruce de un autoelevador y una senda peatonal |
| [Espera](https://voxxel.ai/#espera) | `espera.webp` | La fila frente a los muelles |
| [Ciclos](https://voxxel.ai/#ciclos) | `ciclos.webp` | El recorrido entre la excavadora y la tolva |
| [Pesajes](https://voxxel.ai/#pesajes) | `balanza.webp` | El paso de un camión por la balanza |
| [Fuera de horario](https://voxxel.ai/#fuera-de-horario) | `noche.webp` | Una camioneta circulando de noche |

Las imágenes son ilustrativas. El peso proviene de la balanza y las autorizaciones del registro de accesos. Una persona puede revisar los casos en los que la cámara no muestra algún elemento de protección.

## Comprobación

Desde la raíz, ejecutar `python3 -m http.server 8080 --bind 127.0.0.1 --directory docs` y abrir [la vista local](http://127.0.0.1:8080/). Comprobar el encuadre y la pausa de la portada, los ocho ejemplos en una y dos columnas y el pie en móvil. Probar los enlaces de la tabla. Las anclas anteriores `#operacion` y `#ahorro` llevan al cambio de turno y a la espera en el muelle.

Verificar que al cargar la portada no se descarguen videos. Desplazarse a una escena, salir y volver a entrar durante la reproducción. Repetir con una pausa manual y confirmar que se respeta. Probar el botón con el teclado al terminar el video y activar la reducción de movimiento para comprobar la reproducción manual.

En `#contacto`, comprobar que el correo se puede seleccionar. Si el navegador admite el portapapeles, el botón lo copia. Si deniega el permiso, se selecciona el texto para copiarlo manualmente. Probar navegación con teclado, la vuelta al inicio, los diálogos y la página 404.
