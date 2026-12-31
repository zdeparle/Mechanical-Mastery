import drawings from '../../figures/connections/machine-to-capstone1'
import type {Pair} from '../types'

export default {
  drawings,
  from:'machine', before:'12', to:'capstone1', after:'08',
  title:'Placing the scale on a microscope carriage',
  setup:'A microscope carriage rides on two supports mounted on a common flat base. Work in the vertical plane of pitch. A scale reads vertical motion along a line parallel to the probing direction. The sample can lie horizontally away from that line. The project limits the absolute vertical positioning error at the sample.',
  compare:'Why does the separation between the scale and the sample belong in the error budget?',
  reason:'Pitch rotates the line between scale and sample. At 0.35 mrad each millimeter of separation adds up to 0.35 μm of vertical error, even if the scale reads perfectly. At 80 mm this consumes all 28 μm left after the scale and probe allowances.',
  recall:{
    kind:'choice',
    prompt:'The two support stacks contain the same base thickness term with error ±30 μm. Additional left and right spacer errors are bounded by ±8 and ±12 μm. Nominal support heights are equal. With any spacer error combination possible, what bound on the absolute support height difference is tight?',
    options:[
      {text:'20 μm', feedback:'The common base contribution cancels. Opposite spacer errors give the largest relative step.'},
      {text:'80 μm', feedback:'This would require the same base term to take two opposite values in one assembly.'},
      {text:'50 μm', feedback:'Counting the base uncertainty once leaves a spurious contribution to a difference between two heights on that same base.'},
      {text:'4 μm', feedback:'This uses the two positive spacer extremes together. The largest step occurs when their signs oppose.'},
    ],
    correct:0,
    hint:'Write each support height with a common base term. Subtract the two heights before choosing extreme signs.',
    solution:[
      {text:'The base adds exactly the same amount to each height. Only the two spacer deviations remain.', math:'(b+e_R)-(b+e_L)=e_R-e_L'},
      {text:'The largest separation occurs with opposite spacer errors.', math:'\\max|e_R-e_L|=12+8=20\\ \\mathrm{\\mu m}'},
    ],
    check:'The combination +12 μm on the right and −8 μm on the left attains the bound for any base thickness.',
  },
  apply:{
    kind:'number',
    prompt:'A loaded-carriage test bounds total pitch by ±0.35 mrad. Vertical error on the scale line is bounded by ±15 μm and a separate probe error by ±9 μm. The three contributions can combine with either sign. Treat the first-order small-angle model as exact for this calculation. What is the largest horizontal distance from the scale line to the sample that keeps the worst-case vertical error at or below 52 μm?',
    label:'Maximum offset', unit:'mm', value:80, abs:0,
    slips:[
      {value:148.57142857142858, feedback:'This spends the entire allowance on pitch. The scale and probe contributions can both add to that displacement.'},
      {value:105.71428571428572, feedback:'This allows for the scale error but omits the separate probe error.'},
    ],
    hint:'Reserve enough of the allowance for the two direct errors. Each millimeter of horizontal offset converts one milliradian of pitch into one micrometer of vertical error.',
    solution:[
      {text:'The two direct contributions can add to 24 μm, leaving 28 μm for rotation.', math:'|e_{\\rm tilt}|\\le52-15-9=28\\ \\mathrm{\\mu m}'},
      {text:'Divide the available motion by the largest permitted pitch.', math:'d_{\\max}=\\frac{28\\times10^{-6}}{0.35\\times10^{-3}}=0.080\\ \\mathrm m'},
    ],
    check:'At 80 mm all three terms can sum to exactly 52 μm. Any larger offset allows a combination outside the stated bound.',
    context:'length limit',
    limitFeedback:{
      below:'A shorter nonnegative offset can leave room for more travel. Recheck the largest spacing after the scale and probe allowances.',
      above:'At this separation the pitch contribution can push the sample beyond the limit. Check the milliradian conversion and both direct errors.',
    },
  },
} satisfies Pair
