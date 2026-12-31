import type {Exercise,Step} from '../types'

/** An integrated problem is a practice opportunity, distinct from exam attempts. */
export type CaseStage={
  brief:string
  math?:string
  tasks:Exercise[]
  defend:string
  review:Step[]
}
export type StudyCase={
  drawings?:Partial<Record<Part,import('../figures/Ink').Drawing>>
  title:string
  // Two to four weeks whose material has already been taught.
  weeks:string[]
  setup:string
  main:CaseStage
  transfer:CaseStage
  // Specific criteria a student can use to review their own written argument.
  rubric:[string,string,string]
}

export type CaseEntry={
  course:string
  week:'07'|'14'
  title:string
  edition:string
  main:number
  transfer:number
  read:()=>Promise<StudyCase>
}
export type Part='main'|'transfer'
