import type {Exercise} from '../types'

export type Pair={
  from:string
  before:string
  to:string
  after:string
  title:string
  setup:string
  compare:string
  reason:string
  recall:Exercise
  apply:Exercise
}
export type LinkRow=Pick<Pair,'from'|'to'|'before'|'after'|'title'>&{
  edition:string
  read:()=>Promise<Pair>
}
export type StudyLink=LinkRow&{previous?:LinkRow[]}
