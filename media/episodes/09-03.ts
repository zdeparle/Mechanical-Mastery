import { orderCuts } from '../art/film-cylinder'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const heatFirst={order:0,temperature:450,ratio:1.5}
const moveFirst={...heatFirst,order:1}
const flat={...heatFirst,temperature:300}
const compress={...heatFirst,ratio:.8}
const episode:Episode={
  illustrations:orderCuts,
  id:'09-03',title:'The price of moving the piston first',poster:[1,.65],
  checks:[
    {set:heatFirst,t:.5,expect:{pressure:155.8961741,work:0,heat:155.8961741,stored:155.8961741}},
    {set:moveFirst,t:.5,expect:{work:50.56836726,heat:50.56836726,stored:0,pressure:69.28718848}},
    {set:heatFirst,expect:{pressure:103.9307827,work:75.8525509,heat:231.748725,stored:155.8961741}},
    {set:moveFirst,expect:{pressure:103.9307827,work:50.56836726,heat:206.4645414,stored:155.8961741}},
    {set:flat,expect:{difference:0,stored:0,work:50.56836726}},
    {set:compress,expect:{work:-41.74467111,difference:-13.91489037}},
  ],
  scenes:[
    {
      title:'Identical final readings',
      description:'A sealed piston reaches 450 K and 1.80 L by two routes from 300 K and 1.20 L. Each run uses the same 0.050 mol charge. The initial and final pressures happen to be equal.',
      shots:[machine(0,heatFirst),machine(2,moveFirst),diagram(4,moveFirst,1,1)],
      lines:[
        'I’ve hidden the heater reading on these two runs.',
        'Check the final pressure. Check volume and temperature too.',
        'All three readings match. We even started with the same sealed charge.',
        'One run heats the gas before moving the piston. The other moves it first.',
        'Would you expect the heater to supply the same energy?',
      ],decision:ask('predict','Both routes connect identical states. Must the heat added be equal? What else crosses the boundary?',moveFirst,'diagram'),
    },
    {
      title:'Heating against a stop',
      description:'At fixed volume the gas heats from 300 to 450 K. The pressure rises but the piston stays still. The internal energy change is nCᵥΔT with Cᵥ = 2.5R.',
      shots:[detail(0,'fixedVolume',heatFirst),trace(2,0,heatFirst,false,[0]),diagram(4,heatFirst,.5,.5)],
      lines:[
        'Hold the piston against a stop while we heat the gas.',
        'The pressure rises. The piston goes nowhere.',
        'That vertical line on the pressure plot has no width, so there’s no piston work.',
        'All the heat entering the gas increases its internal energy.',
        'Multiply the amount of gas by its constant volume heat capacity and temperature rise.',
        say('Here that gives about 156 joules.', 'Here that gives about a hundred and fifty six joules.'),
        say('We used 0.050 mol and a molar heat capacity of 2.5 times the gas constant.', 'We used zero point zero five moles and a molar heat capacity of two point five times the gas constant.'),
        say('The gas warmed from 300 to 450 K.', 'The gas warmed from three hundred to four hundred fifty kelvin.'),
      ],
    },
    {
      title:'An expansion at the higher temperature',
      description:'The piston now moves slowly at 450 K. Its volume grows by a factor of 1.5. Isothermal work is nRT ln 1.5, or 75.85 J, and requires the same heat input on this leg.',
      shots:[machine(0,heatFirst,.5,1),detail(2,'replaceWork',heatFirst),diagram(4,heatFirst,1,1)],
      lines:[
        say('Keep the temperature at 450 kelvin while the volume grows by half.', 'Keep the temperature at four hundred and fifty kelvin while the volume grows by half.'),
        'For an ideal gas, internal energy depends only on temperature at fixed amount.',
        'Heat entering during this leg replaces the work leaving.',
        say('The area under the expansion curve gives another 75.85 joules.', 'The area under the expansion curve gives another seventy five point eight five joules.'),
        'How much heat went in over both legs?',
      ],decision:ask('calculate','Heat into the gas and work by the gas count positive. Combine a 155.90 J energy rise with 75.85 J of work.',heatFirst,'diagram'),
    },
    {
      title:'Balance the whole journey',
      description:'For the sealed gas, ΔU = Q − W. Rearranging gives Q = ΔU + W. The first route requires 231.75 J of heat. Its final internal energy is 155.90 J above the starting value.',
      shots:[trace(0,1,heatFirst),diagram(3,heatFirst,1,1)],
      lines:[
        'Write the first law from the gas’s point of view.',
        'Heat in minus work out equals the rise in stored energy.',
        'Add the work back to the stored energy change to find heat input.',
        say('We supplied about 231.75 joules.', 'We supplied about two hundred and thirty one point seven five joules.'),
      ],
    },
    {
      title:'Move while the gas is cooler',
      description:'Expanding at 300 K instead gives 50.57 J of work. Heating at fixed volume still adds 155.90 J of internal energy. The second route needs 206.46 J of heat in total.',
      shots:[machine(0,moveFirst,0,.5),detail(1,'compare',moveFirst),machine(3,moveFirst,.5,1),pair(4,'heat','Heat first',heatFirst,'Move first',moveFirst,'diagram')],
      lines:[
        'Swap the order. Move the piston while the gas is cooler.',
        'At each volume, the lower temperature gives lower pressure.',
        'That smaller area means less work.',
        'The temperature rise still costs the same amount of stored energy.',
        say('The second route saves about 25 joules of heat.', 'The second route saves about twenty five joules of heat.'),
        'Exactly that much less work comes out.',
      ],
    },
    {
      title:'When the advantage changes sides',
      description:'If the volume ratio falls below one, the piston compresses the gas. Moving it at the hotter temperature requires more work input. At unity ratio the order has no effect.',
      shots:[detail(0,'reverse',compress),machine(2,compress,.5,1),trace(4,1,compress)],
      lines:[
        'Try ending at a smaller volume.',
        'Higher pressure now means the surroundings do more work on the gas.',
        'Heating first can reduce the heat we need to supply.',
        'The endpoint tells us the change in internal energy.',
        'We need the route to divide the transfer between heat and work.',
      ],
    },
  ],
}
export default episode
