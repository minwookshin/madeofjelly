import {readFileSync as read} from 'node:fs'
import assert from 'node:assert/strict'
const names=JSON.parse(read('names.json'))
const license=read('LICENSE','utf8').trim()
for(const name of names){
 for(const file of ['svg/Jelly'+name+'.svg','source/Jelly'+name+'.jsx','icons/Jelly'+name+'.js'])assert(read(file,'utf8').includes(license),file)
 assert(read('index.js','utf8').includes('Jelly'+name+' '))
}
console.log(names.length,'icons verified')
const components=JSON.parse(read('ui-names.json'))
assert.equal(new Set(components).size,50)
for(const name of components){
 for(const file of ['source/ui/'+name+'.tsx','ui/'+name+'.js'])assert(read(file,'utf8').includes(license),file)
 assert(read('ui/'+name+'.d.ts','utf8').includes(name),name)
 assert(read('ui/index.js','utf8').includes('export { '+name+' }'),name)
}
console.log(components.length,'components verified')
