import { workCuts } from '../art/forces-transfer'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const stop={stroke:.8,mass:12,speed:2}
const close={...stop,stroke:.4}
const long={...stop,stroke:1.6}
const fast={...stop,speed:4}
const episode:Episode={
  illustrations:workCuts,
  id:'03-03',title:'How fast the brake takes energy',poster:[0,.45],
  checks:[
    {set:stop,t:0,expect:{absorbed:0,kinetic:24,power:-60}},
    {set:stop,t:.5,expect:{absorbed:18,kinetic:6,power:-30}},
    {set:stop,expect:{absorbed:24,kinetic:0,peak:60,average:30,brake:30,time:.8}},
    {set:close,expect:{absorbed:24,peak:120,average:60,brake:60,time:.4}},
    {set:long,expect:{absorbed:24,peak:30,average:15,brake:15,time:1.6}},
    {set:fast,expect:{absorbed:96,peak:480,brake:120,time:.4}},
  ],
  scenes:[
    {
      title:'Room for a gentler stop',
      description:'A loaded sled enters a level braking zone. The brake setting is adjusted for each run so the sled stops at the far end. The available stroke changes while the approach speed stays fixed.',
      shots:[machine(0,stop),machine(2,long,0,.26)],
      lines:[
        'This brake has to bring a loaded sled to rest before the end of the track.',
        'We can give it twice as much room and turn the force down.',
        'The new stop will certainly feel gentler.',
        'Does that mean the brake will take in less energy?',
      ],decision:ask('predict','If the sled enters at the same speed, what happens to the energy absorbed when you double the stroke?',long),
    },
    {
      title:'What arrives at the brake',
      description:'The 12 kg sled approaches at 2 m/s. Its translational kinetic energy is half the mass times speed squared, or 24 J. This model omits wheel rotation and other losses.',
      shots:[diagram(0,stop,0,0),trace(3,0,stop)],
      lines:[
        'Begin at the entrance to the original braking zone.',
        'Kinetic energy is half the mass times the square of the speed.',
        say('For 12 kg at 2 m/s that gives 24 joules.', 'For twelve kilograms at two meters per second that gives twenty four joules.'),
        'Once the sled stops, its kinetic energy is zero.',
        'Ignore wheel rotation, rebound and other losses. The brake receives the difference.',
      ],
    },
    {
      title:'A force over a distance',
      description:'Over 0.80 m the brake exerts 30 N in the direction opposite travel. Its work on the sled is −24 J. The same transfer is +24 J into the brake.',
      shots:[detail(0,'work',stop),diagram(2,stop,.6,1),sweep(4,'stroke','brake',.8,1.6,stop)],
      lines:[
        'Track the work of the braking force on the sled.',
        'The force is constant and points against the motion, so its work is negative.',
        say('Over 0.80 m, how much force takes away 24 joules?', 'Over zero point eight meters, how much force takes away twenty four joules?'),
        say('Divide energy by stroke. We need 30 N.', 'Divide energy by stroke. We need thirty newtons.'),
        'Double the stroke and half that force does exactly the same work.',
      ],
    },
    {
      title:'Halfway through the stop',
      description:'The brake force stays at 30 N while the sled slows. Its power on the sled starts at −60 W and reaches zero. The positive absorption rate has the same magnitude.',
      shots:[detail(0,'spacing',stop),trace(2,1,stop),diagram(4,stop,.5,.5)],
      lines:[
        'Power tells us how quickly energy moves.',
        'As the sled slows, it covers less ground in each tenth of a second.',
        'Multiply force by the instantaneous speed to get the absorption rate.',
        say('It starts at 60 watts and falls to zero.', 'It starts at sixty watts and falls to zero.'),
        'Halfway through the stop by time, how much energy is still in the sled?',
      ],decision:ask('calculate','When the speed has fallen to 1 m/s, how much of the original 24 J is still in motion?',stop,'diagram'),
    },
    {
      title:'Read the remaining energy',
      description:'At 0.40 s the sled has 6 J left and the brake has absorbed 18 J. The area of the power triangle is 24 J. A constant 30 W would transfer the same total in 0.80 s.',
      shots:[detail(0,'remaining',stop),trace(2,0,stop),trace(3,1,stop,true)],
      lines:[
        'Halve the speed and its square falls to a quarter.',
        say('Just 6 joules remain. The brake already has 18.', 'Just six joules remain. The brake already has eighteen.'),
        'You can check the total a second way.',
        'Take the area between the power line and zero.',
        say('The triangle averages 30 watts of absorption over 0.80 s.', 'The triangle averages thirty watts of absorption over zero point eight seconds.'),
        say('Watts times seconds brings us back to 24 joules.', 'Watts times seconds brings us back to twenty four joules.'),
      ],
    },
    {
      title:'Two ratings for one brake',
      description:'Doubling stroke halves peak power. Doubling approach speed at fixed stroke multiplies kinetic energy by four, brake force by four and peak power by eight.',
      shots:[pair(0,'peak','Original stroke',stop,'Twice the stroke',long),sweep(2,'speed','brake',2,4,stop),pair(4,'peak','Original speed',stop,'Twice the speed',fast),detail(5,'repeat',fast),pair(7,'peak','Original speed',stop,'Twice the speed',fast)],
      lines:[
        'The longer stop buys a lower peak power requirement.',
        'Keep the original stroke and double the approach speed instead.',
        'Four times the energy calls for four times the braking force.',
        'That force acts at twice the starting speed.',
        'Peak power rises eightfold.',
        'For repeated stops, track the rate at which the brake can shed heat.',
        say('If each 96 J stop repeats every 12 s, that’s 8 W on average.', 'If each ninety six joule stop repeats every twelve seconds, that’s eight watts on average.'),
        'The brake still has to handle the brief peak on every arrival.',
      ],
    },
  ],
}
export default episode
