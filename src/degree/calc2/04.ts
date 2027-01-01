import {factors} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/04'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[factors],
  id: '04',
  title: 'Partial fractions and method selection',
  question:
    'A carriage slows as it approaches its stop. How much time does the last part of the stroke consume?',
  goals: [
    'Divide an improper rational function and decompose the proper remainder over real factors.',
    'Integrate repeated linear and irreducible quadratic terms while respecting the original domain.',
    'Choose between direct substitution and partial fractions, and audit a proposed antiderivative.',
  ],
  needs: [
    'Divide and factor polynomials and complete a square.',
    'Solve a small linear system by matching coefficients.',
    'Recognize the derivatives of natural logarithm and inverse tangent.',
    'Factor x² + x − 2. Test both roots in the original polynomial and mark them before canceling factors in a fraction.',
  ],
  workshop: '04-02',
  sections: [
    {
      title: 'Check the denominator before expanding anything',
      steps: [
        {
          text: 'A rational function is a quotient of polynomials. Mark the real zeros of the denominator first. A common factor may cancel algebraically while its zero remains excluded from the original domain.',
        },
        {
          text: 'Compare the numerator with the derivative of the denominator. An exact constant multiple gives a logarithm immediately wherever the denominator stays nonzero.',
          math: String.raw`\int\frac{D'(x)}{D(x)}\,dx=\ln|D(x)|+C`,
        },
        {
          text: 'If the numerator has at least the same degree as the denominator, divide first. The polynomial part integrates term by term. The remainder has lower degree than its denominator.',
          math: String.raw`\frac{P}{D}=Q+\frac{R}{D},\quad \deg R<\deg D\quad(R\ne0)`,
        },
        {
          text: 'A rational function whose numerator degree is at least its denominator degree is called improper. An integral is improper for a different reason, such as an infinite endpoint or an unbounded integrand. The polynomial quotient in long division creates neither on a finite interval.',
        },
      ],
    },
    {
      title: 'Give each factor enough coefficients',
      steps: [
        {
          text: 'For a linear factor of multiplicity m include every power from one through m. For a repeated irreducible quadratic include a general linear numerator at each power. Here each line describes a block in the sum.',
          math: String.raw`\begin{aligned}(x-a)^m&\longrightarrow\sum_{j=1}^m\frac{A_j}{(x-a)^j}\\Q(x)^m&\longrightarrow\sum_{j=1}^m\frac{B_j x+C_j}{Q(x)^j}\end{aligned}`,
        },
        {
          text: 'After canceling common factors, the total number of unknown coefficients should match the degree of the remaining denominator. Missing a lower power can leave a system that no set of coefficients solves.',
        },
        {
          text: 'Multiply through by the full denominator. The result is a polynomial identity. Substituting a root into this identity is legitimate even though the original fraction was undefined at that point.',
        },
        {
          text: 'Evaluate at easy points or match coefficients of equal powers. Recombine the pieces before integrating. Testing at one ordinary point can catch a mistake, though it rarely proves the identity.',
        },
      ],
    },
    {
      title: 'Decide which primitive belongs to each piece',
      steps: [
        {
          text: 'A first power of a linear factor produces a logarithm. Higher powers use the power rule. The slope of the linear factor matters in both cases.',
          math: String.raw`\int\frac{dx}{(ax+b)^j}=\frac{(ax+b)^{1-j}}{a(1-j)},\quad a\ne0,\ j>1`,
        },
        {
          text: 'A general antiderivative also carries an arbitrary constant. In a quadratic term, split the numerator into a multiple of the denominator derivative and a constant. Complete the square in what remains.',
          math: String.raw`\int\frac{du}{u^2+c^2}=\frac1c\arctan\frac uc+C,\quad c>0`,
        },
        {
          text: 'For a repeated quadratic the derivative part still integrates by substitution. The constant part can use u = c tan θ. The remaining cosine power is even and can be reduced with the identities from week two.',
          math: String.raw`\frac{du}{(u^2+c^2)^j}=c^{1-2j}\cos^{2j-2}\theta\,d\theta`,
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A quotient with a polynomial part',
      prompt: 'Find the accumulated value of (x³ + 3x² + x + 7)/(x² + 1) between zero and one.',
      steps: [
        {
          text: 'The denominator is positive throughout. Divide the leading powers x³ and x² to find the first quotient term x. Subtract x(x² + 1) from the numerator. That leaves 3x² + 7. Subtract 3(x² + 1) and only 4 remains. Its degree is now smaller than two.',
          math: String.raw`\frac{x^3+3x^2+x+7}{x^2+1}=x+3+\frac4{x^2+1}`,
        },
        {
          text: 'The remainder has the inverse tangent form. The upper endpoint gives π/4 before multiplication by four.',
          math: String.raw`\left[\frac{x^2}{2}+3x+4\arctan x\right]_0^1=\frac72+\pi`,
        },
      ],
      check:
        'The polynomial part contributes 3.5. The remainder stays between 2 and 4, so the result should lie between 5.5 and 7.5.',
    },
    {
      title: 'A repeated root and a quadratic together',
      prompt: 'Integrate (3x² + x + 2) divided by x²(x² + 1) from x = 1 to x = 2.',
      steps: [
        {
          text: 'The denominator has degree four. Keep two separate powers of x and a linear numerator over the irreducible quadratic.',
          math: String.raw`\frac{3x^2+x+2}{x^2(x^2+1)}=\frac Ax+\frac B{x^2}+\frac{Cx+D}{x^2+1}`,
        },
        {
          text: 'Clear the denominators. The constant and linear coefficients immediately give B = 2 and A = 1. The cubic coefficient must vanish, giving C = −1. The quadratic coefficient gives D = 1.',
          math: String.raw`3x^2+x+2=(A+C)x^3+(B+D)x^2+Ax+B`,
        },
        {
          text: 'The last numerator is −x + 1. Its first term is −1/2 times the derivative of x² + 1, giving a negative half logarithm. The constant gives an inverse tangent, and integrating 2/x² gives −2/x.',
          math: String.raw`\left[\ln x-\frac2x-\tfrac12\ln(x^2+1)+\arctan x\right]_1^2`,
        },
        {
          text: 'Combine the two logarithm changes before evaluating. The reciprocal contributes positive one.',
          math: String.raw`\ln 2+1-\tfrac12\ln(5/2)+\arctan 2-\tfrac\pi4\approx1.557`,
        },
      ],
      check:
        'At x = 1 both the original fraction and its decomposition give 3. At x = 2 both give 0.8. The exact polynomial identity checks the intervening values.',
    },
    {
      title: 'Audit a table entry without trusting its notation',
      prompt:
        'A table gives half the sum of arctan x and x/(1 + x²) as an antiderivative of 1/(1 + x²)². Verify it and find the integral from zero to one.',
      steps: [
        {
          text: 'Differentiate the quotient with the quotient rule. Its numerator becomes 1 − x². The other derivative has one fewer denominator factor.',
          math: String.raw`F'(x)=\tfrac12\left(\frac1{1+x^2}+\frac{1-x^2}{(1+x^2)^2}\right)`,
        },
        {
          text: 'Bring both terms over the same denominator. The squared terms cancel, leaving exactly the proposed integrand. The endpoint calculation follows.',
          math: String.raw`F(1)-F(0)=\frac\pi8+\frac14`,
        },
      ],
      check:
        'Substituting x = tan θ would instead give the integral of cosine squared from zero to π/4. The two routes agree.',
    },
    {
      title: 'What belongs in the missing calibration row?',
      prompt:
        'During a 2 s test a flow model returns Q = 12(u² − 1)/(u² + u − 2) mL/s, where u = t/(1 s). A lookup fails at u = 1. If the true rate extends continuously from this model, what reading belongs there? Calculate the volume delivered and test whether the repair survives a change of numerator to u² − 0.99.',
      steps: [
        {
          text: 'Check the roots before dividing. Only u = 1 lies in the test window. On either side the numerator and denominator share a factor.',
          math: String.raw`\frac{(u-1)(u+1)}{(u-1)(u+2)}=1-\frac1{u+2}\quad (u\ne 1,\ u\ne -2)`,
        },
        {
          text: 'The common limit gives 8.00 mL/s. With dt = (1 s) du, integration of the repaired rate produces a logarithm of an endpoint ratio.',
          math: String.raw`V=12\left[2-\ln\frac42\right]\mathrm{mL}\approx15.682\,\mathrm{mL}`,
        },
        {
          text: 'Changing the numerator leaves a nonzero residue at u = 1. The added term contains a reciprocal of u − 1.',
          math: String.raw`\frac{0.01}{(u-1)(u+2)}=\frac{0.01}{3}\left(\frac1{u-1}-\frac1{u+2}\right)`,
        },
        {
          text: 'The rate now grows without bound with opposite signs on the two sides. No single replacement sample can make this law continuous. Return the revised model for review.',
        },
      ],
      check:
        'The repaired original rate rises from 6 to 9 mL/s. Its volume lies between 12 and 18 mL. Assigning an arbitrary finite value at one point would leave that integral unchanged, but continuity fixes the reading.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt: 'Find the area on the specified interval. Report three decimal places.',
      math: String.raw`\int_0^1\frac7{(2x+1)(x+3)}\,dx`,
      label: 'Area',
      unit: '',
      value: (7 / 5) * Math.log(9 / 4),
      abs: 0.00055,
      slips: [
        {
          value: (7 / 5) * Math.log(27 / 4),
          feedback: 'Check the factor of one half when integrating the term with denominator 2x + 1.',
        },
      ],
      hint: 'Clear the denominators and substitute −1/2 and −3 into the resulting identity.',
      solution: [
        {
          text: 'The numerators over 2x + 1 and x + 3 are respectively 14/5 and −7/5. The first linear factor has slope two.',
          math: String.raw`\frac75[\ln(2x+1)-\ln(x+3)]_0^1=\frac75\ln(9/4)\approx1.135`,
        },
      ],
      check:
        'The integrand is positive and decreasing from 7/3 to 7/12. The answer falls between those bounds.',
    },
    {
      kind: 'choice',
      prompt:
        'A proposed primitive of 1/(x − 2) is ln(x − 2). Work with real functions on the interval from 0 to 1. Which response is sound?',
      options: [
        {
          text: 'Use ln(x − 2) as written.',
          feedback: 'The proposed real logarithm is undefined on the entire interval.',
        },
        {
          text: 'Use ln(2 − x) on this interval.',
          feedback:
            'Its argument stays positive and its derivative is −1/(2 − x), which equals the integrand.',
        },
        {
          text: 'Use −ln(2 − x) on this interval.',
          feedback:
            'The inner derivative already supplies the minus sign. This extra minus reverses the derivative.',
        },
      ],
      correct: 1,
      hint: 'Determine the sign of x − 2 before taking a real logarithm.',
      solution: [
        {
          text: 'Write the general primitive with an absolute value. On this interval the absolute value equals 2 − x.',
          math: String.raw`[\ln|x-2|]_0^1=\ln1-\ln2=-\ln2`,
        },
      ],
      check: 'The original denominator is negative throughout. The definite integral must be negative too.',
    },
    {
      kind: 'number',
      prompt: 'Integrate this rational function. Give three decimal places.',
      math: String.raw`\int_0^2\frac{x^3}{x^2+4}\,dx`,
      label: 'Accumulated value',
      unit: '',
      value: 2 - 2 * Math.log(2),
      abs: 0.00055,
      slips: [
        {
          value: 2,
          feedback: 'Division leaves a proper remainder. Its sign reduces the area under the line x.',
        },
        {
          value: 2 - 4 * Math.log(2),
          feedback: 'The derivative of x² + 4 contains 2x. Revisit the multiplier in front of the logarithm.',
        },
      ],
      hint: 'Subtract x times the denominator from the numerator. Compare the remainder with the derivative of the denominator.',
      solution: [
        {
          text: 'Division leaves −4x. Its integral over the denominator is −2 times a logarithm.',
          math: String.raw`\left[\tfrac12 x^2-2\ln(x^2+4)\right]_0^2=2-2\ln2\approx0.614`,
        },
      ],
      check:
        'For x between zero and two, x²/(x² + 4) is at most one half. The area cannot exceed the area under x/2, which is one.',
    },
    {
      kind: 'number',
      prompt: 'Compute the integral after completing the square. Give three decimal places.',
      math: String.raw`\int_0^2\frac{2x+1}{x^2-2x+5}\,dx`,
      label: 'Integral after shifting the center',
      unit: '',
      value: 3 * Math.atan(0.5),
      abs: 0.00055,
      slips: [
        {
          value: 0,
          feedback:
            'The derivative part cancels by symmetry. The constant remaining in the numerator still contributes.',
        },
        {
          value: 6 * Math.atan(0.5),
          feedback:
            'The squared scale in the denominator is 4. The arctangent primitive needs a factor of one half.',
        },
      ],
      hint: 'Write the numerator as 2x − 2 plus a constant. Compare the denominator at the two endpoints.',
      solution: [
        {
          text: 'With u = x − 1 the bounds become −1 and 1. The odd term integrates to zero.',
          math: String.raw`\int_{-1}^1\frac{2u+3}{u^2+4}\,du=\frac32[\arctan(u/2)]_{-1}^1`,
        },
        { text: 'Inverse tangent is odd. The result is 3 arctan(1/2), about 1.391.' },
      ],
      check:
        'The surviving integrand lies between 3/5 and 3/4 over a width of two. Its area lies between 1.2 and 1.5.',
    },
    {
      kind: 'choice',
      prompt:
        'A decomposition has a denominator factor (x² + 9)². Without assuming symmetry, how many independent real coefficients does this block require before solving?',
      options: [
        {
          text: 'Two, one constant for each power.',
          feedback:
            'A quadratic factor permits a numerator with a linear term. The original rational function may have odd terms.',
        },
        {
          text: 'Three, a linear numerator over the square and a constant over the first power.',
          feedback: 'There is no reason to exclude a linear term from the first-power numerator.',
        },
        {
          text: 'Four, a linear numerator at each of the two powers.',
          feedback:
            'The two powers each need a slope and a constant to represent a general proper numerator.',
        },
      ],
      correct: 2,
      hint: 'Compare the degree of this block with the number of coefficients in a general polynomial of one lower degree.',
      solution: [
        {
          text: 'Recombining the two pieces must allow a general cubic numerator. The four coefficients supply that freedom.',
          math: String.raw`\frac{Ax+B}{x^2+9}+\frac{Cx+D}{(x^2+9)^2}`,
        },
      ],
      check:
        'For an even input some coefficients may work out to zero. The full representation allows that outcome without presuming it.',
    },
  ],
  assignment: {
    title: 'Set a realistic stroke deadline',
    brief:
      'A programmed slide starts at x = 0 and moves toward L = 0.45 m. Write s = x/L. Its prescribed positive speed is v₀(1 − s)(1 + 2s), with v₀ = 0.030 m/s, for 0 ≤ s < 1. Assume continuous motion following this exact law. A cycle allows 25 s to reach 99% travel.',
    deliverables: [
      'Derive elapsed time as a function of s from speed. Use partial fractions and state the units of the prefactor.',
      'Find the times to 90% and 99%. How much of the total time to 99% goes into those last nine percentage points?',
      'Decide whether this setting meets the deadline and find the smallest v₀ that would. Explain whether increasing v₀ to a finite value would ever give exact full travel in finite time under this law.',
    ],
    review: [
      {
        text: 'Use dt = dx/v and dx = L ds. Write the two numerators as A and B above 1 − s and 1 + 2s. Clearing factors gives 1 = A(1 + 2s) + B(1 − s). Substituting s = 1 and s = −1/2 into this polynomial identity gives A = 1/3 and B = 2/3.',
        math: String.raw`\frac1{(1-s)(1+2s)}=\frac{1/3}{1-s}+\frac{2/3}{1+2s}`,
      },
      {
        text: 'The first denominator decreases with s. Its logarithm enters with a minus sign. The lower endpoint gives zero and the prefactor has units of time.',
        math: String.raw`t(s)=\frac L{3v_0}\ln\frac{1+2s}{1-s}`,
      },
      {
        text: 'The prefactor is 5 s. The two times are 16.66 s and 28.49 s. The last 9% of full travel before the target takes 11.82 s, about 41.5% of the time to target. Use unrounded times in the subtraction.',
      },
      {
        text: 'Differentiate t(s) to recover L divided by the prescribed speed. The pole at s = 1 remains because the numerator of dt/ds stays positive. The initial choice misses the deadline. The threshold is L ln(298)/(3 × 25 s), about 0.0341826 m/s. A setting of 0.0342 m/s would suffice in this model. The logarithm grows without bound as s tends to one, so no finite speed scale gives exact arrival.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §3.4 · Partial Fractions',
      url: 'https://openstax.org/books/calculus-volume-2/pages/3-4-partial-fractions',
      lookFor:
        'Compare repeated linear factors with irreducible quadratic factors. Count the unknown coefficients before solving.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §3.5 · Other Strategies for Integration',
      url: 'https://openstax.org/books/calculus-volume-2/pages/3-5-other-strategies-for-integration',
      lookFor:
        'Practice checking a table or symbolic answer by differentiation on the interval where the original integral is defined.',
    },
  ],
} satisfies Week
