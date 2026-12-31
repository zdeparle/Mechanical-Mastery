import drawings from '../../figures/connections/numerical-to-heat'
import type {Pair} from '../types'

export default {
  drawings,
  from:'numerical', before:'11', to:'heat', after:'06',
  title:'Can a simulated brake block develop a cold spot?',
  setup:'A simulation tracks cooling of a brake test block after heating stops. Time updates use forward Euler. In each test the material properties stay constant and there is no internal heat source.',
  compare:'How can you tell whether the computed temperature drop comes from the time step or the physics?',
  reason:'The unforced scalar model stays above ambient, but the Euler multiplier −0.44 reverses its sign. On the grid, a negative center weight similarly drives 80 °C down to 26 °C, below the 30 °C lower bound. Halving the step restores nonnegative grid weights. The spurious cold spot disappears.',
  recall:{
    kind:'number',
    prompt:'A reduced model evolves temperature excess θ according to dθ/dt = −18θ with time in seconds. Starting at +30.0 K, what signed excess does the simulation return after two steps of 0.0800 s?',
    label:'Computed excess', unit:'ΔK', value:5.808, abs:0.002,
    slips:[
      {value:1.6840428850240117, feedback:'This is the continuous solution at the same time. The question asks what the stated update computes.'},
      {value:-56.4, feedback:'This takes one step twice as long. The second slope must use the updated state.'},
    ],
    hint:'Apply the same amplification factor twice. Track the sign at the intermediate step.',
    solution:[
      {text:'One step multiplies the current excess by a negative factor.', math:'g=1-18(0.0800)=-0.440,\\qquad\\theta_1=30g=-13.20\\ \\mathrm K'},
      {text:'The next step reverses the sign again.', math:'\\theta_2=30g^2=+5.808\\ \\mathrm K'},
    ],
    check:'The magnitude decays because the factor has magnitude below one. The exact unforced solution would stay above zero throughout.',
  },
  apply:{
    kind:'choice',
    prompt:'A one-dimensional grid now uses spacing 1.00 mm, diffusivity 1.00 × 10⁻⁵ m²/s and step 0.0600 s. An interior node starts at 80 °C with neighbors at 30 and 40 °C. All initial and boundary temperatures are at least 30 °C. What center temperature does one explicit centered diffusion update give?',
    options:[
      {text:'53 °C.', feedback:'This gives only half the required change. Each neighbor enters with the full Fourier number.'},
      {text:'26 °C.', feedback:'The old center has a negative weight. Its update overshoots the coldest contributing value.'},
      {text:'35 °C.', feedback:'This is the neighbor mean. It applies when the center weight vanishes, which requires a shorter step.'},
      {text:'50 °C.', feedback:'A simple average of all three values uses a coefficient of one third for each. The step size and diffusivity determine the actual weights.'},
    ],
    correct:1,
    hint:'Use the Fourier number based on one grid spacing. Check the weight multiplying the old center value.',
    solution:[
      {text:'The Fourier number is 0.600. The update gives the old center weight 1 − 2(0.600) = −0.200.', math:'T_i^{n+1}=80+0.600(30-2(80)+40)=26\\ ^\\circ\\mathrm C'},
      {text:'The updated value lies below both neighbors. To retain nonnegative interior weights, the step must be at most 0.0500 s here.'},
    ],
    check:'At 0.0500 s the old center has zero weight and the update gives the neighbor average of 35 °C. Boundary conditions can impose other limits.',
  },
} satisfies Pair
