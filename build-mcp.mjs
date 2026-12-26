import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {notice} from './src/license.js'
import {samples, playSound} from './src/sound.js'
import {punch} from './src/detail.js'
await build({
  entryPoints:['src/mcp.js'],bundle:true,platform:'node',format:'cjs',target:'node22',minify:true,
  define:{punchSource:JSON.stringify(punch.toString()),playSoundSource:JSON.stringify(playSound.toString()),samplesSource:JSON.stringify(samples.toString())},
  banner:{js:notice},footer:{js:'/*! Third-party notices\n'+readFileSync('THIRD-PARTY.txt','utf8').replaceAll('*/','* /')+'\n*/'},
  legalComments:'inline',outfile:'jelly-mcp.cjs'
})
