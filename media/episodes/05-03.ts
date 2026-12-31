import { linkCuts } from '../art/materials-drive'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const pairOfTies={slack:.05,load:6,areaA:80,areaB:160,length:500}
const before={...pairOfTies,load:1}
const touch={...pairOfTies,load:1.6}
const tight={...pairOfTies,slack:0}
const late={...pairOfTies,slack:.2}
const episode:Episode={
  illustrations:linkCuts,
  id:'05-03',title:'The tie that joins late',poster:[0,.5],
  checks:[
    {set:before,expect:{A:1,B:0,extension:.03125,threshold:1.6}},
    {set:touch,expect:{A:1.6,B:0,extension:.05}},
    {set:pairOfTies,expect:{kA:32,kB:22.4,A:4.188235294,B:1.811764706,extension:.130882353}},
    {set:tight,expect:{threshold:0,A:60/17,B:42/17,extension:6/54.4}},
    {set:late,expect:{A:6,B:0,extension:.1875,threshold:6.4}},
    {set:{...pairOfTies,slack:.1,load:5},expect:{A:4.258823529,B:.741176471,extension:.133088235}},
  ],
  scenes:[
    {
      title:'A pin rattles in its slot',
      description:'A guided plate is connected to two elastic ties. The pin at tie B has 0.05 mm of travel before contact. Tie A is snug. A guide prevents the plate from rotating.',
      shots:[machine(0,before),diagram(3,before,1,1)],
      lines:[
        'Pull on the end plate. One tie goes taut immediately.',
        'The pin on the wider tie can still move in its slot.',
        'A guide keeps the plate square as it slides.',
        say('Both ties are 500 mm long. A has 80 square millimeters of area.', 'Both ties are five hundred millimeters long. A has eighty square millimeters of area.'),
        say('Tie B has twice that area. Its modulus is 70 GPa against 200 for A.', 'Tie B has twice that area. Its modulus is seventy gigapascals against two hundred for A.'),
        'As we build up the load, will the wider tie ever carry half?',
      ],decision:ask('predict','Tie B has twice the area of A, a lower modulus and a loose pin. Which tie will carry more as the load grows?',before,'diagram'),
    },
    {
      title:'Turn geometry into stiffness',
      description:'Both ties are 500 mm long. Tie A has 80 mm² area and 200 GPa modulus. Tie B has 160 mm² area and 70 GPa modulus. Their axial stiffnesses are 32 and 22.4 kN/mm.',
      shots:[diagram(0,pairOfTies,0,.22),detail(3,'stiffness',pairOfTies),machine(5,pairOfTies,.22,.25)],
      lines:[
        'Force balance tells us the two tensions must add up to the applied pull.',
        'To split the load we need to know how each tie stretches.',
        'Divide extension by length to get strain. Multiply by modulus to get stress.',
        'Then multiply by area for force.',
        'Group those factors together. Modulus times area over length gives stiffness.',
        say('Tie A gives 32 kN per millimeter. B gives 22.4.', 'Tie A gives thirty two kilonewtons per millimeter. B gives twenty two point four.'),
      ],
    },
    {
      title:'Find the first contact',
      description:'Before contact the moving plate stretches A alone. A plate travel of 0.05 mm closes the slot at B. The shoulder of the slot just touches the pin at this instant.',
      shots:[machine(0,before,0,1),diagram(2,before,1,1)],
      lines:[
        'Tie A is stiffer, even though its area is smaller.',
        'It takes the whole load until the slot closes.',
        say('The pin needs 0.05 mm of travel.', 'The pin needs zero point zero five millimeters of travel.'),
        'Multiply that distance by the stiffness of the first tie.',
        'How hard are we pulling when the second tie just touches?',
      ],decision:ask('calculate','Find the total pulling force at first contact. Is B carrying any tension at that exact instant?',before,'diagram'),
    },
    {
      title:'Share the next increment',
      description:'First contact occurs at 1.6 kN, with B carrying zero. Beyond contact both ties receive the same additional extension. Their combined incremental stiffness is 54.4 kN/mm.',
      shots:[detail(0,'seated',touch),machine(2,pairOfTies,1.6/6,1),trace(4,0,pairOfTies)],
      lines:[
        say('It takes 1.6 kN to close the gap.', 'It takes one point six kilonewtons to close the gap.'),
        'At that instant, the second tie still carries zero.',
        'For every extra step of plate motion, both ties stretch by the same amount.',
        'That shared displacement is the compatibility condition.',
        say('Add their stiffnesses to get 54.4 kN per millimeter.', 'Add their stiffnesses to get fifty four point four kilonewtons per millimeter.'),
      ],
    },
    {
      title:'An extra pull after contact',
      description:'At a 6 kN pull, the excess over first contact is 4.4 kN. The extra extension is 4.4/54.4 mm. A reaches 4.188 kN and B reaches 1.812 kN. Together they balance the applied pull.',
      shots:[detail(0,'increment',pairOfTies),diagram(2,pairOfTies,1,1),machine(4,pairOfTies,1,1)],
      lines:[
        say('Pull to 6 kN. That’s 4.4 beyond contact.', 'Pull to six kilonewtons. That’s four point four beyond contact.'),
        say('Dividing by the combined stiffness gives about 0.081 mm more travel.', 'Dividing by the combined stiffness gives about zero point zero eight one millimeters more travel.'),
        'Multiply this extra travel by the stiffness of the wider tie.',
        say('It takes 1.81 kN. The other tie carries 4.19.', 'It takes one point eight one kilonewtons. The other tie carries four point one nine.'),
        'The sum checks. The wider tie still carries less.',
      ],
    },
    {
      title:'A pin that never seats',
      description:'With no gap, B carries 2.47 kN at the same pull. With a 0.20 mm slot, A alone stretches only 0.1875 mm. The pin never reaches the shoulder.',
      shots:[pair(0,'B','Snug pin',tight,'Original slot',pairOfTies),detail(2,'longSlot',pairOfTies),machine(4,late,1,1)],
      lines:[
        'Fit a snug pin and the wider tie starts helping earlier.',
        'It still gains force more slowly because its stiffness is lower.',
        'Now lengthen the slot.',
        'Eventually the pin never seats, even at the full pull.',
        'Remove the guide and a tilting plate could move one end farther than the other.',
        'Now we’d need a moment balance and a rotation to connect those motions.',
      ],
    },
  ],
}
export default episode
