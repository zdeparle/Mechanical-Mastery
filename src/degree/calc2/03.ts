import {branch} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/03'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[branch],
  id: '03',
  title: 'Trigonometric substitution',
  question:
    'How much material lies between two cuts through an elliptical blank, and which branch of the square root describes its edge?',
  goals: [
    'Match a quadratic radical to a trigonometric identity after completing the square.',
    'Choose an angle interval that fixes both the sign and the inverse function.',
    'Carry a substitution through its differential and bounds, then check a physical area or length.',
  ],
  needs: [
    'Use the Pythagorean identities and the ranges of inverse sine and inverse tangent.',
    'Integrate sine and cosine powers and secant cubed.',
    'Check the domain of a real square root.',
    'Choose an angle whose sine is −3/5 in the principal range of inverse sine. Its cosine must be +4/5. If you got −4/5, check the quadrant you chose.',
  ],
  workshop: '01-02',
  sections: [
    {
      title: 'A square root keeps its sign',
      steps: [
        {
          text: 'Picture the top half of a circle of radius a, with a positive. At coordinate x, its height is nonnegative. Set x equal to a times sine so that the Pythagorean identity removes the difference inside the root.',
          math: String.raw`\sqrt{a^2-x^2}=a\sqrt{\cos^2\theta}=a|\cos\theta|`,
        },
        {
          text: 'Choose the interval from −π/2 to π/2. Sine covers the full width once and cosine stays nonnegative. Within this interval you can drop the absolute value. The differential brings its own cosine.',
          math: String.raw`x=a\sin\theta,\quad dx=a\cos\theta\,d\theta`,
        },
        {
          text: 'If the original integrand has the radical in a denominator, check whether a bound makes it zero. A cancellation after substitution cannot by itself justify evaluating at a singular endpoint. Take a one-sided limit there.',
        },
      ],
    },
    {
      title: 'Select a branch for the other quadratics',
      steps: [
        {
          text: 'For a sum of squares use tangent on its principal interval, strictly between −π/2 and π/2. Secant is positive there and tangent is increasing.',
          math: String.raw`\begin{aligned}x&=a\tan\theta,\quad dx=a\sec^2\theta\,d\theta\\ \sqrt{a^2+x^2}&=a\sec\theta\end{aligned}`,
        },
        {
          text: 'For a difference with the variable square first, the real domain has two pieces. On the right piece use a positive secant and angles from zero up to, but excluding, π/2.',
          math: String.raw`x=a\sec\theta,\quad \sqrt{x^2-a^2}=a\tan\theta`,
        },
        {
          text: 'On the left piece use a negative multiplier with the same angle interval. The height stays nonnegative and the coordinate decreases as the angle increases. Decreasing bounds are part of the substitution.',
          math: String.raw`x=-a\sec\theta,\quad dx=-a\sec\theta\tan\theta\,d\theta`,
        },
        {
          text: 'For an indefinite integral, recover the angle and every trig factor from the original variable. For a definite integral, change both limits and finish entirely in the angle variable.',
        },
      ],
    },
    {
      title: 'Inspect the numerator and the center first',
      steps: [
        {
          text: 'Before selecting an angle, look for the derivative of the expression under the root. An ordinary substitution might remove the whole radical in one line.',
          math: String.raw`\int x\sqrt{a^2-x^2}\,dx=-\tfrac13(a^2-x^2)^{3/2}+C`,
        },
        {
          text: 'A linear term inside a quadratic signals a shifted center. Complete the square before deciding which family applies. The following height is real only between −5 and 1.',
          math: String.raw`5-4x-x^2=9-(x+2)^2`,
        },
        {
          text: 'Use the signed displacement x + 2 from the center. A point left of −2 must give a negative angle on this branch. Dividing by the radius makes the argument of inverse sine dimensionless.',
          math: String.raw`\theta=\arcsin\big((x+2)/3\big)`,
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Area beyond a circular chord',
      prompt:
        'A round plate has radius 30 mm. A vertical chord lies 15 mm to the right of its center. Find the area of the smaller piece.',
      steps: [
        {
          text: 'Take vertical slices on the right. The positive root gives only the upper half of each slice, so double the height. Write R for the radius.',
          math: String.raw`A=2\int_{R/2}^R\sqrt{R^2-x^2}\,dx`,
        },
        {
          text: 'Set x equal to R sin θ. The lower angle is π/6 and the upper angle is π/2. The square root and the differential each contribute one cosine.',
          math: String.raw`A=2R^2\int_{\pi/6}^{\pi/2}\cos^2\theta\,d\theta`,
        },
        {
          text: 'Reduce cosine squared and evaluate. Both powers of length remain in the prefactor.',
          math: String.raw`A=R^2\left[\theta+\frac{\sin2\theta}2\right]_{\pi/6}^{\pi/2}=R^2\left(\frac\pi3-\frac{\sqrt3}{4}\right)`,
        },
        {
          text: 'The piece has area about 552.77 mm². A sector with central angle 2π/3 minus the triangle joining the center and chord ends gives the same expression.',
        },
      ],
      check:
        'The piece fits inside a rectangle 15 mm wide and about 52 mm high. An area above 780 mm² would be impossible.',
    },
    {
      title: 'A distance ratio inside a logarithm',
      prompt:
        'A source sits at (0, a), with a positive. At each (x, 0) on the segment 0 ≤ x ≤ a, weight the strip dx by the reciprocal of its distance from the source. What is the accumulated weight?',
      steps: [
        {
          text: 'The integral has no residual length unit. Substituting x equal to a tan θ changes the upper bound to π/4.',
          math: String.raw`I=\int_0^a\frac{dx}{\sqrt{a^2+x^2}}=\int_0^{\pi/4}\sec\theta\,d\theta`,
        },
        {
          text: 'Secant and tangent are positive at the upper endpoint. The lower argument of the logarithm is one.',
          math: String.raw`I=[\ln(\sec\theta+\tan\theta)]_0^{\pi/4}=\ln(1+\sqrt2)\approx0.881`,
        },
        {
          text: 'At a variable upper bound b, tan θ = b/a and sec θ = √(a² + b²)/a. Their sum gives a dimensionless ratio inside the logarithm. The lower endpoint contributes ln 1 = 0.',
          math: String.raw`I(b)=\ln\frac{b+\sqrt{a^2+b^2}}{a}`,
        },
      ],
      check:
        'Over the original segment, distance lies between a and √2 times a. The integral should therefore lie between 1/√2 and 1, independent of the scale a.',
    },
    {
      title: 'Return from a secant substitution',
      prompt:
        'Find an antiderivative of 1 divided by x² times the square root of x² − 1, on x greater than one. Both factors are in the denominator.',
      steps: [
        {
          text: 'Choose x equal to secant with angle in the first quadrant. The tangent supplied by the derivative cancels the positive root.',
          math: String.raw`\int\frac{dx}{x^2\sqrt{x^2-1}}=\int\frac{\sec\theta\tan\theta}{\sec^2\theta\tan\theta}\,d\theta`,
        },
        {
          text: 'The resulting integral is the integral of cosine. Sine equals tangent divided by secant on the selected interval.',
          math: String.raw`\sin\theta+C=\frac{\sqrt{x^2-1}}{x}+C`,
        },
      ],
      check:
        'Differentiating the ratio gives a numerator of x² − (x² − 1), exactly one after putting the terms over the common denominator.',
    },
    {
      title: 'Time a pass between two optical gates',
      prompt:
        'A slider moves right. Between x = −40 mm and x = +30 mm its speed is 100√(1 − (x/A)²) mm/s, with A = 50 mm. Would using the central speed throughout predict gate-to-gate time within 0.04 s?',
      steps: [
        {
          text: 'Rightward motion gives positive dx, so each strip takes time dx/v. Set x = A sin θ. Both gate coordinates lie on the branch −π/2 < θ < π/2, where cosine is positive.',
          math: String.raw`\sqrt{1-(x/A)^2}=|\cos\theta|=\cos\theta,\qquad dx=A\cos\theta\,d\theta`,
        },
        {
          text: 'The cosine cancels. The lower angle is negative, so the elapsed angular interval is the sum of two positive acute angles.',
          math: String.raw`\Delta t=\frac{50\,\mathrm{mm}}{100\,\mathrm{mm/s}}\left(\arcsin\frac35+\arcsin\frac45\right)`,
        },
        {
          text: 'The two angles are complementary in a 3–4–5 triangle. The transit takes π/4 s, about 0.7854 s. Dividing 70 mm by the central speed gives 0.7000 s, short by 0.0854 s. The shortcut fails.',
        },
      ],
      check:
        'The speed ranges from 60 to 100 mm/s during this pass. That bounds the time between 0.700 and 1.167 s. Reversing travel would require a negative velocity along the same axis.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'On the interval from −4 to −2√2, set x = −2 sec θ with θ in the first quadrant. Which transformed interval follows the original direction?',
      options: [
        {
          text: 'From π/4 to π/3',
          feedback: 'Those are the correct angle values in reverse order. Here x decreases when θ increases.',
        },
        {
          text: 'From π/3 to π/4',
          feedback:
            'The initial secant is 2 and the final secant is √2. The negative multiplier reverses the direction.',
        },
        {
          text: 'From −π/3 to −π/4',
          feedback:
            'Those angles lie outside the stated first-quadrant branch. The sign of the tangent would also change.',
        },
      ],
      correct: 1,
      hint: 'Solve for cosine at each endpoint using cos θ = −2/x.',
      solution: [
        {
          text: 'Starting at x = −4 gives cosine one half. Ending at x = −2√2 gives cosine 1/√2. The derivative has a negative sign.',
          math: String.raw`dx=-2\sec\theta\tan\theta\,d\theta`,
        },
      ],
      check:
        'Integrating a positive function from left to right must still give a positive answer after the change of variable.',
    },
    {
      kind: 'number',
      prompt: 'Evaluate the following integral. Give four decimal places.',
      math: String.raw`\int_0^3\frac{dx}{(16+x^2)^{3/2}}`,
      label: 'Definite integral',
      unit: '',
      value: 3 / 80,
      abs: 0.000051,
      slips: [
        {
          value: 3 / 20,
          feedback: 'The denominator contributes 4 cubed. The differential supplies only one power of 4.',
        },
        {
          value: 3 / 64,
          feedback: 'This upper bound treats the integrand as its initial value for the entire interval.',
        },
      ],
      hint: 'Use x = 4 tan θ. At the upper bound, the opposite and adjacent sides of a right triangle are 3 and 4.',
      solution: [
        {
          text: 'The secant cubed in the denominator cancels all but one reciprocal secant.',
          math: String.raw`\frac{4}{64}\int_0^{\arctan(3/4)}\cos\theta\,d\theta=\frac1{16}\frac35=0.0375`,
        },
      ],
      check: 'The integrand decreases from 1/64 to 1/125. The answer lies between 3/125 and 3/64.',
    },
    {
      kind: 'number',
      prompt: 'Find the area under the shifted arc. Enter three decimal places.',
      math: String.raw`\int_{-2}^0\sqrt{-4x-x^2}\,dx`,
      label: 'Area in square units',
      unit: '',
      value: Math.PI,
      abs: 0.00055,
      slips: [
        {
          value: 2 * Math.PI,
          feedback: 'This interval covers only half of the upper semicircle. Locate its center.',
        },
      ],
      hint: 'Complete the square. Which point in the interval lies directly above the center?',
      solution: [
        {
          text: 'The radicand is 4 − (x + 2)². Substitute x + 2 = 2 sin θ. The transformed interval covers one quadrant.',
          math: String.raw`4\int_0^{\pi/2}\cos^2\theta\,d\theta=\pi\approx3.142`,
        },
      ],
      check: 'A quarter disk of radius two has area π, independently of its horizontal position.',
    },
    {
      kind: 'choice',
      prompt: 'Which substitution turns the integral into a constant times a single power of the new variable?',
      math: String.raw`\int_0^2\frac{x}{\sqrt{25-x^2}}\,dx`,
      options: [
        {
          text: 'Set u = 25 − x².',
          feedback:
            'The numerator supplies the derivative up to a constant. The result is a single power of u.',
        },
        {
          text: 'Set x = 5 tan θ.',
          feedback:
            'Tangent simplifies a sum of squares. Here it creates a difference involving tangent squared.',
        },
        {
          text: 'Set x = 5 sec θ.',
          feedback: 'On real branches the magnitude of that x is at least 5, outside the given interval.',
        },
      ],
      correct: 0,
      hint: 'Look at the full numerator before looking for an angle.',
      solution: [
        {
          text: 'The new limits run from 25 to 21. The derivative contributes a factor of −1/2.',
          math: String.raw`-\tfrac12\int_{25}^{21}u^{-1/2}\,du=5-\sqrt{21}`,
        },
      ],
      check:
        'The answer is positive and below 1. A sine substitution would also work, with an extra conversion step.',
    },
    {
      kind: 'number',
      prompt:
        'Compute the average of this dimensionless length factor over the unit interval. Report three decimal places.',
      math: String.raw`\int_0^1\sqrt{1+s^2}\,ds`,
      label: 'Mean length factor',
      unit: '',
      value: (Math.SQRT2 + Math.log1p(Math.SQRT2)) / 2,
      abs: 0.00055,
      slips: [
        {
          value: Math.log1p(Math.SQRT2),
          feedback: 'That would average the reciprocal length factor. This integrand never falls below one.',
        },
      ],
      hint: 'After s = tan θ, the remaining integral is the odd secant power from the previous week.',
      solution: [
        {
          text: 'The upper bound becomes π/4. Combine the secant from the root with the two from the differential.',
          math: String.raw`\int_0^{\pi/4}\sec^3\theta\,d\theta=\tfrac12[\sec\theta\tan\theta+\ln(\sec\theta+\tan\theta)]_0^{\pi/4}`,
        },
        { text: 'The lower value is zero. The result is half the sum of √2 and ln(1 + √2), about 1.148.' },
      ],
      check:
        'The integrand lies between 1 and √2. Its positive second derivative also puts its average above the midpoint value √1.25.',
    },
  ],
  assignment: {
    title: 'Check an elliptical blank against a mass limit',
    brief:
      'An elliptical sheet has horizontal and vertical semiaxes of 100 and 40 mm, centered at the origin. Keep only the portion between x = −60 mm and x = 60 mm. The sheet has uniform density 2700 kg/m³ and nominal thickness 1.20 mm. The drawing allows thickness up to 5% above nominal. Ignore kerf and holes. The finished piece must have a mass of at most 30 g.',
    deliverables: [
      'Use the ellipse equation to express the height of a full vertical slice. Identify a dimensionless sine substitution and its angle bounds.',
      'Find the retained area and nominal mass. Compare the area with an enclosing rectangle.',
      'Compute the worst-case mass for this tolerance. Recommend a maximum thickness that respects the limit without rounding upward.',
    ],
    review: [
      {
        text: 'Write a = 100 mm and b = 40 mm. From (x/a)² + (y/b)² = 1, the top and bottom heights are ±b√(1 − (x/a)²). Their difference gives the full slice. The endpoints correspond to angles −arcsin 0.6 and +arcsin 0.6. Symmetry allows integration over the upper right quarter and multiplication by four.',
        math: String.raw`A=4b\int_0^{60}\sqrt{1-(x/a)^2}\,dx`,
      },
      {
        text: 'Use x = a sin θ. The radical and dx together give the integral of 4ab cos² θ from zero to arcsin 0.6. Its primitive is 2ab(θ + sin θ cos θ). At the upper bound cosine is 0.8. The enclosing 120 by 80 mm rectangle has area 9600 mm².',
        math: String.raw`A=2ab(\arcsin 0.6+0.6\cdot0.8)\approx8988.01\,\mathrm{mm}^2`,
      },
      {
        text: 'The density is 0.0027 g/mm³. Multiply area by thickness and density. The nominal mass is 29.12 g. At 1.26 mm it reaches 30.58 g, beyond the limit.',
      },
      {
        text: 'Divide 30 g by density times area. The maximum is about 1.23621 mm. A stated upper limit of 1.236 mm would meet this model if the other inputs are exact.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §3.3 · Trigonometric Substitution',
      url: 'https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution',
      lookFor:
        'For each identity, identify the angle range before taking a square root. Compare a definite calculation with one that requires returning to x.',
    },
  ],
} satisfies Week
