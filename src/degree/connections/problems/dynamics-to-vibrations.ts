import drawings from '../../figures/connections/dynamics-to-vibrations'
import type {Pair} from '../types'

export default {
  drawings,
  from:'dynamics', before:'13', to:'vibrations', after:'01',
  title:'A crimp press rests at dead center',
  setup:'A horizontal press converts crank rotation θ in radians to slider travel x = a(1 − cos θ), with a = 25 mm. The slider and links have negligible mass. Assume ideal constraints and no friction. Count motor torque as positive when it acts toward increasing θ.',
  compare:'How does the relation between slider force and crank torque change as the press approaches dead center?',
  reason:'At dead center the spring has no moment arm. A small crank rotation creates an arm proportional to that rotation, so even the preload supplies a restoring torque to first order.',
  recall:{
    kind:'number',
    prompt:'A constant force of 360 N acts on the slider toward decreasing x. At θ = 30°, what signed motor torque holds the mechanism still?',
    label:'Holding torque', unit:'N·m', value:4.5, abs:0.005,
    slips:[
      {value:-4.5, feedback:'This is the torque exerted by the load. The motor balances it.'},
      {value:9, feedback:'The full crank radius is the velocity ratio at 90°. The slider moves more slowly here.'},
    ],
    hint:'For an allowed rotation δθ, write the slider travel δx and balance the two virtual works.',
    solution:[
      {text:'The slider moves 0.0125 m per radian at this angle.', math:'\\delta x=a\\sin\\theta\\,\\delta\\theta'},
      {text:'The motor must do positive work in a positive virtual rotation.', math:'T\\,\\delta\\theta-360\\,\\delta x=0,\\qquad T=360(0.025)\\sin 30^\\circ=4.50\\ \\mathrm{N\\,m}'},
    ],
    check:'At dead center the slider would have zero first-order travel and the required holding torque would vanish.',
  },
  apply:{
    kind:'number',
    prompt:'In the return mechanism the only slider force is −(200 + 3000x) N, with x in meters. The motor is unpowered and the crank inertia is 0.080 kg·m². What is the angular frequency of small free oscillations about θ = 0?',
    label:'Natural angular frequency', unit:'rad/s', value:7.905694150420948, abs:0.005,
    slips:[
      {value:0, feedback:'Although the slider has zero velocity ratio at zero angle, the preload acts through a ratio that changes with angle.'},
      {value:4.841229182759271, feedback:'This would use a constant displacement ratio of 25 mm per radian. At this equilibrium the motion ratio vanishes.'},
    ],
    hint:'Form the spring torque as a function of angle before taking its slope at zero.',
    solution:[
      {text:'The spring opposes slider extension. Its torque includes the changing geometric factor.', math:'Q(\\theta)=-[200+3000a(1-\\cos\\theta)]a\\sin\\theta'},
      {text:'Only the preload multiplies a term linear in θ. The restoring stiffness is 5 N·m per radian.', math:'Q\'(0)=-200a,\\qquad\\omega_n=\\sqrt{5/0.080}\\simeq7.906\\ \\mathrm{rad/s}'},
    ],
    check:'Near dead center the additional extension varies as θ². The 3000 N/m term first changes the torque at cubic order.',
  },
} satisfies Pair
