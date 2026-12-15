# Voxxel.ai · Así se mueve tu operación

El sitio recorre una jornada en minas, plantas y depósitos. La maqueta del cambio de turno abre el relato. Ocho escenas acompañan preguntas concretas. El contacto visible es `hello@datarock.ai`.

## La portada

La ilustración en color de la cantera vira al verde y se convierte en una nube de puntos. El efecto nace alrededor del camión y deja fija la última imagen. Dura 4,2 segundos y se puede pausar, continuar o repetir. Con movimiento reducido, ahorro de datos o un enlace a una sección se muestra directamente el estado final. Si falta la imagen de puntos, queda visible la cantera original.

Las dos parejas de archivos de `docs/assets/` son `quarry.webp` y `points.webp` en horizontal, y `quarry-tall.webp` y `points-tall.webp` en vertical. Conservar el encuadre compartido en cada par y las condiciones de los dos elementos `picture`. El campo de puntos se calculó a partir de la ilustración.

## Maquetas

Todas las escenas usan Blender, Cycles, proyección ortográfica, fondo transparente y la paleta del patio original. La escena del depósito al cierre cambia la iluminación. Se publican solo las imágenes comprimidas en WebP, con texto alternativo, dimensiones intrínsecas y carga diferida.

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

En `#contacto`, comprobar que el correo se puede seleccionar. Si el navegador admite el portapapeles, el botón lo copia. Si deniega el permiso, se selecciona el texto para copiarlo manualmente. Probar navegación con teclado, la vuelta al inicio, los diálogos y la página 404.
