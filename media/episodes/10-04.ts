import { loopCuts } from '../art/film-fluid'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const closed={speed:100,bypass:0,lossA:.12,lossB:.27}
const open={...closed,bypass:100}
const mid={...closed,bypass:50}
const slow={...open,speed:80}
const episode:Episode={
  illustrations:loopCuts,
  id:'10-04',title:'What does the pump meter miss?',poster:[0,.63],
  checks:[
    {set:closed,t:0,expect:{flow:0,head:0,power:0}},
    {set:closed,expect:{A:6.80822527,B:4.538816847,flow:11.34704212,branch:5.56223176,common:1.931330472}},
    {set:open,expect:{A:5.293148253,B:3.528765502,bypass:4.321837451,flow:13.14375121,head:5.953463148}},
    {set:mid,expect:{A:5.982702652,B:3.988468435,branch:4.295127723}},
    {set:slow,expect:{flow:10.51500096,head:3.810216415,power:10.0777449}},
  ],
  scenes:[
    {
      title:'The meter at the wrong place',
      description:'A pump circulates coolant through two parallel coolers. A third path can return water around both coolers. A single meter upstream of the split reads total pump flow.',
      shots:[machine(0,closed,1,1),detail(1,'opening',closed),detail(2,'meter',closed)],
      lines:[
        'A pump supplies two coolers. The meter sits beside the pump.',
        'Open a bypass that sends some water straight back to the return.',
        'The meter reading climbs.',
        'What do you think happens at the coolers?',
      ],decision:ask('predict','Keep pump speed fixed. Can both coolers lose flow while the pump delivers more?',closed),
    },
    {
      title:'Where the two curves meet',
      description:'At fixed speed the pump’s available head falls as total flow rises. Pipe losses increase with flow. With the bypass closed, the curves cross near 11.35 L/min and 7.49 m.',
      shots:[trace(0,0,closed),diagram(3,closed,1,1)],
      lines:[
        'The pump supplies less head as flow increases along this curve.',
        'The piping needs more head as flow rises.',
        'The two curves meet where the available head exactly covers the losses.',
        say('With the bypass shut, we get about 11.35 liters per minute.', 'With the bypass shut, we get about eleven point three five liters per minute.'),
        'In this closed loop, every meter climbed on the way out comes back on the return.',
        say('The pump supplies 7.49 m of head at this crossing.', 'The pump supplies seven point four nine meters of head at this crossing.'),
        say('Subtract 1.93 m in the common pipe and 5.56 m remain.', 'Subtract one point nine three meters in the common pipe and five point five six meters remain.'),
      ],
    },
    {
      title:'The pressure drop the coolers share',
      description:'Common piping takes 1.93 m of head. The parallel cooler paths share the remaining 5.56 m. For each branch, head in meters equals resistance times its flow in L/min squared.',
      shots:[diagram(0,closed,1,1),detail(1,'drops',closed)],
      lines:[
        'Subtract the loss in the common pipe.',
        'Both coolers connect to the same pair of junctions, so their head drops match.',
        'Each branch loses head in proportion to its own flow squared.',
        say('Cooler B has 2.25 times the resistance of A.', 'Cooler B has two point two five times the resistance of A.'),
        'How many times as much water goes through the easier path?',
      ],decision:ask('calculate','At equal head loss, find the flow ratio A to B using resistances 0.12 and 0.27 in the same units.',closed,'diagram'),
    },
    {
      title:'The square root sets the split',
      description:'The square root of 0.27/0.12 gives a ratio of 1.5. With the bypass closed the two rates sum to 11.35 L/min, giving about 6.81 L/min in A and 4.54 L/min in B.',
      shots:[diagram(0,closed,1,1),machine(3,closed,1,1),trace(4,1,closed)],
      lines:[
        'Take the square root of the resistance ratio.',
        'The easier path carries one and a half times the flow of the harder path.',
        'That divides the total into three parts and two parts.',
        say('Cooler A gets about 6.81 liters per minute.', 'Cooler A gets about six point eight one liters per minute.'),
        say('Cooler B gets 4.54.', 'Cooler B gets four point five four.'),
      ],
    },
    {
      title:'A new crossing',
      description:'The open bypass lowers the system curve. The operating point moves to 13.14 L/min at 5.95 m of pump head. The common line loss rises to 2.59 m, leaving 3.36 m for the parallel paths.',
      shots:[detail(0,'crossing',open),pair(3,'branch','Bypass shut',closed,'Bypass open',open,'diagram')],
      lines:[
        'Open the third path. The flow now has a way around the coolers.',
        'The system curve falls. Its crossing moves to higher flow and lower pump head.',
        'The common pipe carries more water, so it takes a larger share of that head.',
        'This leaves even less for the parallel branches.',
        'Both coolers lose flow.',
      ],
    },
    {
      title:'Check the missing water',
      description:'A receives 5.29 L/min and B receives 3.53 L/min. The bypass carries about 4.32 L/min. These sum to the observed total. Branch temperatures require a separate thermal model.',
      shots:[detail(0,'account',open),diagram(3,open,1,1),pair(4,'A','Bypass shut',closed,'Bypass open',open)],
      lines:[
        say('A now gets 5.29 liters per minute. B gets 3.53.', 'A now gets five point two nine liters per minute. B gets three point five three.'),
        say('The remaining 4.32 liters per minute bypass both coolers.', 'The remaining four point three two liters per minute bypass both coolers.'),
        'Add all three and we recover the reading at the pump.',
        'Where would you place a second meter to test this diagnosis?',
        'Place it on the bypass. Subtract that reading from total flow.',
        'The difference tells us how much water actually reaches the pair of coolers.',
        'We still need a heat transfer model to predict temperatures.',
      ],
    },
  ],
}
export default episode
