import type {Bridge} from './author'
import {decide} from '../teaching'

const physics='https://openstax.org/books/university-physics-volume-1/pages/'

export default [
  {
    id:'03-01',
    title:'Can tightening a clamp change the scale reading?',
    scene:'A bench scale carries a 62 N fixture, including its clamp, and a 13 N tile. The screw presses the tile vertically down with 225 N. Nothing touches the assembly except the scale. Once the operator lets go, what do the tile bed and the scale each support?',
    estimate:'The bed has to resist the screw. The scale supported the entire assembly even before the screw was tightened.',
    steps:[
      'On the stationary tile, the screw force and weight both point down. Its bed must push up with 225 + 13 = 238 N.',
      'Enclose the fixture and tile together. Both sides of the screw and bed contacts now lie inside the boundary. Only the weights and the scale reaction remain.',
      'The scale pushes up with 62 + 13 = 75 N.',
    ],
    check:'The tile pushes down on the bed with 238 N and up on the screw with 225 N. Together they add just 13 N to the fixture.',
    pivot:decide(
      'Release the screw and use a separate overhead ram for the same downward force. The fixture on the scale still weighs 62 N. What does the scale read now?',
      '300 N',
      '75 N',
      'The ram reacts against the building. Its 225 N crosses the boundary around the tile and fixture, so the scale must now carry 75 + 225 N. A clamp mounted entirely on the fixture would leave the reading at 75 N.',
      'Trace the force back from the ram tip. Where does the opposite force enter the structure?',
    ),
    source:{label:'OpenStax University Physics I §5.7, free-body diagrams',url:physics+'5-7-drawing-free-body-diagrams'},
  },
  {
    id:'03-02',
    title:'Can the pusher keep a sliding block on its braking schedule?',
    scene:'A 7.5 kg block slides on a level bed in contact with a flat pusher behind it. Both travel at 1.40 m/s toward the right. The pusher starts braking at 3.6 m/s². The only other horizontal force on the block is 18 N of steady drag. Can contact last another 0.20 s?',
    estimate:'With the pusher removed, resistance alone would slow the block at 18 N ÷ 7.5 kg = 2.4 m/s². The pusher slows faster.',
    steps:[
      'Take right as positive. Suppose contact holds. The block would need a net force of 7.5 kg × (−3.6 m/s²) = −27 N.',
      'Call the forward push P. Contact requires P ≥ 0. Solving P − 18 N = −27 N gives P = −9 N. The pusher cannot pull, so contact opens immediately.',
    ],
    check:'Both still move right after 0.20 s. Their separation grows to ½ × (3.6 − 2.4) × 0.20² = 0.024 m.',
    pivot:decide(
      'A rougher bed raises resistance to 36 N. The same pusher repeats its command. What happens now?',
      'Contact holds with a 9 N push to the right.',
      'The block must separate because both parts slow down.',
      'The block needs −27 N in total. Resistance alone now gives −36 N. A 9 N forward push supplies the difference. Separation occurs when resistance alone slows the block too little.',
      'Compare the deceleration the bed could produce alone with the commanded deceleration.',
    ),
    source:{label:'OpenStax University Physics I §5.3, Newton’s second law',url:physics+'5-3-newtons-second-law'},
    connection:'03-01',
  },
  {
    id:'03-03',
    title:'Where does the power go when both surfaces move?',
    scene:'A pad slides over a moving strip. Both travel right. The pad moves at 1.40 m/s and the strip at 0.55 m/s. Separate drives hold these speeds steady. Sliding friction measures 32 N. How fast does sliding generate thermal energy? Ignore wear and other losses.',
    estimate:'The pad slips over the strip by less than a meter each second. Expect less than 32 W of heating.',
    steps:[
      'Use each surface’s velocity in the lab frame. Friction pulls left on the faster pad, doing work at −32 N × 1.40 m/s = −44.8 W.',
      'The reaction pulls the strip forward, supplying +32 N × 0.55 m/s = +17.6 W. Equal and opposite forces act at different speeds here.',
      'Together the surfaces convert 44.8 − 17.6 = 27.2 W into thermal energy.',
    ],
    check:'Multiply friction by slip speed. The result is 32 × (1.40 − 0.55) = 27.2 W. A stationary strip would give 44.8 W of heating.',
    pivot:decide(
      'Reverse the strip to 0.55 m/s left while keeping the pad speed and friction magnitude. What is the heating rate?',
      '62.4 W',
      '27.2 W',
      'Friction still points right on the strip, but that strip now travels left. Friction removes power from both surfaces. They slip past each other at 1.95 m/s.',
      'Check the sign of force times velocity on the strip before adding the two powers.',
    ),
    source:{label:'OpenStax University Physics I §7.4, instantaneous mechanical power',url:physics+'7-4-power'},
    connection:'03-01',
  },
  {
    id:'03-04',
    title:'Did the landing force exceed the sensor range?',
    scene:'A 4 kg package descends at 2.52 m/s onto a platform. In 0.21 s the package’s vertical velocity relative to the floor reaches zero. The sensor reads upward contact force and tops out at 80 N. Only gravity and contact act. Take g = 9.81 m/s². Must the force have exceeded the range?',
    estimate:'The stationary package alone takes nearly 40 N of the range. During landing the platform must also remove its downward momentum.',
    steps:[
      'Take up as positive. Momentum rises from −10.08 kg·m/s to zero. The mean net force is +10.08 N·s ÷ 0.21 s = +48 N.',
      'Gravity supplies −4 kg × 9.81 m/s² = −39.24 N throughout. The sensor sees contact alone, averaging 48 + 39.24 = 87.24 N upward.',
    ],
    check:'Even a constant 80 N contact would leave only 40.76 N to stop the package. The contact force must peak above 80 N.',
    pivot:decide(
      'A new braking profile takes 0.42 s to stop the same package. Can you now certify that the sensor stays in range?',
      'No. The peak is still unknown.',
      'Yes. The new mean is below 80 N.',
      'A mean contact of 24 + 39.24 = 63.24 N fits the sensor. A constant contact at that value would fit throughout. A short spike above 80 N could give the same total impulse.',
      'What does a mean above the range prove that a mean below it cannot?',
    ),
    source:{label:'OpenStax University Physics I §9.2, impulse and change of momentum',url:physics+'9-2-impulse-and-collisions'},
    connection:'03-02',
  },
] satisfies Bridge[]
