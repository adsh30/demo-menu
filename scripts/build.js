import {readFileSync,existsSync,mkdirSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import products from './products.js'

const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/
const validSlug=value=>typeof value==='string' && slug.test(value)
const version=/^\d+\.\d+\.\d+$/
const read=path=>readFileSync(path,'utf8').replaceAll('\r\n','\n')
const escapeHTML=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')

export function validate(config,menu,slides){
  assert.ok(validSlug(config.id) && Number.isInteger(config.cartVersion) && config.cartVersion>0,'Carrito inválido')
  assert.ok(version.test(config.engine)&&version.test(config.version),'Versión inválida')
  for(const field of ['name','subtitle','symbol','orderMessage','locale']){
    assert.ok(typeof config[field]==='string' && config[field].trim(),field)
  }
  new Intl.NumberFormat(config.locale)
  assert.match(config.background,/^#[a-f\d]{6}$/i)
  if(config.instagram)assert.equal(new URL(config.instagram).protocol,'https:')
  assert.ok(typeof config.autoplay==='boolean' && Number.isInteger(config.intervalMs) && config.intervalMs>0)
  assert.ok(menu.length && slides.length,'Carta o destacados vacíos')
  const categories=new Set()
  for(const [title,items] of menu){
    assert.ok(title && !categories.has(title) && items.length,'Categoría inválida')
    categories.add(title)
    for(const [name,price] of items){
      assert.ok(name && (price===null || (Number.isFinite(price)&&price>=0&&Number(price.toFixed(2))===price)),'Precio inválido en '+name)
    }
  }
  for(const category of Object.keys(config.notes??{}))assert.ok(categories.has(category),category)
  for(const category of Object.keys(config.banners??{}))assert.ok(categories.has(category),category)
  for(const file of [config.cover,...Object.values(config.banners??{})].filter(Boolean)){
    assert.ok(/^[a-z0-9-]+\.(jpg|webp)$/.test(file)&&existsSync(new URL(file,config.assets)),'Falta ilustración '+file)
  }
  for(const [group,item,file,a,b] of slides){
    assert.ok(Number.isInteger(group)&&Number.isInteger(item)&&Number.isFinite(menu[group]?.[1][item]?.[1])&&a&&b,'Destacado inválido')
    assert.ok(validSlug(file)&&existsSync(new URL(file+'.webp',config.assets)),'Falta foto de '+file)
  }
}

export function render(template,config,logo,{folder,route}){
  const prefix=route?'..':'.'
  const values={
    engine:prefix+'/shared/'+config.engine,
    product:prefix+'/products/'+folder,
    cover:config.cover?`<button id="cover"><img src="${prefix}/products/${folder}/assets/${config.cover}" alt="${escapeHTML(config.name)}"><span>Ver menú →</span></button>`:'',
    name:escapeHTML(config.name),subtitle:escapeHTML(config.subtitle),
    background:config.background,version:config.version,logo,
    link:config.instagram?'href="'+escapeHTML(config.instagram)+'" aria-label="Instagram de '+escapeHTML(config.name)+'"':''
  }
  return template.replace(/{{(\w+)}}/g,(_,key)=>{
    assert.ok(Object.hasOwn(values,key),key)
    return values[key]
  })
}

export async function pages(registry){
  const routes=new Set(['shared','products','assets'])
  const ids=new Set()
  const results=[]
  for(const entry of registry){
    const {folder,route}=entry
    assert.ok(validSlug(folder)&&(route===''||validSlug(route))&&!routes.has(route),'Ruta inválida o repetida')
    routes.add(route)
    const dir='docs/products/'+folder
    const {default:config}=await import(pathToFileURL(resolve(dir,'config.js')))
    const {menu,slides}=await import(pathToFileURL(resolve(dir,'menu.js')))
    validate(config,menu,slides)
    assert.ok(!ids.has(config.id),'Identificador de carrito repetido')
    ids.add(config.id)
    const engine='docs/shared/'+config.engine
    for(const file of [engine+'/app.js',engine+'/core.js',engine+'/menu.css',dir+'/theme.css'])assert.ok(existsSync(file),file)
    const sheets=new Set([engine+'/menu.css',dir+'/theme.css'].map(file=>pathToFileURL(resolve(file)).href))
    for(const sheet of sheets){
      const url=new URL(sheet)
      for(const [,asset] of read(url).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)){
        const resource=new URL(asset,url)
        assert.ok(existsSync(resource),'Falta recurso de '+sheet+' '+asset)
        if(resource.pathname.endsWith('.css'))sheets.add(resource.href)
      }
    }
    const logo=existsSync(dir+'/logo.svg')?read(dir+'/logo.svg').trim():''
    const html=render(read('scripts/templates/'+config.engine+'.html'),config,logo,entry)
    if(entry.site){
      assert.match(entry.site,/^https:\/\/adsh30\.github\.io\/[a-z0-9-]+\/$/)
      results.push({path:'docs/'+route+'/index.html',html:redirect(entry.site,config.name)})
    }else results.push({path:'docs/'+(route?route+'/':'')+'index.html',html})
    for(const alias of entry.aliases??[]){
      assert.ok(validSlug(alias)&&!routes.has(alias),'Ruta anterior inválida o repetida')
      routes.add(alias)
      const target=entry.site??(route?'../'+route+'/':'../')
      results.push({path:'docs/'+alias+'/index.html',html:redirect(target,config.name)})
    }
  }
  return results
}

function redirect(target,name){
  return `<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>${escapeHTML(name)}</title>
<script>location.replace('${target}'+location.search+location.hash)</script>
<a href="${target}">Abrir el menú de ${escapeHTML(name)}</a>
</html>
`
}

if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  for(const {path,html} of await pages(products)){
    if(process.argv.includes('--check'))assert.equal(read(path),html,'Regenerar '+path+' con npm run build')
    else{
      mkdirSync(resolve(path,'..'),{recursive:true})
      writeFileSync(path,html)
    }
    console.log(path)
  }
}
