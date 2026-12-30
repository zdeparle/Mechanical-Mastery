import figures from '../figures/diffeq/13'
import type { Week } from '../types'

export default {
  figures,
  id: '13',
  title: 'Diffusion and heat balance',

  question:
    'A rod loses heat through one end while its opposite tip is insulated. Can that tip get warmer even as the total stored heat falls?',
  goals: [
    'Derive the heat equation from a differential energy balance and assign consistent boundary conditions.',
    'Separate spatial eigenfunctions from temporal decay and compute the response to an initial profile.',
    'Use global heat balance, modal time scales and endpoint behavior to check a transient solution.',
  ],
  needs: [
    'Use a second derivative to interpret curvature and a first derivative to interpret flux.',
    'Obtain fixed, insulated and mixed endpoint eigenmodes.',
    'Project an initial profile onto the corresponding orthogonal functions.',
  ],
  sections: [
    {
      title: 'Choose the sign of the heat flow',
      steps: [
        {
          text: 'Assume a uniform slender rod with constant cross-sectional area A, conductivity k, density ρ and specific heat c. The sides are insulated. Temperature varies only along the axis. Let q be heat rate toward increasing x. Fourier conduction gives q = −kA Tₓ.',
        },
        {
          text: 'A short slice gains heat from its left rate minus its right rate. With no volumetric source, divide by its length and take the limit. The result is the one-dimensional heat equation.',
          math: String.raw`\rho c A T_t=-q_x=kA T_{xx},\qquad T_t=\alpha T_{xx},\quad \alpha=\frac{k}{\rho c}`,
        },
        {
          text: 'Diffusivity α has units m²/s. The slope gives a heat-flow direction. The curvature gives the local temperature rate. Zero slope at a point is compatible with a nonzero temperature rate.',
        },
        {
          text: 'Specify an initial profile and one condition at each end. Prescribed constant end temperatures, zero heat flux and heat exchange with an external bath give different equations. At a convecting surface use the outward normal derivative so −k∂T/∂n equals h(T − T∞).',
        },
      ],
    },
    {
      title: 'Reduce the endpoint data before separating variables',
      steps: [
        {
          text: 'For fixed unequal temperatures find the steady linear profile connecting them. Subtract that profile so the remaining temperature u has homogeneous endpoint conditions. With stationary boundaries and no source, u still satisfies the heat equation.',
        },
        {
          text: 'Try a nonzero product u = X(x)G(t). At points where the factors are nonzero, divide through. A function of t alone equals a function of x alone, so both are constant.',
          math: String.raw`\frac{G'}{\alpha G}=\frac{X''}{X}=-\lambda,\qquad G(t)=G(0)e^{-\alpha\lambda t}`,
        },
        {
          text: 'The endpoints determine the eigenvalues of −X″. With fixed zero values at both ends, the positive modes are sin(nπx/L). Expand the initial departure f in that basis.',
          math: String.raw`u(x,t)=\sum_{n=1}^{\infty} b_n\sin(n\pi x/L)e^{-\alpha(n\pi/L)^2t}`,
        },
        {
          text: 'Short spatial wavelengths fade rapidly because decay rates grow with the square of wavenumber. If a low mode has zero initial projection it never contributes to this linear homogeneous evolution.',
        },
      ],
    },
    {
      title: 'Check a profile against total heat',
      steps: [
        {
          text: 'Integrate over the entire rod. For constant properties the time derivative of stored thermal energy measured relative to a fixed reference equals the left heat rate minus the right heat rate.',
          math: String.raw`\rho c A\frac{d}{dt}\int_0^LT(x,t)\,dx=kA[T_x(L,t)-T_x(0,t)]`,
        },
        {
          text: 'With both ends insulated, the spatial mean is conserved. The cosine expansion includes a constant mode. Every positive-wavenumber mode decays, so the limiting temperature is the initial mean.',
        },
        {
          text: 'When either boundary fixes the temperature, the rod can exchange heat there. The spatial mean can change. A pointwise rise is compatible with net cooling if heat arrives locally faster than it leaves.',
        },
        {
          text: 'For fixed zero departures or insulated ends, multiply uₜ = αuₓₓ by u and integrate by parts. The endpoint products uuₓ vanish, leaving ½ d(∫u² dx)/dt = −α∫uₓ² dx ≤ 0. Decay of this integrated quantity is a different statement from monotone decay at each location.',
        },
      ],
    },
    {title:'Remove prescribed gradients before separating variables',steps:[
      {text:'A uniform rod has length 0.20 m, diffusivity 10⁻⁴ m²/s and no side losses or internal source. Both endpoint gradients are measured toward increasing x. Hold the left gradient at 2 K/m and the right at 8 K/m.'},
      {text:'The mean temperature must rise. Its rate follows from integrating the heat equation and dividing by length. Heat enters through the right faster than it leaves through the left.',
        math:'\\frac{d\\bar T}{dt}=\\frac{\\alpha}{L}\\big[T_x(L)-T_x(0)\\big]=0.003\\,\\mathrm{K/s}'},
      {text:'Build a background B with the two slopes. A linear gradient from 2 to 8 has derivative 30 K/m². Integrate in x and include a time term to make B itself obey the heat equation. Use x in meters, t in seconds and B as temperature excess in kelvins.',
        math:'B=2x+15x^2+0.003t,\\qquad B_t=\\alpha B_{xx}'},
      {text:'Subtract B from the actual excess. The remainder solves the heat equation with zero slopes at both ends, so its cosine expansion retains a constant mean. Determine that mean from the initial remainder.'},
      {text:'After 100 s the original mean must have risen by 0.30 K whatever the decaying modes do. Subtracting only the spatial polynomial would leave an extra source in the remainder equation.'}
    ]},
  ],
  worked: [
    {
      title: 'Two rates at the middle of a rod',
      prompt:
        'A rod of length 0.10 m has diffusivity 10⁻⁴ m²/s and fixed zero excess at both ends. Its initial excess is 30 sin(πx/L) + 6 sin(3πx/L) K. Predict the midpoint excess at 1 s.',
      steps: [
        {
          text: 'The initial coefficients already match the fixed-end eigenfunctions. The decay rates are 0.01π² and 0.09π² per second.',
        },
        {
          text: 'The midpoint sines are +1 and −1. The faster component enters the reading with a negative sign.',
          math: String.raw`u(L/2,1)=30e^{-0.01\pi^2}-6e^{-0.09\pi^2}\approx24.712\ \mathrm K`,
        },
        {
          text: 'The initial midpoint excess was 24 K. Its faster negative contribution shrinks rapidly, allowing a brief rise despite cooling at the ends.',
        },
      ],
      check: 'The initial midpoint slope in time is 0.01π²(−30 + 54) K/s, which is positive.',
    },
    {
      title: 'The long-time state of an insulated rod',
      prompt:
        'Both ends are insulated. Initially the temperature in °C is 40 + 12 cos(πx/L) − 4 cos(2πx/L). Find the long-time state and compare the decay rates.',
      steps: [
        {
          text: 'The average of each cosine over the rod is zero. The initial mean is 40 °C. The first spatial derivative of each cosine vanishes at both endpoints. The second derivatives can be nonzero there, allowing each tip temperature to change.',
        },
        {
          text: 'The first nonconstant coefficient becomes 12 exp(−απ²t/L²). The second becomes −4 exp(−4απ²t/L²). Its decay rate is four times greater.',
        },
        {
          text: 'The constant component has eigenvalue zero and stays at 40 °C. Every point approaches that value.',
        },
      ],
      check:
        'The temperature integral stays at 40L in °C times length. The energy relative to a fixed reference remains unchanged.',
    },
    {
      title: 'Lift unequal boundary temperatures',
      prompt:
        'A uniform rod has constant end temperatures 20 and 80 °C. At zero its profile in °C is 20 + 60x/L + 10 sin(πx/L). Find the midpoint temperature one fundamental decay time later.',
      steps: [
        {
          text: 'The steady linear background has zero curvature and a midpoint of 50 °C. Subtract it to leave one zero-end sine mode.',
        },
        { text: 'Its decay time is τ = L²/(απ²). At t = τ the midpoint is 50 + 10/e ≈ 53.679 °C.' },
      ],
      check:
        'The 60 °C temperature difference across the ends persists. Only the excess above the steady line decays to zero.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Thermal diffusivity',
      unit: 'm²/s',
      value: 0.00002,
      abs: 1e-9,
      slips: [
        {
          value: 0.01,
          feedback: 'Include the specific heat as well as density to convert conductivity into diffusivity.',
        },
      ],
      prompt:
        'A modeled solid has conductivity 80 W/(m·K), density 8000 kg/m³ and specific heat 500 J/(kg·K). Find α in m²/s.',
      hint: 'First compute the thermal capacity per unit volume.',
      solution: [
        {
          text: 'The volumetric heat capacity is 4,000,000 J/(m³·K). Dividing 80 by it gives 0.000020 m²/s.',
        },
      ],
      check:
        'Multiplying diffusivity by one second yields a squared length, as required for a diffusion scale.',
    },
    {
      kind: 'choice',
      prompt:
        'A uniform rod with positive diffusivity obeys the one-dimensional heat equation without a source. At a zero-flux endpoint, which statement about a smooth initial profile is correct?',
      hint: 'Look at the spatial derivative in the evolution equation itself.',
      options: [
        {
          text: 'Zero slope fixes the endpoint temperature.',
          feedback: 'An insulated end can exchange heat with adjacent material.',
        },
        {
          text: 'Positive spatial curvature gives initial warming.',
          feedback: 'The heat equation gives Tₜ = αTₓₓ wherever the smooth solution extends to the endpoint.',
        },
        {
          text: 'Warming requires outward heat flow at the end.',
          feedback:
            'An insulated end has zero outward flux. Interior conduction can still change its temperature.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'At an insulated endpoint the gradient condition controls flux. The divergence of that flux, given here by curvature times a constant, controls local energy storage.',
        },
      ],
      check: 'A decaying cosine mode has zero endpoint slope and a time-dependent endpoint value.',
    },
    {
      kind: 'number',
      label: 'Decay time',
      unit: 's',
      value: 100 / Math.PI ** 2,
      abs: 0.00055,
      slips: [{ value: 100, feedback: 'The first fixed-end wavenumber is π/L. Include the π² factor.' }],
      prompt:
        'A 0.10 m rod with α = 10⁻⁴ m²/s has fixed equal endpoint temperatures. Find the e-folding time of its first sine mode to three decimals.',
      hint: 'Set the mode’s negative exponent equal to −1.',
      solution: [{ text: 'The lifetime is L²/(απ²) = 100/π² ≈ 10.132 s.' }],
      check: 'At twice this time the amplitude fraction is exp(−2), about 0.135.',
    },
    {
      kind: 'number',
      label: 'Limiting temperature',
      unit: '°C',
      value: 32,
      abs: 0.0005,
      slips: [
        {
          value: 36,
          feedback: 'The two regions have different lengths. Weight each by its fraction of the uniform rod.',
        },
      ],
      prompt:
        'An insulated uniform rod starts at 24 °C in its first two thirds and 48 °C in its last third. With no sources, find the final uniform temperature.',
      hint: 'Integrate the initial temperature over the rod and divide by its length.',
      solution: [{ text: 'The conserved mean is (2/3)·24 + (1/3)·48 = 32 °C. All nonconstant modes decay.' }],
      check:
        'The colder two-thirds rise by 8 K while the hotter third falls by 16 K. The energy transfers balance.',
    },
    {
      kind: 'choice',
      prompt:
        'Two fixed-end rods have the same material and geometrically similar initial profiles. One is three times longer. How does its corresponding first-mode time constant change?',
      hint: 'The fundamental spatial frequency is inversely proportional to length.',
      options: [
        {
          text: 'It becomes one third as large.',
          feedback: 'The longer wavelength produces a smaller decay rate.',
        },
        {
          text: 'It triples.',
          feedback:
            'A linear length factor would describe a constant-speed transit, whereas this problem is diffusive.',
        },
        { text: 'It increases ninefold.', feedback: 'The time constant is proportional to L²/α.' },
      ],
      correct: 2,
      solution: [
        {
          text: 'At fixed α, replacing L by 3L divides the decay rate by nine. Inverting the rate multiplies the characteristic time by nine.',
        },
      ],
      check: 'The dimensionless combination αt/L² stays unchanged when time scales by nine.',
    },
  ],
  assignment: {
    title: 'Predict a delayed temperature peak at an insulated tip',
    brief:
      'A rod of length L = 0.10 m and diffusivity 10⁻⁴ m²/s is held at zero temperature excess at x = 0 and insulated at x = L. Its initial excess in K is 30 sin(πx/(2L)) + 10 sin(3πx/(2L)). The sides are insulated, with no source. A reporting rule flags any tip excess over 22 K.',
    deliverables: [
      'Check the boundary conditions and write the tip history using the slow time constant τ.',
      'Find the first peak time and value analytically. Decide whether checking only the initial and 40 s readings would catch the event.',
      'Verify that total excess energy falls even during the local rise.',
    ],
    review: [
      {
        text: 'Both modes vanish at zero and have zero slope at L. Their tip values have opposite sign. With τ = 4L²/(απ²) ≈ 40.528 s the tip excess is 30 exp(−t/τ) − 10 exp(−9t/τ) K.',
      },
      {
        text: 'Multiplying the time derivative by τ gives −30 exp(−t/τ) + 90 exp(−9t/τ). The derivative vanishes when exp(8t/τ) = 3, so the peak occurs at τ ln(3)/8 ≈ 5.566 s. The derivative changes from positive to negative there. Peak excess is about 23.245 K.',
      },
      {
        text: 'The initial value is 20 K and the 40 s value is about 11.180 K. Both readings miss the flagged event.',
      },
      {
        text: 'At x = 0 both sine derivatives contribute positively for every finite t. At L the slope is zero. The integrated balance is therefore negative, so local warming coexists with net cooling.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 4.6 · PDEs, separation of variables, and the heat equation',
      url: 'https://www.jirka.org/diffyqs/html/heateq_section.html',
      lookFor:
        'Recover the separated time factor from the heat equation and apply it to one spatial mode at a time.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 4.4 · Sine and cosine series',
      url: 'https://www.jirka.org/diffyqs/html/sec_scs.html',
      lookFor: 'Select a sine or cosine expansion by checking which endpoint quantities vanish.',
    },
  ],
} satisfies Week
