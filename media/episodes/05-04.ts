import { shaftCuts } from '../art/materials-drive'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const solid={outer:20,bore:0,torque:90,length:1,modulus:80}
const half={...solid,length:.5}
const thick={...solid,outer:25}
const tube={...thick,bore:60}
const thin={...thick,bore:65}
const episode:Episode={
  illustrations:shaftCuts,
  id:'05-04',title:'Two shafts of equal mass',poster:[0,.78],
  checks:[
    {set:solid,expect:{stress:57.29577951,twist:4.103507938,mass:2.45044227,J:5000*Math.PI}},
    {set:half,expect:{stress:57.29577951,twist:2.051753969}},
    {set:thick,expect:{stress:29.33543911,twist:1.680796851,mass:3.828816047}},
    {set:tube,expect:{inner:15,wall:5,mass:2.45044227,J:10625*Math.PI,stress:33.70339971,twist:1.931062559}},
    {set:thin,expect:{inner:16.25,twist:2.046025123,stress:35.70987498}},
  ],
  scenes:[
    {
      title:'Two index marks drift apart',
      description:'A circular shaft carries 90 N·m of steady torque over one meter. Two index marks give the angular lag of the resisting end relative to the drive. The shear modulus is 80 GPa.',
      shots:[machine(0,solid),machine(3,solid,1,1)],
      lines:[
        'Line up the marks at both ends of the shaft.',
        'Apply torque slowly. The input mark moves ahead of the output mark.',
        'The coupling can tolerate just two degrees of lag.',
        say('Start with a solid 20 mm shaft, 1 m long, carrying 90 N·m.', 'Start with a solid twenty millimeter shaft, one meter long, carrying ninety newton meters.'),
        say('The shear modulus is 80 GPa.', 'The shear modulus is eighty gigapascals.'),
        'Could you cut the twist in half with the same length and mass of metal?',
      ],decision:ask('predict','If some metal moves farther from the shaft axis, what happens to its resistance to twisting?',solid),
    },
    {
      title:'A stress check passes',
      description:'The solid diameter is 20 mm. The elastic shear stress rises linearly from zero at the center to 57.3 MPa at the outside. The exercise limit is 65 MPa.',
      shots:[detail(0,'radius',solid),machine(3,solid,1,1),trace(4,0,solid)],
      lines:[
        'Imagine a radius drawn on each end of the shaft.',
        'As the ends twist, material near the rim travels farther than material near the axis.',
        'In a uniform circular shaft the elastic shear stress grows linearly with radius.',
        say('Here the outer surface reaches about 57 MPa.', 'Here the outer surface reaches about fifty seven megapascals.'),
        say('That clears our 65 MPa limit. What about the alignment?', 'That clears our sixty five megapascal limit. What about the alignment?'),
      ],
    },
    {
      title:'Add up the twist along the length',
      description:'For uniform torque the angular lag grows in direct proportion to length. Twist in radians equals torque times length divided by shear modulus and polar second moment of area.',
      shots:[detail(0,'length',solid),pair(2,'twist','Half a meter',half,'One meter',solid),diagram(4,solid,1,1)],
      lines:[
        'Each short length adds a little more rotation.',
        'First multiply torque by length. Divide by shear modulus, then by polar moment.',
        'That gives the twist in radians.',
        say('Convert to degrees and we find 4.10° over one meter.', 'Convert to degrees and we find four point one degrees over one meter.'),
        'The shaft meets the stress limit and misses the alignment requirement.',
      ],
    },
    {
      title:'Where to remove the metal',
      description:'The outside diameter can grow to 25 mm. To keep the original area, the difference between outside and inside diameters squared must equal 20² mm².',
      shots:[sweep(0,'outer','mass',20,25,solid),diagram(2,thick,1,1)],
      lines:[
        say('Increase the outside diameter to 25 mm.', 'Increase the outside diameter to twenty five millimeters.'),
        'The twist drops, but the solid shaft has grown heavier.',
        'Bore out the center to bring the mass back down.',
        'Circle area scales with diameter squared.',
        'What bore leaves exactly as much metal as the original cross section?',
      ],decision:ask('calculate','Find the bore diameter and convert it to a percentage of the 25 mm outside diameter. Keep the original mass.',thick,'diagram'),
    },
    {
      title:'A gain from radius',
      description:'A 15 mm bore is 60% of the outside diameter. Both shafts have area 100π mm². The tube’s polar second moment is 10,625π mm⁴, compared with 5,000π mm⁴ for the original.',
      shots:[detail(0,'area',tube),pair(2,'mass','Solid',solid,'Tube',tube),pair(4,'J','Solid',solid,'Tube',tube,'diagram')],
      lines:[
        say('Subtract 20 squared from 25 squared. That leaves 225.', 'Subtract twenty squared from twenty five squared. That leaves two hundred and twenty five.'),
        say('The square root is 15 mm, or 60% of the outside diameter.', 'The square root is fifteen millimeters, or sixty percent of the outside diameter.'),
        'The masses now match.',
        'Material farther out carries greater shear and acts through a longer lever arm.',
        'The polar moment counts each small patch of area times its radius squared.',
        'Our tube more than doubles that moment.',
      ],
    },
    {
      title:'One more step on the dial',
      description:'The equal-mass tube twists 1.93° and reaches 33.7 MPa. Increasing the bore to 65% lowers mass but raises twist to 2.046°. This comparison assumes uniform sections without keyways.',
      shots:[pair(0,'twist','Solid',solid,'Tube',tube),diagram(2,tube,1,1),detail(3,'index',tube),machine(5,thin,1,1)],
      lines:[
        say('Twist falls to 1.93°.', 'Twist falls to one point nine three degrees.'),
        say('The surface shear is about 34 MPa.', 'The surface shear is about thirty four megapascals.'),
        'Both checks pass for this uniform tube.',
        'Open the bore one more step and watch the index marks.',
        'The angular lag exceeds the limit again.',
        'If the coupling needs a keyway, where would you investigate local stress?',
        'Start at the root of the slot. The uniform round-shaft model ends there.',
      ],
    },
  ],
}
export default episode
