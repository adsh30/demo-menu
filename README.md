# Línea de menús digitales

Más Vida conserva [su enlace público](https://adsh30.github.io/demo-menu/). La ruta vacía del registro genera docs/index.html. Panas se publica en un repositorio independiente. Las rutas antiguas conservan parámetros y fragmentos al redirigir.

## Fuentes y versiones

| Activo | Fuente canónica | Consumidor |
| --- | --- | --- |
| Motor 1.2.0 | docs/shared/1.2.0/ y scripts/templates/1.2.0.html | Más Vida y Panas |
| Carta, identidad y recursos | docs/products/mas-vida/ | Entrada raíz |
| Registro de rutas | scripts/products.js | scripts/build.js |

La versión del producto es independiente de la del motor. El motor incluye navegación, carrito, totales, transiciones, tipografías base y vista adaptable. Cada producto fija su versión en config.js. Una modificación compartida requiere una versión nueva y actualizar explícitamente los consumidores elegidos. Conservar las versiones que sigan en uso. Cada HTML se genera desde la plantilla y npm test verifica que coincida con ella. No editar a mano las entradas generadas.

## Incorporar otro restaurante

1. Crear docs/products/<identificador>/ con config.js, menu.js, theme.css y assets/. El logo.svg opcional se inserta junto al nombre. Usar solo SVG revisado. Mantener las fotografías y máscaras dentro del producto.
2. En config.js fijar un id exclusivo y estable, cartVersion, engine, version, name, subtitle, background, locale, symbol, autoplay, intervalMs, assets y orderMessage. Instagram y notes son opcionales. La base de fotos se define con new URL('./assets/', import.meta.url). La nota de cada categoría se asocia por nombre. Definir los colores y fuentes en theme.css siguiendo las variables de Más Vida, sin copiar sus recortes.
3. En menu.js exportar menu y slides. Los índices comienzan en cero. Cada categoría se expresa como [nombre, filas]. Cada fila contiene [nombre, precio, detalle opcional]. El precio admite dos decimales o null para consultar. Un destacado contiene [índice de categoría, índice de fila, nombre de foto WebP sin extensión, primera línea, segunda línea].
4. Añadir una entrada al registro de scripts/products.js con folder y route. Usar minúsculas, números y guiones. La ruta debe ser única. No cambiar la ruta vacía de Más Vida.
5. Con Node 22.12 o superior ejecutar npm run build y npm test desde la raíz. No hay dependencias de producción. Servir docs por HTTP y probar cada enlace en móvil y escritorio. Comprobar las fotos, los precios, el avance automático, la pausa, las categorías y la recuperación de cada carrito al recargar.
6. Incrementar version al cambiar datos o estilos. Las claves de las partidas dependen del orden de categorías y filas. Si se reordenan, migrar la selección o cambiar cartVersion para evitar reasignar productos. Más Vida mantiene masvida:1. Usar nombres nuevos al sustituir imágenes cacheadas.

## Límites y publicación

La carta es pública y la selección se conserva en localStorage. Cada id separa los carritos en el mismo origen, sin aislamiento de seguridad entre páginas. No almacenar información sensible. No hay usuarios, cobros, envío a cocina ni Supabase. En Más Vida, el precio de la soda sigue pendiente. Las fotografías son ilustrativas y el símbolo vegetal es provisional.

Git Flow utiliza feature/* desde develop, integración y pruebas en develop y release/* hacia main con etiqueta y reintegración. Los hotfix/* nacen de main. GitHub Pages sirve main desde /docs. Verificar las rutas después de cada publicación. El plan local por fases se mantiene fuera de Git.

## Panas Delivery Pizza

[Menú de Panas](https://adsh30.github.io/demo-panaspizza/) · [Carta de referencia](https://drive.google.com/file/d/1A3MtfZWEtCgyFJwOiCNGJvl5O1FM7OGx/view)

La configuración, carta y tema están en docs/products/panas-pizza/. La portada opcional (cover), los encabezados (banners), el logo y los personajes proceden del PDF. Los ocho platos del carrusel son imágenes generadas e ilustrativas. El temporizador comienza al entrar. Las mascotas son decorativas y respetan la preferencia de movimiento reducido.

El cuarto campo opcional de cada fila, {name,label}, agrupa presentaciones por nombre dentro de la categoría. Cada presentación conserva un precio y una posición propios. La carta muestra dos importes por borde sin asignación a tamaños. Se muestran para consulta y quedan fuera del pedido.

Para publicar Panas, ejecutar npm test y node scripts/export-panas.js <directorio-nuevo>. Publicar el contenido generado en la raíz de main de adsh30/demo-panaspizza, con Pages desde esa raíz. Comparar los archivos desplegados con SHA256SUMS.txt. El repositorio de destino contiene solo la distribución. El motor y los datos se mantienen aquí. Actualizar la distribución al cambiar la versión de Panas.

El motor 1.2.0 activa el giro con transition='orbit' en ambos productos. Los estilos y la mascota compartidos están en docs/shared/orbit-1.0.0/. En teléfono vertical admite gestos en ambos ejes. En Más Vida la mascota entra y sale en ciclos de diez segundos. Al verificar la versión, probar la inversión del gesto durante el giro, la selección de tamaño, el panel inferior y la preferencia de movimiento reducido.
