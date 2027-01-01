import {substitution} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/02'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[substitution],
  id: '02',
  title: 'Trigonometric integrals',
  question:
    'Two motors do equal work in a turn. Can their changing torques still demand different amounts of cooling?',
  goals: [
    'Use the parity of a power to uncover a substitution.',
    'Integrate products of waves with different frequencies and state when an average vanishes.',
    'Distinguish a mean, a mean square and a root mean square over a specified interval.',
  ],
  needs: [
    'Read angles in radians and identify a complete period.',
    'Differentiate sine, cosine, tangent and secant.',
    'Change variables in a definite integral and use integration by parts.',
    'Reduce cos² θ to a constant plus a cosine before integrating. At θ = 0 your expression must give 1 and at π/2 it must give 0.',
  ],
  workshop: '07-04',
  onPaper: {
    after:"Which oscillations survive an average?",
    title:"Energy the drive cannot return",
    ask:"An ideal motor and a separate brake keep a drum turning forward at constant speed from θ = 0 to 2π. The required signed torque is 4 + 8 cos θ in N·m over one turn, with θ in radians. The motor supplies all positive torque. The brake absorbs all negative work as heat. Integrate torque over angle to find the energy drawn from the source and the heat in the brake per turn. Can a 28 J supply budget cover one turn?",
    steps:[
      {text:"Locate the changes of sign before integrating. The brake acts on the middle third of the turn.",
        math:"\\cos\\theta=-\\tfrac12,\\qquad 2\\pi/3<\\theta<4\\pi/3\\ \\text{during braking}"},
      {text:"Integrate over the braking interval and reverse the sign to report heat as a positive quantity.",
        math:"Q=-[4\\theta+8\\sin\\theta]_{2\\pi/3}^{4\\pi/3}=8\\sqrt3-8\\pi/3\\approx5.48\\ \\mathrm J"},
      {text:"The cosine cancels in the signed work over the full turn. The source must pay for that work and the energy that ends in the brake.",
        math:"W_{\\rm net}=8\\pi\\ \\mathrm J,\\qquad W_{\\rm source}=8\\pi\\ \\mathrm J+Q\\approx30.61\\ \\mathrm J"},
      {text:"The source falls about 2.61 J short. Using the mean torque alone would have predicted a demand of only 25.13 J."},
    ],
    verify:"The two powered arcs contribute equally by reflection. Integrating from zero to 2π/3 and doubling gives 16π/3 + 8√3 joules. With the ripple amplitude reduced to 4 N·m the brake would never absorb energy.",
  },
  sections: [
    {
      title: 'Reserve one differential',
      steps: [
        {
          text: 'Look for a factor you can set aside. With an odd power of sine, save one sine with the angle differential. Every remaining pair of sines becomes one minus cosine squared.',
          math: String.raw`\sin^{2k+1}x\,dx=(1-\cos^2x)^k\sin x\,dx`,
        },
        {
          text: 'Now u equal to cosine turns the expression into a polynomial times negative du. An odd power of cosine works in the opposite direction. Save cosine, let u equal sine and keep the positive sign.',
        },
        {
          text: 'Assume nonnegative integer exponents. Zero is even. Two zero exponents leave the constant 1. For all other even pairs the simple substitutions leave a square root. Start with half-angle identities from the double-angle formula.',
          math: String.raw`\sin^2 x=\frac{1-\cos 2x}{2},\qquad\cos^2 x=\frac{1+\cos 2x}{2}`,
        },
        {
          text: 'A useful shortcut pairs sine with cosine before reducing powers. Each pair introduces a factor of one half. When integrating the result, keep the multiplier inside the angle as well.',
          math: String.raw`\sin x\cos x=\tfrac12\sin 2x`,
        },
      ],
    },
    {
      title: 'The tangent and secant pair',
      steps: [
        {
          text: 'Stay within an interval where cosine is nonzero. Two derivatives identify the useful factors.',
          math: String.raw`d(\tan x)=\sec^2x\,dx,\quad d(\sec x)=\sec x\tan x\,dx`,
        },
        {
          text: 'For a positive even power of secant, save two copies and turn the remaining pairs into one plus tangent squared. If tangent has an odd positive power and a secant is available, save a secant times a tangent instead.',
          math: String.raw`\sec^2x=1+\tan^2x`,
        },
        {
          text: 'One secant alone looks awkward. Multiply top and bottom by secant plus tangent. The numerator becomes the derivative of that denominator. Absolute value preserves the real logarithm on either sign branch.',
          math: String.raw`\int\sec x\,dx=\ln|\sec x+\tan x|+C`,
        },
        {
          text: 'For a single tangent, write sine over cosine and substitute cosine. The same logic handles a single cotangent by substituting sine on intervals free of zeros of sine.',
          math: String.raw`\int\tan x\,dx=-\ln|\cos x|+C`,
        },
      ],
    },
    {
      title: 'Which oscillations survive an average?',
      steps: [
        {
          text: 'Subtract or add the cosine angle identities to separate two frequencies. The difference frequency deserves attention. It becomes a constant when the two arguments match.',
          math: String.raw`2\cos A\cos B=\cos(A-B)+\cos(A+B)`,
        },
        {
          text: 'For two sines the sum-frequency term changes sign. A sine times a cosine gives a sum of sines.',
          math: String.raw`\begin{aligned}2\sin A\sin B&=\cos(A-B)-\cos(A+B)\\2\sin A\cos B&=\sin(A+B)+\sin(A-B)\end{aligned}`,
        },
        {
          text: 'Over one full turn, A cos(nθ + φ) or A sin(nθ + φ) has mean zero for any nonzero integer n. Its mean square is A²/2. A partial turn may leave an uncanceled wave. Variable positive speed ω changes how long the shaft spends at each angle. A small angle dθ takes time dθ/ω. Weight each signal value by that time, then divide the accumulated quantity by the full elapsed time.',
        },
        {
          text: 'For uniform angular speed the time mean equals the angle mean. Root mean square, or RMS, first squares the signal, then averages, then takes the nonnegative square root. It retains the original unit.',
          math: String.raw`T_{\rm rms}=\sqrt{\frac{1}{2\pi}\int_0^{2\pi}T(\theta)^2\,d\theta}`,
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A projected load over a quadrant',
      prompt:
        'Over a quarter turn a normalized bearing load is proportional to sine cubed times cosine squared. Find the integral of this angular factor from zero to π/2.',
      steps: [
        {
          text: 'Sine carries the odd power. Keep one sine with the differential. With u equal to cosine, the bounds run from 1 down to 0.',
          math: String.raw`I=-\int_1^0(1-u^2)u^2\,du`,
        },
        {
          text: 'Reverse the limits to remove the minus sign. Integrate the two polynomial terms separately.',
          math: String.raw`I=\left[\frac{u^3}{3}-\frac{u^5}{5}\right]_0^1=\frac{2}{15}`,
        },
      ],
      check:
        'On the open quadrant each factor is positive. Dropping the extra sine gives a larger integral, π/16, consistent with 2/15.',
    },
    {
      title: 'Quarter-turn cam work',
      prompt:
        'A prescribed driving torque is 12 sin² θ cos² θ N·m. The shaft rotates in the positive direction from zero to π/2. Find the work done by that torque.',
      steps: [
        {
          text: 'Pair one sine and one cosine twice. Reduce the remaining square. The angle now runs through one complete cosine cycle inside the integral.',
          math: String.raw`12\sin^2\theta\cos^2\theta=3\sin^2(2\theta)=\tfrac32(1-\cos4\theta)`,
        },
        {
          text: 'Rotational work is the integral of torque over angle in radians. The oscillatory term contributes the same endpoint value twice.',
          math: String.raw`W=\tfrac32\left[\theta-\frac{\sin4\theta}{4}\right]_0^{\pi/2}\mathrm J=\frac{3\pi}{4}\,\mathrm J`,
        },
      ],
      check:
        'Peak torque is 3 N·m, at π/4. The mean torque is 1.5 N·m. Multiplying that mean by the turn angle recovers about 2.36 J.',
    },
    {
      title: 'The odd secant left over',
      prompt:
        'Find an antiderivative of secant cubed on the open interval −π/2 < x < π/2. Neither an even power of secant nor a tangent is supplied.',
      steps: [
        {
          text: 'Use the previous week’s product rule in reverse. Call the integral I and choose u equal to secant and dv equal to secant squared times dx.',
          math: String.raw`I=\sec x\tan x-\int\sec x\tan^2x\,dx`,
        },
        {
          text: 'Replace tangent squared by secant squared minus one. The original integral reappears with a minus sign.',
          math: String.raw`2I=\sec x\tan x+\int\sec x\,dx`,
        },
        {
          text: 'Use the logarithmic primitive for secant and divide both terms by two. One arbitrary constant completes the antiderivative.',
          math: String.raw`I=\tfrac12\big(\sec x\tan x+\ln|\sec x+\tan x|\big)+C`,
        },
      ],
      check:
        'At zero the derivative of the first half-term is 1/2 and that of the logarithmic half-term is 1/2. Together they recover sec³ 0 = 1.',
    },
    {
      title: 'Should the vibration monitor flag this revolution?',
      prompt:
        'A pickup reads x = 6 cos θ mm over one forward revolution in 1 s. The shaft lingers near the extreme readings. Its measured timing law is dt/dθ = (1 + 0.5 cos 2θ)/(2π) seconds per radian. A monitor flags time RMS above 4.50 mm. Would an average over equally spaced angles give the same decision?',
      steps: [
        {
          text: 'The time per radian is always positive. Integrating it over a full turn gives 1 s because the doubled frequency has zero mean. Weight each squared reading by the time spent there.',
          math: String.raw`\frac{x_{\rm rms}^2}{\mathrm{mm}^2}=\frac{36}{2\pi}\int_0^{2\pi}\cos^2\theta\,(1+\tfrac12\cos 2\theta)\,d\theta`,
        },
        {
          text: 'Set c = cos 2θ. The square of the pickup signal introduces the same harmonic as the timing law. Keep the product before averaging.',
          math: String.raw`\frac{1+c}{2}\left(1+\frac c2\right)=\frac12+\frac34c+\frac14c^2`,
        },
        {
          text: 'Over angle, c has mean zero and c² has mean one half. The time mean square is 36(1/2 + 1/8) = 22.5 mm². The RMS is 4.743 mm, so the monitor flags this turn.',
        },
        {
          text: 'Giving every angle equal weight leaves 18 mm² and an RMS of 4.243 mm. That shortcut misses the flag.',
        },
      ],
      check:
        'At θ = 0 and π the pickup magnitude is greatest and each small angular interval takes three times as long as it does at π/2. The larger time RMS has the expected direction.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt: 'Which single substitution turns the integrand into a polynomial immediately?',
      math: String.raw`\int_0^{\pi/3}\sin^4 x\cos^3x\,dx`,
      options: [
        {
          text: 'Set u = sin x, saving one cosine.',
          feedback: 'The saved cosine supplies du. The other two give 1 − u².',
        },
        {
          text: 'Set u = cos x, saving one sine.',
          feedback: 'Three sines would remain, leaving a square root after converting the pairs.',
        },
        { text: 'Set u = 2x to change the frequency.', feedback: 'A change of frequency alone leaves both powers intact.' },
      ],
      correct: 0,
      hint: 'Which operation leaves only even powers of the factor supplying the differential?',
      solution: [
        {
          text: 'The new upper bound is √3/2. The remaining factor is polynomial and positive in the interval.',
          math: String.raw`\int_0^{\sqrt3/2}(u^4-u^6)\,du=\left[\frac{u^5}{5}-\frac{u^7}{7}\right]_0^{\sqrt3/2}`,
        },
      ],
      check:
        'A substitution with cosine can still be valid. It fails the requested one-step polynomial test.',
    },
    {
      kind: 'number',
      prompt: 'Integrate this even power over a half turn. Give three decimal places.',
      math: String.raw`\int_0^\pi\sin^4x\,dx`,
      label: 'Integral',
      unit: '',
      value: (3 * Math.PI) / 8,
      abs: 0.00055,
      slips: [
        {
          value: Math.PI / 4,
          feedback:
            'Averaging sine squared and then squaring drops the contribution from cosine squared in the expanded expression.',
        },
        {
          value: 3 / 8,
          feedback: 'That is the mean over the interval. Multiply by its width to recover the integral.',
        },
      ],
      hint: 'First square the half-angle expression for sine squared. Then reduce the cosine squared term too.',
      solution: [
        {
          text: 'One further half-angle identity supplies a constant in addition to the original one.',
          math: String.raw`\sin^4x=\frac38-\frac12\cos2x+\frac18\cos4x`,
        },
        {
          text: 'Both cosine terms integrate to zero over this particular interval. The constant contributes 3π/8, about 1.178.',
        },
      ],
      check:
        'Since sine to the fourth lies below sine squared on most of this interval, its integral must be below π/2.',
    },
    {
      kind: 'number',
      prompt: 'Compute the integral on its stated interval. Report three decimal places.',
      math: String.raw`\int_0^{\pi/4}\tan^2x\sec^4x\,dx`,
      label: 'Integral of product',
      unit: '',
      value: 8 / 15,
      abs: 0.00055,
      slips: [
        {
          value: 1 / 3,
          feedback: 'The differential uses one factor of secant squared. Another copy remains.',
        },
        { value: 2 / 15, feedback: 'Use a plus sign when writing secant squared in terms of tangent.' },
      ],
      hint: 'Let tangent supply the variable. How many powers of secant have you spent on du?',
      solution: [
        {
          text: 'With u equal to tangent the bounds become zero and one. Rewrite the spare secant squared as 1 + u².',
          math: String.raw`\int_0^1u^2(1+u^2)\,du=\frac13+\frac15=\frac8{15}\approx0.533`,
        },
      ],
      check:
        'The spare factor lies between one and two. The result should therefore lie between 1/3 and 2/3.',
    },
    {
      kind: 'choice',
      prompt:
        'A shaft turns at constant angular speed. Which pair of signals has a nonzero mean product over exactly one turn?',
      options: [
        {
          text: 'cos 2θ and cos 3θ',
          feedback: 'The product produces frequencies one and five, both of which complete whole cycles.',
        },
        { text: 'cos 2θ and sin 2θ', feedback: 'The product is half of sin 4θ. It has no constant term.' },
        {
          text: 'cos 2θ and cos(2θ + π/3)',
          feedback: 'The difference angle stays fixed. Half of its cosine survives averaging.',
        },
      ],
      correct: 2,
      hint: 'In a sum-and-difference identity, inspect the phase left when the variable parts cancel.',
      solution: [
        {
          text: 'Only the shifted cosine pair leaves a nonzero constant. The term at four times shaft frequency integrates to zero.',
          math: String.raw`\left\langle\cos2\theta\cos(2\theta+\pi/3)\right\rangle=\tfrac12\cos(\pi/3)=\tfrac14`,
        },
      ],
      check:
        'Changing the shift to π/2 would put the signals a quarter cycle apart and remove the mean product.',
    },
    {
      kind: 'number',
      prompt:
        'A displacement sensor reads 6 cos(2t) mm with time t in seconds. Find the mean displacement during the first π/6 seconds. Give three decimal places in millimeters.',
      math: String.raw`\bar x=\frac6\pi\int_0^{\pi/6}6\cos(2t)\,dt`,
      label: 'Mean displacement',
      unit: 'mm',
      value: (9 * Math.sqrt(3)) / Math.PI,
      abs: 0.00055,
      slips: [
        {
          value: 0,
          feedback: 'This sample covers only one sixth of the wave period. The negative half never appears.',
        },
        {
          value: (18 * Math.sqrt(3)) / Math.PI,
          feedback:
            'Differentiating sin(2t) supplies a factor of two. Its antiderivative needs the reciprocal.',
        },
      ],
      hint: 'The argument reaches π/3. Include the derivative of the angle in the antiderivative.',
      solution: [
        {
          text: 'Use the reciprocal angular rate, then divide by the sampling duration.',
          math: String.raw`\bar x=\frac{18}{\pi}\sin(\pi/3)\,\mathrm{mm}=\frac{9\sqrt3}{\pi}\,\mathrm{mm}\approx4.962\,\mathrm{mm}`,
        },
      ],
      check: 'The signal falls from 6 mm to 3 mm. Its mean must lie strictly between those readings.',
    },
  ],
  assignment: {
    title: 'Which drive meets the loss budget?',
    brief:
      'Two drives complete a turn at the same constant positive speed. Their torques in N·m are A = 8 + 3 cos θ + 4 sin 2θ and B = 8 + 3 cos θ + 4 cos θ. A simplified loss model gives heating power in watts as 0.25 times the numerical square of torque in N·m. Each drive has an average loss budget of 20 W. Use this model only.',
    deliverables: [
      'Find the work per full turn for each drive. State why averaging torque over angle gives the same answer as averaging over time.',
      'Expand each torque square and identify every cross term whose average survives. Report RMS torque and average loss.',
      'Recommend a drive against the stated budget. Describe what would need to change in your calculation if speed varied with angle.',
    ],
    review: [
      {
        text: 'Both waves ride on 8 N·m. Each variable part integrates to zero, giving 16π J of work per turn for either drive. Constant angular speed makes the elapsed time proportional to angle.',
      },
      {
        text: 'In each square, the terms mixing 8 with a single wave average to zero. The remaining cross term for A is 24 cos θ sin 2θ = 12(sin 3θ + sin θ), also with zero mean. For B the corresponding term is 24 cos² θ with mean 12. Combining the two cosine amplitudes before squaring gives an independent check.',
        math: String.raw`\begin{aligned}\langle A^2\rangle&=64+(9+16)/2=76.5\\\langle B^2\rangle&=64+49/2=88.5\end{aligned}`,
      },
      {
        text: 'The RMS torques are about 8.75 and 9.41 N·m. Predicted losses are 19.125 W and 22.125 W. Only drive A meets this budget.',
      },
      {
        text: 'If speed varies while remaining positive, integrate loss against elapsed time and divide by the actual period. Slow portions receive greater weight. The work integral still uses angle directly.',
        math: String.raw`dt=\frac{d\theta}{\omega(\theta)}`,
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §3.2 · Trigonometric Integrals',
      url: 'https://openstax.org/books/calculus-volume-2/pages/3-2-trigonometric-integrals',
      lookFor:
        'Mark the factor supplying each differential before you expand. Then try the product-to-sum examples with one frequency changed.',
    },
  ],
} satisfies Week
