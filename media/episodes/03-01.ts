import { bodies } from '../art/forces-contact'
import { ask, detail, diagram, machine, pair, say, type Episode } from '../storyboard'

const cart={boundary:0,pull:30,angle:30,drag:8,mass:12}
const instrument={...cart,boundary:1}
const bare={...cart,boundary:2}
const coast={...instrument,pull:0}
const episode:Episode={
  illustrations:bodies,
  id:'03-01',title:'What pulls the instrument?',poster:[0,.4],
  checks:[
    {set:cart,expect:{bodyMass:12,sumX:15*Math.sqrt(3)-8,sumY:0,normal:102.72}},
    {set:instrument,expect:{bodyMass:2,sumX:(15*Math.sqrt(3)-8)/6,acceleration:1.49839684}},
    {set:bare,expect:{bodyMass:10,sumX:14.98396843,sumY:0}},
    {set:coast,expect:{mount:-4/3,acceleration:-2/3,normal:117.72}},
    {set:{...cart,pull:8,angle:0},expect:{sumX:0,mount:0}},
    {set:{...cart,angle:60},expect:{sumX:7,mount:7/6}},
  ],
  scenes:[
    {
      title:'One cable, two bodies',
      description:'A taut cable pulls a loaded sled upward and to the right. The sled slides right on a level floor. A two-kilogram instrument sits in a rigid mount on its deck.',
      shots:[machine(0,cart,1,1)],
      lines:[
        'Follow the cable to the eye on the sled.',
        'It ends well short of the instrument on top.',
        'Pull the sled harder and the instrument speeds up with it.',
        'Imagine cutting around the instrument alone.',
        'Which contact gives it the horizontal force it needs?',
      ],decision:ask('predict','Draw the horizontal forces on the instrument alone. Where does each one enter its case?',cart),
    },
    {
      title:'An inventory across the boundary',
      description:'A free-body diagram encloses both sled and instrument. External forces come from the cable, Earth and floor. The two opposing mount forces act inside this boundary.',
      shots:[diagram(0,cart,1,1),detail(4,'contact',cart)],
      lines:[
        'First draw a larger boundary around the whole assembly.',
        'Make a free-body diagram by keeping each force that crosses the boundary.',
        'Earth pulls down. The cable pulls forward and up.',
        'The floor pushes up and resists sliding.',
        'The mount pushes on the instrument. The instrument pushes back on the sled.',
        'Both forces act inside our boundary, so they cancel in this sum.',
      ],
    },
    {
      title:'The cable’s contribution',
      description:'Right and up count as positive. At 30° above horizontal, a 30 N tension supplies about 25.98 N forward and 15 N upward. The floor supplies 102.72 N upward and 8 N backward.',
      shots:[detail(0,'components',cart),machine(3,cart,1,1)],
      lines:[
        say('The 30 N pull slopes up at 30°.', 'The thirty newton pull slopes up at thirty degrees.'),
        say('Its sine component lifts with 15 N.', 'Its sine component lifts with fifteen newtons.'),
        'That much of the weight comes off the floor.',
        say('Cosine gives nearly 26 N forward.', 'Cosine gives nearly twenty six newtons forward.'),
        say('Take away 8 N for the prescribed floor resistance.', 'Take away eight newtons for the prescribed floor resistance.'),
      ],
    },
    {
      title:'Share an acceleration',
      description:'About 18 N accelerates the combined 12 kg assembly at about 1.50 m/s². The rigid mount constrains the instrument to have the same horizontal acceleration.',
      shots:[diagram(0,cart,1,1)],
      lines:[
        'Net force equals the mass inside the boundary times its acceleration.',
        say('Divide about 18 N by the loaded mass of 12 kg.', 'Divide about eighteen newtons by the loaded mass of twelve kilograms.'),
        say('That’s about 1.5 m/s² to the right.', 'That’s about one point five meters per second squared to the right.'),
        'The mount holds both bodies together.',
        say('What forward force would give just 2 kg that acceleration?', 'What forward force would give just two kilograms that acceleration?'),
      ],decision:ask('calculate','Use the shared acceleration to find the force of the mount on the instrument. Then switch the boundary.',cart,'diagram'),
    },
    {
      title:'A force appears on the cut',
      description:'The instrument diagram includes the mount and weight. On the instrument the mount pushes about 3 N right and 19.62 N up. On the sled the contact components reverse.',
      shots:[diagram(0,instrument,1,1),diagram(3,bare,1,1),pair(4,'sumX','Instrument',instrument,'Bare sled',bare,'diagram')],
      lines:[
        say('The instrument needs about 3 N forward.', 'The instrument needs about three newtons forward.'),
        'The mount supplies all of it. It also carries the instrument’s weight.',
        'The cable never crosses this smaller boundary.',
        'Now isolate the sled. The instrument pushes back and down.',
        'These two opposite contact forces belong on different diagrams.',
        say('Add the two horizontal net forces. About 15 N plus 3 N recovers our 18 N.', 'Add the two horizontal net forces. About fifteen newtons plus three newtons recovers our eighteen newtons.'),
        'That closes the force balance across both bodies.',
      ],
    },
    {
      title:'The cable goes slack',
      description:'With zero cable tension the sled still slides to the right. The prescribed resistance slows it. The mount now exerts about 1.33 N to the left on the instrument.',
      shots:[detail(0,'ease',instrument),machine(2,coast,1,1),diagram(3,coast,1,1)],
      lines:[
        'Ease the tension away while the sled is still sliding to the right.',
        'Watch the mount force pass through zero.',
        'Drag slows the sled. The mount has to slow the instrument too.',
        'Its horizontal force now points left.',
        'Loosen the mount and the case might slip.',
        'Which step in our calculation would you lose first?',
        'We could no longer give the instrument the same acceleration as the sled.',
        'We’d need a separate account of the contact during sliding.',
      ],
    },
  ],
}
export default episode
