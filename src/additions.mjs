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
 g(line('M7.68-3.36A8.36 8.36 0 1 0 7.9 2.85',3.7)+line('M8.43-8.42V-2.21H2.17',3.7)))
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
export default rows
