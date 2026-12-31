import drawings from '../../figures/connections/numerical-to-aero'
import type {Pair} from '../types'

export default {
  drawings,
  from:'numerical', before:'09', to:'aero', after:'03',
  title:'Can a hinge torque recover a missing pressure tap?',
  setup:'A thin movable flap has chord 0.400 m and span 0.600 m. Approximate the upward pressure jump, lower minus upper, by one quadratic in fractional chord ξ measured aft from the leading edge. The load is uniform along the span. Ignore shear and weight.',
  compare:'How does the hinge location change the weight you give each pressure reading?',
  reason:'Keep the force quadrature weights 1, 4 and 1. For hinge torque, multiply each by its signed arm in chord lengths, +0.25, −0.25 and −0.75 respectively. A positive jump at the first tap turns the nose up. The same jump at either later tap turns it down.',
  recall:{
    kind:'number',
    prompt:'A calibration survey gives pressure jumps of +36, +84 and −12 Pa at ξ = 0, 0.5 and 1 respectively. What is the signed total normal force on the flap?',
    label:'Normal force', unit:'N', value:14.4, abs:0.01,
    slips:[
      {value:11.52, feedback:'Linear segments between the readings miss the curvature of the prescribed fit.'},
      {value:20.16, feedback:'The center pressure is larger than the average. Use all three readings.'},
      {value:60, feedback:'That is the mean pressure in pascals. Multiply by the area in square meters.'},
    ],
    hint:'The three samples are equally spaced. Select a quadrature rule exact for the stated quadratic and restore the physical area.',
    solution:[
      {text:'Over the unit interval Simpson’s rule gives the mean pressure jump.', math:'\\overline{\\Delta p}=\\frac{36+4(84)-12}{6}=60\\ \\mathrm{Pa}'},
      {text:'The total force is 60 Pa times 0.400 × 0.600 m², or +14.4 N.'},
    ],
    check:'A pressure of 84 Pa over the entire face would give 20.16 N. Both ends carry less pressure than the middle.',
  },
  apply:{
    kind:'number',
    prompt:'In another static run, the leading and trailing taps give +100 and −30 Pa. The tap at ξ = 0.50 fails. A hinge at ξ = 0.25 requires +1.040 N·m of actuator torque to hold the flap. Positive torque is nose up, as produced by upward force ahead of the hinge. No other torque acts. What pressure jump belongs at the middle tap?',
    label:'Middle pressure jump', unit:'Pa', value:112.5, abs:0.05,
    slips:[
      {value:-17.5, feedback:'That makes the pressure torque reinforce the actuator. Static balance requires opposite signs.'},
      {value:450, feedback:'This drops the central quadrature weight. A cubic moment distribution still uses the full Simpson weight there.'},
      {value:67.5, feedback:'The negative trailing pressure acts behind the hinge. Two negative factors give a positive nose-up contribution.'},
    ],
    hint:'Multiply each pressure by the signed distance ahead of the hinge. The moment integrand is cubic and the actuator opposes the total pressure moment.',
    solution:[
      {text:'Let p be the missing pressure in pascals. One chord factor converts dξ to physical length and another converts the lever arm. Apply Simpson’s rule to the moment integrand.', math:'M_p=\\frac{0.600(0.400)^2}{6}[0.25(100)+4(-0.25)p+(-0.75)(-30)]'},
      {text:'The pressure moment must cancel the actuator torque.', math:'0.016(47.5-p)=-1.040,\\qquad p=112.5\\ \\mathrm{Pa}'},
    ],
    check:'Both end contributions turn the nose up. The larger upward load behind the hinge must supply enough nose-down torque to offset them and the actuator.',
  },
} satisfies Pair
