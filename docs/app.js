import {menu,slides,brand} from './masvida.js'
import {money,summary} from './core.js'
const $=s=>document.querySelector(s)
const modal=$('dialog'), section=$('section'), nav=$('nav')
const storage='masvida:1'
let cart={}, index=0, start, lastScroll=0
try {cart=JSON.parse(localStorage.getItem(storage))||{}} catch {}
$('#logo').href=brand.instagram
const pad=n=>String(n).padStart(2,'0')
function button(text,fn,label=text){
 const b=document.createElement('button')
 b.textContent=text
 b.onclick=fn
 b.setAttribute('aria-label',label)
 return b
}
function refresh(){
 $('#order b').textContent=summary(menu,cart).count
 try{localStorage.setItem(storage,JSON.stringify(cart))}catch{}
}
function change(key,n){
 cart[key]=(cart[key]||0)+n
 if(cart[key]<=0)delete cart[key]
 refresh()
}
function show(i){
 index=(i+slides.length)%slides.length
 const [g,id,photo,a,b]=slides[index]
 const [title,items]=menu[g], [name,price,detail]=items[id]
 $('#type').textContent=title
 $('h1').innerHTML=a+'<br>'+b
 $('main p').textContent=detail||name
 $('strong').textContent=money(price)
 $('main img').src='./assets/'+photo+'.webp'
 $('main img').alt=name+' · Imagen ilustrativa'
 $('#controls small').textContent=pad(index+1)+' / '+pad(slides.length)
 for(const [j,el] of [...nav.children].entries())el.setAttribute('aria-current',j===g)
 // Desplazar solo las categorías, sin mover la página al cambiar de plato.
 const active=nav.children[g].getBoundingClientRect()
 const strip=nav.getBoundingClientRect()
 if(active.left<strip.left)nav.scrollLeft+=active.left-strip.left
 else if(active.right>strip.right)nav.scrollLeft+=active.right-strip.right
 $('#add').onclick=()=>{change(g+'-'+id,1); openCart()}
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  $('#copy').animate([{opacity:0,transform:'translateY(18px)'},{}],350)
  $('main img').animate([{opacity:0,transform:'scale(.92) rotate(-4deg)'},{}],500)
 }
}
function panel(title){
 $('h2').textContent=title
 section.replaceChildren()
 if(!modal.open) modal.showModal()
 section.scrollTop=0
}
function row(g,id,inCart=false){
 const [name,price,detail]=menu[g][1][id], key=g+'-'+id
 const el=document.createElement('article')
 el.innerHTML='<div>'+name+'<p>'+(detail||'')+'</p></div><b>'+money(price)+'</b>'
 function update(n){
  change(key,n)
  if(inCart)openCart()
  else {
   el.replaceWith(row(g,id))
   section.lastElementChild.textContent='Mi pedido · '+money(summary(menu,cart).total)
  }
 }
 if(price!=null){
  if(cart[key])el.append(button('−',()=>update(-1),'Quitar '+name),String(cart[key]))
  el.append(button('+',()=>update(1),'Agregar '+name))
 }
 return el
}
function list(group){
 panel(menu[group][0])
 const tabs=document.createElement('nav')
 menu.forEach(([title],i)=>{
  const tab=button(title,()=>list(i))
  tab.setAttribute('aria-current',group===i)
  tabs.append(tab)
 })
 section.append(tabs)
 tabs.children[group].scrollIntoView({inline:'nearest',block:'nearest'})
 if(group>=7)section.append(brand.milk)
 menu[group][1].forEach((_,id)=>section.append(row(group,id)))
 section.append(button('Mi pedido · '+money(summary(menu,cart).total),openCart))
}
function openCart(){
 panel('Mi pedido')
 for(const key of Object.keys(cart)){
  const [g,id]=key.split('-')
  if(menu[g]?.[1][id])section.append(row(g,id,true))
 }
 const {count,total}=summary(menu,cart)
 section.insertAdjacentHTML('beforeend',count?'<h3>Total · '+money(total)+'</h3><p>Muestra tu selección al personal para pedir.</p>':'<p>Tu pedido está vacío.</p>')
 section.append(button('Ver menú',()=>list(slides[index][0])))
}
menu.forEach(([name],i)=>nav.append(button(name,()=>list(i))))
$('#open').onclick=()=>list(slides[index][0])
$('#order').onclick=openCart
$('#zoom').onclick=()=>{
 panel($('main img').alt)
 section.append($('main img').cloneNode())
}
$('dialog header button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#prev').onclick=()=>show(index-1)
$('#next').onclick=()=>show(index+1)
const stage=$('main')
stage.onclick=e=>{
 if(e.target.closest('.arrow,.actions') || modal.open) return
 show(index+1)
}
document.onkeydown=e=>{
 if(!modal.open&&['ArrowRight','ArrowLeft'].includes(e.key))show(index+(e.key==='ArrowRight'?1:-1))
}
$('main').onwheel=e=>{
 if(!modal.open&&!e.ctrlKey&&Math.abs(e.deltaY)>16&&Date.now()-lastScroll>650){
  lastScroll=Date.now()
  show(index+Math.sign(e.deltaY))
 }
}
// Un gesto horizontal cambia de plato una sola vez. El desplazamiento vertical es nativo.
stage.ontouchstart=e=>{
 start=e.touches.length===1 && !e.target.closest('.arrow,.actions') ? e.touches[0] : null
}
stage.ontouchcancel=()=>{start=null}
stage.addEventListener('touchend',e=>{
 if(!start)return
 const end=e.changedTouches[0],dx=start.clientX-end.clientX,dy=start.clientY-end.clientY
 start=null
 if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)){
  e.preventDefault()
  show(index+Math.sign(dx))
 }
},{passive:false})
refresh()
show(0)
