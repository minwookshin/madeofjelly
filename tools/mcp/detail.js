// Mirror paint order into a luminance mask. Keep original path indices for pose code.
export function punch(svg,id){
 const ns=svg.namespaceURI
 const create=tag=>svg.ownerDocument.createElementNS(ns,tag)
 const sync=[],mask=create('mask'),base=create('rect'),outer=create('g')
 mask.id=id||'jelly'+Math.random().toString(36).slice(2)
 mask.setAttribute('maskUnits','userSpaceOnUse')
 for(const el of [base,mask])for(const [k,v] of Object.entries({x:-60,y:-60,width:120,height:120}))el.setAttribute(k,v)
 base.setAttribute('fill','white')
 mask.append(base)
 let cutting=false
 function mirror(el){
  if(['defs','clipPath','mask'].includes(el.localName))return
  const keys=['fill','stroke'].filter(k=>el.getAttribute(k)==='white')
  if(!cutting&&!keys.length&&!el.querySelector('[fill="white"],[stroke="white"]'))return
  if(keys.length)cutting=true
  const copy=el.cloneNode(false)
  for(const k of ['fill','stroke'])if(el.hasAttribute(k)&&el.getAttribute(k)!=='none')copy.setAttribute(k,'white')
  copy.removeAttribute('id')
  for(const child of el.children){const node=mirror(child);if(node)copy.append(node)}
  for(const k of keys){copy.setAttribute(k,'black');el.setAttribute(k,'none')}
  if(keys.length&&!keys.includes('fill'))copy.setAttribute('fill','none')
  sync.push(()=>{for(const k of ['transform','opacity','d','x','y','cx','cy','r','rx','ry','width','height','stroke-dashoffset','stroke-width','fill-opacity','stroke-opacity']){
   const v=el.getAttribute(k)
   if(copy.getAttribute(k)!==v)v==null?copy.removeAttribute(k):copy.setAttribute(k,v)
  }})
  return copy
 }
 const root=svg.firstElementChild,cut=mirror(root)
 if(!cut)return ()=>{}
 mask.append(cut)
 outer.setAttribute('mask','url(#'+mask.id+')')
 outer.append(root)
 svg.append(outer,mask)
 return ()=>{for(const update of sync)update()}
}
