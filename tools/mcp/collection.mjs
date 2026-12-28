import aliases from './catalog-keys.mjs'
// All distances are in a 24-unit square. A group is one independently moving part.
export function collection({blue,sky,mint,pink,red,gold,violet,w,ink,path:P,line:L,rect:R,dot:D,g:G,spark,tick}){
 const result=[]
 const tile=(c='@')=>R(-10,-10,20,20,5.8,c)
 const card=(c='@')=>R(-10.8,-9.15,21.6,18.3,5,c)
 const ghost=art=>G(art,0)
 const row=(x,y,b,h=3,c='@')=>R(x,y-h/2,b,h,h/2,c)
 const ring=(x,y,r,width,c='@')=>L('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 1 '+2*r+' 0a'+r+' '+r+' 0 1 1 '+(-2*r)+' 0Z',width,c)
 const face=(x,y,k=1)=>G(`<g transform="translate(${x} ${y}) scale(${k})">${D(0,-4.2,4.1)+P('M-7.25 6.1C-7.25-.8 7.25-.8 7.25 6.1Q7.25 8.5 4.5 8.5H-4.5Q-7.25 8.5-7.25 6.1Z')}</g>`)
 const profiles={snap:[.93,470,7.4,81],paper:[.99,422,8.1,85],pop:[1.08,406,8,89],bell:[1.035,441,8,84],tap:[.97,460,7,83]}
 function add(name,color,keywords,ms,tilt,voice,layers,pose,k=0){
  if(!aliases[name])throw Error(name)
  const index=result.length
  const category=(index>=6&&index<12||index>=24&&index<38)?'ai agent ':'saas '
  result.push({name,color,keys:category+'new '+aliases[name]+' '+keywords,ms,tilt,voice,feel:profiles[voice[0]],svg:layers.join('').replaceAll('@',color),pose,k})
 }
 add('Filter',blue,'saas funnel conditions fields 필터 조건',1010,1.5,['snap',495,100],[
  L('M-8.25-6.25H8.25',3.5),L('M-5.25 0L-1 0H1L5.25 0',3.5),L('M-2.05 6.25L2.05 6.25',3.5)
 ],`const f=.72*lead+.28*lag,g=.42*lead+.58*lag
 const width=5.25+3*f,side=-6.25*f
 paths[1].setAttribute('d','M'+(-width)+' '+side+'L-1 '+(1.4*f)+'H1L'+width+' '+side)
 paths[2].setAttribute('d','M'+(-2.05*(1-g))+' '+(6.25-4.85*g)+'L'+(2.05*(1-g))+' '+(6.25+1.65*g))
 pose(-.94*spring,0,0,.08*spring)`,135)
 add('Sort',violet,'saas arrows ranking 정렬 순서',950,-1,['snap',554,88],[
  row(-10,-6.4,11.6,3.3),row(-10,0,8.3,3.3),row(-10,6.4,5,3.3),
  L('M6.55-7.25V7.25M2.95 3.9L6.55 7.55 10.15 3.9',3.06)
 ],`paths[0].setAttribute('width',11.6-6.6*v)
 paths[2].setAttribute('width',5+6.6*follow)
 paths[1].setAttribute('width',8.3-1.75*spring)
 const tip=7.55*(1-2*v),wing=tip-3.65*(1-2*follow)
 paths[3].setAttribute('d','M6.55-7.25V7.25M2.95 '+wing+'L6.55 '+tip+' 10.15 '+wing)
 S(3,move(0,-2.1*spring))`,133)
 add('Inbox',mint,'saas tray notifications updates 받은편지함 수신함',1390,-1.5,['paper',361,156],[
  P('M-10.75 1.4Q-10.75.1-10.15-1.3L-7.94-6.08Q-6.8-8.8-3.75-8.8H3.75Q6.8-8.8 7.94-6.08L10.15-1.3Q10.75.1 10.75 1.4V5Q10.75 9.5 6.1 9.5H-6.1Q-10.75 9.5-10.75 5Z'),
  P('M-8 .1L-5.8-4.87Q-5.2-6.2-3.5-6.2H3.5Q5.2-6.2 5.8-4.87L8 .1H4Q3.38.1 3 .93C2 4.14-2 4.14-3 .93Q-3.38.1-4 .1Z',w),
  ghost(R(-4,-2.7,8,5.4,1.6,gold)+L('M-2.65-1.15L0 .63 2.65-1.15',.95,w))
 ],`const drop=E(.15,.49),land=B(.405,.515,.69)
 pose(.98*land-.66*B(.55,.7,.93),0,0,-.07*land)
 S(2,move(0,-10.8+10.7*drop)+rot(-12*(1-drop))+scale(.83+.17*drop),E(0,.15)-E(.38,.505))`)
 add('Users',sky,'saas team group people team members 사용자 팀',1320,2,['pop',571,115],[
  G(face(5,-1,.85),.52),face(-3.41,0,1.06),ghost(L('M-5.12-4.65v.9M-1.7-4.65v.9',1.35,ink))
 ],`const wave=B(.08,.36,.72)
 S(0,move(1.5*wave,-2.58*wave+.29*B(.61,.75,.96))+rot(6*wave),.52+.26*wave)
 S(1,move(-.7*wave,-1.2*B(.22,.52,.88)));S(2,move(-.7*wave,-1.2*B(.22,.52,.88)),E(.19,.36)-E(.63,.85))`)
 add('History',gold,'saas clock recent activity records 기록 최근',1240,-3,['tap',375,112],[
  D(1.85,0,9.25),L('M-9.4-4.6h1.1M-10.5 0h1.4M-9.4 4.6h1.1',2.62),
  L('M1.55-4.65V-.6Q1.55.03 2.1.39L5.1 2.3',2.5,w)
 ],`const turn=curve(0,0,.12,9,.53,-109,.74,8,.87,-2,1,0)
 pose(-.74*B(.07,.34,.78),.099*turn);S(2,around(1.55,0,rot(turn)));S(1,move(-.74*B(.13,.29,.57),.47*B(.13,.29,.57)))`)
 add('Pin',pink,'saas pin unpin keep 고정',1040,2.2,['snap',589,112],[
  G('<g transform="rotate(32)">'+L('M0 2V10.7',2.88)+P('M-5-6.79Q-7.5-7.6-6.23-9.11Q-5.58-10-3.7-10H3.7Q5.58-10 6.23-9.11Q7.5-7.6 5-6.79L4.63-2.51Q8.3-.57 8.1 1.67Q8 3.38 5.83 3.38H-5.83Q-8 3.38-8.1 1.67Q-8.3-.57-4.63-2.51Z')+'</g>'),
  ghost(row(-4,10,8,1.65))
 ],`S(0,move(0,-1.64*lag-2.53*Math.sin(lead*Math.PI))+rot(-32*follow)+scale(1-.07*lag,1-.096*lag))
 S(1,scale(.69+.31*lag,1),lag*.62)`,150)
 const layer=P('M-9-1.58L-2-5Q0-5.94 2-5L9-1.58Q11.7 0 9 1.58L2 5Q0 5.94-2 5L-9 1.58Q-11.7 0-9-1.58Z')
 const stacked=y=>G('<g transform="translate(0 '+y+')">'+layer+'</g>')
 add('Model',violet,'llm ai switch layers picker 모델 선택',1310,-2,['pop',620,117],[
  G(stacked(5.2),.42),G(stacked(0),.7),stacked(-5.2),gSpark()
 ],`const p=B(.04,.33,.78),q=B(.18,.48,.91)
 S(0,move(0,.88*q),.42+.22*q);S(1,move(2.36*p,-.82*q),.7+.08*p)
 S(2,move(-1.44*p,-2.61*p)+rot(-5*p));S(3,move(-1.44*p,-2.61*p)+rot(-5*p))`)
 function gSpark(){return G(spark(0,-5.2,2.95,w))}
 add('Sources',blue,'citations research references 출처 인용',1310,2,['paper',425,123],[
  G(R(-10,-10,15.8,17.3,4.42),.49),R(-6.2,-6.85,16.35,17.13,4.8),
  ...[-1.17,4.72].map(x=>G(D(x,.45,2.05,w)+L('M'+(x+1.03)+' .93q0 2.24-2.38 3.58',1.87,w)))
 ],`const fan=B(.03,.35,.8)
 S(0,around(-3,6,rot(-14*fan))+move(-1.38*fan,-.65*fan),.49+.14*fan)
 S(1,rot(6*fan));for(let j=0;j<2;j++)S(2+j,rot(6*fan)+move(0,-1.78*B(.12+j*.09,.34+j*.09,.63+j*.09)))`)
 add('Context',mint,'context tokens gauge limit 컨텍스트 토큰',1520,0,['bell',489,118],[
  G(L('M-6.5 6.5A9.2 9.2 0 1 1 6.5 6.5',3.55),.38),
  L('M-6.5 6.5A9.2 9.2 0 0 1 0-9.2',3.55),
  G(D(0,0,2.73)+L('M0 0L3.47-4.25',2.8)),row(-4.35,8.85,8.7,2.4)
 ],`const needle=curve(0,0,.16,-45,.51,62,.74,-11,.89,3,1,0)
 S(2,rot(needle));S(1,rot(.18*needle));S(3,scale(1+.14*B(.28,.55,.8),1))`)
 const plug=G(P('M-9-4.45H-3Q-2-4.45-2-3V3Q-2 4.45-3 4.45H-6.63Q-9 4.45-9 1.14Z')+L('M-10 0H-8M-2-2H.17M-2 2H.17',2.27))
 add('Connect',blue,'mcp plugin apps plug integration 연결 통합',1110,-2,['snap',378,117],[
  G('<g transform="rotate(-42)">'+plug+'</g>'),G('<g transform="rotate(-42)">'+R(2.56,-4.5,6.38,9,2.27)+L('M8 0H10',2.56)+'</g>'),ghost(spark(-5,-7,3.04,gold))
 ],`S(0,move(1.6*v,-1.46*v));S(1,move(-1.57*follow,1.42*follow));Z(2,-5,-7,.64+.39*lag,lead)`,157)
 add('Workflow',violet,'automation nodes sequence process 워크플로 자동화',1540,1,['bell',620,155],[
  L('M-7-6H.65Q7-6 7 0T.65 6H-7',2.9),D(-7,-6,3.75),D(7,0,3.75),D(-7,6,3.75),ghost(D(0,0,1.36,gold))
 ],`const f=E(.08,.78),a=Math.PI*clamp((f-.285)/.43)
 for(let j=0;j<3;j++)Z(j+1,j===1?7:-7,(j-1)*6,1+.24*B(.005+j*.27,.17+j*.27,.39+j*.27))
 S(4,move(f<.285?-7+8*f/.285:f>.715?1-8*(f-.715)/.285:1+6*Math.sin(a),-6*Math.cos(a)),E(.015,.18)-E(.72,.94))`)
 const shield=P('M-9.18-4.99Q-9.18-7.73-6.66-8.46L-1.43-10.26Q0-10.75 1.43-10.26L6.66-8.46Q9.18-7.73 9.18-4.99V-.52C9.18 5.14 3.62 9.41 1.63 10.26Q0 11.1-1.63 10.26C-3.62 9.41-9.18 5.14-9.18-.52Z')
 add('Approval',mint,'review confirmation access allowed permissions 권한 승인',1250,0,['bell',735,160],[
  shield,tick,ghost(spark(8.48,-8.63,3.3,gold))
 ],`const p=B(.015,.33,.76);pose(-1.38*p,-5*p,0,.054*p-.05*B(.44,.58,.82))
 Z(1,0,0,1-.25*B(0,.16,.31)+.16*B(.24,.41,.68))
 S(2,around(8.48,-8.63,rot(72*E(.14,.78))+scale(.61+.56*p)),B(.15,.42,.75))`)
 add('Table',sky,'grid rows spreadsheet 표 데이터',1150,-1,['snap',608,93],[
  card(),L('M-10-2.94H10',2,w),L('M-10 3.08H10',1.92,w),L('M-2.48-2.9V9',2,w)
 ],`const p=B(0,.29,.79)
 S(1,move(0,-1.16*p));S(2,move(0,-1.44*B(.1,.4,.88)));S(3,move(3.62*B(.16,.44,.91),0)+around(0,9,scale(1,1+.11*p)))`)
 add('Board',gold,'tasks kanban board cards 보드 칸반',1370,2,['paper',502,126],[
  R(-10.6,-9,6,18,2.27),R(-3,-9,6,12,2.27),R(4.6,-9,6,15,2.27),R(-3,4.78,6,4.22,1.9)
 ],`const f=B(.09,.39,.87)
 const room=B(0,.20,.94),lift=B(.02,.36,.84)
 S(0,around(-7.6,-9,scale(1,1-.46*room)))
 S(1,around(0,-9,scale(1,1+.13*B(.29,.44,.61))))
 S(2,around(7.6,-9,scale(1,1+.09*B(.18,.43,.82))))
 S(3,move(-7.6*f,-.48*lift)+around(0,6.9,rot(-4*lift)+scale(1-.1*lift,1-.08*lift)))`)
 add('Columns',violet,'layout data fields columns 열 속성',1160,-1,['tap',402,95],[
  R(-10.5,-9,5.3,18,2.48),R(-3.45,-9,6.9,18,2.65),R(5.2,-9,5.3,18,2.48)
 ],`const left=curve(0,0,.12,-.38,.38,1.92,.65,-.32,.84,.07,1,0)
 const right=curve(0,0,.18,-.24,.47,1.78,.71,-.26,.9,.04,1,0)
 const widths=[5.3+left,6.9+right-left,5.3-right]
 let x=-10.5
 for(let i=0;i<3;i++){
   const el=paths[i],width=widths[i]
   el.setAttribute('x',x);el.setAttribute('width',width)
   el.setAttribute('rx',Math.min(i===1?2.65:2.48,width/2))
   x+=width+1.75
 }`)
 const squares=[[-5.29,-5.29],[5.29,-5.29],[-5.29,5.29],[5.29,5.29]]
 add('Group',pink,'cluster tiles group by 그룹 묶기',1310,2,['pop',540,127],
  squares.map(([x,y])=>R(x-4.4,y-4.4,8.8,8.8,3.27)),`
  for(let j=0;j<4;j++){
   const a=.055*j,p=B(a,a+.28,a+.7),x=j%2?5.29:-5.29,y=j>1?5.29:-5.29
   S(j,move(x*.24*p,-y*.134*p)+around(x,y,scale(1-.16*p,1)))
  }`)
 add('Tag',red,'label badge price tag 태그 라벨',1260,3,['tap',561,96],[
  G(P('M-10-5Q-10-10-5-10H-.82Q1-10 2.4-8.6L9.25-1.74Q11.68.68 9.08 3.28L3.28 9.08Q.68 11.68-1.74 9.25L-8.6 2.4Q-10 1-10-.82Z')+D(-4.37,-4.37,2.24,w))
 ],`set(root,around(-4.37,-4.37,rot(curve(0,0,.18,-17,.43,12,.62,-5,.81,1.61,1,0))))`)
 add('Priority',red,'flag high low importance 우선순위',1200,-2,['bell',585,127],
  [7.4,13.27,18.6].map((h,i)=>R(-10.14+i*7.38,9.3-h,5.52,h,2.56)),`
  for(let j=0;j<3;j++){const a=j*.112
   S(j,around(0,9.3,scale(1,1-.46*B(a,a+.15,a+.33)+.135*B(a+.21,a+.394,a+.61)-.035*B(a+.52,a+.625,a+.754))))}`)
 add('Status',mint,'progress state done task 상태 진행률',1400,0,['pop',613,103],[
  G(ring(0,0,8.65,3.55),.33),L('M0-8.65A8.65 8.65 0 1 1-8.65 0',3.55),D(0,0,3.43)
 ],`const p=B(.05,.4,.83);S(0,'',.33+.67*p);Z(2,0,0,1-.61*p+.16*B(.67,.79,.95));S(1,rot(92*p))`)
 const person=face(-3,0,1.1)
 add('Assign',blue,'owner task assignee 담당자 배정',1240,2,['snap',488,104],[
  person,L('M3.5-3.8L5.7-1.53 10.4-6.9',2.74)
 ],`const a=B(.07,.37,.8)
 S(0,move(-.82*a,-1.28*a));S(1,move(.08*a,.66*a)+around(6.6,-3.5,rot(-6*a)+scale(1-.24*B(0,.15,.33)+.075*a)))`)
 add('Invite',mint,'add member person team new 초대',1170,-2,['pop',666,118],[
  person,G(linePlus(6.83,-3.55,3.3,2.83))
 ],`const a=B(.09,.42,.85)
 S(0,move(-.43*a,-.9*a));S(1,move(0,-1.32*a)+around(6.83,-3.55,rot(-15*a)+scale(1+.15*a)))`)
 function linePlus(x,y,r,h){return L('M'+(x-r)+' '+y+'h'+(r*2)+'M'+x+' '+(y-r)+'v'+(r*2),h)}
 add('Mention',pink,'at sign mention notify 멘션 언급',1330,1,['pop',702,108],[
  G(ring(-.24,0,3.78,2.95)+L('M3.55-3.5V.8C3.55 5.49 9.38 4.41 9.38-.21A9.46 9.46 0 1 0 4.18 8.27',2.95))
 ],`const a=B(.08,.34,.83)
 pose(-.84*a,curve(0,0,.156,-11,.47,19,.72,-4,1,0),0,-.065*a)`)
 add('Archive',gold,'archive store box 보관함',1360,-1,['snap',320,110],[
  G(P('M-9-2.75H9V5.57Q9 9.9 4.68 9.9H-4.68Q-9 9.9-9 5.57Z')+row(-3.8,1.98,7.6,2.35,w)),
  ghost(R(-6,-2,12,4.8,1.4,pink)),R(-10.64,-9.75,21.28,5.3,2.29)
 ],`const open=B(.02,.26,.63),land=B(.51,.64,.8)
 S(0,around(0,10,scale(1+.04*land,1-.083*land)));S(2,move(0,-3.86*open+.85*land)+rot(-6*open))
 S(1,move(0,-7.62+6*E(.22,.51)),E(.12,.23)-E(.36,.51))`)
 add('Link',sky,'url chain share hyperlink 링크 주소',1150,2,['snap',477,106],[
  L('M-4.8-1.28L-8 1.92C-13 7-6.2 13.5-1.15 8.45L2.1 5.2',3.54),
  L('M4.8 1.28L8-1.92C13-7 6.2-13.5 1.15-8.45L-2.1-5.2',3.54),
  L('M-2.98 2.98L2.98-2.98',2.96)
 ],`const a=curve(0,0,.23,1.75,.442,-.36,.62,.18,.86,0,1,0)
 S(0,move(-a,a));S(1,move(a,-a));S(2,scale(1-.24*a))`)
 const page=P('M-1 9Q-4 6-9 6Q-11 6-11 4V-7Q-11-9-9-9Q-4-9-1-6Z')
 add('Knowledge',blue,'book wiki 책 지식',1270,2,['paper',361,111],[page,G('<g transform="scale(-1 1)">'+page+'</g>'),ghost(P('M0 7Q3 4 8 4V-9Q5-9 0-6Z',sky))],
 `const a=E(.06,.72);S(2,scale(1-1.98*a,1+.17*B(.08,.35,.72)),B(0,.22,.85));S(0,rot(-5*B(.42,.64,.94)));S(1,rot(5*B(0,.21,.52)))`)
 const pins=[-5,0,5].map(x=>L('M'+x+' -9.6v19.2M-9.6 '+x+'h19.2',2.15)).join('')
 add('Memory',violet,'chip context 메모리 기억',1130,-2,['snap',538,95],[G(pins),R(-8,-8,16,16,4),R(-4.6,-4.6,9.2,9.2,2.3,w),R(-3,-3,6,6,1.6)],
 `const a=B(0,.27,.51);S(3,move(0,-2.25*a)+rot(-11*a)+scale(1-.12*a));S(0,scale(1+.12*B(.36,.51,.85)));S(2,scale(1+.1*B(.38,.52,.8),1+.25*a))`)
 add('Reasoning',violet,'thought think logic 추론 생각',1230,2,['pop',418,115],[P('M-6 5C-13 4-12-6-6-6Q-1-14 6-7C13-6 13 5 5 5Z'),D(-5,7.5,2),D(-9,10,1.24),...[-5,0,5].map(x=>D(x,-1.7,1.47,w)),ghost(L('M-5 0L0-3.6 5 0',1.9,w))],
 `for(let i=0;i<3;i++)S(3+i,move(0,(i===1?-1.9:1.7)*v));S(6,scale(.15+.85*follow,1),lag);S(1,move(1.5*v,0));S(2,move(2*follow,0))`,138)
 add('Plan',mint,'tasks todo 계획',1220,-1,['tap',521,102],[tile(),...[-5,0,5].map(y=>G(L('M-6 '+y+'l1.2 1.2 2.1-2.4',1.65,w)+row(.2,y,6.3,2,w)))],
 `for(let i=0;i<3;i++){const a=B(i*.16,.135+i*.16,.47+i*.16);S(i+1,around(-6,i*5-5,scale(1-.32*a,1+.14*a)),1-.4*a)}`)
 add('Queue',sky,'stack batch 대기열',1240,2,['paper',327,128],[row(-6,-8,12,2.5),row(-8.3,-4,16.6,2.5),R(-10.45,-1.3,20.9,11.6,3.7),G([-4,0,4].map(x=>D(x,4.5,1.25,w)).join(''))],
 `const a=B(0,.28,.68);for(let i=2;i<4;i++)S(i,move(2.2*a,1.85*a)+around(0,4.5,rot(5*a)+scale(1-.1*a)),1-.19*a);S(1,move(0,1.36*a)+around(0,-4,scale(1+.12*a,1+.24*a)));S(0,move(0,.8*a)+scale(1+.14*a,1))`)
 add('RunLog',blue,'timeline history 실행 로그',1180,1,['tap',461,93],[L('M-7-7V7',2),...[-7,0,7].map((y,i)=>G(D(-7,y,2.65)+row(-1.5,y,[10.8,7.2,9.5][i],3.2)))],
 `for(let i=0;i<3;i++){const a=B(.15*i,.2+.15*i,.48+.15*i);S(i+1,around(-7,7*i-7,scale(1+.1*a,1+.21*a)))}`)
 add('Checkpoint',pink,'save flag 깃발',1130,-3,['snap',471,104],[L('M-7.5 9V-8',3.1),P('M-8-8C0-14 2-4 8-8Q10-9 10-6V2C3 9 0-2-8 3Z'),row(-10.5,9,7,2.7)],
 `const a=curve(0,0,.25,-2.8,.45,.55,.68,-.21,1,0);S(0,move(0,a));S(1,move(0,a)+around(-8,-4,rot(-4*a)+scale(1-.17*B(.12,.4,.71),1)));S(2,scale(1+.24*B(.32,.48,.77),1))`)
 add('Restore',mint,'recover backup 복원',1270,2,['paper',382,98],[G(P('M-5-6Q-5-10.4-.7-10.4H3.3Q5-10.4 6.1-9.15L9.25-5.92Q10.4-4.8 10.4-3.05V5.9Q10.4 10.4 5.92 10.4H-.6Q-5 10.4-5 6V5H1Q6.8 5 6.8-.2Q6.8-5.5 1-5.5H-5Z')),
 G(L('M-9 0H2.1',3.2)+L('M-6.35-3.6L-10 0L-6.35 3.6',2.85))],
 `const a=curve(0,0,.18,1.12,.43,-2.42,.61,.45,.82,-.11,1,0);S(0,move(-a*.29,0)+rot(-1.3*a));S(1,move(a,0)+scale(1-.06*a,1))`)
 add('Diff',mint,'git patch changes 차이',1190,1,['snap',465,104],[G(R(-11,-8.4,10,16.8,3.4,pink)+row(-9,-.3,6,2,w)),G(R(1,-8.4,10,16.8,3.4)+L('M3.4 0h5.2M6-2.6v5.2',2,w))],
 `const a=B(0,.24,.65);S(0,move(-.7*a,2*a));S(1,move(.7*a,-2*a)+around(6,0,scale(1+.1*B(.28,.5,.85))))`)
 add('Prompt',violet,'input chat 프롬프트',1220,2,['tap',488,89],[P('M-11-3Q-11-9-5-9H5Q11-9 11-3V2Q11 8 5 8H-2L-6 10.5Q-8 11-8 7Q-11 6-11 2Z'),L('M-6-4L-3-.5-6 3',2.4,w),row(.1,2.9,5.8,2.25,w)],
 `const a=B(0,.23,.64);S(1,move(a,0));S(2,move(1.5*a,0),1-.85*B(.22,.38,.52)-.76*B(.62,.74,.9))`)
 add('Voice',pink,'sound talk audio 음성',1320,-1,['bell',466,154],[8.1,16.8,21.4,15,9.1].map((h,i)=>R(i*4.6-10.83,-h/2,3.26,h,1.63)),
 `for(let i=0;i<5;i++){const a=Math.sin(17*t-i*1.65)*B(0,.33,.97);S(i,scale(1,1+a*(i===2?.18:.46)))}`)
 const thumb=P('M-4-3Q0-6 0-10C2-12 5-10 4-6L3.4-4H7Q12-4 10 2L8.6 7Q8 10 4 10H-4Z')
 for(const down of [false,true]){
  const flip=s=>G('<g transform="scale(1 '+(down?-1:1)+')">'+s+'</g>')
  add(down?'ThumbsDown':'ThumbsUp',down?red:blue,down?'dislike bad 별로':'yes good 유용',1050,down?-2:2,['pop',down?302:561,105],[flip(R(-10,-3.2,4.4,13.2,2.2)),flip(thumb),ghost(spark(8.6,down?7.9:-7.9,2.35,gold))],
  `const d=${down?-1:1};pose(-d*(.7*v+2*spring),-d*(7*v+14*spring));S(1,around(-4,d*5,scale(1+.04*follow,1+.09*v+.21*spring)));Z(2,8.6,d*-7.9,.48+.52*lag,lag)`,down?148:172)
 }
 const disk=P('M-9-3C-6 1 6 1 9-3V.4C9 5-9 5-9 .4Z')
 add('Database',blue,'server db 데이터베이스',1220,1,['tap',308,104],[P('M-9-6.9C-9-11.6 9-11.6 9-6.9S-9-2.2-9-6.9Z'),disk,G('<g transform="translate(0 6)">'+disk+'</g>')],
 `for(let i=0;i<3;i++){const j=2-i,a=B(j*.12,.22+j*.12,.55+j*.12);S(i,move(0,-2*a)+scale(1-.08*a,1))}`)
 add('Sidebar',violet,'panel navigation layout collapse 사이드바',890,-1,['snap',422,87],[
  R(-11,-9.25,22,18.5,5.1),R(-8.4,-6.65,5,13.3,2.2,w),R(-1,-6.65,9.4,13.3,2.35,w)
 ],`const f=clamp(.57*v+.43*follow)
 const x=-1-7.4*f,side=Math.max(.01,5-7.4*f)
 paths[1].setAttribute('width',side)
 paths[1].setAttribute('rx',Math.min(2.2,side*.5))
 S(1,'',1-ease((f-.45)/.22))
 paths[2].setAttribute('x',x)
 paths[2].setAttribute('width',8.4-x)
 paths[2].setAttribute('rx',2.35+.15*f)`,119)
 add('Close',pink,'cancel 닫기',840,1,['tap',314,77],[L('M-7-7L7 7',4.45),L('M-7 7L7-7',4.45)],
 `for(let i=0;i<2;i++){const a=B(.07*i,.18+.07*i,.58+.07*i);S(i,rot((i?1:-1)*13*a)+scale(1-.28*a+.07*B(.34,.55,.91)))}`)
 add('Chevron',blue,'arrow down 펼치기',950,-1,['snap',402,82],[L('M-8-3.7L0 4.3 8-3.7',4.35)],
 `const bend=1-2*v;paths[0].setAttribute('d','M-8 '+(-3.7*bend).toFixed(4)+'L0 '+(4.3*bend).toFixed(4)+' 8 '+(-3.7*bend).toFixed(4));S(0,scale(1+.06*Math.sin(lead*Math.PI),1))`,171)
 add('ExternalLink',sky,'redirect launch 외부 링크',1050,1,['paper',511,114],[L('M-3.2-8H-5Q-9-8-9-4V5Q-9 9-5 9H4Q8 9 8 5V3.2',3.25),L('M-1 1L9-9M2.5-9H9V-2.5',3.4)],
 `const a=curve(0,0,.15,-1.2,.38,1.95,.64,-.35,.85,.09,1,0);S(1,move(a,-a));S(0,scale(1-.065*B(0,.24,.62)))`)
 add('Upload',mint,'cloud file 업로드',1170,2,['paper',466,122],[L('M-9 3V5Q-9 9-5 9H5Q9 9 9 5V3',3.42),L('M0 3V-9M-5.6-3.4L0-9 5.6-3.4',3.61)],
 `const a=curve(0,0,.16,2,.4,-2.4,.67,.36,.87,-.08,1,0);S(1,move(0,a));S(0,scale(1+.07*B(.05,.25,.61),1))`)
 add('Export',blue,'data file 내보내기',1180,2,['paper',395,101],[G(R(-10,-10,15,20,4)+row(-7,-5.5,8,2,w)+row(-7,-1.5,5,2,w)),L('M1 4H10M6 0L10 4 6 8',6,w),L('M1 4H10M6 0L10 4 6 8',3.35)],
 `const a=B(.04,.33,.75);S(0,move(-a,-2*a)+rot(-6*a));for(let i=1;i<=2;i++)S(i,move(a*1.65,0))`)
 add('Activity',mint,'health heartbeat 상태',1100,1,['bell',428,119],[row(-11,0,5.5,3.1),L('M-6.6 0H-5L-2-8 2 8 5 0H6',3.1),row(5.5,0,5.5,3.1)],
 `const a=curve(0,0,.14,-.42,.28,.22,.45,-.25,.62,.12,.94,0,1,0);S(1,scale(1,1+a));S(0,move(0,-B(0,.13,.31)));S(2,move(0,B(.46,.68,.85)))`)
 add('Warning',gold,'danger caution 경고',1090,-2,['tap',367,104],[P('M-3-8Q0-13 3-8L10.3 5Q12.7 10 7 10H-7Q-12.7 10-10.3 5Z'),R(-1.6,-4.3,3.2,7.8,1.6,w),D(0,6.4,1.55,w)],
 `const a=B(.1,.36,.57);S(2,move(0,-1.18*a-.32*B(.57,.69,.86)));S(1,around(0,-4,scale(1+.18*a,1-.32*a)))`)
 add('Key',gold,'access token password 키 열쇠',1120,3,['snap',596,102],[G(D(3.8,-3.8,6.85)+D(5.35,-5.32,2.25,w)),L('M1-1L-8.5 8.5M-8.5 8.5H-5.4M-5 5H-2.5',3.87)],
 `const a=curve(0,0,.13,6,.37,-34,.63,5,.8,-1,1,0);set(root,around(2,-2,rot(a)))`)
 add('Eye',sky,'show hide password 보기 눈',1000,1,['pop',462,113],[
  P('M-11 0Q0-16.8 11 0Q0 16.8-11 0Z'),G(D(0,0,5.3,w)+D(0,0,2.96)),
  ghost(L('M-10 0Q0-15.5 10 0',2.5,violet)),
  ghost(L('M-6 3.2L-7.5 5.6M0 5V8M6 3.2L7.5 5.6',2.35,violet))
 ],`const h=clamp(.62*v+.38*follow),f=ease(h),width=11-1.35*f
 const bottom=16.8-6.8*f,top=-16.8+26.8*f
 paths[0].setAttribute('d','M'+(-width)+' 0Q0 '+top+' '+width+' 0Q0 '+bottom+' '+(-width)+' 0Z')
 S(0,'',1-ease((h-.75)/.21))
 S(1,move(0,5*f)+scale(1-.38*f,1-f*.99),1-ease((h-.49)/.32))
 const edge=width-1.05+.92*f
 paths[2].firstElementChild.setAttribute('d','M'+(-edge)+' 0Q0 '+(top+1.6*(1-f))+' '+edge+' 0')
 S(2,'',ease(h/.28));S(3,around(0,4,scale(1,.53+.47*lag)),ease((lag-.61)/.35))
`,132)
 add('Billing',mint,'payment invoice 결제',1220,-1,['paper',363,113],[P('M-8.7 5V-6Q-8.7-10-4-10H4Q8.7-10 8.7-6V5Z'),P('M-8.7 4H8.7V9Q8.7 11 7 10L4 8 1 10Q0 11-1 10L-4 8-7 10Q-8.7 11-8.7 9Z'),row(-5,-5,10,2.2,w),row(-5,-.7,6,2.2,w),row(-5,3.5,10,2.2,w)],
 `const a=B(0,.24,.58);S(1,around(0,4,scale(1,1-.57*a+.13*B(.35,.54,.91))));for(let i=0;i<3;i++)S(2+i,around(-5,0,scale(1-.5*B(.09*i,.21+.09*i,.54+.09*i),1)))`)
 add('Workspace',violet,'team space switch 워크스페이스',1250,2,['pop',474,112],[R(-10,-10,8.9,8.9,2.8),R(1.1,-10,8.9,8.9,2.8),R(-10,1.1,8.9,8.9,2.8),D(5.55,5.55,4.8,gold)],
 `for(let i=0;i<4;i++){const a=B(i*.1,.21+i*.1,.58+i*.1);Z(i,i%2?5.55:-5.55,i>1?5.55:-5.55,1+(i===3?.25:-.21)*a)}`)
 return result
}
