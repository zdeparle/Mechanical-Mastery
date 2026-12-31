import { ask, detail, machine, pair, say, sweep, type Episode } from '../storyboard'

import { twoForce, topPin, correspondingTriangles, rollerPin, flatLimit, bowedBar } from '../art/roofJoints'

const roof={span:4,height:1,load:600}
const low={...roof,height:.5}
const high={...roof,height:2}
const episode:Episode={
  id:'04-03',title:'A shallow roof under load',poster:[0,.53],
  illustrations:{twoForce,topPin,correspondingTriangles,rollerPin,flatLimit,bowedBar},
  checks:[
    {set:roof,expect:{support:300,rafter:-670.820393,chord:600,angle:26.565051}},
    {set:low,expect:{support:300,rafter:-1236.931688,chord:1200}},
    {set:high,expect:{support:300,rafter:-424.264069,chord:300}},
    {set:{load:300},expect:{support:150,rafter:-335.410197,chord:300}},
  ],
  scenes:[
    {
      title:'Lower the top joint',
      description:'A lamp hangs from the top joint of a triangular truss. With the feet four meters apart, a two-meter rise puts the sloping bars at 45°. Each foot carries half the vertical load.',
      shots:[machine(0,high),machine(2,high,1,1)],
      lines:[
        'This triangular frame has two sloping bars and a tie across the bottom.',
        say('Hang 600 N from the joint at the top.', 'Hang six hundred newtons from the joint at the top.'),
        say('Each foot carries 300 N.', 'Each foot carries three hundred newtons.'),
        'The frame needs to fit under a lower ceiling.',
        'If we lower the top joint, will either sloping bar feel more force?',
      ],decision:ask('predict','Keep the feet fixed and halve the rise. How will compression in each rafter change?',high),
    },
    {
      title:'Follow a single bar',
      description:'Each ideal bar has a force at each pin and no other load. Without an applied couple, the two forces must share one line through the pins. Each bar either pulls its pins together or pushes them apart.',
      shots:[detail(0,'twoForce',roof)],
      lines:[
        'Look at one sloping bar, the rafter.',
        'Ignore its weight and let each end turn freely on a pin.',
        'Those two pin forces have to be equal and opposite.',
        'If they acted along different lines, the bar would have a turning moment.',
        'So both forces act along the bar. We call it a two-force member.',
      ],
    },
    {
      title:'Balance the top pin',
      description:'The rise is now one meter. The left and right rafters push upward and inward on the top pin. Their horizontal components cancel. The two upward components together carry the lamp.',
      shots:[machine(0,roof,1,1),detail(1,'topPin',roof)],
      lines:[
        say('Try a 1 m rise over the same 4 m span.', 'Try a one meter rise over the same four meter span.'),
        'Isolate the pin at the top.',
        'The weight pulls it down. Each rafter has to push up on it.',
        'That makes both rafters compression members.',
        say('By symmetry each needs a vertical component of 300 N.', 'By symmetry each needs a vertical component of three hundred newtons.'),
        'Their sideways pushes cancel.',
      ],
    },
    {
      title:'The force triangle',
      description:'Each rafter runs two meters horizontally for one meter vertically. A vertical force component of 300 N therefore goes with a horizontal component of 600 N. The resultant magnitude is about 671 N.',
      shots:[detail(0,'correspondingTriangles',roof),pair(6,'rafter','Rise 2 m',high,'Rise 1 m',roof,'diagram')],
      lines:[
        'Trace one rafter from a foot to the top.',
        'For every meter up, it runs two meters across.',
        'The force triangle has the same proportions.',
        say('That gives 600 N horizontally and 300 N vertically.', 'That gives six hundred newtons horizontally and three hundred newtons vertically.'),
        say('Combine those perpendicular components to get about 671 N.', 'Combine those perpendicular components to get about six hundred seventy one newtons.'),
        'One bar carries more force than the entire lamp weighs.',
        say('Compare the original 2 m rise. There the rafter was at 45°.', 'Compare the original two meter rise. There the rafter was at forty five degrees.'),
        say('It needed only 424 N of compression to deliver the same upward push.', 'It needed only four hundred twenty four newtons of compression to deliver the same upward push.'),
      ],
    },
    {
      title:'What keeps the feet together?',
      description:'At the roller joint the rafter pushes outward. The roller supplies no horizontal reaction. The horizontal tie must balance that outward push in tension.',
      shots:[detail(0,'rollerPin',roof),machine(2,roof,1,1)],
      lines:[
        'Move to the bottom joint on the roller.',
        'The rafter pushes that joint outward. The tie pulls it back in.',
        say('That’s 600 N of tension with a 1 m rise.', 'That’s six hundred newtons of tension with a one meter rise.'),
        'Halve the rise again. How much tension would you expect?',
      ],decision:ask('calculate','With the top joint only 0.50 m high, what force is in the tie? Use tension as positive.',roof),
    },
    {
      title:'The flat limit',
      description:'At 0.50 m rise, each rafter runs four times farther horizontally than vertically. Tie tension is 1,200 N and each rafter carries about 1,237 N of compression. A flat triangle would be unstable.',
      shots:[sweep(0,'height','chord',1,.5,roof),detail(2,'flatLimit',low),detail(4,'bowedBar',low)],
      lines:[
        'Now the horizontal run is four times the rise.',
        say('The tie carries 1,200 N. Each foot still carries 300 N.', 'The tie carries twelve hundred newtons. Each foot still carries three hundred newtons.'),
        'As the roof flattens, it takes more compression to get the same upward component.',
        'A perfectly flat pair of axial bars can’t supply it at all.',
        'Before using the shallow design, check whether the compressed bars can buckle.',
      ],
    },
  ],
}
export default episode
