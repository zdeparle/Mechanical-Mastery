import {contrastFor,practiceOptions,practiceProfile} from '../bank/blueprint'
import type {PracticeOption,PracticeSlot} from '../bank/blueprint'
import {setupIds} from '../bank/scenario'
import {skillFor,titleFor} from '../course/catalog'
import {exposed} from './study'
import type {Book,Evidence} from './study'

export type PracticeRequest={skill:string,slot:PracticeSlot}
export type PracticeBrief={
  budget:number
  level:number
  reason:string
  question?:string
}
export type Selection={
  requests:PracticeRequest[]
  brief:PracticeBrief
  seconds:number
  matched:number
}
type Candidate=PracticeRequest&PracticeOption&{
  rank:number
  novelty:number
  last:number
}
const initial=['01-01','01-02','01-03','01-04']
export const levelName=(d:number)=>['Mixed','Quick','Standard','Stretch'][d]??'Unclassified'
export const timeEstimate=(seconds:number)=>{
  const min=Math.floor(seconds/60),sec=seconds%60
  return [min?min+' min':'',sec?sec+' sec':''].filter(Boolean).join(' ')||'0 min'
}
const priority=(e:Evidence)=>e.repair?0:e.due?1:e.checkAgain?2:3
function recent(book:Book) {
  return Object.values(book).filter(e=>e.last!==undefined).sort((a,b)=>
    priority(a)-priority(b)||(a.due&&b.due?(a.dueDay??0)-(b.dueDay??0):0)||
    (b.last??0)-(a.last??0)||a.skill.localeCompare(b.skill))
}
const idOf=({skill,slot}:PracticeRequest)=>skill+'-'+slot

function candidates(book:Book,ids:string[]):Candidate[] {
  return ids.flatMap((skill,rank)=>{
    const e=book[skill]
    const used=new Set(e?.setups)
    const seen=new Map<string,number>()
    for(const row of e?.rows??[])if(exposed(row))seen.set(row.item.slot,Math.max(seen.get(row.item.slot)??0,row.at))
    return practiceOptions(skill).map(option=>{
      const last=seen.get(option.slot)
      const fresh=setupIds(skill,option.slot).some(s=>!used.has(s))
      return {skill,rank,...option,novelty:last===undefined?0:fresh?1:2,last:last??0}
    })
  })
}

/** Pick one real comparison before optimizing the balance of the set.
 * Never pull in an unrequested skill, reissue two exhausted setups just to
 * force a pair, or let a contrast displace a requested difficulty. */
function pairFor(all:Candidate[],budget:number,level:number) {
  const byId=new Map(all.map(v=>[idOf(v),v]))
  for(const a of all){
    if(a.novelty===2||level&&a.difficulty!==level)continue
    for(const pair of contrastFor(a.skill)){
      if(pair.slot!==a.slot)continue
      const b=byId.get(pair.skill+'-'+pair.otherSlot)
      if(!b||b.novelty===2||level&&b.difficulty!==level||a.seconds+b.seconds>budget)continue
      return {a,b,question:pair.reason}
    }
  }
}

/** A set costs the sum of the authored first-response estimates. Time to
 * revise, use the coach or read worked solutions is deliberately unrestricted.
 * Only public practice metadata is consulted here. The keys stay lazy. */
export function selectPractice(book:Book,minutes:number,ids:string[]=[],level=0,only=false):Selection {
  if(!Number.isInteger(minutes)||minutes<3||minutes>30||!Number.isInteger(level)||level<0||level>3)
    throw RangeError('Choose a practice time and difficulty.')
  const explicit=[...new Set(ids.filter(id=>skillFor(id)))]
  const past=recent(book)
  const pool=explicit.length?explicit:past.length?past.map(e=>e.skill):initial
  const all=candidates(book,pool).filter(c=>!only||!level||c.difficulty===level)
  const chosen:Candidate[]=[],taken=new Set<string>(),counts=new Map<string,number>()
  const purposes=new Map<string,number>()
  let seconds=0
  function take(v:Candidate) {
    chosen.push(v)
    taken.add(idOf(v))
    counts.set(v.skill,(counts.get(v.skill)??0)+1)
    purposes.set(v.purpose,(purposes.get(v.purpose)??0)+1)
    seconds+=v.seconds
  }
  const budget=minutes*60
  // The user's own most urgent topic stays first, even if other topics form a pair.
  const pair=pairFor(all,budget,level)
  const opening=pair?.a.skill===pool[0]?pair:undefined
  if(opening){take(opening.a);take(opening.b)}
  const distance=(v:Candidate)=>level?Math.abs(level-v.difficulty):0
  while(chosen.length<24){
    const prev=chosen.at(-1)
    const pick=all.filter(v=>!taken.has(idOf(v))&&seconds+v.seconds<=budget)
      .sort((a,b)=>distance(a)-distance(b)
        ||(counts.get(a.skill)??0)-(counts.get(b.skill)??0)
        ||Number(a.skill===prev?.skill)-Number(b.skill===prev?.skill)
        ||(prev?0:a.rank-b.rank)
        ||a.novelty-b.novelty
        ||(purposes.get(a.purpose)??0)-(purposes.get(b.purpose)??0)
        ||Number(a.purpose===prev?.purpose)-Number(b.purpose===prev?.purpose)
        ||a.last-b.last
        ||a.rank-b.rank
        ||(level?0:Math.abs(a.difficulty-2)-Math.abs(b.difficulty-2))
        ||Number(b.slot==='mixed')-Number(a.slot==='mixed')
        ||Number(a.slot==='exit')-Number(b.slot==='exit'))[0]
    if(!pick)break
    take(pick)
  }
  if(!chosen.length)throw RangeError('No practice family fits the time available.')
  const first=chosen[0].skill,e=book[first]
  const reason=explicit.length===1?(chosen.length===1?'One question matches your selection.':'Work on '+titleFor(first).toLowerCase()+'. Each problem calls for a different decision.'):
    explicit.length?'Practice the selected topics without repeating a problem type for the same skill.':
    !past.length?'Start with the conveyor. Later sets will draw on skills you’ve tried.':
    e?.repair?'Start with a recent miss in '+titleFor(first).toLowerCase()+'. Check the method again on your own.':
    e?.due?'Your review of '+titleFor(first).toLowerCase()+' is due. Try the first question from memory.':
    'Start with '+titleFor(first).toLowerCase()+', a skill you recently worked on.'
  return {seconds,requests:chosen.map(({skill,slot})=>({skill,slot})),
    matched:chosen.filter(v=>!level||v.difficulty===level).length,
    brief:{budget:minutes,level,reason,...(opening?{question:opening.question}:{})}}
}

/** Pin both sides to a daily agenda. A later sync may change priorities but
 * must never change the specific comparison promised on the home page. */
export function dayComparison(main:string,others:string[],afterQuiz=false) {
  const pairs=contrastFor(main)
  for(const skill of others){
    const pair=pairs.find(p=>p.skill===skill&&(!afterQuiz||p.slot==='mixed'))
    if(!pair)continue
    const items:PracticeRequest[]=[{skill:main,slot:pair.slot},{skill,slot:pair.otherSlot}]
    const seconds=items.reduce((n,v)=>n+practiceProfile(v.skill,v.slot).seconds,0)
    return {items,minutes:Math.ceil(seconds/60),why:pair.reason}
  }
  const items:PracticeRequest[]=[...(others.length?[others[0]]:[]),main].map(skill=>({skill,slot:'mixed'}))
  return {items,minutes:Math.ceil(items.reduce((n,v)=>n+practiceProfile(v.skill,v.slot).seconds,0)/60),
    why:items.length===1?'Choose a method for a different problem before opening the example.':
      'Compare '+titleFor(others[0]).toLowerCase()+' with today’s idea. Which details help you choose a method?'}
}
