import figures from '../figures/computing/14'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'14', title:'A reproducible drive study',
  question:'An analyst reports 78% efficiency for a winding drive. Could another engineer reproduce the result and explain where the rest of the energy went?',
  goals:['Define a system boundary, input record and sign convention before processing a drive cycle.','Integrate power over time and distinguish a ratio of energies from a mean of ratios.','Deliver a defensible result with repeatable tests, a sensitivity calculation and explicit limits.'],
  needs:['Angular speed and mechanical power','Paired samples, functions and trapezoid integration'],workshop:'03-03',
  sections:[
    s('Make the boundary part of the calculation',
      t('A bench supply delivers electrical power at the drive terminals. A transducer measures torque at the output shaft, and an encoder supplies shaft speed. Treat positive shaft torque in the positive direction of rotation as power delivered to the load. Exclude cable losses upstream of the terminals.'),
      t('For synchronized instantaneous readings, multiply shaft torque by angular speed. If power comes from sampled current and voltage, multiply each synchronized pair first. The product of separate means can miss correlations within a switching cycle.',String.raw`P_{\rm shaft}=T\omega,\qquad \omega=\frac{2\pi n_{\rm rpm}}{60}`),
      py('The speed column is already in rad/s. The first and last rows describe rest. Predict the synchronized shaft powers in W.',
`speed = [0, 40, 60, 0]
torque = [1.5, 2.0, 2.0, 1.0]
power = [t*w for t, w in zip(torque, speed)]
print(power)`,'[0.0, 80.0, 120.0, 0.0]','Holding torque at rest transmits no mechanical power. The electronics and windings can still draw power.')),
    s('Integrate before dividing',
      t('Use elapsed seconds and power in W. Assume piecewise linear power between readings. This differs from assuming torque and speed each vary linearly and integrating their product. Record which approximation you used and check it with a finer sample if possible.'),
      py('Check the area of each strip between adjacent samples. The middle strip lasts twice as long as each outside strip.',
`def energy(time, power):
    return sum((time[k+1]-time[k])*(power[k]+power[k+1])/2
               for k in range(len(time)-1))

time = [0, 1, 3, 4]
shaft = [0, 80, 120, 0]
supply = [20, 100, 160, 20]
out_j = energy(time, shaft)
in_j = energy(time, supply)
print(out_j, in_j, round(100*out_j/in_j, 2))`,'300.0 410.0 73.17','Output areas are 40, 200 and 60 J. Input areas are 60, 260 and 90 J. The 73.17% ratio includes the time spent drawing power at little or no shaft output.'),
      t('Consider two one-second intervals at constant angular velocities +20 and −15 rad/s. If a correction of c N·m applies to every torque reading, it changes the work by c times the signed angular travel. A common +0.2 N·m correction adds 1 J overall.',String.raw`\Delta W=c\sum_j\omega_j\Delta t_j=0.2(20-15)\ \mathrm J=1\ \mathrm J`),
      t('The same correction cannot switch sign on the return leg. With sampled powers joined by straight lines, apply one trial correction to every row before integrating. Repeat at the other end of the allowed correction range. The numerical work depends linearly on that correction.'),
      t('Use the ratio of delivered energy to supplied energy for this motoring record with positive input. A simple average of instantaneous efficiencies gives every sample equal weight regardless of duration or input energy. A zero input row can make an instantaneous ratio undefined.')),
    s('Leave an audit trail',
      t('Preserve the original rows, channel names, units, polarity and sampling conditions. Keep the conversion step separate from the physical model. Validate equal lengths, finite values and strictly increasing time before pairing records. Reject unexplained resets. Store the processing code version, test results and output precision with the report.'),
      t('The 110 J difference is the net energy left inside the chosen boundary or transferred elsewhere. Equal endpoint speeds remove the change in rotor kinetic energy. Thermal storage, heat flow, elastic energy and other ports may remain. A partial cycle can even produce a ratio above one by releasing stored energy.'),
      t('If the drive regenerates, mark motoring and return intervals and declare the sign of both channels. Split at any zero crossing before separately integrating import and export. Keep both totals visible when net energy is small. For power falling linearly from +6 W to −2 W in 4 s, the zero arrives 3 s into the strip. The first triangle imports 9 J and the second exports 1 J. The net 8 J matches a single signed trapezoid, which alone would conceal the return.'))
  ],
  worked:[
    ex('Two equally long intervals','Over two 1 s intervals a drive takes in 50 then 200 W and delivers 20 then 180 W. All powers are constant within each interval. Compare the two efficiency summaries.',[
      t('The interval efficiencies are 40% and 90%. Their arithmetic mean is 65%.'),
      t('The totals are 200 J delivered and 250 J supplied. The cycle ratio is 80%. Input-energy weighting gives 0.2 × 40% + 0.8 × 90% = 80%.')],
      'The higher-power interval has four times the input energy, even though the clock times match.'),
    ex('A common clock error','Suppose all time differences used in both integrations are 2% too large. Power readings are unaffected. Which reported quantities change?',[
      t('Both integrated energies and their difference are 1.02 times the correct values because every strip width gained the same factor.'),
      t('The ratio cancels the common factor exactly. A time shift on only the torque channel is a different error and may distort each product.')],
      'An efficiency comparison cannot independently validate the time scale.'),
    ex('Account for a run-down','A rotor of inertia 0.04 kg·m² slows from 100 to 50 rad/s over a test. The electrical port supplies 500 J and the load receives 600 J. Assume no other mechanical storage or port. Does the measured output violate energy conservation? Account for the difference.',[
      t('The rotor energy change is 0.5 × 0.04 × (50² − 100²) = −150 J. The rotor releases energy while slowing.'),
      t('The energy available for heating or transfer to the surroundings is 500 − 600 − (−150) = 50 J.')],
      'The raw output-to-input ratio is 120%. The endpoints do not represent a complete repeated cycle.')
  ],
  practice:[
    num('A shaft delivers 2.5 N·m at 720 rpm. Assume constant torque aligned with rotation. What mechanical power crosses the shaft section?','Shaft power','W',60*Math.PI,.01,'Convert revolutions per minute to radians per second.',[t('The speed is 24π rad/s. The product 2.5 × 24π gives 60π ≈ 188.50 W.')],'A torque in N·m times revolutions per second needs the 2π factor.'),
    num('A drive draws [30, 120, 60] W at [0, 1, 4] s. Assume piecewise linear power. Find the supplied energy.','Input energy','J',345,.01,'Keep the 3 s width of the second strip.',[t('The two areas are 75 × 1 and 90 × 3 J. Their sum is 345 J.')],'The average draw is 86.25 W.'),
    num('A repeated cycle supplies 880 J at the terminals and delivers 660 J at the shaft. Both amounts are positive. Express the cycle efficiency as a percent.','Efficiency','%',75,.001,'Divide delivered energy by supplied energy.',[t('The output-to-input ratio is 660/880 = 0.75 = 75%. In the percent field, enter 75 or 75%. To enter the fraction directly, use “0.75 ratio”.')],'The 220 J difference is one quarter of the input.'),
    decide('A drive cycle imports 1000 J and returns 980 J through one electrical port. Each reported total can differ from its true value by up to 15 J in either direction, independently. Which report is defensible?',[
      ['Round the apparent 20 J difference to zero.','The data do not establish exactly zero energy.'],['Bound the difference from the two totals.','The difference can change sign under the stated bounds.'],['Use 20 J as the exact base for a percentage.','An uncertain quantity near zero makes the ratio unstable.']],1,'Take the lowest allowed import and the largest allowed return.',[t('Without correlation information a conservative difference spans −10 to +50 J. Report any assumption of a shared error separately.')],'A positive nominal net value gives no guarantee on its sign here.')
  ],
  assignment:assignment('Hand off the winding-drive analysis','For a motoring run, the synchronized rows are time [0, 1, 2, 4, 5] s, speed [0, 300, 600, 300, 0] rpm, torque [0, 2, 2, 2, 0] N·m and terminal power [20, 90, 160, 90, 20] W. Compute possible shaft powers at each row from speed and corrected torque. Treat shaft and terminal power as linear between rows. Torque readings share an unknown constant offset bounded by 0.05 N·m. Take speed, terminal power and time as exact. The target is at least 70% over the whole run.',[
    'Submit a reproducible script with source data, declared units, boundary and signs. Demonstrate a constant-power check and deliberate failures for duplicate times, a missing torque and mismatched channel lengths.',
    'Report shaft power at every row, energies at both ports, the nominal ratio and the difference. Verify one interval by hand.',
    'Find the range of ratios consistent with the torque offset. Decide whether the target is established. Write one sentence explaining what the energy difference can establish about heat.'
  ],[
    t('The shaft power series is [0, 20π, 40π, 20π, 0] W. The interval from 2 to 4 s contributes 60π J. The four output strips sum to 110π ≈ 345.575 J. Input strips sum to 55 + 125 + 250 + 55 = 485 J.'),
    t('The nominal ratio is about 71.25%. Subtract the unrounded output to get 485 − 110π = 139.4248… J, or 139.42 J to two decimal places. Trapezoid weights applied to the speed column give 55π rad. Adding a common torque correction δ therefore shifts the integrated output by δ × 55π J when δ is in N·m.'),
    t('The ratio ranges from about 69.47% to 73.03%. The lower bound misses the target. The data alone cannot separate heat released during the run from thermal energy retained at the end or other transfers.'),
    py('Use synchronized measurements and reject damaged input before combining columns. Positive shaft output leaves the drive. The correction d is added to every torque in N·m.',
`from math import isfinite, pi

def energy(t, p):
    if len(t) < 2 or len(p) != len(t):
        raise ValueError("Check column lengths")
    if any(b <= a for a, b in zip(t, t[1:])):
        raise ValueError("Time must increase")
    return sum((b-a)*(p[i]+p[i+1])/2
               for i,(a,b) in enumerate(zip(t, t[1:])))

def study(t, rpm, torque, watts, d):
    if not len(t) == len(rpm) == len(torque) == len(watts):
        raise ValueError("Mismatched channels")
    if any(v is None or not isfinite(v)
           for v in [*t, *rpm, *torque, *watts, d]):
        raise ValueError("Missing or invalid sample")
    shaft = [(u+d)*2*pi*w/60 for u,w in zip(torque, rpm)]
    supplied = energy(t, watts)
    if supplied <= 0:
        raise ValueError("Need positive input")
    return 100*energy(t, shaft)/supplied

t = [0, 1, 2, 4, 5]
rpm = [0, 300, 600, 300, 0]
torque = [0, 2, 2, 2, 0]
watts = [20, 90, 160, 90, 20]
assert energy(t, [20]*len(t)) == 100
for bad in [([0,1,2,2,5], rpm, torque),
            (t, rpm, [0,2,None,2,0]),
            (t, rpm[:-1], torque)]:
    try:
        study(*bad, watts, 0)
    except ValueError:
        continue
    raise AssertionError("Invalid record accepted")
print([round(study(t, rpm, torque, watts, d), 2)
       for d in (-0.05, 0, 0.05)])`,'[69.47, 71.25, 73.03]','The constant-power assertion checks integration. Each damaged record must raise ValueError or the final print is never reached. The three outputs are lower, nominal and upper percentages.')
  ]),
  readings:[pythonDoc('Reading and writing files','inputoutput','Plan a machine-readable record with units, inputs and outputs.'),library('Unit testing','unittest','Identify a suitable equality check and an exception check for the handoff script.')]
} satisfies Week
