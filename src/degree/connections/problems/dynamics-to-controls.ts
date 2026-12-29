import type {Pair} from '../types'

export default {
  from:'dynamics', before:'11', to:'controls', after:'02',
  title:'A flywheel runs at constant power',
  setup:'A rigid flywheel turns about a fixed axis with inertia 0.40 kg·m². Angular speed stays positive. All power figures refer to the mechanical shaft.',
  compare:'At fixed motor power, how does a small speed increase affect the available driving torque?',
  reason:'The drive supplies power equal to torque times angular speed. At fixed positive power, a rise in speed reduces driving torque. That local slope belongs in the perturbation equation.',
  recall:{
    kind:'number',
    prompt:'During one ramp the flywheel speeds up from 15 to 25 rad/s. Find the signed net work done on the flywheel by all external torques during the ramp.',
    label:'Net work', unit:'J', value:80, abs:0.05,
    slips:[
      {value:20, feedback:'This treats the change in speed as the speed of a flywheel starting from rest. Subtract the two kinetic energies instead.'},
      {value:125, feedback:'This is the energy at the end. The flywheel already stores energy at the start.'},
    ],
    hint:'Use rotational kinetic energy at both endpoints. The detailed speed history is unnecessary.',
    solution:[
      {text:'Only the fixed-axis rotation stores kinetic energy.', math:'T_i=\\tfrac12(0.40)(15)^2=45\\ \\mathrm J,\\qquad T_f=\\tfrac12(0.40)(25)^2=125\\ \\mathrm J'},
      {text:'Net torque work includes any opposing torques along with the drive.', math:'W_{\\mathrm{net}}=T_f-T_i=80\\ \\mathrm J'},
    ],
    check:'The speed increases, so the kinetic energy rises and the net work must be positive.',
  },
  apply:{
    kind:'number',
    prompt:'In a separate test the motor holds 100 W and the only load is a viscous resisting torque of magnitude 0.25ω N·m for angular speed ω in rad/s. What is the time constant of a small speed perturbation about the positive steady speed with power held fixed?',
    label:'Local time constant', unit:'s', value:0.8, abs:0.002,
    slips:[
      {value:1.6, feedback:'This treats the driving torque as constant. At constant power the motor torque drops as speed rises.'},
      {value:1.25, feedback:'This is the magnitude of the local decay rate in reciprocal seconds. A time constant is its reciprocal.'},
    ],
    hint:'Convert the fixed power to a speed-dependent torque, then find the slope of the net torque at balance.',
    solution:[
      {text:'The torques balance at 20 rad/s.', math:'0.40\\dot\\omega=100/\\omega-0.25\\omega,\\qquad\\omega_0^2=100/0.25'},
      {text:'Drive and load contribute equal negative slopes. The linearized speed equation therefore has one decaying mode.', math:'0.40\\,\\delta\\dot\\omega=(-100/20^2-0.25)\\delta\\omega,\\qquad\\tau=0.40/0.50=0.80\\ \\mathrm s'},
    ],
    check:'A small speed increase reduces drive torque and increases opposing torque. Both changes restore the steady speed.',
  },
} satisfies Pair
