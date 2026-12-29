import type {Exercise, Step} from '../types'

export type Entry = {
  skill: string
  repair: {title: string, why: string, steps: Step[], url: string}
  checks: [Exercise, Exercise]
}
