import { ask, detail, diagram, machine, say, type Episode } from '../storyboard'

import { weakDirection, offsetMoment, eulerBalance, fixedArea, mirrorMode, quarterLoad, arbitraryScale } from '../art/mastModes'

const rail={height:10,length:2,load:3,ends:0}
const turned={...rail,height:40}
const square={...rail,height:20}
const mast={...square,ends:1}
const episode:Episode={
  id:'06-04',title:'Stand the rail on end',poster:[0,.67],
  illustrations:{weakDirection,offsetMoment,eulerBalance,fixedArea,mirrorMode,quarterLoad,arbitraryScale},
  checks:[
    {set:rail,expect:{critical:1.644934,force:3,I:3333.333333,width:40}},
    {set:turned,expect:{critical:1.644934,I:3333.333333,width:10}},
    {set:square,expect:{critical:6.579736,I:13333.33333,width:20,effective:2}},
    {set:mast,expect:{critical:1.644934,effective:4}},
    {set:{...square,length:3},expect:{critical:2.924327,effective:3}},
  ],
  scenes:[
    {
      title:'A new direction of loading',
      description:'A two-meter mast made from the rail section is compressed through its center. Pins restrain both ends against sideways motion and allow rotation. The drawn bow represents a possible mode, with an arbitrary amplitude.',
      shots:[machine(0,rail),machine(2,rail,1,1)],
      lines:[
        'Stand a longer piece of our camera rail upright.',
        'Press straight down through the center. Both ends can turn on pins.',
        'The outline shows a way this slender mast could bow sideways.',
        'Remember how much a quarter turn helped the camera?',
        'Would turning this mast about its length raise the buckling load?',
      ],decision:ask('predict','The mast is unbraced in both directions. What does a quarter turn do to its first buckling load?',rail),
    },
    {
      title:'Either side is available',
      description:'Rotating the 40 × 10 mm section interchanges its two principal directions. The smaller second moment remains 3,333 mm⁴. The ideal elastic threshold stays at 1.645 kN.',
      shots:[detail(0,'weakDirection',turned),diagram(5,turned,1,1,'Both orientations     /     L = 2 m     /     E = 200 GPa')],
      lines:[
        'The camera bent the rail in one particular plane.',
        'An unbraced mast has another direction available.',
        'Turn the section and its weak direction turns with it.',
        say('The smaller second moment stays near 3,333 mm⁴.', 'The smaller second moment stays near three thousand three hundred thirty three millimeters to the fourth.'),
        say('Both orientations reach the same threshold, about 1.64 kN.', 'Both orientations reach the same threshold, about one point six four kilonewtons.'),
        say('Both pieces are 2 m long. Their steel has a modulus of 200 GPa.', 'Both pieces are two meters long. Their steel has a modulus of two hundred gigapascals.'),
      ],
    },
    {
      title:'Where the threshold comes from',
      description:'For a pinned elastic column the first bending shape is a half sine wave. A sideways offset produces a moment from the compressive force. At the critical load this balances the elastic restoring moment.',
      shots:[detail(0,'offsetMoment',rail),detail(4,'eulerBalance',rail),diagram(7,rail,.55,.55,'EI has units of N·m². Divide by m² to obtain newtons.')],
      lines:[
        'Imagine a small sideways bow between the pins.',
        'The compressive load now acts at a distance from the bent centerline.',
        'That extra moment tends to increase the bow. Elastic bending resists it.',
        'For the first pinned mode, the shape is half a sine wave.',
        'Balancing those moments gives Euler’s critical load.',
        'It scales with the weaker bending stiffness divided by length squared.',
        'For the pinned case, multiply that ratio by the square of pi.',
        'You can check its dimensions. Bending stiffness is force times length squared.',
      ],
    },
    {
      title:'Spend the same area twice?',
      description:'Solid rectangles share an area of 400 mm². Raising the section depth makes the width smaller. The lower of the two principal bending stiffnesses reaches its greatest value when they are equal.',
      shots:[detail(0,'fixedArea',rail),machine(4,square)],
      lines:[
        say('Keep the same 400 mm² of solid area.', 'Keep the same four hundred square millimeters of solid area.'),
        'Add depth and the width has to shrink.',
        'Follow the lower of the two stiffnesses as the proportions change.',
        say('They meet at a square, 20 mm on each side.', 'They meet at a square, twenty millimeters on each side.'),
        say('The two-pin threshold is now 6.58 kN.', 'The two pin threshold is now six point five eight kilonewtons.'),
      ],
    },
    {
      title:'Take away the top guide',
      description:'For the next comparison, replace the two pins with a fixed base and a free tip. The effective length of the same physical mast will double.',
      shots:[diagram(0,square,1,1,'Original restraint    /    both ends pinned'),detail(1,'mirrorMode',square)],
      lines:[
        'Keep the square and change the end restraints.',
        'Clamp the base and leave the top free to move sideways.',
        'For this ideal cantilever the effective length doubles.',
        'What fraction of the original critical load remains?',
      ],decision:ask('calculate','With a fixed base and a free tip, will the square mast still have an ideal threshold above 3 kN?',square,'diagram'),
    },
    {
      title:'What the bow can tell you',
      description:'The effective length is now four meters. The theoretical threshold falls to a quarter, below the three-kilonewton demand. The idealized mode cannot predict real deflection or certify a mast.',
      shots:[detail(0,'quarterLoad',mast),machine(2,mast,1,1),detail(3,'arbitraryScale',mast),diagram(4,mast,.4,.55)],
      lines:[
        'Doubling effective length puts a factor of four in the denominator.',
        say('That brings the threshold down to about 1.64 kN.', 'That brings the threshold down to about one point six four kilonewtons.'),
        'The original load exceeds that value.',
        'The drawn bow tells you the shape of the mode. Its size is arbitrary.',
        'A real check needs the initial crookedness, load alignment and actual restraints.',
      ],
    },
  ],
}
export default episode
