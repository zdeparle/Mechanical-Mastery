import {product,scale,endpoints,period} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/01'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[product,scale,endpoints,period],
  id: '01',
  title: 'Integration by parts',
  question:
    'A press pushes hardest halfway through its stroke. How much work does it do before the force falls away?',
  goals: [
    'Derive integration by parts from the product rule and keep both boundary terms.',
    'Decide whether a substitution, a transfer of the derivative or repeated integration by parts will simplify an integral.',
    'Scale a physical integral, evaluate it and check the sign, units and magnitude.',
  ],
  needs: [
    'Differentiate a product and a composition.',
    'Integrate exponentials, sine and cosine with a constant scale factor.',
    'Use the fundamental theorem of calculus to evaluate a definite integral.',
    'On paper, differentiate u exp(−2u). At u = 0 the slope should be 1. A zero there means you differentiated the exponential and lost the term from u.',
  ],
  workshop: '03-04',
  sections: [
    {
      title: 'The term a product leaves behind',
      steps: [
        {
          text: 'Suppose the force on a carriage is a distance times a decaying exponential. A substitution in the exponent changes the distance scale. The extra factor of distance survives. What derivative would remove it?',
        },
        {
          text: 'Take two continuously differentiable functions on a closed interval. In the product rule, one term differentiates v and the other differentiates u.',
          math: String.raw`(uv)'=uv'+u'v`,
        },
        {
          text: 'Integrate across the interval and solve for the term containing the derivative of v. Brackets mean the value of the whole product at the upper limit minus its value at the lower limit.',
          math: String.raw`\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du`,
        },
        {
          text: 'Here dv includes the differential of the independent variable. To get v, find one antiderivative. Any added constant times the change in u would cancel between the two terms.',
        },
        {
          text: 'For an indefinite integral the same rearrangement gives a family of antiderivatives. Add a single arbitrary constant at the end. Differentiate the result to check cancellation.',
          math: String.raw`\int u\,dv=uv-\int v\,du+C`,
        },
      ],
    },
    {
      title: 'Choose the easier integral before calculating',
      steps: [
        {
          text: 'Try the chain rule in reverse first. In the left integral, twice the outside factor is the derivative of the inside function. In the right integral the inside derivative is just one.',
          math: String.raw`\int x\cos(x^2)\,dx\qquad\int x\cos x\,dx`,
        },
        {
          text: 'For the first integral set s equal to x squared. Substitution gives half the integral of cosine. For the second, differentiate x and integrate cosine. This leaves an ordinary sine integral.',
          math: String.raw`\int x\cos x\,dx=x\sin x+\cos x+C`,
        },
        {
          text: 'Reverse that choice for a moment. Differentiating cosine and integrating x would produce a squared factor against sine. More algebra, with no progress toward a simpler expression.',
        },
        {
          text: 'A product can hide in plain sight. A lone logarithm can multiply 1. With u equal to the logarithm, its derivative cancels the variable supplied by integrating 1.',
          math: String.raw`\int\ln s\,ds=s\ln s-s+C,\qquad s>0`,
        },
      ],
    },
    {
      title: 'Know when to repeat and when to solve',
      steps: [
        {
          text: 'Differentiating a polynomial repeatedly eventually removes it. Each transfer must leave a factor whose antiderivative you can still find. For a nonnegative integer power, use the case n equal to zero as your stopping point.',
          math: String.raw`I_n=\int_0^1 x^n e^x\,dx,\qquad I_0=e-1`,
        },
        {
          text: 'Take u = xⁿ and dv = eˣ dx. When n ≥ 1, the product xⁿeˣ contributes e at the top and zero at the bottom. The derivative n xⁿ⁻¹ leaves n times the preceding integral. For n = 0 integrate eˣ directly so its lower endpoint 1 is retained.',
          math: String.raw`I_n=e-nI_{n-1}\quad(n\ge1)`,
        },
        {
          text: 'An exponential times a sine or cosine can instead bring back the original integral. If the two transfers give I = A + cI, subtract cI from both sides. You can recover I = A/(1 − c) when c differs from one. If c = 1 and A = 0, the transfers have only reproduced an identity. Keep the limits fixed so the repeated symbols really do denote the same number.',
        },
      ],
    },
    {
      title: 'Read the horizontal axis before integrating',
      steps: [
        {
          text: 'A force sensor reads 6 N to the right for half a second. Integrate the signed force over time to get its impulse J. Each second contributes six newton seconds, so this pulse delivers +3 N·s. A pulse to the left contributes negative impulse.',
          math: String.raw`J=\int_{t_1}^{t_2} F_x(t)\,dt`,
        },
        {
          text: 'Now plot that force against the position of its point of application. The signed area gives the work W done by the force. A motion of 20 mm to the right gives 0.12 J. Hold the point fixed throughout the same pulse and the work drops to zero, even though the impulse is unchanged.',
          math: String.raw`W=\int_{x_1}^{x_2} F_x(x)\,dx=6\,\mathrm{N}\,(0.020\,\mathrm m)`,
        },
        {
          text: 'A third graph can describe a load spread along an arm. Its vertical axis is force per length q, in N/m. A short strip of length dx carries force q(x) dx. Multiply by the perpendicular distance from a pivot to find the magnitude of that strip’s turning effect.',
        },
        {
          text: 'Imagine cutting a loaded arm at an interior point and holding only the piece to the right. Your hand has to supply the force and turning effect that the missing piece used to exert there. Which part of the load graph still acts on the piece you kept?',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Energy delivered by the press',
      prompt:
        'Over 100 mm a drive exerts a force along the stroke. The model is F(x) = kx exp(−x/L), with k = 1200 N/m, L = 50 mm and x measured from zero. Find the work done by this force.',
      steps: [
        {
          text: 'The carriage moves in the direction of the applied force. Each short advance adds positive work. The peak occurs at x equal to L, since the force derivative changes sign there.',
          math: String.raw`F'(x)=k e^{-x/L}(1-x/L)`,
        },
        {
          text: 'Convert L to 0.050 m. Set s equal to x divided by L so the exponential has a dimensionless argument. Both x and dx supply a length. The upper limit becomes 2.',
          math: String.raw`W=kL^2\int_0^2 s e^{-s}\,ds`,
        },
        {
          text: 'Differentiate s and integrate the exponential. The antiderivative carries a minus sign, so the remaining integral enters with a plus sign.',
          math: String.raw`\int_0^2 s e^{-s}\,ds=[-s e^{-s}]_0^2+\int_0^2e^{-s}\,ds`,
        },
        {
          text: 'Combine the terms before rounding. The prefactor is 3 N·m, or 3 J.',
          math: String.raw`W=3(1-3e^{-2})\,\mathrm J\approx1.782\,\mathrm J`,
        },
      ],
      check:
        'Peak force is about 22.1 N. Even that force acting through the full 0.100 m could deliver only 2.21 J. Reversing the force alone would reverse the sign of the work.',
    },
    {
      title: 'Average a logarithmic pressure reading',
      prompt:
        'A test chamber’s absolute pressure rises linearly from 100 to 300 kPa in ten seconds. A recorder reports the natural logarithm of the ratio of absolute pressure to 100 kPa. Find the mean recorder output over those ten seconds.',
      steps: [
        {
          text: 'Normalize pressure by 100 kPa. The ratio s changes at a constant rate of 0.2 per second. Equal time intervals cover equal intervals of s.',
          math: String.raw`\bar y=\frac1{10\,\mathrm s}\int_0^{10\,\mathrm s}\ln s(t)\,dt=\frac12\int_1^3\ln s\,ds`,
        },
        {
          text: 'Take u equal to the logarithm and dv equal to ds. The lower endpoint contributes minus one inside the brackets.',
          math: String.raw`\bar y=\tfrac12[s\ln s-s]_1^3=\tfrac{3\ln 3-2}{2}\approx0.648`,
        },
      ],
      check:
        'The logarithm bends downward, so its mean is below the logarithm of the mean pressure ratio, ln 2 ≈ 0.693. A nonlinear pressure ramp would require different time weighting.',
    },
    {
      title: 'A decaying cosine returns',
      prompt:
        'A dimensionless signal is exp(−x) cos x. Find its signed area from zero to π/2, with angles in radians.',
      steps: [
        {
          text: 'Call the requested integral I. Use the same limits for J, the integral with sine in place of cosine. Integrate the decaying exponential each time.',
          math: String.raw`I=[-e^{-x}\cos x]_0^{\pi/2}-J=1-J`,
        },
        {
          text: 'For J, the sine derivative is positive cosine. Watch the sign of the boundary at the far endpoint.',
          math: String.raw`J=[-e^{-x}\sin x]_0^{\pi/2}+I=-e^{-\pi/2}+I`,
        },
        {
          text: 'Substitute the second equation into the first. The integral on the right has coefficient minus one. Move it to the left.',
          math: String.raw`2I=1+e^{-\pi/2},\qquad I\approx0.604`,
        },
      ],
      check:
        'Cosine lies between zero and one over this interval. The area must lie between zero and the integral of the exponential alone, about 0.792.',
    },
    {
      title: 'Find the mean arrival time of a heat pulse',
      prompt:
        'A heater logs cumulative energy E = 15(2u − u²) J, where u = t/T and T = 6 s. Ignore losses. The controls team wants the mean arrival time of a joule of heat. Should it report the midpoint of the record?',
      steps: [
        {
          text: 'A short interval supplies dE = E′(t) dt joules. Each joule delivered at time t contributes that time to the weighted average. First check the weights. They start positive and fall to zero.',
          math: String.raw`E'(t)=\frac{30\,\mathrm J}{T}(1-u),\qquad \bar t=\frac{\int_0^T t\,dE}{E(T)-E(0)}`,
        },
        {
          text: 'Power is the slope of the energy record. Integration by parts lets us work directly with the recorded energies, so we can avoid estimating that slope from tiny differences. Keep the product at the final time.',
          math: String.raw`\int_0^T t\,dE=T E(T)-\int_0^T E(t)\,dt`,
        },
        {
          text: 'Replace dt with T du and change the limits to zero and one. The area under cumulative energy carries an extra unit of time.',
          math: String.raw`\int_0^T E(t)\,dt=15\,\mathrm J\cdot T\!\int_0^1(2u-u^2)\,du=60\,\mathrm{J\,s}`,
        },
        {
          text: 'The boundary product is 90 J·s. Divide the remaining 30 J·s by the 15 J delivered. The mean arrival is 2.00 s, a second earlier than the midpoint.',
        },
      ],
      check:
        'By the midpoint the counter reads 11.25 J, three quarters of the total. Early delivery deserves more weight. A constant power over the same interval would put the mean at 3.00 s.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt: 'Which change of variable immediately gives an elementary exponential integral?',
      math: String.raw`\int_0^1 x e^{-3x^2}\,dx`,
      options: [
        {
          text: 'Differentiate x and integrate the exponential.',
          feedback:
            'That choice needs an antiderivative of the Gaussian alone. The factor x is useful in the original integral.',
        },
        {
          text: 'Substitute the entire exponent.',
          feedback: 'Its differential contains exactly the x needed to change variables, up to a constant.',
        },
        {
          text: 'Replace x with three times a new variable.',
          feedback: 'A linear rescaling leaves a product of a variable and a Gaussian.',
        },
      ],
      correct: 1,
      hint: 'Differentiate the exponent and compare it with the factor outside the exponential.',
      solution: [
        {
          text: 'Set s equal to the exponent. Its derivative is −6x. As x increases, the new limits run from zero down to −3.',
          math: String.raw`-\tfrac16\int_0^{-3}e^s\,ds=\tfrac{1-e^{-3}}6`,
        },
      ],
      check:
        'The integrand is positive. A negative result suggests that one of the two sign changes was lost.',
    },
    {
      kind: 'number',
      prompt: 'Find the exact integral first. Enter its decimal value to three places.',
      math: String.raw`\int_0^1 x^2 e^x\,dx`,
      label: 'Integral',
      unit: '',
      value: Math.E - 2,
      abs: 0.00055,
      slips: [
        {
          value: 1,
          feedback:
            'That is the integral after reducing the power to one. Return to the original squared factor.',
        },
        {
          value: Math.E + 2,
          feedback: 'The boundary term is positive. The remaining integral enters with a minus sign.',
        },
      ],
      hint: 'Use the recurrence twice. Evaluate the zero-power case by integrating directly.',
      solution: [
        {
          text: 'One transfer reduces the squared factor to twice the first power. The first-power integral is e minus the integral of the exponential.',
          math: String.raw`I_1=e-(e-1)=1`,
        },
        {
          text: 'Return to the power two and include the factor from the derivative.',
          math: String.raw`I_2=e-2I_1=e-2\approx0.718`,
        },
      ],
      check: 'On this interval the exponential lies between 1 and e, placing the answer between 1/3 and e/3.',
    },
    {
      kind: 'number',
      prompt:
        'A rightward force pulse starts at time zero. Its scale is 60 N and its time constant τ is 0.20 s. Find the rightward impulse between 0.20 and 0.40 s only. Give three decimal places in N·s.',
      math: String.raw`F(t)=(60\,\mathrm N)\frac t\tau e^{-t/\tau}`,
      label: 'Impulse',
      unit: 'N·s',
      value: 12 * (2 / Math.E - 3 / Math.E ** 2),
      abs: 0.00055,
      slips: [
        {
          value: 12 * (1 - 3 / Math.E ** 2),
          feedback: 'That includes the first 0.20 s of the pulse. Revisit the lower limit.',
        },
        {
          value: 60 * (2 / Math.E - 3 / Math.E ** 2),
          feedback:
            'A change from time to t/τ also changes the differential. What time scale multiplies the integral?',
        },
      ],
      hint: 'Impulse is the time integral of force. Use the ratio t/τ as your integration variable and change both bounds.',
      solution: [
        {
          text: 'The interval covers one to two time constants. Multiplying the force scale by τ gives 12 N·s.',
          math: String.raw`J=(12\,\mathrm{N\cdot s})\int_1^2 s e^{-s}\,ds`,
        },
        {
          text: 'Transfer the derivative from the exponential to the factor s. Evaluate the antiderivative at both ends.',
          math: String.raw`J=12[-(s+1)e^{-s}]_1^2\,\mathrm{N\cdot s}\approx3.957\,\mathrm{N\cdot s}`,
        },
      ],
      check:
        'Across this interval force falls from about 22.1 to 16.2 N. The mean implied by the impulse is about 19.8 N.',
    },
    {
      kind: 'choice',
      prompt:
        'A student integrates the following definite integral by parts using u = x and dv = sin x dx. The endpoint product vanishes at both ends. What remains?',
      math: String.raw`\int_0^{\pi/2} x\sin x\,dx`,
      options: [
        {
          text: 'Zero, since the boundary term vanishes.',
          feedback: 'The product is just one contribution. The derivative of x is nonzero.',
        },
        {
          text: 'The integral of −cos x from 0 to π/2.',
          feedback:
            'The antiderivative of sine is negative cosine. Combine that sign with the subtraction in the formula.',
        },
        {
          text: 'The integral of cos x from 0 to π/2.',
          feedback: 'The two minus signs cancel. The remaining integral gives all of the area.',
        },
      ],
      correct: 2,
      hint: 'Write the antiderivative of sine, then insert it into the subtracted integral.',
      solution: [
        {
          text: 'The factor x kills the product at zero and cosine kills it at π/2. The second integral survives.',
          math: String.raw`[-x\cos x]_0^{\pi/2}+\int_0^{\pi/2}\cos x\,dx=1`,
        },
      ],
      check:
        'The original integrand is strictly positive between the endpoints, which rules out both zero and a negative answer.',
    },
  ],
  assignment: {
    title: 'Replace a distributed push with one force',
    brief:
      'A horizontal test arm of length 0.80 m is held fixed at its left end. A strip presses down along the arm with force per length q(x) = 150 cos(πx/(2L)) N/m, where L is the arm length, x runs rightward from zero and angles are in radians. Ignore arm weight. The fixture team wants one downward point force that reproduces both the total load and its turning effect. A perpendicular force F acting a distance d from the support produces a moment of magnitude Fd. A uniform line load would act, for this balance, at its midpoint.',
    deliverables: [
      'Predict which half of the arm should contain the point force. Explain using the load distribution.',
      'Find the total downward force and the signed moment of the strip about the left end. Take counterclockwise as positive.',
      'Specify the point force location measured from the left end. Quantify the moment error in N·m if the technician puts that same force at midspan.',
      'Name one reason this replacement could fail to reproduce the behavior of a flexible arm.',
    ],
    review: [
      {
        text: 'A slice of length dx contributes force q(x) dx and clockwise moment of magnitude x times that force. Write a = π/(2L) and q₀ = 150 N/m. Integrate the force magnitude directly.',
        math: String.raw`P=q_0\int_0^L\cos(ax)\,dx=\frac{q_0}{a}\approx76.39\,\mathrm N`,
      },
      {
        text: 'For the moment take u = x and dv = cos(ax) dx. After the product term x sin(ax)/a, the remaining integral is −∫ sin(ax) dx/a, which gives +cos(ax)/a². At the lower limit the cosine is 1. Subtract its contribution before applying the clockwise sign.',
        math: String.raw`M=-q_0\left[\frac{x\sin(ax)}a+\frac{\cos(ax)}{a^2}\right]_0^L`,
      },
      {
        text: 'The moment is about −22.21 N·m. A single downward force P at d has moment −Pd. The heavier part of the load is on the left.',
        math: String.raw`d=L-\frac1a=L(1-2/\pi)\approx0.291\,\mathrm m`,
      },
      {
        text: 'At midspan the same force gives about −30.56 N·m, roughly 8.35 N·m too much clockwise. Matching total force and moment at the support still leaves different internal bending moments at other cuts. A flexible arm can deflect differently.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics Volume 1, 10.6 · Torque',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/10-6-torque',
      lookFor: 'Relate a perpendicular force to its moment arm before replacing a distributed load.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §3.1 · Integration by Parts',
      url: 'https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts',
      lookFor:
        'Trace the product rule into the definite formula. Cover each choice of u and dv and make your own before reading on.',
    },
    {
      title: 'MIT 18.01SC, Session 76 · Integration by Parts',
      url: 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/unit-4-techniques-of-integration/part-b-partial-fractions-integration-by-parts-arc-length-and-surface-area/session-76-integration-by-parts/',
      lookFor:
        'Use the lecture notes and practice problems to test which factor becomes simpler after differentiation.',
    },
  ],
} satisfies Week
