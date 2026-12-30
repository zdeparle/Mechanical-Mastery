import type {Exercise, Step} from '../types'

export type Entry = {
  drawings?:import('../figures/Ink').PairDrawings
  skill: string
  repair: {title: string, why: string, steps: Step[], url: string}
  checks: [Exercise, Exercise]
}
