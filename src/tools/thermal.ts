import type { Tool } from './types'
import { gas, process } from './thermal/gas'
import { pipe } from './thermal/pipe'
import { heat } from './thermal/heat'

export const thermal: Tool[] = [gas, process, pipe, heat]
