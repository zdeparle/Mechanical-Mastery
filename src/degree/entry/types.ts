import type {Exercise, Step} from '../types'

export type Entry = {
  drawings?:import('../figures/Ink').PairDrawings
  skill: string
  repair: {preparation?:import('../types').Preparation[], related?:string, title: string, why: string, steps: Step[], url: string}
  checks: [Exercise, Exercise]
}
