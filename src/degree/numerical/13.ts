import figures from '../figures/numerical/13'
import type { Week } from '../types'

export default {
  figures,
  id: '13',
  title: 'Diffusion and conservation on a grid',

  question:
    'An insulated plate simulation conserves energy exactly but predicts a cold cell below every initial temperature. Can both observations be true, and how would you decide whether to trust the update?',
  goals: [
    'Derive a conservative spatial model using shared face fluxes and control-volume storage.',
    'Obtain explicit positivity and stability restrictions for diffusion.',
    'Compare implicit and explicit time updates against energy balances and a known decay mode.',
  ],
  needs: [
    'Apply Fourier conduction along one coordinate.',
    'Form a finite-difference stencil and check linear amplification factors.',
  ],
  sections: [
    {
      title: 'Give every internal face one heat rate',
      steps: [
        {
          text: 'Divide a uniform bar into cells of length Δx and cross-sectional area A. Treat each cell as one average temperature Tᵢ. With constant density ρ and specific heat c, the cell heat capacity is C = ρcAΔx in J/K.',
        },
        {
          text: 'In one dimension a positive temperature gradient drives heat to the left. For positive conductivity k, Fourier’s law gives heat rate −kA times that gradient. Across a uniform segment of length ℓ with no internal source and a linear temperature profile, divide the temperature drop by the thermal resistance.',
          math: String.raw`Q=\frac{T_{\rm left}-T_{\rm right}}{R},\qquad R=\frac{\ell}{kA}\quad\text{in K/W}`,
        },
        {
          text: 'Two half-cells meeting at an ideal interface carry the same instantaneous conductive rate in the discrete model. Their drops add. Resistances 0.08 and 0.12 K/W in series with a 6 K total drop give 30 W and separate drops of 2.4 and 3.6 K. This also works when the two conductivities differ.',
        },
        {
          text: 'Take heat rate positive to the right. At a shared interior face approximate conduction with a conductance G = kA/Δx and the neighboring center temperatures. Use the same face rate with opposite signs in the two balances.',
          math: String.raw`Q_{i+1/2}=G(T_i-T_{i+1}),\quad C\dot T_i=Q_{i-1/2}-Q_{i+1/2}+P_i`,
        },
        {
          text: 'Here Pᵢ is net heat added inside the cell in W. At an insulated face set the rate to zero. For a specified temperature at an end face, the center-to-boundary distance is Δx/2, so the corresponding conductance is 2G.',
        },
        {
          text: 'Sum the balances. All internal face rates cancel. With insulated ends and zero sources the total energy relative to a reference, ΣCᵢ(Tᵢ − Tref), must stay fixed even for unequal capacities. An ordinary average works only for equal capacities.',
        },
      ],
    },
    {
      title: 'Check the weights of an explicit update',
      steps: [
        {
          text: 'Discretizing space first gives a coupled system of time-dependent equations, called the method of lines. Apply forward Euler to a source-free uniform interior cell. With diffusivity α = k/(ρc), the update is a weighted average when all three coefficients are nonnegative.',
          math: String.raw`T_i^+=(1-2r)T_i+rT_{i-1}+rT_{i+1},\qquad r=\frac{\alpha\,\Delta t}{\Delta x^2}=\frac{G\Delta t}{C}`,
        },
        {
          text: 'For r ≤ 1/2 an interior cell cannot leave the range of its old neighbors and itself. An insulated end cell has one conducting neighbor and retains weight 1 − r, so that row alone allows r up to 1. The tightest row sets the limit for the whole grid. A cell next to a fixed-temperature face has total outgoing conductance 3G when its other face has conductance G. That row needs r ≤ 1/3 for nonnegative weights.',
        },
        {
          text: 'On a uniform periodic grid, insert a mode exp(i j θ) at cell index j. Neighboring contributions add to 2cos θ times the current mode. For an even number of periodic cells the alternating mode θ = π is present and gives the sharp explicit stability limit. With an odd number of cells the same bound is sufficient, since the highest represented frequency lies below π.',
          math: String.raw`R(\theta)=1-4r\sin^2(\theta/2),\qquad |R(\pi)|\le1\ \Longleftrightarrow\ 0\le r\le\tfrac12`,
        },
        {
          text: 'At r = 1/2 a representable alternating mode flips without decay. In two independent spatial directions, the uniform interior center coefficient becomes 1 − 2rₓ − 2rᵧ. Refining all spatial distances by two demands roughly four times as many explicit steps for the same duration.',
        },
      ],
    },
    {
      title: 'Separate storage, damping and accuracy',
      steps: [
        {
          text: 'Backward Euler uses all new-time fluxes. Rearranging gives a tridiagonal linear system for a uniform one-dimensional bar. The diagonal and adjacent terms below describe an interior equation with no sources.',
          math: String.raw`-rT_{i-1}^++(1+2r)T_i^+-rT_{i+1}^+=T_i`,
        },
        {
          text: 'A single cell with capacity 12 J/K exchanges heat only with a fixed wall through 3 W/K. Subtract the wall temperature to obtain an excess θ. The wall term then disappears from the right side. The decay time is 4 s.',
          math: String.raw`12\dot\theta=-3\theta,\qquad \theta(4)=e^{-1}\theta(0)`,
        },
        {
          text: 'Over one 4 s step, forward Euler predicts zero excess and backward Euler predicts half the initial excess. The continuous cell model retains about 36.8%. The three results use the same spatial model. Their disagreement isolates the time update.',
        },
        {
          text: 'For standard linear diffusion the implicit method damps every decaying spatial mode for any positive time step. Large steps can still produce inaccurate temperatures and heat rates. Measure response error separately from total energy drift.',
        },
        {
          text: 'Predict one explicit step for four insulated cells with equal capacities. Trace how the rate across each internal face changes the two adjacent entries.',
          program: {
            source: `old = [0, 8, 4, 0]
new = old.copy()
for i in range(len(old)-1):
    transfer = .25*(old[i]-old[i+1])
    new[i] -= transfer
    new[i+1] += transfer
print(new, sum(new))`,
            output: '[2.0, 5.0, 4.0, 1.0] 12.0',
            explain:
              'Each transfer is evaluated using only old temperatures and added with opposite signs. The sum of the four values is preserved for equal capacities.',
          },
        },
        {
          text: 'If the model also loses heat through a conductance H to a fixed environment, explicit Euler adds HΔt/C to the ambient weight and subtracts it from the cell’s own weight. Inspect the full row when calculating a positivity limit.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Calculate the cost of spatial refinement',
      prompt:
        'A uniform insulated bar has α = 1.2 × 10⁻⁵ m²/s and cell width 3 mm. Select Δt for r = 0.4 and reassess after halving the width.',
      steps: [
        { text: 'Use meters throughout. The step is 0.4·0.003²/(1.2 × 10⁻⁵) = 0.30 s.' },
        {
          text: 'The refined spacing gives 0.075 s. In one dimension there are roughly twice as many cells and four times as many updates per cell over the same physical time.',
        },
      ],
      check:
        'A fixed-duration explicit run costs about eight times as many cell updates if each update costs the same.',
    },
    {
      title: 'Balance unequal heat capacities',
      prompt:
        'Two insulated cells have capacities 10 and 30 J/K. The hotter first cell starts at 80 °C and the second at 20 °C. Conductance is 2 W/K. Take a 1 s explicit step.',
      steps: [
        {
          text: 'The initial heat rate from first to second is 2·60 = 120 W. A forward step transfers 120 J.',
        },
        {
          text: 'The respective changes are −120/10 = −12 K and +120/30 = +4 K. The new temperatures are 68 and 24 °C.',
        },
      ],
      check:
        'The capacity-weighted mean is 35 °C before and after the update. The ordinary mean changes from 50 to 46 °C.',
    },
    {
      title: 'Add a surface loss inside a cell',
      prompt:
        'An interior cell has C = 20 J/K, two neighbor conductances of 4 W/K each and an ambient conductance of 2 W/K. Find the largest explicit step keeping all temperature weights nonnegative.',
      steps: [
        {
          text: 'The cell’s own coefficient is 1 − (4 + 4 + 2)Δt/20. Require it to be at least zero. The limit is 2 s.',
        },
        {
          text: 'At this limit the neighbor weights are 0.4 each and the ambient weight is 0.2. The old center carries zero weight.',
        },
      ],
      check: 'Ignoring ambient loss would give 2.5 s, at which the full center coefficient would be −0.25.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Diffusion ratio',
      unit: '',
      value: 0.2,
      abs: 0.0005,
      slips: [
        { value: 0.0000002, feedback: 'Convert millimeters to meters before squaring the cell width.' },
      ],
      prompt: 'A uniform interior cell has α = 8 × 10⁻⁶ m²/s, width 2 mm and Δt = 0.10 s. Compute r.',
      hint: 'The denominator is the square of 0.002 m.',
      solution: [{ text: 'The ratio is 8 × 10⁻⁶·0.10/(0.002)² = 0.2.' }],
      check: 'The center weight 1 − 2r is 0.6.',
    },
    {
      kind: 'choice',
      prompt:
        'The total energy in a source-free insulated explicit model is unchanged. A cell falls below the lowest initial temperature. What should be checked first?',
      hint: 'Check a local row as well as the sum of all rows.',
      options: [
        {
          text: 'Whether the final total is rounded to fewer digits.',
          feedback: 'A local violation can occur even when the energy balance is exact.',
        },
        {
          text: 'Whether the time step lets a cell lose more energy than it can release before it reaches the old minimum.',
          feedback:
            'An oversized step can give a negative weight to the initial cell temperature. The sum of the fluxes can still balance.',
        },
        {
          text: 'Whether the temperature origin should be changed to kelvins.',
          feedback: 'Adding a constant does not remove an undershoot below the initial minimum.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Inspect outgoing conductance times the step relative to storage, including boundary terms. Repeat at smaller steps and verify face signs.',
        },
      ],
      check:
        'In a three-cell example with a single hot center, r above one half immediately creates a negative center excess.',
    },
    {
      kind: 'number',
      label: 'Updated temperature',
      unit: '°C',
      value: 48,
      abs: 0.005,
      slips: [
        {
          value: 18,
          feedback:
            'Those are the two neighbor contributions alone. The original center temperature also enters with weight 1 − 2r.',
        },
      ],
      prompt:
        'On a different mesh, a cell at 60 °C has neighbors at 28 and 44 °C. The two faces have equal conductance and there is no heat source. Find the cell temperature after one explicit diffusion step with r = 0.25.',
      hint: 'Add r times the two signed neighbor-minus-center differences.',
      solution: [{ text: 'The change is 0.25[(28 − 60) + (44 − 60)] = −12 K. The new value is 48 °C.' }],
      check: 'It lies between the smallest and largest old temperatures.',
    },
    {
      kind: 'choice',
      prompt:
        'A uniform one-dimensional mesh has center spacing Δx, constant cross section and constant conductivity. The end face has a prescribed temperature and is Δx/2 from the first center. How does its thermal conductance compare with that between adjacent centers?',
      hint: 'Use the physical distance in kA divided by distance.',
      options: [
        {
          text: 'Twice the interior conductance.',
          feedback: 'The assumed gradient spans half the distance for the same temperature change.',
        },
        {
          text: 'Half the interior conductance.',
          feedback: 'Thermal resistance scales with distance and conductance is its reciprocal.',
        },
        {
          text: 'Zero conductance at that face.',
          feedback: 'A known temperature can exchange heat. Zero flux describes insulation.',
        },
      ],
      correct: 0,
      solution: [{ text: 'For a grid of width Δx the end conductance is kA/(Δx/2) = 2kA/Δx.' }],
      check: 'This change also affects the explicit step limit of that end cell.',
    },
    {
      kind: 'number',
      label: 'Largest step',
      unit: 's',
      value: 0.25,
      abs: 0, context: 'specified limit',
      limitFeedback:{
        below:"Add the four neighbor weights. Their sum still leaves a positive weight at the center for a positive step of this size. Increase the step until the center weight first reaches zero.",
        above:"Subtract all four neighbor weights from one. A negative center weight lets a hot cell surrounded by cold cells fall below all its neighbors in a single step."
      },
      slips: [
        { value: 0.5, feedback: 'That is the one-direction limit. Include the second pair of neighbors.' },
      ],
      prompt:
        'On a square two-dimensional grid, α/Δx² = α/Δy² = 1 s⁻¹. Find the largest positive Δt leaving the source-free explicit interior center weight nonnegative.',
      hint: 'There are four neighbors, each with weight Δt times 1 s⁻¹.',
      solution: [
        { text: 'The center coefficient is 1 − 4Δt with time in seconds. Its zero occurs at 0.25 s.' },
      ],
      check: 'At this value the four neighbor weights each equal one quarter.',
    },
  ],
  assignment: {
    title: 'Audit an energy-conserving undershoot',
    brief:
      'Three insulated cells in a row have C = 10 J/K each and intercell conductance G = 2 W/K. Initial temperature excesses are (0, 100, 0) K. There are no sources. Compare one forward and one backward Euler step of 3 s against the continuous-time three-cell model.',
    deliverables: [
      'Compute both updates using symmetry. Check total excess energy and any local undershoot.',
      'Derive the decay equation for the center-minus-end difference and calculate the exact three-cell state after 3 s.',
      'Recommend an explicit step limit for nonnegative weights and explain which comparisons would still be needed to represent a real bar.',
    ],
    review: [
      {
        text: 'Here r = 0.6. Forward Euler gives (60, −20, 60) K. Backward Euler gives equal end values E = 0.6(M − E) with center M = 100 − 2E. The result is about (21.429, 57.143, 21.429) K.',
      },
      {
        text: 'Both preserve 1000 J of excess energy. The forward step violates the initial range. For D = M − E, the balances give D′ = −3GD/C = −0.6D per second. Therefore D(3) = 100exp(−1.8) K.',
      },
      {
        text: 'Use 2E + M = 100 to recover approximately (27.823, 44.353, 27.823) K. The implicit center overshoots the exact value by about 12.79 K even though all three cells stay within the original range. The exact center is (100 + 2D)/3 and each end is (100 − D)/3, so the error follows directly from the decay of D. Keep Δt ≤ C/(2G) = 2.5 s for nonnegative explicit weights and refine further for accuracy.',
      },
      {
        text: 'This reference validates the time integrator on a fixed spatial model. Compare spatial refinements and validate conductances, capacities and boundary conditions against independent physical evidence before applying it to a bar.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · The method of lines',
      url: 'https://fncbook.com/python/methodlines/',
      lookFor:
        'Follow a spatial derivative approximation into a coupled system of ordinary differential equations.',
    },
    {
      title: 'Driscoll & Braun · Boundaries',
      url: 'https://fncbook.com/python/boundaries/',
      lookFor: 'Identify which values are evolved and which are supplied by a boundary condition.',
    },
    {
      title: 'Driscoll & Braun · Absolute stability',
      url: 'https://fncbook.com/python/absstab-diffusion/',
      lookFor: 'Connect a spatial diffusion eigenvalue to the severe step restriction after grid refinement.',
    },
    {
      title: 'Driscoll & Braun · Two-dimensional diffusion and advection',
      url: 'https://fncbook.com/python/diffadv/',
      lookFor: 'Locate the extra neighbor terms when the spatial operator extends to two coordinates.',
    },
  ],
} satisfies Week
