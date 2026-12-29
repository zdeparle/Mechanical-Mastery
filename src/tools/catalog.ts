import type {Tool} from './types'
import {toolIds} from './schema'
import {hits} from '../course/handbook'
import {matchingTools} from './find'

export const converterInfo={
  id:'converter',title:'Unit converter',lesson:'01-01',
  prompt:'What does the same reading look like on another scale?',
  search:'measurements units conversion inches feet pressure area SI US customary length mm psi MPa lbf newtons temperature degrees'
}
export type Listing=Pick<Tool,'id'|'title'|'prompt'|'lesson'|'search'>
export function onlyMatches(tools:Listing[],q:string){
  const found=new Set<string>(matchingTools(q).map(t=>t.id))
  return tools.filter(t=>found.has(t.id)||hits([t.id,t.title,t.prompt,t.search,t.lesson].join(' '),q))
}
const simple=new Set<string>(['beam','stress','torsion','projectile-calc'])
export async function openTool(id:string){
  if(!toolIds.some(k=>k===id)||id==='converter')return
  const tools=simple.has(id)?(await import('./mechanics')).mechanics:(await import('./thermal')).thermal
  return tools.find(t=>t.id===id)
}
export async function allTools(){
  const [mech,heat]=await Promise.all([import('./mechanics'),import('./thermal')])
  const all=[...mech.mechanics,...heat.thermal]
  return toolIds.slice(1).map(id=>all.find(t=>t.id===id)!)
}
export const toolPath=(id:string,mode?:string)=>'/tools/'+id+(mode?'?case='+encodeURIComponent(mode):'')
export function converterPath(unit:string){
  const query=new URLSearchParams({unit}).toString().replaceAll('+','%20').replaceAll('*','%2A')
  return '/tools/converter'+(unit?'?'+query:'')
}
