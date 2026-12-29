import type {Vault} from '../../core/vault'
import {findCourse,href} from '../catalog'
import {readiness} from '../readiness'
import {byWeek} from '../recall/queue'
import {roundPath,trail} from '../recall/record'
import {descriptions,entryKey,entryLink,outcome,report,type Response} from '../entry/record'
import {questionKey} from '../connections/record'
import {practiceEntry} from '../first'
import {evaluate,problemKey} from '../mark'
import {papers} from '../papers'
import {resolvePaper,resultFor} from '../paper'
import {paperName} from '../record/plan'
import type {CourseRecord,WeeklyRecord} from '../record/track'

type Book=Pick<Vault,'entry'|'get'>
export type Action={action:string,path:string,reason:string}
export type Finding=Action&{
  source:'exam'|'recall'|'pair'|'entry'|'set'
  at:number
  week:string
  important:boolean
  uncertain?:boolean
  pairTime?:number
  label:string
  again?:{label:string,path:string}
}
export type Sample={
  title:string,stage:string,first:string,second?:string,source:string,url:string,link:string,attempted:boolean
}
export type Findings={
  items:Finding[],samples:Sample[],missing:boolean,continuation?:(Action&{at:number})
  assessedAt?:Record<string,number>
}
const recent=(row:WeeklyRecord,at:number)=>row.set.items.some(item=>item.at>at&&item.tried&&!item.editing)
const revisit=(r:WeeklyRecord)=>({action:'Revisit week '+r.row.id,path:r.path})
const again=(r:WeeklyRecord)=>{
  const q=r.set.items.find(q=>!q.tried&&!q.usedHelp&&!q.editing)
  return q?{label:'Try problem '+q.number+' from this week',path:q.path}:undefined
}

/** A display hint is never used as an answer key. Grade only a submitted
 * paper with its own published edition. One result cannot certify a week. */
async function exams(r:CourseRecord,found:Findings){
  // A blank or unreadable response gives no new evidence. Keep the most
  // recent sitting with a scorable answer for each week across both forms.
  const covered=new Set<string>()
  const assessed:Record<string,number>={}
  found.assessedAt=assessed
  for(const s of r.finished){
    const group=s.form.split('-')[0]
    if(covered.has(group)||!s.finished||s.course!==r.c.id)continue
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
      if(assessed[m.week]!==undefined||m.mark.state!=='miss'&&!m.uncertain)continue
      const row=r.rows.find(a=>a.row.id===m.week)
      if(!row||recent(row,s.finished))continue
      const action=revisit(row)
      const reason=m.surprise?'You chose “Certain” for an incorrect answer. Write down the assumption you relied on before calculating again.':
        m.uncertain?'You got this right and marked it as a guess. Explain how you would choose the model without seeing the answer.':
        'You missed this question. Compare your setup with the worked examples, then try a different problem from the same week.'
      found.items.push({...action,week:m.week,at:s.finished,source:'exam',important:m.surprise,uncertain:m.uncertain,
        label:paperName(s.form)+' · Question '+(i+1)+(publication.current?'':' · Earlier edition')+' · '+row.row.title,
        reason,again:again(row)})
    }
    for(const m of marks)if(m.mark.state==='miss'||m.mark.state==='correct')assessed[m.week]??=s.finished
    if(marks.every(m=>assessed[m.week]!==undefined))covered.add(group)
  }
}
async function returns(db:Book,r:CourseRecord,found:Findings){
  const latest=r.rows.flatMap(row=>{
    const topic=byWeek.get(row.row)
    if(!topic)return []
    const round=trail(db,topic).findLast(a=>a.answer&&!a.answer.value.skipped)
    if(!round?.answer||recent(row,round.answer.at))return []
    return [{row,round,reply:round.answer}]
  })
  if(!latest.length)return
  const bank=await latest[0].round.topic.set.read()
  for(const {row,round,reply} of latest){
    const {topic,variant}=round
    const published=bank.find(q=>q.week===topic.week&&q.anchor===topic.anchor)
    if(!published){found.missing=true;continue}
    const result=outcome(published.checks[variant==='a'?0:1],reply.value)
    if(result!=='miss'&&result!=='uncertain'&&result!=='guided')continue
    const strong=result==='miss'&&reply.value.confidence==='sure'
    const reason=strong?'You felt sure on this return and missed it.':
      result==='miss'?'The last return was incorrect.':
      result==='guided'?'You answered correctly with a hint.':'You got it right and marked it unsure.'
    found.items.push({...revisit(row),week:row.row.id,source:'recall',important:strong,at:reply.at,
      label:'Practice from memory · Week '+row.row.id+(variant==='a'?' · First return':' · Second return')+' · '+row.row.title,
      reason:reason+' Rebuild the method from the lesson before comparing your steps with the saved check.',
      again:{path:roundPath(round,r.c.id),label:'Review this return'}})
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
      if(recent(target,item.at))continue
      found.items.push({source:'pair',week:source.after,important:false,at:item.at,pairTime:link.at,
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
    const initial=db.entry<Response>(entryKey(set,i,'initial','answer'))
    const other=initial?.value?db.entry<Response>(entryKey(set,i,'followup','answer')):undefined
    const check=report(item,initial?.value??undefined,other?.value??undefined)
    const stage=other?.value?'followup':'initial'
    const link=entryLink(r.c.id,i,stage)
    found.samples.push({title:item.skill,first:descriptions[check.initial],
      second:other?.value?descriptions[check.followup]:undefined,stage,
      source:item.repair.title,url:item.repair.url,link,attempted:!!initial?.value&&!initial.value.skipped})
    // Passing over the second question contributes no evidence about the first.
    const firstStillApplies=!!other?.value&&['skip','invalid'].includes(check.followup)
    const evidence=other?.value&&!firstStillApplies?other:initial
    const state=stage==='followup'&&!firstStillApplies?check.followup:check.initial
    if(!evidence?.value||recent(r.rows[0],evidence.at)||state==='correct'||state==='open'||state==='skip'||state==='invalid')continue
    found.items.push({source:'entry',week:'01',important:state==='miss'&&evidence.value.confidence==='sure',
      at:evidence.at,label:'Starting skill · '+item.skill,action:'Review the prerequisite',path:item.repair.url,
      reason:descriptions[state]+'. '+(firstStillApplies?'The follow-up has no usable answer. Review the opening method and try a different example from the lesson.':check.advice),
      again:stage==='initial'?{label:'Try the follow-up',path:entryLink(r.c.id,i,'followup')}:{label:'Reopen the follow-up',path:link}})
  }
}
async function practice(db:Book,r:CourseRecord,found:Findings,goal?:string){
  // Load one set. A requested week should never be judged from another week's answers.
  const row=goal?r.rows.find(w=>w.row.id===goal&&w.set.tried):
    r.rows.filter(q=>q.set.tried>0).sort((a,b)=>b.set.at-a.set.at)[0]
  if(!row)return
  const unit=await row.row.read()
  for(const item of [...row.set.items].sort((a,b)=>b.at-a.at)){
    const i=item.number-1
    const task=unit.practice[i]
    if(!item.tried||item.editing)continue
    const work=practiceEntry(db,problemKey(row.row,i))?.value
    if(!work||evaluate(task,work.submitted).state!=='miss')continue
    found.items.push({week:row.row.id,at:item.at,source:'set',important:false,
      label:'Week '+row.row.id+' · Problem '+(i+1),action:'Review the example',path:row.path+'#examples',
      reason:'Your checked answer to this problem was incorrect. Set up the problem again from the assumptions before comparing the result.',
      again:{path:item.path,label:'Go back to problem '+(i+1)}})
    break
  }
}

export async function findings(db:Book,book:CourseRecord,week?:string){
  const found:Findings={items:[],samples:[],missing:false}
  if(book.active.length)return found
  const checks=await Promise.allSettled([
    exams(book,found),returns(db,book,found),pairs(db,book,found),entry(db,book,found),practice(db,book,found,week)
  ])
  if(checks.some(c=>c.status==='rejected'))found.missing=true
  const rank={exam:0,recall:1,pair:2,set:3,entry:4}
  found.items.sort((a,b)=>Number(b.important)-Number(a.important)||b.at-a.at||rank[a.source]-rank[b.source]||Number(!!a.uncertain)-Number(!!b.uncertain)||a.week.localeCompare(b.week))
  return found
}
