import additions from './additions.mjs'
// Short, dry transients at 48 kHz. Samples are deterministic across previews and exports.
export function samples([type,f,d],style){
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
export function playSound(preset,style,generate){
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
export const voices={
 ...Object.fromEntries(additions.map(x=>[x.name,x.voice])),
 Reply:['pop',625,105],Repost:['paper',465,105],Like:['pop',810,125],Views:['bell',523,139],Bookmark:['snap',440,99],Share:['paper',650,147],Bell:['bell',784,180],Camera:['snap',730,92],Mail:['paper',410,158],Lock:['snap',365,114],Music:['bell',659,176],Timer:['bell',880,148],Cloud:['pop',516,110],Sun:['bell',587,148],Moon:['bell',392,160],Home:['tap',332,109],Search:['pop',730,100],Settings:['snap',548,82],Folder:['paper',300,130],Download:['tap',270,120],Trash:['paper',445,109],Calendar:['paper',630,92],Location:['tap',410,91],Star:['bell',698,154],Cart:['snap',460,88],Wallet:['snap',384,102],Gift:['pop',690,132],Play:['tap',497,85],Volume:['bell',440,115],Mic:['tap',403,94]
}
