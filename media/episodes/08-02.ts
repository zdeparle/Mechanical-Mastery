import { ask, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const joint={torque:24,factor:.2,scatter:20,length:40}
const exact={...joint,scatter:0}
const lowerK={...exact,factor:.16}
const higherK={...exact,factor:.24}
const longer={...joint,length:80}
const episode:Episode={
  id:'08-02',title:'Why the wrench can click at two different loads',poster:[0,.59],
  checks:[
    {set:exact,expect:{low:12,nominal:12,high:12,extension:41.37931034}},
    {set:joint,expect:{low:10,high:15,trial:15000/58}},
    {set:lowerK,expect:{nominal:15,extension:51.72413793}},
    {set:higherK,expect:{nominal:10,extension:34.48275862}},
    {set:longer,expect:{nominal:12,extension:82.75862069}},
  ],
  scenes:[
    {
      title:'The same wrench setting',
      description:'Two nominally identical mounting bolts receive the same torque in a simulated joint. Surface conditions alter the relationship between applied torque and tensile preload.',
      shots:[machine(0,exact),machine(3,exact,1,1)],
      lines:[
        'The wrench clicks twice at the same setting.',
        'One bolt in our model has a lower friction finish than the other.',
        'Both hold down the same gearbox cover.',
        'Would you expect them to pull equally hard on that cover?',
      ],decision:ask('predict','At the same tightening torque, which bolt would you expect to stretch more? Explain what friction changes.',exact),
    },
    {
      title:'A stretched bolt makes a clamp',
      description:'Tightening stretches the bolt and compresses the members. The tensile force remaining before an external load is applied is called preload.',
      shots:[diagram(0,exact),machine(3,exact,1,1)],
      lines:[
        'Tightening draws the faces together and stretches the bolt.',
        'The elastic bolt tries to shorten again. That squeezes the joint.',
        'We call the initial bolt tension preload.',
        'Applied torque has to overcome friction in the threads and under the turning face.',
        'So the wrench reading alone leaves us with an estimate.',
      ],
    },
    {
      title:'Put friction in the estimate',
      description:'An empirical nut factor K relates torque, nominal diameter and preload through T = K d F. A 10 mm diameter is 0.010 m. With K = 0.20, 24 N·m gives 12 kN.',
      shots:[diagram(0,exact,1,1),trace(3,0,exact,false,[1]),machine(4,exact,1,1)],
      lines:[
        'Use a dimensionless nut factor to represent the turning conditions.',
        'Divide torque by the product of the nut factor and nominal diameter.',
        say('For this example, use 0.20 and a diameter of 0.010 m.', 'For this example, use zero point two and a diameter of zero point zero one meters.'),
        say('At 24 N·m the estimate is 12 kN.', 'At twenty four newton meters the estimate is twelve kilonewtons.'),
        'A smaller factor in the denominator means more preload.',
      ],
    },
    {
      title:'A symmetric spread in one input',
      description:'With a ±20% spread around 0.20, the nut factor ranges from 0.16 to 0.24. Both endpoints are possible in the model. No probabilities have been assigned.',
      shots:[diagram(0,exact,1,1)],
      lines:[
        'Let the nut factor vary by twenty percent either way.',
        say('That puts it between 0.16 and 0.24.', 'That puts it between zero point one six and zero point two four.'),
        'Keep torque and diameter fixed. Work out the preload at each end.',
        'Will those loads sit equally far from our original estimate?',
      ],decision:ask('calculate','Evaluate 24 N·m / (K × 0.010 m) with K = 0.16 and K = 0.24. Which end gives the greater pull?',exact,'diagram'),
    },
    {
      title:'A wider interval on one side',
      description:'The low nut factor produces 15 kN. The high factor produces 10 kN. Relative to a nominal 12 kN, those departures are +25% and about −16.7%.',
      shots:[pair(0,'nominal','Lower factor',lowerK,'Higher factor',higherK),trace(3,0,joint)],
      lines:[
        say('The smaller factor gives 15 kN. The larger gives 10.', 'The smaller factor gives fifteen kilonewtons. The larger gives ten.'),
        'That puts us three above nominal on one side and two below on the other.',
        'Taking the reciprocal made the limits asymmetric.',
        'These are bounds. We have no information about how often either one occurs.',
        say('For the stretch check use 58 square millimeters of tensile area.', 'For the stretch check use fifty eight square millimeters of tensile area.'),
        say('The steel modulus is 200 GPa. The active bolt length here is 40 mm.', 'The steel modulus is two hundred gigapascals. The active bolt length here is forty millimeters.'),
      ],
    },
    {
      title:'A second way to observe the load',
      description:'At 12 kN the elastic extension is 41.38 µm over an active length of 40 mm, using 58 mm² tensile area and 200 GPa modulus. Doubling active length doubles stretch at fixed preload.',
      shots:[trace(0,1,joint),diagram(2,joint,1,1),pair(4,'extension','Short bolt',joint,'Long bolt',longer)],
      lines:[
        'An independent measurement of bolt stretch could narrow the estimate.',
        'Divide tension by tensile area for stress, then by modulus for strain.',
        'Multiply by active length for extension.',
        say('Our nominal bolt stretches about 41 micrometers.', 'Our nominal bolt stretches about forty one micrometers.'),
        'A bolt twice as long stretches twice as far under the same force.',
        'If the faces settle afterward, the bolt can shorten and lose tension.',
        'A real installation needs its own verified tightening procedure.',
      ],
    },
  ],
}
export default episode
