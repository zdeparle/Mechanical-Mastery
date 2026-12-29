/** Keep search independent of the chapter texts and their worked answers. */
export const mathTitles: Record<string, string> = {
  '01-01': 'Count intervals on a scale',
  '01-02': 'Find a signed side with Pythagoras',
  '01-03': 'Shift the coordinate origin',
  '01-04': 'Recover elapsed time with a square root',
  '02-01': 'Interpolate between two readings',
  '02-02': 'Center a difference around one instant',
  '02-03': 'Find the zero of a linear ramp',
  '02-04': 'Intersect two inequalities',
  '03-01': 'Scale a direction triangle',
  '03-02': 'Undo an offset and a scale factor',
  '03-03': 'Square a speed ratio',
  '03-04': 'Weight a mean by time',
  '04-01': 'Choose sine or cosine from the angle',
  '04-02': 'Eliminate a shared unknown',
  '04-03': 'Recover an angle with inverse tangent',
  '04-04': 'Compare two threshold ratios',
  '05-01': 'Convert an area in square units',
  '05-02': 'Read percent and microstrain',
  '05-03': 'Write a slack interval as a piecewise rule',
  '05-04': 'Take the fourth root of a ratio',
  '06-01': 'Measure a signed jump at a boundary',
  '06-02': 'Subtract a hole from a weighted mean',
  '06-03': 'Convert a fourth power of length',
  '06-04': 'Invert an inverse square',
  '07-01': 'Convert turns per minute to radians per second',
  '07-02': 'Scale a product of mass and length squared',
  '07-03': 'Count cycles between peaks',
  '07-04': 'Reduce a phase delay by whole turns',
  '08-01': 'Multiply successive efficiencies',
  '08-02': 'Bound a reciprocal with uncertain input',
  '08-03': 'Split a change into complementary fractions',
  '08-04': 'Recover the midpoint and half range',
  '09-01': 'Form a ratio on the Kelvin scale',
  '09-02': 'Take a natural logarithm of a volume ratio',
  '09-03': 'Close a cycle of signed changes',
  '09-04': 'Subtract reciprocal temperatures',
  '10-01': 'Move between gauge and absolute pressure',
  '10-02': 'Convert both units in a flow rate',
  '10-03': 'Factor a difference of squares',
  '10-04': 'Bracket a crossing with a signed residual',
  '11-01': 'Add parallel conductances',
  '11-02': 'Weight an area by effectiveness',
  '11-03': 'Subtract fourth powers on a common scale',
  '11-04': 'Solve exponential decay above a baseline',
  '12-01': 'Center an asymmetric tolerance',
  '12-02': 'Subtract two bounded intervals',
  '12-03': 'Round a lower bound up to a whole count',
  '12-04': 'Fit a slope through a fixed zero',
}

export type MathCase = {
  id: string
  /** A reason to do the mathematics at this point in the lesson. */
  connection: string
  example: string
  steps: [string, string] | [string, string, string]
  prompt: string
  unit: string
  answer: number
  /** Absolute tolerance in the requested unit, distinct from the rough range. */
  tolerance: number
  range: [number, number]
  scale: string
  hint: string
  /** Match a value to a possible route. Never infer a learner's intent. */
  mistakes: [number, string][]
  domain?: 'positive' | 'nonnegative' | 'count' | 'phase'
  solution: string
  verify: string
  reference: {label: string, url: string}
}
export type MathExercise = MathCase & {title: string}

const chapters: Record<string, () => Promise<{default: MathCase[]}>> = {
  '01': () => import('./chapters/01'),
  '02': () => import('./chapters/02'),
  '03': () => import('./chapters/03'),
  '04': () => import('./chapters/04'),
  '05': () => import('./chapters/05'),
  '06': () => import('./chapters/06'),
  '07': () => import('./chapters/07'),
  '08': () => import('./chapters/08'),
  '09': () => import('./chapters/09'),
  '10': () => import('./chapters/10'),
  '11': () => import('./chapters/11'),
  '12': () => import('./chapters/12'),
}

export async function loadMath(id: string): Promise<MathExercise> {
  if (!Object.hasOwn(mathTitles, id)) throw RangeError('Unknown math refresher.')
  const chapter = await chapters[id.slice(0, 2)]()
  const exercise = chapter.default.find(item => item.id === id)
  if (!exercise) throw RangeError('The math refresher is missing from this chapter.')
  return {...exercise, title: mathTitles[id]}
}
