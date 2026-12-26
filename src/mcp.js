import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {z} from 'zod'
import {format} from './formats.js'
import data from './data.json'
const {catalog,engines}=data
const server=new McpServer({name:'jelly',version:'0.2.0'})
const text=(text)=>({content:[{type:'text',text}]})
const annotations={readOnlyHint:true,destructiveHint:false,openWorldHint:false}
server.registerTool('search_icons',{description:'Find local Jelly animated icons by name or English keywords. Empty query lists all 100.',inputSchema:{query:z.string().max(160).default('')},annotations},({query})=>{
 const terms=query.toLowerCase().trim().split(/\s+/)
 return text(catalog.filter(e=>terms.every(t=>['new','ai'].includes(t)?e.keys.split(' ').includes(t):(e.name+' '+e.keys).toLowerCase().includes(t))).map(e=>e.name+' · '+e.keys+(e.toggle?' · toggle':'')).join('\n')||'No matches. Try a single word or list all icons.')
})
server.registerTool('get_icon',{description:'Return independent Jelly source. React uses JSX inside the existing button. Manual trigger exposes ref.play(). SVG is static. HTML includes a button. Does not edit files.',annotations,inputSchema:{name:z.string().min(1).max(50),format:z.enum(['react','html','svg']).default('react'),size:z.number().int().min(12).max(256).default(24),color:z.string().regex(/^#[a-fA-F0-9]{6}$/).optional(),speed:z.number().min(.5).max(2).default(1),cutout:z.boolean().default(false).describe('Cut white accents out of the artwork'),sound:z.enum(['off','soft','crisp']).default('off').describe('React or HTML click and manual only'),trigger:z.enum(['click','hover','manual']).default('click')}},args=>{
 const e=catalog.find(e=>e.name.toLowerCase()===args.name.toLowerCase())
 if(!e)return {...text('Unknown icon. Use search_icons.'),isError:true}
 const item={...args,name:e.name,color:args.color?.toUpperCase()||e.color}
 const svg=e.svg.replaceAll(e.color,item.color).replace(/(width|height)="64"/g,'$1="'+args.size+'"')
 if(item.cutout&&e.cutSvg)item.cutSvg=e.cutSvg.replaceAll(e.color,item.color).replace(/(width|height)="64"/g,'$1="'+args.size+'"')
 return text(format(item,args.format,engines,svg))
})
server.connect(new StdioServerTransport()).catch(err=>{console.error(err);process.exitCode=1})
