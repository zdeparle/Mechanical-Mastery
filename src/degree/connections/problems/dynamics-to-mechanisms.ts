import drawings from '../../figures/connections/dynamics-to-mechanisms'
import type {Pair} from '../types'

export default {
  drawings,
  from:'dynamics', before:'01', to:'mechanisms', after:'03',
  title:'Power flow in a packaging ram',
  setup:'A slider-crank moves a 4.00 kg ram horizontally, positive to the right. At the pose of interest the crank pin lies to the left of the ram pin. A local fit for ram displacement in meters is x = x₀ + 0.025u − 0.009u² through second order, where u is crank angle in radians from that pose. Use ideal joints and a massless rod.',
  compare:'At a given crank position, what determines whether the rod pushes the ram or pulls it?',
  reason:'At 30 rad/s the ram still travels right at 0.75 m/s, yet its path requires 64.8 N to the left. The package supplies just 45 N. The rod must pull left for the remaining 19.8 N. At this pose a different speed or angular acceleration could change the required force enough to reverse the rod load.',
  recall:{
    kind:'number',
    prompt:'At u = 0 the crank speed is +20 rad/s and angular acceleration is +400 rad/s². Find the signed ram acceleration at that instant.',
    label:'Ram acceleration', unit:'m/s²', value:2.8, abs:0.005,
    slips:[
      {value:10, feedback:'This term describes the changing crank speed. The displacement ratio changes as the crank rotates, too.'},
      {value:6.4, feedback:'The quadratic coefficient is half the second derivative. Differentiate u² twice before multiplying by speed squared.'},
    ],
    hint:'Differentiate the angle-dependent position twice with respect to time. Both the crank speed and the local displacement per radian can change.',
    solution:[
      {text:'The local velocity ratio and its derivative follow from the linear and quadratic terms.', math:'x\'(0)=0.025,\\qquad x\'\'(0)=-0.018'},
      {text:'The geometry contributes a leftward acceleration while the changing speed contributes a rightward one.', math:'\\ddot x=x\'\'\\dot u^2+x\'\\ddot u=-0.018(20)^2+0.025(400)=+2.80\\ \\mathrm{m/s^2}'},
    ],
    check:'At this speed, holding the crank speed constant would leave only the −7.2 m/s² geometric contribution.',
  },
  apply:{
    kind:'choice',
    prompt:'At the same pose the crank now turns at a constant +30 rad/s. A package pushes the ram left with 45 N. Neglect crank inertia, friction and other horizontal loads. Which rod state and signed drive torque on the crank maintain this motion? Positive torque acts in the direction of rotation.',
    options:[
      {text:'Compression and +0.495 N·m', feedback:'A rightward rod push would reduce the leftward deceleration. The ram needs more leftward force than the package supplies.'},
      {text:'Compression and −0.495 N·m', feedback:'The torque sign fits. A compressed rod on this branch would push the ram away from the crank pin, toward the right.'},
      {text:'Tension and +0.495 N·m', feedback:'A leftward rod force on a rightward-moving ram extracts power. The drive must absorb it at constant crank speed.'},
      {text:'Tension and −0.495 N·m', feedback:'The rod adds to the leftward load. The slowing ram supplies mechanical power back to the drive at this instant.'},
    ],
    correct:3,
    hint:'Find the net force demanded by the curved displacement law. Subtract the package force before using the local motion ratio for torque.',
    solution:[
      {text:'At constant crank speed the ram acceleration is 16.2 m/s² leftward. Let Rₓ be the horizontal component of the rod force on the ram. It must supply the part of the leftward force that the package cannot.', math:'R_x-45=4(-16.2)\\quad\\Rightarrow\\quad R_x=-19.8\\ \\mathrm N'},
      {text:'The rod pulls the ram toward the crank pin, so it is in tension. Only its horizontal component does work on the ram. Multiplying that component by the ram travel per radian gives the drive torque.', math:'T=(-19.8)(0.025)=-0.495\\ \\mathrm{N\\,m}'},
    ],
    check:'The ram moves right at 0.75 m/s while losing kinetic energy at 48.6 W. The package receives 33.75 W and the drive absorbs the remaining 14.85 W.',
  },
} satisfies Pair
