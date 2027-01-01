// The assembly and the duty are part of the key. Re-run the model for that
// edition on read. Imported files never supply a computed result or a score.
export const article=/^AX-(10|12|14)-(20|25)-(L|H)$/
export type Forecast={reason:string,force:string,estimate:string,help:boolean}
export type First=Forecast&{skipped:boolean}
export type Design={alternative:string,basis:string,experiment:string}
export type Assessment={point:''|'within'|'outside'|'overlap',model:''|'consistent'|'gap',plan:''|'measure'|'modify'|'extend',reason:string}
export type Verdict=Assessment&{skipped:boolean}
export type Defense={objection:string,action:string,limits:string}

const row=/^coursework:capstone([12]):14:design-ax1-(AX-(?:10|12|14)-(?:20|25)-(?:L|H))-(rough|method|first|design|carry|judge|verdict|defense)$/
export const currentArticle='coursework:capstone1:14:design-ax1-selection'
export const isArticle=(id:unknown):id is string=>typeof id==='string'&&article.test(id)
function parse(key:string){
  const m=row.exec(key)
  if(!m)return
  if(m[1]==='1'&&['judge','verdict','defense'].includes(m[3]))return
  if(m[1]==='2'&&['design','carry'].includes(m[3]))return
  return {id:m[2],part:m[3]}
}
export function fixedAssembly(key:string){
  if(!key.includes(':design-ax1-'))return false
  const r=parse(key)
  return !!r&&['first','method','carry','verdict'].includes(r.part)
}
export function validAssembly(key:string,value:unknown){
  if(key===currentArticle)return value===null||isArticle(value)
  const r=parse(key)
  if(value===null)return !!r&&!fixedAssembly(key)
  if(r?.part==='method')return value===true
  if(!r||!value||Array.isArray(value)||typeof value!=='object')return false
  const v=value as Record<string,unknown>
  const size=Object.keys(v).length
  const field=(key:string,n:number)=>typeof v[key]==='string'&&v[key].length<=n
  const hasText=(key:string)=>typeof v[key]==='string'&&!!v[key].trim()
  if(r.part==='rough'||r.part==='first'){
    if(!field('reason',1200)||!field('force',36)||!field('estimate',36)||typeof v.help!=='boolean')return false
    return r.part==='rough'?size===4:size===5&&typeof v.skipped==='boolean'&&
      (v.skipped||(hasText('reason')&&hasText('force')&&hasText('estimate')))
  }
  if(r.part==='design'||r.part==='carry'){
    if(size!==3||!(v.alternative===''||isArticle(v.alternative)&&v.alternative!==r.id)||
       !field('basis',2000)||!field('experiment',1500))return false
    return r.part==='design'||!!v.alternative&&hasText('basis')&&hasText('experiment')
  }
  if(r.part==='judge'||r.part==='verdict'){
    if(!field('point',9)||!['','within','outside','overlap'].includes(String(v.point))||
      !field('model',10)||!['','consistent','gap'].includes(String(v.model))||
      !field('plan',7)||!['','measure','modify','extend'].includes(String(v.plan))||!field('reason',1800))return false
    return r.part==='judge'?size===4:size===5&&typeof v.skipped==='boolean'&&
      (v.skipped||!!v.point&&!!v.model&&!!v.plan&&hasText('reason'))
  }
  return r.part==='defense'&&size===3&&field('objection',1500)&&field('action',1800)&&field('limits',1800)
}
