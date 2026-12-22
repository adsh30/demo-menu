import test from 'node:test'
import assert from 'node:assert/strict'
import {summary,priceFormatter,cartKey,readCart} from './docs/shared/1.2.0/core.js'
import {slides,menu} from './docs/products/mas-vida/menu.js'
import config from './docs/products/mas-vida/config.js'
import {validate,pages} from './scripts/build.js'
import products from './scripts/products.js'

test('Más Vida conserva los precios y la selección de la versión anterior',()=>{
 const cart=readCart(menu,'{"3-3":2,"1-1":1,"5-3":1,"0-0":-1,"99-1":1}')
 assert.equal(cartKey(config),'masvida:1')
 assert.deepEqual(cart,{'3-3':2,'1-1':1})
 assert.deepEqual(summary(menu,cart),{count:3,total:25.5})
 assert.deepEqual(readCart(menu,'inválido'),{})
 const money=priceFormatter(config)
 assert.equal(money(null),'Consultar')
 assert.equal(money(2.5),'$2,50')
})

test('Más Vida conserva su ruta, catálogo, diez fotos y notas de café',async()=>{
 const [root]=await pages(products.filter(p=>p.route===''))
 assert.equal(root.path,'docs/index.html')
 assert.match(root.html,/\.\/products\/mas-vida\/menu.js/)
 assert.equal(menu.length,9)
 assert.equal(menu.flatMap(g=>g[1]).length,62)
 assert.equal(slides.length,10)
 assert.equal(new Set(slides.map(s=>s[0])).size,9)
 assert.equal(config.intervalMs,10000)
 assert.deepEqual(Object.keys(config.notes),['Café caliente','Café frío'])
 for(const [,items] of menu)for(const [name,price] of items){
  assert.ok(name==='Soda'?price===null:price>0)
 }
})

test('El contrato admite otras monedas, carritos y categorías sin notas',()=>{
 const other={...config,id:'test',symbol:'€',locale:'en-US',notes:{}}
 const sample=[['Platos',[['A',1.25]]]]
 validate(other,sample,[[0,0,'0','Prueba','A']])
 assert.notEqual(cartKey(config),cartKey(other))
 assert.equal(priceFormatter(other)(1.25),'€1.25')
 assert.equal(summary(sample,{'0-0':3}).total,3.75)
})

test('Una ruta anidada resuelve el motor y la carta desde la raíz de Pages',async()=>{
 const [nested]=await pages([{folder:'mas-vida',route:'prueba'}])
 assert.equal(nested.path,'docs/prueba/index.html')
 assert.ok(nested.html.includes('../shared/'+config.engine+'/app.js'))
 assert.ok(nested.html.includes('../products/mas-vida/theme.css'))
 await assert.rejects(pages([...products,products[0]]),/Ruta/)
 await assert.rejects(pages([...products,{folder:'mas-vida',route:'prueba'}]),/carrito/)
})

test('Rechaza fotos ausentes, precios inválidos o destacados inexistentes',()=>{
 assert.throws(()=>validate(config,menu,[[0,0,'ausente','A','B']]),/foto/)
 assert.throws(()=>validate(config,menu,[[0,100,'0','A','B']]),/Destacado/)
 assert.throws(()=>validate(config,[['A',[['B',-1]]]],slides),/Precio/)
})

import panas from './docs/products/panas-pizza/config.js'
import {menu as carta,slides as destacados} from './docs/products/panas-pizza/menu.js'

test('Panas mantiene su portada, su enlace y su carrito independientes',async()=>{
 const [root,second,legacy]=await pages(products)
 assert.doesNotMatch(root.html,/id="cover"/)
 const [standalone]=await pages([{folder:panas.id,route:''}])
 assert.match(standalone.html,/panas-pizza\/assets\/portada.jpg/)
 assert.equal(second.path,'docs/demo-panaspizza/index.html')
 assert.equal(legacy.path,'docs/panas-pizza/index.html')
 assert.equal(second.html,legacy.html)
 assert.ok(legacy.html.includes("location.replace('https://adsh30.github.io/demo-panaspizza/'+location.search+location.hash)"))
 assert.notEqual(cartKey(config),cartKey(panas))
 assert.equal(destacados.length,8)
 assert.equal(panas.intervalMs,10000)
})

test('Panas calcula por presentación y excluye los bordes sin tarifa confirmada',()=>{
 const [pizza,pasta,pasticho]=carta.map(c=>c[1])
 assert.equal(new Set(pizza.map(r=>r[3].name)).size,19)
 assert.equal(pizza.length,72)
 assert.equal(new Set(pasta.map(r=>r[3].name)).size,10)
 assert.equal(pasta.length,30)
 assert.deepEqual(pasticho.map(r=>r[3].label),['300 g','500 g','800 g'])
 assert.deepEqual(summary(carta,{'0-12':1,'1-2':1,'2-1':2,'7-1':1}),{count:4,total:42.5})
})

test('Los dos menús activan el giro y avanzan cada diez segundos',()=>{
 assert.equal(panas.transition,'orbit')
 assert.equal(config.transition,'orbit')
 assert.ok(config.autoplay && panas.autoplay)
 assert.equal(panas.intervalMs,config.intervalMs)
 assert.equal(panas.engine,config.engine)
})

test('La distribución de Panas incluye el módulo de pasos versionado y su firma de integridad',async()=>{
 const {mkdtempSync,readFileSync,rmSync}=await import('node:fs')
 const {tmpdir}=await import('node:os')
 const {join}=await import('node:path')
 const {execFileSync}=await import('node:child_process')
 const {createHash}=await import('node:crypto')
 const dir=mkdtempSync(join(tmpdir(),'test-panas-'))
 const output=join(dir,'site')
 try{
  execFileSync(process.execPath,['scripts/export-panas.js',output])
  const html=readFileSync(join(output,'index.html'),'utf8')
  assert.ok(html.includes('./mascota.js?v='+panas.version))
  assert.ok(html.includes('mountMascot(config.intervalMs)'))
  const hash=createHash('sha256').update(readFileSync(join(output,'mascota.js'))).digest('hex')
  assert.ok(readFileSync(join(output,'SHA256SUMS.txt'),'utf8').includes(hash+'  mascota.js'))
 }finally{rmSync(dir,{recursive:true,force:true})}
})
