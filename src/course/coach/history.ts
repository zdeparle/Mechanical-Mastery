import {emptyProbe,resumeProbe,type Probe,type ProbeState} from './index'

/** A correction can point an existing miss at a more useful comparison.
 * Record which question the choice answered. Never interpret a choice as
 * an answer to another prompt, even if the two labels look the same. */
export type CoachRecord=ProbeState&{priorComparisons?:ProbeState[]}
const snapshot=({probe,choice,checked}:ProbeState):ProbeState=>({probe,choice,checked})
function history(record:CoachRecord){
  return [snapshot(record),...(record.priorComparisons??[])]
}
export function previousComparisons(p:Probe,record:CoachRecord){
  return history(record).filter(row=>row.probe!==p.id&&row.choice)
}
export function currentComparison(p:Probe,record:CoachRecord){
  const same=history(record).find(row=>row.probe===p.id)
  return same?resumeProbe(p,same):emptyProbe(p)
}
export function reviseComparison(p:Probe,latest:CoachRecord,base:ProbeState,next:ProbeState):CoachRecord{
  const current=currentComparison(p,latest)
  if(base.probe!==p.id||next.probe!==p.id||base.checked!==current.checked||base.choice!==current.choice)return latest
  const previous=previousComparisons(p,latest)
  return previous.length?{...snapshot(next),priorComparisons:previous}:snapshot(next)
}
