import drawings from '../../figures/connections/calc3-to-physics2'
import type {Pair} from '../types'

export default {
  drawings,
  from:'calc3', before:'13', to:'physics2', after:'09',
  title:'What does a pickup coil see across a magnet gap?',
  setup:'A stationary rectangular pickup winding has 120 identical turns in the xy plane. Each spans x = 0 to L = 30 mm and y = 0 to 20 mm. Use +z as the area normal and counterclockwise circulation viewed from +z as positive.',
  compare:'What would a single field probe miss about the voltage induced in the pickup?',
  reason:'The field rate at x = L is +1 T/s, yet the area mean is −2 T/s. Each turn links the full signed flux. Faraday’s minus sign then gives a positive emf around the winding. Extrapolating that one probe reading across the gap would reverse the prediction.',
  recall:{
    kind:'number',
    prompt:'During a static field survey the flux density in millitesla is given below. Find the signed magnetic flux through one turn in microwebers.',
    math:'\\mathbf B=(11,0,-4+15(x/L)^2)\\ \\mathrm{mT}',
    label:'Flux through one turn', unit:'μWb', value:0.6, abs:0.002,
    slips:[
      {value:-0.15, feedback:'A midpoint reading gives −0.25 mT. The spatial profile is curved, so that reading differs from the area mean.'},
      {value:2.1, feedback:'Averaging just the endpoints would work for a linear profile. The field here varies quadratically.'},
      {value:72, feedback:'That counts all the turns in the flux linkage. Report only the flux crossing a single turn.'},
    ],
    hint:'Project the field onto the chosen normal, then integrate along x. The width in y is constant.',
    solution:[
      {text:'The x component runs along the coil face. With u = x/L, average the remaining component over one full interval.', math:'\\overline B_z=\\int_0^1(-4+15u^2)\\,du=1\\ \\mathrm{mT}'},
      {text:'Multiply the signed mean by the area of one turn.', math:'\\Phi=(0.001)(0.030)(0.020)\\ \\mathrm{Wb}=+0.600\\ \\mathrm{\\mu Wb}'},
    ],
    check:'The field reverses within the opening. Negative and positive portions partially cancel even though each has substantial magnitude.',
  },
  apply:{
    kind:'number',
    prompt:'In a different test the normal field changes at the rate shown, uniform in y. Neglect loading and motion. What signed induced emf appears around the full winding at that instant?',
    math:'\\frac{\\partial B_z}{\\partial t}=(-5+6x/L)\\ \\mathrm{T/s}',
    label:'Winding emf', unit:'mV', value:144, abs:0.1,
    slips:[
      {value:-144, feedback:'That is the signed rate of flux linkage. The induced emf has the opposite sign for this circulation convention.'},
      {value:1.2, feedback:'That voltage belongs to one turn. The full winding adds 120 equal contributions.'},
      {value:360, feedback:'That uses the field rate at x = 0 over the entire opening. The rate changes sign near the other edge.'},
    ],
    hint:'Integrate the field rate over the fixed opening. Use Faraday’s sign with the prescribed positive circulation.',
    solution:[
      {text:'The field rate is linear in x. Its endpoint values are −5 and +1 T/s, so its mean is −2 T/s.', math:'\\dot\\Phi=(-2)(0.030)(0.020)=-0.00120\\ \\mathrm{Wb/s}'},
      {text:'Each turn has the same orientation. Sum the induced contributions with the sign opposing the flux change.', math:'\\mathcal E=-120\\dot\\Phi=+0.144\\ \\mathrm V=+144\\ \\mathrm{mV}'},
    ],
    check:'A positive induced current would add field in the +z direction, opposing the negative flux rate.',
  },
} satisfies Pair
