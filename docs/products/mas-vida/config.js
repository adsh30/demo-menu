const milk='Leche completa, de almendras o deslactosada.'

export default {
  id:'masvida',
  cartVersion:1,
  engine:'1.2.0',
  version:'1.3.0',
  transition:'orbit',
  name:'Más Vida',
  subtitle:'Restaurante',
  instagram:'https://www.instagram.com/masvidarestaurante/',
  background:'#d8e8ae',
  locale:'es-VE',
  symbol:'$',
  autoplay:true,
  intervalMs:10_000,
  assets:new URL('./assets/',import.meta.url),
  notes:{'Café caliente':milk,'Café frío':milk},
  orderMessage:'Muestra tu selección al personal para pedir.'
}
