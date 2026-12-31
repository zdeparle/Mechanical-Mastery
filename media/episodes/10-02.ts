import { hoseCuts } from '../art/film-fluid'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const hoses={boreA:8,boreB:16,share:50,flow:12}
const matched={...hoses,share:20}
const same={...hoses,boreA:16}
const reversed={...hoses,share:80}
const closed={...hoses,share:0}
const episode:Episode={
  illustrations:hoseCuts,
  id:'10-02',title:'Two hoses and two buckets',poster:[0,.55],
  checks:[
    {set:hoses,expect:{mass:.2,A:6,B:6,a:1.989436789,b:.4973591972}},
    {set:matched,expect:{A:2.4,B:9.6,a:.7957747155,b:.7957747155}},
    {set:same,expect:{a:.4973591972,b:.4973591972}},
    {set:reversed,expect:{a:3.183098862,b:.1989436789}},
    {set:closed,expect:{a:0,b:.9947183943,A:0,B:12}},
  ],
  scenes:[
    {
      title:'Two buckets fill together',
      description:'Two flow controllers divide the incoming water equally. Hose A has an 8 mm bore. Hose B has a 16 mm bore. Each would fill an identical bucket in the same time.',
      shots:[machine(0,hoses,1,1),detail(1,'buckets',hoses)],
      lines:[
        'Two hoses fill equal buckets in exactly the same time.',
        'One hose has twice the inside diameter of the other.',
        'The valves hold each flow steady.',
        'Imagine collecting one second’s flow inside a length of each hose.',
        'Which hose would need the longer length to hold it?',
      ],decision:ask('predict','Compare the mean water velocities when the same volume passes through each hose every second.',hoses),
    },
    {
      title:'Balance the junction',
      description:'The supply delivers 12 L/min of water at 1,000 kg/m³. This is 0.20 kg/s. With no leakage or accumulation, the mass leaving the junction matches the mass entering.',
      shots:[detail(0,'junction',hoses),machine(3,hoses,1,1)],
      lines:[
        'Start with conservation of mass at the junction.',
        'Water stays at the same density. Nothing collects in the fitting.',
        'The volume rates leaving through the two hoses must add up to the supply rate.',
        say('We supply 12 liters per minute, or 0.20 kilograms of water per second.', 'We supply twelve liters per minute, or zero point two kilograms of water per second.'),
        'Half goes down each hose because our controllers enforce that split.',
      ],
    },
    {
      title:'One second of flow',
      description:'Each hose carries 6 L/min, or 0.0001 m³/s. The circular bore area is π times diameter squared divided by four. The larger hose has four times the area.',
      shots:[diagram(0,hoses,1,1),detail(3,'area',hoses),machine(6,hoses,1,1)],
      lines:[
        'Imagine the volume passing a section in one second.',
        'Spread it across the bore as a short cylinder.',
        'Divide volume by area. The resulting length tells you how far the mean flow travels.',
        'Double the diameter and that circular area grows by a factor of four.',
        'The same volume now occupies a quarter of the length.',
        say('Use 8 mm for the small bore and 16 mm for the large one.', 'Use eight millimeters for the small bore and sixteen millimeters for the large one.'),
        'A dye speck might run faster at the center or slower near a wall.',
        'Our calculation averages across the entire circular opening.',
      ],
    },
    {
      title:'Redistribute the flow',
      description:'Dividing each flow by the bore area gives about 1.99 m/s in A and 0.497 m/s in B. The ratio of mean speeds is four to one.',
      shots:[diagram(0,hoses,1,1),trace(2,0,hoses),machine(4,hoses,1,1)],
      lines:[
        say('Water in the small hose moves at nearly 2 m/s on average.', 'Water in the small hose moves at nearly two meters per second on average.'),
        'In the larger hose it moves at about half a meter per second.',
        'We can change the split without changing the total.',
        'To make the speeds match, send four times as much water through the larger area.',
        'What share should go to the smaller hose?',
      ],decision:ask('calculate','Keep 12 L/min total. Find the percentage to send through A so that both mean velocities match.',hoses),
    },
    {
      title:'Set the two controllers',
      description:'Of five equal parts, A receives one and B receives four. At a 20% share to A, flows are 2.4 and 9.6 L/min. The two mean velocities are about 0.796 m/s.',
      shots:[detail(0,'fifths',matched),diagram(2,matched,1,1),trace(3,0,matched)],
      lines:[
        'Divide the supply into five equal parts.',
        'Send one part to the smaller bore and four to the larger one.',
        say('Set the share to A at 20%.', 'Set the share to A at twenty percent.'),
        'The speed curves meet there.',
        'The mean velocities agree even though the buckets would now fill at different rates.',
      ],
    },
    {
      title:'Take away the controllers',
      description:'Sending all the flow to B is consistent with conservation, as is sending 80% to A. In an uncontrolled system the pressure loss of each branch and the boundary pressures determine the actual split.',
      shots:[machine(0,closed),pair(2,'A','All to B',closed,'Mostly A',reversed,'diagram')],
      lines:[
        'Close the small branch. The large one takes everything.',
        'Send most of the supply through the small branch instead.',
        'Both choices satisfy the junction balance.',
        'Remove the flow controllers and we have no way to select one from continuity alone.',
        'What pressure information would let us predict the split?',
        'We’d need the end pressures and a loss relation for each branch.',
      ],
    },
  ],
}
export default episode
