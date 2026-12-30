import type {Passage} from '../books/editions'

export type Note={
  week:string
  title:string
  question:string
  answer:string
  math?:string
  conditions:string
  check:string
  reading:number
}
export type Review={
  week:string
  rationale:string
  quantities?:Array<[number,number,number?]>
}

export type Reference={
  passage:Pick<Passage,'book'|'section'|'page'|'end'>
  lesson:string
  title:string
  url:string
  lookFor:string
}
export type ReviewPage=Note&{reference:Reference,earlier?:string[]}
export type ReviewSet={course:string,size:number,read:()=>Promise<ReviewPage[]>}
export const withReadings=(notes:Note[],sources:Reference[],earlier:Record<string,string[]>={}):ReviewPage[]=>
  notes.map((n,i)=>({...n,reference:sources[i],earlier:earlier[n.week]}))
