# Voxxel.ai

Sitio estático en inglés y español sobre visión artificial para analizar flujos, trayectorias, accesos y tiempos en minas, plantas y depósitos.

En una visita nueva se muestra en inglés. El selector ES/EN guarda la elección explícita en `voxxel-lang` en este dominio. El HTML de la portada y el de error están en inglés y conservan la traducción al español en atributos de datos. Probar ambos idiomas, también con almacenamiento bloqueado.

## Publicación

- Repositorio: https://github.com/blusa/blog
- Sitio: https://voxxel.ai/
- Rama de GitHub Pages: `voxxel-landing`
- Carpeta publicada: `/docs`
- `docs/CNAME` conserva el dominio; `docs/.nojekyll` publica los archivos sin Jekyll.
- No requiere compilación ni dependencias de ejecución. HTML, CSS, JavaScript, imágenes, videos y fuentes se sirven desde `docs/`.
- `docs/404.html` ofrece una página de error con acceso al inicio. Los cambios de estilo y JavaScript usan un identificador de versión en sus URLs para evitar mezclar archivos en caché durante una publicación.

GitHub Pages publica los cambios que llegan a `voxxel-landing`. Mantener `/docs` como origen. La raíz contiene el blog anterior.

Los workflows tutoriales de GitHub Skills (Step 0 a Step 4) estaban deshabilitados al preparar esta publicación y deben permanecer así. Pueden recrear archivos del blog y publicar comentarios de ejercicios.

## Recuperar el blog

El blog anterior permanece intacto en `main`, commit `d991bf50648f09684aef88356a268a1ba534795e`. También se conserva en la etiqueta `archive/blog-before-voxxel-2026-10-31`.

Para volver a publicarlo, cambiar la fuente de GitHub Pages a la rama `main`, carpeta `/`. El CNAME original sigue presente allí. No es necesario borrar archivos ni reescribir el historial.

## Contenido y alcance

La portada convierte una ilustración de la cantera en una nube de puntos verde y conserva el último cuadro. Nueve maquetas animadas en Blender muestran el cambio de turno y ocho ejemplos de uso. Publicar juntos el MP4 y el WebP de cada maqueta y comprobar que el sitio acepte solicitudes parciales de video (HTTP 206). La página de presentación no se conecta a cámaras ni ejecuta detección en producción.

El enlace de contacto lleva al correo público del laboratorio en la misma página. La dirección se puede seleccionar y copiar. El sitio no pide datos del visitante.

La portada y la página de error usan los SVG de NVIDIA Inception y Google for Startups en blanco sobre transparente. Al actualizarlos, mantener los dos archivos de `docs/assets/` sincronizados con `site/lab/` del [sitio de Datarock](https://github.com/datarockai/website). Comprobar también el acceso desde una ruta inexistente con varias carpetas.

La ilustración de la cantera se creó con AI. Los créditos explican el origen de las imágenes y las licencias SIL de las tipografías se incluyen en `docs/assets/`. El diseño y las pruebas de «Así se mueve tu operación» están en `VOXXEL_DESIGN.md`. La versión anterior, «Cada minuto pesa», corresponde al commit `f12f304`.

La landing anterior al refinamiento se conserva en la etiqueta `archive/voxxel-before-refinement-2026-11-03`, commit `37ee5452fafb899a4ba0948571fbbeb7c45d8ba2`. Para volver a esa versión se puede revertir el commit del refinamiento y publicar el revert en `voxxel-landing`, sin cambiar el dominio ni reescribir el historial.
