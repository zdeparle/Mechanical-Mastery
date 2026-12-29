import type { Tool } from './types'
import { bending } from './mechanics/beam'
import { bar } from './mechanics/bar'
import { shaftDrive } from './mechanics/drive'
import { flight } from './mechanics/flight'

export const mechanics: Tool[] = [bending, bar, shaftDrive, flight]
