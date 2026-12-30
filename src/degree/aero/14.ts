import figures from '../figures/aero/14'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'Defend a low-speed test envelope',
  question:'Two tunnels give the same lift coefficient at cruise. Which other points can a designer safely read from the plot?',
  goals:['Reduce balance records with a drifting zero.','Bound the effect of incidence and scale errors on a coefficient.','State which test conditions support a design claim and which need another run.'],
  needs:['Force coefficients and Reynolds number.','Wake momentum and uncertainty bounds.'],workshop:'12-04',
  sections:[
    s('Specify the claim before drawing the curve',
      t('A small wing carries an instrument through a duct. The designer needs lift and a drag limit at specified incidences, speeds and surface states. For this review assume a rigid model, steady low-speed inflow and a calibrated tunnel. The data below are a classroom test record.'),
      t('Freeze geometry, planform reference area, chord, balance axes and surface preparation. Record the frontal area at each incidence separately when screening for tunnel blockage. Log fluid properties and tunnel speed for every run. Matching speed alone does not preserve a boundary layer on a smaller article.',String.raw`q=\tfrac12\rho U^2,\qquad Re_c=\frac{\rho U c}{\mu},\qquad C_D=\frac{D}{qS}`),
      t('Block the run order by surface condition. Revisit a reference angle between blocks to detect drift. Sweep both ways through a suspected change in separation and retain the direction with each point. Averages can hide two distinct flow states.')),
    s('Trace what was subtracted',
      t('A no-flow reading can remove the dead load and instrument zero at the same orientation. A separate flow-on support test estimates aerodynamic tare. Interference between a support and a wing may leave a residual even after both subtractions.'),
      t('Suppose the zero changes linearly between bracketing readings z₀ and z₁. Write f for the fraction of elapsed time. With a streamwise balance and support drag T already zero-corrected, reduce the gross signal G once.',String.raw`D=G-[(1-f)z_0+fz_1]-T`),
      t('Record the basis for the drift model. A sudden shift during remounting breaks linear interpolation. Repeat the reference point or reject that block. For a balance in body axes, transform both loads consistently before interpreting a small drag difference.')),
    s('Keep uncertainty attached to the decision',
      t('For positive drag and area, the largest plausible coefficient combines high force with low dynamic pressure and low area. Require q − bq > 0 and S − bS > 0. This corner gives the exact maximum if all extremes can occur together. With coupled inputs it may still give a conservative upper bound, even when no run can attain that combination.',String.raw`C_{D,\mathrm{hi}}=\frac{D+b_D}{(q-b_q)(S-b_S)}`),
      t('An incidence offset moves a point along a slope. On a locally linear branch bound the extra coefficient error by the slope magnitude times the angle bound. Near stall use neighboring measurements in both directions.'),
      t('Compare with a wake survey on a compatible control volume. Two estimates sharing a pressure calibration can agree and still share the same bias. Close the argument with a table of tested points, conditional interpolations and open regions.')),
    {title:'Where would one more drag reading help most?',steps:[
      {text:'A sweep at fixed Reynolds number and surface condition must keep CD ≤ 0.0395 from 1° to 5°. Corrected upper bounds are 0.035 at 1° and 0.036 at 5°. Independent evidence limits the magnitude of the drag coefficient slope to 0.003 per degree everywhere in between. Assume exact angles.'},
      {text:'Either endpoint limits how high the curve could climb. Both bounds apply at once, so keep the lower one at each angle α in degrees.',
        math:'C_D(\\alpha)\\le\\min\\{0.035+0.003(\\alpha-1),\\ 0.036+0.003(5-\\alpha)\\}'},
      {text:'The rising and falling bounds cross at about 3.17°. Their common value, 0.0415, leaves compliance unresolved. A reading near that crossing targets the largest gap.'},
      {text:'A new upper bound of 0.035 at 3° splits the sweep. Repeating the intersection calculation gives the two worst upper bounds.',
        math:'[1^\\circ,3^\\circ]\\colon\\ 0.038,\\qquad [3^\\circ,5^\\circ]\\colon\\ 0.0385'},
      {text:'Both clear the ceiling. The result depends on independent support for the slope limit. The three samples alone cannot establish it.'}
    ]}
  ],
  worked:[
    ex('Recover a small force','The gross streamwise reading is 0.735 N ten minutes into a 40 minute block. Assume the zero drifts linearly from 0.100 to 0.160 N. Zero-corrected support drag is 0.140 N. At qS = 20 N, estimate CD.',[
      t('Elapsed fraction is 0.25. Interpolated zero is 0.115 N. Wing drag estimate is 0.735 − 0.115 − 0.140 = 0.480 N.'),
      t('Divide by 20 N to get CD = 0.0240.')],
      'Using the final zero throughout gives 0.435 N instead of 0.480 N, a 9.375% underestimate in this early run.'),
    ex('Guard a drag ceiling','At a required incidence, D = 0.60 ± 0.03 N and q = 200 ± 4 Pa. S = 0.100 m² is treated as exact. Can the bounded result establish CD ≤ 0.032?',[
      t('The central estimate is 0.030. The upper bound is 0.63/(196 × 0.100) = 0.03214.'),
      t('The lower bound is 0.57/20.4 = 0.02794. The interval straddles the ceiling.')],
      'This is an unresolved comparison. It does not establish that true drag exceeds the limit.'),
    ex('Read an independent check','At fixed span and speed, a balance gives whole-model drag in [0.56, 0.64] N. A pressure-corrected wake survey reports [0.69, 0.77] N on the same basis. Can the two stated bounds both hold?',[
      t('Even the lowest wake result exceeds the highest balance result by 0.05 N. No common value belongs to both intervals.'),
      t('Check force tare and axes, survey boundaries, pressure recovery and the stationarity of each block. Repeat at a known reference before combining the estimates.')],
      'The gap identifies a discrepancy. Its sign alone cannot locate the faulty instrument.')
  ],
  practice:[
    num('At one incidence the lift channel reads 9.1 N. Bracketing zeros are 0.3 and 0.7 N. The run is halfway between them in time. Positive support lift after zero correction is 0.2 N. Assume linear drift. Find wing lift.','Lift','N',8.4,.001,'Subtract the interpolated zero and positive support contribution.',[
      t('The midpoint zero is 0.5 N. The wing contributes 9.1 − 0.5 − 0.2 = 8.4 N.')],
      'Adding all three contributions reconstructs the gross reading.',[[8.6,'The zero correction leaves the support force in the reading.']]),
    num('The maximum corrected drag is 0.576 N. Minimum dynamic pressure and reference area are 200 Pa and 0.12 m². Allow all extremes together. What upper CD bound follows?','Upper bound','',.024,.00001,'Minimize the positive denominator.',[
      t('Minimum qS is 24 N. The ratio 0.576/24 gives 0.024.')],
      'This bound belongs to the tested condition.'),
    decide('A smooth wing at Re = 300,000 passes every measured angle from 0° through 6°. The use case includes a rough leading edge at the same Reynolds number. Which statement is supported?',[
      ['The rough case passes by similarity.','Relative roughness and transition state have changed.'],['The rough case fails the drag limit.','A change in separation can alter pressure drag and lift too.'],['The rough case is open pending representative evidence.','Reynolds number alone does not specify the boundary condition.']],2,'List all variables defining a test point.',[
      t('Specify roughness height, pattern and location and run the relevant angles with the altered surface.')],
      'An open cell belongs in the test plan.'),
    num('The local lift slope is 0.08 per degree. The incidence error magnitude is bounded by 0.20°. Estimate the largest absolute lift coefficient error due to angle alone on this linear branch.','Angle contribution','',.016,.00001,'Use degrees with the given slope.',[
      t('The magnitude is 0.08 × 0.20 = 0.016.')],
      'Near separation a single local slope may no longer cover the interval.')
  ],
  assignment:assignment('Sign the tunnel report','A client requires CL ≥ 0.55 and CD ≤ 0.040 at 4° and 6°, smooth and rough, at one specified Reynolds number. At both smooth points qS is exactly 30 N. Corrected lift is 17.4 and 21.0 N, drag 1.08 and 1.17 N. Total force bounds including incidence are ±0.6 N in lift and ±0.06 N in drag. The only rough run at 4° lost its zero record. No other evidence is available.',
    ['Build a four-row acceptance matrix with lower lift and upper drag bounds.','Distinguish missing data from a limit comparison that remains open.','Request the smallest defensible follow-up program and state what a wake check could miss.'],[
      t('The force thresholds are 16.5 N and 1.20 N. Smooth 4° has CL at least 16.8/30 = 0.56 and CD at most 1.14/30 = 0.038. Both meet the requirement.'),
      t('Smooth 6° gives CL at least 0.68 and CD at most 0.041. The lower drag bound is 1.11/30 = 0.037. At unchanged central drag, the 6° smooth run needs an inclusive bound of at most 1.20 − 1.17 = 0.03 N, half the current allowance. For rough 4° the lost zero prevents reduction. Rough 6° has no run at all.'),
      t('Repeat the three open conditions with bracketed zeros and a reference return. Match the surface specification and check spanwise coverage of the wake. A shared speed bias could escape a comparison of the two coefficient estimates. Limit sign-off to the one supported point.')]),
  readings:[reading("Embry-Riddle · Wind tunnel testing","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/wind-tunnel-testing/",'Identify the tunnel measurements needed to reduce a force coefficient.'),reading("NASA Glenn · Similarity parameters","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/similarity-parameters/",'Check the conditions for transferring data between scales.'),reading("Embry-Riddle · Test data examples","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/worked-examples-wind-tunnel-flight-testing/",'Trace an example from a measured load to its interpretation.')]
} satisfies Week
