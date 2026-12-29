import type {Decision} from '../teaching'

/** A second worked case isolates a change in the model or measurement.
 * Its last question is guided practice and never earns assessment credit. */
export type Bridge={
  id:string
  title:string
  scene:string
  estimate:string
  steps:string[]
  check:string
  pivot:Decision
  source:{label:string,url:string}
  /** Optional link to a particular earlier decision in the course. */
  connection?:string
}
