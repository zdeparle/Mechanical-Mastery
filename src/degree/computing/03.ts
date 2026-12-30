import figures from '../figures/computing/03'
import {discrete,reported} from '../discrete'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'03', title:'Decisions at a tolerance limit',
  question:'A diameter reads exactly 12.02 mm. Should the program record a pass, a failure or a request for another measurement?',
  goals:['Translate written acceptance conditions into explicit inequalities.','Reject missing or nonfinite data before using a comparison.','Separate a nominal acceptance band from a decision that includes measurement uncertainty.'],
  needs:['Lists, variables and comparisons on a number line'],workshop:'12-02',
  sections:[
    s('Draw the boundary before writing the branch',
      t('Assume a drawing permits diameters from 11.98 to 12.02 mm inclusive. If the measured value is treated as exact, both endpoints belong inside the band. The Boolean expression low <= d <= high states that rule directly in Python.'),
      py('In this example each value is an exact integer count of micrometers. The indentation decides which statement runs after each comparison.',
`d = 12020
low, high = 11980, 12020
if low <= d <= high:
    label = "inside"
else:
    label = "outside"
print(label)`,'inside','At the upper endpoint the first inequality and the equality at the right are both true.'),
      t('Python visits if and elif branches in order. It stops at the first condition that is true. If two conditions overlap, the order becomes part of the engineering policy. Decide whether a general pass condition could hide a more specific fault.')),
    s('Handle unavailable data explicitly',
      t('An empty field, an instrument overload and a valid zero reading have different meanings. In Python, 0 and None are both false in a Boolean context. A test such as if not reading therefore loses the distinction between no motion and no data. Test reading is None to recognize the missing marker. Python evaluates and from the left and skips the right operand if the left is false. With reading either a real number or None, the condition reading is not None and reading < 0 can safely check for reverse motion. The comparison runs on zero and skips None. An or expression stops at the first true operand.'),
      py('A numeric stream may contain a special floating-point value called NaN. Both ordered comparisons to that value return false. Test validity before testing the interval.',
`from math import isfinite
d = float("nan")
if not isfinite(d):
    result = "inspect"
elif d < 11.98 or d > 12.02:
    result = "outside"
else:
    result = "inside"
print(result)`,'inspect','If the first branch were removed, NaN would fall through to the apparent pass case.'),
      t('A malformed text field should leave a record of which row needs attention. Reject the row or ask for a corrected measurement according to the study protocol. Replacing it with zero changes the physical evidence.')),
    s('Use the whole possible interval',
      t('Suppose the measurement error is bounded by u in either direction. With a reading d, any value in [d − u, d + u] could be the true diameter. For this exercise the decision rule accepts a part only when the whole possible interval is inside the drawing band.',String.raw`L\le d-u\quad\text{and}\quad d+u\le H`),
      t('Consider two separate strips of indicated widths 24 and 16 mm. The true widths can differ independently by at most 0.3 and 0.1 mm. Butt them together with no overlap or gap. The shortest total uses both low ends, the longest both high ends.',String.raw`W_{\min}=23.7+15.9=39.6\ \mathrm{mm},\qquad W_{\max}=24.3+16.1=40.4\ \mathrm{mm}`),
      t('Change the rule and the limiting combination can change too. For a positive mass divided by a positive volume, increasing the denominator reduces the result. Sketch one input change at a time. If the inputs share an error, verify that the proposed extreme values can occur together.'),
      t('If d + u falls strictly below L or d − u is strictly above H, every possible value fails. All remaining cases are unresolved. A bound stated as a hard interval has a different interpretation from one standard deviation. A real inspection plan must specify how it handles risk.'))
  ],
  worked:[
    ex('The upper edge','Use the inclusive 11.98 to 12.02 mm band. A reading of 12.020 mm has a bounded error of ±0.004 mm. Classify it using the whole-interval rule.',[
      t('The possible interval is 12.016 to 12.024 mm. The lower end can pass and the upper end can fail.'),
      t('Report an unresolved result and seek better evidence. Comparing the nominal reading alone would accept a part that could lie outside the drawing limit.')],
      'A follow-up at the same central reading with any positive symmetric error still overlaps the upper boundary.'),
    ex('Contact at one point','A gauge reads 12.024 mm with a hard error bound of ±0.004 mm. The permitted band is 11.980 to 12.020 mm inclusive. Is failure certain?',[
      t('The lower possible value is exactly 12.020 mm. That value is permitted under the stated inclusive rule.'),
      t('The rest of the possible interval is too large. The strict outside test leaves the case unresolved. Now try 12.021 ± 0.001 mm. On a typical Python float, 12.021 - 0.001 evaluates to 12.020000000000001, just outside the limit. Use integer micrometres for these data. Then 12021 − 1 equals 12020 exactly.')],
      'Move the reading to 12.025 mm and every possible diameter exceeds the limit.'),
    ex('Turn a requirement into tests','A controller enables motion if both guards are closed and a service lock is absent. Let left, right and lock be Boolean signals.',[
      t('The expression left and right and not lock evaluates to true only for the two closed guards with the lock absent.'),
      t('For three independent Boolean signals, enumerate eight combinations. Seven should inhibit the model. A software truth table does not validate a physical safety system.')],
      'Check each single-signal change from the one permitted state.')
  ],
  practice:[
    reported(num('The drawing permits lengths in [49.90, 50.10] mm. With a hard error bound of 0.03 mm, what is the largest reading guaranteed inside under the whole-interval rule?','Largest reading','mm',50.07,0,'Which possible true length is largest?',[t('At the top edge d + 0.03 must be at most 50.10 mm. The largest d is 50.07 mm.')],'Adding the bound returns the upper limit.',[[50.13,'This reading could be farther outside the band. Subtract the error allowance at the upper edge.']]),'length limit'),
    decide('A measurement of 5.03 mm with a hard ±0.02 mm bound is compared with the inclusive drawing band [4.99, 5.01] mm. What can you conclude?',[
      ['Certainly outside','A possible value at the upper endpoint is allowed.'],['Unresolved','One endpoint lies on the allowed boundary. Larger values fail.'],['Certainly inside','The possible maximum is 5.05 mm.']],1,'Check whether a single shared endpoint counts as overlap.',[t('The possible interval starts at 5.01 mm. Its intersection with the allowed band contains exactly that point.')],'The stated policy includes both limits.'),
    decide('A velocity column contains a numeric zero when the motor stops and None when communication fails. Which test detects only the absent reading?',[
      ['v is None','This directly tests the missing-value marker.'],['not v','Zero also makes this condition true.'],['v == 0','This identifies the valid stop.']],0,'Treat a physical zero as data.',[t('In this representation None is the sole marker for communication loss. Test it explicitly before arithmetic.')],'Try the condition once with 0.0 and once with None.'),
    discrete(num('A process accepts true diameters from 998 to 1002 μm inclusive. The instrument reports whole micrometers with a hard error bound of 1 μm including rounding. How many distinct integer readings guarantee compliance?','Reading count','',3,0,'Move the permitted endpoints inward by the uncertainty bound.',[t('For reading r in μm the full interval from r − 1 to r + 1 must fit inside the band. That requires 999 ≤ r ≤ 1001. Counting both endpoints gives 1001 − 999 + 1 = 3.')],'The endpoints 998 and 1002 allow a value beyond a limit.'),{count:['reading','readings']})
  ],
  assignment:assignment('Audit an inspection branch','A simulated gauge returns integer readings in μm or the missing marker None. The drawing allows 990 through 1010 μm inclusive. The hard error bound is 3 μm. Use the whole-interval rule.',[
    'Write branches that distinguish an invalid reading, a certain pass, a certain failure and an unresolved reading.',
    'Classify [None, 986, 987, 992, 993, 1007, 1008, 1013, 1014].',
    'Show that the branches cover every possible integer exactly once. State which extra tests you would add if the file permitted floats.'
  ],[
    t('Check None first. A pass requires a reading in [993, 1007]. A failure requires a reading below 987 or above 1013. Every other integer is unresolved.'),
    t('In the given order the results are invalid, fail, unresolved, unresolved, pass, pass, unresolved, unresolved and fail. At 987 and 1013 one endpoint remains possible.'),
    py('Use integer micrometres. A missing reading must reach the first branch before any subtraction. Change the test reading to 986, 993 and None to exercise three other outcomes.',
`d = 987
if d is None:
    result = "invalid"
elif 990 <= d - 3 and d + 3 <= 1010:
    result = "pass"
elif d + 3 < 990 or d - 3 > 1010:
    result = "fail"
else:
    result = "unresolved"
print(result)`,'unresolved','At 987 the largest possible length equals the inclusive lower limit. Making the failure test inclusive would discard that possibility.'),
    t('These intervals neither overlap nor leave gaps. For floating-point input, add explicit checks for NaN and infinities, and decide how a fractional micrometer should enter the measurement policy.')
  ]),
  readings:[pythonDoc('Control flow','controlflow','Trace where an if and elif chain stops.'),library('Finite values and special cases','math','Find isfinite and compare the cases 0, infinity and NaN.')]
} satisfies Week
