import figures from '../figures/calc3/06'
import type { Week } from '../types'

export default {
  figures,
  id: '06',
  title: 'Optimization and Lagrange multipliers',

  question:
    'The lowest-area tray that holds a specified volume is too tall for its slot. Where should the search for a better feasible design continue?',
  goals: [
    'Find stationary and exceptional points, then classify regular interior candidates with a second-derivative test.',
    'Compare interior, edge and corner values on a closed bounded design set.',
    'Apply Lagrange multipliers on regular equality constraints and check whether a computed candidate is globally feasible.',
  ],
  needs: [
    'Compute first and second partial derivatives.',
    'Find a gradient normal to a level set.',
    'Use a one-variable derivative to check an interval, including its endpoints.',
  ],
  workshop: '02-04',
  onPaper: {
    after:"Ask where a competing move is allowed",
    title:"Align one fixture to two inspection heads",
    ask:"A fixture can be set anywhere in 0 ≤ x ≤ 3 and −1 ≤ y ≤ 1, with coordinates in mm. Two inspection heads have dimensionless blur penalties x² + y² and 4[(x − 3)² + y²] for these numerical coordinates. Minimize the larger penalty. Prove global optimality and explain why setting the gradient of each penalty to zero separately misses the answer.",
    steps:[
      {text:"Any feasible point with nonzero y can move to the centerline at the same x. Both penalties strictly decrease. This rules out the upper and lower edges as well as every other point off the centerline."},
      {text:"On the centerline the first penalty increases and the second decreases. The larger one decreases up to their crossing and increases after it. Both distances are nonnegative, so take positive square roots.",
        math:"x^2=4(3-x)^2\\quad\\Longrightarrow\\quad x=2(3-x)=2"},
      {text:"At (2, 0) the peak penalty is 4. A small move left makes the second head worse, and a move right makes the first worse. The controlling head switches at a corner in the objective.",
        math:"f_{\\rm peak}'(2^-)=-8,\\qquad f_{\\rm peak}'(2^+)=4"},
      {text:"Each head alone prefers its own center. Those two settings yield peak penalties of 36 and 9, respectively."},
    ],
    verify:"A peak penalty below 4 would require distances strictly below 2 mm and 1 mm from centers 3 mm apart. The triangle inequality rules this out, even if the fixture could leave its box.",
  },
  sections: [
    {
      title: 'Ask where a competing move is allowed',
      steps: [
        {
          text: 'At a differentiable interior maximum or minimum, both positive and negative coordinate moves are available. Each coordinate trace must have zero first derivative. Thus the gradient vanishes.',
        },
        {
          text: 'A zero gradient marks a candidate. It can identify a minimum, a maximum or a saddle. Also inspect interior points where a derivative fails to exist. For example, distance from the origin has its minimum at a point with no gradient.',
        },
        {
          text: 'For a continuous objective on a nonempty closed bounded region in the plane, absolute extrema exist. Build a list from the interior, each boundary piece and all corners or junctions. Compare the objective at feasible candidates only.',
        },
        {
          text: 'A strict inequality can remove the very point where the best value would occur. On an open or unbounded set, check for limits approached but never attained.',
        },
      ],
    },
    {
      title: 'Test the local quadratic shape',
      steps: [
        {
          text: 'Suppose the second partials are continuous near an interior stationary point. The leading quadratic change uses the Hessian, the matrix of those partials evaluated at the point.',
          math: String.raw`2\Delta f\approx f_{xx}h^2+2f_{xy}hk+f_{yy}k^2`,
        },
        {
          text: 'For fₓₓ nonzero, collect the quadratic as fₓₓ(h + fₓᵧk/fₓₓ)² + (D/fₓₓ)k² using the determinant D below. For fₓₓ = 0 and fₓᵧ nonzero, holding a small nonzero k and varying h relative to it gives both signs. This explains why a negative determinant still signals a saddle in that case.',
          math: String.raw`D=f_{xx}f_{yy}-f_{xy}^2`,
        },
        {
          text: 'For D positive, a positive fₓₓ gives a strict local minimum and a negative fₓₓ gives a strict local maximum. For D negative there are changes of both signs, giving a saddle.',
        },
        {
          text: 'When D is zero the test is inconclusive. The leading quadratic may be flat along a direction, so inspect higher-order terms or use inequalities. A local classification also leaves distant boundary values to check.',
        },
      ],
    },
    {
      title: 'When an equality restricts the direction',
      steps: [
        {
          text: 'Consider the smooth constraint g(x,y) = c where its gradient is nonzero. Any tangent direction to this curve is perpendicular to that gradient. At an extremum on a smooth part of the constraint with both directions available, the derivative along the curve must vanish. A nonzero derivative would give ascent in one direction and descent in the other.',
        },
        {
          text: 'Both gradients must lie on the line normal to the constraint, including the possibility of a zero objective gradient. Solve for coordinates and multiplier together.',
          math: String.raw`\nabla f=\lambda\nabla g,\qquad g=c`,
        },
        {
          text: 'Retain branches with a zero coordinate when solving. Dividing by an unknown can silently remove candidates. Check singular constraint points separately because the normal argument breaks there.',
        },
        {
          text: 'For several independent constraints, the objective gradient can be a linear combination of their normals. For an inequality, compare a possible inactive interior solution with the active equality boundary and any remaining edges.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A minimum and a saddle on one surface',
      prompt:
        'Classify the stationary points of f(x,y) = x³ − 3x + y² − 4y on the entire plane. Are any of them absolute extrema?',
      steps: [
        { text: 'The derivatives separate. Both must vanish.', math: String.raw`f_x=3x^2-3,\qquad f_y=2y-4` },
        {
          text: 'The stationary points are (1, 2) and (−1, 2). With fₓₓ = 6x, fᵧᵧ = 2 and fₓᵧ = 0 the determinant is 12x.',
        },
        {
          text: 'The point (1, 2) is a strict local minimum and (−1, 2) is a saddle. Along y = 2 the cubic grows without bound in one direction and falls without bound in the other.',
        },
      ],
      check:
        'The local minimum has value −6. At x = −3, y = 2 the objective is −22, so the local minimum cannot be absolute.',
    },
    {
      title: 'The closest feasible setting',
      prompt: 'Minimize and maximize f = (x − 2)² + (y − 1)² over the triangle x ≥ 0, y ≥ 0, x + y ≤ 2.',
      steps: [
        {
          text: 'The unconstrained minimum (2, 1) is outside. On x = 0, the edge minimum is at (0, 1) with value 4. On y = 0, the edge minimum is at (2, 0) with value 1.',
        },
        {
          text: 'On the diagonal substitute y = 2 − x, with 0 ≤ x ≤ 2. The derivative vanishes at x = 3/2.',
          math: String.raw`f(x,2-x)=(x-2)^2+(1-x)^2,\qquad f'=4x-6`,
        },
        {
          text: 'The diagonal gives 1/2 at (1.5, 0.5). All three edge quadratics open upward, so their maxima occur at endpoints. The corner values are 5, 1 and 5.',
        },
      ],
      check:
        'The absolute minimum is 1/2. Both (0, 0) and (0, 2) attain the maximum 5. A continuous function on this nonempty, closed and bounded triangle attains both extrema. Closedness alone would allow the entire plane, where this function has no maximum.',
    },
    {
      title: 'Largest response on an ellipse',
      prompt:
        'A test input must satisfy x²/4 + y² = 1. Find the largest value of 3x + 4y using a multiplier. Inputs and output are dimensionless.',
      steps: [
        {
          text: 'The constraint gradient never vanishes on this ellipse. Match the two components without dividing by a coordinate.',
          math: String.raw`3=\lambda x/2,\qquad4=2\lambda y`,
        },
        {
          text: 'Since λ cannot vanish, substitute x = 6/λ and y = 2/λ into the constraint. This gives (9 + 4)/λ² = 1. The objective at either candidate is 26/λ, so comparing the two signs selects λ = √13 for the maximum.',
          math: String.raw`f_{\max}=\frac{18+8}{\sqrt{13}}=2\sqrt{13}`,
        },
        {
          text: 'The negative root gives the opposite minimum. The constraint has no endpoints and is closed and bounded.',
        },
      ],
      check:
        'With u = x/2 the ellipse becomes a unit circle. The largest dot product with (6, 4) equals √52, the same maximum.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'At an interior stationary point of a smooth function, fₓₓ = 4, fₓᵧ = 5 and fᵧᵧ = 4. Which conclusion is justified?',
      options: [
        {
          text: 'A local minimum because both pure second derivatives are positive.',
          feedback: 'The mixed term changes the curvature along tilted directions. Check the determinant.',
        },
        {
          text: 'A saddle because the Hessian determinant is negative.',
          feedback: 'The determinant is 16 − 25. The leading quadratic has both signs.',
        },
        {
          text: 'The second-derivative test is inconclusive.',
          feedback:
            'The test would be inconclusive at determinant zero. Here the mixed derivative is large enough to make it negative.',
        },
      ],
      correct: 1,
      hint: 'Compare the product of the pure second derivatives with the square of the mixed derivative.',
      solution: [
        { text: 'Here D = −9. Along h = k the quadratic is positive. Along h = −k it is negative.' },
      ],
      check: 'Two upward coordinate traces do not exclude descent on a diagonal.',
    },
    {
      kind: 'number',
      prompt: 'Maximize xy over the closed triangle x ≥ 0, y ≥ 0, x + y ≤ 6. Give the largest product.',
      label: 'Maximum product',
      unit: '',
      value: 9,
      abs: 0.001,
      slips: [
        { value: 3, feedback: 'Three is each coordinate at the maximizer. Evaluate the objective itself.' },
        {
          value: 0,
          feedback: 'That is the common product on the two coordinate edges. Check the sloping edge.',
        },
      ],
      hint: 'For any fixed positive x, increasing y helps until x + y = 6.',
      solution: [
        {
          text: 'At any interior point y is positive. Moving right at fixed y increases xy until x + y = 6. On that edge the product is x(6 − x). Complete the square to find its largest value.',
          math: String.raw`x(6-x)=9-(x-3)^2\le9`,
        },
        { text: 'The point (3, 3) is feasible and reaches nine. Both coordinate edges give zero.' },
      ],
      check:
        'The maximum is positive and occurs away from each corner. Checking only vertices would miss it.',
    },
    {
      kind: 'number',
      prompt: 'Minimize x² + y² subject to 2x − y = 10. Find the minimum value of the objective.',
      label: 'Minimum squared distance',
      unit: '',
      value: 20,
      abs: 0.001,
      slips: [
        { value: Math.sqrt(20), feedback: 'That is the distance itself. The objective is its square.' },
        {
          value: 25,
          feedback: 'The point (5, 0) is feasible. The shortest route to the line follows the normal.',
        },
      ],
      hint: 'At the closest point the position vector is parallel to the constraint normal (2, −1).',
      solution: [
        {
          text: 'The multiplier equations give 2x = 2λ and 2y = −λ. Substitute into the constraint to get λ = 4.',
        },
        {
          text: 'The point is (4, −2), with squared distance 16 + 4 = 20. Along the full line the objective is an upward-opening quadratic.',
        },
      ],
      check: 'The distance from the origin to the line is 10/√5. Squaring independently gives 20.',
    },
    {
      kind: 'choice',
      prompt:
        'At the origin the function x⁴ + y⁴ has zero Hessian determinant. What can be concluded using the function itself?',
      options: [
        {
          text: 'The origin is a saddle.',
          feedback: 'Neither fourth power can become negative. No direction gives a lower value.',
        },
        {
          text: 'Its classification remains open.',
          feedback: 'The Hessian test alone is silent. The exact expression still supplies an inequality.',
        },
        {
          text: 'The origin is the unique absolute minimum.',
          feedback: 'The sum is nonnegative and it vanishes only when both coordinates vanish.',
        },
      ],
      correct: 2,
      hint: 'Find a lower bound shared by all inputs and check where equality occurs.',
      solution: [
        { text: 'Each term is nonnegative, so zero is a global lower bound. Only the origin realizes it.' },
      ],
      check:
        'Changing the plus to a minus preserves the zero Hessian at the origin and produces a saddle. Higher-order terms matter.',
    },
    {
      kind: 'number',
      prompt:
        'A cost is C(x,y) = 3x + 4y. On x² + y² = 25, what is the minimum cost if either sign of each coordinate is allowed?',
      label: 'Minimum cost',
      unit: '',
      value: -25,
      abs: 0.001,
      slips: [
        {
          value: 25,
          feedback:
            'That is the maximum, where the radius aligns with (3, 4). For the minimum use the opposite direction.',
        },
        {
          value: -5,
          feedback: 'The coefficient vector has length five. The feasible vector has length five as well.',
        },
      ],
      hint: 'The dot product is most negative when the two vectors point in opposite directions.',
      solution: [
        {
          text: 'The radius and coefficient vector both have length five. Their dot product cannot fall below −25.',
          math: String.raw`C(-3,-4)=3(-3)+4(-4)=-25`,
        },
      ],
      check:
        'The chosen point lies on the stated circle. Imposing nonnegative coordinates would change the feasible set and the answer.',
    },
  ],
  assignment: {
    title: 'Fit an open tray inside the enclosure',
    brief:
      'An open rectangular tray must hold exactly 8 liters. Use positive inside dimensions x, y, h in decimeters so volume is xyh = 8 dm³. Stock use is the bottom plus four sides. Ignore material thickness, seams and trim. First allow any height. Then impose a maximum height of 1.00 dm.',
    deliverables: [
      'Write the area objective and equality constraint. Show why a square base minimizes stock at each fixed height.',
      'Reduce the unconstrained-height search to one variable and justify a global minimum over all positive heights.',
      'Find the best allowed dimensions under the height cap. Report the area penalty relative to the unrestricted optimum as a percentage.',
      'Explain why simply clipping the unrestricted height while keeping the original base would violate a requirement.',
    ],
    review: [
      {
        text: 'Area is xy + 2h(x + y). At fixed h, product xy = 8/h is fixed. The square (√x − √y)² ≥ 0 gives x + y ≥ 2√(xy), with equality only for a square base.',
      },
      {
        text: 'Write the common side as b. Substituting h = 8/b² gives the area and derivative.',
        math: String.raw`A(b)=b^2+\frac{32}{b},\qquad A'(b)=2b-\frac{32}{b^2}`,
      },
      {
        text: 'Area decreases until b³ = 16 and increases thereafter. The unrestricted side is about 2.520 dm and height is half that, about 1.260 dm. Area is about 19.0488 dm².',
      },
      {
        text: 'The height cap requires b ≥ √8 dm. This lies on the increasing branch, so choose b = √8 dm and h = 1 dm. Area becomes 8 + 4√8 ≈ 19.3137 dm². Use the unrestricted area as the reference. Dividing the area increase of about 0.26490 dm² by 19.0488 dm² and multiplying by 100 gives a penalty of about 1.39%.',
      },
      {
        text: 'Keeping the original base while cutting height to one would give about 6.35 liters. The smaller capacity breaks the equality constraint.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §4.7 · Maxima/Minima Problems',
      url: 'https://openstax.org/books/calculus-volume-3/pages/4-7-maxima-minima-problems',
      lookFor:
        'Follow a closed-region example through the interior, edges and corner checks. Distinguish existence from local classification.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §4.8 · Lagrange Multipliers',
      url: 'https://openstax.org/books/calculus-volume-3/pages/4-8-lagrange-multipliers',
      lookFor:
        'Check why a nonzero constraint gradient matters and compare solutions of the multiplier equations with the original constraint.',
    },
  ],
} satisfies Week
