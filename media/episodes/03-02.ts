import { brakingCuts } from '../art/forces-contact'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const sled={mass:12,brake:36,speed:2,record:2}
const heavy={...sled,mass:24}
const sameStop={...heavy,brake:72}
const fast={...sled,speed:4}
const episode:Episode={
  illustrations:brakingCuts,
  id:'03-02',title:'When the brake lets go',poster:[0,.24],
  checks:[
    {set:sled,t:.25,expect:{speed:.5,a:-3,x:.625}},
    {set:sled,t:1/3,expect:{speed:0,a:0,x:2/3}},
    {set:sled,expect:{stop:2/3,stroke:2/3,x:2/3,a:0}},
    {set:heavy,expect:{stop:4/3,stroke:4/3,decel:1.5}},
    {set:sameStop,expect:{stop:2/3,stroke:2/3,decel:3}},
    {set:fast,expect:{stop:4/3,stroke:8/3,decel:3}},
  ],
  scenes:[
    {
      title:'At the end of the run',
      description:'A sled moving to the right meets a constant brake. It comes to rest partway along the track and stays there for the rest of the two-second recording.',
      shots:[machine(0,sled),machine(2,sled,1,1)],
      lines:[
        'Watch the space between the sled and the end of the track.',
        'The sled stops well short of the end.',
        'The next loaded sled has twice the mass.',
        'Keep the same approach speed and braking force.',
        'How much more track should we clear?',
      ],decision:ask('predict','If the loaded mass doubles, how will the stopping time and distance change at the same brake setting?',sled),
    },
    {
      title:'The force points backward',
      description:'The level track supports the sled’s weight. The 36 N brake acts left on the 12 kg loaded sled. Other horizontal forces are neglected. Positive velocity points right.',
      shots:[diagram(0,sled,0,.27),machine(3,sled,.05,.25)],
      lines:[
        'Take the original loaded sled as one body. Count rightward as positive.',
        'The track supports its weight. Neglect rolling resistance.',
        say('The brake supplies the only horizontal force, 36 N to the left.', 'The brake supplies the only horizontal force, thirty six newtons to the left.'),
        say('Divide by 12 kg to find the acceleration.', 'Divide by twelve kilograms to find the acceleration.'),
        say('It’s −3 m/s² while the brake is on.', 'It’s negative three meters per second squared while the brake is on.'),
      ],
    },
    {
      title:'A finite line on a velocity graph',
      description:'The velocity ramp falls from 2 m/s to zero in two thirds of a second. The controller removes the force at rest, so the velocity trace then runs along the time axis.',
      shots:[trace(0,0,sled),detail(2,'lift',sled),diagram(4,sled,.38,1)],
      lines:[
        say('We started at 2 m/s.', 'We started at two meters per second.'),
        'Divide that speed by the rate we’re losing it.',
        'The slope takes us to zero in two thirds of a second.',
        'At that instant the brake releases.',
        'Extend the diagonal past zero and you’ve invented a force that drives us backward.',
        say('At 0.50 s, we’ve only covered 0.625 m and still have speed left.', 'At half a second, we’ve only covered zero point six two five meters and still have speed left.'),
        'End the recording here and you’d miss the last part of the stop.',
      ],
    },
    {
      title:'Track under the triangle',
      description:'The area under the velocity graph is a triangle with height 2 m/s and base 2/3 s. It represents 2/3 m of travel. The horizontal part at zero velocity adds no distance.',
      shots:[detail(0,'triangle',sled),trace(3,1,sled),machine(4,sled,1,1)],
      lines:[
        'Measure the area under the sloping part.',
        'Half the starting speed times the stopping time gives the distance.',
        'Here the sled travels two thirds of a meter.',
        'That long tail at zero speed adds nothing.',
        'Now double the mass. How does the velocity triangle change?',
      ],decision:ask('calculate','Use 24 kg and keep the brake at 36 N. Calculate the new slope, time and distance to rest.',sled),
    },
    {
      title:'Same height, twice the base',
      description:'The heavier sled slows at 1.5 m/s². Starting at 2 m/s, it takes 4/3 s to reach rest and travels 4/3 m. Doubling the brake force restores the original motion.',
      shots:[diagram(0,heavy,0,.61),trace(2,0,heavy,true),pair(3,'stroke','Original',sled,'Twice the mass',heavy),sweep(4,'brake','stroke',36,72,heavy)],
      lines:[
        'At twice the mass, the same force gives half the deceleration.',
        'The triangle has the same height and twice the base.',
        'The stopping time doubles. So does the area.',
        'We need a meter and a third of clear track in this model.',
        'Doubling the brake force would restore the original acceleration.',
        'What happens to a small instrument bolted to that sled?',
        say('An instrument of mass 2 kg needs 6 N leftward.', 'An instrument of mass two kilograms needs six newtons leftward.'),
        'The mount has to transmit that force for as long as the brake acts.',
      ],
    },
    {
      title:'A different way to double the time',
      description:'At the original mass and brake setting, increasing the starting speed to 4 m/s doubles both height and base. The stopping distance rises to 8/3 m.',
      shots:[pair(0,'stop','Heavier load',heavy,'Faster approach',fast),detail(2,'doubled',fast),machine(4,fast)],
      lines:[
        'Put the original sled back. This time double its speed.',
        'It takes just as long to stop as the heavy sled did.',
        'But now both the base and the height have doubled from our first run.',
        'That takes four times the original distance.',
        'A stopwatch alone would miss the difference.',
      ],
    },
  ],
}
export default episode
