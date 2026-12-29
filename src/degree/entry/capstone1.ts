import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Turn a cycle requirement into a time allowance',
    repair: {
      title: 'Account for fixed tasks before dividing by travel',
      why: 'Mechanical Design builds drive requirements from a duty cycle. An initial project brief needs the available motion time before it can promise a speed.',
      url: '/courses/machine/01',
      steps: [
        text('A bench must inspect 12 items per minute in a steady sequence. That leaves 5 s per item. Loading and inspection take 1.5 s in total and cannot overlap the motion.'),
        text('The remaining 3.5 s must cover the complete out-and-back travel of 0.70 m. The mean speed during motion must reach at least 0.20 m/s.'),
        text('A real acceleration ramp can require a higher peak speed. This calculation only sets a lower bound.')
      ]
    },
    checks: [
      numerical('A fixture processes one part per cycle and must sustain 20 parts/min. Loading and inspection take 0.8 s and 0.7 s respectively. Neither overlaps any other activity. The remaining time covers a 0.30 m outbound stroke and equal return. Find the minimum mean speed during travel.',
        'Mean travel speed', 'm/s', 0.4, 0.0001, 'Subtract both fixed times from one cycle and use the full distance traveled.',
        [text('A 3 s cycle leaves 3 − 0.8 − 0.7 = 1.5 s for 0.60 m of motion.'),text('The required mean speed is at least 0.60/1.5 = 0.40 m/s.')],
        'Using the whole travel window at 0.40 m/s just covers the return to the start. The signed displacement over the cycle is zero.',
        [[0.2, '0.20 m/s can result from counting just the outbound stroke or including the stationary time.'], [0, 'The cycle’s net displacement is zero. Speed uses the full distance.']]),
      decide('A fixture must complete a 200 mm move in 1 s, starting and ending at rest. Velocity is continuous and the path is straight. Which statement about peak speed is justified?',
        [['A peak of exactly 200 mm/s suffices.', 'The start and stop consume positive time below that peak.'],
         ['The peak must exceed 200 mm/s.', 'The mean is 200 mm/s and the speed is below it near both endpoints.'],
         ['The peak must be exactly 400 mm/s.', 'A triangular speed profile would give 400 mm/s. Other profiles can enclose the same area.']],
        1, 'Compare the displacement with the area of a rectangle at the proposed peak speed.',
        [text('Even a rectangle at 200 mm/s for 1 s only just supplies the required displacement.'),
         text('A continuous ramp from and to zero removes area. The speed must exceed 200 mm/s somewhere to compensate.')],
        'Linear ramps of 0.2 s each with a 0.6 s plateau would cover the move with a peak of 250 mm/s.')
    ]
  },
  {
    skill: 'Match a verification claim to a measurement location',
    repair: {
      title: 'Identify what the instrument can actually observe',
      why: 'Mechanical Design distinguishes verification of the delivered function from checks on a convenient internal part. The distinction matters when writing acceptance tests.',
      url: '/courses/machine/13',
      steps: [
        text('Suppose a brief limits the error of a marking tip on the work surface to 0.20 mm. A motor encoder measures shaft angle, leaving slack and tip compliance downstream.'),
        text('Measure marks against a reference on the work surface under the specified load. Compare signed mark locations to their commanded locations.'),
        text('An encoder trace can help explain a failed run. Using it alone would require separate bounds on every downstream contribution.')
      ]
    },
    checks: [
      decide('A requirement limits vertical drift at a loaded probe tip over ten minutes. Which record directly measures that quantity during the stated trial?',
        [['The motor encoder record over a ten-minute unloaded run', 'This omits both the operating load and motion between motor and probe.'],
         ['The housing temperature history under the specified load', 'Temperature can explain drift, but a temperature trace alone gives no displacement.'],
         ['The loaded tip position relative to a stable external reference over ten minutes', 'The record follows the specified point, load and duration.']],
        2, 'Name the physical point and the reference that define the reported displacement.',
        [text('The response is the change in vertical coordinate of the tip while loaded.'),text('A stable external reference permits that change to be observed throughout the required period.')],
        'A conformance claim would still need adequate time resolution and measurement uncertainty.'),
      numerical('A slide can deviate by at most 0.07 mm from command. The tool tip can move another 0.04 mm relative to the slide along the same axis. Both signs and simultaneous extremes are possible. What is the largest absolute tip error from command?',
        'Worst-case tip error', 'mm', 0.11, 0.0001, 'Write the tip error as the sum of the slide error and the relative motion.',
        [text('The largest magnitude occurs when the two deviations have the same sign.'),text('The upper bound 0.07 + 0.04 = 0.11 mm can be attained.')],
        'The opposite aligned extreme gives −0.11 mm. Opposing errors could instead yield a smaller magnitude.',
        [[0.03, '0.03 mm occurs when the two extreme errors oppose each other.'], [0.07, 'The slide alone omits motion at the tool.']])
    ]
  },
  {
    skill: 'Distinguish a measured signal from the physical output',
    repair: {
      title: 'Check the instrument model at zero indicated error',
      why: 'Feedback Control separates command, measured output and true output. A concept can satisfy its controller’s target and still miss the physical requirement.',
      url: '/courses/controls/01',
      steps: [
        text('A displacement sensor reads 0.30 mm above the true position everywhere. A controller drives the indicated position to a 15.00 mm target.'),
        text('The actual position is then 14.70 mm even though the indicated error is zero.'),
        text('A reference measurement of the physical travel would identify the constant offset. Repeating the same biased measurement would leave it hidden.')
      ]
    },
    checks: [
      numerical('A controller makes a thermometer indicate exactly 55 °C. Separate calibration shows that the thermometer reads 1.5 degrees below the actual temperature throughout this range. Find the true temperature.',
        'Actual temperature', '°C', 56.5, 0.001, 'Write the displayed temperature in terms of the true temperature before solving.',
        [text('The display equals actual temperature minus 1.5 degrees.'),text('An indication of 55 °C therefore corresponds to 56.5 °C.')],
        'Applying the measured negative bias to 56.5 °C gives the 55 °C indication.',
        [[53.5, 'A true value below the indication would fit a thermometer that reads high.'], [55, '55 °C is the indication before applying the calibration.']]),
      decide('A sensor reports actual position plus an offset, with no rounding. Its displayed position is identical in two trials, but an independent reference shows a 0.10 mm rise in actual position. What changed?',
        [['The offset fell by 0.10 mm.', 'The same reading is possible if the offset cancels the entire true displacement.'],
         ['The offset rose by 0.10 mm.', 'The actual rise and the offset rise would add to a 0.20 mm rise on the display.'],
         ['The offset stayed fixed.', 'A fixed one-to-one relation maps equal readings to equal positions.']],
        0, 'Treat the indicated coordinate as the sum of actual position and a possible offset.',
        [text('The change in the indicated value is zero. A nonzero output change can be canceled by an equal and opposite offset change.'),
         text('Under this measurement model the offset must fall by 0.10 mm. The data alone do not explain what made it change.')],
        'If both readings were rounded, some true motion could go unreported even with a fixed offset.')
    ]
  }
] satisfies Entry[]
