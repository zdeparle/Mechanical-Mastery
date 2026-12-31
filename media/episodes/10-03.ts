import { pipeCuts } from '../art/film-fluid'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const pipe={flow:12,bore:12,length:6,lift:2,roughness:15,fittings:3}
const stopped={...pipe,flow:0}
const broad={...pipe,bore:16}
const fast={...pipe,flow:18}
const longer={...pipe,length:12}
const episode:Episode={
  illustrations:pipeCuts,
  id:'10-03',title:'Can the pump reach the upper tank?',poster:[0,.52],
  checks:[
    {set:stopped,expect:{head:2,major:0,minor:0,power:0}},
    {set:pipe,expect:{Re:21220.65908,f:.02812091424,major:2.24107134,minor:.478164683,head:4.719236023,power:9.259141077}},
    {set:broad,expect:{head:2.70235208,speed:.9947183943,power:5.302014781}},
    {set:fast,expect:{head:7.789221384,minor:1.075870536}},
    {set:longer,expect:{major:4.48214268,minor:.478164683,head:6.960307363}},
    {set:{...pipe,flow:1},expect:{Re:1768.388257,f:.03619114737}},
  ],
  scenes:[
    {
      title:'Two meters of lift',
      description:'A pump connects two large vented tanks through a six-meter pipe. The upper water surface is two meters higher than the lower one. The pipe is already full of water.',
      shots:[machine(0,stopped),diagram(3,stopped,1,1)],
      lines:[
        'The upper tank sits two meters above the lower one.',
        'A pump can just support a column of water two meters high.',
        'Connect the tanks through a long narrow pipe.',
        'How much water can we deliver uphill with those two meters of head?',
      ],decision:ask('predict','Would two meters of pump head sustain any positive flow against two meters of lift in this pipe?',stopped,'diagram'),
    },
    {
      title:'Choose the two surfaces',
      description:'Both free surfaces see the same room pressure. Speeds at the surfaces are negligible. Mechanical energy per unit weight changes by the elevation rise plus losses in the connecting pipe.',
      shots:[detail(0,'surfaces',stopped),machine(3,pipe,0,1)],
      lines:[
        'Choose the two free surfaces as the ends of our energy balance.',
        'The pressure terms cancel. Both tanks vent to the same room.',
        'Each surface moves so slowly we can neglect its speed.',
        'The pump has to supply the height gain and replace energy lost along the route.',
        'At two meters of head, the height gain uses it all.',
      ],
    },
    {
      title:'The cost of moving water',
      description:'At 12 L/min in a 12 mm bore, mean water velocity is 1.768 m/s. With kinematic viscosity 10⁻⁶ m²/s the Reynolds number is about 21,221. A roughness of 15 µm gives a Darcy factor near 0.0281.',
      shots:[machine(0,pipe),detail(2,'wall',pipe)],
      lines:[
        say('Ask for 12 liters per minute through a 12 mm bore.', 'Ask for twelve liters per minute through a twelve millimeter bore.'),
        say('Flow divided by area gives a speed near 1.77 m/s.', 'Flow divided by area gives a speed near one point seven seven meters per second.'),
        'Multiply speed by diameter and divide by kinematic viscosity.',
        'The Reynolds number exceeds twenty thousand. This flow is turbulent.',
        'Use that number and relative wall roughness to find the Darcy friction factor.',
        say('Our 6 m pipe has a roughness of 15 micrometers.', 'Our six meter pipe has a roughness of fifteen micrometers.'),
        say('The Colebrook relation gives a Darcy factor close to 0.028.', 'The Colebrook relation gives a Darcy factor close to zero point zero two eight.'),
        say('Fittings have a combined loss coefficient of 3.', 'Fittings have a combined loss coefficient of three.'),
      ],
    },
    {
      title:'Build up the required head',
      description:'Velocity head is speed squared over twice gravity. Straight-pipe loss is that head times the Darcy factor times length over diameter. Fittings add three velocity heads in this example.',
      shots:[machine(0,pipe,1,1),detail(1,'losses',pipe)],
      lines:[
        'Divide speed squared by twice gravity to get velocity head.',
        'The pipe consumes that head times the friction factor times length over diameter.',
        say('Here that costs 2.24 m. Fittings add another 0.48 m.', 'Here that costs two point two four meters. Fittings add another zero point four eight meters.'),
        'Include the elevation rise.',
        'How much head does the pump need at this flow?',
      ],decision:ask('calculate','Add static lift, straight-pipe loss and fitting loss. How much pump head is required at 12 L/min?',pipe),
    },
    {
      title:'An extra four millimeters of bore',
      description:'Total head is 4.719 m. Multiplying by the weight of water delivered per second gives 9.26 W of hydraulic power. A 16 mm bore reduces head to 2.702 m at the same flow.',
      shots:[detail(0,'power',pipe),sweep(3,'bore','head',12,16,pipe),pair(4,'power','Narrow pipe',pipe,'Wider pipe',broad)],
      lines:[
        say('The pump needs about 4.72 m of head.', 'The pump needs about four point seven two meters of head.'),
        'Multiply by the weight of water delivered each second.',
        say('That gives about 9.26 watts delivered to the water.', 'That gives about nine point two six watts delivered to the water.'),
        'Widen the pipe four millimeters. The speed drops.',
        'Both losses shrink, even though we deliver the same volume each minute.',
        say('At 16 mm bore we need only 2.70 m of head.', 'At sixteen millimeters bore we need only two point seven meters of head.'),
      ],
    },
    {
      title:'Two changes with different signatures',
      description:'Doubling length doubles only the straight-pipe loss. Raising flow increases straight-pipe and fitting losses. Static lift stays fixed. The transition between laminar and turbulent flow is only illustrative.',
      shots:[pair(0,'minor','Short run',pipe,'Long run',longer),trace(2,0,fast),diagram(4,fast,1,1)],
      lines:[
        'Double the length alone. Only the straight pipe term doubles.',
        'Increase flow instead and both losses grow.',
        'The elevation term stays fixed throughout.',
        'At low flow, check the regime again.',
        'The transition to turbulence depends on disturbances that this curve leaves out.',
      ],
    },
  ],
}
export default episode
