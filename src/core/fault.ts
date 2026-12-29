import {cases,firstIssue} from '../course/faults'
import {digits,readable} from '../rigs/format'
import type {Control,Rig,Values} from '../rigs/types'
import {dayAt} from './study'
import type {Book} from './study'

export type Investigation={
  version:1,skill:string,issue:number,selected:number[],tried:number[],
  recorded:boolean,rounds:number,solution:boolean,diagnosed:boolean,
  test:string,inspected:string,final:number,complete:boolean,run:string
}
export const faultWeek=(at=Date.now())=>Math.floor((dayAt(at)+3)/7)
export const weekLabel=(week:number)=>new Date((week*7-3+.5)*86400000).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
export const faultKey=(key:string)=>'fault:'+key
export const faultRoute=(key:string)=>'/practice/fault?case='+key
export const sample=(skill:string,issue:number=firstIssue[skill]??0):Investigation=>({
  version:1,skill,issue,selected:[],tried:[],recorded:false,rounds:0,solution:false,
  diagnosed:false,test:'',inspected:'',final:-1,complete:false,run:''
})
/** Monday in the learner's local calendar. Pin the chosen skill on first open.
 * Finishing more topics later in the week cannot silently change the setup. */
export function weekly(book:Book,week:number){
  const shelf=Object.values(book).filter(e=>e.independent!==undefined).map(e=>e.skill).sort()
  if(!shelf.length)return null
  const skill=shelf[week%shelf.length]
  return sample(skill,Math.floor(week/shelf.length)%3)
}
export function displaySetting(c:Control,values:Values){
  const v=values[c.key]
  return c.options?.[v]??readable(v,7)+(c.unit?' '+c.unit:'')
}
function separatesReadings(text:string[]){
  return text.length>1&&new Set(text).size===text.length
}
export function investigation(r:Rig,issue:number){
  const [title,brief,keys,changes,why]=cases[r.id]
  const read=(v:Values)=>{
    const metrics=r.solve(v,1).metrics
    return keys.map(k=>{
      const m=metrics.find(x=>x.key===k)
      if(!m||!Number.isFinite(m.value))throw Error('Unusable channel for '+r.id)
      return {...m,text:digits(m.value,m.digits)+(m.unit?' '+m.unit:'')}
    })
  }
  const options=changes.map(([key,value],i)=>{
    const c=r.controls.find(x=>x.key===key)!
    const values=r.normalize({...r.defaults,[key]:value})
    if(values[key]!==value||r.defaults[key]===value)throw Error('Unavailable setting on '+r.id)
    return {i,c,values,output:read(values),name:c.label+' · '+displaySetting(c,values)}
  })
  const target=options[issue]
  // A person can only reason from the digits on the recorder. Do not use
  // invisible floating-point differences to invalidate a sound diagnosis.
  const conflict=(i:number)=>options[i].output.findIndex((m,j)=>m.text!==target.output[j].text)
  const possible=options.filter(a=>conflict(a.i)<0)
  const separates=(key:string)=>{
    const c=r.controls.find(c=>c.key===key)
    return !!c&&separatesReadings(possible.map(p=>displaySetting(c,p.values)))
  }
  const checked=(selected:number[])=>{
    if(!selected.length)return 'Choose at least one possible change.'
    const i=selected.find(idx=>conflict(idx)>=0)
    if(i!==undefined){
      const j=conflict(i),proposal=options[i],m=proposal.output[j]
      return proposal.name+' would give '+m.text+' for '+m.label+'. The log shows '+target.output[j].text+'. Which possibility can you rule out?'
    }
    if(possible.some(p=>!selected.includes(p.i)))return 'Your choices fit both readings. At least one other change fits too. Try the unselected settings before ruling them out.'
    return ''
  }
  return {title,brief,why,reference:read(r.defaults),options,target,possible,separates,checked}
}
export type InvestigationModel=ReturnType<typeof investigation>
export const trialLabels=['A','B','C']

/** One trustworthy reading. Consider all three changes again, even when the
 * original investigation has already ruled one out. A redundant inspection
 * is distinct from a check that resolves two live possibilities. */
export function singleChannel(model:InvestigationModel,keep:0|1){
  const {options,target}=model
  const lost=keep===0?1:0
  const reading=target.output[keep]
  const matches=options.filter(p=>p.output[keep].text===reading.text)
  // The quarter-span and three-quarter-span trials edit the same control.
  const controls=new Map(options.map(p=>[p.c.key,p.c]))
  const choice=(key:string,label:string,values:string[])=>({
    key,label,values,valid:key==='none'?matches.length===1:separatesReadings(values)
  })
  const choices=[
    choice('none','No extra reading',[]),
    choice('recover',model.reference[lost].label,matches.map(p=>p.output[lost].text)),
    ...Array.from(controls.values(),c=>choice('inspect-'+c.key,c.label,matches.map(p=>displaySetting(c,p.values))))
  ]
  function explain(key:string){
    const c=choices.find(c=>c.key===key)
    if(!c)return
    const names=matches.map(p=>trialLabels[p.i]).join(' and ')
    if(matches.length===1){
      const others=options.filter(p=>p.i!==matches[0].i)
      return {
        title:c.valid?'That reading is enough.':'You can stop one step earlier.',
        detail:'Only '+names+' gives '+reading.text+'. '+others.map(p=>trialLabels[p.i]+' gives '+p.output[keep].text).join(' and ')+'.'
      }
    }
    const common=names+' both give '+reading.text+'. '
    if(c.valid)return {
      title:'That separates the trials.',
      detail:common+c.label+' would be '+matches.map((p,i)=>c.values[i]+' in '+trialLabels[p.i]).join(' and ')+'.'
    }
    const suggestion=key==='recover'?'Inspect a setup value directly.':'Look for a quantity these two trials predict differently.'
    const stillSame=key==='none'?'':c.label+' stays at '+c.values[0]+' in both trials. '
    return {title:'The trials still tie.',detail:common+stillSame+suggestion}
  }
  return {reading,matches,choices,explain}
}
