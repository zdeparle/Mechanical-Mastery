import figures from '../figures/computing/04'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'04', title:'Iteration and residuals',
  question:'A force-balance program stops changing its answer. Does that mean the load has been balanced?',
  goals:['Trace an accumulator and identify the information it retains.','Turn an equation into a repeatable update with a stopping rule and an iteration limit.','Check the remaining physical imbalance independently of the size of the last update.'],
  needs:['Lists and branch conditions','A linear spring force equals its stiffness times extension'],workshop:'05-03',
  sections:[
    s('Write down what remains true',
      t('Imagine a series of short moves commanded in millimeters. Start a running position at zero. After each operation it must equal the sum of all moves processed so far. This statement is a loop invariant. It explains the initial value and gives you a test after any number of updates.'),
      py('A limit switch cares about the farthest position reached, even when the final position returns inside the limit. The memory called peak includes the starting point.',
`position = 0
peak = position
for step in [4, 7, -3, -6]:
    position += step
    peak = max(peak, position)
print(position, peak)`,'2 11','The first two moves reach 11 mm. The return motion changes position without erasing the peak.'),
      t('Read position += step here as position = position + step. The right side uses the position from the previous visit. Follow both indented lines on the third visit. The position falls from 11 to 8 mm and the peak stays at 11 mm. The final print sits outside the loop and runs once.'),
      t('At each step the new peak is the larger of the old peak and the new position. An empty sequence leaves both variables well defined. Moving the initialization into the loop would erase the previous state on every step.')),
    s('Use a physical residual',
      t('Consider a spring with stiffness k carrying a positive applied load P. Let extension x be positive with the load. The residual R is the applied load minus the spring force. A positive residual means the extension is too small. Its units are newtons.'),
      t('Use a fraction α of the extension still needed to reduce the imbalance. The exact spring solution is available here, so we can judge the iteration against a known value before applying the strategy to a harder model.',String.raw`R(x)=P-kx,\qquad x_{j+1}=x_j+\alpha R(x_j)/k`),
      py('Starting from zero, update only while the residual exceeds the specified magnitude. Count actual updates. In Python, range(12) permits up to twelve loop visits.',
`load, k = 80.0, 20.0
x = 0.0
updates = 0
for trial in range(12):
    residual = load - k*x
    if abs(residual) <= 5.0:
        break
    x += 0.5 * residual / k
    updates += 1
print(updates, x, load - k*x)`,'4 3.75 5.0','The residual halves through 80, 40, 20, 10 and 5 N. There are five checks and four changes. The spring constant here is in N/mm.')),
    s('Recognize a convincing failure',
      t('Substitute the update into the force balance. The residual is multiplied by 1 − α on each full update. A factor between zero and one gives monotone decay. A negative factor causes sign changes. Magnitude greater than one makes the error grow.',String.raw`R_{j+1}=(1-\alpha)R_j`),
      t('Suppose a test fixture instead requires force 4x + x² in N for compression x in mm, with x ≥ 0. Seek 12 N by adding the imbalance divided by 10 N/mm. From rest the first move is 1.2 mm. Substitution gives 6.24 N of resistance and 5.76 N left to correct. The linear spring multiplier no longer describes every step.',String.raw`R(x+\delta)=R(x)-(4+2x)\delta-\delta^2`),
      t('Use a separate check on this example. The equation x² + 4x − 12 = 0 factors as (x − 2)(x + 6) = 0. Only 2 mm is a compression in this model. Returning after the first update would leave 0.8 mm of actual compression error.'),
      t('A tiny α makes every move look small even when the load is far from balanced. Test the residual with a tolerance tied to the decision. Stop at a fixed maximum count, recompute the residual from the returned state and report whether the tolerance was met.'))
  ],
  worked:[
    ex('Count checks and moves','A spring solver starts 128 N short of balance. Each update applies 125% of the correction that would balance the linear spring. Test the initial state and stop when the force imbalance is at most 0.50 N in magnitude. How many updates and how many checks does the solver need?',[
      t('Set α = 1.25. The first correction goes 32 N too far. The residual changes sign, but its magnitude drops to a quarter of the previous value.',String.raw`R_{j+1}=-0.25R_j`),
      t('Write down the signed values, including the starting one. They are 128, −32, 8, −2 and 0.50 N. The fourth update gives equality, so it passes. The initial check brings the total to five checks.')],
      'A test of R ≤ 0.50 would stop at −32 N, even though the spring force is far too high. Test the absolute value and keep the sign in the log.'),
    ex('The tiny-step trap','A 100 N/mm spring is 25 N short of balance. The update uses α = 0.001. Would a last-step limit of 0.001 mm certify a 1 N balance?',[
      t('The proposed step is 0.001 × 25/100 = 0.00025 mm. It passes the step-size test.'),
      t('The residual falls only to 24.975 N. The returned state fails the force requirement by nearly a factor of 25.')],
      'Test the governing requirement in its own units.'),
    ex('An alternating trace','The calculation returns residuals 40, −20, 10 and −5 N. Infer α for the linear spring update.',[
      t('Each ratio is −0.5. Solve 1 − α = −0.5 to get α = 1.5.'),
      t('Every move crosses the solution. The error magnitude still decays, and the next residual should be +2.5 N.')],
      'This conclusion uses the linear force law and constant update coefficient.')
  ],
  practice:[
    num('At fixed load P a spring has stiffness k and residual R = P − kx. Each update adds αR/k to the extension x. Starting at R = 64 N with α = 0.75, find the residual after three updates.','Residual','N',1,.0001,'Find the fraction of imbalance left after one update.',[t('The multiplier is 0.25. Three multiplications give 64 × 0.25³ = 1 N.')],'The sequence is 64, 16, 4, 1.',[[27,'The removed fraction is 0.75. What fraction remains?']]),
    num('A position accumulator starts at −2 mm and applies [+6, −11, +4, +1] mm. What is the most negative recorded position, including the start?','Minimum position','mm',-7,.0001,'Update the running minimum after each move.',[t('Including the initial value, the running positions in mm are −2, 4, −7, −3 and −2. The minimum is −7 mm, reached just after the −11 mm update.')],'The final position is the starting point.'),
    decide('A loop reaches its iteration limit with a 7 N residual. The specification permits 2 N. What belongs in the result?',[
      ['Return the final state with a failure flag','The estimate remains useful for diagnosis, with the unmet tolerance attached.'],['Return the final state marked balanced','The iteration count supplies no force balance.'],['Return the final state with zero residual','A stop condition cannot change the physical residual.']],0,'Compare the computed imbalance with the specified tolerance.',[t('An iteration limit constrains execution. The residual determines whether the returned state satisfies the equation to the stated tolerance.')],'Save the count and residual together.'),
    num('For a spring of stiffness k under fixed load P, each step adds αR/k to the extension x, where R = P − kx. The residual alternates exactly between +8 and −8 N. Find the constant coefficient α.','Update coefficient','',2,.00001,'Use the signed residual ratio.',[t('Substitute the update into the force balance. The new residual is P − k(x + αR/k) = (1 − α)R. Each update flips the sign without changing the magnitude, so 1 − α = −1 and α = 2.')],'The error magnitude stays constant.')
  ],
  assignment:assignment('A compliant clamp','A simulated jaw has resisting force F(x) = 30x + 2x² in N, with x ≥ 0 measured in mm of compression from first contact. The target load is 128 N. Start at x = 0 and update x by adding (128 − F(x))/60 mm, where 60 is a reference stiffness in N/mm.',[
    'Write a loop with a maximum of 20 updates and an absolute force tolerance of 0.1 N.',
    'List each extension and signed imbalance. Report the first acceptable extension and number of updates.',
    'Solve the quadratic for its positive root. Compare the two answers and explain why the negative root cannot describe this jaw.'
  ],[
    t('The positive root is (−30 + √1924)/4 mm. Compression is measured from first contact, so the model applies only to x at or above zero.'),
    t('After six updates x = 3.46351 mm and the residual is +0.10276 N, just outside the band. A seventh gives 3.46523 mm and +0.02765 N. This is about 0.00063 mm short of the positive root, 3.46586 mm. Test the unrounded residual before formatting it for the report.'),
    py('Use the loop index as a count of updates already applied. The last check must also run when the update budget has just been exhausted.',
`x = 0.0
for n in range(21):
    r = 128 - (30*x + 2*x*x)
    if abs(r) <= 0.1 or n == 20:
        break
    x += r / 60
print(n, round(x, 4), round(r, 4))`,'7 3.4652 0.0276','Seven updates bring the imbalance below 0.1 N. A result at n = 20 still needs the force test before you label it converged.')
  ]),
  readings:[pythonDoc('Iteration and loop exits','controlflow','Compare a range ending at 20 with one that includes index 20.'),fnc('The rootfinding problem','rootproblem','Distinguish error in the unknown from error in the equation.')]
} satisfies Week
