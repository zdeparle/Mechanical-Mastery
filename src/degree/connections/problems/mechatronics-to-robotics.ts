import drawings from '../../figures/connections/mechatronics-to-robotics'
import type {Pair} from '../types'

export default {
  drawings,
  from:'mechatronics', before:'03', to:'robotics', after:'13',
  title:'A floor-marking cart corrects its heading',
  setup:'A two-wheel cart has a track width of 400 mm. Each wheel has an unsigned 8-bit count register wrapping at 256. A positive decoded count means 0.50 mm of forward rolling on that side. Assume no slip, no lost counts and positive yaw for a left turn.',
  compare:'Why must you recover the sign of each count change before comparing the two wheels?',
  reason:'The left wheel advanced 66 counts through zero. The right wheel went backward by 23 counts. Unsigned distances would hide that they turned in opposite directions. Right minus left gives −89 counts, consistent with a clockwise turn.',
  recall:{
    kind:'number',unitWords:'v1',
    prompt:'In one operating mode the encoder can advance or retreat by at most 360 counts per second times the elapsed time. There is no direction information outside the register. What is the largest whole number of milliseconds between reads that guarantees a unique signed increment?',
    label:'Largest whole interval', unit:'ms', value:355, abs:0, discrete:'milliseconds',
    slips:[
      {value:356, feedback:'At this spacing the bound permits 128 counts. Either sign then gives the same register change.'},
      {value:711, feedback:'Waiting almost a full counter turn would preserve a forward-only interpretation, but reverse motion is also possible.'},
    ],
    hint:'Find the smallest displacement magnitude for which the positive and negative changes have the same register effect.',
    solution:[
      {text:'A half-turn of the register can be +128 or −128. Keep the bound strictly below that ambiguity.', math:'360\\,t<128,\\qquad t<0.35555\\ldots\\ \\mathrm s'},
      {text:'Test the two whole-millisecond intervals next to the boundary.', math:'360(0.355)=127.8,\\qquad360(0.356)=128.16'},
    ],
    check:'At 355 ms the largest integer increment magnitude is 127, so the possible signed changes occupy 255 distinct register values.',
  },
  apply:{
    kind:'number',
    prompt:'In a separate maneuver each wheel moves by fewer than 100 counts in magnitude. Left reads 244 then 54, and right reads 41 then 18. The goal is a yaw change of −0.120 rad from the starting heading. Using ideal odometry, what small signed correction in yaw still has to be added?',
    label:'Remaining turn', unit:'mrad', value:-8.75, abs:0.01,
    slips:[
      {value:8.75, feedback:'This is estimated motion minus target. The correction adds to the estimate to reach the target.'},
      {value:-111.25, feedback:'This is the heading change already accumulated. Subtract it from the target to obtain the remaining turn.'},
    ],
    hint:'Use the motion bound to unwrap each wheel independently. Express the target and the integrated yaw in the same units before subtracting.',
    solution:[
      {text:'The small signed changes are +66 on the left and −23 on the right. The wheel-path difference is right minus left.', math:'\\Delta\\psi=\\frac{0.50(-23-66)}{400}=-0.11125\\ \\mathrm{rad}'},
      {text:'The cart needs a little more clockwise rotation.', math:'\\delta\\psi=-120-(-111.25)=-8.75\\ \\mathrm{mrad}'},
    ],
    check:'The correction and the odometry result add to −120 mrad. The right wheel moving backward while the left advances also predicts a negative turn.',
  },
} satisfies Pair
