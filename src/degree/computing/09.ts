import figures from '../figures/computing/09'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'09', title:'Vectors, matrices and reactions',
  question:'The solver returns two reaction forces down to six decimals. What would make both numbers meaningless?',
  goals:['Place coefficients and unknowns in a declared order and keep each equation dimensionally consistent.','Solve two coupled equilibrium equations by elimination and check the original balances.','Identify redundant constraints, inconsistent equations and a reaction that an ideal support cannot provide.'],
  needs:['Moments about a point','Lists and functions'],workshop:'04-02',
  sections:[
    s('Name every row and column',
      t('Consider a horizontal member with two vertical reactions A and B. The supports are L meters apart. Ignore member weight. A downward point load P acts x meters from the left support. Take upward forces and counterclockwise moments as positive. There is no horizontal applied force.'),
      t('A reaction is the force a support exerts on the member. At rest, vertical forces must sum to zero and the turning effects about any point must also sum to zero. A vertical force F at signed horizontal coordinate x contributes moment xF about the origin. A downward force on the left turns the member counterclockwise.',String.raw`(-0.30\ \mathrm m)(-20\ \mathrm N)=+6\ \mathrm{N\,m}`),
      t('Two opposite vertical forces of 10 N separated horizontally by 0.40 m produce zero net force. Place the upward one on the right. Their moments add to +4 N·m about any origin. Such a pair is called a couple. Include its signed moment once in the moment sum, with no entry in the force sum.'),
      t('First sum vertical forces. Then take moments about A so its lever arm is zero. Each column belongs to one unknown. The upper row has units of force and the lower row has units of moment.',String.raw`\begin{bmatrix}1&1\\0&L\end{bmatrix}\begin{bmatrix}A\\B\end{bmatrix}=\begin{bmatrix}P\\Px\end{bmatrix}`),
      py('Here L is 2 m, the load is 300 N and x is 1.5 m. Multiply one row at a time to recover the two right-hand sides from a proposed reaction vector.',
`matrix = [[1, 1], [0, 2]]
reaction = [75, 225]
balances = [sum(c*r for c, r in zip(row, reaction))
            for row in matrix]
print(balances)`,'[300, 450]','The first entry is in N. The second is in N·m. Comparing each with its own right-hand side checks order and arithmetic.')),
    s('Use elimination to expose the geometry',
      t('Now measure a, b and the load coordinate x from one survey origin. The moment row becomes [a, b]. A downward load of magnitude P contributes −Px to the signed sum, so the right side of the moment equation is Px even when x is negative. Subtract a times the force row from the moment row. The remaining coefficient of B is the actual separation b − a.',String.raw`(b-a)B=P(x-a),\qquad A=P-B`),
      py('The load is 1 m beyond the right support. Trace the signs before deciding whether both contacts can remain engaged.',
`a, b, x = 1.0, 3.0, 4.0
load = 200.0
right = load*(x-a)/(b-a)
left = load - right
print(left, right)`,'-100.0 300.0','The left support would have to pull down. A bolted restraint might provide that action. A smooth contact beneath a member cannot.'),
      t('For larger systems, use a tested linear algebra routine with pivoting. A zero entry at the first pivot can mean the rows need swapping. Check independence across the whole system before declaring it singular.')),
    s('Check the physics after the arithmetic',
      t('If a = b, both vertical reactions have the same line of action. A load on that line admits many splits. A load off that line leaves an unbalanced moment unless a different restraint supplies a couple. Counting unknowns and equations alone misses both outcomes.'),
      t('When b − a is small, a small error in the load location can cause a large shift in the individual reactions even if the force sum remains accurate. Check reaction signs against the support model, then perturb the uncertain data and solve again.'))
  ],
  worked:[
    ex('A two-cell scale','The load cells are at 0.2 and 1.0 m. A stationary 400 N package acts at 0.5 m. Assume vertical forces only, with the unloaded platform already tared. What should each cell read?',[
      t('Assume static equilibrium and take moments about the left cell. The right reaction acts 0.8 m away and the package acts 0.3 m away. The right cell reads 400 × 0.3/0.8 = 150 N.'),
      t('The left cell reads 250 N. About the survey origin, 0.2 × 250 + 1.0 × 150 = 200 N·m. The applied load contributes −200 N·m.')],
      'The larger reaction is closer to the package. Both values are compressive.'),
    ex('A residual with units','The proposed reactions on a 2 m span are 100 and 200 N. A 300 N point load acts 1.5 m from the left support. Are both equations satisfied?',[
      t('Define residual here as the predicted left side minus the required right side. The force residual is 100 + 200 − 300 = 0 N.'),
      t('The left-end moment residual is 2 × 200 − 1.5 × 300 = −50 N·m. A position change of the resultant reaction is still needed.')],
      'Moving 25 N of reaction from the left to the right corrects the missing 50 N·m without disturbing the force balance.'),
    ex('A narrow baseline','A 600 N load location is uncertain by ±3 mm. Two supports are 60 mm apart. Estimate the uncertainty in each reaction due to this source alone.',[
      t('The right reaction changes by PΔx/L, so its bound is 600 × 3/60 = 30 N.'),
      t('The left reaction changes by the same magnitude in the opposite direction. The total stays at 600 N.')],
      'Doubling the spacing halves this sensitivity while holding the other inputs fixed.')
  ],
  practice:[
    num('Vertical cells at 0.10 and 0.70 m support a 360 N downward point load at 0.55 m on a rigid, weightless platform. Find the upward reaction at the right cell.','Right reaction','N',270,.01,'Subtract the left cell coordinate from both lever arms.',[t('Taking moments at 0.10 m gives B = 360 × 0.45/0.60 = 270 N.')],'The 90 N left reaction restores the force sum.'),
    num('A downward 200 N load is 1.2 m from the left support on a 2 m span. Proposed upward reactions are 100 and 100 N. Find the signed moment residual about the left support, counterclockwise positive.','Moment residual','N·m',-40,.001,'Include the moment of the load.',[t('The moment residual is 2 × 100 − 1.2 × 200 = −40 N·m.')],'The force residual is zero.'),
    decide('Two coincident vertical reactions are the only unknowns. A downward point load acts 20 mm away from their line of action. No support couple is available. What does the ideal model predict?',[
      ['Equal reactions','That split still cannot balance the moment.'],['Many valid reaction splits','This would require the applied load to act on their common line.'],['No static equilibrium','The unbalanced moment about the common line survives any split.']],2,'Take moments at the reactions.',[t('Both unknown moments vanish. The offset load contributes one nonzero moment with no counteracting couple.')],'Changing the common vertical resultant cannot supply a free couple.'),
    num('A tared two-cell scale has 0.50 m between cells. The right and left readings are 225 and 75 N. Assuming a single point load, find its distance from the left cell.','Location','m',.375,.0001,'Compute total weight before taking the moment ratio.',[t('The unknown weight is 300 N. Equilibrium gives x = 225 × 0.50/300 = 0.375 m.')],'The coordinate is three quarters of the way to the right cell.')
  ],
  assignment:assignment('Diagnose a weighing platform','An ideal rigid platform of negligible weight rests on two compression-only cells at 0.15 and 0.85 m. Consider separate candidate positions for a static 500 N load, from 0.10 m to 0.90 m. No hold-down is present.',[
    'Write a function that returns candidate reactions and both signed residuals. Reject coincident supports.',
    'Evaluate the two endpoints and x = 0.50 m. State where both cells can supply the required reactions.',
    'Quantify the effect of a ±2 mm load-position error and find the interval of nominal positions for which nonnegative reactions are guaranteed.'
  ],[
    t('At x = 0.10 m, the right reaction is −35.714 N and the left is 535.714 N. At the other end the values exchange. At 0.50 m each is 250 N.'),
    t('Both equalities hold algebraically at the endpoints but one cell would need tension. Static two-contact support is feasible on [0.15, 0.85] m, with a zero reaction at either boundary.'),
    py('Build the signed residuals about the survey origin so the moment check uses both reactions. Here all coordinates are in m and the load is positive downward in N.',
`def balance(a, b, x, load):
    if a == b:
        raise ValueError("Coincident support lines")
    right = load * (x-a) / (b-a)
    left = load - right
    force = left + right - load
    moment = a*left + b*right - x*load
    return left, right, force, moment

A, B, F, M = balance(0.15, 0.85, 0.10, 500)
print(round(A, 3), round(B, 3), abs(F) < 1e-9, abs(M) < 1e-9)`,'535.714 -35.714 True True','The last two values compare residuals with arithmetic tolerances in N and N·m respectively. Both pass even though the second reaction would require a pull.'),
    t('The reaction uncertainty is 500 × 0.002/0.70 = 1.429 N. Shrink the nominal interval to [0.152, 0.848] m to account for that position error. Taring a real scale changes displayed readings, while the actual platform weight still influences contact.')
  ]),
  readings:[fnc('Linear systems','linear-systems','Identify the row equations and the role of variable order.'),fnc('Row pivoting','python/pivoting','Find an example in which changing the row order makes elimination possible.')]
} satisfies Week
