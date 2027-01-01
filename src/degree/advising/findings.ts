import type {Vault} from '../../core/vault'
import {findCourse,href} from '../catalog'
import {readiness} from '../readiness'
import {byWeek} from '../recall/queue'
import {elapsed,roundPath,trail} from '../recall/record'
import {descriptions,entryKey,entryLink,outcome,report,type Response} from '../entry/record'
import {questionKey} from '../connections/record'
import {practiceEntry} from '../first'
import {evaluate,problemKey} from '../mark'
import {formulaKey,type Response as FormulaAnswer} from '../algebra/record'
import {deriveAt} from '../derivations'
import {dayAt} from '../../core/study'
import {papers} from '../papers'
import {resolvePaper,resultFor} from '../paper'
import {paperName} from '../record/plan'
import type {CourseRecord,WeeklyRecord} from '../record/track'
import {methods} from './transfer/catalog'
import {hasPractice,practicePath,progress,type Evidence} from './transfer/record'

type Book=Pick<Vault,'entry'|'get'>
export type Action={action:string,path:string,reason:string}
export type Finding=Action&{
  source:'exam'|'recall'|'pair'|'entry'|'set'|'formula'|'transfer'
  /** An issued item, never a student's attempt ID. Two methods can have the same lesson URL. */
  key:string
  /** A later check can take the lead without settling this particular method. */
  earlier?:boolean
  at:number
  week:string
  important:boolean
  uncertain?:boolean
  pairTime?:number
  label:string
  again?:{label:string,path:string}
  /** A self-check on the original problem never counts as a fresh test. */
  repeatDay?:number
}
export type ReturnMark={objective:string,a?:string,b?:string}
export type Sample={
  title:string,stage:string,first:string,second?:string,source:string,url:string,link:string,attempted:boolean
  recheck?:{from:number,due:number,week:string,key:string}
}
export type Findings={
  items:Finding[],samples:Sample[],missing:boolean,continuation?:(Action&{at:number})
  assessedAt?:Record<string,number>
  entryAt?:number
  recovered?:Set<string>
  methods?:Evidence[]
  returns?:Record<string,ReturnMark>
}
const recent=(row:WeeklyRecord,at:number)=>row.set.items.some(item=>item.at>at&&item.tried)
const revisit=(r:WeeklyRecord)=>({action:'Revisit week '+r.row.id,path:r.path})
const again=(r:WeeklyRecord)=>{
  const q=r.set.items.find(q=>!q.tried&&!q.usedHelp&&!q.editing)
  return q?{label:'Try problem '+q.number+' from this week',path:q.path}:undefined
}

/** A display hint is never used as an answer key. Grade only a submitted
 * paper with its own published edition. One result cannot certify a week. */
async function exams(r:CourseRecord,found:Findings){
  // An unanswered item gives no evidence. Compare attempts at the same
  // issued question only. A different paper can test a different method
  // in the very same week. Never open the alternate form to find out.
  const covered=new Set<string>()
  const checked=new Set<string>()
  const assessed:Record<string,number>={}
  found.assessedAt=assessed
  for(const s of r.finished){
    const group=s.form.split('-')[0]
    const paper=s.form+'-'+s.edition
    if(covered.has(paper)||!s.finished||s.course!==r.c.id)continue
    const publication=resolvePaper(papers,r.c.id,s.form,s.id,s)
    if(!publication){found.missing=true;continue}
    const exam=await publication.read()
    const {marks,right}=resultFor(s,exam)
    if(s===r.finished[0]&&right===marks.length&&marks.every(m=>!m.uncertain)){
      const second=group==='mid'
      const row=r.rows.find(row=>row.row.id===(second?'08':'14'))
      const transfer=row?.pair
      const next=row&&again(row)
      if(row&&(second||transfer&&transfer.checked<2||next)){
        found.continuation={at:s.finished,
          action:second?'Continue to week 08':transfer&&transfer.checked<2?'Try the two-part problem':'Try a week 14 problem',
          path:second?row.path:transfer&&transfer.checked<2?transfer.path:next!.path,
          reason:'You answered all '+right+' questions correctly on '+paperName(s.form)+'. '+
            (second?'Try the first lesson after the midterm.':'Test the same ideas in a different setting before drawing conclusions about the whole course.')}
      }
    }
    for(const [i,m] of marks.entries()){
      if(m.mark.state!=='miss'&&m.mark.state!=='correct')continue
      const key='exam-'+paper+'-'+(i+1)
      if(checked.has(key))continue
      checked.add(key)
      if(m.correct&&!m.uncertain)continue
      const row=r.rows.find(a=>a.row.id===m.week)
      if(!row)continue
      const action=revisit(row)
      const reason=m.surprise?'You chose “Certain” for an incorrect answer. Write down the assumption you relied on before calculating again.':
        m.uncertain?'You got this right and marked it as a guess. Explain how you would choose the model without seeing the answer.':
        'You missed this question. Compare your setup with the worked examples, then try a different problem from the same week.'
      const earlier=recent(row,s.finished)||(assessed[m.week]??-1)>s.finished
      found.items.push({...action,key,earlier,week:m.week,at:s.finished,source:'exam',important:m.surprise,uncertain:m.uncertain,
        label:paperName(s.form)+' · Question '+(i+1)+(publication.current?'':' · Earlier edition')+' · '+row.row.title,
        reason,again:{label:'Review submitted papers',path:href(r.c.id)+'#exams'}})
    }
    for(const m of marks)if(m.mark.state==='miss'||m.mark.state==='correct')assessed[m.week]??=s.finished
    if(marks.every((_,i)=>checked.has('exam-'+paper+'-'+(i+1))))covered.add(paper)
  }
}
async function returns(db:Book,r:CourseRecord,found:Findings){
  const latest=r.rows.flatMap(row=>{
    const topic=byWeek.get(row.row)
    if(!topic)return []
    const rounds=trail(db,topic)
    return rounds.some(q=>q.answer)?[{row,topic,rounds}]:[]
  })
  if(!latest.length)return
  const bank=await latest[0].topic.set.read()
  found.returns={}
  for(const {row,topic,rounds} of latest){
    const published=bank.find(q=>q.week===topic.week&&q.anchor===topic.anchor)
    if(!published){found.missing=true;continue}
    const marks:ReturnMark={objective:published.objective}
    found.returns[topic.week]=marks
    let latestMiss:Finding|undefined
    for(const round of rounds){
      const {variant,answer:reply,opened,from}=round
      if(!reply||!opened)continue
      const result=outcome(published.checks[variant==='a'?0:1],reply.value)
      const ordered=opened.at>from&&reply.at>=opened.at&&(variant==='a'||rounds[0].answer?.at===from)
      marks[variant]=descriptions[result]+' · '+(ordered?'First opened '+elapsed(from,opened.at).toLowerCase():'Timing unclear')
      if(result==='correct'&&ordered){
        const anchor=row.set.items[topic.anchor-1]
        if(anchor&&opened.at>anchor.at)found.recovered?.add(problemKey(row.row,topic.anchor-1))
        latestMiss=undefined
      }
      // Skipping a second check or receiving an inconsistent opening record
      // can never make the first missed return disappear.
      if(result!=='miss'&&result!=='uncertain'&&result!=='guided')continue
      const strong=result==='miss'&&reply.value.confidence==='sure'
      const reason=strong?'You felt sure on this return and missed it.':
        result==='miss'?'This return was incorrect.':
        result==='guided'?'You answered correctly with a hint.':'You got it right and marked it unsure.'
      latestMiss={...revisit(row),key:'recall-'+topic.edition+'-'+variant,earlier:recent(row,reply.at),
        week:row.row.id,source:'recall',important:strong,at:reply.at,
        label:'Practice from memory · Week '+row.row.id+(variant==='a'?' · First return':' · Second return')+' · '+row.row.title,
        reason:reason+' '+published.objective,
        again:{path:roundPath(round,r.c.id),label:'Review this return'}}
    }
    if(latestMiss)found.items.push(latestMiss)
  }
}

async function pairs(db:Book,r:CourseRecord,found:Findings){
  for(const link of r.connected){
    if(!link.items.some(q=>q.tried&&!q.editing))continue
    const source=link.row
    const pair=await source.read()
    for(const index of [0,1] as const){
      const item=link.items[index]
      if(!item.tried||item.editing)continue
      const checked=practiceEntry(db,questionKey(source,index===0?1:2))?.value
      const task=index===0?pair.recall:pair.apply
      if(!checked||evaluate(task,checked.submitted).state!=='miss')continue
      const subject=index===0?source.from:source.to
      const week=index===0?source.before:source.after
      const title=findCourse(subject)!.title
      const location=href(subject,week)
      const target=r.rows.find(row=>row.row.id===source.after)!
      found.items.push({source:'pair',key:questionKey(source,index===0?1:2),earlier:recent(target,item.at),
        week:source.after,important:false,at:item.at,pairTime:link.at,
        label:source.title+' · Problem '+(index+1),action:'Review '+title+' · Week '+week,path:location,
        reason:index===0?'The earlier calculation was incorrect. Try the method in its original setting, then return to this machine.':
          'The application was incorrect. Trace what changed in the second problem before choosing the governing equation.',
        again:{path:link.path+'#problem-'+(index+1),label:'Return to problem '+(index+1)}})
      // If both need work, use the time of each answer. Ties keep the prerequisite first.
    }
  }
}
async function entry(db:Book,r:CourseRecord,found:Findings){
  const set=readiness.find(s=>s.course===r.c.id)
  if(!set)return
  const items=await set.read()
  for(const [i,item] of items.entries()){
    const answer=(stage:'initial'|'followup')=>{
      const response=db.entry<Response>(entryKey(set,i,stage,'answer'))
      const hint=db.entry<boolean>(entryKey(set,i,stage,'hint'))
      // A hint can arrive out of order from another device. A hint opened
      // after commitment can never rewrite an independent response.
      return response?.value&&hint?.value&&hint.at<=response.at?
        {...response,value:{...response.value,helped:true}}:response
    }
    const initial=answer('initial')
    const other=initial?.value?answer('followup'):undefined
    const check=report(item,initial?.value??undefined,other?.value??undefined)
    const stage=other?.value?'followup':'initial'
    const link=entryLink(r.c.id,i,stage)
    const key='entry-'+set.skills[i].edition
    const repaired=other?.value&&initial?.value&&other.at>=initial.at&&check.followup==='correct'&&
      ['miss','guided','uncertain'].includes(check.initial)
    found.samples.push({title:item.skill,first:descriptions[check.initial],
      second:other?.value?descriptions[check.followup]:undefined,stage,
      recheck:repaired?{from:other.at,due:dayAt(other.at)+3,week:'01',key}:undefined,
      source:item.repair.title,url:item.repair.url,link,attempted:!!initial?.value&&!initial.value.skipped})
    // Passing over the second question contributes no evidence about the first.
    const firstStillApplies=!!other?.value&&(['skip','invalid'].includes(check.followup)||other.at<initial!.at)
    const evidence=other?.value&&!firstStillApplies?other:initial
    const state=stage==='followup'&&!firstStillApplies?check.followup:check.initial
    if(!evidence?.value||state==='open'||state==='skip'||state==='invalid')continue
    found.entryAt=Math.max(found.entryAt??-1,evidence.at)
    if(state==='correct')continue
    found.items.push({source:'entry',key,earlier:recent(r.rows[0],evidence.at),week:'01',important:state==='miss'&&evidence.value.confidence==='sure',
      at:evidence.at,label:'Starting skill · '+item.skill,action:'Review the prerequisite',path:item.repair.url,
      reason:descriptions[state]+'. '+(firstStillApplies?'The follow-up has no usable answer. Review the opening method and try a different example from the lesson.':check.advice),
      again:stage==='initial'?{label:'Try the follow-up',path:entryLink(r.c.id,i,'followup')}:{label:'Review the earlier follow-up',path:link}})
  }
}
function formulas(db:Book,r:CourseRecord,found:Findings){
  for(const row of r.rows){
    const item=row.formula
    if(!item?.submitted)continue
    const q=deriveAt(r.c.id,row.row.id)!
    const first=db.entry<FormulaAnswer>(formulaKey(q,'first'))
    if(!first?.value)continue
    const last=db.entry<FormulaAnswer>(formulaKey(q,'last'))
    const checked=last?.value&&last.at>=first.at?last:first
    const answer=checked.value!
    if(answer.correct&&item.independent)continue
    const corrected=answer.correct&&!first.value.correct
    const reason=corrected?'You corrected the formula after feedback. Check the relation in a different setting.':
      answer.correct?'The expression checked out with help. Derive it once with the solution closed.':
      'Your checked expression missed the target. Rebuild the relation from the governing equation and test a limiting case.'
    found.items.push({source:'formula',key:'formula-'+q.edition,week:q.week,at:checked.at,important:false,
      earlier:corrected||item.editing||recent(row,checked.at),label:'Week '+q.week+' · '+q.title,
      action:answer.correct?'Derive it again':'Revisit the derivation',path:item.path,reason})
  }
}

async function practice(db:Book,row:WeeklyRecord,found:Findings){
  // Check only issued tasks that might still need work. A newer checked
  // problem in the same week can be about a completely different model.
  for(const item of row.set.items){
    if(item.tried||!item.usedHelp)continue
    const key=problemKey(row.row,item.number-1)
    if(!practiceEntry(db,key)?.value?.reveal)continue
    found.items.push({key,week:row.row.id,at:item.touchedAt,source:'set',important:false,earlier:true,
      label:'Week '+row.row.id+' · Problem '+item.number,action:'Review the example',path:row.path+'#examples',
      reason:'You opened the solution before checking an answer. Try the setup again with the solution closed.',
      again:{path:item.path,label:'Repeat problem '+item.number}})
  }
  const candidates=row.set.items.filter(item=>item.tried&&(item.outcome!=='met'||
    (practiceEntry(db,problemKey(row.row,item.number-1))?.value?.tries??0)>1))
  if(!candidates.length)return
  const unit=await row.row.read()
  for(const item of candidates){
    const i=item.number-1
    const task=unit.practice[i]
    const key=problemKey(row.row,i)
    const work=practiceEntry(db,key)?.value
    if(!work)continue
    const mark=evaluate(task,work.submitted).state
    // help and reveal describe the page today. The immutable first check
    // records whether the learner had already used them at submission.
    if(mark==='invalid'||mark==='correct'&&work.first==='met')continue
    const corrected=mark==='correct'&&work.first==='miss'
    const weekly=byWeek.get(row.row)?.anchor===item.number
    const fresh=weekly||methods.some(m=>m.sources.includes(key))
    found.items.push({key,week:row.row.id,at:item.at,source:'set',important:false,
      repeatDay:fresh||corrected?undefined:dayAt(item.at)+1,
      earlier:corrected||item.editing||row.set.at>item.at,
      label:'Week '+row.row.id+' · Problem '+(i+1),action:'Review the example',path:row.path+'#examples',
      reason:corrected?'You corrected this answer after feedback. Check the method in a different setting.':
        mark==='correct'?'You used help on the first try. Start again with the worked answer closed.':
        'Your checked answer to this problem was incorrect. Set up the problem again from the assumptions before comparing the result.',
      again:{path:item.path,label:'Repeat problem '+(i+1)}})
  }
}

async function extensions(db:Book,book:CourseRecord,found:Findings,goal?:string){
  const current=methods.filter(m=>m.course===book.c.id)
  const results=await Promise.allSettled(current.map(async m=>{
    const issue=found.items.filter(item=>m.sources.includes(item.key)).sort((a,b)=>b.at-a.at)[0]
    const sample=found.samples.find(s=>s.recheck&&m.sources.includes(s.recheck.key))
    const trigger=issue?{from:issue.at,due:dayAt(issue.at)}:sample?.recheck
    if(!trigger&&!hasPractice(db,m))return
    const e=progress(db,m,await m.read(),book.today,trigger)
    for(const item of found.items)if(m.sources.includes(item.key)&&e.settledAfter>item.at){
      found.recovered?.add(item.key)
    }
    if(sample?.recheck&&e.settledAfter>sample.recheck.from)sample.recheck=undefined
    const last=e.latest
    if(last?.answered!==undefined){
      const assessed=found.assessedAt??={}
      assessed[m.week]=Math.max(assessed[m.week]??-1,last.answered)
      if(last.state!=='correct'||!last.verified){
        const row=book.rows.find(row=>row.row.id===m.week)!
        const reason=last.state==='miss'?'This application was incorrect.':
          last.state==='guided'?'You used a hint here.':
          last.state==='uncertain'?'You got this right and marked it unsure.':
          last.state==='skip'?'You skipped this application.':'The saved sequence cannot establish an independent first answer.'
        found.items.push({key:'check-'+last.edition,week:m.week,at:last.answered,source:'transfer',important:false,
          earlier:recent(row,last.answered),label:'New application · '+m.title,action:m.repair.title,path:m.repair.path,
          reason:reason+' '+m.repair.why,again:{label:'Review your response',path:practicePath(m,last.edition,goal)}})
      }
    }
    return e
  }))
  found.methods=results.flatMap(r=>{
    if(r.status==='rejected'){found.missing=true;return []}
    return r.value?[r.value]:[]
  })
}

export async function findings(db:Book,book:CourseRecord,week?:string){
  const found:Findings={items:[],samples:[],missing:false,recovered:new Set()}
  if(book.active.length)return found
  const checks=await Promise.allSettled([
    exams(book,found),returns(db,book,found),pairs(db,book,found),entry(db,book,found),
    ...book.rows.map(row=>practice(db,row,found))
  ])
  if(checks.some(c=>c.status==='rejected'))found.missing=true
  formulas(db,book,found)
  await extensions(db,book,found,week)
  found.items=found.items.filter(item=>!found.recovered?.has(item.key))
  const rank={exam:0,recall:1,pair:2,set:3,formula:4,entry:5,transfer:6}
  found.items.sort((a,b)=>Number(b.important)-Number(a.important)||b.at-a.at||rank[a.source]-rank[b.source]||
    Number(!!a.uncertain)-Number(!!b.uncertain)||a.week.localeCompare(b.week)||a.key.localeCompare(b.key))
  return found
}
