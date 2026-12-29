import figures from '../figures/computing/11'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'11', title:'Derivatives and integrals from data',
  question:'Why does a position record look smooth until you use it to estimate speed?',
  goals:['Locate a difference estimate at the time it represents.','Compare truncation error with the effect of measurement noise.','Integrate irregular samples with their own interval widths and check the resulting units.'],
  needs:['Average rate of change and signed area','Python lists, indexing and iteration'],workshop:'01-01',
  sections:[
    s('Put the estimate on the right clock',
      t('A carriage position changes from 0.12 to 0.20 m in 0.04 s. The quotient 2 m/s is the average velocity over the interval. Assigning it to the left endpoint makes it a forward estimate. Assigning it to the midpoint changes what you are trying to approximate.'),
      t('At a sampled interior time t with equal spacing h, use the samples on either side. For motion with sufficiently many continuous derivatives near t, use the Taylor expansion about t. A term of order k is the kth derivative at t times the signed time step to power k divided by k factorial. Their common x(t) and quadratic terms cancel on subtraction. The linear terms add to 2h x′(t). The cubic terms give h³ x‴(t)/3, leaving h² x‴(t)/6 after division by 2h. For quadratic motion that error term vanishes.',String.raw`v(t)\approx \frac{x(t+h)-x(t-h)}{2h}`),
      py('These samples follow x = 3t² with position in m and time in s. Compare two estimates at t = 0.2 s.',
`position = [0.03, 0.12, 0.27]
h = 0.1
forward = (position[2] - position[1])/h
center = (position[2] - position[0])/(2*h)
print(round(forward, 3), round(center, 3))`,'1.5 1.2','The centered estimate equals 6t at 0.2 s. The forward result equals the exact speed at 0.25 s, the center of its own interval.')),
    s('Count the errors in the numerator',
      t('Suppose each position has an unknown error bounded by ε. The two errors can have opposite signs. The numerator can then be wrong by 2ε. Dividing by the full time span turns that position error into a speed error.'),
      t('For the centered formula the worst-case measurement contribution is ε/h. It grows as h gets smaller. In contrast, halving h cuts a smooth leading h² truncation term by a factor of four. Expect an intermediate range where the combined error is smallest.'),
      t('Unequal spacings need special care. A secant from 0.1 s to 0.5 s is centered at 0.3 s even when the logger also reports a point at 0.2 s. At a corner in the motion, report the left and right behavior separately.')),
    s('Give each strip its actual width',
      t('For force data, the area under the force-time curve is impulse. Approximate each piece by a line and sum trapezoids. Beyond checking that the lists match, verify that time increases and decide how to handle gaps.',String.raw`J\approx \sum_{i=0}^{n-1}(t_{i+1}-t_i)\frac{F_i+F_{i+1}}{2}`),
      py('The second interval is three times as long as the first. Predict the impulse in N·s.',
`time = [0, 0.1, 0.4]
force = [0, 20, 10]
impulse = 0.0
for i in range(len(time)-1):
    dt = time[i+1] - time[i]
    impulse += dt*(force[i]+force[i+1])/2
print(round(impulse, 3))`,'5.5','The areas are 1.0 and 4.5 N·s. Equal weights on the three readings would give the wrong answer.'),
      t('For a body of constant mass moving along one axis, the impulse of the net external force is the change in momentum. A 6 kg carriage starts at +0.4 m/s and receives −3 N·s in total. The impulse removes more than the initial +2.4 kg·m/s of momentum, so the carriage reverses.',String.raw`J=m(v_f-v_i),\qquad v_f=0.4+\frac{-3}{6}=-0.1\ \mathrm{m/s}`),
      t('When comparing that prediction with a speed sensor, check whether its output is signed. Translate a hard impulse error bound into a velocity bound by dividing by the known mass. The two instruments agree within their bounds if their possible final velocity intervals overlap, assuming their errors can vary separately.'),
      t('A fixed force offset contributes the offset times the entire duration. Integrating signed noise may allow some cancellation. A persistent bias accumulates through every strip.'))
  ],
  worked:[
    ex('Resolve a small reversal','A probe reports positions of 20.01 and 19.99 mm, 0.02 s apart. Each position is uncertain by ±0.02 mm. Does the record establish negative average velocity?',[
      t('The nominal difference is −0.02 mm, giving −1 mm/s. The numerator error can be as large as 0.04 mm.'),
      t('The signed average velocity can range from −3 to +1 mm/s. A speed, being a magnitude, cannot be negative. A small positive velocity remains consistent with the readings.')],
      'Neither zero velocity nor a particular direction can be ruled out.'),
    ex('Separate two directions of work','Along a positive displacement from 0 to 0.3 m, force starts at +12 N, reaches zero at 0.1 m and ends at −6 N. Assume linear variation on each interval.',[
      t('Integrate with respect to displacement. The first triangle contributes +0.6 J. The second contributes −0.6 J.'),
      t('The net work vanishes although the force exchanges energy in both directions. The sum of absolute contributions is 1.2 J.')],
      'A graph against time would instead yield impulse.'),
    ex('Test the order','At t = 1 s a smooth benchmark has x = t³ in SI units. Compare centered velocity estimates using h = 0.2 and 0.1 s.',[
      t('Expanding the cubes gives [(1 + h)³ − (1 − h)³]/(2h) = 3 + h². The derivative at 1 s is 3 m/s.'),
      t('The two estimates are 3.04 and 3.01 m/s. Their errors differ by a factor of four.')],
      'A single coincidence with the derivative of a quadratic would have hidden this error term.')
  ],
  practice:[
    num('At times 0.35, 0.40 and 0.45 s a rail reads 55, 70 and 89 mm. Estimate velocity at 0.40 s by the centered formula.','Velocity','m/s',.34,.0001,'The outer readings are 0.10 s apart.',[t('Subtract 55 from 89 mm and divide 0.034 m by 0.10 s. The result is 0.34 m/s.')],'The forward estimate alone gives 0.38 m/s.',[[.68,'Use the full time between the two positions.']]),
    num('Two positions 8 ms apart are each uncertain by ±6 μm. Neglect clock error. Bound the absolute contribution of position error to their secant velocity.','Velocity error','mm/s',1.5,.001,'Take the difference of opposite extreme errors.',[t('The worst displacement error is 12 μm. Divide 0.012 mm by 0.008 s to obtain 1.5 mm/s.')],'A common fixed offset on both readings would cancel.'),
    num('At 0, 0.2 and 0.5 s the axial force is −4, 6 and 10 N. Estimate signed impulse with trapezoids.','Impulse','N·s',2.6,.001,'Use the average signed height on each interval.',[t('The first strip is 0.2 × 1 = 0.2 N·s. The second is 0.3 × 8 = 2.4 N·s. Add to obtain 2.6 N·s.')],'The average force over 0.5 s is 5.2 N.'),
    decide('Time stamps are 0, 0.1 and 0.5 s. For smooth motion, which location is naturally centered under the secant that uses only the outer samples?',[
      ['0.10 s','That is an interior reading but the outer samples are unequally spaced about it.'],['0.50 s','This would locate a backward estimate at the last point.'],['0.25 s','Each endpoint is 0.25 s away.']],2,'Average the two endpoint times.',[t('The secant is symmetric about (0 + 0.5)/2 = 0.25 s. It gives an interval average and a centered estimate for that time.')],'The exact average need not equal the instantaneous velocity at the midpoint.')
  ],
  assignment:assignment('Audit a force record with a second sensor','A 4 kg trolley starts at +0.30 m/s along a horizontal rail. The only horizontal force, in N, is recorded as [0, 12, 8, 0] at [0, 0.1, 0.3, 0.5] s. The encoder reports +1.08 m/s at the final time. Treat the times, mass and initial velocity as exact. Neglect all errors other than the two bounds below. Bound any constant force offset by 0.4 N and the final encoder error by 0.01 m/s.',[
    'Write a trapezoid function that rejects repeated times and mismatched list sizes. Check it on an affine force law sampled at the given times.',
    'Integrate the record and predict the final velocity using the impulse balance.',
    'Assume piecewise linear force between samples. Decide whether the stated errors could explain the two readings. State one way to test the interpolation assumption.'
  ],[
    t('For an affine test F = 2 + 4t in SI units, the exact impulse over 0.5 s is 1.5 N·s. For the supplied record the strips are 0.6, 2.0 and 0.8 N·s.'),
    t('The total 3.4 N·s changes the speed by 0.85 m/s. The predicted 1.15 m/s exceeds the reported final velocity by 0.07 m/s.'),
    t('The constant offset contributes at most 0.4 × 0.5/4 = 0.05 m/s. This permits final velocities of 1.10 to 1.20 m/s. The encoder allows 1.07 to 1.09 m/s. The intervals are disjoint by 0.01 m/s. Investigate an omitted force or sample the force at shorter intervals and compare integrated results.')
  ]),
  readings:[fnc('Finite differences','finitediffs','Check where the first-order and centered formulas evaluate the derivative.'),fnc('Numerical integration','python/integration','Reconcile the endpoint weights with a sum of adjacent trapezoids.')]
} satisfies Week
