/** The guide is the edited path through one already calculated experiment.
 * Readings, equations, units, assumptions, signs and sources are imported
 * from the versioned rig. Assessment families are allocated in the catalog.
 * Finish steps are separate exercises, never recycled as assessment items. */
export type Decision = {
  prompt:string
  /** Display is shuffled deterministically. */
  right:string
  other:string
  why:string
  clue:string
}
export type Guide={
  id:string
  /** Observable decision in one sentence. */
  objective:string
  /** Concrete scene before any equations or revealing hints. */
  encounter:string
  prediction:Decision
  /** Action that fits the actual rig controls, including units. */
  investigate:string
  /** Mechanism and a counterfactual, specific to this lesson. */
  explain:string[]
  reason:Decision
  example:{
    brief:string
    estimate:string
    model:string
    steps:string[]
    result:string
    check:string
  }
  /** One numerical final step. Display a supported solution if requested. */
  finish:{prompt:string,unit:string,answer:number,tolerance:number,hint:string,solution:string}
  /** The next example asks for the governing setup, before any arithmetic. */
  setup:Decision
  /** A learner might use this question to self-explain. */
  reflect:string
  takeaway:string
  /** [Term, short definition specific to this use]. */
  glossary:[string,string][]
}
export type Guides=Guide[]
export function decide(prompt:string,right:string,other:string,why:string,clue:string):Decision{
  return {prompt,right,other,why,clue}
}
