function punch(svg,id){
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
function samples([type,f,d],style){
 const sharp=style==='crisp',tau=Math.PI*2
 f*=sharp?1.24:1
 const data=new Float32Array(Math.ceil(d*(sharp?.81:1)*48))
 let seed=1927,low=0,high=0
 for(let i=0;i<data.length;i++){
  const t=i/48000,u=i/data.length
  const next=((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1)
  low+=.09*(next-low);high+=(sharp?.49:.29)*(next-high)
  const noise=high-low
  const tone=(delay,p,glide,decay)=>{
   const x=t-delay
   return x>0?Math.sin(tau*f*(p*x+glide*.014*(1-Math.exp(-x/.014))))*(1-Math.exp(-x*1500))*Math.exp(-x/decay):0
  }
  let v
  if(type==='paper')v=noise*(.85*Math.sin(Math.PI*u)**2+.36*Math.sin(2*Math.PI*u)**4)+.22*tone(.013,1,.4,.022)
  else if(type==='snap')v=.7*tone(0,1.6,.6,.009)+tone(.029,1,.35,.016)+noise*(Math.exp(-t*165)+1.7*Math.exp(-Math.abs(t-.029)*235))
  else if(type==='bell')v=.63*tone(0,1,0,.048)+.36*tone(.023,1.5,0,.043)
  else v=tone(0,1,type==='pop'?-.61:.83,.026)+.18*tone(.005,2,.4,.012)
  data[i]=v*.14*Math.min(1,i/70,(1-u)*6)
 }
 return data
}
function playSound(preset,style,generate){
 try{
  const key=Symbol.for('madeofjelly.audio')
  const state=window[key]??={ctx:new AudioContext()}
  const ctx=state.ctx
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  const now=ctx.currentTime
  if(state.last!=null&&now-state.last<.055)return
  state.last=now
  const data=generate(preset,style),b=ctx.createBuffer(1,data.length,48000)
  b.copyToChannel(data,0)
  const src=ctx.createBufferSource()
  src.buffer=b;src.connect(ctx.destination);src.start()
 }catch{}
}
function palette(name,base,ink){
 const rgb=[1,3,5].map(i=>parseInt(ink.slice(i,i+2),16))
 const light=(rgb[0]*.21+rgb[1]*.72+rgb[2]*.07)/255
 const shade=(target,k)=>'#'+rgb.map(c=>Math.round(c+(target-c)*k).toString(16).padStart(2,'0')).join('')
 const deep=name==='Agent'?shade(light<.22?255:0,light<.22?.39:.8):light<.28?shade(255,.74):shade(0,.74)
 const lightDetail=name!=='Agent'&&light>.73?shade(0,.76):'white'
 const accent=light>.65?shade(0,.38):shade(255,.42)
 return raw=>{
   if(raw===base)return ink
   if(/^(white|#fff|#ffffff)$/i.test(raw))return lightDetail
   if(!/^#[a-f0-9]{6}$/i.test(raw))return raw
   if(/^#(241535|092443|601142|251852|31223C|361141|302058|54328D)$/i.test(raw))return deep
   if(name==='Coin'&&raw==='#FFF0A0'||name==='Gem'&&raw==='#96E6FF')return lightDetail
   if(['Coin','Gem','Flame','Sprout','Medal','Trophy','Rocket','Lightbulb','GraduationCap','PartyPopper'].includes(name))return accent
   return ink
 }
}
function paintSvg(html,name,ink,partColors){
 let index=0
 const active=/^#[a-f0-9]{6}$/i.test(ink)
 if(!active&&!partColors)return html
 const base=html.match(/data-color="([^"]+)"/)[1]
 if(!active)ink=base
 const paint=active?palette(name,base,ink):x=>x
 return html.replace('data-color="'+base+'"','data-color="'+ink+'"')
  .replace(/<mask\b[\s\S]*?<\/mask>|(fill|stroke)="([^"]+)"/g,(s,key,v)=>{
    if(!key)return s
    const setting=partColors?.['p'+index++],pair=typeof setting==='string'?[setting,setting]:setting
    if(v==='none')return s
    const next=Array.isArray(pair)&&pair.length===2&&pair.every(x=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x))?pair[0]:paint(v)
    return key+'="'+next+'"'
  })
}
export {punch,samples,playSound,paintSvg}