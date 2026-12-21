export const money = value => value == null ? 'Consultar' : '$' + value.toLocaleString('es-VE',{minimumFractionDigits:Number.isInteger(value)?0:2})

export function summary(menu,cart){
 let count=0,total=0
 for(const [key,n] of Object.entries(cart)){
  const [group,id]=key.split('-')
  const price=menu[group]?.[1][id]?.[1]
  if(!Number.isInteger(n)||n<1||!Number.isFinite(price)) continue
  count+=n
  total+=Math.round(price*100)*n
 }
 return {count,total:total/100}
}
