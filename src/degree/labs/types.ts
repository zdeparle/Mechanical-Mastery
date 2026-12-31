import type {Step,Exercise,Week} from '../types'

/** An analysis of supplied, synthetic engineering data. Each case stands
 * on its own, and uses the parent week for its prerequisites. */
export type Investigation={
  /** The setup must be safe to inspect before making the first prediction. */
  drawing?:import('../figures/Ink').Drawing
  title:string
  question:string
  /** Name what the learner should predict or sketch before opening the record. */
  predict:string
  context:Step[]
  /** Method, units, provenance and limits of the supplied synthetic record. */
  record:{
    title:string
    method:string
    columns:string[]
    rows:number[][]
  }
  /** Use the existing numerical and decision constructors, hints and slips. */
  tasks:Exercise[]
  report:Week['assignment']
  readings:Week['readings']
}

export type InvestigationEntry={
  course:string
  week:string
  title:string
  edition:string
  former?:Record<number,string[]>
  taskEditions?:Record<number,string>
  rows:number
  tasks:number
  trials:number
  reserved:number
  read:()=>Promise<Investigation>
}
