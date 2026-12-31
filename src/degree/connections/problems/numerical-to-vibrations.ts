import drawings from '../../figures/connections/numerical-to-vibrations'
import type {Pair} from '../types'

export default {
  drawings,
  from:'numerical', before:'08', to:'vibrations', after:'13',
  title:'A diaphragm test rebuilds the driving force',
  setup:'An acoustic diaphragm sensor supplies three signed displacement samples at times −h, 0 and +h with h = 2.00 ms. Each reading can err by up to 0.20 μm in either direction. All sign combinations are possible. Treat timing and model parameters as exact and isolate sample error from truncation.',
  compare:'How could you test whether a proposed force error is attainable with one set of three readings?',
  reason:'The same center reading enters twice. Its inertial coefficient is −2m/h² = −100,000 N/m and its spring coefficient is +100,000 N/m. They cancel exactly. Adding separate worst cases would require the same measurement error to have opposite signs.',
  recall:{
    kind:'number',
    prompt:'A two-point centered difference estimates the velocity at time zero. What is the largest absolute error this estimate can acquire from displacement errors alone?',
    label:'Velocity error bound', unit:'mm/s', value:0.1, abs:0,
    slips:[
      {value:0.2, feedback:'The outer samples are two steps apart. Divide their possible error difference by the full elapsed time.'},
      {value:0.07071067811865477, feedback:'A root-sum-square calculation assumes a statistical model. The largest permitted difference occurs for opposite signs.'},
    ],
    hint:'Choose the two outer sample errors that make their difference largest.',
    solution:[
      {text:'The centered slope uses the full 4.00 ms interval.', math:'\\widehat v_0=(x_+-x_-)/(2h)'},
      {text:'Errors of +0.20 and −0.20 μm change the numerator by 0.40 μm.', math:'|\\delta \\widehat v_0|_{\\max}=0.40\\ \\mathrm{\\mu m}/(4.00\\ \\mathrm{ms})=0.100\\ \\mathrm{mm/s}'},
    ],
    check:'A common offset in both readings cancels. Opposite offsets reinforce each other.',
    context:'specified limit',
    limitFeedback:{
      below:'Test your bound with the two outer readings in error by their full allowances in opposite directions.',
      above:'This would need a larger difference between the two errors than the sensor allows. Recheck the time between the outer readings.',
    },
  },
  apply:{
    kind:'choice',
    prompt:'The undamped model has mass 0.20 kg and stiffness 100 000 N/m. The analyst estimates the external force at zero by the formula below. What is the tightest bound on the absolute force error from the three displacement readings?',
    math:'\\widehat F=m\\frac{x_--2x_0+x_+}{h^2}+kx_0',
    options:[
      {text:'0.040 N', feedback:'This counts the acceleration error by itself. The same center reading also enters the spring term.'},
      {text:'0.060 N', feedback:'The separate bounds for acceleration and spring force cannot both act in the same direction here.'},
      {text:'0.020 N', feedback:'The two coefficients of the center error cancel. The outer errors can reinforce each other.'},
      {text:'0.010 N', feedback:'This allows just one outer sample to deviate. Both can attain the bound with the same sign.'},
    ],
    correct:2,
    hint:'Group the error by its original sample. A repeated reading has only one error, even when it enters two terms.',
    solution:[
      {text:'The coefficient m/h² is 50 000 N/m. The center coefficient is zero.', math:'\\delta\\widehat F=\\frac m{h^2}(e_-+e_+)+\\left(k-\\frac{2m}{h^2}\\right)e_0'},
      {text:'The two outer errors can have the same sign and reach their full size.', math:'|\\delta\\widehat F|_{\\max}=2(50000)(0.20\\times10^{-6})=0.020\\ \\mathrm N'},
    ],
    check:'Changing the sampling interval would generally restore sensitivity to the center reading.',
  },
} satisfies Pair
