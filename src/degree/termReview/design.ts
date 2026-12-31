import type {PairDrawings} from '../figures/Ink'
import type { Exercise, Step } from '../types'

/** The givens and model apply to both rounds. The revision changes only the facts it names. */
export type Round = {
  brief: string
  math?: string
  tasks: Exercise[]
  defend: string
  review: Step[]
}

export type DesignReview = {
  drawings?:PairDrawings
  term: number
  title: string
  lead: string
  subjects: { course: string, week: string, method: string }[]
  givens: string[]
  model?: string
  first: Round
  revision: Round
  rubric: [string, string, string]
  extension: string
  extensionNotes: Step[]
}
export type ReviewRow = Pick<DesignReview,'term'|'title'|'subjects'> & {
  first: number
  revision: number
  edition: string
  read: () => Promise<DesignReview>
}
export type Publication = ReviewRow & {previous?:ReviewRow[]}
export type Phase='first'|'revision'
