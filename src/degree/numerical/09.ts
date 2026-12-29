import figures from '../figures/numerical/09'
import type { Week } from '../types'

export default {
  figures,
  id: '09',
  title: 'Quadrature and adaptive error estimates',

  question:
    'An impact recorder returns five force readings. Can those numbers tell you the impulse to within a specified tolerance? What changes if you can evaluate a smooth force law at additional times?',
  goals: [
    'Integrate equally or irregularly spaced data with consistent weights and units.',
    'Derive a quadrature error estimate and distinguish it from a derivative-based bound.',
    'Choose between fixed nodes, adaptive subdivision and a Gaussian rule for a given source of data.',
  ],
  needs: [
    'Integrate a polynomial and relate force to momentum.',
    'Use Taylor remainders and interpret an observed convergence order.',
  ],
  onPaper: {
    after:"Choose nodes or accept the available samples",
    title:"Why two radial measurements miss a heat load",
    ask:"The heat flux leaving one face of a circular heater of radius R = 0.10 m is q = 10,000(1 − u)³ W/m², with u = r/R. Treat the profile as exact and axisymmetric. Apply one two-node Gauss–Legendre rule in u to the total heat rate. Compare it with exact integration. A colleague expects exact agreement because the flux is cubic. Which polynomial actually controls the error?",
    steps:[
      {text:"A ring of radius r and width dr covers area 2πr dr. Carry this factor into the integrand before choosing a quadrature rule.",
        math:"\\dot Q=200\\pi\\ \\mathrm W\\int_0^1 u(1-u)^3\\,du"},
      {text:"Mapping the two Gaussian nodes to the unit interval gives equal weights of one half. At either node u(1 − u) equals 1/6. The mean of the two remaining factors (1 − u)² is 1/3.",
        math:"u_\\pm=\\frac{1\\pm1/\\sqrt3}{2},\\qquad \\widehat Q_{\\rm rate}=\\frac{200\\pi}{18}\\ \\mathrm W\\approx34.91\\ \\mathrm W"},
      {text:"The radial area factor raises the degree to four. Integrate the full polynomial to find the actual load.",
        math:"\\int_0^1(u-3u^2+3u^3-u^4)\\,du=\\tfrac1{20},\\quad\\dot Q=10\\pi\\ \\mathrm W\\approx31.42\\ \\mathrm W"},
      {text:"The estimate is high by about 11.1%. Exactness through degree three applies to the complete integrand including its area weight."},
    ],
    verify:"The rule gives 7/36 for the integral of u⁴, short of 1/5 by 1/180. The fourth-power coefficient here is −1, so the complete estimate exceeds the exact value by 200π/180 W, about 3.49 W.",
  },
  sections: [
    {
      title: 'Turn a record into an integral',
      steps: [
        {
          text: 'An impulse is the signed area under force versus time. Summing the peak forces has the wrong dimensions. Assume a straight line between consecutive samples. Integrating each line produces the composite trapezoidal rule on the actual time intervals.',
          math: String.raw`T=\sum_{i=0}^{n-1}\frac{t_{i+1}-t_i}{2}(F_i+F_{i+1})`,
        },
        {
          text: 'On a uniform grid each interior reading carries total weight h. Each endpoint carries h/2. The weights sum to the record duration, so the estimate is exact for constant force. It is also exact for a ramp.',
        },
        {
          text: 'On two adjacent equal subintervals, integrate a quadratic through three samples. The resulting Simpson weights are h/3 times 1, 4, 1. Joining pairs requires an even number n of subintervals and doubles the shared endpoint weights.',
          math: String.raw`S=\frac h3\left[f_0+4f_1+2f_2+\cdots+4f_{n-1}+f_n\right]`,
        },
        {
          text: 'The odd part of a cubic about the center integrates to zero and its symmetric weighted sum vanishes. This makes the three-node rule exact through degree three. Jittered sampling breaks the equal-spacing derivation.',
        },
      ],
    },
    {
      title: 'Spend evaluations where they change the result',
      steps: [
        {
          text: 'For a sufficiently smooth function on [a,b] with derivative bounds M₂ and M₄, uniform-panel error bounds follow by integrating the local error and summing all panels. For one trapezoid the interpolation error is bounded pointwise by M₂ times the product of distances to its endpoints divided by two. Integrating that bound gives M₂h³/12. There are (b − a)/h subintervals. For Simpson’s rule the fourth-derivative bound applies over each pair. In both expressions h is one subinterval width.',
          math: String.raw`|I-T|\le\frac{(b-a)h^2M_2}{12},\qquad |I-S|\le\frac{(b-a)h^4M_4}{180}`,
        },
        {
          text: 'A more accessible estimate assumes the error behaves like Chᵖ. Subtract estimates on nested grids and solve for the fine-grid correction. The denominator is 3 for trapezoids or 15 for Simpson under their smooth asymptotic models.',
          math: String.raw`I-Q_{h/2}\approx\frac{Q_{h/2}-Q_h}{2^p-1}`,
        },
        {
          text: 'For f(x) = x⁵ on [−1, 1], symmetric grids can give the exact total zero while individual panels have errors. On [0, 1], one Simpson pair gives 3/16. Two pairs give 43/256. On the negative half the two results reverse signs.',
          math: String.raw`\frac{43/256-3/16}{15}=-\frac1{768},\qquad \frac{43}{256}-\frac1{768}=\frac16`,
        },
        {
          text: 'The corrected result agrees with the antiderivative on the positive half. If both half-integrals matter, check each against its own allowance. A global test alone could accept two inaccurate answers.',
        },
        {
          text: 'An adaptive Simpson routine compares a single pair with two half-width pairs. Reuse endpoints and midpoints. If the estimated error is too large, split the interval and distribute the absolute tolerance between children. Set depth and evaluation limits and report any unmet tolerance.',
        },
        {
          text: 'Predict both the fine estimate and the signed correction for a quartic. Compare the sum to its antiderivative.',
          program: {
            source: `def pair(a, b):
    m = (a+b)/2
    return (b-a)*(a**4 + 4*m**4 + b**4)/6
coarse = pair(0, 1)
fine = pair(0, .5) + pair(.5, 1)
print(round(fine, 7), round((fine-coarse)/15, 7))`,
            output: '0.2005208 -0.0005208',
            explain:
              'Simpson slightly overestimates this quartic. Its leading fourth-order term is the entire error here, so the corrected value is 0.2.',
          },
        },
      ],
    },
    {
      title: 'Choose nodes or accept the available samples',
      steps: [
        {
          text: 'If the function can be evaluated at chosen locations, a two-point Gauss–Legendre rule on [−1,1] can match four polynomial moments. Symmetric nodes remove the odd moments. Matching 1 gives unit weights and matching x² puts the nodes at ±1/√3.',
        },
        {
          text: 'A change of variables maps those nodes to an arbitrary interval. With c its center and d its half-width, the factor d is the Jacobian.',
          math: String.raw`I\approx d\,[f(c-d/\sqrt3)+f(c+d/\sqrt3)]`,
        },
        {
          text: 'If you choose to fit a polynomial through the recorded values, the contribution of one reading follows from integrating its Lagrange basis polynomial over the requested range. The resulting weights carry units of time for a time record. Their sum must equal the record length because interpolation reproduces a constant. Check a ramp as a second test on the actual timestamps.',
        },
        {
          text: 'A recorder cannot recover a value between already sampled timestamps. Any interpolation adds a model. A narrow pulse can fit between neighboring nodes of the finest grid. If that grid includes every coarse node, both rules can report zero despite a positive pulse area. Split at known discontinuities and investigate the sampling bandwidth before accepting a small difference.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Reconstruct an irregular pressure record',
      prompt:
        'Gauge pressure above a reference is 0, 30, 20 and 0 kPa at times 0, 0.02, 0.05 and 0.09 s. Estimate the impulse on a fixed 0.002 m² piston face, assuming uniform pressure and linear variation between samples.',
      steps: [
        {
          text: 'Integrate pressure piecewise. The three areas are 15·0.02 = 0.30, 25·0.03 = 0.75 and 10·0.04 = 0.40 kPa·s. Their sum is 1.45 kPa·s.',
        },
        {
          text: 'Multiply by the area and convert kPa to Pa. The pressure force impulse is 1.45·1000·0.002 = 2.90 N·s along the chosen positive normal.',
        },
      ],
      check:
        'The peak force is 60 N. Holding that force for all 0.09 s would give 5.4 N·s, an upper bound under the stated interpolation.',
    },
    {
      title: 'Select a panel count from an actual bound',
      prompt:
        'A smooth power law on [0,2] s has |P″| ≤ 24 W/s². How many equal trapezoidal subintervals guarantee a truncation bound at most 0.010 J?',
      steps: [
        {
          text: 'With h = 2/n the bound becomes 2·(2/n)²·24/12 = 16/n² J. Solve 16/n² ≤ 0.010 to obtain n ≥ 40.',
        },
        {
          text: 'Use at least 40 subintervals, or 41 readings including both endpoints. This calculation assumes exact power values.',
        },
      ],
      check: 'A uniform 0.01 W instrument bias would add 0.02 J, exceeding the entire numerical allowance.',
    },
    {
      title: 'Integrate a nonlinear actuator force',
      prompt:
        'With x measured numerically in meters, force is F(x) = 1 + 3x² N from 0 to 2 m. Use two Gaussian nodes for the work.',
      steps: [
        {
          text: 'The center and half-width are each 1 m. The numerical positions are 1 ± 1/√3. Their squares add to 2(1 + 1/3) = 8/3.',
        },
        { text: 'The force sum is 2 + 3·8/3 = 10 N. Multiply by the one-meter half-width to get 10 J.' },
      ],
      check: 'The exact integral is [x + x³] from 0 to 2, which gives 10 J as expected for a quadratic.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Signed impulse',
      unit: 'N·s',
      value: 1.2,
      abs: 0.0005,
      slips: [
        {
          value: 1.6,
          feedback: 'The final force is negative. Include its contribution with the measured sign.',
        },
      ],
      prompt:
        'Forces are 0, 8 and −2 N at t = 0, 0.15 and 0.35 s. Find the trapezoidal estimate of the signed impulse.',
      hint: 'Compute the areas over the two unequal intervals separately.',
      solution: [
        {
          text: 'The first mean force is 4 N for 0.15 s and the second is 3 N for 0.20 s. The areas add to 0.60 + 0.60 = 1.20 N·s.',
        },
      ],
      check: 'A signed area can be smaller than the area under the force magnitude.',
    },
    {
      kind: 'choice',
      prompt:
        'An existing record contains six equally spaced values including both endpoints. Can one apply only complete pairs of Simpson subintervals over the entire record?',
      hint: 'Count gaps between the recorded values.',
      options: [
        {
          text: 'No. There are five subintervals, leaving one after two pairs.',
          feedback:
            'Use another justified rule for the remainder or a rule spanning an odd number of subintervals.',
        },
        {
          text: 'Yes. Six readings give three Simpson pairs.',
          feedback: 'One pair requires three readings and neighboring pairs share an endpoint.',
        },
        {
          text: 'Yes. Dropping the last sample preserves the full duration.',
          feedback: 'Dropping an endpoint shortens the integration interval.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Ordinary composite Simpson needs an even number of gaps. Here the last gap requires separate treatment, or one can choose a different rule over the full record.',
        },
      ],
      check: 'Seven readings would supply the required six subintervals for three pairs.',
    },
    {
      kind: 'number',
      label: 'Transferred energy',
      unit: 'J',
      value: 12,
      abs: 0.0005,
      slips: [
        {
          value: 10,
          feedback:
            'The composite trapezoid gives 0.25(2 + 2·16 + 6) = 10 J. Simpson’s rule uses relative weights 1, 4, 1 and a different overall scale.',
        },
      ],
      prompt:
        'Power samples at 0, 0.5 and 1 s are 2, 16 and 6 W. Apply Simpson’s rule over the full interval.',
      hint: 'Use weights 1, 4, 1 multiplied by the sample spacing divided by three.',
      solution: [
        { text: 'The weighted power sum is 2 + 4·16 + 6 = 72 W. The scale is 0.5/3 s, giving 12 J.' },
      ],
      check: 'The time-average power is 12 W, within the sampled range.',
    },
    {
      kind: 'choice',
      prompt:
        'Two nested Simpson grids both miss a narrow positive pulse of known location. Their estimates agree exactly. What should the routine do?',
      hint: 'Ask which evaluations actually sampled the feature.',
      options: [
        {
          text: 'Return a certified zero truncation error.',
          feedback: 'Agreement at shared uninformative samples cannot bound the unsampled area.',
        },
        {
          text: 'Increase the printed precision of the common estimate.',
          feedback: 'Displaying additional digits adds no new evaluations.',
        },
        {
          text: 'Resample across the known pulse width.',
          feedback: 'Known structure provides a reason to refine even when the difference estimate vanishes.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Use the known location to force subdivisions across the pulse, then compare local estimates. For recorded data request more samples or declare the area unresolved.',
        },
      ],
      check:
        'A constant zero function and the missed pulse are indistinguishable from the original sample table.',
    },
    {
      kind: 'number',
      label: 'Estimated fine-grid correction',
      unit: 'J',
      value: -0.02,
      abs: 0.00005,
      slips: [
        {
          value: -0.3,
          feedback:
            'That is the difference of estimates. Divide by the fourth-order refinement factor minus one.',
        },
      ],
      prompt:
        'A smooth work integral gives Simpson estimates 5.50 J at h and 5.20 J at h/2. Under a fourth-order leading error, estimate the signed correction to add to the fine result.',
      hint: 'The leading error shrinks by a factor of sixteen when h halves.',
      solution: [
        { text: 'The signed correction is (5.20 − 5.50)/15 = −0.020 J. The extrapolated result is 5.18 J.' },
      ],
      check: 'The coarse and fine deviations from 5.18 J have ratio sixteen.',
    },
  ],
  assignment: {
    title: 'Resolve a braking pulse before reporting exit speed',
    brief:
      'A 12 kg sled begins at +1 m/s. Its only horizontal force is F(t) = −120(1 − t/0.4)⁴ N for 0 ≤ t ≤ 0.4 s, with time in seconds. A simulation needs the final velocity within 0.002 m/s of the exact model. Assume exact arithmetic and access to this continuous force law.',
    deliverables: [
      'Tabulate composite Simpson impulse estimates for 2, 4 and 8 equal subintervals. Compare refinement differences.',
      'Find the first tested grid meeting the velocity tolerance and estimate its error from the previous grid.',
      'Verify analytically. Explain what evidence would be missing if only the sampled forces were available.',
    ],
    review: [
      {
        text: 'The three estimates are −10, −9.625 and −9.6015625 N·s. The differences are +0.375 and +0.0234375 N·s, whose ratio is sixteen.',
      },
      {
        text: 'The four-panel fine correction from two panels is +0.025 N·s, about +0.002083 m/s. The eight-panel correction is +0.0015625 N·s, about +0.0001302 m/s. The speed tolerance corresponds to 12 × 0.002 = 0.024 N·s of impulse error. The four-subinterval error of 0.025 N·s misses by just 0.001 N·s. Only the eight-subinterval estimate meets the target before extrapolation.',
      },
      {
        text: 'Integrating the quartic gives −120·0.4/5 = −9.6 N·s. The final speed is 1 − 9.6/12 = 0.2 m/s. With readings alone, unmeasured force between times and sensor error would require separate evidence.',
      },
    ],
  },
  readings: [
    {
      title: 'Driscoll & Braun · Numerical integration',
      url: 'https://fncbook.com/python/integration/',
      lookFor:
        'Compare the weight patterns, derivative conditions and asymptotic orders of composite quadrature rules.',
    },
    {
      title: 'Driscoll & Braun · Adaptive integration',
      url: 'https://fncbook.com/python/adaptive/',
      lookFor:
        'Follow an adaptive subdivision through its first rejected estimate and identify which sampled values can be reused.',
    },
    {
      title: 'Driscoll & Braun · Spectrally accurate integration',
      url: 'https://fncbook.com/python/spectral-integration/',
      lookFor: 'Inspect how the location of quadrature nodes changes the degree of exactness.',
    },
  ],
} satisfies Week
