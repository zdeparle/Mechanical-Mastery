import { cycleCuts } from '../art/film-cylinder'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const bare={hot:500,cold:300,ratio:2,recovery:0}
const recycle={...bare,recovery:80}
const ideal={...bare,recovery:100}
const episode:Episode={
  illustrations:cycleCuts,
  id:'09-04',title:'The heat we can use twice',poster:[2,.47],
  checks:[
    {set:bare,expect:{cycle:57.63146322,heatIn:351.9402235,heatOut:294.3087603,efficiency:16.37535563,entropy:.2771487539}},
    {set:recycle,t:.5,expect:{temperature:500,work:144.078658,stored:207.8615655,store:-166.2892524}},
    {set:recycle,t:.75,expect:{temperature:300,work:144.078658,stored:0,store:0}},
    {set:recycle,expect:{cycle:57.63146322,heatIn:185.6509711,heatOut:128.0195079,efficiency:31.04290964,entropy:.05542975079}},
    {set:ideal,expect:{cycle:57.63146322,efficiency:40,ceiling:40,entropy:0,heatIn:144.078658,heatOut:86.44719482}},
  ],
  scenes:[
    {
      title:'At the same mark again',
      description:'A sealed charge returns to its initial state after four steps. Two strokes move the piston through the same range of volumes in opposite directions. The other two steps hold it still.',
      shots:[machine(0,bare),diagram(3,bare,1,1)],
      lines:[
        'Watch the piston travel out and back.',
        'The gas finishes at exactly its starting temperature, pressure and volume.',
        'The piston is back at its starting mark.',
        'Could we still have delivered useful work to the outside?',
      ],decision:ask('predict','What must differ between expansion and compression for this closed loop to deliver positive work?',bare,'diagram'),
    },
    {
      title:'Trace the four legs',
      description:'The gas heats at fixed volume to 500 K, expands at that temperature to twice the volume, cools at fixed volume to 300 K and compresses at 300 K. The loop runs clockwise.',
      shots:[machine(0,bare,0,.25),machine(1,bare,.25,.5),machine(2,bare,.5,.75),machine(3,bare,.75,1),trace(4,0,bare)],
      lines:[
        say('Heat the trapped gas at fixed volume to 500 kelvin.', 'Heat the trapped gas at fixed volume to five hundred kelvin.'),
        'Keep it hot as the piston moves out and the volume doubles.',
        'Lock the piston again. Cool the gas back to its starting temperature.',
        say('Compress it at 300 kelvin.', 'Compress it at three hundred kelvin.'),
        'Only the two curved parts of this loop involve piston motion.',
      ],
    },
    {
      title:'A subtraction of areas',
      description:'The hot expansion delivers 144.08 J. The cold compression requires 86.45 J of work input. Their difference is the clockwise area of the pressure–volume loop.',
      shots:[detail(0,'loop',bare),diagram(2,bare,.25,.5),diagram(4,bare,.75,1)],
      lines:[
        'Expansion takes place at higher pressure at every matching volume.',
        'That means more work comes out than goes back in.',
        say('The hot stroke delivers about 144 joules.', 'The hot stroke delivers about a hundred and forty four joules.'),
        say('The return costs about 86 joules.', 'The return costs about eighty six joules.'),
        say('With 352 joules of heat from outside, what fraction becomes net work?', 'With three hundred and fifty two joules of heat from outside, what fraction becomes net work?'),
      ],decision:ask('calculate','Estimate cycle efficiency. Subtract the compression work before dividing by the 352 J external heat input.',bare,'diagram'),
    },
    {
      title:'A store inside our boundary',
      description:'Without recovery the engine delivers 57.63 J per cycle at 16.38% efficiency. The example then switches to 80% recovery and pauses one quarter of the way through the cycle, just after fixed-volume heating. How much energy has left the store?',
      shots:[trace(0,1,bare),detail(2,'charge',recycle),detail(3,'discharge',recycle),diagram(4,recycle,.25,.25)],
      lines:[
        say('About 58 joules of net work gives just over 16% efficiency.', 'About fifty eight joules of net work gives just over sixteen percent efficiency.'),
        'Look for heat we can keep inside the engine.',
        'During cooling, store some of the heat that the gas gives up.',
        'Return it during the next heating step.',
        'This store is called a regenerator. Include it inside the engine boundary.',
        say('At 80% recovery, pause just before expansion.', 'At eighty percent recovery, pause just before expansion.'),
        'Read the change in the store. A negative value means it has supplied heat to the gas.',
      ],
    },
    {
      title:'Less heat in, the same work out',
      description:'At 80% recovery, external heat input drops to 185.65 J and heat rejection drops to 128.02 J. The same 57.63 J of work now corresponds to 31.04% efficiency.',
      shots:[sweep(0,'recovery','heatIn',0,80,bare),pair(2,'cycle','No recovery',bare,'Heat stored',recycle),trace(3,2,recycle)],
      lines:[
        'Recover eighty percent of the fixed volume heating requirement.',
        'The hot reservoir now supplies much less heat.',
        'The piston follows the same path, so the work stays the same.',
        say('Efficiency climbs to about 31%.', 'Efficiency climbs to about thirty one percent.'),
        'Can further recovery push it all the way to a hundred percent?',
      ],
    },
    {
      title:'The reservoir limit',
      description:'The ideal reversible ceiling is 1 − 300/500 = 40%. The cold reservoir gains Qc/Tc in entropy and the hot reservoir loses Qh/Th. At perfect recovery those changes cancel for this ideal loop.',
      shots:[trace(0,2,ideal),detail(2,'entropy',bare),diagram(5,ideal,1,1)],
      lines:[
        'Subtract the cold to hot absolute temperature ratio from one.',
        say('The reversible ceiling here is 40%.', 'The reversible ceiling here is forty percent.'),
        'For each reservoir, divide its signed heat gain by its absolute temperature.',
        'Add those entropy changes. The gas and store both return to their initial states.',
        'Only in the perfect limit does total entropy generation reach zero here.',
        'A real engine also needs time to exchange heat.',
        'Work per cycle alone can’t tell us power.',
        'An efficiency above that ceiling would require negative entropy generation.',
      ],
    },
  ],
}
export default episode
