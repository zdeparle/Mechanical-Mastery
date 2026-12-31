import drawings from '../../figures/connections/physics1-to-physics2'
import type {Pair} from '../types'

export default {
  drawings,
  from:'physics1', before:'08', to:'physics2', after:'07',
  title:'Which way will the scanner mirror turn?',
  setup:'A scanner mirror and its coil pivot together about +z with combined inertia 1.60 × 10⁻⁶ kg·m². Each trial starts from rest at the same angle, where a spring exerts −48 μN·m about z. Use right-handed axes. Ignore friction and gravity.',
  compare:'Why is the direction of the magnetic torque alone insufficient to predict how the mirror moves?',
  reason:'The coil alone would give −75 rad/s². At this angle the spring adds another −30 rad/s², so the initial acceleration is −105 rad/s². The signs reinforce here. With a different spring deflection the two torques could oppose each other.',
  recall:{
    kind:'number',
    prompt:'With the coil off, two calibration forces act at x = +12 mm and x = −12 mm. They point along +y and −y respectively, each with magnitude 12 mN. Find the initial signed angular acceleration.',
    label:'Angular acceleration', unit:'rad/s²', value:150, abs:0.1,
    slips:[
      {value:180, feedback:'The two forces alone give this result. The spring opposes them at the starting angle.'},
      {value:60, feedback:'That leaves out one side of the couple. Both the distance and the force reverse sign on the other side.'},
      {value:-30, feedback:'That is the spring acting alone. Equal opposite forces on different lines can have a nonzero total moment.'},
    ],
    hint:'Draw a line from the pivot to each force. Check whether the two moments reinforce before including the spring.',
    solution:[
      {text:'Both products of x and the y component of force are positive. Each force contributes 144 μN·m.', math:'\\tau_z=2(0.012)(0.012)-48\\times10^{-6}=240\\times10^{-6}\\ \\mathrm{N\\,m}'},
      {text:'Divide the total moment by the mass moment of inertia about the pivot.', math:'\\alpha_z=\\frac{240\\times10^{-6}}{1.60\\times10^{-6}}=+150\\ \\mathrm{rad/s^2}'},
    ],
    check:'The forces cancel in translation. Their lines of action are 24 mm apart, so they still exert a couple.',
  },
  apply:{
    kind:'choice',
    prompt:'In a separate trial the coil and spring act alone. Each of 60 turns encloses 250 mm². A 32 mA current gives a magnetic moment along +x in a uniform 0.250 T field along −y. Which initial angular acceleration follows?',
    options:[
      {text:'+45 rad/s².', feedback:'That treats the magnetic torque as positive. Use moment crossed with field in the specified order.'},
      {text:'−45 rad/s².', feedback:'That subtracts the spring magnitude from the magnetic magnitude. Compare the two moment directions.'},
      {text:'−105 rad/s².', feedback:'The field turns the moment from +x toward −y, so both torques act about −z.'},
      {text:'+105 rad/s².', feedback:'The magnitudes add, but the specified spring already points along −z and the magnetic torque reinforces it.'},
    ],
    correct:2,
    hint:'Use the cross product of magnetic moment and field. Convert square millimeters to square meters before finding torque.',
    solution:[
      {text:'The moment and field are perpendicular. The cross product of +x with −y points along −z.', math:'\\tau_{B,z}=-60(0.032)(250\\times10^{-6})(0.250)=-120\\ \\mathrm{\\mu N\\,m}'},
      {text:'The spring adds to the clockwise tendency seen from +z.', math:'\\alpha_z=\\frac{(-120-48)10^{-6}}{1.60\\times10^{-6}}=-105\\ \\mathrm{rad/s^2}'},
    ],
    check:'At zero current the spring would give −30 rad/s². Energizing the coil makes the negative acceleration larger.',
  },
} satisfies Pair
