import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  id:'10', title:'Bracketing a root',
  question:'A motor can deliver less torque as it speeds up. At what speed will it stop accelerating against a fan?',
  goals:['Translate a balance into a signed residual with a physical unit.','Retain a sign-changing interval and calculate a bound on the error in speed.','Recognize an endpoint solution, a discontinuity and a root that touches zero without crossing.'],
  needs:['A continuous function and the intermediate value property','Python loops and functions'],workshop:'10-04',
  sections:[
    s('Write the difference you want to drive to zero',
      t('Take positive rotation in the direction of the motor. In a simple model the motor supplies 6 − 0.04ω N·m and a fan demands 0.0004ω² N·m. Here ω is entered in rad/s and the coefficients carry the needed units. Use these fits only between 0 and 150 rad/s.'),
      t('The residual is the torque left to accelerate the rotor. At steady speed the residual vanishes. At 50 rad/s it is +3 N·m. At 100 rad/s it is −2 N·m. Continuity guarantees at least one solution between them. The strictly decreasing residual makes it unique.',String.raw`r(\omega)=6-0.04\omega-0.0004\omega^2`),
      py('Predict the sign at the midpoint. Which half of the speed interval still contains the solution?',
`def residual(w):
    return 6 - 0.04*w - 0.0004*w*w

low, high = 50, 100
mid = (low + high)/2
print(mid, round(residual(mid), 3))`,'75.0 0.75','Positive torque at 75 rad/s and negative torque at 100 rad/s leave a narrower bracket.')),
    s('Keep the guarantee through every step',
      t('Test the endpoints for zero first. Otherwise require finite values with opposite signs. Compare the sign at the midpoint with the sign on the left. If they match, replace the left endpoint. If they differ, replace the right endpoint. Stop early on an exact midpoint zero.'),
      py('This short loop assumes the positive side is on the left. The speed interval halves once per update. Predict its endpoints after three updates.',
`a, b = 50.0, 100.0
for step in range(3):
    m = (a + b)/2
    torque = 6 - 0.04*m - 0.0004*m*m
    if torque > 0:
        a = m
    elif torque < 0:
        b = m
    else:
        a = b = m
        break
print(a, b)`,'81.25 87.5','The tested speeds are 75, 87.5 and 81.25 rad/s. The final midpoint is a new estimate, with uncertainty bounded by half the remaining width.'),
      t('After n halvings the bracket width is the initial width divided by 2ⁿ. Return its midpoint to halve the maximum possible distance again. Keep an iteration cap and detect when rounding causes a midpoint to equal an endpoint.',String.raw`|\widehat{\omega}-\omega_*|\leq \frac{b_0-a_0}{2^{n+1}}`)),
    s('Distinguish precision from evidence',
      t('An error in torque is a different quantity from an error in speed. Near a flat residual, two speeds far apart can both give very small torques. A bracket width answers a speed question directly. A model uncertainty in motor torque still needs its own analysis.'),
      t('Trace the domain before solving. The function 1/(x − 2) changes sign across 2 and is undefined there. A solver that only checks signs and width can converge to the pole. Conversely (x − 2)² touches zero at 2 with positive values on both sides.'))
  ],
  worked:[
    ex('Budget the iterations','An initial bracket is 80 rad/s wide. Return a midpoint within 0.1 rad/s of a root, assuming exact arithmetic and a continuous residual.',[
      t('The initial midpoint has a bound of 40 rad/s. We need 40/2ⁿ ≤ 0.1, or 2ⁿ ≥ 400.'),
      t('Eight halvings give a bound of 0.15625 rad/s. Nine give 0.078125 rad/s. Choose nine.')],
      'If the code returns an endpoint, the bound can be twice as large.'),
    ex('A speed check by hand','Solve the fan balance independently to check the numerical result.',[
      t('Divide through by 0.0004 and reverse signs. The resulting equation is ω² + 100ω − 15000 = 0 in the chosen units.'),
      t('The positive solution is (−100 + √70000)/2 ≈ 82.288 rad/s. The negative solution lies outside the fitted range.')],
      'The three-step bracket contains 82.288. Inserting this rounded speed gives a residual close to zero.'),
    ex('When a tiny force means a large displacement','A linear force residual decreases by only 0.02 N per mm near a balance. The current residual is +0.3 N. Estimate the displacement correction.',[
      t('A positive displacement reduces the residual. Divide the required change by the signed slope.'),
      t('The correction is (−0.3)/(−0.02) = 15 mm, assuming the slope holds over that distance.')],
      'The 0.3 N reading alone says little about whether the displacement is precise enough.')
  ],
  practice:[
    num('The force residual r(x) = 18 − x² is evaluated with x in mm. Starting at [2, 6] mm, make one bisection update and report the midpoint of the new bracket.','New midpoint','mm',5,.001,'First test x = 4 mm.',[t('At 4 the residual is +2. Keep [4, 6], whose midpoint is 5 mm.')],'The new midpoint need not have a smaller absolute residual than the last tested point.',[[4,'That is the trial used to select the new interval.']]),
    num('A continuous residual starts with opposite signs at 10 and 42 rad/s. Assume there is a unique root. After six halvings, what is the guaranteed upper bound on the error of the new midpoint?','Error bound','rad/s',.25,.0001,'Find the new width, then halve it once more.',[t('The final width is 32/64 = 0.5 rad/s. The midpoint is at most 0.25 rad/s from either end.')],'Any point in the interval satisfies that distance bound.',[[.5,'You found the full width.']]),
    decide('A calibration residual is continuous on [0, 8] mm and positive at both ends. What follows from those endpoint values alone?',[
      ['The interval contains no zero.','A pair of crossings can leave the signs unchanged.'],['An interior zero is possible.','A squared distance to 3 mm is one example.'],['There is exactly one zero.','A positive constant is a counterexample.']],1,'Sketch a bowl and a horizontal line with the same two endpoint heights.',[t('Same-sign endpoints neither establish a root nor rule one out. A separate monotonicity argument or extra samples can change the diagnosis.')],'The sign-changing bracket test is sufficient under continuity.'),
    num('A drive supplies 9 − 0.03ω N·m and a brake absorbs 4 + 0.02ω N·m with ω in rad/s. Use the linear laws from 0 to 120 rad/s. Find the speed at zero net torque.','Speed','rad/s',100,.01,'Subtract the whole brake expression.',[t('The net torque is 5 − 0.05ω. Set it equal to zero to obtain 100 rad/s.')],'Both torques are 6 N·m there.')
  ],
  assignment:assignment('Find an operating interval','On [0, 100] rad/s use a drive torque of 8 − 0.04ω N·m and a load torque of 0.001ω² N·m. The drive intercept may range from 7.8 to 8.2 N·m. Treat the remaining coefficients as known.',[
    'Implement a bracket solver that handles either sign order, rejects a broken bracket and returns the last two endpoints. Test an exact endpoint and a same-sign interval.',
    'For all three intercepts, report the midpoint and a speed uncertainty from the bracket of at most 0.01 rad/s.',
    'Compare the numerical tolerance with the spread due to the uncertain intercept. Explain why these two errors deserve separate entries in the report.'
  ],[
    t('At 0 the residual is positive. At 100 even the largest intercept gives a negative residual. Its derivative is strictly negative across the interval. Thirteen halvings make the midpoint bound 50/8192 ≈ 0.00610 rad/s.'),
    t('An independent quadratic solution is −20 + √(400 + 1000c) for intercept c in N·m. At 7.8, 8.0 and 8.2 the speeds are about 70.554, 71.652 and 72.736 rad/s.'),
    t('The roughly 2.18 rad/s physical range dwarfs the numerical interval. To test reversed signs, negate the residual and confirm the same bracket. Treat any nonfinite trial as a failed solve.')
  ]),
  readings:[fnc('The rootfinding problem','rootproblem','Identify which data define the equation and which quantity is the unknown.'),fnc('Conditioning','conditioning','Relate a small derivative to uncertainty in the location of a zero.')]
} satisfies Week
