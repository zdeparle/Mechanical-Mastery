import { pulseCuts } from '../art/forces-transfer'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const triangle={profile:1,duration:.4,mass:12,speed:2}
const steady={...triangle,profile:0}
const halfSine={...triangle,profile:2}
const early={...triangle,profile:3}
const stretched={...triangle,duration:.6}
const episode:Episode={
  illustrations:pulseCuts,
  id:'03-04',title:'What can a force average hide?',poster:[0,.62],
  checks:[
    {set:steady,expect:{peak:60,mean:60,impulse:-24,stroke:.4}},
    {set:triangle,t:.5,expect:{force:-120,impulse:-12,velocity:1,x:1/3}},
    {set:triangle,expect:{peak:120,mean:60,impulse:-24,stroke:.4}},
    {set:halfSine,expect:{peak:30*Math.PI,mean:60,impulse:-24,stroke:.4}},
    {set:early,t:.5,expect:{velocity:.5,impulse:-18}},
    {set:early,expect:{peak:120,mean:60,stroke:4/15}},
    {set:stretched,expect:{peak:80,mean:40,stroke:.6}},
  ],
  scenes:[
    {
      title:'The report gives one number',
      description:'The simulated brake report for a 0.40 s stop lists a mean braking magnitude of 60 N. The instrument has an equivalent sled force limit of 100 N at every instant.',
      shots:[machine(0,steady),diagram(3,steady,1,1)],
      lines:[
        'The simulated sled comes to rest in four tenths of a second.',
        say('Average braking force, 60 N.', 'Average braking force, sixty newtons.'),
        say('For this instrument, the sled force must stay below 100 N.', 'For this instrument, the sled force must stay below a hundred newtons.'),
        'Would you accept that stop from the average alone?',
      ],decision:ask('predict','Could a 60 N mean hide a peak above 100 N? Sketch a possible force history.',steady,'diagram'),
    },
    {
      title:'The momentum to remove',
      description:'A 12 kg cart moving right at 2 m/s has momentum of +24 kg·m/s. Its momentum after the stop is zero. The signed impulse is −24 N·s.',
      shots:[machine(0,triangle,0,.35),detail(3,'momentum',steady)],
      lines:[
        'Start with the same incoming motion for every run.',
        say('The 12 kg sled travels right at 2 m/s.', 'The twelve kilogram sled travels right at two meters per second.'),
        'Multiply mass by velocity to get momentum.',
        'A stop without rebound takes that momentum down to zero.',
        say('That takes an impulse of −24 N·s.', 'That takes an impulse of negative twenty four newton seconds.'),
        'Impulse is the signed area under the force history.',
      ],
    },
    {
      title:'Equal area in less space',
      description:'The rectangular force history has magnitude 60 N. A symmetric triangular pulse lasts just as long. Both must enclose the same signed area below zero.',
      shots:[trace(0,0,steady,true,[0]),diagram(3,steady,1,1)],
      lines:[
        'Spread that impulse evenly across four tenths of a second.',
        say('A rectangle 60 N deep does the job.', 'A rectangle sixty newtons deep does the job.'),
        'Now imagine ramping the force up from zero and back down.',
        'We have the same duration and need the same area.',
        'How tall must the triangle be?',
      ],decision:ask('calculate','Find the peak for a triangular stop of the same 0.40 s duration. Will the sled force stay below 100 N?',steady,'diagram'),
    },
    {
      title:'The force at the peak',
      description:'With the same base and area a triangle needs twice the height. The brake force on the sled reaches −120 N halfway through the stop. Its mean magnitude is still 60 N.',
      shots:[detail(0,'peak',triangle),machine(2,triangle,.5,.5),pair(3,'peak','Flat force',steady,'Triangle',triangle,'diagram')],
      lines:[
        'At the original height, the triangle would have only half the area.',
        'Double the height to make up the difference.',
        say('The force reaches 120 N halfway through the stop.', 'The force reaches a hundred and twenty newtons halfway through the stop.'),
        'The average is exactly the one in our report. The peak breaks the limit.',
      ],
    },
    {
      title:'Two ways to lower the peak',
      description:'A longer triangular stop would consume 0.60 m. At the original duration the peak would exceed the limit. A different pulse shape could spread the impulse more evenly.',
      shots:[machine(0,stretched),trace(2,0,triangle,true,[0]),diagram(4,triangle,1,1)],
      lines:[
        'Stretch the triangle to six tenths of a second and the peak falls.',
        say('That uses 0.60 m of track. We only have 0.45 m.', 'That uses zero point six meters of track. We only have zero point four five meters.'),
        'Return to the original duration and consider a change of shape.',
        'We need more area than a triangle can give at the allowed height.',
        'Can you meet both limits while starting and ending at zero force?',
      ],decision:ask('design','Choose a pulse that fits 0.45 m of track, stays under 100 N and starts and ends at zero force.',triangle,'diagram'),
    },
    {
      title:'What the graph can settle',
      description:'Over half a sine wave the peak is π/2 times the mean, about 94.25 N here. This pulse stops the sled in 0.40 m. A ramp with its peak at the start uses only 0.267 m, but begins at 120 N. It fails both the peak and initial-force conditions.',
      shots:[detail(0,'sine',halfSine),machine(2,halfSine),pair(3,'stroke','Centered peak',triangle,'Early peak',early),trace(5,1,early,true)],
      lines:[
        'For a half sine, multiply the mean by half of pi to find the peak.',
        say('That gives just over 94 N.', 'That gives just over ninety four newtons.'),
        'The stop takes forty centimeters. Both limits hold.',
        'Move a triangular peak to the very beginning and the distance shrinks.',
        'Early braking saves track. Starting at peak force breaks the zero-force rule.',
        'A flexible mount could amplify the shock.',
        'I’d measure acceleration at the instrument before relying on this result.',
        'Remember the area argument. Any stop here needs the same momentum change.',
        'To predict a collision with another moving body, include its momentum too.',
      ],
    },
  ],
}
export default episode
