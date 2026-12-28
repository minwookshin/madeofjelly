// Read paint roles from the original artwork, before a brand color can
// collide with an eye, highlight, or accent. Shared by SVG, SSR and motion.
export function palette(name,base,ink){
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
export function paintSvg(html,name,ink,partColors){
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
