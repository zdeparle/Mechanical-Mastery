/** Interleaved questions in an existing worked example. The example
 * and number of completed steps are one-based. Decisions are ungraded. */
export type Fork={
  prompt:string
  math?:string
  options:{text:string,feedback:string}[]
  correct:number
}
export type Tutorial={
  week:string
  example:number
  after:number
  start:Fork
  pause:Fork
}
export type Evidence={
  week:string
  start:number
  pause:number
  why:string
  quantities?:Array<[number,number,number?]>
}
