import drawings from '../../figures/connections/graphics-to-manufacture'
import type {Pair} from '../types'

export default {
  drawings,
  from:'graphics', before:'05', to:'manufacture', after:'11',
  title:'Locating a guide plate for a fiber winding head',
  setup:'Two pads at x = 0 and 200 mm establish a rigid plate’s side reference. Both stay in contact. The reference is the straight line through their actual positions. A guide feature lies at x = 300 mm. Use signed transverse offsets from the nominal line, positive toward +y, and neglect other motions.',
  compare:'Why can a small error at a locating pad cause a larger error at the feature?',
  reason:'The guide is another half pad spacing beyond the second support. With the first pad at −10 μm and the second at +10 μm, the reference rises another 10 μm before the guide. The resulting +20 μm error belongs in the inspection allowance.',
  recall:{
    kind:'number',
    prompt:'The first pad is +10 μm from nominal. A probe finds the extended reference at +25 μm at the guide station. What is the signed offset of the second pad?',
    label:'Second pad offset', unit:'μm', value:20, abs:0.01,
    slips:[
      {value:10, feedback:'This is the rise between the pads. Include the first pad’s nonzero location.'},
      {value:16.666666666666668, feedback:'This interpolation starts from zero. The first pad is displaced from that origin.'},
    ],
    hint:'Interpolate from the first pad to the probe. Keep the common translation separate from the change with distance.',
    solution:[
      {text:'The line rises 15 μm over 300 mm. The second pad is two thirds of the way along that baseline.', math:'\\Delta y_2=(25-10)(200/300)=10\\ \\mathrm{\\mu m}'},
      {text:'Add the initial offset.', math:'y_2=10+10=+20\\ \\mathrm{\\mu m}'},
    ],
    check:'The last 100 mm adds another 5 μm to the pad reading, recovering the measured +25 μm.',
  },
  apply:{
    kind:'number',
    prompt:'After a fixture change, either pad can be offset by up to 10 μm in either direction. Indicated feature error equals actual feature error plus the reference offset at the guide plus a probe error bounded by ±6 μm. All error combinations are possible. What is the largest indicated error magnitude that guarantees actual error within ±60 μm?',
    label:'Largest guaranteed indication', unit:'μm', value:34, abs:0, context:'length limit',
    slips:[
      {value:44, feedback:'A 10 μm reference bound would suffice at a pad. Opposite pad errors amplify at the overhanging station.'},
      {value:40, feedback:'This accounts for the full reference error but leaves no allowance for the independent probe bound.'},
    ],
    hint:'Write the reference offset as a weighted sum of both pad offsets. Extrapolation makes one weight negative. Use the signs that maximize the total error.',
    solution:[
      {text:'Let the two pad offsets be a and b. Opposite extremes have the greatest effect at this station.', math:'y(300)=a+1.5(b-a)=-0.5a+1.5b'},
      {text:'The reference can shift 20 μm. The probe can add another 6 μm in the same direction.', math:'|e_{\\rm indicated}|\\le60-(20+6)=34\\ \\mathrm{\\mu m}'},
    ],
    check:'An indication of +34 μm could represent +60 μm actual error if the reference and probe together contribute −26 μm. A larger indication loses that guarantee.',
    limitFeedback:{
      below:'This indication can still leave room for more error. Check the largest value after reserving the full reference and probe allowances.',
      above:'A permitted combination of pad offsets and probe error can put the feature beyond tolerance. Extend the reference all the way to the guide.',
    },
  },
} satisfies Pair
