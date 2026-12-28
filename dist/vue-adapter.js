import {h,defineComponent,ref,onMounted,onBeforeUnmount,watch} from 'vue'
const keys=["size","speed","trigger","color","endColor","partColors","cutout","sound"];const options=p=>Object.fromEntries(keys.map(k=>[k,p[k]]));
export const wrap=(name,create)=>defineComponent({
 name,props:Object.fromEntries(keys.map(k=>[k,k==='cutout'?Boolean:null])),
 setup(props,{expose}){
  const slot=ref(null)
  let api
  onMounted(()=>{api=create(slot.value,options(props))})
  watch(()=>options(props),v=>api?.update(v),{deep:true})
  onBeforeUnmount(()=>api?.destroy())
  expose({play:()=>api?.play(),reset:()=>api?.reset()})
  return ()=>h('span',{ref:slot,'aria-hidden':'true',style:{display:'inline-flex',flex:'none'}})
 }
})