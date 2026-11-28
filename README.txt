# ÉLIXIR — sitio web

## Archivos
- `index.html`: estructura y contenido.
- `styles.css`: identidad visual, diseño responsive y animaciones.
- `script.js`: filtros, carrito, modal de producto, menú, formulario, apariciones progresivas al hacer scroll y carrusel 3D de fragancias con flechas, puntos y gestos táctiles.

Las secciones, imágenes y tarjetas aparecen gradualmente al entrar en pantalla. Se respeta la preferencia del sistema para reducir movimiento.

## Cómo abrir
Abrí `index.html` en un navegador. Para publicar, subí los tres archivos a la raíz de un repositorio de GitHub y activá GitHub Pages.

## Personalización
Los productos, precios, imágenes y descripciones se editan en `index.html` y `script.js`.
Las imágenes y las fuentes se cargan desde servicios externos, por lo que se necesita conexión a internet.

## Importante
Es una tienda conceptual de demostración: el carrito funciona en el navegador, pero no hay inventario real, checkout ni procesamiento de pagos. El formulario de novedades muestra una confirmación local y no guarda direcciones.

Pantalla de inicio: al cargar, el logo ÉLIXIR aparece centrado sobre fondo oscuro y viaja hasta su posición en el encabezado antes de habilitar la página.
\nLa colección ahora se presenta en un carrusel 3D: el perfume activo queda al centro y los laterales se ven en perspectiva. Se puede cambiar con flechas, puntos, clic o deslizando en móvil.\n
La portada incluye un video MP4 de perfume alojado en Pexels (reproducción automática, sin sonido y en bucle). Las secciones informativas incorporan dos bloques editoriales con fotografías laterales y animación de entrada al desplazarse. Se requiere conexión a internet para cargar videos, fotos y tipografías externas.

La colección utiliza frascos 3D construidos con CSS (capas de vidrio, reflejos, líquido, etiqueta y tapa), no fotos planas. Al tocar cualquier perfume se abre una ficha individual con visual 3D, perfil olfativo, notas, descripción, precio y botón para agregar al carrito. Las imágenes editoriales informativas se redujeron para acompañar el texto en lugar de dominar la pantalla.

Diseño responsive revisado para escritorio, tablets y móviles: navegación móvil, tamaños fluidos, carrusel ajustado a pantallas pequeñas, modal de producto adaptable y ajustes para móviles en horizontal.
