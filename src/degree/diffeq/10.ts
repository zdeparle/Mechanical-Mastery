import figures from '../figures/diffeq/10'
import type { Week } from '../types'

export default {
  figures,
  id: '10',
  title: 'Series solutions and singular points',

  question:
    'The cross section of a conducting fin varies along its length. How can you calculate temperatures near one end when constant-coefficient exponentials no longer solve the equation?',
  goals: [
    'Distinguish an ordinary point from regular and irregular singular points of a linear equation.',
    'Generate a local series from initial data, checking coefficient indices and the residual of a truncated solution.',
    'Recover candidate leading exponents by the Frobenius method and identify cases requiring a logarithm.',
  ],
  needs: [
    'Differentiate and reindex a convergent power series.',
    'Use factorials, the ratio test and a radius of convergence.',
    'Recognize a second-order linear equation in standard form.',
  ],
  sections: [
    {
      title: 'Choose an expansion center by inspecting the equation',
      steps: [
        {
          text: 'Write a homogeneous linear equation in the form y″ + p(x)y′ + q(x)y = 0 wherever the leading coefficient is nonzero. Cancel any removable common factor when classifying the normalized coefficients and check the original equation at the point.',
        },
        {
          text: 'An ordinary point a is one where both normalized coefficients are analytic. A power series in z = x − a then represents the unique local solution for each prescribed pair of initial values. The two leading coefficients are y(a) and y′(a).',
        },
        {
          text: 'A disk in the complex plane free of coefficient singularities about an ordinary point provides a guaranteed region of convergence for the solution series. A particular solution may extend farther. A real denominator that never vanishes on the real line can still have complex zeros limiting the guarantee.',
        },
        {
          text: 'When the equation models distance or time, first choose a reference scale or track the units of each coefficient. In a dimensional series, aₙ carries the units of the solution divided by the independent variable to power n.',
        },
      ],
    },
    {
      title: 'Make every power start at a known index',
      steps: [
        {
          text: 'At an ordinary point expand the solution and differentiate term by term. Reindex the derivatives to align the same power zⁿ.',
          math: String.raw`y=\sum_{n=0}^\infty a_n z^n,\qquad y'=\sum_{n=0}^\infty(n+1)a_{n+1}z^n`,
        },
        {
          text: 'The second derivative lowers the power by two, so each coefficient comes from a term two positions later.',
          math: String.raw`y''=\sum_{n=0}^\infty(n+2)(n+1)a_{n+2}z^n`,
        },
        {
          text: 'Multiplication by z shifts the first nonzero power up by one. Handle any isolated constant term before comparing the general coefficient. Set the coefficient of each power in the differential equation to zero to obtain a recurrence.',
        },
        {
          text: 'Substitute a finite polynomial back into the original equation. Two differentiations can reduce the order of the first omitted term by two. A small residual tests local consistency. To convert it into a solution error bound one also needs control of how errors propagate.',
        },
      ],
    },
    {
      title: 'Allow a noninteger leading power',
      steps: [
        {
          text: 'At a singular point z = 0, inspect zp and z²q. When both extend analytically there, the singular point is regular. Otherwise the standard regular-singular argument does not apply.',
        },
        {
          text: 'For positive z try a Frobenius series with nonzero leading coefficient. Set p₀ and q₀ to the limiting values of zp and z²q. Multiply the equation by z². For a leading term a₀zʳ, the three contributions to the coefficient of zʳ are a₀r(r − 1), p₀a₀r and q₀a₀. Their sum must vanish. Dividing by a₀ gives the indicial equation.',
          math: String.raw`y=z^r\sum_{n=0}^\infty a_n z^n,\qquad r(r-1)+p_0r+q_0=0`,
        },
        {
          text: 'Two distinct real exponents whose difference is nonintegral provide two independent series on the positive side near the point. With a repeated root or a nonzero integer difference, examine the recurrence carefully. An independent second solution can involve a logarithm.',
        },
        {
          text: 'The physical domain may reject a mathematically valid singular branch. State whether finite displacement, bounded heat flux or another condition is actually required before discarding it.',
        },
      ],
    },
    {title:'What comes after the indicial root?',steps:[
      {text:'For x > 0 consider a dimensionless equation with a regular singular point at zero. The term x²y′ shifts each power up one place, so one trial power cannot usually balance the whole equation.',
        math:'x^2y\'\'+x(1+x)y\'-\\tfrac19y=0'},
      {text:'Normalize the first coefficient to one. The unshifted terms contribute a factor (n + r)² − 1/9. At n = 0 this gives r = ±1/3. Follow the larger root.',
        math:'y=\\sum_{n=0}^\\infty a_n x^{n+r},\\qquad a_0=1,\\quad r=\\tfrac13'},
      {text:'To reach exponent n + r from x²y′, start with the preceding power. It brings down n − 1 + r. The resulting equation for n ≥ 1 is',
        math:'\\big[(n+r)^2-\\tfrac19\\big]a_n+(n-1+r)a_{n-1}=0'},
      {text:'At n = 1 the two factors are 5/3 and 1/3. At n = 2 they are 16/3 and 4/3. Solving in order gives a₁ = −1/5 and a₂ = 1/20.',
        math:'y=x^{1/3}\\left(1-\\frac{x}{5}+\\frac{x^2}{20}+\\cdots\\right)'},
      {text:'Call the three-term truncation P. Substitution leaves just one residual term. If a lower power survives, revisit the shift before trusting further coefficients.',
        math:'x^2P\'\'+x(1+x)P\'-\\tfrac19P=\\tfrac7{60}x^{10/3}'}
    ]},
  ],
  worked: [
    {
      title: 'A coefficient that grows with position',
      prompt:
        'In dimensionless coordinates solve y″ + xy = 0 near zero with y(0) = 1 and y′(0) = 0. Compute the terms through degree six.',
      steps: [
        {
          text: 'The constant coefficient in y″ is 2a₂. The product xy has no constant term. Hence a₂ = 0. For n ≥ 1, xy contributes aₙ₋₁.',
          math: String.raw`a_{n+2}=-\frac{a_{n-1}}{(n+2)(n+1)}\quad(n\ge1)`,
        },
        {
          text: 'The initial data give a₀ = 1 and a₁ = 0. The recurrence gives a₃ = −1/6, a₄ = a₅ = 0 and a₆ = 1/180.',
        },
        {
          text: 'The polynomial P = 1 − x³/6 + x⁶/180 has residual P″ + xP = x⁷/180. The next coefficient is −1/12960 at x⁹ and cancels that remaining seventh-power term after differentiation.',
        },
      ],
      check:
        'Differentiating the original equation once gives y‴(0) = −1. Dividing by 3! recovers the cubic coefficient.',
    },
    {
      title: 'A regular singular point',
      prompt:
        'Find both power solutions of x²y″ + xy′ − 0.04y = 0 on x > 0. Require the solution to stay bounded as x approaches zero from above.',
      steps: [
        {
          text: 'The normalized coefficients satisfy xp = 1 and x²q = −0.04. The indicial equation is r² − 0.04 = 0.',
        },
        {
          text: 'The roots ±0.2 give exact solutions x raised to 0.2 and x raised to −0.2. Direct substitution verifies each without any further terms. A bounded solution must have zero coefficient on the negative power.',
        },
        {
          text: 'Boundedness removes one constant. It leaves the amplitude of the positive power undetermined. A value at another position could fix it.',
        },
      ],
      check:
        'The retained solution has unbounded derivative near zero for nonzero amplitude. A requirement on slope would be stronger than a requirement on the value.',
    },
    {
      title: 'A repeated exponent',
      prompt: 'Find two independent solutions of x²y″ − xy′ + y = 0 for positive x.',
      steps: [
        {
          text: 'Trying xʳ gives (r − 1)² = 0. Obtain a second solution by writing y = xu. The resulting equation is x³u″ + x²u′ = 0.',
        },
        {
          text: 'Divide by x² to recognize (xu′)′ = 0. Thus u = C₁ + C₂ ln x. The solutions x and x ln x are independent.',
        },
      ],
      check: 'The Wronskian of x and x ln x equals x, positive throughout the specified domain.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Quadratic coefficient',
      unit: '',
      value: -3,
      abs: 0.0005,
      slips: [{ value: -6, feedback: 'That is y″(0). The Taylor coefficient divides it by 2!.' }],
      prompt: 'For y″ + (2 + x)y = 0 with y(0) = 3 and y′(0) = 1, find the coefficient of x² about zero.',
      hint: 'Set x = 0 in the equation before converting the derivative to a coefficient.',
      solution: [{ text: 'At zero y″ = −2·3 = −6. Thus a₂ = y″(0)/2 = −3.' }],
      check: 'The constant term of 2a₂ + 2a₀ is zero.',
    },
    {
      kind: 'choice',
      prompt: 'For x²y″ + 3xy′ + (1 + x)y = 0, how is x = 0 classified?',
      hint: 'Divide by the leading coefficient, then test xp and x²q.',
      options: [
        { text: 'An ordinary point.', feedback: 'The normalized coefficients have singularities at zero.' },
        {
          text: 'A regular singular point.',
          feedback: 'The scaled coefficients 3 and 1 + x extend analytically to zero.',
        },
        {
          text: 'An irregular singular point.',
          feedback: 'The singularities are of orders permitted by the Frobenius test.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Here p = 3/x and q = (1 + x)/x². Both singularities are removed by multiplying by the designated powers of x.',
        },
      ],
      check: 'The indicial equation r² + 2r + 1 = 0 has a repeated exponent.',
    },
    {
      kind: 'number',
      label: 'Cubic coefficient',
      unit: '',
      value: -2 / 3,
      abs: 0.00055,
      slips: [
        { value: -2, feedback: 'The x term in y″ comes from differentiating a₃x³ twice, giving 6a₃x.' },
      ],
      prompt:
        'For y″ + 4y = 0 with y(0) = 0 and y′(0) = 1, find a₃ in the Maclaurin series. Round to three decimals.',
      hint: 'Compare the coefficient of the first power of x.',
      solution: [{ text: 'The x coefficient is 6a₃ + 4a₁ = 0. Since a₁ = 1, a₃ = −2/3 ≈ −0.667.' }],
      check: 'The exact solution sin(2x)/2 has cubic coefficient −2³/(2·3!) = −2/3.',
    },
    {
      kind: 'choice',
      prompt:
        'In a normalized linear differential equation one coefficient is 1/(1 + x²). Every other coefficient is analytic for all complex x. What is the radius of the largest open disk centered at zero on which all these coefficients are analytic?',
      hint: 'Look for zeros of the denominator over the complex numbers.',
      options: [
        {
          text: 'An infinite radius.',
          feedback: 'The complex zeros ±i are each one unit away.',
        },
        {
          text: 'A radius of zero.',
          feedback: 'At zero the denominator is one and the coefficient is analytic.',
        },
        {
          text: 'A radius of one.',
          feedback:
            'The open unit disk contains no coefficient singularities. Its boundary meets both complex poles.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Factor the denominator as (x − i)(x + i). The numerator is one, so neither zero cancels. Both poles lie one unit from the center.',
        },
        {
          text: 'The open disk |x| < 1 excludes both poles. Any larger disk centered at zero includes them, so one is the largest possible radius.',
        },
      ],
      check:
        'The coefficient disk gives a convergence guarantee for solutions of the homogeneous equation. A particular solution can extend farther, as the zero solution shows.',
    },
    {
      kind: 'number',
      label: 'Larger indicial exponent',
      unit: '',
      value: 3,
      abs: 0.0005,
      slips: [{ value: 2, feedback: 'Include the r(r − 1) term from differentiating xʳ twice.' }],
      prompt: 'Find the larger indicial exponent of x²y″ − 2xy′ = 0 at x = 0.',
      hint: 'Substitute xʳ directly into this equidimensional equation.',
      solution: [{ text: 'The coefficient is r(r − 1) − 2r = r(r − 3). The larger root is 3.' }],
      check:
        'Direct differentiation confirms that x³ and the constant function are independent solutions despite the integer root difference.',
    },
  ],
  assignment: {
    title: 'Build a near-end temperature estimate',
    brief:
      'A dimensionless steady fin model uses axial conductivity times area proportional to 1 + x and a constant lateral loss coefficient. Its temperature excess satisfies [(1 + x)y′]′ − y = 0. The normalized insulated end has y(0) = 1 and y′(0) = 0. Estimate the profile at x = 0.25.',
    deliverables: [
      'Expand the derivative and derive one recurrence for all n ≥ 0.',
      'Compute the degree-four and degree-five predictions at x = 0.25. Explain their difference.',
      'Identify the nearest normalized coefficient singularity. Explain why the sign of the curvature makes sense at this end.',
    ],
    review: [
      {
        text: 'Expanding gives (1 + x)y″ + y′ − y = 0. At degree n, xy″ contributes n(n + 1)aₙ₊₁ and y′ contributes (n + 1)aₙ₊₁. Their sum is (n + 1)²aₙ₊₁. This includes n = 0, where the first contribution vanishes.',
        math: String.raw`(n+2)(n+1)a_{n+2}+(n+1)^2a_{n+1}-a_n=0`,
      },
      {
        text: 'Starting with 1 and 0 gives a₂ = 1/2, a₃ = −1/3, a₄ = 7/24 and a₅ = −1/4. The degree-four estimate is 1.027181 and the degree-five estimate is 1.026937.',
      },
      {
        text: 'Their difference in magnitude, about 0.000244, measures the added term. Alone it does not bound the entire tail. The nearest coefficient singularity is at −1, so 0.25 lies within the guaranteed disk.',
      },
      {
        text: 'At the insulated end the slope is zero and the equation gives y″(0) = 1. The profile rises away from the tip toward the region supplying heat lost laterally.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 7.1 · Power series',
      url: 'https://www.jirka.org/diffyqs/html/powerseries_section.html',
      lookFor: 'Relate derivative values to series coefficients and identify the radius of convergence.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 7.2 · Series solutions of linear second-order ODEs',
      url: 'https://www.jirka.org/diffyqs/html/seriessols_section.html',
      lookFor: 'Track shifted indices and the ordinary-point convergence guarantee.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 7.3 · Singular points and the method of Frobenius',
      url: 'https://www.jirka.org/diffyqs/html/frobenius_section.html',
      lookFor:
        'Check the indicial equation and the qualifications on obtaining two independent Frobenius solutions.',
    },
  ],
} satisfies Week
