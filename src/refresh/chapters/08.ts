import type {MathCase} from '../catalog'

export default [
  {
    id: '08-01',
    connection: 'Each gear mesh passes on a fraction of the power it receives. The second mesh handles the first mesh’s output.',
    example: 'Two steady stages each pass 90% of their input power. How much of an initial 100 W reaches the output?',
    steps: [
      'After the first stage, 0.90 × 100 W = 90 W remains.',
      'The next stage passes 0.90 × 90 W = 81 W. Its loss is only 9 W because its input is smaller.',
    ],
    prompt: 'Two successive stages transmit 92% and 85% of their own input power. With no other losses or power inputs, what percentage of the original power reaches the output?',
    unit: '%', answer: 78.2, tolerance: 0.01, domain: 'positive',
    range: [75, 82], scale: 'The first stage loses just under a tenth. The next loses a little under fifteen percent of the original power. About four fifths should remain.',
    hint: 'Imagine starting with 100 W. Apply the second percentage to the watts still available after stage one.',
    mistakes: [
      [77, 'Subtracting both losses from the original input overstates the second loss. Only the surviving power enters stage two.'],
      [88.5, 'A mean treats the stages as separate trials. This power passes through both stages in sequence.'],
    ],
    solution: 'The transmitted fraction is 0.92 × 0.85 = 0.782. That is 78.2% of the input power.',
    verify: 'For 100 W entering, 8 W and 13.8 W are lost. The remaining 78.2 W closes the power balance.',
    reference: {label: 'UMass Amherst, gears for motors', url: 'https://make.cs.umass.edu/uc/gears.html'},
  },
  {
    id: '08-02',
    connection: 'A tightening estimate puts a coefficient in the denominator. A symmetric uncertainty in that coefficient generally produces unequal changes in the resulting force.',
    example: 'A force equals 1.8 kN divided by a positive coefficient between 0.15 and 0.20. What is the greatest force?',
    steps: [
      'With a fixed positive numerator, the smaller divisor gives the larger quotient.',
      'At 0.15 the force is 1.8 kN ÷ 0.15 = 12 kN. At 0.20 it falls to 9 kN.',
    ],
    prompt: 'A simplified bolt model gives preload as 2.4 kN divided by K. The dimensionless K is 0.25 with a possible variation of ±20% of that value. Find the lowest preload in this interval.',
    unit: 'kN', answer: 8, tolerance: 0.01, domain: 'positive',
    range: [7, 9], scale: 'The nominal quotient is just under ten kilonewtons. Increasing the divisor by a fifth reduces the quotient by less than a fifth.',
    hint: 'Form the two possible endpoints for K by multiplying its nominal value by the appropriate factors. Which endpoint makes division yield less?',
    mistakes: [
      [12, 'The smaller coefficient gives the upper end of the force range. Try the opposite endpoint.'],
      [7.68, 'Reducing the nominal force by 20% assumes force varies directly with K. Here K is the divisor.'],
    ],
    solution: 'The largest K is 0.25 × 1.20 = 0.30. The smallest load is 2.4 kN ÷ 0.30 = 8 kN.',
    verify: 'Multiplying the lowest preload by its coefficient gives 8 kN × 0.30 = 2.4 kN. The coefficient interval is an assumption about this model.',
    reference: {label: 'NASA RP-1228, Fastener Design Manual', url: 'https://ntrs.nasa.gov/citations/19900009424'},
  },
  {
    id: '08-03',
    connection: 'Before a joint opens, part of a separating load increases bolt tension. The remaining part relieves compression. The magnitude of that relief and the signed change in clamp are different readings.',
    example: 'A 5 kN increase is split between two effects. The first takes 30%. How much goes to the second?',
    steps: [
      'The shares add to a whole, so the remaining fraction is 1 − 0.30 = 0.70.',
      'Multiplying 5 kN by 0.70 gives a second share of 3.5 kN.',
    ],
    prompt: 'A clamped joint stays closed while the separating load increases by 7.5 kN. Bolt tension takes 28% of the increase. The rest reduces clamp force. Find the signed change in clamp force, taking an increase as positive.',
    unit: 'kN', answer: -5.4, tolerance: 0.01,
    range: [-6, -4.5], scale: 'A little under three quarters of the increase goes to relieving compression. The clamp reading falls.',
    hint: 'Take the complement of the bolt fraction. Assign the sign only after deciding whether the clamp reading rises or falls.',
    mistakes: [
      [5.4, 'That is the magnitude of the relief. The requested reading is the change from the earlier clamp value.'],
      [2.1, 'That is the increase in bolt tension. The clamp force changes by the other share, in the opposite sense.'],
    ],
    solution: 'The remaining fraction is 1 − 0.28 = 0.72. The clamp force changes by −0.72 × 7.5 kN = −5.4 kN.',
    verify: 'The bolt gains 2.1 kN and the joint sheds 5.4 kN of compression. Together those effects account for 7.5 kN while contact holds.',
    reference: {label: 'NASA, The Mechanism of Bolt Loading', url: 'https://ntrs.nasa.gov/citations/19930003224'},
  },
  {
    id: '08-04',
    connection: 'A repeating stress record can be described by a center and a swing. The swing is the distance from the center to one extreme.',
    example: 'Stress ranges from −20 to +60 MPa. Find the midpoint and amplitude.',
    steps: [
      'The midpoint is the signed average, (−20 + 60) MPa ÷ 2 = +20 MPa.',
      'The full range is 60 − (−20) = 80 MPa. Half of that gives an amplitude of 40 MPa.',
    ],
    prompt: 'A bracket cycles between −36 MPa in compression and +92 MPa in tension. Find the nonnegative stress amplitude, defined as half the peak-to-peak range.',
    unit: 'MPa', answer: 64, tolerance: 0.01, domain: 'positive',
    range: [55, 75], scale: 'The full swing crosses zero and spans roughly 130 MPa. The amplitude covers only half the trip.',
    hint: 'Keep the minus sign inside parentheses when subtracting the lower extreme.',
    mistakes: [
      [28, 'That is the center of the cycle. Measure the distance from the center to either extreme.'],
      [128, 'That spans the entire trip between extremes. The requested amplitude runs from the center to just one extreme.'],
    ],
    solution: 'The range is 92 − (−36) = 128 MPa. The amplitude is 128 MPa ÷ 2 = 64 MPa.',
    verify: 'The midpoint is +28 MPa. Adding and subtracting 64 MPa reconstructs both signed readings.',
    reference: {label: 'Fairfield University ME 311, fluctuating stress fatigue', url: 'https://faculty.fairfield.edu/wdornfeld/ME311/FluctuatingFatigue.pdf#page=2'},
  },
] satisfies MathCase[]
