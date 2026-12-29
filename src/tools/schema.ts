import {keys} from './keys.js'

/** A calculator draft holds user input, not generated results. Keep the
 * formula library out of the workspace transport and the initial bundle. */
export const toolIds=['converter','beam','stress','torsion','gas','process','pipe','heat','projectile-calc'] as const
export const isTool=(s:string)=>toolIds.some(k=>k===s)
export type Entered={text:string,unit:string}
export type ToolDraft={
  version:1
  values:Record<string,Entered>
  display:Record<string,string>
  baseline:Record<string,number>|null
  example:number|null
}
function dict(v:unknown):v is Record<string,unknown>{
  return !!v&&typeof v==='object'&&!Array.isArray(v)
}
function text(v:unknown,size:number){
  return typeof v==='string'&&v.length<=size
}
function fields(v:unknown,names:string[],check:(x:unknown)=>boolean){
  return dict(v)&&Object.keys(v).length===names.length&&names.every(k=>Object.hasOwn(v,k)&&check(v[k]))
}
function entry(x:unknown){
  return dict(x)&&Object.keys(x).length===2&&text(x.unit,60)&&text(x.text,100)
}
export function validToolDraft(path:string,v:unknown):v is ToolDraft{
  if(!Object.hasOwn(keys,path)||!dict(v)||v.version!==1||Object.keys(v).length!==5)return false
  const [input,output,limit]=keys[path]
  if(v.example!==null&&(!Number.isSafeInteger(v.example)||Number(v.example)<0||Number(v.example)>=limit))return false
  const inputs=input.split(' ')
  if(!fields(v.values,inputs,entry)||!dict(v.display))return false
  const allowed=new Set([...inputs.map(s=>'i.'+s),...output.split(' ').map(s=>'o.'+s)])
  if(!Object.entries(v.display).every(([k,u])=>allowed.has(k)&&text(u,60)))return false
  return v.baseline===null||fields(v.baseline,inputs,x=>typeof x==='number'&&Number.isFinite(x))
}
