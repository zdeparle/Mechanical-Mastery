import type {Pair} from '../types'

export default {
  from:'diffeq', before:'02', to:'dynamics', after:'04',
  title:'A film shuttle reaches its power limit',
  setup:'A 5.00 kg film shuttle moves horizontally at positive speed v. Its only resistance is 20v newtons opposite the motion, with v entered in m/s. Ignore rotating inertia.',
  compare:'How does the motor’s power limit enter the time integral for the shuttle?',
  reason:'At positive speed v the motor gives 180/v newtons of thrust. Subtracting 20v newtons of drag gives dt = 5v dv/(180 − 20v²) in SI units. The integral diverges as v approaches 3 m/s from below, so the shuttle keeps gaining speed without reaching 3 m/s in finite time.',
  recall:{
    kind:'number',
    prompt:'With the drive off, how long does the speed take to fall from 3.00 to 1.50 m/s?',
    label:'Coast time', unit:'s', value:0.17328679513998632, abs:0.0003,
    slips:[
      {value:0.125, feedback:'This holds resistance at its initial value as the shuttle slows.'},
      {value:0.25, feedback:'One time constant reduces speed to 1/e of its initial value. The target fraction is one half.'},
    ],
    hint:'Separate dv/v from dt and keep both speed limits in the logarithm.',
    solution:[
      {text:'The resisting force causes exponential decay while the speed is positive.', math:'5\\dot v=-20v,\\qquad\\int_3^{1.5}\\frac{dv}{v}=-4t'},
      {text:'The logarithm is negative and the elapsed time is positive.', math:'t=\\frac{\\ln2}{4}\\ \\mathrm s\\simeq0.1733\\ \\mathrm s'},
    ],
    check:'The deceleration magnitude falls from 12 to 6 m/s². The time lies between 0.125 and 0.250 s.',
  },
  apply:{
    kind:'number',
    prompt:'A new pass starts at 2.00 m/s. The motor delivers constant mechanical power of 180 W to the shuttle. What speed does it reach after 0.250 s under the same resistance law?',
    label:'Final speed', unit:'m/s', value:2.8850170855329327, abs:0.002,
    slips:[
      {value:4.69041575982343, feedback:'This assigns all 45 J of motor work to kinetic energy. Resistance also absorbs power.'},
      {value:3, feedback:'This is the steady speed where motor and resistive power balance. The finite run starts and stays below it.'},
    ],
    hint:'Write the kinetic energy rate and use squared speed as the unknown.',
    solution:[
      {text:'The resistive power is 20v². Substituting w = v² gives a separable equation.', math:'\\tfrac52\\dot w=180-20w,\\qquad\\frac{dw}{9-w}=8\\,dt,\\quad w(0)=4'},
      {text:'The squared speed relaxes toward 9. Evaluate at the specified time and take the positive root.', math:'w=9-5e^{-8t},\\qquad v(0.250)=\\sqrt{9-5e^{-2}}\\simeq2.885\\ \\mathrm{m/s}'},
    ],
    check:'The final speed is between its starting value and the 3 m/s power-balance speed. Kinetic energy gains less than the motor work.',
  },
} satisfies Pair
