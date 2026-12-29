import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Scale a rate in both numerator and denominator',
    repair: {
      title: 'Convert one measured interval',
      why: 'A program can perform every arithmetic operation correctly while returning a speed in the wrong units.',
      url: '/math/10-02',
      steps: [
        text('A wire feeder delivers 4.8 m per minute. Imagine a one-minute trial and convert both the wire length and the elapsed time.'),
        text('The feed is 4800 mm in 60 s, or 80 mm/s. The length number grows, while expressing the rate per second divides that larger number by 60.'),
        text('Multiply 80 mm/s by 60 s to reconstruct the original 4.8 m delivery.')
      ]
    },
    checks: [
      numerical('A metering pump delivers 3.6 L/min steadily. A data sheet uses mL/s. What number belongs on it?',
        'Flow rate', 'mL/s', 60, 0.001, 'How many milliliters arrive over sixty seconds?',
        [text('One minute of delivery is 3.6 × 1000 = 3600 mL.'),text('Spread over 60 s this gives 3600/60 = 60 mL/s.')],
        'A ten-second collection would hold 600 mL. Six such collections give 3.6 L.',
        [[3600, 'The rate is 3600 mL per minute. The requested interval is shorter.'], [0.06, 'The pump delivers 0.06 liters each second. Convert the volume too.']]),
      decide('A label gives a conveyor speed of 0.40 m/s. Which expression gives the numerical speed in millimeters per minute?',
        [['0.40 × 1000 / 60', 'A minute contains sixty one-second deliveries. The distance accumulates.'],
         ['0.40 / 1000 × 60', 'The millimeter count for a given distance exceeds its meter count.'],
         ['0.40 × 1000 × 60', 'Each second contributes 400 mm. The requested interval contains 60 seconds.']],
        2, 'Ask how far the belt travels in a full minute before changing the length unit.',
        [text('At a constant 0.40 m/s the belt advances 24 m in one minute.'),
         text('There are 1000 mm in each meter. The requested rate is 24 000 mm/min.')],
        'A one-second trial at the converted rate gives 24 000/60 = 400 mm.')
    ]
  },
  {
    skill: 'Recover an input from scale and offset',
    repair: {
      title: 'Find the zero reading before dividing',
      why: 'Converting a sensor log requires a rule that works when the instrument displays a nonzero value at zero input.',
      url: '/math/03-02',
      steps: [
        text('A balance sends a reading of 30 with an empty tray and 180 with a 5 kg standard. Assume a straight calibration line.'),
        text('The change is 150 divisions over 5 kg, or 30 divisions per kilogram. At a reading of 120 the net signal is 120 − 30 = 90 divisions, which corresponds to 3 kg.'),
        text('Substitute back. A 3 kg load contributes 90 divisions above the empty reading, giving 120.')
      ]
    },
    checks: [
      decide('A dial reads 41 divisions at 0 mm gap and 29 divisions at 3 mm gap. The readings vary linearly. Which rule gives the gap in millimeters from a reading r?',
        [['(r − 41)/4', 'A wider gap gives a smaller reading. This rule gives a negative gap at the second reference.'],
         ['(41 − r)/4', 'Each millimeter removes four divisions from the starting value.'],
         ['(41 − r)/12', 'Twelve divisions span three millimeters, so they represent more than one millimeter.']],
        1, 'Evaluate each candidate at both reference settings.',
        [text('The slope of the displayed value is (29 − 41)/3 = −4 divisions per millimeter.'),
         text('Write r = 41 − 4g and isolate g to obtain (41 − r)/4.')],
        'The midpoint reading 35 should correspond to a 1.5 mm gap.'),
      numerical('A load sensor reports 80 counts at zero load. Each additional newton adds 12 counts. What applied force corresponds to a reading of 260 counts?',
        'Force', 'N', 15, 0.001, 'Separate the unloaded reading from the contribution of the force.',
        [text('The load accounts for 260 − 80 = 180 counts.'),text('Divide by 12 counts per newton to obtain 15 N.')],
        'The forward calculation gives 80 + 12 × 15 = 260 counts.',
        [[180, 'The change in the sensor reading is 180 counts. The force still needs its scale factor.'], [260/12, 'Dividing the full reading also treats the unloaded offset as force.']])
    ]
  },
  {
    skill: 'Count the gaps between observations',
    repair: {
      title: 'List the first few time stamps',
      why: 'A missing endpoint changes an elapsed time, a mean speed or the size of the record a calculation needs.',
      url: '/math/01-01',
      steps: [
        text('A test begins at 8 s. Readings at 8, 10, 12 and 14 s span three two-second gaps. The elapsed time is 6 s.'),
        text('For n equally spaced readings with both ends included, there are n − 1 gaps. If a test excludes its stop time, list the last included instant first.'),
        text('Excluding 14 s in this example leaves three readings. The last one occurs at 12 s.')
      ]
    },
    checks: [
      numerical('A light gate logs every 25 ms without gaps. The record contains 49 readings. How much time separates the first reading from the last?',
        'Elapsed time', 's', 1.2, 0.0001, 'Two readings one interval apart already account for both endpoints of that interval.',
        [text('The 49 readings span 48 intervals of 25 ms.'),text('The span is 1200 ms, which equals 1.2 s.')],
        'There are 40 intervals per second. Forty-eight intervals take one fifth of a second longer.',
        [[1.225, '49 intervals would require a reading before or after the given set.'], [1200, '1200 is the time in milliseconds. Express the same span in seconds.']]),
      decide('A controller records at 0 s and every 0.2 s thereafter. A report keeps readings with 0.4 ≤ t < 1.2 seconds. Which readings belong in it?',
        [['0.4, 0.6, 0.8, 1.0', 'The first endpoint qualifies. The reading exactly at 1.2 s belongs outside this interval.'],
         ['0.4, 0.6, 0.8, 1.0, 1.2', 'The right inequality is strict, so it excludes 1.2 s.'],
         ['0.6, 0.8, 1.0, 1.2', 'This includes the stop and excludes the start. Read each inequality in the stated direction.']],
        0, 'Test equality separately at each boundary.',
        [text('Use multiples of 0.2 s. The first admissible multiple is 2 and the last is 5.'),
         text('The four retained readings end one interval before 1.2 s.')],
        'An adjacent report starting at 1.2 s can include that instant once without duplicating a row.')
    ]
  }
] satisfies Entry[]
