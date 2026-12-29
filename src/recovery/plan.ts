import {canPreferRecheck,familiarAnswer,freshItem,type Plan,type RecheckHint} from '../core/sheets'
import {exposed,sortAttempts,uniqueAttempts,type Attempt} from '../core/study'
import {guideFor,type Guide} from '../course/coach'
import {titleFor} from '../course/catalog'
import {variationWindow,type Form,type Item} from '../bank/types'
import {getItem} from '../bank'
import type {PracticeSlot} from '../bank/blueprint'
import {hasWorkshop,practiceRetakeTitle,setupId,scenarioId} from '../bank/scenario'
import {direct,miss,relation,type Entry,type Relation} from './cases'
import {taskTitle} from './steps'
import {comparison,connection} from './connections'

// Reserved pools remain read-only sources of prior mistakes.
export const recheckSlots=['concept','apply','debug','exit','mixed','transfer'] as const satisfies readonly (PracticeSlot|'transfer')[]
type RecheckSlot=typeof recheckSlots[number]
export type Novelty='setup'|'variant'|'repeat'
export type Pick={
  /** The ID of the original miss, never the answer to the forthcoming problem. */
  entry:string
  skill:string
  slot:RecheckSlot
  label:string
  relation:Relation
  novelty:Novelty
  exposure?:'solution'|'hint'|'answer'
  seconds:number
  why:string
}
export type Recheck={plan:Plan,picks:Pick[],seconds:number}
type Choice={pick:Pick,rank:number[],recheck?:RecheckHint}

function priority(e:Entry) {
  if (e.status==='regressed') return 0
  if (e.status==='mixed') return 1
  if (e.status==='checked') return 8
  if (e.repeated&&e.certain) return 2
  if (e.repeated) return 3
  if (e.certain) return 4
  if (e.due) return 5
  return e.fresh?6:7
}
export function priorityReason(e:Entry) {
  if (e.status==='regressed')return 'A later miss followed a correct answer on this step.'
  if (e.status==='mixed')return 'One later sitting gave conflicting results on this step.'
  if (e.status==='checked')return 'You’ve already checked this step. Try it in another case.'
  if (e.repeated)return 'Two different problems point to the same step.'
  if (e.certain)return 'You felt certain about this answer.'
  if (e.due)return 'This skill is due for review.'
  return e.fresh?'There’s no later independent check of this step yet.':'Try the decision again without help.'
}

/** A long sequence of revisions on a single question cannot fill a set.
 * Never assign a future-dated mistake. A filtered list may include personal
 * resolutions, but an outstanding entry takes precedence over an archived one. */
export function shortlist(entries:readonly Entry[],limit=3) {
  if (!Number.isInteger(limit)||limit<1||limit>3)throw RangeError('Choose one to three topics.')
  const sorted=entries.filter(e=>e.status!=='future'&&miss(e.a))
    .sort((a,b)=>Number(a.resolved)-Number(b.resolved)||priority(a)-priority(b)||sortAttempts(b.a,a.a))
  const chosen:Entry[]=[]
  for (const e of sorted) {
    if (chosen.some(row=>row.a.item.skill===e.a.item.skill))continue
    chosen.push(e)
    if (chosen.length===limit)break
  }
  return chosen
}

export function recheckOrigin(entries:readonly Entry[]) {
  // The origin is a local sheet identifier, not a navigation link. Neither
  // answers nor attempt IDs go into the learner's return address.
  return '/mistakes?recheck='+entries.map(e=>e.a.id).sort().join('~')
}

/** The comparison question already supplied by the coach is a useful
 * tiebreaker for related practice. Its broader topic never grants evidence. */
function nearby(guide:Guide|null,entry:Entry,item:Item) {
  if (!guide)return false
  const signal=entry.a.grade.pattern
  const topic=guide.probes.find(p=>signal&&p.patterns.includes(signal))?.topic??guide.topics[entry.a.item.slot]
  return guide.topics[item.slot]===topic
}

function changeOfResponse(from:Item,to:Item) {
  if(from.kind==='single'&&to.kind==='number')return 'The earlier question offered choices. Here you supply a value.'
  if(from.kind==='single'&&to.kind==='vector')return 'You chose one response earlier. This calculation asks for several values together.'
  if(from.kind==='single'&&to.kind==='multi')return 'The earlier question had one correct choice. Here several statements can fit.'
  if(from.kind==='single'&&to.kind==='fbd')return 'You made a choice about a force earlier. Here you construct the force diagram.'
  if(from.kind==='number'&&to.kind==='vector')return 'The earlier calculation asked for one value. This one asks for several related results.'
}

function explanation(coverage:Relation,novelty:Novelty,exposure:Pick['exposure'],near:boolean,connection?:string) {
  if (novelty==='repeat') {
    const past=exposure==='solution'?'You opened this solution before.':exposure==='hint'?'You used a hint on this problem.':'You’ve answered this problem before.'
    return past+' All practice cases here have appeared. This repeat can refresh your memory but cannot add first-try evidence.'
  }
  if(exposure==='answer')return 'The question has changed, but the same answer still fits this setup. Use it for practice. It cannot add first-try evidence.'
  const reason=connection?connection+(direct(coverage)?' It checks the same step.':' It checks related work only.'):
    coverage==='task'?'The same task gives you another chance to check that decision.':
    coverage==='step'?'A different task tests the same step.':
    coverage==='related'?'This question checks part of the earlier reasoning. It cannot confirm the full step on its own.':
    near?'The coach links these problems through a common comparison. They test different decisions.':
    'This problem uses the same skill for a different decision. It cannot confirm the original step on its own.'
  return (novelty==='setup'?'New setup. ':'Fresh question on a familiar setup. ')+reason
}

function compare(a:number[],b:number[]) {
  for (let i=0;i<a.length;i++)if (a[i]!==b[i])return a[i]-b[i]
  return 0
}

async function choose(entry:Entry,rows:Attempt[],guide:Guide|null,form:Form):Promise<Choice> {
  const skill=entry.a.item.skill
  function evaluate(slot:RecheckSlot,item:Item,history:Attempt[],recheck?:RecheckHint):Choice{
    const setup=setupId(item),question=scenarioId(item)
    const seen=history.filter(exposed)
    const previous=seen.filter(a=>scenarioId(a.item)===question)
    const novelty:Novelty=previous.length?'repeat':seen.some(a=>setupId(a.item)===setup)?'variant':'setup'
    const reused=novelty==='variant'&&familiarAnswer(item,seen)
    const exposure=previous.length?previous.some(a=>a.reveal)?'solution':previous.some(a=>a.hints)?'hint':'answer':reused?'answer':undefined
    const coverage=relation(entry.a,item)
    const near=nearby(guide,entry,item)
    const link=connection(entry.a.item,item)??comparison(entry.a.item,item)
    const transfer=slot==='transfer'
    const shift=entry.status==='checked'||entry.needsApplication
    // Prefer a fresh direct check. Where that cannot be done, favor the
    // nearest useful comparison and be explicit about its limitations.
    // Preserve a delayed task if equally good ordinary practice exists.
    const rank=[
      novelty==='repeat'?2:Number(reused),
      direct(coverage)?0:coverage==='related'?1:link?2:near?3:4,
      Number(novelty!=='setup'),
      Number(shift&&!transfer),
      Number(coverage!=='task'),
      Number(!link),
      Number(item.purpose!==entry.a.item.purpose),
      Number(!shift&&transfer),
      Number(item.kind!==entry.a.item.kind),
      Math.abs(item.difficulty-(entry.a.item.difficulty??2)),
      previous.at(-1)?.at??0,
      item.seconds,
      Number(!!recheck)
    ]
    const reason=link??(coverage==='step'?changeOfResponse(entry.a.item,item):undefined)
    const pick:Pick={entry:entry.a.id,skill,slot,label:taskTitle(item),relation:coverage,novelty,exposure,
      seconds:item.seconds,why:explanation(coverage,novelty,exposure,near,reason)}
    return {pick,rank,recheck}
  }
  const options=await Promise.all(recheckSlots.map(async slot=>{
    const history=rows.filter(a=>a.item.slot===slot)
    // Match assemble's seed calculation, including omitted questions and
    // one issuance for an answer, its hints and subsequent revisions.
    const seed=new Set(history.filter(a=>a.item.form===form).map(a=>a.question)).size
    const item=await freshItem({skill,slot,form},history,seed)
    return evaluate(slot,item,history)
  }))
  let best=options.sort((a,b)=>compare(a.rank,b.rank))[0]
  if(direct(best.pick.relation)&&!best.pick.exposure)return best
  // A new apparatus can ask for a different decision. If that happened,
  // look behind the ordinary setup preference for a fresh calculation of
  // the actual step. Only a seed and a form travel to the sheet factory.
  for(const slot of recheckSlots){
    const history=rows.filter(a=>a.item.slot===slot&&exposed(a))
    // Some later practice setups add a construction or a calculation
    // absent from both opening forms. Look for that demand even on a
    // learner's first visit, subject to the ordinary exposure checks.
    const retake=practiceRetakeTitle(skill,slot)
    const workshop=hasWorkshop(skill,slot)
    if(!history.length&&!retake&&!workshop)continue
    const known=new Set(history.map(r=>setupId(r.item)))
    for(let seed=0;seed<variationWindow;seed++){
      const item=await getItem(skill,slot,seed,form)
      if(!known.has(setupId(item))&&!(retake&&item.setup==='alternate')&&!(workshop&&item.setup==='workshop'))continue
      if(!direct(relation(entry.a,item))||!canPreferRecheck(item,history))continue
      const candidate=evaluate(slot,item,history,{seed,form})
      if(compare(candidate.rank,best.rank)<0)best=candidate
      break
    }
  }
  return best
}

/** Return a preview and an ordinary untimed repair plan. No issued questions,
 * solutions, new evidence, review dates or progress writes are produced here.
 * The caller starts the plan only after an explicit learner action. */
export async function recheckPlan(entries:readonly Entry[],history:readonly Attempt[],limit=3):Promise<Recheck|undefined> {
  const queue=shortlist(entries,limit)
  if (!queue.length)return
  // Include all saved exposures, even those dated after the device's clock.
  const rows=uniqueAttempts([...queue.map(e=>e.a),...history])
  const inputs=await Promise.all(queue.map(async e=>{
    const skill=e.a.item.skill
    return {e,history:rows.filter(a=>a.item.skill===skill),guide:await guideFor(skill).catch(()=>null)}
  }))
  const forms=await Promise.all((['A','B'] as const).map(async form=>{
    const choices=await Promise.all(inputs.map(r=>choose(r.e,r.history,r.guide,form)))
    // Sheets have one shared form. Minimize repeats across the set, then
    // compare the fit for each entry in queue order.
    const rank=[choices.filter(c=>c.pick.exposure).length,choices.filter(c=>c.pick.novelty==='repeat').length,
      choices.filter(c=>!direct(c.pick.relation)).length,...choices.flatMap(c=>c.rank)]
    return {form,rank,choices}
  }))
  const {form,choices}=forms.sort((a,b)=>compare(a.rank,b.rank))[0]
  const picks=choices.map(c=>c.pick)
  const seconds=picks.reduce((n,p)=>n+p.seconds,0)
  const plan:Plan={kind:'repair',timed:false,form,minutes:Math.max(1,Math.ceil(seconds/60)),
    title:picks.length===1?'Notebook · '+titleFor(picks[0].skill):'Notebook recheck',
    items:choices.map(({pick:{skill,slot},recheck})=>recheck?{skill,slot,recheck}:{skill,slot}),
    origin:recheckOrigin(queue),returnTo:'/mistakes'}
  return {plan,picks,seconds}
}
