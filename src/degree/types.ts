/** Course content is versioned separately from workshop skill IDs.
 * Prose is plain text. Display equations contain trusted, authored TeX. */
import type {Drawing,Figures} from './figures/Ink'
import type {Passage} from './books/editions'
import type {ReportingContext} from '../bank/units'
export type Program={source:string,output:string,explain:string}
export type Step={text:string,math?:string,program?:Program}
/** Exact reporting in the named count or the problem’s native increments. */
export type DiscreteRule={count:string[]}|'ratio'|'bytes'|'seconds'|'millions'|'milliseconds'|'millimeters'|'ten-square-mm'
export type Exercise={
  prompt:string
  math?:string
  hint:string
  solution:Step[]
  check:string
} & (
  | {kind:'number',label:string,unit:string,value:number,abs:number,rel?:number,discrete?:DiscreteRule,context?:ReportingContext,unitWords?:'v1'|'edges-v1',
      limitFeedback?:{below:string,above:string},slips?:{value:number,feedback:string}[]}
  | {kind:'choice',options:{text:string,feedback:string}[],correct:number}
)
export type PaperCheck={after:string,title:string,ask:string,steps:Step[],verify:string}
export type Preparation={
  title:string
  example:Step[]
  practice:Extract<Exercise,{kind:'number'}>
  figure?:Drawing
  opening?:{course:string,slug:string,skill:number,path:string}
}
export type Week={
  preparation?:Preparation[]
  model?:Drawing&{edition:string}
  figures?:Figures
  drive?:{source:Passage,record:string,response:[string,string]}
  /** Two digits, relative to course. */
  id:string
  title:string
  question:string
  goals:string[]
  needs:string[]
  /** Optional existing workshop refresher. */
  workshop?:string
  onPaper?:PaperCheck
  sections:{title:string,steps:Step[]}[]
  worked:{title:string,prompt:string,steps:Step[],check:string}[]
  /** Distinct practice tasks. A zero-based index identifies the correct option. */
  practice:Exercise[]
  /** Original take-home application with assumptions and a checkable handoff. */
  assignment:{clarification?:string,title:string,brief:string,deliverables:string[],review:Step[]}
  readings:{title:string,url:string,lookFor:string}[]
}
export type Assessment={
  id:string
  title:string
  minutes:number
  description:string
  questions:{week:string,task:Exercise}[]
}
