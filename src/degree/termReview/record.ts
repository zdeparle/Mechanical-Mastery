import type {Vault} from '../../core/vault'
import {answerText,available,blankStage,helped,marks,type StageWork,type WritingReview} from '../cases/record'
import type {DesignReview,Phase,Publication,ReviewRow,Round} from './design'

type Book=Pick<Vault,'entry'>
type Letter=Phase|'plan'|'rubric'|'extension'
type First=NonNullable<StageWork['first']>
export const reviewUrl=(term:number)=>'/courses/term-'+term+'/design'
export const copyPath=(live:Publication,row:ReviewRow)=>reviewUrl(live.term)+(row===live?'':'?edition='+row.edition)
export const key=(r:ReviewRow,part:Letter)=>{
  const last=part==='first'?'a'+r.first:part==='revision'?'b'+r.revision:part
  return 'termreview:'+r.term+':'+r.edition+':'+last
}
export const guides=(db:Book,slot:string)=>!!db.entry(slot+'-help')?.value||!!db.entry(slot+'-open')?.value
const checked=(db:Book,slot:string)=>!!db.entry(slot+'-first')?.value||!!db.entry<StageWork>(slot)?.value?.first
const open=(db:Book,slot:string)=>checked(db,slot)||!!db.entry(slot+'-open')?.value||!!db.entry<StageWork>(slot)?.value?.viewed

// Keep the original submission separate from a draft on another device.
// A received answer is evaluated against its own version. A later edit is
// never relabeled as the original response.
export function readWork(db:Book,row:ReviewRow,part:Phase,stage:Round):StageWork{
  const slot=key(row,part)
  const saved=db.entry<StageWork>(slot)?.value
  const work=saved??blankStage(row[part])
  const viewed=work.viewed||!!db.entry(slot+'-open')?.value
  const copy=db.entry<First>(slot+'-first')?.value??work.first
  if(!copy)return {...work,viewed}
  const original={...copy,correct:marks(stage,copy.entries).filter(m=>m.state==='correct').length}
  if(work.tries)return {...work,first:original,viewed}
  return {...work,first:original,viewed,tries:1,last:copy.entries,
    entries:saved?work.entries:copy.entries,argument:saved?work.argument:copy.argument}
}

export function storeWork(db:Book&Pick<Vault,'put'>,row:ReviewRow,part:Phase,v:StageWork){
  const slot=key(row,part)
  const retain=(suffix:string,value:unknown)=>{
    if(!db.entry(slot+suffix))db.put(slot+suffix,value)
  }
  if(helped(v))retain('-help',true)
  if(v.viewed)retain('-open',true)
  if(v.first)retain('-first',v.first)
  db.put(slot,v)
}

export function history(db:Book,live:Publication,requested?:string|null){
  function inspect(row:ReviewRow){
    const a=key(row,'first'),b=key(row,'revision')
    const startedB=open(db,a)
    const both=startedB&&open(db,b)
    const areas:[string,string][]=[[key(row,'plan'),'plan']]
    function stage(slot:string,anchor:string){
      for(const s of ['','-first','-help','-open'])areas.push([slot+s,anchor])
    }
    stage(a,'main')
    if(startedB)stage(b,'transfer')
    if(both)areas.push([key(row,'rubric'),'rubric'],[key(row,'extension'),'extension'])
    let at=-1,anchor=''
    for(const [slot,where] of areas){
      const entry=db.entry(slot)
      if(entry?.value&&entry.at>=at){at=entry.at;anchor=where}
    }
    const count=Number(checked(db,a))+Number(startedB&&checked(db,b))
    const path=copyPath(live,row)
    return {row,at,count,path,returnTo:path+(anchor?'#'+anchor:''),startedB,both}
  }
  const current=inspect(live)
  const saved=live.previous?.map(inspect).filter(c=>c.at>=0||c.row.edition===requested)??[]
  const choices=[current,...saved]
  const recent=choices.reduce((a,b)=>a.at>=b.at?a:b)
  const active=choices.find(e=>e.row.edition===requested)??recent
  const oldHelp=choices.some(e=>e!==active&&(e.startedB||guides(db,key(e.row,'first'))))
  return {active,recent,others:choices.filter(e=>e!==active),oldHelp}
}

export function report(row:ReviewRow,p:DesignReview,plan:string,a:StageWork,b:StageWork,review:WritingReview,extension:string){
  const text=[p.title,'Term '+row.term+' · '+reviewUrl(row.term)+'?edition='+row.edition,'',p.lead,...p.givens,p.model??'','My plan',plan]
  for(const part of ['first','revision'] as const){
    if(part==='revision'&&!available(a))break
    const w=part==='first'?a:b
    const stage=p[part]
    text.push('',part==='first'?'A. Original decision':'B. Changed conditions',stage.brief,stage.math??'')
    const plate=p.drawings?.[part==='first'?'a':'b']
    if(plate)text.push(plate.name,plate.description)
    for(const [i,q] of stage.tasks.entries()){
      text.push((i+1)+'. '+q.prompt)
      if(q.math)text.push(q.math)
      if(q.kind==='number')text.push(q.label+' ('+q.unit+')')
      if(w.first)text.push('First check · '+answerText(q,w.first.entries[i]))
      if(w.tries>1)text.push('Latest check · '+answerText(q,w.last[i]))
      if(!w.first||w.entries[i]!==w.last[i])text.push('Draft · '+answerText(q,w.entries[i]))
    }
    if(w.first)text.push('First check · '+w.first.correct+' of '+stage.tasks.length+
      (w.first.guided?' with help':' without help'),stage.defend,'First recommendation',w.first.argument)
    else if(w.viewed)text.push('Solution viewed before a check')
    if(w.first?.argument!==w.argument)text.push('Current recommendation',w.argument)
  }
  if(available(a)&&available(b)){
    if(review.opened)text.push('','My review',...p.rubric.map((s,i)=>(review.checked[i]?'[x] ':'[ ] ')+s),review.reflection)
    text.push('',p.extension,extension)
  }
  return text.join('\n')+'\n'
}
