import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {pages} from './build.js'
import config from '../docs/products/panas-pizza/config.js'

// El formulario de GitHub recibe archivos individuales en la raíz de Pages.
const output=process.argv[2]
assert.ok(output,'Indica un directorio nuevo para la publicación')
mkdirSync(output)
const files=new Map()
function add(name,data){
  assert.ok(!files.has(name),name)
  files.set(name,data)
}
const [{html}]=await pages([{folder:config.id,route:''}])
const entry=html.replace('</script>',` import {mountMascot} from './mascota.js?v=${config.version}'
 mountMascot(config.intervalMs)
</script>`)
assert.ok(entry.includes('mountMascot(config.intervalMs)'))
add('index.html',entry.replaceAll('./shared/'+config.engine+'/','./').replaceAll('./products/'+config.id+'/','./').replaceAll('./assets/','./'))
for(const dir of ['docs/shared/'+config.engine,'docs/products/'+config.id]){
  for(const name of readdirSync(dir)){
    if(name==='assets'){
      for(const file of readdirSync(dir+'/assets'))add(file,readFileSync(dir+'/assets/'+file))
    }else{
      const code=readFileSync(dir+'/'+name,'utf8').replace(/@import url\((\.\.\/\.\.\/shared\/orbit-[\d.]+\/effects\.css)\);/,(_,path)=>{
        const sheet=join(dir,path)
        add('pizza.jpg',readFileSync(join(sheet,'../pizza.jpg')))
        return readFileSync(sheet,'utf8')
      })
      add(name,code.replace(/url\(\.\.\/\.\.\/shared\/orbit-[\d.]+\/pizza\.jpg\)/g,'url(pizza.jpg)').replaceAll('./assets/','./').replaceAll('url(assets/','url('))
    }
  }
}
const hash=data=>createHash('sha256').update(data).digest('hex')
for(const [name,data] of files){
  const path=join(output,name)
  writeFileSync(path,data)
  assert.equal(hash(readFileSync(path)),hash(data))
}
writeFileSync(join(output,'SHA256SUMS.txt'),Array.from(files,([name,data])=>hash(data)+'  '+name).join('\n')+'\n')
