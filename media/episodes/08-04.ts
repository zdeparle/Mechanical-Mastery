import { repeatedCuts } from '../art/film-transmission'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const tight={torque:20,scatter:0,fraction:.2,minimum:1,maximum:11}
const spread={...tight,scatter:20}
const candidate={...spread,torque:22}
const higher={...spread,torque:28}
const loose={...spread,torque:14}
const episode:Episode={
  illustrations:repeatedCuts,
  id:'08-04',title:'A joint at the two ends of the wrench range',poster:[0,.6],
  checks:[
    {set:tight,expect:{clamp:1.2,amplitude:1000/58,mean:11200/58,index:12/29}},
    {set:spread,expect:{clamp:0,critical:12.5,peak:14700/58,index:.467672414}},
    {set:candidate,expect:{clamp:11/30,peak:275,index:.494612069,critical:13.75}},
    {set:higher,expect:{clamp:86/30,amplitude:1000/58,mean:18700/58,index:.575431034}},
    {set:loose,expect:{clamp:0,critical:35/6,amplitude:42.816092,index:.61170977}},
  ],
  scenes:[
    {
      title:'One cover, many cycles',
      description:'A simulated gearbox mount experiences a repeating separating force between 1 and 11 kN. The bolt takes 20% of each change while the joint remains closed.',
      shots:[machine(0,tight),diagram(2,tight,0,.5)],
      lines:[
        'Every turn of the drive pulls on the cover and lets it relax again.',
        'We can tighten the bolt harder to keep the faces together.',
        'Would that also make the bolt less vulnerable to repeated loading?',
        'Follow both the top and bottom of each stress cycle.',
      ],decision:ask('predict','While contact holds, how will extra preload change the mean bolt stress and its alternating component?',tight,'diagram'),
    },
    {
      title:'How much of the pull reaches the bolt?',
      description:'With a fixed nut factor of 0.20 and torque of 20 N·m, preload is 10 kN. Contact persists. The 1 to 11 kN pull gives bolt tensions from 10.2 to 12.2 kN.',
      shots:[diagram(0,tight,0,.5),trace(2,0,tight,false,[0]),machine(4,tight,.5,1)],
      lines:[
        say('Begin with exactly 10 kN of preload.', 'Begin with exactly ten kilonewtons of preload.'),
        'The bolt picks up one fifth of the pull while the faces touch.',
        say('An external cycle from 1 to 11 kN adds 0.2 to 2.2 kN.', 'An external cycle from one to eleven kilonewtons adds zero point two to two point two kilonewtons.'),
        'Add the preload at each end.',
        'The difference between the two bolt forces is only two kilonewtons.',
      ],
    },
    {
      title:'Split the range in half',
      description:'The midpoint force is 11.2 kN. The alternating force is half the range. Both act on the same effective tensile area of 58 mm².',
      shots:[detail(0,'range',tight),diagram(2,tight,0,.5)],
      lines:[
        'The midpoint tells us the mean tension.',
        'The distance from the midpoint to either extreme gives the amplitude.',
        'Divide each by the same tensile area to get stress.',
        say('Use 58 square millimeters. What is the alternating stress?', 'Use fifty eight square millimeters. What is the alternating stress?'),
      ],decision:ask('calculate','Find the stress amplitude and mean for bolt forces of 10.2 and 12.2 kN. Use 58 mm².',tight,'diagram'),
    },
    {
      title:'Two terms in a fatigue screen',
      description:'The amplitude is 17.24 MPa and the mean is 193.10 MPa. The example uses an endurance strength of 100 MPa and an ultimate strength of 800 MPa. The modified Goodman index is 0.414.',
      shots:[diagram(0,tight),detail(1,'screen',tight),trace(5,0,tight,false,[0])],
      lines:[
        say('The amplitude is about 17 MPa. The mean is about 193.', 'The amplitude is about seventeen megapascals. The mean is about a hundred and ninety three.'),
        'In a modified Goodman check, divide amplitude by endurance strength.',
        'Divide mean stress by ultimate strength.',
        say('Our teaching values are 100 MPa for endurance and 800 MPa for ultimate.', 'Our teaching values are one hundred megapascals for endurance and eight hundred megapascals for ultimate.'),
        say('Together these fractions add up to about 0.41.', 'Together these fractions add up to about zero point four one.'),
        'Increasing preload while contact holds raises the mean and leaves the range alone.',
        'These strengths apply only to the example.',
      ],
    },
    {
      title:'A loss of contact at one extreme',
      description:'A ±20% spread in the nut factor puts the lowest preload near 8.33 kN. At the top of the cycle the members could lose 8.80 kN of clamp, so this joint opens.',
      shots:[detail(0,'unload',spread),machine(2,spread,0,.5),diagram(4,spread,.5,.5,'This exercise   /   clamp ≥ 0.30 kN   /   U < 0.50')],
      lines:[
        'Allow a twenty percent spread in the nut factor.',
        'At the lowest preload, the joint opens briefly near the top of the cycle.',
        'The bolt must then take the entire pull.',
        'At the other extreme, the larger preload raises the mean stress.',
        'Can we keep both joints closed without driving that mean too high?',
      ],decision:ask('design','Vary torque only. Retain 0.30 kN of clamp across the spread and keep the example index below 0.50.',spread,'diagram'),
    },
    {
      title:'Different bolts set the two limits',
      description:'At 22 N·m the smallest remaining clamp is 0.367 kN and the largest index is 0.495. At 28 N·m the index rises to 0.575. Reducing torque to 14 N·m permits separation and shifts the largest index to the low-preload end.',
      shots:[diagram(0,candidate,0,.5),sweep(2,'torque','index',22,28,candidate),pair(3,'amplitude','Low torque',loose,'High torque',higher),trace(5,0,loose)],
      lines:[
        say('At 22 N·m, our weakest joint keeps a little clamping force.', 'At twenty two newton meters, our weakest joint keeps a little clamping force.'),
        'The strongest tightening gives the largest index, just under our limit.',
        'More torque pushes the mean too high for this exercise.',
        'At low torque the faces separate and the stress swing grows as preload falls.',
        'Now the weakest tightening governs both checks.',
        'This screen cannot tell us how many cycles a threaded bolt will survive.',
        'A real assessment also needs thread geometry and the loading history.',
      ],
    },
  ],
}
export default episode
