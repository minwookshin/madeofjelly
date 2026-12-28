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
  Filter: ["snap",495,100],
  Sort: ["snap",554,88],
  Inbox: ["paper",361,156],
  Users: ["pop",571,115],
  History: ["tap",375,112],
  Pin: ["snap",589,112],
  Model: ["pop",620,117],
  Sources: ["paper",425,123],
  Context: ["bell",489,118],
  Connect: ["snap",378,117],
  Workflow: ["bell",620,155],
  Approval: ["bell",735,160],
  Table: ["snap",608,93],
  Board: ["paper",502,126],
  Columns: ["tap",402,95],
  Group: ["pop",540,127],
  Tag: ["tap",561,96],
  Priority: ["bell",585,127],
  Status: ["pop",613,103],
  Assign: ["snap",488,104],
  Invite: ["pop",666,118],
  Mention: ["pop",702,108],
  Archive: ["snap",320,110],
  Link: ["snap",477,106],
  Knowledge: ["paper",361,111],
  Memory: ["snap",538,95],
  Reasoning: ["pop",418,115],
  Plan: ["tap",521,102],
  Queue: ["paper",327,128],
  RunLog: ["tap",461,93],
  Checkpoint: ["snap",471,104],
  Restore: ["paper",382,98],
  Diff: ["snap",465,104],
  Prompt: ["tap",488,89],
  Voice: ["bell",466,154],
  ThumbsUp: ["pop",561,105],
  ThumbsDown: ["pop",302,105],
  Database: ["tap",308,104],
  Sidebar: ["snap",422,87],
  Close: ["tap",314,77],
  Chevron: ["snap",402,82],
  ExternalLink: ["paper",511,114],
  Upload: ["paper",466,122],
  Export: ["paper",395,101],
  Activity: ["bell",428,119],
  Warning: ["tap",367,104],
  Key: ["snap",596,102],
  Eye: ["pop",462,113],
  Billing: ["paper",363,113],
  Workspace: ["pop",474,112],
 ...Object.fromEntries(additions.map(x=>[x.name,x.voice])),
 Reply:['pop',625,105],Repost:['paper',465,105],Like:['pop',810,125],Views:['bell',523,139],Bookmark:['snap',440,99],Share:['paper',650,147],Bell:['bell',784,180],Camera:['snap',730,92],Mail:['paper',410,158],Lock:['snap',365,114],Music:['bell',659,176],Timer:['bell',880,148],Cloud:['pop',516,110],Sun:['bell',587,148],Moon:['bell',392,160],Home:['tap',332,109],Search:['pop',730,100],Settings:['snap',548,82],Folder:['paper',300,130],Download:['tap',270,120],Trash:['paper',445,109],Calendar:['paper',630,92],Location:['tap',410,91],Star:['bell',698,154],Cart:['snap',460,88],Wallet:['snap',384,102],Gift:['pop',690,132],Play:['tap',497,85],Volume:['bell',440,115],Mic:['tap',403,94]
}
