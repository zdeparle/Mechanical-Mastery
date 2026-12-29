/** Carry ungraded notes only across a checked pair of written editions.
 * Positions, section order, controls and figure settings must agree.
 * If the prompt changed, keep it alongside the previous response instead
 * of pre-filling an answer to the new question. Section numbers are 1-based.
 * No film, clip, exam or assessment keys are aliased. */
type Revision = { previous: string; current: string; prompts?: Record<number, string> }
export const corrections: Record<string, Revision> = {
  '02-04': { previous: 'read-a21c05f114f9c4f7', current: 'read-cb1a1a19f98c2366' },
  '04-01': { previous: 'read-cc9746fab94f4fa3', current: 'read-1fa47013afe834b7' },
  '08-01': { previous: 'read-724bd471d41e497e', current: 'read-f75c3ae5011a3646' },
  '09-04': { previous: 'read-bb485238d75e9871', current: 'read-e98831ad9cbbfdb9' },
  '11-02': { previous: 'read-a50404651e249293', current: 'read-26cd2e34aa53d935' },
  '11-03': {
    previous: 'read-eddf996a17955606',
    current: 'read-82f36fa92bc7d8c5',
    prompts: {
      5: 'At a wall temperature of 100 °C, would emissivity 0.30 or 0.90 admit less net radiative heat?',
    },
  },
  '12-02': { previous: 'read-b307fa2940cfbf84', current: 'read-fa88b4e3d78eeafb' },
}
export function earlierReading(skill: string, version: string) {
  const entry = Object.hasOwn(corrections, skill) ? corrections[skill] : undefined
  return entry?.current === version ? entry : undefined
}
