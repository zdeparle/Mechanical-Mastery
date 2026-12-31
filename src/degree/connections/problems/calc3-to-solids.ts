import drawings from '../../figures/connections/calc3-to-solids'
import type {Pair} from '../types'

export default {
  drawings,
  from:'calc3', before:'07', to:'solids', after:'05',
  title:'The hollow spindle in a foil winder',
  setup:'A foil winder uses a straight circular spindle with a concentric bore. The outer radius is 10 mm and the inner radius is 6 mm. The material is homogeneous. Ignore end effects.',
  compare:'Why does an outer ring of the spindle contribute more to torsional stiffness than its area suggests?',
  reason:'For a given twist per unit length, shear stress grows in proportion to radius. The torque arm grows in the same proportion. These two factors give the r² weighting that lets 56.25% of the area supply about 67.83% of the torsional stiffness.',
  recall:{
    kind:'number',
    prompt:'Let r measure distance from the spindle axis. What percentage of the area integral of r² over the material comes from the outermost 2 mm of wall?',
    label:'Outer layer contribution', unit:'%', value:67.83088235294117, abs:0.02,
    slips:[
      {value:56.25, feedback:'This is the area fraction. A patch near the rim has a larger r² weight.'},
      {value:59.04, feedback:'That denominator fills the central hole. Integrate only where the spindle contains material.'},
    ],
    hint:'Compare two annuli. A radial increment at large r contains a longer strip of material than one of the same thickness at small r.',
    solution:[
      {text:'A complete thin ring has area 2πr dr. Its contribution carries two additional powers of radius.', math:'I(a,b)=\\int_a^b 2\\pi r^3\\,dr=\\frac{\\pi}{2}(b^4-a^4)'},
      {text:'Compare the outer layer with the whole wall, omitting the bore from both.', math:'\\frac{10^4-8^4}{10^4-6^4}\\approx67.831\\%'},
    ],
    check:'The layer contains 56.25% of the material area. The extra radial weight should raise its share above that percentage.',
  },
  apply:{
    kind:'choice',
    prompt:'The spindle transmits a constant 60 N·m over 400 mm. Take G = 80 GPa and assume elastic circular torsion. A design screen limits peak shear to 55 MPa and elastic twist to 1.00°. Which limits are met?',
    options:[
      {text:'Neither shear nor twist meets its limit.', feedback:'Use the moment based on the two radii and the polar area integral. A single diametral second moment would double the calculated shear.'},
      {text:'Only twist meets its limit.', feedback:'Check both the surface stress and the angle unit. The small numerical rotation is in radians.'},
      {text:'Only shear meets its limit.', feedback:'The wall carries the torque within the shear screen, but twist accumulates along the full span.'},
      {text:'Both shear and twist meet their limits.', feedback:'The twist must be compared with 1° in consistent units. One degree is only about 0.01745 rad.'},
    ],
    correct:2,
    hint:'Compute the full polar second moment. Check outer-fiber stress locally and the accumulated rotation over the loaded length.',
    solution:[
      {text:'Use radii in mm and torque in N·mm. The largest shear occurs at the outer surface.', math:'J=\\frac{\\pi}{2}(10^4-6^4)=13\\,672.2\\ \\mathrm{mm^4},\\quad \\tau_{\\max}=\\frac{60\\,000(10)}{J}=43.9\\ \\mathrm{MPa}'},
      {text:'The twist formula returns radians. Convert before comparing with the angular limit.', math:'\\theta=\\frac{60\\,000(400)}{80\\,000J}=0.02194\\ \\mathrm{rad}=1.257^\\circ'},
    ],
    check:'Shortening only the loaded span to 300 mm would reduce the twist to about 0.943° at the same peak stress.',
  },
} satisfies Pair
