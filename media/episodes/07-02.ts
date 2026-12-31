import { inertiaCuts } from '../art/vibration-drive'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const motor={radius:10,mass:.2,rotor:20,torque:.08,drag:.02,duration:20}
const small={...motor,radius:5}
const large={...motor,radius:20}
const heavy={...motor,mass:.4}
const optimum={...heavy,radius:7}
const episode:Episode={
  illustrations:inertiaCuts,
  id:'07-02',title:'Which pulley wins a short sprint?',poster:[0,.47],
  checks:[
    {set:motor,expect:{load:20,total:40,a:15,alpha:1500,force:3,speed:.3,energy:.018}},
    {set:small,expect:{load:5,alpha:2400,a:12,energy:.0288}},
    {set:large,expect:{load:80,alpha:600,a:12,energy:.0072}},
    {set:heavy,expect:{load:40,a:10}},
    {set:optimum,expect:{load:19.6,a:10.606060606}},
    {set:{...motor,torque:.04,drag:.04},expect:{a:0,speed:0,energy:0}},
  ],
  scenes:[
    {
      title:'The motor gets one pulse',
      description:'Three pulley sizes compete to accelerate a printer head from rest. Each receives 20 ms of the same torque. The moving head has mass 0.20 kg. Shaft inertia is held fixed for this comparison.',
      shots:[machine(0,motor),machine(3,large,0,0)],
      lines:[
        'The large pulley moves more belt per turn.',
        'Now give the motor a fixed torque for just twenty milliseconds.',
        'It has to accelerate the pulley and the printer head from rest.',
        say('The head is 0.20 kg. Hold motor and pulley inertia at 20 kg·mm².', 'The head is zero point two kilograms. Hold motor and pulley inertia at twenty kilogram square millimeters.'),
        'Does the largest pulley still give us the fastest head at the end of that pulse?',
      ],decision:ask('predict','Compare 5, 10 and 20 mm pitch radii under equal torque. Which will give the greatest final head speed?',large),
    },
    {
      title:'The torque the belt takes back',
      description:'The motor supplies 0.08 N·m and drag consumes 0.02 N·m. The remaining 0.06 N·m must accelerate the rotating shaft and the translating head through the belt.',
      shots:[detail(0,'torques',motor),machine(3,motor,.55,1)],
      lines:[
        say('The motor supplies 0.08 N·m.', 'The motor supplies zero point zero eight newton meters.'),
        say('Drag takes 0.02, leaving 0.06 N·m.', 'Drag takes zero point zero two, leaving zero point zero six newton meters.'),
        'Some of that torque accelerates the shaft.',
        'The rest appears as belt force acting through the pulley radius.',
        'What sets that force? The mass of the head times its acceleration.',
      ],
    },
    {
      title:'Why radius enters twice',
      description:'The linear acceleration equals pitch radius times angular acceleration. Multiplying the head force by that radius again gives a load torque equal to mass times radius squared times angular acceleration.',
      shots:[detail(0,'twice',motor),diagram(3,motor,1,1)],
      lines:[
        'For every unit of angular acceleration, a larger radius gives more head acceleration.',
        'So the force to achieve it grows with radius.',
        'And that force acts through a longer lever arm.',
        'The motor feels the head as an extra rotational inertia, mass times radius squared.',
        'If the radius doubles, by what factor does this part of the inertia grow?',
      ],decision:ask('calculate','At a 10 mm radius, find the inertia contributed by a 0.20 kg head. What would it be at 20 mm?',motor,'diagram'),
    },
    {
      title:'Convert before dividing',
      description:'At 10 mm the moving mass contributes 20 kg·mm². The shaft contributes another 20 kg·mm². This is 0.000040 kg·m² in total, giving 1,500 rad/s² angular acceleration.',
      shots:[detail(0,'units',motor),trace(3,1,motor),machine(4,motor,1,1)],
      lines:[
        say('At 10 mm, the head adds 20 kilogram square millimeters.', 'At ten millimeters, the head adds twenty kilogram square millimeters.'),
        'The motor and pulley contribute the same amount again.',
        'Divide the sum by a million to use meters throughout.',
        say('Net torque over total inertia gives 1,500 rad/s².', 'Net torque over total inertia gives fifteen hundred radians per second squared.'),
        say('Multiply by radius in meters. The head gains 15 m/s².', 'Multiply by radius in meters. The head gains fifteen meters per second squared.'),
        say('At 20 mm the head alone contributes 80 kg·mm².', 'At twenty millimeters the head alone contributes eighty kilogram square millimeters.'),
      ],
    },
    {
      title:'A tie on either side',
      description:'The 20 mm pulley gives four times the reflected load inertia. The 5 mm and 20 mm options both yield 12 m/s². The 10 mm option yields 15 m/s² and reaches 0.30 m/s.',
      shots:[diagram(0,large,0,1),pair(2,'a','Small pulley',small,'Large pulley',large),trace(4,0,motor)],
      lines:[
        'Doubling the radius quadruples the load inertia.',
        'The motor spins up too slowly to recover the advantage of a larger circumference.',
        'Halving the original radius wastes travel per turn.',
        say('Both alternatives give just 12 m/s².', 'Both alternatives give just twelve meters per second squared.'),
        'The middle pulley wins this sprint.',
        say('Over 20 ms, compare 0.24 m/s with the winner’s 0.30 m/s.', 'Over twenty milliseconds, compare zero point two four meters per second with the winner’s zero point three meters per second.'),
      ],
    },
    {
      title:'A heavier tool',
      description:'Maximum acceleration occurs when reflected load inertia matches fixed shaft inertia. Doubling the head mass shifts the optimum radius from 10 mm to about 7.07 mm.',
      shots:[detail(0,'match',motor),sweep(2,'radius','a',10,7,heavy),machine(3,optimum)],
      lines:[
        'Look at the top of the curve. The two inertia contributions are equal there.',
        'Fit a heavier tool and the balance point moves.',
        'For twice the mass, try a radius near seven millimeters.',
        'Our comparison kept the shaft inertia fixed.',
        'A real swap changes the pulley’s own inertia. Recalculate that contribution too.',
      ],
    },
  ],
}
export default episode
