import figures from '../figures/computing/06'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'06', title:'Tables and interpolation',
  question:'A pump map gives pressure at six settings. What can you defend about the pressure halfway between recorded points?',
  goals:['Select adjacent rows that bracket an input in a strictly increasing table.','Interpolate a physical quantity as a weighted average and distinguish interpolation from extrapolation.','Challenge a line segment with an independent check and separate model error from sensor error.'],
  needs:['Lists, comparisons and loops','Slope of a straight line'],workshop:'10-04',
  sections:[
    s('Choose the independent variable',
      t('Use a pump curve measured at one speed and fluid condition. The test operator sets flow and records the corresponding pressure rise. An interpolation routine needs the actual flow coordinates. Equal row spacing on a page does not imply equal flow increments.'),
      t('For a query q inside the interval from a to b, compute the distance already covered as a fraction of the interval length. Move the same fraction of the way between the pressure readings. The fraction is dimensionless.',String.raw`u=\frac{q-a}{b-a},\qquad p(q)=(1-u)p(a)+u\,p(b)`),
      py('The flow is in L/min and pressure rise in kPa. The final two rows are farther apart than the first two. Trace which pair contains the request.',
`flow = [2, 4, 9]
rise = [68, 60, 35]
q = 6
for i in range(len(flow) - 1):
    a, b = flow[i], flow[i+1]
    if a <= q <= b:
        u = (q - a) / (b - a)
        p = (1-u)*rise[i] + u*rise[i+1]
        print(i, round(p, 2))
        break`,'1 50.0','The second interval starts at index one. The query lies 40 percent of the way across it. The line predicts 50 kPa.')),
    s('Protect the lookup',
      t('Require at least two rows, equal column lengths, finite data and strictly increasing flow. A repeated coordinate gives a zero denominator. Two measured pressures at one flow may deserve replication analysis or indicate a change of operating condition. Preserve the raw rows during any cleanup.'),
      py('A test rig returns two runs in one file. A strict ordering check exposes the duplicate rather than choosing whichever pressure happens to come first.',
`q = [0, 3, 6, 6, 10]
bad = [i for i in range(len(q)-1)
       if q[i+1] <= q[i]]
print(bad)`,'[2]','Indices 2 and 3 hold the same flow. Index 2 identifies the beginning of the offending pair.'),
      t('The first example only illustrates bracketing. A complete function also needs an out-of-range policy. For an uncharacterized operating point, return a clear out-of-range result. Silently clamping to the last row would disguise the missing evidence.')),
    s('Use a bound that respects the model',
      t('Inside the interval both weights are nonnegative and sum to one. If each pressure has an unknown bounded error of at most 1 kPa, the weighted combination can also be wrong by as much as 1 kPa. The two readings could move together.'),
      t('A new table gives a force with hard endpoint errors of 2 and 6 N. A query one quarter of the way from the first endpoint gives the second value only one quarter of the weight. With exact coordinates, the largest possible error in the interpolated line is 3 N if both endpoint errors can reach the same sign together.',String.raw`|\delta F|\le \tfrac34(2\ \mathrm N)+\tfrac14(6\ \mathrm N)=3\ \mathrm N`),
      t('That argument assumes the two flow coordinates and the query are exact. If the flow measurement is uncertain, the interpolation weight can change too. Even with exact flows, the actual curve may bow away from the line. For a twice differentiable function, the maximum departure on an interval of length h is bounded by M h²/8 if the magnitude of the second derivative never exceeds M. This extra evidence matters. Here M bounds how fast the slope changes per unit of flow. In the pointwise bound, the two distances add to h. Their product is largest at equal distances h/2 and vanishes at either endpoint. Reducing the flow spacing lowers the curvature allowance without necessarily improving the instruments.',String.raw`|p(q)-p_{\rm line}(q)|\le \tfrac12 M |q-a||q-b|\le Mh^2/8`))
  ],
  worked:[
    ex('A cooler map','The reported temperature rise at 1.2 and 2.0 L/min is 29 and 21 K, respectively. Estimate the rise at 1.5 L/min using the line between the readings.',[
      t('The query lies 0.3/0.8 = 0.375 of the way across the interval.'),
      t('Subtract 0.375 × 8 K from the lower-flow value. The estimate is 26 K.')],
      'It is closer to 29 K because the query is nearer the first test point.'),
    ex('Locate a threshold','A line segment falls from 86 to 62 kPa while flow rises from 2 to 8 L/min. Where would it reach 70 kPa?',[
      t('Solve the interpolation formula for the fractional position. The desired fall is 16 kPa out of a total fall of 24 kPa.'),
      t('Move two thirds of the way from 2 to 8 L/min, reaching 6 L/min. A second flat segment at 70 kPa elsewhere would defeat a claim that this is the only solution on the whole curve.')],
      'The slope is −4 kPa per L/min. Four added L/min lower the pressure by 16 kPa.'),
    ex('Select a test interval','A response curve has |p″| no larger than 0.8 kPa per (L/min)² throughout the proposed interval. Allocate 0.4 kPa to curvature. What is the largest permitted spacing?',[
      t('The bound gives 0.8 h²/8 ≤ 0.4. The square of the spacing cannot exceed 4.'),
      t('Use a spacing of at most 2 L/min. Treat sensor uncertainty as its own budget item.')],
      'Halving this spacing reduces the curvature bound by a factor of four.')
  ],
  practice:[
    num('A fixed-speed pump produces 95 kPa at 3 L/min and 71 kPa at 11 L/min. Estimate its pressure rise at 5 L/min by piecewise linear interpolation.','Pressure rise','kPa',89,.01,'Measure from the lower flow, then divide by the full flow span.',[t('The flow fraction is 0.25. A quarter of the 24 kPa fall leaves 89 kPa.')],'The result lies within the two endpoint readings.',[[83,'The two values were averaged. Is the requested flow halfway between the tests?']]),
    num('A sensor calibration table gives 0.8 V at 20 N and 2.3 V at 80 N. Use the affine segment to infer the force at 1.8 V.','Force','N',60,.01,'Compute the voltage fraction from the first endpoint.',[t('The fraction is (1.8 − 0.8)/(2.3 − 0.8) = 2/3. Add two thirds of 60 N to 20 N.')],'At 0.025 V per N, 40 N above the first point increases the voltage by 1 V.'),
    decide('A table has one coordinate repeated with pressures measured on the increasing and decreasing speed sweeps. The two pressures disagree well beyond measurement repeatability. Which response preserves the most information?',[
      ['Keep the first reading at each speed','The second sweep may be a different physical state.'],['Average the readings at each speed','The mean can hide a repeatable dependence on sweep direction.'],['Keep a separate map for each sweep','Each curve can then have an unambiguous coordinate while the direction dependence remains visible.']],2,'Check the history of the operating point.',[t('A single-valued function of flow may be inadequate. Store the sweep direction as an additional input.')],'A repeat test in each direction can challenge the explanation.'),
    num('The magnitude of the second derivative of a force curve is bounded by 4 N/mm². Measurements are exact and spaced 0.6 mm apart. Compute the M h²/8 error bound.','Error bound','N',.18,.0005,'Square the interval width before multiplying.',[t('The curvature bound gives 4 × 0.36 / 8 = 0.18 N.')],'A straight line would have M = 0.')
  ],
  assignment:assignment('Choose the next pump test','At 2, 5, 9 and 12 L/min the simulated pressure rises are 84, 75, 51 and 24 kPa. Assume each reading has an independent hard bound of ±1 kPa and every flow is exact. A user wants at least 64 kPa at 7 L/min.',[
    'Build a function that validates both columns and returns a linear estimate only within the tested range.',
    'Give the 7 L/min estimate and its endpoint uncertainty. Explain whether those data alone certify the requirement.',
    'Find the maximum extra allowance from a curvature bound of 1.2 kPa per (L/min)². Recommend a further test.',
    'Test both endpoints, a duplicate flow and a request at 13 L/min.'
  ],[
    t('The query is halfway between 5 and 9. The nominal estimate is 63 kPa. Allowing endpoint error gives 62 through 64 kPa for the interpolant. The lower bound falls short.'),
    t('Curvature adds up to 1.2 × 4² / 8 = 2.4 kPa. The resulting conservative interval extends from 59.6 to 66.4 kPa. A reading at 7 L/min avoids that interpolation term.'),
    t('The test function should return the exact stored values at both endpoints and reject malformed or unbracketed inputs. A direct reading still has its own uncertainty.'),
    py('Test the entire table before selecting an interval. A duplicate beyond the requested interval should still be reported. Here both columns contain real numbers.',
`from math import isfinite

def pressure(flow, rise, query):
    if len(flow) != len(rise) or len(flow) < 2:
        raise ValueError("Need two matched columns")
    if not all(isfinite(x) for x in [*flow, *rise, query]):
        raise ValueError("Nonfinite value")
    if any(b <= a for a, b in zip(flow, flow[1:])):
        raise ValueError("Flow must increase")
    if not flow[0] <= query <= flow[-1]:
        raise ValueError("No tested interval")
    for i, (a, b) in enumerate(zip(flow, flow[1:])):
        if query <= b:
            u = (query-a) / (b-a)
            return (1-u)*rise[i] + u*rise[i+1]

x = [2, 5, 9, 12]
y = [84, 75, 51, 24]
print([pressure(x, y, q) for q in [2, 7, 12]])`,'[84.0, 63.0, 24.0]','The loop returns the first interval with an upper endpoint at or above the query. Strict ordering and the range check guarantee a lower endpoint. Test a duplicate final row and a request at 13 separately.')
  ]),
  readings:[fnc('Piecewise linear interpolation','pwlin','Compare how the two weights vary between neighboring nodes.'),pythonDoc('Loops, range and break','controlflow','Follow the last legal index that still has a right-hand neighbor.')]
} satisfies Week
