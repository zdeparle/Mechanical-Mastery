import { gasCuts } from '../art/film-cylinder'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const sealed={valve:0,volume:2.4,temperature:300,surroundings:100}
const regulated={...sealed,valve:1}
const held={...sealed,volume:1.2}
const outside={...sealed,surroundings:80}
const compressed={...regulated,volume:.6}
const warm={...regulated,temperature:600}
const episode:Episode={
  illustrations:gasCuts,
  id:'09-01',title:'The pressure gauge barely moves',poster:[0,.72],
  checks:[
    {set:sealed,t:0,expect:{n:.05,p:103.9307827,gauge:3.9307827,volume:1.2}},
    {set:sealed,expect:{p:51.96539136,gauge:-48.03460864,n:.05,change:0}},
    {set:{...held,surroundings:80},expect:{p:103.9307827,gauge:23.9307827}},
    {set:outside,expect:{p:51.96539136,gauge:-28.03460864}},
    {set:regulated,expect:{p:103.9307827,n:.10,change:.05}},
    {set:compressed,expect:{n:.025,change:-.025}},
    {set:warm,expect:{n:.05,change:0}},
  ],
  scenes:[
    {
      title:'Something crosses the boundary',
      description:'An actuator draws a piston outward, doubling the gas volume at constant temperature. The pressure reading stays steady. A valve connects the cylinder to a pressure regulator.',
      shots:[machine(0,regulated),machine(3,regulated,1,1)],
      lines:[
        'Watch the gauge while the piston draws back.',
        'The space inside doubles. The pressure stays steady.',
        'The temperature reading stays put too.',
        'Could the same amount of ideal gas still be inside?',
      ],decision:ask('predict','At constant temperature and pressure, what must cross the cylinder boundary when the volume doubles?',regulated),
    },
    {
      title:'Close the valve',
      description:'The sealed cylinder starts with 0.050 mol of ideal gas at 300 K and 1.20 L. Outside pressure is 100 kPa. The actuator controls the volume even when the pressures differ.',
      shots:[detail(0,'inventory',sealed),diagram(2,sealed,0,0)],
      lines:[
        'Start again with the valve shut. Count the gas trapped beneath the piston.',
        say('We have 0.050 mol at 300 kelvin in 1.20 liters.', 'We have zero point zero five moles at three hundred kelvin in one point two liters.'),
        'For an ideal gas, multiply the amount by the gas constant and absolute temperature.',
        'Divide by the volume to get absolute pressure.',
        say('That gives about 104 kPa.', 'That gives about a hundred and four kilopascals.'),
        say('The gas constant is about 8.314 J per mole per kelvin.', 'The gas constant is about eight point three one four joules per mole per kelvin.'),
        'Since a kilopascal times a liter equals a joule, we can use liters directly.',
      ],
    },
    {
      title:'Choose the pressure reference',
      description:'An absolute pressure of 103.93 kPa is just 3.93 kPa above the surroundings. Gauge pressure subtracts the local outside pressure. Changing that reference leaves the sealed gas state unchanged.',
      shots:[diagram(0,sealed,0,0),detail(3,'reference',held),pair(4,'gauge','Outside 100 kPa',held,'Outside 80 kPa',{...held,surroundings:80})],
      lines:[
        'A gauge often measures the difference from the pressure outside.',
        say('Subtract 100 kPa. The gauge reads only about 4.', 'Subtract a hundred kilopascals. The gauge reads only about four.'),
        'Use absolute pressure in the gas law.',
        'Change only the outside pressure and a gauge reading can change all by itself.',
        'The actuator holds the piston where we put it.',
        say('At 80 kPa outside, the same trapped gas reads almost 24 kPa on the gauge.', 'At eighty kilopascals outside, the same trapped gas reads almost twenty four kilopascals on the gauge.'),
      ],
    },
    {
      title:'Double the sealed volume',
      description:'The sealed gas stays at 300 K. Its amount is fixed, so the pressure times the volume stays constant as the piston moves from 1.20 to 2.40 L.',
      shots:[trace(0,0,sealed,false,[0]),diagram(3,sealed,.7,1)],
      lines:[
        'Pull the piston back slowly, keeping the gas at its starting temperature.',
        'With the valve closed, the amount stays fixed.',
        'The product of absolute pressure and volume stays fixed too.',
        'Predict both pressure readings at twice the volume.',
      ],decision:ask('calculate','Find the final absolute and gauge pressures at 2.40 L, with the gas sealed and 100 kPa outside.',sealed,'diagram'),
    },
    {
      title:'Below the air outside',
      description:'Doubling the sealed volume halves the absolute pressure to 51.97 kPa. Gauge pressure is −48.03 kPa. At the same final volume the regulator would instead admit 0.050 mol.',
      shots:[machine(0,sealed,1,1),detail(3,'filling',regulated),trace(5,1,regulated)],
      lines:[
        say('The gas ends near 52 kPa absolute.', 'The gas ends near fifty two kilopascals absolute.'),
        say('That’s about −48 kPa on the gauge.', 'That’s about negative forty eight kilopascals on the gauge.'),
        'The air outside is pushing harder than the gas inside.',
        'Now reconnect the regulator and repeat the stroke at the original pressure.',
        'The volume doubles. The amount inside doubles with it.',
        'Gas had to enter through the valve.',
      ],
    },
    {
      title:'When the flow reverses',
      description:'Regulated compression to 0.60 L at 300 K expels 0.025 mol. On a different run, doubling both absolute temperature and volume at fixed pressure leaves the final amount unchanged.',
      shots:[machine(0,compressed),machine(1,warm),detail(3,'enthalpy',regulated),pair(5,'change','Cool expansion',regulated,'Warm expansion',warm)],
      lines:[
        'Push inward instead and the regulator lets gas out.',
        'The amount inside follows volume divided by absolute temperature.',
        'So doubling both quantities together can leave the final amount unchanged.',
        'If gas does flow across the boundary, it carries energy with it.',
        'Where would that energy enter your accounting?',
        'Record an energy flow with each mass stream. The gas carries enthalpy across.',
      ],
    },
  ],
}
export default episode
