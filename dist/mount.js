import {punch,playSound,samples} from './effects.js'
const valid=c=>typeof c==='string'&&/^#[a-f0-9]{6}$/i.test(c)
export function mount(host,opts,art,animate,voice,name){
 const el=host.ownerDocument.createElement('span')
 el.setAttribute('aria-hidden','true')
 el.style.cssText='display:inline-flex;flex:none'
 host.append(el)
 const button=el.closest('button,[role="button"],a[href]')||host
 let api,prior
 function clear(){
  if(!api)return
  api.destroy()
  if(api.toggle){
   if(prior===null)button.removeAttribute('aria-pressed')
   else button.setAttribute('aria-pressed',prior)
  }
  api=null
 }
 function draw(){
  clear()
  prior=button.getAttribute('aria-pressed')
  const {size,color,endColor,trigger,sound,partColors,cutout,speed}=opts
  const px=Math.min(4096,Math.max(1,Number(size)||24))
  el.style.width=el.style.height=px+'px'
  el.innerHTML=art
  const svg=el.firstElementChild
  svg.setAttribute('viewBox',opticalBox(name,px))
  for(const key of ['width','height'])svg.setAttribute(key,px)
  const start=valid(color)?color:svg.getAttribute('data-color')
  if(valid(endColor)||valid(color)){
   svg.setAttribute('data-start-color',start)
   svg.setAttribute('data-end-color',valid(endColor)?endColor:start)
  }
  if(partColors)svg.setAttribute('data-part-colors',JSON.stringify(partColors))
  api=animate(el,Math.min(4,Math.max(.1,Number(speed)||1)),trigger||'click',button,cutout?punch:undefined,
    sound==='soft'||sound==='crisp'?()=>playSound(voice,sound,samples):undefined)
 }
 draw()
 return {
  play(){api?.play()},reset(){api?.reset()},
  update(next){if(api){opts={...opts,...next};draw()}},
  destroy(){clear();el.remove()}
 }
}

function opticalBox(name,size){
 const t=Math.max(0,Math.min(1,(32-Number(size))/16))||0
 const airy=['Voice','Attach','Filter','Branch','Tools','Undo','More','ArrowRight','Chevron','Enter','Plus','Check','Sort','Close','Activity','Play','Mic','Retry','Copy']
 const dense=['Stop','Home','Agent','File','Calendar','Terminal','Monitor','Code','Image','App','Table','Model','Board','Inbox','Wallet','Lock','Archive','Database','Billing','Folder','Send','Prompt','Key']
 const gain=airy.includes(name)?.065:dense.includes(name)?-.022:.016
 const r=Math.round(12000/(1+t*gain))/1000
 return [-r,-r,2*r,2*r].join(' ')
}