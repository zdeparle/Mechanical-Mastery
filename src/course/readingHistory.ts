/** Carry ungraded notes only across checked pairs of written editions.
 * Positions, section order, controls and figure settings must agree.
 * If the prompt changed, keep it alongside the previous response instead
 * of pre-filling an answer to the new question. Section numbers are 1-based.
 * No film, clip, exam or assessment keys are aliased. */
type Prior = { previous: string; prompts?: Record<number, string> }
type Revision = Prior & { current: string; older?: Prior[] }
export const corrections: Record<string, Revision> = {
  '01-04': {
    previous: 'read-0c57f529aefbb802',
    current: 'read-fdcc6bdc1364938f',
  },
  '02-03': {
    previous: 'read-1eb135efc07bff94',
    current: 'read-b52831ffb7f8e69f',
  },
  '02-04': {
    previous: 'read-cb1a1a19f98c2366',
    current: 'read-2003bd8fd0c60296',
    older: [
      {previous: 'read-7e040da9b24325d0'},
      {
        previous: 'read-a21c05f114f9c4f7',
      },
    ],
  },
  '03-03': {
    previous: 'read-aafccc68aa49c479',
    current: 'read-eb5c0b350121a053',
  },
  '03-04': {
    previous: 'read-adf6dcf103d443a6',
    current: 'read-70631d2978d55915',
  },
  '04-01': {
    previous: 'read-1fa47013afe834b7',
    current: 'read-9ee615e99da3813b',
    older: [
      {
        previous: 'read-cc9746fab94f4fa3',
      },
    ],
  },
  '04-02': {
    previous: 'read-8fc2c23eda329bdb',
    current: 'read-140567efd153d5c0',
  },
  '05-02': {
    previous: 'read-e9925734b1b49ab8',
    current: 'read-6a7e8c48aaee9def',
    older: [{previous: 'read-79fc5c869a9f6dcc'}],
  },
  '06-03': {
    previous: 'read-89c5869235787514',
    current: 'read-74f31c20475be874',
  },
  '08-01': {
    previous: 'read-f75c3ae5011a3646',
    current: 'read-74d0ddbb5e27f8aa',
    older: [
      {
        previous: 'read-724bd471d41e497e',
      },
    ],
  },
  '08-02': {
    previous: 'read-6fa14d139f13cae5',
    current: 'read-383babf3be17caab',
    older: [{previous: 'read-55bb848fae0b685d'}],
  },
  '08-04': {
    previous: 'read-94d91bb331738899',
    current: 'read-9a56e934e62ea572',
  },
  '12-04': {
    previous: 'read-522debea4523010b',
    current: 'read-31b610502282565b',
  },
  '09-04': {
    previous: 'read-e98831ad9cbbfdb9',
    current: 'read-c13bc22454c324c0',
    older: [
      {
        previous: 'read-bb485238d75e9871',
      },
    ],
  },
  '10-02': {
    previous: 'read-1d594a7351599d65',
    current: 'read-5d0dbf4a5fbb4cee',
  },
  '10-03': {
    previous: 'read-630196b8591c8c46',
    current: 'read-643fc469338a624c',
  },
  '11-02': {
    previous: 'read-26cd2e34aa53d935',
    current: 'read-aabfdbd2e131668f',
    older: [
      {
        previous: 'read-a50404651e249293',
      },
    ],
  },
  '11-03': {
    previous: 'read-eddf996a17955606',
    current: 'read-82f36fa92bc7d8c5',
    prompts: {
      '5': 'At a wall temperature of 100 °C, would emissivity 0.30 or 0.90 admit less net radiative heat?',
    },
  },
  '11-04': {
    previous: 'read-68bd65322a0db521',
    current: 'read-0057cee5334b36c6',
  },
  '12-02': {
    previous: 'read-fa88b4e3d78eeafb',
    current: 'read-e12d4dce20fada7c',
    older: [
      {
        previous: 'read-b307fa2940cfbf84',
      },
    ],
  },
  '12-03': {
    previous: 'read-6cd564d6db70bf3c',
    current: 'read-158d1a54112bf6a3',
  },
}
export function earlierReading(skill: string, version: string) {
  const entry = Object.hasOwn(corrections, skill) ? corrections[skill] : undefined
  return entry?.current === version ? entry : undefined
}

/** Each earlier edition was checked against the current questions, order and
 * controls. Never infer an alias from a similar version or another lesson. */
export function earlierReadings(skill: string, version: string): Prior[] {
  const prior = earlierReading(skill, version)
  return prior ? [prior, ...(prior.older ?? [])] : []
}
