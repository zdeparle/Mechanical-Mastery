import type {Chapter,Family} from '../author'
import {isPracticeSlot,practiceProfile} from '../blueprint'
import type {Slot} from '../types'
import {checkFor} from './index'

export type Checks=Record<string,Family>

/** A chapter supplies only the writing. Neither the source assessment
 * function nor its seed is passed into the new practice problem. */
export function withChecks(chapter:Chapter,checks:Checks):Chapter {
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
      return {...make(context),purpose,setup,version:workshop?3:2}
    }
  }
  return chapter
}
