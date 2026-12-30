import figures from '../figures/computing/10'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'10', title:'Bracketing a root',
  question:'A motor can deliver less torque as it speeds up. At what speed will it stop accelerating against a fan?',
  goals:['Translate a balance into a signed residual with a physical unit.','Retain a sign-changing interval and calculate a bound on the error in speed.','Recognize an endpoint solution, a discontinuity and a root that touches zero without crossing.'],
  needs:['A continuous function and the intermediate value property','Python loops and functions'],workshop:'10-04',
  onPaper: {
    after:"Keep the guarantee through every step",
    title:"Find the first valve command that delivers enough",
    ask:"A dosing valve accepts integer commands n from 0 to 32. In this exact model the delivered volume in hundredths of a milliliter is n² + 25n. Find the smallest command delivering at least 5.00 mL. Trace a search using the Python midpoint (lo + hi) // 2. How should the program handle equality and avoid getting stuck near the answer?",
    steps:[
      {text:"Use 500 in the model’s integer units. First test the endpoints. Here zero is below the target and 32 meets it. Preserve a failing lo and a passing hi. Each forward step increases the volume.",
        math:"V(n+1)-V(n)=2n+26>0"},
      {text:"For each midpoint with output at least 500 move hi down to it, including on equality. Otherwise move lo up. The first two trials give 656 and 264.",
        math:"[0,32]\\ \\to\\ [0,16]\\ \\to\\ [8,16]"},
      {text:"The next three trials are 12, 14 and 13. Their outputs are 444, 546 and 494. The final pair brackets the change in the decision.",
        math:"[8,16]\\ \\to\\ [12,16]\\ \\to\\ [12,14]\\ \\to\\ [13,14]"},
      {text:"Stop when hi − lo equals one and return hi = 14. Trying another midpoint would return lo again. An endless search for exact equality cannot find a command delivering exactly 500."},
    ],
    verify:"Commands 13 and 14 deliver 4.94 and 5.46 mL. Monotonicity rules out any earlier passing command. With the target lowered to 4.94 mL the same rule must return 13.",
  },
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
      t('For example, use the residual x³ − 6 with dimensionless x on [1, 3]. Its left value is negative. The midpoint 2 gives +2, so retain [1, 2]. The next midpoint 1.5 gives −2.625 and leaves [1.5, 2]. The last value tested is now an endpoint. The center of the returned bracket is 1.75.'),
      t('Validate each evaluation before its sign test. A nonfinite result is a failed evaluation. In particular, NaN makes both ordinary sign comparisons false. An else block that reports an exact zero after those two comparisons alone could accept a broken calculation.'),
      t('Test the endpoints for zero first. Otherwise require finite values with opposite signs. Compare the sign at the midpoint with the sign on the left. If they match, replace the left endpoint. If they differ, replace the right endpoint. Stop early on an exact midpoint zero. Compare the signs directly. A product of very small opposite values can round to zero even when both values are representable.'),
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
    ex('Budget the iterations','An 80 rad/s bracket has a continuous residual with opposite signs at the ends. In exact arithmetic, how many bisections guarantee that the midpoint of the remaining bracket lies within 0.1 rad/s of a root?',[
      t('The initial midpoint has a bound of 40 rad/s. We need 40/2ⁿ ≤ 0.1, or 2ⁿ ≥ 400.'),
      t('Eight halvings give a bound of 0.15625 rad/s. Nine give 0.078125 rad/s. Choose nine.')],
      'If the code returns an endpoint, the bound can be twice as large.'),
    ex('A speed check by hand','Solve the fan balance independently to check the numerical result.',[
      t('Set the fan torque 0.0004ω² equal to the motor torque 6 − 0.04ω, both in N·m for ω in rad/s. Divide by 0.0004 to get ω² + 100ω − 15000 = 0 in those units.'),
      t('The positive solution is (−100 + √70000)/2 ≈ 82.288 rad/s. The negative solution lies outside the fitted range.')],
      'The result lies inside the three-step bracket from 81.25 to 87.5 rad/s. At the rounded speed of 82.288 rad/s the fan torque exceeds the motor torque by about 0.000046 N·m.'),
    ex('When a tiny force means a large displacement','A linear force residual decreases by only 0.02 N per mm near a balance. The current residual is +0.3 N. Estimate the displacement correction.',[
      t('A positive displacement reduces the residual. Divide the required change by the signed slope.'),
      t('The correction is (−0.3)/(−0.02) = 15 mm, assuming the slope holds over that distance.')],
      'The 0.3 N reading alone says little about whether the displacement is precise enough.')
  ],
  practice:[
    num('The force residual r(x) = 18 − x² is evaluated with x in mm. Starting at [2, 6] mm, make one bisection update and report the midpoint of the new bracket.','New midpoint','mm',5,.001,'First test x = 4 mm.',[t('Test the original midpoint, 4 mm. Its residual is 18 − 16 = +2, whereas at 6 mm the residual is −18. The sign change leaves [4, 6] mm. Its new midpoint is 5 mm.')],'The new midpoint need not have a smaller absolute residual than the last tested point.',[[4,'That is the trial used to select the new interval.']]),
    num('A continuous residual starts with opposite signs at 10 and 42 rad/s. Assume there is a unique root. After six halvings, what is the guaranteed upper bound on the error of the new midpoint?','Error bound','rad/s',.25,.0001,'Find the new width, then halve it once more.',[t('The final width is 32/64 = 0.5 rad/s. The midpoint is at most 0.25 rad/s from either end.')],'The root can lie anywhere in the bracket. Its distance from the midpoint cannot exceed 0.25 rad/s. An endpoint estimate could miss by 0.50 rad/s.',[[.5,'You found the full width.']]),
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
    t('Thirteen halvings give midpoints 70.55054, 71.64917 and 72.73560 rad/s for intercepts 7.8, 8.0 and 8.2 N·m. For an independent check, solve the quadratic. The positive root −20 + √(400 + 1000c) gives 70.55385, 71.65151 and 72.73618 rad/s respectively. Each lies within 0.00611 rad/s of its midpoint.'),
    t('The roughly 2.18 rad/s physical range dwarfs the numerical interval. To test reversed signs, negate the residual and confirm the same bracket. Treat any nonfinite trial as a failed solve.'),
    py('For a continuous residual over finite ordered endpoints, compare signs directly. A nonfinite trial is an error. Only a genuine zero collapses the bracket to one point.',
`from math import isfinite

def bracket(f, lo, hi, steps):
    if not (isfinite(lo) and isfinite(hi) and lo < hi):
        raise ValueError("Check endpoints")
    a, b = f(lo), f(hi)
    if not (isfinite(a) and isfinite(b)):
        raise ValueError("Nonfinite endpoint")
    if a == 0 or b == 0:
        x = lo if a == 0 else hi
        return x, x
    if (a > 0) == (b > 0):
        raise ValueError("No sign change")
    for _ in range(steps):
        m = lo/2 + hi/2
        if m == lo or m == hi:
            break
        c = f(m)
        if not isfinite(c):
            raise ValueError("Nonfinite trial")
        if c == 0:
            return m, m
        if (c > 0) == (a > 0):
            lo, a = m, c
        else:
            hi, b = m, c
    return lo, hi

def torque(w):
    return 8 - 0.04*w - 0.001*w*w

a, b = bracket(torque, 0, 100, 13)
print(round((a+b)/2, 5), round((b-a)/2, 5))`,'71.64917 0.0061','The printed values are midpoint and half-width in rad/s. Try f(x) = x − 2 on [2, 5] and [3, 5] to distinguish an endpoint zero from a broken bracket.')
  ]),
  readings:[fnc('The rootfinding problem','rootproblem','Identify which data define the equation and which quantity is the unknown.'),fnc('Conditioning','conditioning','Relate a small derivative to uncertainty in the location of a zero.')]
} satisfies Week
