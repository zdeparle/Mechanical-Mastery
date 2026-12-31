import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

import { asperities, padUnits, seriesDrop, heatBridge } from '../art/junctionNotes'

const hot={contact:.5,thickness:2,k:.8,area:100,power:20,sink:35}
const betterPad={...hot,k:1.6}
const seated={...hot,contact:.1}
const both={...seated,k:1.6}
const episode:Episode={
  id:'11-01',title:'The cooler with a hot seam',poster:[0,.56],
  illustrations:{asperities,padUnits,seriesDrop,heatBridge},
  checks:[
    {set:hot,expect:{source:50,bulk:.25,joint:10,pad:5}},
    {set:betterPad,expect:{source:47.5,bulk:.125,joint:10,pad:2.5}},
    {set:seated,expect:{source:42,joint:2,pad:5}},
    {set:both,expect:{source:39.5,joint:2,pad:2.5}},
    {set:{power:0},expect:{source:35,pad:0,joint:0}},
    {set:{contact:0},expect:{source:40,pad:5,joint:0}},
  ],
  scenes:[
    {
      title:'Where is the hot spot?',
      description:'A thin pad conducts heat from a camera module to a sink. Its contact with the sink adds thermal resistance. The source reaches 50 °C while the sink stays at 35 °C.',
      shots:[machine(0,hot),machine(2,hot,1,1)],
      lines:[
        'Look at the thin pad under the electronics.',
        'All the heat from the module has to pass through that pad and its joint.',
        say('At 20 W the module settles at 50 °C.', 'At twenty watts the module settles at fifty degrees Celsius.'),
        say('The sink stays at 35 °C.', 'The sink stays at thirty five degrees.'),
        'Would a pad with twice the conductivity cut that temperature rise in half?',
      ],decision:ask('predict','Double only the pad conductivity. Will more, less or exactly half the original rise remain if the contact resistance is positive?',hot),
    },
    {
      title:'Read across the section',
      description:'The temperature profile falls from 50 to 45 °C through the pad. At the modeled seam there is a further drop to 35 °C. Horizontal positions label stations on the heat path.',
      shots:[diagram(0,hot,1,1),trace(1,0,hot),detail(3,'asperities',hot)],
      lines:[
        'Trace the section from the source to the sink.',
        'The sloping part of the graph belongs to the pad.',
        'The sudden drop at the seam represents imperfect contact.',
        'Even apparently flat surfaces touch at small patches.',
        'Here we put all that resistance into one interface of negligible thickness.',
        say('The pad conductivity is 0.80 W/(m·K).', 'The pad conductivity is zero point eight watts per meter per kelvin.'),
        'For the joint, we’ll use the specified temperature drop per watt directly.',
      ],
    },
    {
      title:'What the pad contributes',
      description:'A 2 mm pad covers 100 cm². Its conductivity is 0.80 W/(m·K). Thickness divided by conductivity and area gives 0.25 K/W. At 20 W this produces a 5 K drop.',
      shots:[detail(0,'padUnits',hot),machine(4,hot,1,1)],
      lines:[
        say('The pad is 2 mm thick, over an area of 100 cm².', 'The pad is two millimeters thick, over an area of one hundred square centimeters.'),
        say('In meters, that’s 0.002 m and 0.010 m².', 'In meters, that’s zero point zero zero two meters and one hundredth of a square meter.'),
        'Divide thickness by the product of conductivity and area.',
        say('The pad resistance is 0.25 K/W.', 'The pad resistance is a quarter of a kelvin per watt.'),
        say('At 20 W, the drop through the pad is 5 K.', 'At twenty watts, the drop through the pad is five kelvins.'),
      ],
    },
    {
      title:'The heat rate is the same',
      description:'The seam resistance is 0.50 K/W. In steady operation the same 20 W crosses it, producing a further 10 K drop. The original rise above the sink is therefore 15 K.',
      shots:[detail(0,'seriesDrop',hot),pair(5,'source','Original pad',hot,'Twice the conductivity',betterPad)],
      lines:[
        'In steady operation, no heat accumulates between these layers.',
        say('The same 20 W crosses a joint with 0.50 K/W of resistance.', 'The same twenty watts crosses a joint with half a kelvin per watt of resistance.'),
        say('That accounts for the other 10 K.', 'That accounts for the other ten kelvins.'),
        'Double the conductivity. Only the drop inside the pad halves.',
        say('The module still reaches 47.5 °C.', 'The module still reaches forty seven point five degrees.'),
        say('That leaves 12.5 K out of the original 15 K, or five sixths of the rise.', 'That leaves twelve point five kelvin out of the original fifteen kelvin, or five sixths of the rise.'),
      ],
    },
    {
      title:'Reseat the joint',
      description:'The original pad is back in place. A trial joint will reduce the interface resistance from 0.50 to 0.10 K/W. The heat rate and the sink temperature stay fixed.',
      shots:[machine(0,hot),diagram(2,hot,1,1)],
      lines:[
        'Put the original pad back.',
        say('Suppose better seating cuts contact resistance to 0.10 K/W.', 'Suppose better seating cuts contact resistance to a tenth of a kelvin per watt.'),
        'Find the new seam drop. Then work back from the sink to the source.',
      ],decision:ask('calculate','At 20 W, what source temperature follows from a 0.10 K/W joint and the original pad?',hot,'diagram'),
    },
    {
      title:'Which change mattered more?',
      description:'With a 2 K seam drop and 5 K pad drop the module reaches 42 °C. Improving the pad as well gives 39.5 °C. A parallel metal path would change how power divides.',
      shots:[sweep(0,'contact','source',.5,.1,hot),trace(2,0,seated),detail(3,'heatBridge',seated),pair(6,'source','Joint improved',seated,'Both improved',both)],
      lines:[
        say('The new seam drop is 2 K.', 'The new seam drop is two kelvins.'),
        say('Add that and the pad drop to 35 °C. The result is 42 °C.', 'Add that and the pad drop to thirty five degrees. The result is forty two degrees.'),
        'Reseating this joint made the bigger difference.',
        'Now imagine a metal screw carrying heat around the pad.',
        'Would the full twenty watts still cross each layer?',
        'Heat now has two parallel paths between the same temperatures.',
        'Add the heat rates. Only the share through the pad crosses that seam.',
      ],
    },
  ],
}
export default episode
