import type {Chapter,Family} from '../author'
import {isPracticeSlot,practiceProfile} from '../blueprint'
import type {Slot} from '../types'
import {checkFor,followupFor,newPractice} from './index'

export type Checks=Record<string,Family>
// A reversal changes the readings, relationships or procedure within an
// existing setup. It never adds a setup or a second evidence family.
export type Variations=Record<string,[primary:Family|null,alternate:Family|null]>

const residues=(period:number,second:number)=>Array.from({length:period},(_,i)=>i===6||i===second)
const ordinary=residues(12,11),longCycle=residues(20,11),early=residues(12,9)
const preserveEleven=new Set(['05-03-exit','06-01-debug','12-04-mixed'])

/** A chapter supplies only the writing. Neither the source assessment
 * function nor its seed is passed into the new practice problem. */
export function withChecks(chapter:Chapter,checks:Checks,variations:Variations={},reviews:Checks={},followups:Checks={}):Chapter {
  for(const [id,branches] of Object.entries(variations)){
    const skill=id.slice(0,5),slot=id.slice(6) as Slot
    if(!chapter[skill]||!(isPracticeSlot(slot)||slot==='transfer')||skill+'-'+slot!==id)
      throw RangeError('Unknown practice variation '+id)
    const {families}=chapter[skill]
    const original=families[slot]
    const profile=isPracticeSlot(slot)?practiceProfile(skill,slot):undefined
    families[slot]=context=>{
      const current=original(context)
      const make=branches[current.setup==='alternate'?1:0]
      if(!make)return current
      // The historical variants use periods two, three and four. A
      // twelve-entry selector preserves each reading on both forms.
      const vary=context.pick(false,false,false,false,false,true,false,false,false,false,true,false)
      if(!vary)return current
      return {...make(context),version:current.version??1,setup:current.setup??'primary',purpose:profile?.purpose??current.purpose??'concept'}
    }
  }
  for(const [id,make] of Object.entries(checks)){
    const skill=id.slice(0,5),slot=id.slice(6) as Slot
    const card=checkFor(id)
    if(!card||!chapter[skill]||!isPracticeSlot(slot)||skill+'-'+slot!==id)
      throw RangeError('Unknown practice setup '+id)
    const {families}=chapter[skill]
    const original=families[slot]
    const {purpose}=practiceProfile(skill,slot)
    const setup=card[0]
    const workshop=setup==='workshop'
    // The original two opening seeds never change. A workshop takes
    // only the middle of the three later residues. This leaves seeds
    // two and four available to the existing alternate application.
    families[slot]=context=>{
      if(!context.pick(false,false,!workshop,workshop,!workshop))
        return original(context)
      return {...make(context),purpose,setup,...(newPractice(id)?{revision:2 as const}:{}),version:workshop?3:2}
    }
  }
  for(const [id,make] of Object.entries(reviews)){
    const skill=id.slice(0,5),slot=id.slice(6) as Slot
    const card=checkFor(id)
    if(!card||!chapter[skill]||!isPracticeSlot(slot)||Object.hasOwn(checks,id)||skill+'-'+slot!==id)
      throw RangeError('Unknown follow-up '+id)
    const {families}=chapter[skill]
    const original=families[slot],setup=card[0]
    const {purpose}=practiceProfile(skill,slot)
    families[slot]=context=>{
      // Leave both openings and each condition of the previous setup
      // available before offering another application in this family.
      // The timed drop and primary controller procedure use lists of
      // length five. Each of the three named workshops has a unique
      // earlier reading at residue eleven on one form. Take nine
      // instead and leave that reading available.
      const fives=id==='01-04-apply'||(id==='02-04-mixed'&&!context.b)
      const cycle=fives?longCycle:preserveEleven.has(id)?early:ordinary
      if(!context.pick(...cycle))return original(context)
      return {...make(context),purpose,setup,...(newPractice(id)?{revision:2 as const}:{}),version:setup==='workshop'?3:2}
    }
  }
  for(const [id,make] of Object.entries(followups)){
    const skill=id.slice(0,5),slot=id.slice(6) as Slot
    const card=followupFor(id)
    if(!card||!chapter[skill]||!isPracticeSlot(slot)||skill+'-'+slot!==id)
      throw RangeError('Unknown follow-up '+id)
    const {families}=chapter[skill],original=families[slot],setup=card[0]
    const {purpose}=practiceProfile(skill,slot)
    // The two earlier review checks occupy residues 6 and 11 of 12.
    // Leave them and all original conditions available on both forms.
    // Each existing five-seed selector leaves its middle residue free.
    const cycle=['05-04-apply','07-04-apply','10-04-apply','11-02-exit'].includes(id)?[false,false,false,true,false]:
      Array.from({length:12},(_,i)=>i===5||i===8)
    families[slot]=context=>context.pick(...cycle)
      ? {...make(context),purpose,setup,...(card[1]==='transfer'?{}:{revision:2 as const}),version:setup==='workshop'?3:2}
      : original(context)
  }
  return chapter
}
