import drawings from '../../figures/connections/calc2-to-calc3'
import type {Pair} from '../types'

export default {
  drawings,
  from:'calc2', before:'08', to:'calc3', after:'03',
  title:'A probe scans a drum',
  setup:'A probe circles a vertical drum at radius 0.240 m. Its angle from a fixed mark is θ = 3t − t² radians for 0 ≤ t ≤ 2, with t entered in seconds.',
  compare:'At 1.50 s in the new scan, how do the velocity and acceleration together account for the curvature of the path?',
  reason:'The angular velocity vanishes for an instant, but the axial velocity does not. The tangential acceleration on the drum is then perpendicular to the axial motion, so the path curves.',
  recall:{
    kind:'number',
    prompt:'During a level scan, how far does the probe travel along its arc between t = 1 s and t = 2 s?',
    label:'Distance traveled', unit:'m', value:0.12, abs:0.0003,
    slips:[
      {value:0, feedback:'The two endpoints coincide. Split the travel wherever the direction changes.'},
      {value:0.06, feedback:'This counts one leg of the scan. Include the trip back to the starting angle.'},
    ],
    hint:'Which value of t makes the angular rate change sign?',
    solution:[
      {text:'The angular rate is positive until 1.50 s and negative afterward.', math:'\\dot\\theta=3-2t,\\qquad\\theta(1)=2,\\quad\\theta(1.5)=2.25,\\quad\\theta(2)=2'},
      {text:'Each leg covers 0.25 rad. Add their lengths.', math:'s=0.240(0.25+0.25)=0.120\\ \\mathrm m'},
    ],
    check:'The speed falls linearly from 0.240 m/s to zero and returns to 0.240 m/s. Its average over the second is 0.120 m/s.',
  },
  apply:{
    kind:'number',
    prompt:'A new scan adds a constant downward speed of 0.400 m/s to the same angular program. Find the local radius of curvature of the three-dimensional path at t = 1.50 s.',
    label:'Spatial radius of curvature', unit:'m', value:0.3333333333333334, abs:0.0005,
    slips:[
      {value:0.24, feedback:'This is the radius of the horizontal projection. Evaluate the direction of the actual velocity at the stated time.'},
      {value:0, feedback:'The probe still travels vertically. Its spatial speed is nonzero even with zero angular speed.'},
    ],
    hint:'At this instant, compare the direction of the velocity with the direction of the acceleration.',
    solution:[
      {text:'At 1.50 s the angular speed vanishes but the angular acceleration is −2 rad/s². The velocity is vertical. The horizontal acceleration lies tangent to the circular track.', math:'v=0.400\\ \\mathrm{m/s},\\qquad |a|=0.240(2)=0.480\\ \\mathrm{m/s^2}'},
      {text:'That acceleration is perpendicular to the spatial velocity, so it is entirely normal to the path.', math:'\\rho=\\frac{v^2}{a_n}=\\frac{0.400^2}{0.480}\\ \\mathrm m\\simeq0.3333\\ \\mathrm m'},
    ],
    check:'Doubling the downward speed at the same instant would quadruple this radius without changing the drum.',
  },
} satisfies Pair
