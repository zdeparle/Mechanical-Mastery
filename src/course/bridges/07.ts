import type {Bridge} from './author'
import {decide} from '../teaching'

const physics='https://openstax.org/books/university-physics-volume-1/pages/'

export default [
  {
    id:'07-01',
    title:'Will braking trip the turntable’s acceleration alarm?',
    scene:'A sample sits 80 mm from the fixed axis of a horizontal turntable. Its alarm trips above 20 m/s² of resultant acceleration in the plane. At one instant the table turns at +15 rad/s and brakes at −100 rad/s². Does the alarm trip now?',
    estimate:'The sample is slowing down and changing direction. Compare the larger acceleration component with the alarm setting first.',
    steps:[
      'Take the direction of motion as positive along the tangent. The tangential component is 0.080 × (−100) = −8 m/s².',
      'The inward component is rω² = 0.080 × 15² = 18 m/s².',
      'Those components meet at a right angle. Their resultant has magnitude √(8² + 18²) = 19.70 m/s², just below the trigger.',
    ],
    check:'With the brake released and speed held steady, the inward 18 m/s² remains. Adding the two magnitudes would require both accelerations to point the same way.',
    pivot:decide(
      'At the same angular speed the brake now gives −150 rad/s². What does the alarm do at that instant?',
      'It trips because the resultant exceeds 20 m/s².',
      'It stays quiet because each component is below 20 m/s².',
      'The tangential magnitude reaches 12 m/s². Combining it with 18 m/s² gives 21.63 m/s². A separate threshold on each axis would miss this event.',
      'Which quantity does the alarm compare with its setting?',
    ),
    source:{label:'OpenStax University Physics I §10.3, radial and tangential acceleration',url:physics+'10-3-relating-angular-and-translational-quantities'},
    connection:'01-02',
  },
  {
    id:'07-02',
    title:'Which indexing wheel reaches speed before the next label?',
    scene:'A labeler has 80 ms to reach 10 rad/s from rest. The shaft contributes 0.001 kg·m² of inertia. Choose a uniform disk or a thin rim, each 0.80 kg at 100 mm outer radius. Both turn about their centers. Take constant net torque 0.80 N·m.',
    estimate:'Both wheels weigh the same. Which one puts more of its mass far from the shaft?',
    steps:[
      'At R = 0.10 m, the disk contributes MR²/2 = 0.004 kg·m² and the rim contributes MR² = 0.008 kg·m².',
      'Add the shaft inertia. With constant torque, time = total inertia × speed change ÷ torque.',
      'The disk needs 0.005 × 10/0.80 = 0.0625 s. The rim needs 0.1125 s. Only the disk meets the timing requirement.',
    ],
    check:'The rim doubles the wheel inertia. The time ratio is smaller than two because both designs accelerate the same shaft.',
    pivot:decide(
      'The rim can shrink to 80 mm radius at the same mass. Keep the shaft and the angular speed target. Does the rim now meet the deadline?',
      'Yes. It reaches speed in 76.5 ms.',
      'No. It still needs 92.5 ms.',
      'The rim inertia falls with radius squared, to 0.00512 kg·m². Add 0.001 kg·m² before calculating time. The longer time uses a linear radius factor. That factor would suit rim speed at fixed angular speed.',
      'Which part of the inertia changes when the wheel shrinks?',
    ),
    source:{label:'OpenStax University Physics I §10.5, disk and composite inertia',url:physics+'10-5-calculating-moments-of-inertia'},
    connection:'07-01',
  },
  {
    id:'07-03',
    title:'Does the damper still meet its bench specification?',
    scene:'A 0.20 kg sliding stage rings after a tap. A simulated log shows a positive crest 0.80 mm above equilibrium and another 0.20 mm above it four periods later. The crests are 80 ms apart. Does the viscous damping coefficient reach 6.5 N·s/m? Assume one underdamped mode and no further drive.',
    estimate:'A fourfold drop over four cycles means each cycle leaves more than half the previous amplitude.',
    steps:[
      'The ringing period is 80/4 = 20 ms, so the observed frequency is 50 Hz. The period alone cannot tell us the decay rate.',
      'With viscous coefficient c and mass m, same-side crests decay by exp(−ct/(2m)). Their ratio gives c/(2m) = ln(0.80/0.20)/0.080 = 17.33 s⁻¹.',
      'Multiply by twice the moving mass. The fitted coefficient is 6.93 N·s/m, above the requirement.',
    ],
    check:'Two periods should halve the crest. Another two should halve it again.',
    pivot:decide(
      'Double the moving mass while keeping the same spring and viscous damper. What fraction of the initial vibration envelope remains after 80 ms?',
      'One half remains.',
      'One quarter remains.',
      'Doubling mass halves c/(2m). The new decay factor is the square root of the old one. Keeping a quarter would require doubling the damping coefficient too.',
      'Compare the exponents over equal elapsed time. The number of cycles can change.',
    ),
    source:{label:'OpenStax University Physics I §15.5, free decay with viscous damping',url:physics+'15-5-damped-oscillations'},
  },
  {
    id:'07-04',
    title:'Which shaker speed keeps the instrument within its travel limit?',
    scene:'A test cam gives four sinusoidal force cycles per turn. The force amplitude would deflect the mount 0.020 mm statically. Keep this amplitude fixed. Use a linear mount with undamped natural frequency 100 Hz and damping ratio 0.10. Choose 1,200 or 1,800 rpm for steady displacement amplitude below 0.048 mm.',
    estimate:'Both drive frequencies lie equally far from 100 Hz. Check whether the response is symmetric in frequency.',
    steps:[
      'Multiply turns per second by four. The forcing frequencies are 80 and 120 Hz, so their ratios r to the natural frequency are 0.8 and 1.2.',
      'Divide the static deflection by √[(1 − r²)² + (0.20r)²]. The first term compares stiffness and inertia. The second uses twice the damping ratio.',
      'The two amplitudes are 0.0508 and 0.0399 mm respectively. Choose 1,800 rpm.',
    ],
    check:'As r approaches zero, the denominator approaches one. A very slow force recovers the static deflection.',
    pivot:decide(
      'The drive must speed up from 1,200 to 1,800 rpm. Would a long pause at 1,500 rpm meet the same travel limit?',
      'No. The settled amplitude there is 0.100 mm.',
      'Yes. The midpoint estimate gives 0.045 mm.',
      'At 1,500 rpm the drive gives 100 cycles per second. With r = 1 the denominator falls to 0.20. Averaging the endpoint readings misses the peak between them. A rapid sweep needs a separate transient calculation.',
      'What happens to 1 − r² at the middle speed?',
    ),
    source:{label:'OpenStax University Physics I §15.6, forced oscillation amplitude',url:physics+'15-6-forced-oscillations'},
    connection:'07-03',
  },
] satisfies Bridge[]
