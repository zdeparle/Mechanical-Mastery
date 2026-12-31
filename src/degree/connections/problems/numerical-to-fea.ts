import drawings from '../../figures/connections/numerical-to-fea'
import type {Pair} from '../types'

export default {
  drawings,
  from:'numerical', before:'09', to:'fea', after:'04',
  title:'Loading a strip in a magnetic pull tester',
  setup:'A test strip spans 0.80 m between axial nodes L and R. Its magnetic drive can pull different parts of the strip in opposite directions. Take x from L toward R, with distributed axial force q positive to the right.',
  compare:'What changes when the test strip becomes an element in an axial model?',
  reason:'A finite element load must reproduce the work of the distributed force, which requires integrating the force against each available displacement shape.',
  recall:{
    kind:'number',
    prompt:'A calibration gives q = −60, +140 and −20 N/m at x = 0, 0.40 and 0.80 m respectively. Assume q is quadratic between the ends. What signed total force does this drive apply?',
    label:'Total drive force', unit:'N', value:64, abs:0.03,
    slips:[
      {value:40, feedback:'Two trapezoids integrate straight chords between stations. The quadratic arches above both chords.'},
      {value:16, feedback:'An equal-weight average gives the middle of the strip too little influence for the specified quadratic.'},
    ],
    hint:'The three stations are equally spaced. Use a rule that integrates a quadratic exactly.',
    solution:[
      {text:'A single Simpson panel places four times the endpoint weight on the middle station.', math:'F=\\frac{0.80}{6}[-60+4(140)-20]'},
      {text:'The weighted sum is 480 N/m. Multiplying by one sixth of the 0.80 m span gives a net +64 N.'},
    ],
    check:'The mean force density is +80 N/m. Replacing this bowed profile by two straight chords would underestimate its area.',
  },
  apply:{
    kind:'choice',
    prompt:'In a different run q = 240(3s² − 1) N/m, where s = x/0.80 with x in meters. One linear element uses axial shapes 1 − s and s. Which ordered pair of applied nodal forces (L, R) reproduces the work of this loading for every linear virtual displacement?',
    options:[
      {text:'(+48 N, +48 N)', feedback:'The total would be +96 N. A common translation sees no net drive force in this run.'},
      {text:'(0.0 N, 0.0 N)', feedback:'This pair reproduces a rigid translation only. Stretching the element makes the opposite pulls do positive work.'},
      {text:'(+48 N, −48 N)', feedback:'These forces pull the ends toward one another. The given profile does positive work when the right end moves right with the left end fixed.'},
      {text:'(−48 N, +48 N)', feedback:'The pair sums to zero and gives the same nonzero work as the field under a unit right-end displacement.'},
    ],
    correct:3,
    hint:'Test a rigid translation and a displacement increasing linearly from zero at L to one at R. How do those two tests constrain the pair?',
    solution:[
      {text:'Rigid translation sees zero total force because the negative and positive regions cancel.', math:'F_L+F_R=192\\int_0^1(3s^2-1)\\,ds=0'},
      {text:'A right-end displacement does more work where the force points right. Its coefficient gives the right nodal force.', math:'F_R=192\\int_0^1 s(3s^2-1)\\,ds=48\\ \\mathrm N'},
      {text:'The left nodal force is −48 N. Translation and right-end motion span the element’s two independent axial displacement shapes.'},
    ],
    check:'For equal and opposite outward end movements of 1 mm each, the pair does 0.096 J of work. Assigning zero to both nodes would lose that work.',
  },
} satisfies Pair
