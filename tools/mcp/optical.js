// Preserve a 24-unit drawing grid. Correct apparent weight at small UI sizes.
export function opticalBox(name,size){
 const t=Math.max(0,Math.min(1,(32-Number(size))/16))||0
 const airy=['Voice','Attach','Filter','Branch','Tools','Undo','More','ArrowRight','Chevron','Enter','Plus','Check','Sort','Close','Activity','Play','Mic','Retry','Copy']
 const dense=['Stop','Home','Agent','File','Calendar','Terminal','Monitor','Code','Image','App','Table','Model','Board','Inbox','Wallet','Lock','Archive','Database','Billing','Folder','Send','Prompt','Key']
 const gain=airy.includes(name)?.065:dense.includes(name)?-.022:.016
 const r=Math.round(12000/(1+t*gain))/1000
 return [-r,-r,2*r,2*r].join(' ')
}
