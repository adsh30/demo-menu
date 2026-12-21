import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {summary,money} from './docs/core.js'
import {slides,menu} from './docs/masvida.js'

test('Contrato de precios y cantidades',()=>{
 assert.deepEqual(summary(menu,{'3-3':2,'1-1':1,'5-3':1,'0-0':-1}),{count:3,total:25.5})
 assert.equal(money(null),'Consultar')
 assert.equal(money(2.5),'$2,50')
})
test('Carta, imágenes y destacados de Más Vida',()=>{
 assert.equal(menu.length,9)
 assert.equal(new Set(slides.map(s=>s[0])).size,9)
 for(const [g,id,file] of slides){
  assert.ok(menu[g][1][id][1]>0)
  assert.ok(existsSync('docs/assets/'+file+'.webp'))
 }
 for(const [,items] of menu)for(const [name,price] of items){
  assert.ok(name==='Soda'?price===null:price>0)
 }
 console.log(menu.flatMap(g=>g[1]).length,'opciones')
})
