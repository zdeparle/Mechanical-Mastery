import { tighteningCuts } from '../art/film-transmission'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const joint={torque:24,factor:.2,scatter:20,length:40}
const exact={...joint,scatter:0}
const lowerK={...exact,factor:.16}
const higherK={...exact,factor:.24}
const longer={...joint,length:80}
const episode:Episode={
  illustrations:tighteningCuts,
  id:'08-02',title:'Two bolts at one wrench setting',poster:[0,.59],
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
      description:'Two matching bolts hold a gearbox cover. At first, both receive the same torque with the same finish. Predict what changes if bolt 1 receives a lower-friction finish.',
      shots:[machine(0,exact),machine(2,exact,1,1,'First trial shown   /   Predict a change to bolt 1')],
      lines:[
        'Two bolts hold this gearbox cover in place.',
        'With matching finishes and the same wrench setting, they stretch equally.',
        'Now imagine a finish that reduces friction on bolt one.',
        'Would the two bolts still pull equally hard?',
      ],decision:ask('predict','At the same tightening torque, which bolt would you expect to stretch more? Explain what friction changes.',exact),
    },
    {
      title:'A stretched bolt makes a clamp',
      description:'Tightening stretches the bolt and compresses the members. The tensile force remaining before an external load is applied is called preload.',
      shots:[diagram(0,exact),detail(3,'contacts',exact),machine(4,exact,1,1)],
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
      description:'The marker stays at the nominal value, 0.20. Read either side of it on the curve. A ±20% spread in the nut factor reaches 0.16 and 0.24. No probabilities have been assigned.',
      shots:[diagram(0,exact,1,1),detail(1,'spread',exact),diagram(3,exact,1,1,'Nominal K = 0.20   /   Look 20% to either side')],
      lines:[
        'Let the nut factor vary by twenty percent either way.',
        say('That puts it between 0.16 and 0.24.', 'That puts it between zero point one six and zero point two four.'),
        'Keep torque and diameter fixed. Work out the preload at each end.',
        'Will those loads sit equally far from our original estimate?',
      ],decision:ask('calculate','Evaluate 24 N·m / (K × 0.010 m) with K = 0.16 and K = 0.24. Which end gives the greater pull?',exact,'diagram'),
    },
    {
      title:'Check the ends of the range',
      description:'The low nut factor produces 15 kN. The high factor produces 10 kN. Relative to a nominal 12 kN, those departures are +25% and about −16.7%.',
      shots:[pair(0,'nominal','Lower factor',lowerK,'Higher factor',higherK),detail(1,'reciprocal',joint),trace(3,0,joint)],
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
      shots:[trace(0,1,joint),detail(2,'extension',joint),pair(4,'extension','Short bolt',joint,'Long bolt',longer)],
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
