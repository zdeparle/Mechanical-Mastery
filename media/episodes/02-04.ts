import { markerCuts } from '../art/calculus-command'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const first={duration:4,v1:.8,v2:.8,v3:.4,limit:.7,accel:.7}
const ceiling={...first,v1:.7,v2:.7,v3:.7}
const balanced={...first,v1:.65,v2:.7,v3:.65}
const alternate={...first,v1:.6,v2:.7,v3:.7}
const short={...balanced,duration:3}
const episode:Episode={
  illustrations:markerCuts,
  id:'02-04',title:'A move the motor can follow',poster:[0,.62],
  checks:[
    {set:first,expect:{peak:.8,acceleration:.8,error:0,stop:2,capacity:2.1}},
    {set:ceiling,expect:{peak:.7,acceleration:.7,error:100,stop:2.1}},
    {set:balanced,expect:{peak:.7,acceleration:.65,error:0,stop:2}},
    {set:alternate,expect:{peak:.7,acceleration:.7,error:0,stop:2}},
    {set:short,expect:{stop:1.5,capacity:1.3125}},
    {set:{...balanced,v1:.66,v2:.67,v3:.67},expect:{stop:2,peak:.67,acceleration:.67}},
    {set:{...balanced,v1:.66,v2:.66,v3:.66},expect:{stop:1.98,peak:.66}},
    {set:{...short,v1:.52,v2:.7,v3:.52},expect:{stop:1.305,acceleration:.69333333}},
    {set:{...short,v1:.525,v2:.7,v3:.525},expect:{stop:1.3125,acceleration:.7}},
  ],
  scenes:[
    {
      title:'A perfect stop with a bad command',
      description:'The dolly starts at rest, travels two meters in four seconds and stops exactly on the target. The original command exceeds both the speed and acceleration limits.',
      shots:[machine(0,first),diagram(2,first,1,1)],
      lines:[
        'The lens stops exactly on its mark. The controller still rejects the move.',
        'Look at the speed during the first half of the take.',
        say('The ceiling is 0.70 m/s.', 'The ceiling is zero point seven meters per second.'),
        say('The acceleration limit is 0.70 m/s².', 'The acceleration limit is zero point seven meters per second squared.'),
        'Can we respect both limits and still reach the mark on time?',
      ],decision:ask('predict','Can this four-second move cover two meters if it starts and stops at rest under both limits?',first,'diagram'),
    },
    {
      title:'What each marker buys',
      description:'The command contains four equal one-second ramps between rest, three adjustable velocities and rest. Each inner marker supplies half its height to each of two neighboring trapezoids.',
      shots:[detail(0,'halves',first),diagram(3,first)],
      lines:[
        'The controller joins three adjustable speeds with straight lines.',
        'At the start and finish, velocity is fixed at zero.',
        'Each adjustable marker contributes to two neighboring trapezoids.',
        'It supplies half its height on each side.',
        'Add all three inner velocities and multiply by the width of one interval.',
        'That gives the signed distance to the stop.',
      ],
    },
    {
      title:'Find the farthest stop',
      description:'At four seconds each interval is one second wide. The acceleration bound permits a 0.70 m/s change per interval. Holding all three markers at 0.70 m/s reaches 2.10 m.',
      shots:[trace(0,2,first),diagram(2,ceiling),machine(4,ceiling,1,1)],
      lines:[
        say('We can change velocity by 0.70 m/s in each second.', 'We can change velocity by zero point seven meters per second in each second.'),
        'That lets the first marker reach the speed ceiling straight from rest.',
        'Put all three markers at the ceiling.',
        'The final ramp can still bring the carriage to rest.',
        say('This reaches 2.10 m. We have 10 cm to spare.', 'This reaches two point one meters. We have ten centimeters to spare.'),
      ],
    },
    {
      title:'Remove just enough area',
      description:'The goal is a stop within 10 mm of two meters. The current command travels 100 mm too far. Reducing the outer markers can remove area without exceeding the acceleration bound.',
      shots:[machine(0,ceiling,1,1),diagram(2,ceiling,1,1)],
      lines:[
        'Leave the middle marker alone.',
        'Share the excess area equally between the first and last markers.',
        'Check the slopes into and out of the flat part as well as the starting ramp.',
        'How far should each outer marker come down?',
      ],decision:ask('design','Adjust the two outer markers symmetrically. Stop within 10 mm of the target without exceeding either limit.',ceiling,'diagram'),
    },
    {
      title:'Compare the proposed programs',
      description:'Outer markers at 0.65 m/s and a center marker at 0.70 m/s give a two-meter stop. A second solution uses 0.60, 0.70 and 0.70 m/s. The first solution has smaller peak acceleration. For an exact 2.000 m stop the lowest possible peak speed is ⅔ m/s with continuous inputs. Allowing a 10 mm undershoot lowers that bound to 1.990/3 m/s.',
      shots:[detail(0,'trim',balanced),trace(2,2,balanced),pair(3,'acceleration','Balanced',balanced,'Asymmetric',alternate,'diagram'),
        pair(5,'stop','All at 0.66',{...balanced,v1:.66,v2:.66,v3:.66},'Exact 2 m stop',{...balanced,v1:.66,v2:.67,v3:.67},'diagram')],
      lines:[
        say('Lower each outer marker by 0.05 m/s.', 'Lower each outer marker by zero point zero five meters per second.'),
        'That removes exactly the extra area.',
        say('The steepest ramp is now 0.65 m/s².', 'The steepest ramp is now zero point six five meters per second squared.'),
        'Taking the whole correction from the first marker also works.',
        'That version uses all the available braking acceleration.',
        'To minimize peak speed for an exact two-meter stop, share the trip equally.',
        say('Three equal markers would need ⅔ m/s each.', 'Three equal markers would need two thirds of a meter per second each.'),
        say('On the sliders, try 0.66, 0.67 and 0.67 m/s. The sum is still two.', 'On the sliders, try zero point six six, zero point six seven and zero point six seven meters per second. The sum is still two.'),
      ],
    },
    {
      title:'A second disappears',
      description:'The shorter take leaves 0.75 s per interval. Each outer marker lies one ramp away from rest. Check both its allowable slope and the speed ceiling.',
      shots:[sweep(0,'duration','capacity',4,3,balanced),diagram(2,short,1,1)],
      lines:[
        'Suppose the director cuts a second from the shot.',
        'Each interval now lasts three quarters of a second.',
        'The first and last ramps can no longer reach the speed ceiling.',
        'Find an upper bound on the distance before trying settings at random.',
      ],decision:ask('calculate','What is the farthest possible stop in three seconds under these two limits?',short,'diagram'),
    },
    {
      title:'A bound before trial and error',
      description:'Enter 0.525, 0.70 and 0.525 m/s to reach the greatest displacement of 1.3125 m. Using only the 0.01 m/s slider steps limits the outer markers to 0.52 m/s and the stop to 1.305 m.',
      shots:[detail(0,'limit',short),machine(2,{...short,v1:.52,v2:.7,v3:.52})],
      lines:[
        say('The outer velocities can reach at most 0.525 m/s.', 'The outer velocities can reach at most zero point five two five meters per second.'),
        say('Even with perfect adjustment, that gives just over 1.31 m.', 'Even with perfect adjustment, that gives just over one point three one meters.'),
        'Type the outer values to reach that limit. The sliders alone stop a little short.',
        'Ask for a longer take or bring the target closer.',
      ],
    },
  ],
}
export default episode
