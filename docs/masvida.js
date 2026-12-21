export const brand = {
  name: 'Más Vida',
  instagram: 'https://www.instagram.com/masvidarestaurante/',
  milk: 'Leche completa, de almendras o deslactosada.'
}

// [nombre, precio en $, detalle]. null indica que el precio no se ve en la carta.
export const menu = [
 ['Entradas', [
  ['Tequeños de la casa',8,'6 unidades con salsa tártara de la casa.'],
  ['Carpaccio de lomito',15,'Finas láminas de lomito, rúgula, confit de tomate, alioli de albahaca, queso parmesano y champiñones.'],
  ['Tenders de pollo',9,'Tiras de pollo crispy con papas fritas y aderezo ranch o tártara.']]],
 ['Desayunos', [
  ['Sándwich Deli',6,'Pan blanco, lechuga, tomate, jamón, queso, huevo, tocineta y salsas.'],
  ['Sándwich Más Vida',5.5,'Pan integral, queso, jamón, tomate y rúgula.'],
  ['Dúo de empanadas + vaso de refresco',5,'Carne mechada, pollo o queso.'],
  ['Dúo de arepas de maíz + malta',6,'Carne mechada, pollo o queso.'],
  ['Omelette al gusto',6],
  ['Desayuno americano',9,'Pan o panquecas, tocineta, huevos, jamón, queso y miel.'],
  ['Desayuno criollo',9,'Arepas, carne mechada, pollo o perico, caraotas, aguacate y queso.']]],
 ['Almuerzos', [
  ['Pollo a la plancha',14],['Milanesa de pollo a la parmesana',15],
  ['Medallones de lomito en salsa de champiñones',18],['Pollo en salsa de champiñones',15],
  ['Parrilla mixta',16],['Ensalada César con pollo',12],['Penne a la carbonara',15],['Linguini boloñesa',15]]],
 ['Paninis y hamburguesas', [
  ['Panini granjero',12,'Pollo crispy, lechuga, tomate, pepinillos y tártara.'],
  ['Panini Philadelphia',12,'Tiras de lomito, cebolla caramelizada, pepinillos y MV Sauce.'],
  ['Panini de atún',12],
  ['Smash Vida Burger',10,'Pan brioche, 130 g de res, queso Kraft, cebolla caramelizada y MV Sauce.'],
  ['Dorada de pollo',10,'Pan brioche, 130 g de pollo crispy, lechuga, queso Kraft y aderezo ranch.'],
  ['Club House',12,'Sándwich de tres pisos en pan tostado con pollo crispy, huevo, jamón, queso, lechuga, tomate, salsas y papas fritas.']]],
 ['Postres', [
  ['Torta de zanahoria',7],['Torta de chocolate',7],['Torta de vainilla',7],
  ['Galletón con chispas de chocolate',3],['Brownie',7],['Brownie con helado',8]]],
 ['Bebidas', [
  ['Agua 600 ml',2],['Agua gasificada',2.5],['Refresco de lata',2.5],['Soda',null],
  ['Refresco 1 litro',2.5],['Malta 355 ml',2.5],['Té frío',4.5],['Té caliente',3.5]]],
 ['Jugos naturales', ['Fresa','Melón','Lechosa','Limonada','Limón con hierbabuena','Parchita','Parchita con hierbabuena','Piña'].map(name=>[name,5])],
 ['Café caliente', [
  ['Espresso',2],['Macchiato',2],['Americano P',2],['Americano G',2.5],['Guayoyo P',1.5],
  ['Capuccino P',2.5],['Capuccino G',3],['Latte caramelo G',3.5],['Latte vainilla G',3.5],
  ['Latte P',2.5],['Latte G',3],['Mokaccino G',3.5],['Chocolate caliente G',3.5]]],
 ['Café frío', [
  ['Frapuccinos',6,'Tradicional, chocolate, caramelo u Oreo.'],
  ['Iced coffee',6,'Americano, latte, caramelo, vainilla o moka.'],['Affogato',6]]]
]

export const slides = [
 [3,3,'burger','Smash Vida','Burger'],
 [0,0,'0','Tequeños','de la casa'],
 [1,5,'1','Desayuno','americano'],
 [2,6,'2','Penne a la','carbonara'],
 [3,0,'3','Panini','granjero'],
 [4,5,'4','Brownie','con helado'],
 [5,6,'5','Té','frío'],
 [6,0,'6','Jugo de','fresa'],
 [7,5,'7','Capuccino','pequeño'],
 [8,1,'8','Iced','coffee']
]

