import drawings from '../../figures/connections/dynamics-to-robotics'
import type {Pair} from '../types'

export default {
  drawings,
  from:'dynamics', before:'06', to:'robotics', after:'06',
  title:'A sealant nozzle rides a horizontal slide',
  setup:'A rotary joint on a horizontal slide carries a rigid 0.30 m arm with a nozzle at the tip. The slide moves along +x for positive speed. The y axis points up and joint angle θ increases counterclockwise from +x. Treat the rates as instantaneous and ignore acceleration limits.',
  compare:'Which two velocity contributions must you compare to tell when the nozzle loses a direction of motion?',
  reason:'Compare the tip velocity from rotation about the moving pivot with the slide velocity. With the arm upright, the rotation gives (−0.30ω, 0) m/s, parallel to the slide. Either actuator can move the nozzle horizontally, but neither can supply vertical speed at that pose.',
  recall:{
    kind:'number',
    prompt:'The tip is (0.18, 0.24) m relative to the moving pivot. The slide travels at +0.20 m/s and the arm turns at +2.0 rad/s. What is the signed absolute tip velocity component along the fixed unit direction (−0.8, 0.6)?',
    label:'Projected velocity', unit:'m/s', value:0.44, abs:0.0005,
    slips:[
      {value:0.6, feedback:'This projects the rotational part alone. The moving pivot also contributes in the specified direction.'},
      {value:-0.16, feedback:'This projects only the slide velocity. The joint adds a tangential component along the requested direction.'},
    ],
    hint:'Rotate the radius vector by a positive quarter turn to obtain the velocity per unit joint rate.',
    solution:[
      {text:'Add the slide velocity and the rotational contribution in the same frame.', math:'\\mathbf v=(0.20,0)+2(-0.24,0.18)=(-0.28,0.36)\\ \\mathrm{m/s}'},
      {text:'Project the full vector onto the supplied unit direction.', math:'v_n=(-0.8)(-0.28)+0.6(0.36)=0.440\\ \\mathrm{m/s}'},
    ],
    check:'Pure rotation contributes +0.60 m/s along that tangent. The positive slide motion opposes part of it.',
  },
  apply:{
    kind:'choice',
    prompt:'With the arm pointing straight up, the nozzle must travel at (+0.30, 0) m/s. The slide speed magnitude is limited to 0.10 m/s and the joint rate magnitude to 0.80 rad/s. Which pair meets the request with the smallest possible joint rate magnitude? Each pair lists slide speed in m/s first and joint rate in rad/s second.',
    options:[
      {text:'(+0.06, −0.80)', feedback:'This reaches the requested velocity but uses all available joint speed. More positive slide motion can ease that demand.'},
      {text:'(+0.10, +2/3)', feedback:'A positive joint rate moves the vertical arm tip left. This pairing moves the nozzle to the left overall.'},
      {text:'(0, −1.00)', feedback:'This gives the desired velocity kinematically, but its joint rate exceeds the specified bound.'},
      {text:'(+0.10, −2/3)', feedback:'The slide supplies as much rightward speed as possible and the clockwise rotation supplies the remainder.'},
    ],
    correct:3,
    hint:'At this pose both columns of the position Jacobian lie along x. Determine the least horizontal motion the joint must supply.',
    solution:[
      {text:'The vertical tip radius makes the joint contribution horizontal. There is no vertical velocity to cancel.', math:'\\begin{bmatrix}v_x\\\\v_y\\end{bmatrix}=\\begin{bmatrix}1&-0.30\\\\0&0\\end{bmatrix}\\begin{bmatrix}\\dot s\\\\\\dot\\theta\\end{bmatrix}'},
      {text:'Using the full positive slide speed leaves 0.20 m/s to the rotary joint.', math:'\\dot\\theta=(0.10-0.30)/0.30=-2/3\\ \\mathrm{rad/s}'},
    ],
    check:'The position Jacobian has rank one here. Horizontal motion remains possible even though vertical motion is lost.',
  },
} satisfies Pair
