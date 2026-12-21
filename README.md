# Más Vida · Menú digital

Producto independiente de la línea de software. Publicación estática desde main en /docs. Integración en develop. Las ramas feature/* nacen de develop, release/* vuelven a main y develop con etiqueta vX.Y.Z y hotfix/* nacen de main y se reintegran en ambas.

## Activos v1.0.0

- docs/core.js define la suma en centavos y la presentación de precios. Su único consumidor es Más Vida. Sin copias instaladas. Para otro producto, validar el contrato y fijar una versión antes de compartir.
- docs/masvida.js contiene catálogo, marca y destacados. Cada fila tiene nombre, importe en dólares y detalle opcional. Un importe nulo queda fuera del pedido. Las cuatro fotografías impresas son la referencia. Confirmar la soda con el local.
- docs/app.js gestiona la interfaz y la selección local por versión. Lectura pública sin usuarios, backend, Supabase, pagos ni envío de pedidos.
- Fotos ilustrativas generadas. Símbolo vegetal provisional inspirado en la carta impresa. Fuentes Anton y Manrope distribuidas con sus licencias.

## Validación y publicación

Con Node 22.12 o superior, ejecutar npm test y servir docs mediante HTTP. Verificar las categorías, cambios de cantidades y recarga en móvil y escritorio. En Settings → Pages elegir Deploy from a branch, main, /docs. Verificar https://adsh30.github.io/demo-menu/ tras cada publicación.
