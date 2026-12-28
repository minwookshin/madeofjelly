import {createComponent,createEffect,onCleanup} from 'solid-js'
import {Dynamic} from 'solid-js/web'
const keys=["size","speed","trigger","color","endColor","partColors","cutout","sound"];const options=p=>Object.fromEntries(keys.map(k=>[k,p[k]]));
export const wrap=(name,create)=>props=>{
 let slot,api
 createEffect(()=>{
  const opts=options(props)
  if(api)api.update(opts)
  else {api=create(slot,opts);props.ref?.(api)}
 })
 onCleanup(()=>api?.destroy())
 return createComponent(Dynamic,{component:'span',ref:el=>{slot=el},'aria-hidden':'true',style:{display:'inline-flex',flex:'none'}})
}