import { ringCuts } from '../art/vibration-response'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const release={mass:.2,stiffness:80,damping:.02,amplitude:.4,trace:0}
const heavy={...release,mass:.4}
const guessed={...release,trace:1,stiffness:60,damping:.04}
const aligned={...guessed,stiffness:80}
const fitted={...release,trace:1}
const ambiguous={...fitted,mass:.1,stiffness:40}
const episode:Episode={
  illustrations:ringCuts,
  id:'07-03',title:'Read a vibration from the printed wall',poster:[0,.38],
  checks:[
    {set:release,t:0,expect:{offset:.4,damped:100.6382905,frequency:100.6584242,period:9.93657578}},
    {set:release,t:9.93657578/120,expect:{offset:.352755683},tolerance:1e-7},
    {set:heavy,expect:{period:14.05244023,damped:71.16201767}},
    {set:guessed,expect:{period:11.48066263,fit:.1873696764}},
    {set:aligned,expect:{period:9.942545486,fit:.05905505143}},
    {set:fitted,expect:{fit:0,decay:12.64911064}},
    {set:ambiguous,expect:{fit:0,period:9.93657578}},
  ],
  scenes:[
    {
      title:'Light across the corner',
      description:'Side light catches a sequence of progressively shallower ridges after a sharp corner. Their spacing is nearly uniform. The model relates each ridge to one sideways oscillation of the toolhead.',
      shots:[detail(0,'wall',release),machine(3,release,.27,.52)],
      lines:[
        'Hold a freshly printed corner sideways to the light.',
        'Several faint ridges follow the edge. Each one is shallower than the last.',
        'Imagine the nozzle swaying sideways while it prints forward at constant speed.',
        'If we doubled the mass of the head, how would the ridge spacing change?',
      ],decision:ask('predict','With stiffness, damping ratio and print speed fixed, how would a heavier head change the spacing?',release),
    },
    {
      title:'Release without a push',
      description:'A sideways offset of 0.40 mm compresses the model spring. The 0.20 kg head starts with zero lateral speed. The spring pulls it toward center. A viscous damper opposes motion.',
      shots:[detail(0,'spring',release),machine(2,release,0,.105),trace(4,0,release)],
      lines:[
        say('Move the head 0.40 mm off center. Release it from rest.', 'Move the head zero point four millimeters off center. Release it from rest.'),
        'The spring pulls it toward the middle.',
        'At center, the spring force vanishes. The moving head carries straight through.',
        'A damper resists that motion and takes energy from each swing.',
        'On the graph, measure time from one positive peak to the next.',
      ],
    },
    {
      title:'A clock in the wall',
      description:'Successive positive peaks are 9.94 ms apart. At a hypothetical forward print speed of 100 mm/s, one oscillation would leave about 0.994 mm between ridges.',
      shots:[trace(0,0,release,false,[0]),detail(3,'crests',release),machine(5,release,.08,.25)],
      lines:[
        say('We find a period just under 10 milliseconds.', 'We find a period just under ten milliseconds.'),
        'One divided by that period in seconds gives cycles per second.',
        say('That’s about 101 hertz.', 'That’s about a hundred and one hertz.'),
        say('At 100 mm/s, each cycle would mark nearly 1 mm of wall.', 'At a hundred millimeters per second, each cycle would mark nearly one millimeter of wall.'),
        'As a check, compare several crests over a longer stretch of wall.',
        'Count the gaps. Five consecutive crests span four periods.',
      ],
    },
    {
      title:'Fit the spacing first',
      description:'A simulated reference and trial model start together. With a known 0.20 kg mass and trial stiffness of 60 kN/m, model peaks are separated by 11.48 ms. Timing error grows with each cycle.',
      shots:[trace(0,0,guessed,false,[0,1]),diagram(3,guessed,0,1)],
      lines:[
        'Compare a trial spring with the simulated reference.',
        'The trial peaks fall later each time. We need a stiffer spring.',
        'Without damping, angular frequency is the square root of stiffness over mass.',
        'For light damping, estimate it by multiplying the observed hertz by two pi.',
        'Square that rate and multiply by the known mass. What stiffness do you get?',
      ],decision:ask('calculate','Use a 9.94 ms period and 0.20 kg head. Estimate stiffness, then adjust damping to fit the peak heights.',guessed,'diagram'),
    },
    {
      title:'Use the fading peaks',
      description:'At 80 kN/m the peaks nearly align. With a damping ratio of 0.04 the model fades too quickly. A ratio of 0.02 gives a second positive peak near 0.353 mm, matching the reference.',
      shots:[trace(0,0,aligned,false,[0,1]),detail(2,'decay',fitted),machine(4,fitted,0,.17)],
      lines:[
        say('Near 80 kN/m, the timing lines up.', 'Near eighty kilonewtons per meter, the timing lines up.'),
        'Our peaks still fade too quickly.',
        'Reduce the damping ratio from four percent of critical to two percent.',
        say('The next positive peak now reaches about 0.353 mm.', 'The next positive peak now reaches about zero point three five three millimeters.'),
        'The spacing tells us about frequency. The fading tells us about energy loss.',
      ],
    },
    {
      title:'A convincing fit with the wrong mass',
      description:'Doubling just the mass multiplies the period and ridge spacing by √2. Halving both stiffness and mass preserves the ratio, so the same damping ratio gives an indistinguishable free release.',
      shots:[pair(0,'period','Original head',release,'Double mass',heavy,'diagram'),trace(2,0,ambiguous,false,[0,1]),pair(4,'period','Known mass',fitted,'Lighter model',ambiguous)],
      lines:[
        say('At fixed damping ratio and stiffness, doubling mass multiplies period by √2.', 'At fixed damping ratio and stiffness, doubling the mass multiplies the period by the square root of two.'),
        'The ridges spread out by that same factor.',
        'Now halve both the original mass and the original stiffness.',
        'The ratio stays fixed. At the same damping ratio, the entire trace matches again.',
        'Which quantity would you measure independently before ordering a new spring?',
        'An independent mass measurement would let us recover stiffness from the period.',
      ],
    },
  ],
}
export default episode
