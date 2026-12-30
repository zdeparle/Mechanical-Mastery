import figures from '../figures/numerical/14'
import type { Week } from '../types'

export default {
  figures,
  id: '14',
  title: 'Optimization and independent verification',

  question:
    'A design search returns a radius with eight decimal places. How can you tell whether that number describes a minimum, a manufacturable option, or just the last iterate the software accepted?',
  goals: [
    'Turn geometric or operating constraints into an explicit feasible set.',
    'Compare bounded scalar search, Newton steps and gradient-based updates.',
    'Check feasibility, optimality and sensitivity independently of a solver’s termination message.',
  ],
  needs: [
    'Differentiate a scalar objective and calculate a gradient.',
    'Bracket a candidate and interpret a numerical stopping tolerance.',
  ],
  sections: [
    {
      title: 'Write down the decision before starting the solver',
      steps: [
        {
          text: 'Separate variables the designer can choose from data held fixed. Name one objective with units and state what lower values mean. Define constraints, including geometry, operating limits and any discrete choices. A physically impossible evaluation should be marked infeasible.',
        },
        {
          text: 'An equality can sometimes eliminate a variable. For a specified volume V = Ah with A positive, replacing h by V/A enforces volume exactly. A height limit must then become a bound on A. Record how to reconstruct and check every original dimension.',
        },
        {
          text: 'A scalar function continuous on a closed bounded feasible interval attains a minimum. For a differentiable function, compare feasible stationary points and endpoints. Include any corners where the derivative does not exist. An optimizer that assumes smoothness may never visit such a corner.',
        },
        {
          text: 'Treat several engineering objectives explicitly. A weighted sum of mass and deflection needs conversion factors or reference scales and a defensible tradeoff. An essential requirement such as minimum clearance often belongs in the feasible set.',
        },
      ],
    },
    {
      title: 'Reduce a bounded interval with function values',
      steps: [
        {
          text: 'Suppose a deterministic scalar cost is strictly decreasing up to its minimum and strictly increasing thereafter over the current interval. For two interior points c < d, a lower cost at c discards everything strictly to the right of d. If J(c) > J(d), discard the part left of c. If the two costs are exactly equal, strict decrease then strict increase puts the minimizer between c and d. A tie caused by rounded or noisy values gives no such guarantee.',
        },
        {
          text: 'Golden-section search places c and d so one interior evaluation survives each reduction. The retained length fraction ρ satisfies ρ² = 1 − ρ. The bracket width contracts geometrically.',
          math: String.raw`\rho=\frac{\sqrt5-1}{2},\qquad c=b-\rho(b-a),\quad d=a+\rho(b-a)`,
        },
        {
          text: 'A bracket bounds the location under the stated shape and evaluation assumptions. An objective tolerance is different. A nearly flat cost may locate the minimum poorly even if all acceptable designs have almost identical cost.',
        },
        {
          text: 'Trace this first reduction and locate the retained bracket. The search has deliberately evaluated an unrounded cost before printing a rounded interval.',
          program: {
            source: `from math import sqrt
def cost(x):
    return (x-3)**2 + 4
a, b = 0, 10
rho = (sqrt(5)-1)/2
c, d = b-rho*(b-a), a+rho*(b-a)
if cost(c) < cost(d):
    b = d
else:
    a = c
print(round(a, 3), round(b, 3))`,
            output: '0 6.18',
            explain:
              'The left interior point is closer to the true minimum at 3. The retained interval still contains that location.',
          },
        },
        {
          text: 'Suppose the cheaper option has a computed positive margin of 0.6 mm, with 0.8 mm possible error. Its true margin can be negative. A higher price tells you nothing about the next option’s margin. Certify each required constraint first. Then compare costs, including their own uncertainty when present.',
        },
        {
          text: 'Multiple local minima, noisy costs or incomplete inner solves can invalidate a comparison. Reduce numerical uncertainty before discarding a region based on a small difference.',
        },
      ],
    },
    {
      title: 'Use derivatives without losing the constraints',
      steps: [
        {
          text: 'A scalar Newton step for minimization applies root finding to the derivative. Positive local curvature supports a minimum. With small or negative curvature a full Newton direction can be unreliable. Safeguard the step and test the cost.',
          math: String.raw`x^+=x-\frac{J'(x)}{J''(x)}`,
        },
        {
          text: 'For a smooth scalar objective of several variables, the derivative along the negative gradient is −‖∇J‖². This is a descent direction whenever the gradient is nonzero and the move is feasible. Scale variables first. A step of one in meters and one in millimeters can represent very different changes.',
          math: String.raw`x^+=x-\eta\nabla J(x),\qquad H(x)\,\delta=-\nabla J(x)`,
        },
        {
          text: 'The second equation is the Newton system with Hessian H. A positive definite Hessian at an unconstrained stationary point gives a strict local minimum. Test the proposed direction before a line search. If it points out of the feasible region from an active bound, shortening it alone may never give a feasible move. Construct a direction that respects the bound and check how the cost changes along it. Global convexity provides stronger guarantees.',
        },
        {
          text: 'For a dimensionless design with x ≥ 0 and unconstrained y, take J = (x + 1)² + (y − 2)². At (0, 0) the negative gradient is (−2, 4). No positive multiple of that direction alone stays feasible. A trial step of length parameter 0.25 proposes (−0.5, 1).',
          math: String.raw`\operatorname{proj}(x,y)=(\max(0,x),y),\qquad J(0,1)=2<5=J(0,0)`,
        },
        {
          text: 'Projection keeps the useful change in y. Clipping coordinates independently implements Euclidean projection onto a box. A curved constraint or one coupling several coordinates generally needs another construction.',
        },
        {
          text: 'At a constrained minimum the full gradient need not vanish. Check feasible directions, active limits and nearby discrete options. Recalculate the original engineering outputs independently and compare the cost difference with numerical and input uncertainty.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Check a lower bound',
      prompt:
        'A dimensionless quadratic cost is J(x) = (x − 2)² + 1. The feasible interval is 3 ≤ x ≤ 7. Locate the minimum and explain the nonzero derivative there.',
      steps: [
        {
          text: 'The unconstrained stationary point x = 2 violates the lower bound. Throughout the feasible interval J′ = 2(x − 2) is positive.',
        },
        {
          text: 'The smallest feasible x gives the lowest cost. At x = 3, J = 2 and J′ = 2. Every feasible small movement increases x and therefore increases cost.',
        },
      ],
      check:
        'The other endpoint gives J(7) = 26. Following the negative gradient from 3 would leave the feasible interval.',
    },
    {
      title: 'Budget a golden-section search',
      prompt:
        'A unimodal cost is bracketed over a 100 mm length range. How many ordinary golden-section reductions guarantee the retained width is at most 1 mm?',
      steps: [
        {
          text: 'After n reductions the width is 100ρⁿ mm. Take logarithms, recalling that log ρ is negative. The inequality becomes n ≥ log(0.01)/log ρ ≈ 9.57.',
        },
        {
          text: 'Use ten reductions. The final width is about 0.813 mm. If the true minimizer remains bracketed, the midpoint is within half that width.',
        },
      ],
      check:
        'Nine reductions leave about 1.316 mm, so rounding the count downward would violate the specification.',
    },
    {
      title: 'Detect an oversized gradient step',
      prompt:
        'For the scaled quadratic J(x,y) = x² + 10y², start at (1,1). Compare gradient step lengths 0.2 and 0.05.',
      steps: [
        {
          text: 'The gradient at the start is (2,20) and J = 11. A step of 0.2 gives (0.6,−3), raising the cost to 90.36.',
        },
        {
          text: 'A step of 0.05 gives (0.9,0), lowering the cost to 0.81. The two coordinate amplification factors are 1 − 2η and 1 − 20η.',
        },
        {
          text: 'Requiring both magnitudes below one gives 0 < η < 0.1 for convergence from arbitrary starts.',
        },
      ],
      check:
        'The steep direction controls this step bound. A descent direction alone does not ensure a large finite step lowers the cost.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Feasible length',
      unit: 'mm',
      value: 8,
      abs: 0, context: 'length limit',
      limitFeedback:{
        below:"This length falls outside the allowed interval. Mark the stationary point and both feasible endpoints on the same number line.",
        above:"Check the sign of dJ/dL throughout the allowed interval. Which endpoint is closest to the unconstrained minimum?"
      },
      slips: [
        { value: 5, feedback: 'That minimizes the unconstrained quadratic. Check the required lower bound.' },
      ],
      prompt:
        'A dimensionless cost is J = (L − 5)² + 2 with the numerical length L entered in millimeters. The allowed range is 8 to 14 mm inclusive. Which length minimizes cost?',
      hint: 'Check the derivative sign across the entire allowed interval.',
      solution: [
        {
          text: 'The derivative is 2(L − 5), positive for all allowed lengths. Choose the lower endpoint, 8 mm.',
        },
      ],
      check: 'Increasing L from 8 mm raises the squared difference.',
    },
    {
      kind: 'choice',
      prompt:
        'A strictly unimodal function J has its minimum in [a, b]. For a < c < d < b, the search finds J(c) < J(d). Which interval is guaranteed to retain the minimum?',
      hint: 'If the minimum were beyond d, would the cost be rising or falling from c to d?',
      options: [
        { text: '[d, b].', feedback: 'That interval is on the side excluded by the comparison.' },
        { text: '[c, d].', feedback: 'The minimum may lie to the left of both points.' },
        {
          text: '[a, d].',
          feedback: 'Any minimum strictly beyond d would require J(c) > J(d) on the decreasing branch.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Discard the region to the right of d. Neither this single comparison nor the strict shape assumption rules out a minimum left of c.',
        },
      ],
      check: 'A function minimized at a satisfies the same comparison.',
    },
    {
      kind: 'number',
      label: 'Updated coordinate',
      unit: '',
      value: 3,
      abs: 0.0005,
      slips: [
        {
          value: 6,
          feedback:
            'That is the magnitude of the derivative at the start. Divide by the curvature before applying the correction.',
        },
      ],
      prompt:
        'For J(x) = x² − 6x + 11 start at x = 0. Use one undamped Newton minimization step. Find the new dimensionless x.',
      hint: 'Use the ratio J′/J″ in the update.',
      solution: [
        { text: 'At zero the slope is −6 and the curvature is 2. Subtracting −6/2 from zero gives x = 3.' },
      ],
      check: 'The derivative at 3 is zero and the curvature remains positive.',
    },
    {
      kind: 'choice',
      prompt:
        'Two feasible designs have computed costs differing by 0.3 units. Each cost has independently bounded numerical error of ±0.4 units. What can you conclude?',
      hint: 'Find the largest possible error in the difference.',
      options: [
        {
          text: 'The true ordering may reverse.',
          feedback:
            'The difference can shift by as much as 0.8 units if the individual errors have opposite signs.',
        },
        {
          text: 'The lower printed value is guaranteed cheaper.',
          feedback: 'A 0.3-unit separation is smaller than the admissible difference error.',
        },
        {
          text: 'Rounding both costs to whole numbers resolves the comparison.',
          feedback: 'Rounding discards information and cannot reduce the original uncertainty.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The true difference lies within 0.8 units of the computed difference, spanning both signs. Refine the solves or report the ranking as unresolved.',
        },
      ],
      check: 'An exact common additive error would cancel, but that correlation has not been established.',
    },
    {
      kind: 'number',
      label: 'New cost',
      unit: '',
      value: 1,
      abs: 0.0005,
      slips: [
        { value: 4, feedback: 'That is the initial cost. Update the coordinate with the gradient first.' },
      ],
      prompt:
        'A dimensionless objective is J(x) = x². Start at x = 2 and apply one gradient descent step with η = 0.25. Find the resulting cost.',
      hint: 'Use x⁺ = x − η·2x, then evaluate the objective at x⁺.',
      solution: [
        { text: 'The initial derivative is 4. The coordinate becomes 2 − 0.25·4 = 1, giving cost 1² = 1.' },
      ],
      check: 'The coordinate halves and the quadratic cost falls by a factor of four.',
    },
  ],
  assignment: {
    title: 'Choose a cylinder from a supplier’s radius list',
    brief:
      'A closed thin cylinder needs internal volume 400π cm³. Neglect thickness and seams. Height may vary continuously from 10 to 20 cm. The side costs one unit per cm² and each end costs 1.6 units per cm². Available radii are 4.5, 4.9, 5.2, 6.0 and 6.5 cm.',
    deliverables: [
      'Reduce the problem to radius. Find the continuous feasible interval and verify a minimum by calculus and a bounded numerical search.',
      'Reconstruct each catalog height. Compare costs for every feasible radius and report the premium over the continuous optimum.',
      'Repeat the catalog selection if both ends cost the same per area as the side. Explain why this change matters more than extra solver digits.',
    ],
    review: [
      {
        text: 'Using centimeters, h = 400/r² gives √20 ≤ r ≤ √40. Cost divided by π is 800/r + 3.2r². The derivative vanishes at r³ = 125 and the second derivative is positive. The calculus result is r = 5 cm, h = 16 cm, with cost 240π ≈ 753.982 units. Independently start golden-section search on [√20, √40]. After 20 reductions the bracket is less than 0.00013 cm wide and still contains 5 cm. Evaluate costs before rounding at each comparison.',
      },
      {
        text: 'Catalog heights are about 19.753, 16.660, 14.793, 11.111 and 9.467 cm. Exclude 6.5 cm radius. Costs for the four feasible options are 762.081, 754.288, 755.158 and 780.790 units. Choose 4.9 cm, about 0.306 units above the continuous minimum.',
      },
      {
        text: 'Equal area rates change the objective divided by π to 800/r + 2r². The feasible costs become 685.740, 663.772, 653.219 and 645.074 units. The chosen radius shifts to 6.0 cm. The end rate changes the tradeoff between height and end area.',
      },
    ],
  },
  readings: [
    {
      title: 'University of Illinois CS 357 · Optimization',
      url: 'https://cs357.cs.illinois.edu/textbook/notes/optimization.html',
      lookFor:
        'Compare the hypotheses, evaluations and stopping criteria for golden-section, Newton and gradient methods.',
    },
    {
      title: 'Driscoll & Braun · Newton’s method',
      url: 'https://fncbook.com/python/newton/',
      lookFor:
        'Relate scalar minimization to Newton iteration on the derivative and identify the failure of a small denominator.',
    },
    {
      title: 'Driscoll & Braun · Nonlinear least squares',
      url: 'https://fncbook.com/python/nlsq/',
      lookFor:
        'Examine how a structured objective leads to a linearized least-squares step and how step length affects acceptance.',
    },
  ],
} satisfies Week
