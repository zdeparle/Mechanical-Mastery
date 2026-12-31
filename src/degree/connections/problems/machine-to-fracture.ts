import drawings from '../../figures/connections/machine-to-fracture'
import type {Pair} from '../types'

export default {
  drawings,
  from:'machine', before:'06', to:'fracture', after:'02',
  title:'Reconstructing the load on a sieve cover bolt',
  setup:'A teaching model of a sieve cover has one centrally loaded bolt. An external separating force P increases bolt tension by CP while the interface stays closed. The faces carry compression only. Once open, the bolt alone carries P. Neglect prying, inertia and bending.',
  compare:'Why does the instant the joint opens matter to the stress you infer from the load record?',
  reason:'While the faces touch, the bolt gains only 0.25 kN per added kilonewton in the elastic test. After opening, every added kilonewton goes into the bolt. The observed open joint therefore calls for the full external peak divided by the remaining ligament area.',
  recall:{
    kind:'number',
    prompt:'An elastic test cycle runs from 4 to 14 kN in external force. Retained preload is 8 kN and C = 0.25. What is the alternating bolt force, defined as half its peak-to-peak range?',
    label:'Alternating bolt force', unit:'kN', value:2.5, abs:0.002,
    slips:[
      {value:1.25, feedback:'This applies the closed-interface slope to the whole range. Above opening the bolt takes each additional unit of force.'},
      {value:5, feedback:'This is the full range of bolt force. The alternating component is half the range.'},
    ],
    hint:'Find the load that removes the initial compression. Check each endpoint against that transition before taking a difference.',
    solution:[
      {text:'Compression falls by 0.75P. The interface opens partway through the cycle.', math:'P_{\\rm open}=8/0.75=10.67\\ \\mathrm{kN}'},
      {text:'The low point is closed and the high point is open. Bolt tension therefore ranges from 9 to 14 kN.', math:'F_a=\\tfrac12[14-(8+0.25(4))]=2.50\\ \\mathrm{kN}'},
    ],
    check:'At the transition, 8 + 0.25P and P have equal values. Continuing the shallow branch past that point would require the interface to carry tension.',
  },
  apply:{
    kind:'number',
    prompt:'For a separate simulated incident the faces were observed to open before the peak and stay open through it. A symmetric defect left a centered tensile ligament of area between 40 and 44 mm². Assume uniform axial loading. In this model, what is the least external peak force that gives an average ligament stress of at least 350 MPa for every admissible area?',
    label:'Peak force for every area', unit:'kN', value:15.4, abs:0,
    slips:[
      {value:14, feedback:'This would reach the threshold only at the smallest admissible area. A larger ligament carries the same load at lower stress.'},
      {value:14.7, feedback:'The midpoint area gives this force. The reconstruction requires a bound over the whole interval.'},
    ],
    hint:'With the interface open, find which possible area gives the smallest stress at the same applied force.',
    solution:[
      {text:'The open interface leaves the full external peak on the bolt. The largest remaining area produces the lowest nominal stress.', math:'\\sigma_{\\min}=\\frac{P_{\\rm peak}}{44\\ \\mathrm{mm^2}}'},
      {text:'Requiring even this stress to reach 350 N/mm² fixes the threshold.', math:'P_{\\min}=350(44)=15\\,400\\ \\mathrm N=15.4\\ \\mathrm{kN}'},
    ],
    check:'At least 15.4 kN is required for every allowed area to reach 350 MPa. At 40 mm² this force gives 385 MPa. This nominal stress comparison cannot establish how the defect began or when the ligament formed.',
    context:'specified limit',
    limitFeedback:{
      below:'Some allowed ligament area would still have too little average stress. Check which area gives the lowest stress at a fixed tensile load.',
      above:'This load can reach the specified stress for every area, but a smaller load may do so too. Recheck equality at the controlling area.',
    },
  },
} satisfies Pair
