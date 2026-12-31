import { ask, detail, diagram, pair, say, type Episode } from '../storyboard'

import { cutBeforeWheel, leftOfWheel, moveCarriage, freeRail, momentBalance, slopeUnits, jumpAtLoad, contactPatch } from '../art/cutFace'

const before={load:100,cut:.49,position:.5}
const after={...before,cut:.51}
const under={...before,cut:.5}
const right={...before,cut:.75}
const shifted={...before,position:.85,cut:.8}
const peak={...shifted,cut:.85}
const episode:Episode={
  id:'06-01',title:'A cut through the track',poster:[0,.46],
  illustrations:{cutBeforeWheel,leftOfWheel,moveCarriage,freeRail,momentBalance,slopeUnits,jumpAtLoad,contactPatch},
  checks:[
    {set:before,expect:{V:50,M:24.5,left:50,right:50}},
    {set:under,expect:{V:-50,M:25,peak:25}},
    {set:after,expect:{V:-50,M:24.5}},
    {set:right,expect:{V:-50,M:12.5}},
    {set:shifted,expect:{V:15,M:12,left:15,right:85}},
    {set:peak,expect:{V:-85,M:12.75,peak:12.75}},
  ],
  scenes:[
    {
      title:'Just before the wheel',
      description:'A 100 N carriage rests halfway along a one-meter rail. A section line advances from the left support to one centimeter before the point load.',
      shots:[detail(0,'cutBeforeWheel',before)],
      lines:[
        'Leave the carriage parked. Move the cut through the rail.',
        'We’re asking what the metal has to transmit across this line.',
        'Stop just before the wheel.',
        'Imagine taking the next step, across the point where the load acts.',
        'Which reading would you expect to jump, the shear force or the bending moment?',
      ],decision:ask('predict','When the cut crosses the point load, which of the two internal actions will jump?',before),
    },
    {
      title:'Keep the left piece',
      description:'A pin and roller each push upward with 50 N. The cut exposes the right face of the left piece. On that face positive shear points downward and positive moment acts counterclockwise.',
      shots:[detail(0,'freeRail',before)],
      lines:[
        'Treat the rail as weightless, supported by a pin and a roller.',
        say('Each carries half of the centered 100 N load.', 'Each carries half of the centered hundred newton load.'),
        'Isolate the piece to the left of the cut.',
        say('The pin pushes up with 50 N. The cut face has to push down with 50 N.', 'The pin pushes up with fifty newtons. The cut face has to push down with fifty newtons.'),
        'On this face, call downward shear positive.',
      ],
    },
    {
      title:'Turn balance into a graph',
      description:'As the cut moves right the left reaction gets a longer arm. The required counterclockwise moment rises at 50 N·m per meter, reaching 24.5 N·m at the 0.49 m cut.',
      shots:[detail(0,'momentBalance',before),detail(5,'slopeUnits',before)],
      lines:[
        'Take moments about the cut itself.',
        'The shear force at the cut has no arm about that point.',
        'The pin force turns the piece clockwise. The exposed face must oppose that turn.',
        say('At 0.49 m the moment is 50 times 0.49.', 'At zero point four nine meters the moment is fifty times zero point four nine.'),
        say('That’s 24.5 N·m, counterclockwise.', 'That’s twenty four point five newton meters, counterclockwise.'),
        'There’s a useful check on units here.',
        'The slope of moment against position has units of force.',
        'In a region with constant shear the moment graph must be a straight line.',
      ],
    },
    {
      title:'Cross the contact',
      description:'The point load enters the free body as the cut crosses the wheel. Shear drops from +50 N to −50 N. Moment remains continuous at 25 N·m. At the load the display reports the right-hand shear.',
      shots:[pair(0,'V','Cut at 0.49 m',before,'Cut at 0.51 m',after,'diagram'),detail(2,'jumpAtLoad',under)],
      lines:[
        'Cross the wheel. Its whole downward force joins the left piece.',
        say('Shear falls from positive 50 to negative 50 N.', 'Shear falls from positive fifty to negative fifty newtons.'),
        'Exactly at the wheel this display takes the value immediately to the right.',
        'The new force starts with zero lever arm about the cut.',
        say('So the moment stays continuous at 25 N·m.', 'So the moment stays continuous at twenty five newton meters.'),
        'Its slope changes sign. That’s where the peak occurs.',
      ],
    },
    {
      title:'Shift the peak',
      description:'Moving the carriage to 0.85 m changes the pin and roller reactions. The cut approaches from the left, still short of the wheel.',
      shots:[detail(0,'moveCarriage',shifted),detail(2,'leftOfWheel',shifted)],
      lines:[
        'Roll the carriage toward the right support.',
        say('The left pin now carries only 15 N.', 'The left pin now carries only fifteen newtons.'),
        say('The wheel sits at 0.85 m.', 'The wheel sits at zero point eight five meters.'),
        'Use the free body on the left to predict the new peak moment.',
      ],decision:ask('calculate','For this off-center load, what is the largest bending moment? Where is it?',shifted,'diagram'),
    },
    {
      title:'Point load or contact patch?',
      description:'The off-center section reaches 12.75 N·m just under the wheel. A single, ideal force produces a shear jump. Distributed contact pressure would spread that change over a finite distance.',
      shots:[diagram(0,peak,.8,1),pair(2,'peak','Centered',under,'Toward roller',peak),detail(3,'contactPatch',peak)],
      lines:[
        say('Multiply 15 N by 0.85 m.', 'Multiply fifteen newtons by zero point eight five meters.'),
        say('The peak is 12.75 N·m, right under the wheel.', 'The peak is twelve point seven five newton meters, right under the wheel.'),
        'The load stayed the same. Its position changed the demand on the metal.',
        'A real wheel spreads pressure over a small contact patch.',
        'How would that change the vertical step in the shear graph?',
        'A finite pressure would spread the drop across the width of the contact.',
        'Integrating that pressure over the footprint still gives the wheel load.',
      ],
    },
  ],
}
export default episode
