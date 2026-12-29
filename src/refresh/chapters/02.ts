import type {MathCase} from '../catalog'

export default [
  {
    id: '02-01',
    connection: 'A controller stores only a few readings. Along a straight segment, a fraction of the elapsed time accounts for the same fraction of the change.',
    example: 'A sensor rises linearly from 8 mm at 40 ms to 20 mm at 100 ms. What does it read at 55 ms?',
    steps: [
      'Start the clock at the first reading. The requested instant is (55 − 40) ÷ (100 − 40) = 1/4 of the way across.',
      'Add that fraction of the rise to the starting height. The reading is 8 mm + (20 − 8) mm ÷ 4 = 11 mm.',
    ],
    prompt: 'A straight segment joins a position of 46 mm at 20 ms to 16 mm at 100 ms. Find the position at 50 ms.',
    unit: 'mm', answer: 34.75, tolerance: 0.01,
    range: [31, 39], scale: 'The sample is just before the midpoint in time. On this falling line the reading should be a little above the midpoint of the two positions.',
    hint: 'Use the time since 20 ms as the numerator. The change in position points downward on this graph.',
    mistakes: [
      [31, 'Half the final timestamp is not halfway along this segment. Subtract the first timestamp at both ends.'],
      [-11.25, 'That is the change from the first position. The requested reading includes the starting position.'],
    ],
    solution: 'The fraction is (50 − 20) ÷ (100 − 20) = 3/8. The reading is 46 mm + (3/8)(16 − 46) mm = 34.75 mm.',
    verify: 'From the other end, move back through five eighths of the 30 mm drop. Adding 18.75 mm to 16 mm gives the same position.',
    reference: {label: 'OpenStax Calculus I §3.4, rates of change', url: 'https://openstax.org/books/calculus-volume-1/pages/3-4-derivatives-as-rates-of-change'},
  },
  {
    id: '02-02',
    connection: 'A local rate estimate can use one reading on either side of an instant. Count the time across the entire window.',
    example: 'Velocity reads +1.0 m/s at 0.1 s before a trigger and +1.8 m/s at 0.1 s after it. What is the centered rate of change?',
    steps: [
      'The readings are 0.1 s + 0.1 s = 0.2 s apart. The trigger divides this interval in half.',
      'Divide the velocity change by that full interval. The rate is (1.8 − 1.0) m/s ÷ 0.2 s = +4 m/s².',
    ],
    prompt: 'A drive reads +0.72 m/s exactly 40 ms before a mark and +0.48 m/s exactly 40 ms after it. Estimate acceleration at the mark by a centered difference.',
    unit: 'm/s²', answer: -3, tolerance: 0.01,
    range: [-5, -2], scale: 'The drive loses about a quarter of a meter per second in a little under a tenth of a second. The slope is negative.',
    hint: 'Go from the earlier sample to the mark, then on to the later sample. Convert the combined duration to seconds.',
    mistakes: [
      [-6, 'Using a single half-window doubles the slope. Travel across both halves of the interval.'],
      [-0.003, 'That number fits a change per millisecond. To report change per second, express the window in seconds.'],
    ],
    solution: 'The interval is 80 ms = 0.080 s. The velocity change is 0.48 − 0.72 = −0.24 m/s. Their quotient is −3 m/s².',
    verify: 'This is an average across the window. It gives the exact local acceleration on a straight velocity segment. A corner at the mark may have two different slopes.',
    reference: {label: 'OpenStax Calculus I §3.4, rates of change', url: 'https://openstax.org/books/calculus-volume-1/pages/3-4-derivatives-as-rates-of-change'},
  },
  {
    id: '02-03',
    connection: 'To find distance traveled, split the velocity trace at zero and add the magnitudes of the areas. On a straight ramp, the time to zero follows from the fraction of the total drop.',
    example: 'Velocity falls linearly from +2 to −6 cm/s over 12 s. How long after the start does the direction change?',
    steps: [
      'Reaching zero uses 2 cm/s of the full 8 cm/s drop. The units cancel in the fraction 2/8.',
      'One quarter of 12 s is 3 s. The remaining time belongs to motion in the opposite direction.',
    ],
    prompt: 'A straight velocity ramp begins at +9 cm/s when the clock reads 4 s. It reaches −3 cm/s at 12 s. At what clock reading is the velocity zero?',
    unit: 's', answer: 10, tolerance: 0.01, domain: 'positive',
    range: [8.5, 11.5], scale: 'The positive starting value is larger in magnitude than the negative endpoint. Zero occurs in the second half of this ramp.',
    hint: 'Find the fraction of the full drop needed to reach zero. Apply it to the interval, then restore the starting time.',
    mistakes: [
      [6, 'That is a duration measured from the first sample. Which number was on the clock at that sample?'],
      [8, 'The midpoint would work if the two endpoint speeds matched. The larger speed needs a longer part of the ramp.'],
    ],
    solution: 'The drop to zero uses 9/(9 + 3) = 3/4 of the ramp. The clock reads 4 s + (3/4)(12 − 4) s = 10 s.',
    verify: 'The slope is −1.5 cm/s². Over the final 2 s it carries zero down to −3 cm/s.',
    reference: {label: 'OpenStax Calculus I §5.4, net change', url: 'https://openstax.org/books/calculus-volume-1/pages/5-4-integration-formulas-and-the-net-change-theorem'},
  },
  {
    id: '02-04',
    connection: 'A controller setting must satisfy every limit at once. Convert each limit into an interval for the same unknown, then keep the overlap.',
    example: 'An 11 s move includes a pause of at least 2 s. Travel takes at least 7 s. What pause durations fit?',
    steps: [
      'Call the pause p. Travel time is 11 s − p, so 11 s − p ≥ 7 s. Subtracting 11 s gives −p ≥ −4 s.',
      'Reverse the inequality when multiplying both sides by −1. The pause must satisfy 2 s ≤ p ≤ 4 s.',
    ],
    prompt: 'A fixed 18 s cycle consists only of a pause followed by travel. The pause must last from 3 to 8 s inclusive. Travel needs at least 11.5 s. What is the longest allowed pause?',
    unit: 's', answer: 6.5, tolerance: 0, domain: 'positive',
    range: [5, 8], scale: 'Travel uses nearly two thirds of the cycle. A pause close to one third should fit.',
    hint: 'Write travel time as total time minus pause. Compare the upper bound this gives with the stated pause cap.',
    mistakes: [
      [8, 'That satisfies the pause cap alone. Check how much travel time would be left.'],
      [3, 'That is the shortest permitted pause. Increase it until a limit just binds.'],
    ],
    solution: 'From 18 s − p ≥ 11.5 s, the pause p is at most 6.5 s. Intersecting with 3 to 8 s leaves 3 to 6.5 s. The maximum is 6.5 s.',
    verify: 'The longest pause leaves exactly 11.5 s for travel. Any longer would violate the travel condition.',
    reference: {label: 'OpenStax Calculus I §4.7, constrained optimization', url: 'https://openstax.org/books/calculus-volume-1/pages/4-7-applied-optimization-problems'},
  },
] satisfies MathCase[]
