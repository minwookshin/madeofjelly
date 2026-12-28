// Artwork is centered at the origin on the same 24-unit canvas as the first 30.
const blue='#339CFF',sky='#48B5FF',mint='#22CA91',pink='#FF4769',red='#FF602D',gold='#FFC544',violet='#977AFF',w='white',ink='#302058'
const path=(d,c='@')=>`<path fill="${c}" d="${d}"/>`
const line=(d,s=2.5,c='@')=>`<path d="${d}" stroke="${c}" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
const rect=(x,y,b,h,r,c='@')=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c='@')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const g=(art,opacity=1)=>`<g opacity="${opacity}">${art}</g>`
const spark=(x,y,r,c='@')=>`<g transform="translate(${x} ${y}) scale(${r/10})">${path('M-1.55-8.45Q0-11.6 1.55-8.45C2.75-4.35 4.35-2.75 8.45-1.55Q11.6 0 8.45 1.55C4.35 2.75 2.75 4.35 1.55 8.45Q0 11.6-1.55 8.45C-2.75 4.35-4.35 2.75-8.45 1.55Q-11.6 0-8.45-1.55C-4.35-2.75-2.75-4.35-1.55-8.45Z',c)}</g>`
const tick=line('M-4 .1L-1 3.1 4.5-3',2.65,w)
const rows=[]
function icon(name,color,keys,ms,tilt,voice,...layers){
 rows.push({name,color,keys:'ai agent '+keys,ms,tilt,voice,svg:layers.join('').replaceAll('@',color)})
}
icon('Agent',violet,'bot robot assistant chat automation copilot model thinking 에이전트 챗봇',1420,-2,['bell',554,141],
 g(line('M0-4V-8',2.35)+dot(0,-8.65,2.15)),rect(-10.7,-6.18,21.4,16.05,6.85),rect(-8.05,-3.45,16.1,10.45,4.88,ink),g(rect(-4.45,-.55,2.43,4.6,1.2,w)+rect(2.02,-.55,2.43,4.6,1.2,w)),g(spark(0,0,2.6,gold),0))
icon('Sparkles',gold,'magic generate stars enhance smart ai writing suggestion 생성',1270,3,['bell',830,178],
 g(spark(-2.1,1.7,9.2)),g(spark(6.4,-6.45,4.13)),g(spark(7.9,6.35,2.65)))
icon('Attach',sky,'paperclip attachment upload files context link 첨부',1300,3,['snap',538,92],
 '<g transform="rotate(41)">'+line('M-6.12 3.05V-4.41A6.12 6.12 0 0 1 6.12-4.41V5.89A4.5 4.5 0 0 1-2.88 5.89V-4.56A2.85 2.85 0 0 1 2.82-4.56V4.44',2.5)+'</g>')
icon('Send',blue,'submit prompt message arrow up input run 전송',1150,0,['pop',684,105],
 dot(0,0,10.55),g(line('M0 5V-5M-4.55-.65L0-5.3 4.55-.65',2.89,w)),g(line('M-2.6 12V14M2.6 12V14',1.58),0))
icon('Stop',pink,'cancel abort interrupt end pause generation execution 중지',995,0,['tap',248,85],
 dot(0,0,10.55),rect(-4.82,-4.82,9.64,9.64,2.78,w))
icon('Retry',mint,'regenerate refresh reload repeat sync restart retry 다시',1420,2,['pop',560,104],
 g(line('M7.68-3.38A8.32 8.32 0 1 0 7.29 4.27',3.95)+line('M8.46-8.19V-3Q8.46-2.1 7.5-2.1H2.25',3.55)))
icon('Copy',violet,'duplicate clipboard paste response code 복사',1390,-3,['snap',605,105],
 g(rect(-10.2,-10.2,15.65,16.7,4.87),.51),rect(-5.24,-5.97,15.5,16.22,4.86),g(tick,0))
icon('Edit',gold,'pencil compose rename write modify draft 수정 쓰기',1340,3,['paper',540,129],
 g(path('M-9.9 7.65L-8.93 3.12Q-8.74 2.3-7.95 1.5L2.56-9Q5.3-11.38 8.35-8.35Q11.38-5.3 9-2.56L-1.5 7.95Q-2.3 8.74-3.12 8.93L-7.65 9.9Q-10.51 10.51-9.9 7.65Z')+line('M1.08-7.51L7.51-1.08',1.6,w)+line('M-7.4 2.16L-2.16 7.4',1.65,w)),g(line('M-9.1 9.3H3.2',1.8),0))
icon('File',blue,'document text pdf note read source citation context 파일 문서',1410,-1,['paper',375,125],
 path('M-8.4-5.4Q-8.4-10.5-3.3-10.5H1Q3-10.5 4.24-9.26L7.16-6.34Q8.4-5.1 8.4-3.1V5.4Q8.4 10.5 3.3 10.5H-3.3Q-8.4 10.5-8.4 5.4Z'),g(path('M1.54-10.45V-6.25Q1.54-3.64 4.15-3.64H8.34Q8.2-5.26 7.16-6.34L4.24-9.26Q3.1-10.34 1.54-10.45Z',w),.55),line('M-4.1 .2H4.1',2.24,w),line('M-4.1 4.61H1.23',2.24,w))
icon('Image',mint,'picture photo media gallery vision generate landscape 이미지 사진',1520,2,['pop',590,121],
 rect(-10.55,-9.25,21.1,18.5,5.4),dot(3.7,-3.53,2.36,w),path('M-8 3.8L-4.88-.11Q-3.1-2.31-1.37-.14L1.51 3.13L3.04 1.56Q4.36.27 5.77 1.63L8 3.89Q7.69 6.8 4.74 6.8H-4.78Q-7.9 6.8-8 3.8Z',w))
icon('Globe',sky,'web internet browse search research browser world language 웹 검색',1430,2,['paper',570,139],
 dot(0,0,10.56),line('M0-10.07C-11.9-6.56-11.9 6.56 0 10.07',2.04,w).replace('<path','<path opacity="0"'),
 line('M0-10.07C-5.95-6.56-5.95 6.56 0 10.07',2.04,w),line('M0-10.07C5.95-6.56 5.95 6.56 0 10.07',2.04,w),line('M-10 0H10',1.9,w))
icon('Code',violet,'developer brackets snippet programming html source embed 코드',1280,-2,['snap',635,96],
 line('M-6.1-4.55L-10.25 0-6.1 4.55',3.27),line('M6.1-4.55L10.25 0 6.1 4.55',3.27),line('M2.04-8.16L-2.04 8.16',3.18))
icon('Terminal',blue,'shell bash command console cli tool run execute 터미널 명령',1520,-1,['snap',670,83],
 rect(-10.94,-8.87,21.88,17.74,5.55),line('M-6.12-3.16L-2.68 0-6.12 3.16',2.42,w),line('M.34 3.16H5.78',2.42,w),g(dot(3.6,-2.6,1.37,w),0))
icon('Tools',red,'wrench tool call functions mcp plugin extensions actions 도구',1240,-4,['snap',387,119],
 g(path('M9.94-4.86C10.99-.3 7.55 3.28 3.23 2.54L-3 8.9C-6.88 12.67-12.48 6.95-8.78 3.19L-2.56-3.14C-3.39-7.9.93-11.45 5.07-9.94Q6.27-9.44 5.38-8.5L2.43-5.56 3.21-3.25 5.57-2.51 8.58-5.52Q9.62-6.51 9.94-4.86Z')+dot(-5.95,6.04,1.68,w)))
icon('Branch',pink,'git fork workflow split version nodes graph flow 분기',1460,-2,['pop',536,118],
 line('M-5.45-6V6',3.28),line('M-5.45 5C-5.45-1.7 5.8 4 5.8-5.5',3.28),dot(-5.45,-6.85,3.78),dot(-5.45,6.85,3.78),dot(5.8,-6.85,3.78))
icon('Check',mint,'approve accept confirm success done complete task verified yes allow 승인 완료',1120,1,['bell',698,142],
 dot(0,0,10.5),line('M-4.9-.05L-1.38 3.55 5.06-3.49',3.08,w))
icon('Undo',red,'back revert restore rollback discard history changes 되돌리기',1250,-3,['tap',318,111],
 g(line('M-8.9-2.95H.69Q9.24-2.95 9.24 5.5V7',3.78)+line('M-3.06-8.76L-9-2.95-3.06 2.95',3.78)))
icon('Plus',gold,'add new create open start chat expand more 추가',1140,2,['pop',645,103],
 rect(-10,-2.29,20,4.58,2.29),rect(-2.29,-10,4.58,20,2.29))
icon('User',violet,'profile person avatar account member human login 사용자 계정',1360,-2,['pop',450,110],
 dot(0,-5.69,5.22),path('M-9.56 7.33C-9.56 2.98-4.69 1.19 0 1.19S9.56 2.98 9.56 7.33Q9.56 10.37 5.84 10.37H-5.84Q-9.56 10.37-9.56 7.33Z'),g(line('M-1.88-5.65V-5.12M1.88-5.65V-5.12',1.39,ink),0))
icon('More',sky,'ellipsis menu dots typing loading processing thinking options 더보기',1260,0,['pop',503,100],
 dot(-7.71,0,3.04),dot(0,0,3.04),dot(7.71,0,3.04))
import {collection} from './collection.mjs'
rows.push(...collection({blue,sky,mint,pink,red,gold,violet,w,ink,path,line,rect,dot,g,spark,tick}))
import {rewards} from "./rewards.mjs"
rows.push(...rewards({blue,sky,mint,pink,red,gold,violet,w,ink,path,line,rect,dot,g,spark,tick}))
export default rows

// Compression, return stiffness, pivot and minimum contact time.
function control(name,color,keys,ms,tilt,feel,layers,pose){
 rows.push({name,color,keys:'new ui control '+keys,ms,tilt,voice:['pop',540,105],
   feel,svg:layers.join('').replaceAll('@',color),pose})
}
control('Monitor',blue,'desktop screen display web preview computer 모니터 데스크탑',1150,-1,[1.1,367,9,92],[
 line('M0 4V9M-5.2 9H5.2',3.45),
 g(rect(-11,-10.2,22,16.45,4.95)+rect(-7.8,-7,15.6,10.05,2.25,w)),
 g(line('M-2.5-2.9v1.85m5-1.85v1.85',2.1))
],`const nod=curve(0,0,.13,1.55,.35,-1.65,.54,.55,.74,-.16,1,0), r=curve(0,0,.14,-3,.36,6,.6,-2,.87,0,1,0);
const frame=move(0,nod)+around(0,5,rot(r)+scale(1+nod*.043,1-nod*.079));
S(1,frame);S(2,frame+move(1.8*B(.1,.37,.77),0)+around(0,-2,scale(1,1-.93*B(.44,.51,.59))))`)
control('Smartphone',violet,'mobile phone device viewport responsive preview 아이폰 스마트폰 모바일',1250,2,[.96,393,9,86],[
 g(rect(-7.8,-11,15.6,22,4.85)+rect(-4.94,-8.3,9.88,16.6,2.48,w)+rect(-2.42,-9.1,4.84,2.6,1.3)),
 rect(-2.44,4.73,4.88,1.88,.94)
],`const twist=curve(0,0,.13,-9,.37,95,.51,90,.78,-5,.89,1.5,1,0),tuck=B(.08,.25,.42)+B(.53,.66,.82);
pose(-1.45*B(.08,.3,.61),twist,0,-.056*tuck);S(1,move(0,-1.2*B(.13,.35,.64))+around(0,5.67,scale(1-.36*tuck,1+.2*tuck)))`)
control('Expand',violet,'full screen arrows maximize enlarge zoom open resize 확대 전체화면',965,-1,[1.05,415,1,82],[
 line('M2.1-2.1L8.55-8.55M2.45-8.55H8.55V-2.45',3.75),
 line('M-2.1 2.1L-8.55 8.55M-2.45 8.55H-8.55V2.45',3.75)
],`const d=curve(0,0,.15,-1.82,.38,1.48,.58,-.5,.77,.18,1,0);
for(let j=0;j<2;j++){const s=j?-1:1;S(j,move(s*d,-s*d)+around(8.55*s,-8.55*s,scale(1+.115*d)))}`)
control('ArrowRight',blue,'continue next forward navigation approve 다음 오른쪽 화살표',975,0,[.99,432,0,79],[
 line('M-9 0H8.7',4),line('M1.85-7.2L9.1 0 1.85 7.2',4)
],`const head=curve(0,0,.16,-3.65,.39,2.2,.6,-.88,.77,.29,1,0),tail=curve(0,0,.22,-.7,.49,5.75,.7,-.76,.84,.28,1,0);
S(0,move(tail,0)+around(-9,0,scale(1+(head-tail)/17.7,1-.035*head)));
S(1,move(head,0)+around(9.1,0,scale(1+.069*head,1-.047*head)))`)
control('Pause',blue,'media player pause playback hold 일시정지',1100,1,[1.12,374,8,96],[
 dot(0,0,10.63),rect(-4.2,-4.89,3.12,9.78,1.56,w),rect(1.08,-4.89,3.12,9.78,1.56,w)
],`for(let j=0;j<2;j++){const k=j*.105,a=B(.01+k,.2+k,.39+k),b=B(.18+k,.39+k,.61+k),c=B(.39+k,.55+k,.78+k),x=j?2.64:-2.64;
S(j+1,move(0,1.85*a-1.4*b+.38*c)+around(x,0,scale(1+.26*a-.12*b,1-.59*a+.19*b-.08*c)))}`)
control('Enter',mint,'return submit command keyboard shortcut 엔터 리턴',1050,-1,[1.07,396,7,89],[
 line('M9-7.6V-2Q9 2.65 4 2.65H-8.7',3.95),line('M-2.95-3.1L-8.7 2.65-2.95 8.4',3.95)
],`const push=curve(0,0,.16,4.7,.39,-.9,.61,.55,.86,0,1,0),d=curve(0,0,.21,-2.8,.44,1.68,.66,-.59,.84,.14,1,0);
S(0,around(9,2.65,scale(1+d/17.7,1-push/10.25)));S(1,move(-d,0)+around(-8.7,2.65,scale(1+.07*d,1-.04*d)))`)
control('Cursor',pink,'pointer follow mouse collaboration presence 커서 마우스',1090,-3,[1.04,402,-7,85],[
 path('M-9.65-6.8Q-10.75-11.9-6.05-9.7L9.15-2.15Q13.75.3 8.55 1.95L3.25 3.3Q1.6 3.7.84 5.25L-1.15 9.3Q-3.7 13.15-5.45 7.9Z'),
 g(line('M-7.5-6.1l-2.1-2.1M-3.9-7.4v-2.9M-7.55-2.6h-2.8',1.8),0)
],`const aim=B(.01,.17,.38),tap=B(.17,.33,.52),lift=B(.32,.52,.82),m=curve(0,0,.17,2,.32,3.9,.55,-.8,.75,.26,1,0);
S(0,move(m,m)+around(-9,-9,rot(-9*aim+6*lift)+scale(1-.12*tap+.04*lift,1-.24*tap+.065*lift)));
S(1,around(-4,-4,scale(.62+.48*E(.28,.55))),B(.25,.36,.55))`)
