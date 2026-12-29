import {setupId} from '../bank/scenario'
import type {Entry} from '../recovery/cases'
import {sortAttempts,type Attempt,type Evidence} from './study'

export type Recheck={
  before:Attempt
  after:Attempt
  step?:string
  sameSetup:boolean
}

/** Choose examples, never award evidence. A later solution can check more
 * than one earlier decision in the notebook. Show it just once, paired with
 * its most recent comparable miss. Ties across one exam carry no sequence. */
export function pairedAnswers(entries:readonly Entry[]):Recheck[]{
  const pairs=new Map<string,Recheck>()
  for(const row of entries){
    const {a:before,success:after}=row
    if(row.status!=='checked'||!row.fresh||before.confidence==='guess'||!after||
      after.at<=before.at)continue
    const previous=pairs.get(after.id)
    if(previous&&sortAttempts(previous.before,before)>=0)continue
    pairs.set(after.id,{before,after,step:row.cause==='unknown'?undefined:row.step,
      sameSetup:setupId(before.item)===setupId(after.item)})
  }
  return Array.from(pairs.values()).sort((a,b)=>sortAttempts(b.after,a.after))
}

/** Explain the point at which the existing criteria first held. Several
 * answers can arrive together, so use a pair from the evidence up to that
 * instant. Never describe them as a sequence when the times match. */
export function milestones(e:Evidence){
  if(e.independent===undefined)return {}
  const through=e.independent
  const pool=e.eligible.filter(a=>a.at<=through)
  const applied=pool.find(a=>a.item.application)
  const other=applied&&pool.find(a=>a.item.id!==applied.item.id)
  if(!applied||!other)return {}
  const retained=e.retained!==undefined?e.eligible.find(a=>a.at===e.retained&&
    e.newApplications.includes(a)&&e.delayed.includes(a)):undefined
  return {independent:{applied,other},retained}
}
