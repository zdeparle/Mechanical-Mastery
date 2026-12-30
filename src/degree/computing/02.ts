import figures from '../figures/computing/02'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'02', title:'Samples, indices and intervals',
  question:'A displacement log has 101 rows at 50 Hz. Did the test run for 2.00 seconds or 2.02 seconds?',
  goals:['Locate a sample by index and a physical event by time.','Pair adjacent readings without losing an interval or shifting a time stamp.','Separate net motion from sampled travel and identify what the log cannot tell you.'],
  needs:['Variables, subtraction and division','The meaning of a sample rate'],workshop:'01-03',
  onPaper: {
    after:"A slice includes its start",
    title:"Separate shaft runout from a drifting zero",
    ask:"A probe measures a shaft at 10 revolutions per second. The logger takes exactly four samples per turn at equal intervals, starting at a fixed mark. In μm the list x is [13, 9.5, 8, 12.5, 15, 11.5, 10, 14.5, 17]. Model each reading as an initial baseline, a constant drift rate times elapsed time and a repeatable offset for that angular position. The four offsets sum to zero. Which two Python slices isolate the drift? Recover the rate, baseline and offsets.",
    steps:[
      {text:"Count intervals between matching angles. Pair x[:-4] with x[4:] to obtain indices (0, 4) through (4, 8). Each pair is one turn apart. The shared sample at index 4 has a role in two comparisons."},
      {text:"Subtract earlier from later. All five differences equal +2 μm. The angular offset cancels, leaving the drift in one tenth of a second.",
        math:"b=\\frac{2\\ \\mathrm{\\mu m}}{4/(40\\ \\mathrm{Hz})}=20\\ \\mathrm{\\mu m/s}"},
      {text:"Remove 0.5 μm per index from the first four readings. These four corrected values include each angular position once. Their mean is the initial baseline.",
        math:"[13,9,7,11]\\ \\mathrm{\\mu m}\\quad\\Longrightarrow\\quad x_0=10\\ \\mathrm{\\mu m}"},
      {text:"Subtracting the baseline gives the four offsets (+3, −1, −3, +1) μm. Giving all nine samples equal weight after drift removal would count the mark three times and each other angle twice."},
    ],
    verify:"At index 8 the time is 0.20 s and the mark has come around twice. Baseline 10, drift 4 and offset 3 add to 17 μm. Without the zero-sum convention a constant could move between the baseline and all four offsets.",
  },
  sections:[
    s('Put time next to the index',
      t('In a Python list, index zero selects the first element and index −1 selects the last. With uniform sampling at frequency f and no drops, the record with index i arrives i/f seconds after the first sample. A log containing N rows ends at index N − 1.'),
      t('At 50 Hz the spacing is 20 ms. The 101 rows have 100 gaps, so the first-to-last span is two seconds. If a data logger assigned each row to a full exposure interval, the total exposure time could answer a different question. Check the instrument’s definition.',String.raw`t_i=t_0+i/f,\qquad t_{N-1}-t_0=(N-1)/f`),
      py('A fixture has a fixed encoder zero offset. Subtract the first reading to recover the change in position in millimeters.',
`x_mm = [18, 22, 27, 25, 19]
change = x_mm[-1] - x_mm[0]
print(len(x_mm), change)`,'5 1','The first number counts rows. The second is the signed displacement in millimeters. The instrument zero cancels.')),
    s('A slice includes its start',
      t('A slice x[1:4] returns the elements with indices 1, 2 and 3. Excluding the stop lets x[:k] and x[k:] meet without sharing an element. When calculating slopes, however, neighboring intervals should share an endpoint.'),
      py('Use two slices with one-sample offset. zip pairs elements in order. The list comprehension evaluates the expression on the left once for each resulting pair.',
`x = [18, 22, 27, 25, 19]
steps = [b - a for a, b in zip(x[:-1], x[1:])]
print(steps)`,'[4, 5, -2, -6]','The five positions make four steps. Summing them gives the same +1 mm as the endpoint subtraction.'),
      t('Take nine samples at times 0 through 8 s. The slice x[1:8:3] keeps indices 1, 4 and 7. The step of three changes the clock spacing to 3 s, giving two intervals over 6 s. The stop need not land on a selected index. The expression range(1, 8, 3) supplies these same three indices to a loop.'),
      t('For adjacent pairs, let i denote the left endpoint and take i from range(len(x) - 1). The largest possible i is then len(x) - 2, which still has a neighbor at i + 1. Write the pair of indices on the first and last visits before trusting an interval calculation.'),
      t('Check that the data arrays have the intended lengths. Plain zip stops at the shorter input. A dropped time stamp in a second channel can silently destroy the physical pairing even if the lengths happen to match.')),
    s('Choose the time of the result',
      t('A secant slope is an average over an interval. Plot it at the midpoint when that convention is useful, and record the convention. Under constant acceleration it equals the instantaneous velocity there. Under arbitrary acceleration the midpoint can have a different velocity.'),
      t('Sum absolute steps to obtain travel visible in the record. With exact sample values and continuous one-dimensional travel this is a lower bound. A reversal between samples can increase the actual distance. Measurement noise can also invent apparent movement, so the bound depends on the exact-reading assumption.'))
  ],
  worked:[
    ex('A short return stroke','Positions in mm are 18, 22, 27, 25 and 19 at 0.01 s intervals. Find the signed mean velocity and time-averaged speed over the record. Assume linear motion between readings.',[
      t('The net change is +1 mm in 0.04 s, giving +25 mm/s.'),
      t('Travel adds magnitudes. The listed positions require at least 4 + 5 + 2 + 6 = 17 mm of motion. Dividing by 0.04 s gives 425 mm/s for the piecewise linear reconstruction.')],
      'The magnitude of mean velocity cannot exceed mean speed for this same reconstruction.'),
    ex('A trigger split','The trigger sample is at index 4 in a ten-row list. Keep it on both sides of a comparison so each side includes the transition. Which slices work?',[
      t('Use readings[:5] for indices 0 through 4 and readings[4:] for 4 through 9. There are five and six points.'),
      t('These groups contain four and five intervals. Their durations add to the original nine intervals. Duplicating one endpoint is intentional here.')],
      'If you later count distinct samples, subtract the shared one.'),
    ex('A lidar with unequal sample intervals','A lidar reports positions of 0, 0.12 and 0.36 m at 0, 0.01 and 0.05 s. Assume straight-line interpolation between readings. Compare the second interval’s mean speed with that over the full record.',[
      t('The second interval lasts 0.04 s and covers 0.24 m, giving 6 m/s. The first has 12 m/s for only 0.01 s.'),
      t('Position increases on both segments, so distance equals the positive displacement here. Divide 0.36 m by 0.05 s to get 7.2 m/s. Simply averaging 12 and 6 would give unequal intervals equal weight.')],
      'The overall result belongs closer to the speed that lasted longer.')
  ],
  practice:[
    num('A high-speed sensor records 401 equally spaced points at 2000 samples per second. Find the elapsed time between its first and last readings.','Duration','ms',200,.01,'Mark the index of the last point.',[t('There are 400 intervals. At 0.5 ms per interval the time span is 200 ms.')],'Two adjacent readings would span exactly 0.5 ms.',[[200.5,'You counted each row as a full interval.']]),
    num('A probe reports positions [3, −1, 4, 2] mm. Find total travel for a straight-line interpolation between successive readings.','Travel','mm',11,.001,'Keep the magnitudes of the differences.',[t('The three displacements are −4, +5 and −2 mm. Their magnitudes sum to 11 mm.')],'The endpoints alone differ by just 1 mm.',[[1,'The endpoints tell you how far apart the two positions are. Include both reversals.']]),
    decide('A strain record has indices 0 through 9. Which slice selects the last three readings without hardcoding the length?',[
      ['strain[-3:-1]','The exclusive stop drops the final sample.'],['strain[3:]','That starts at the fourth reading.'],['strain[-3:]','Starting three entries from the end and omitting the stop includes the last entry.']],2,'What element does index −1 select?',[t('A list of length ten starts its last three readings at index seven. The negative index −3 reaches that same place.')],'Try a four-element list. The selected indices should be 1, 2 and 3.'),
    num('A cart moves with constant acceleration. Its position changes from 0.18 m at 0.10 s to 0.34 m at 0.14 s. What is its velocity at 0.12 s?','Midpoint velocity','m/s',4,.001,'The velocity ramp is straight on this interval.',[t('The average velocity is 0.16/0.04 = 4 m/s. A linear velocity function has this value at its midpoint.')],'The same interval evidence would give only an average if the acceleration varied arbitrarily.')
  ],
  assignment:assignment('Reconcile the two odometers','The raw time stamps in seconds are [0, 0.2, 0.5, 0.6, 1.0]. The corresponding signed encoder counts are [10, 18, 21, 13, 9]. Each count is 0.5 mm. Model position as linear within each interval.',[
    'Build paired slices and calculate the four interval velocities in mm/s.',
    'Report signed displacement, total travel, average velocity and the time-averaged speed over the full record under this interpolation model.',
    'Compare the velocity from endpoint subtraction with the arithmetic mean of your four slopes. Explain the difference.',
    'Set aside the interpolation assumption and describe a motion that could increase the true distance while preserving every count.'
  ],[
    t('The displacements are +4, +1.5, −4 and −2 mm over gaps of 0.2, 0.3, 0.1 and 0.4 s. The velocities are +20, +5, −40 and −5 mm/s.'),
    t('Over one second the displacement is −0.5 mm and the sampled travel is 11.5 mm. The corresponding rates are −0.5 and 11.5 mm/s.'),
    t('The arithmetic mean of the four slopes is −5 mm/s. Weight each velocity by its interval duration to recover the endpoint answer. A short excursion and return between the last two readings adds unobserved travel.'),
    py('Check the unequal intervals by reconstructing displacement from the slopes. Keep all intermediate values unrounded.',
`time_s = [0, 0.2, 0.5, 0.6, 1.0]
counts = [10, 18, 21, 13, 9]
dt = [b-a for a,b in zip(time_s[:-1], time_s[1:])]
dx = [0.5*(b-a) for a,b in zip(counts[:-1], counts[1:])]
v = [x/t for x,t in zip(dx, dt)]
print([round(u, 2) for u in v], round(sum(u*t for u,t in zip(v, dt)), 2))`,'[20.0, 5.0, -40.0, -5.0] -0.5','The four velocities are in mm/s. Their duration-weighted sum recovers the signed difference of the first and last encoder readings in mm.')
  ]),
  readings:[pythonDoc('Lists and slices','introduction','Draw the boundary between the first k readings and the remaining readings.'),pythonDoc('List comprehensions and paired iteration','datastructures','Trace how the expression inside a comprehension changes with each pair.')]
} satisfies Week
