import {parseQuantity} from '../../bank/units'
import {studyNumber,workbookKey} from '../mark'
import {requirements,type Build,type RequirementId} from './brief'

export type Claim=''|'supported'|'open'|'failed'|'missing'
export const claims:Record<Claim,string>={'':'Undecided',supported:'Supported',open:'Open',failed:'Failed',missing:'Missing evidence'}
export type Evidence={
  source:string,condition:string,value:string,second:string,bound:string,extra:string,coverage:''|'yes'|'no',
  claim:Claim,reason:string,next:string
}
export type Defense={recommendation:string,objection:string,reply:string,action:string}
export type Decision={version:string,decision:string,basis:string,next:string,tags:string}
export const noEvidence:Evidence={source:'',condition:'',value:'',second:'',bound:'',extra:'',coverage:'',claim:'',reason:'',next:''}
export const noDefense:Defense={recommendation:'',objection:'',reply:'',action:''}
export const noDecision:Decision={version:'',decision:'',basis:'',next:'',tags:'0000000'}
export const decisionKey=(course:string,id:string)=>workbookKey(course,id,'design-log')
export const evidenceKey=(build:Build,id:RequirementId|'review')=>workbookKey('capstone2','14','design-'+build+'-'+id)
export const hasDecision=(r:Decision)=>!!(r.decision.trim()||r.basis.trim()||r.next.trim()||r.version.trim()||r.tags.includes('1'))
export const hasEvidence=(r:Evidence)=>Object.values(r).some(v=>v.trim())

type Field='value'|'second'|'bound'|'extra'
type Input=[Field,string,string]
export const fields:Record<RequirementId,Input[]>={
  R1:[['value','Nominal pitch in X','mm'],['second','Nominal pitch in Y','mm']],
  R2:[['value','Signed X error','µm'],['bound','Symmetric error bound','µm']],
  R3:[['value','Travel during exposure','µm'],['bound','Symmetric travel bound','µm']],
  R4:[['value','Time to park','s'],['second','Time to verified file','s'],['bound','Common bound on each elapsed time','s']],
  R5:[['value','Observed rise','K'],['bound','Symmetric reading bound','K'],['extra','Extra possible missed peak','K']],
  R6:[['value','Marks identified unaided out of 12','']],
  R7:[['value','Distinct, correctly linked acceptances by the end of the designated 54 min block','']]
}
type Result={kind:'empty'|'invalid'|'within'|'outside'|'overlap',detail:string,margin?:number,low?:number,high?:number}
const missing:Result={kind:'empty',detail:'Enter all the comparison values. Use zero only for a known zero contribution.'}
const invalid=(detail:string):Result=>({kind:'invalid',detail})
const fmt=(n:number)=>studyNumber(n,10)
const finite=(x:number)=>Number.isFinite(x)&&Math.abs(x)<1e100
function difference(limit:number,value:number){
  const delta=limit-value
  return Math.abs(delta)<=8*Number.EPSILON*Math.max(limit,Math.abs(value))?0:delta
}
function ceiling(low:number,high:number,limit:number,unit:string):Result{
  const margin=difference(limit,high)
  const kind=margin>=0?'within':difference(limit,low)<0?'outside':'overlap'
  return {kind,low,high,margin,detail:'Supported interval '+fmt(low)+' to '+fmt(high)+' '+unit+'. Guarded margin '+fmt(margin)+' '+unit+'.'}
}
/** One observation is not evidence for a whole matrix. The project decision
 * remains the author's. Never infer it from the number of filled fields. */
export function compare(id:RequirementId,e:Evidence):Result{
  const numbers={value:0,second:0,bound:0,extra:0}
  const absent=new Set<Field>()
  for(const [key,label,unit] of fields[id]){
    if(id==='R4'&&key==='second'&&e.coverage==='yes')continue
    const value=(id==='R4'&&key==='value'&&e.coverage==='yes'?e.extra:e[key]).trim()
    if(!value){absent.add(key);continue}
    if(!unit){
      const count=Number(value)
      if(!/^\d+$/.test(value)||!Number.isSafeInteger(count)||id==='R6'&&count>12)
        return invalid(id==='R6'?'Enter an integer from 0 to 12.':'Enter a nonnegative whole count of accepted sheets.')
      numbers[key]=count
      continue
    }
    // In R5 the quantity is a temperature *difference*, expressed in K.
    const parsed=parseQuantity(value,id==='R5'?'ΔK':unit)
    if('error' in parsed)return invalid((id==='R4'&&key==='value'&&e.coverage==='yes'?'Time to both events':label)+'. '+parsed.error)
    if(!finite(parsed.value))return invalid('Check the magnitude of '+label.toLowerCase()+'.')
    if(parsed.value<0&&(id!=='R2'||key!=='value'))return invalid(label+' cannot be negative.')
    if(id==='R1'&&parsed.value<=0)return invalid('Both nominal pitches must be positive.')
    numbers[key]=parsed.value
  }
  const {value:v,second:y,bound:b,extra}=numbers
  // A single counterexample can defeat a requirement even when the full
  // margin is unknown. Never substitute zero for an unreported observation.
  if(absent.size){
    if(id==='R1'){
      if(e.coverage==='no')return {kind:'outside',detail:'The field is incomplete. Pitch alone cannot restore coverage.'}
      const xMissing=absent.has('value')
      const pitch=xMissing?y:v
      if(absent.size===1&&difference(.1,pitch)<0)
        return {kind:'outside',detail:(xMissing?'Y':'X')+' pitch '+fmt(pitch)+' mm exceeds 0.100 mm on its own.'}
    }
    if(id==='R4'&&e.coverage!=='yes'&&!absent.has('bound')&&absent.size===1){
      const fileOnly=absent.has('value')
      const low=(fileOnly?y:v)-b
      if(difference(18,low)<0)return {kind:'outside',low,detail:(fileOnly?'File verification':'Parking')+' took at least '+fmt(low)+' s. Both events had to finish within 18 s.'}
    }
    if(id==='R5'&&absent.size===1&&absent.has('extra')&&difference(2,v-b)<0)
      return {kind:'outside',low:v-b,detail:'The rise was at least '+fmt(v-b)+' K. A missed peak could only make it higher.'}
    return missing
  }
  switch(id){
    case 'R1':{
      const margin=difference(.1,Math.max(v,y))
      const detail='Larger pitch '+fmt(Math.max(v,y))+' mm. Pitch margin '+fmt(margin)+' mm.'
      if(margin<0||e.coverage==='no')return {kind:'outside',margin,detail:detail+(e.coverage==='no'?' The field is incomplete.':'')}
      if(e.coverage!=='yes')return {kind:'overlap',margin,detail:detail+' Complete coverage is still unverified.'}
      return {kind:'within',margin,detail:detail+' You recorded complete coverage.'}
    }
    case 'R2':return ceiling(Math.max(0,Math.abs(v)-b),Math.abs(v)+b,80,'µm')
    case 'R3':return ceiling(Math.max(0,v-b),v+b,25,'µm')
    case 'R4':return ceiling(Math.max(0,Math.max(v,y)-b),Math.max(v,y)+b,18,'s')
    case 'R5':return ceiling(Math.max(0,v-b),v+b+extra,2,'K')
    case 'R6':return {kind:v===12?'within':'outside',margin:v-12,detail:v+' of 12 marks identified unaided. '+(12-v)+' missed.'}
    case 'R7':return {kind:v>=36?'within':'outside',margin:v-36,detail:v+' accepted by the deadline. Margin '+fmt(v-36)+' sheets.'}
  }
}

export const outcome={empty:'No comparison yet',invalid:'Check the input',within:'Within this limit',outside:'Outside this limit',overlap:'Unresolved'}
export function checkClaim(id:RequirementId,r:Evidence){
  const comparison=compare(id,r)
  if(!r.claim)return 'Choose a disposition for this requirement.'
  if(comparison.kind==='invalid')return 'Correct the observation before deciding. '+comparison.detail
  if(comparison.kind==='outside'&&(r.claim==='open'||r.claim==='missing'))
    return 'The observation is outside the limit. If this condition applies, record a failure. Otherwise check the source and the condition.'
  if(!r.reason.trim())return 'Explain the scope and limits of the evidence.'
  if(r.claim==='missing')return r.next.trim()?'':'Identify the record you need.'
  if(!r.source.trim()||!r.condition.trim())return 'Identify the source and operating condition.'
  if(r.claim==='supported'&&comparison.kind!=='within')return 'The entered observation does not support a pass. Check the values or keep this requirement open.'
  if(r.claim==='failed'&&comparison.kind!=='outside')return 'Cite a definite failure and enter the observation that establishes it.'
  if(r.claim!=='supported'&&!r.next.trim())return 'Specify the next investigation.'
  return ''
}
export function auditBoard(rows:Record<RequirementId,Evidence>){
  const entries=requirements.map(({id})=>({id,claim:rows[id].claim,issue:checkClaim(id,rows[id])}))
  const count=(s:Claim)=>entries.filter(e=>!e.issue&&e.claim===s).length
  return {entries,supported:count('supported'),failed:count('failed'),open:count('open')+count('missing'),unfinished:entries.filter(e=>e.issue).length}
}
