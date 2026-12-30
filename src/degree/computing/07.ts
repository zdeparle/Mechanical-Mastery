import figures from '../figures/computing/07'
import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'07', title:'Missing sensor readings',
  question:'A logger lost one sample during a braking test. Can you still report the impulse?',
  goals:['Parse a small delimited file while preserving row order, units and missing values.','Join samples by acquisition time and detect an interval that the data cannot resolve.','Report a bounded quantity when a unique reconstruction is unavailable.'],
  needs:['Lists, loops and functions','Linear interpolation between samples'],workshop:'03-04',
  onPaper: {
    after:"Report what the data support",
    title:"Bound a metering run with three missing rows",
    ask:"A meter reports volume flow in L/s at times 0, 1, 2, 3 and 4 s. Only the first and last readings survive, 3 and 5 L/s respectively. Flow stays nonnegative and changes by at most 2 L/s in each one-second step. Assume a straight segment between each pair of scheduled readings, including the missing ones. Find the sharp bounds on delivered volume. Can the log establish delivery of at least 15 L?",
    steps:[
      {text:"Retain every scheduled time. At index i a candidate has to be reachable from the first reading and still able to reach the last. Intersect the two ranges, with flows in L/s.",
        math:"3-2i\\le q_i\\le3+2i,\\quad 5-2(4-i)\\le q_i\\le5+2(4-i)"},
      {text:"Take the larger lower bound including zero and the smaller upper bound at each index. The lower sequence in L/s is [3, 1, 1, 3, 5] and the upper is [3, 5, 7, 7, 5]. Both sequences obey every consecutive change limit."},
      {text:"Each internal flow has a positive weight of one second in the four trapezoids. Both extremes are therefore attainable, giving 9 L through 23 L.",
        math:"V=\\left(\\frac{q_0+q_4}{2}+q_1+q_2+q_3\\right)(1\\ \\mathrm s)"},
      {text:"The 15 L target is undecided. A single line drawn directly between the surviving readings gives 16 L, just one possible reconstruction."},
    ],
    verify:"Reverse the lower sequence in time and replace every rate q by 8 − q in L/s. This yields the upper sequence. Their volumes must therefore add to 8 × 4 = 32 L, which agrees with 9 + 23.",
  },
  sections:[
    s('A file contains text first',
      t('A comma-separated record comes from an instrument with its own conventions. Read the file header and the operating notes together. In this exercise the first field is elapsed time in milliseconds. The second is force in newtons. A blank force means missing data. Negative force is allowed.'),
      py('The standard csv reader respects field boundaries and quoted text. A dictionary reader uses the column names in the first row. This short example uses an in-memory file so it also runs without a separate download.',
`from csv import DictReader
from io import StringIO

data = """ms,force_N
0,0
20,42
40,
60,-4"""
forces = []
for row in DictReader(StringIO(data)):
    field = row["force_N"].strip()
    forces.append(float(field) if field else None)
print(forces)`,'[0.0, 42.0, None, -4.0]','The string containing the digit zero is present, so it converts to zero. The empty field retains a separate marker. This trace assumes both columns are present on every row. A short row can give None before strip runs, so check the raw field before calling a string method.'),
      t('A short row, a blank cell and the text nan can all leave you without a usable reading. A missing column value can arrive as None. A present blank becomes an empty string after strip(). The text nan converts successfully to a nonfinite float. Test for a missing field before stripping it, catch ValueError around conversion of nonempty text, then check the converted number with isfinite. Keep the original row number and the reason for each failure.'),
      t('Validate the header before starting a study. Keep the raw file and the reason for rejecting each faulty row. A conversion failure should point back to its original line. Record when an instrument uses a special numeric code for a missing reading.')),
    s('Find the interval that changed',
      t('Two channels at the same nominal sampling rate can miss different events. Pairing them by row number can match a force to a position measured well after the load changed. Use time stamps on a shared clock or a measured clock offset.'),
      py('A recorder should produce a sample every 10 ms. Find the indices at which a gap exceeds one normal interval. A real clock with jitter also needs a tolerance.',
`t_ms = [0, 10, 20, 40, 50]
gaps = [(i, b-a) for i, (a, b) in
        enumerate(zip(t_ms, t_ms[1:])) if b-a > 10]
print(gaps)`,'[(2, 20)]','The pair starting at index 2 runs from 20 to 40 ms. A reading at 30 ms would complete the nominal schedule.'),
      t('A repeated or decreasing time stamp calls for a different check. Sorting can conceal a clock reset. Investigate the acquisition record and split runs at verified resets before using differences as durations.')),
    s('Report what the data support',
      t('The area under a force history gives impulse. You can integrate the measured portions under a declared reconstruction rule. A missing interval requires a separate assumption about the force within it. Endpoint values alone cannot rule out a short pulse.'),
      t('Read forces of −8 N, +4 N, a blank and +6 N at 0, 30, 50 and 90 ms. Only the first pair has two measured ends. With force linear there, the signed area is duration times mean endpoint force.',String.raw`J_{0:30}=0.030\,\frac{-8+4}{2}=-0.060\ \mathrm{N\,s}`),
      t('Both remaining intervals touch the blank. Their combined missing duration is 60 ms. Dropping just the row and joining the surrounding readings would introduce a new force history.'),
      t('If an independently justified bound holds throughout a gap, multiply the two force limits by the gap duration to bound the missing contribution. Use seconds for an impulse in N·s.',String.raw`F_{\min}\Delta t\le J_{\rm gap}\le F_{\max}\Delta t`),
      t('A straight segment across a gap is a candidate reconstruction. Keep a separate flag that lets another analyst repeat the calculation without that choice.'))
  ],
  worked:[
    ex('A gap after the force ramp','A force rises linearly from 0 to 80 N over 20 ms. The following 15 ms are unrecorded, with force known only to lie in [0, 100] N. Bound total impulse.',[
      t('The recorded triangle has area 0.5 × 80 × 0.020 = 0.80 N·s.'),
      t('The missing interval contributes between zero and 100 × 0.015 = 1.50 N·s. Total impulse lies from 0.80 to 2.30 N·s.')],
      'The uncertainty from the short gap is larger than the measured contribution. A single reported value would need additional evidence.'),
    ex('Two channels, one event','The force channel samples at 0, 10 and 20 ms. At 10 ms you need interface speed. The motion channel records 1.2 m/s at 6 ms and 1.8 m/s at 18 ms. Assume a shared time origin and linear speed.',[
      t('The sample sits four milliseconds into a twelve-millisecond gap. Interpolation gives 1.2 + (1.8 − 1.2)/3 = 1.4 m/s.'),
      t('A 50 N force along the motion then delivers 70 W at that instant. This is instantaneous power, so no time interval multiplies the result.')],
      'Pairing the second row from each file gives 90 W. That uses a velocity measured eight milliseconds later.'),
    ex('One missing component','A raw force entry is blank in a file whose remaining two values are 12 and −12 N. Is the average of all three records zero?',[
      t('The mean of the two observed values is zero. It says nothing unique about the average over all three scheduled observations.'),
      t('With an independent bound of ±30 N on the missing value, the three-sample arithmetic mean is in [−10, 10] N.')],
      'For an average over time, you would also need the interval weights and a model between observations.')
  ],
  practice:[
    discrete(num('A sensor should record every 4 ms. Consecutive available time stamps are 12 and 32 ms on the original regular grid. How many scheduled readings are missing?', 'Missing readings','',4,0,'Count the interior time stamps.',[t('The gap spans (32 − 12)/4 = 5 recording intervals. The record at 32 ms is present, so 5 − 1 = 4 readings are missing, at 16, 20, 24 and 28 ms.')],'Five intervals contain four missing interior records.'),{count:['reading','readings','sample','samples']}),
    num('The verified part of an impulse is +1.3 N·s. A missing 8 ms interval has a force between −60 and +25 N. Find the smallest possible total impulse.','Lower bound','N·s',.82,.0001,'Use the most negative force for the whole gap.',[t('The lower limit is attained by holding −60 N for the entire gap. Over 0.008 s this contributes −0.48 N·s, so the least total impulse is 1.3 − 0.48 = 0.82 N·s.')],'The upper extreme is 1.50 N·s.'),
    decide('Two instruments each export 400 timestamped rows. One clock resets halfway through. They run at the same known rate and record a common marker before and after the reset. How should readings be paired?',[
      ['Pair rows with the same file index.','Equal lengths do not establish simultaneous samples.'],['Align each segment on its shared marker.','A known synchronization marker can establish which records coincide.'],['Sort each data column and pair by rank.','Sorting destroys the correspondence between a value and its time.']],1,'Which information establishes simultaneity?',[t('Match a shared physical event or a verified clock record. Treat uncertain intervals separately.')],'A second marker can reveal a relative clock-rate error.'),
    num('A position channel reads 6 mm at 10 ms and 14 mm at 30 ms. It shares its clock with the force channel. Estimate the position at a force trigger at 15 ms using a linear reconstruction.','Position','mm',8,.0001,'Locate the trigger within the observed interval.',[t('The trigger occurs (15 − 10)/(30 − 10) = 0.25 of the way through the interval. Interpolate the change in position, giving 6 + 0.25(14 − 6) = 8 mm.')],'An arithmetic midpoint would correspond to 20 ms.')
  ],
  assignment:assignment('Write a gap report','A brake test has force readings 0, 20, 30, missing, 10 and 0 N at 0, 10, 20, 30, 40 and 50 ms. Model the complete adjacent intervals as linear. Throughout the 20 to 40 ms gap the force lies in [0, 50] N. A second analyst proposes one straight segment across the gap.',[
    'Keep all six rows in the parsed record and identify which intervals touch a missing value.',
    'Calculate the impulse from complete adjacent intervals and bounds for the full test.',
    'Compute the analyst’s estimate and decide whether the data alone show that impulse exceeded 0.70 N·s.',
    'Test for a reversed time stamp. Compare the imported force column against the original missing-value markers to detect a blank converted to zero. Explain what can be checked if those markers are unavailable.'
  ],[
    t('The intact intervals contribute 0.10, 0.25 and 0.05 N·s, for a total of 0.40 N·s. The missing sample affects both neighboring intervals.'),
    t('The 20 ms gap can add up to 1.00 N·s. Total impulse lies between 0.40 and 1.40 N·s. A linear bridge adds 0.40 N·s, giving 0.80 N·s.'),
    t('The straight bridge exceeds 0.70 N·s, but the bounds admit lower results. Reject any adjacent time pair with a nonpositive gap before integration. If the missing value becomes zero, a false pair of triangles gives a total of 0.60 N·s and reverses the apparent decision. Compare the imported row with the original missing marker. A column of numbers alone cannot prove that the zero was once blank.')
  ]),
  readings:[library('CSV readers','csv','Look at how DictReader handles the header and fields that have no value.'),pythonDoc('File objects','inputoutput','Compare reading lines one at a time with loading an entire file.')]
} satisfies Week
