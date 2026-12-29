/** Serializable on the learner side. Inputs use the explicitly stated display units. */
export type Values = Record<string, number>
export interface Control {
  key: string
  label: string
  /** Empty for a selector or dimensionless ratio. */
  unit: string
  min: number
  max: number
  step: number
  /** Physical counts such as gear teeth and wall passes must be whole. */
  integer?: boolean
  /** If present, values are zero-based indices. */
  options?: string[]
}
export interface Metric {
  key: string
  label: string
  unit: string
  value: number
  digits: number
}
export type Point = [number, number]
export interface Series {
  label: string
  points: Point[]
  /** Distinguish samples sharing a coordinate, e.g. the two limits at a shear jump. */
  sampleLabels?:readonly string[]
}
export interface Plot {
  title: string
  xLabel: string
  xUnit: string
  yLabel: string
  yUnit: string
  series: Series[]
  /** If absent, all traces have one point at the same x for each row. */
  comparison?: { by: 'trace' | 'step'; note: string }
  /** A solved event on the shared sample grid. The index starts at zero. */
  landmark?: { index: number; label: string }
  /** Position on the horizontal axis in xUnit, e.g. the current scrub time. */
  cursor?: number
}
export interface Result {
  metrics: Metric[]
  plots: Plot[]
  /** A text equivalent of the frame, including key results. */
  description: string
  feedback: string
  warning?: string
}
export interface Source { label: string; url: string }
export interface Preset {name: string; values: Values}
export interface Challenge {
  title: string
  /** Initial task. All fixed parameters are explained here or in the model card. */
  brief: string
  /** A changed requirement. Pass true to check when this is active. */
  twist: string
  answer: Values
  alternate: Values
  review: string
  /** Two other feasible choices and the cost of each within its own brief. */
  tradeoff: string
  check(input: Values, twist?: boolean): { pass: boolean; reason: string }
}
export interface DrawOptions {
  view?: 'machine' | 'diagram'
  baseline?: Values
  reduced?: boolean
  /** Assembly separation, 0 seated to 1 exploded. Ignored in diagram mode. */
  explode?: number
  /** Orthographic camera azimuth in degrees, 12…45. Default 24. */
  azimuth?: number
}
export interface Rig {
  id: string
  /** Put computed data and interactive plots first for a numerical experiment. */
  presentation?: 'readings'
  title: string
  question: string
  instruction: string
  controls: Control[]
  presets: Preset[]
  defaults: Values
  /** Playback length in seconds. Scrubbing is normalized, not physical time. */
  duration: number
  assumptions: string
  limit: string
  sign: string
  sources: Source[]
  /** TeX without delimiters. */
  formula: string
  symbols: string
  derive: string
  counterexample: string
  /** Missing values use defaults. Invalid numbers and out-of-range inputs throw. */
  normalize(input: Values): Values
  /** t is the fraction of the narrated movement, in [0,1]. Default is 1. */
  solve(input: Values, t?: number): Result
  draw(ctx: CanvasRenderingContext2D, w: number, h: number, input: Values, t?: number, options?: DrawOptions): void
  /** Axonometric controls are meaningful in this rig's machine view. */
  assembly?: boolean
  /** On the fourth lesson of each chapter. */
  challenge?: Challenge
}
