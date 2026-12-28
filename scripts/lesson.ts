import {mkdir,writeFile} from 'node:fs/promises'
import {skills,skillFor} from '../src/course/catalog'
import {edition} from './edition'

const id=process.argv[2]
if(!id||id!=='--all'&&!skillFor(id))throw Error('Choose a lesson, for example npm run lesson -- 06-03 or npm run lesson -- --all.')
const ids=id==='--all'?skills.map(s=>s.id):[id]
await mkdir('.cache/editions',{recursive:true})
for(const key of ids){
  const data=await edition(key)
  const output='.cache/editions/'+key+'.json'
  await writeFile(output,JSON.stringify(data,null,2)+'\n')
  console.log([data.id,data.title,data.revision,data.approval.status,output].join(' · '))
}
