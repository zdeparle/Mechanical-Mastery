import { signedAreas } from '../art/calculus-command'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const reversing={duration:4,v1:.8,v2:.8,v3:-.4}
const forward={...reversing,v3:.4}
const loop={...reversing,v2:0,v3:-.8}
const episode:Episode={
  illustrations:signedAreas,
  id:'02-03',title:'The area below zero',poster:[0,.76],
  checks:[
    {set:reversing,t:.5,expect:{time:2,displacement:1.2,distance:1.2}},
    {set:reversing,t:2/3,expect:{time:8/3,displacement:22/15,distance:22/15}},
    {set:reversing,t:.75,expect:{time:3,displacement:1.4,distance:23/15}},
    {set:reversing,expect:{displacement:1.2,distance:26/15,positive:22/15,negative:4/15}},
    {set:forward,expect:{displacement:2,distance:2}},
    {set:loop,expect:{displacement:0,distance:1.6,positive:.8,negative:.8}},
  ],
  scenes:[
    {
      title:'The wheels keep counting',
      description:'A camera dolly heads right, slows and then reverses. The drive command is a graph of signed velocity against time. The curve passes below zero before the last velocity marker.',
      shots:[machine(0,reversing,0,.67),machine(2,reversing,.67,.79)],
      lines:[
        'Put a mark on the floor under the lens when the carriage changes direction.',
        'The wheels start rolling back.',
        'On the graph the velocity line has just crossed below zero.',
        'Should the area below that line add to the final position, or take away from it?',
        'Would you give the same answer for the distance the wheels roll?',
      ],decision:ask('predict','How will the area below the time axis affect displacement and total distance?',reversing),
    },
    {
      title:'Build two seconds of travel',
      description:'The first velocity ramp rises from rest to 0.80 m/s in one second. Its triangular area contributes 0.40 m. The next second contributes a rectangle worth 0.80 m.',
      shots:[detail(0,'firstRamp',reversing),diagram(3,reversing,.25,.5)],
      lines:[
        'Read one second of the command at a time.',
        'The first second makes a triangle.',
        say('Half of 1 s times 0.80 m/s gives 0.40 m.', 'Half of one second times zero point eight meters per second gives zero point four meters.'),
        'The units work because seconds cancel.',
        say('The next second is a rectangle, worth another 0.80 m.', 'The next second is a rectangle, worth another zero point eight meters.'),
        say('So far we’ve moved 1.20 m to the right.', 'So far we’ve moved one point two meters to the right.'),
      ],
    },
    {
      title:'Split the crossing',
      description:'Between two and three seconds the velocity changes linearly from +0.80 to −0.40 m/s. Zero occurs two thirds of the way through that interval, at about 2.67 s.',
      shots:[detail(0,'crossing',reversing),diagram(4,reversing,2/3,.75)],
      lines:[
        'The next ramp crosses zero between the programmed points.',
        say('Velocity falls from +0.80 to −0.40 m/s.', 'Velocity falls from positive zero point eight to negative zero point four meters per second.'),
        'Two thirds of that change brings it to zero.',
        'That gives the exact instant of reversal because the ramp is straight.',
        'Split the area there. The first triangle adds to position, the second subtracts.',
        say('The two triangle bases last ⅔ and ⅓ of a second.', 'The two triangle bases last two thirds and one third of a second.'),
        say('They contribute about +0.267 m and −0.067 m.', 'They contribute about plus zero point two six seven meters and minus zero point zero six seven meters.'),
      ],
    },
    {
      title:'The shortcut for signed area',
      description:'For a straight ramp, average the endpoint velocities and multiply by elapsed time. The final ramp starts at −0.40 m/s and ends at rest one second later.',
      shots:[detail(0,'balance',reversing),machine(3,reversing,.75,.75)],
      lines:[
        'For displacement alone there’s a shortcut.',
        'Average the signed velocities at the ends of each straight segment.',
        'Multiply that average by the segment duration.',
        say('The third second contributes +0.20 m.', 'The third second contributes positive zero point two meters.'),
        'The last ramp runs from the negative marker back to rest. Finish the sum.',
      ],decision:ask('calculate','Where will the lens stop after four seconds? Count the signed area of the last ramp.',reversing),
    },
    {
      title:'Two different totals',
      description:'The last two seconds cancel in signed displacement. The lens stops 1.20 m to the right of its start. Its 22/15 m rightward and 4/15 m leftward add up to 26/15 m of rolling distance, about 1.73 m.',
      shots:[machine(0,reversing,.75,1),trace(2,1,reversing),pair(4,'distance','Always forward',forward,'One reversal',reversing,'diagram')],
      lines:[
        say('The last triangle contributes −0.20 m.', 'The last triangle contributes minus zero point two meters.'),
        say('That puts the lens back at 1.20 m.', 'That puts the lens back at one point two meters.'),
        'For rolling distance, count every triangle by its size.',
        say('The wheels rolled about 1.73 m.', 'The wheels rolled about one point seven three meters.'),
        'Integrate velocity for displacement. Integrate speed for distance.',
      ],
    },
    {
      title:'Make the two lobes match',
      description:'A symmetric command sends the dolly 0.80 m right and 0.80 m left. It returns to its original position after 1.60 m of wheel travel.',
      shots:[trace(0,0,loop,true),machine(2,loop),trace(4,1,loop)],
      lines:[
        'Try two equal triangles, one above zero and one below.',
        'Their signed areas cancel.',
        'The carriage returns to its starting mark.',
        'The wheel still rolls the full length of both legs.',
        'On a real controller, check the path between samples before treating it as straight.',
      ],
    },
  ],
}
export default episode
