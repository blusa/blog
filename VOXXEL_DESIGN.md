# Voxxel.ai · Así se mueve tu operación

La página presenta visión artificial para minas, plantas y depósitos. Parte del flujo de personas y vehículos y termina en una pregunta concreta que el visitante puede llevar a su equipo. El pesaje es una de las opciones del piloto.

## Una transformación en la portada

La ilustración en color de la cantera vira al verde y se convierte en una nube de puntos. El efecto nace alrededor del camión y deja fija la última imagen. Dura 4,2 segundos y se puede pausar, continuar o repetir. Con movimiento reducido, ahorro de datos o un enlace a una sección se muestra directamente el estado final. Si falta la imagen de puntos, queda visible la cantera original.

Las dos parejas de archivos de `docs/assets/` son `quarry.webp` y `points.webp` en horizontal, y `quarry-tall.webp` y `points-tall.webp` en vertical. Conservar el encuadre compartido en cada par y las condiciones de los dos elementos `picture`. El campo de puntos se calculó a partir de la ilustración. No corresponde a un relevamiento.

## Un cambio de turno

La maqueta original `turno.webp`, modelada en Blender, muestra una portería, un cruce peatonal y dos camiones en espera. El texto propone comparar los ingresos a una zona restringida con el registro de accesos, examinar las trayectorias y medir si cambia la espera al espaciar despachos. La cámara por sí sola no establece autorizaciones ni mide el peso.

## Piloto abierto

El formulario comienza sin un objetivo seleccionado. Cada objetivo propone un lugar de ejemplo y una forma de validarlo. El equipo puede escribir otra pregunta, elegir cualquier lugar y omitir el nombre del proyecto. El navegador arma el TXT localmente. El enlace de contacto abre un correo independiente dirigido a `hello@datarock.ai`.

Solo al elegir reducir tiempos de espera aparece la opción de estimar el costo. Incluir la estimación en el plan únicamente si está abierta. Las horas mensuales se calculan multiplicando viajes por día, minutos recuperables por viaje y días al mes, y dividiendo por 60. El ahorro bruto considera solo los costos que dejarían de pagarse.

## Comprobación

Desde la raíz, ejecutar `python3 -m http.server 8080 --bind 127.0.0.1 --directory docs` y abrir [la vista local](http://127.0.0.1:8080/). Comprobar el encuadre y la pausa en teléfono y escritorio, el estado final al volver a la portada y los enlaces `#operacion`, `#seguridad`, `#solucion`, `#piloto` y `#ahorro`. Este último abre la estimación.

Recorrer los objetivos y descargar los planes, incluido el de una pregunta propia. El ejemplo de 60 viajes, 5 minutos, 26 días y USD 50 por hora da 130 horas y USD 6.500. Probar cero, decimales y días fuera del intervalo. Cerrar la estimación o cambiar de objetivo debe excluirla del archivo. Verificar también el teclado, los diálogos, la página 404 y la ausencia de envíos de datos del formulario.
