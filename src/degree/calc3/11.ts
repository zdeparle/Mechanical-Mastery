import figures from '../figures/calc3/11'
import type { Week } from '../types'

export default {
  figures,
  id: '11',
  title: 'Vector fields, line integrals and potentials',

  question:
    'A test head goes from one corner to another. Which sensor totals are fixed by the endpoints, and which can change when the programmed route changes?',
  goals: [
    'Distinguish a scalar field, a vector field and a parameterized route through either one.',
    'Compute accumulation per unit length and work along a directed path.',
    'Recover a scalar potential when it exists and check the domain before inferring path independence.',
  ],
  needs: [
    'Normalize a tangent direction and compute arc length.',
    'Use the multivariable chain rule.',
    'Integrate a partial derivative while keeping other variables fixed.',
  ],
  workshop: '04-01',
  sections: [
    {
      title: 'What does the field assign at a point?',
      steps: [
        {
          text: 'A scalar field assigns a number such as coating mass per meter. A vector field assigns a directed quantity such as force. A path selects the positions where either field is evaluated.',
          math: String.raw`\mathbf F(x,y,z)=(P,Q,R),\qquad \mathbf r(t)=(x(t),y(t),z(t))`,
        },
        {
          text: 'A field line has tangent parallel to the vector field at each regular point. A prescribed test path need not follow a field line. A horizontal route can cut straight across a vertical force field.',
        },
        {
          text: 'For a piecewise smooth curve, split at any corners and add the integrals. Retain the parameter direction on each segment, particularly when a route doubles back.',
        },
      ],
    },
    {
      title: 'Two different line integrals',
      steps: [
        {
          text: 'For a scalar amount per length, a short element contributes its local value times arc length. The speed factor is nonnegative. Reversing a traversal preserves this integral.',
          math: String.raw`\int_C f\,ds=\int_a^b f(\mathbf r(t))\,\|\mathbf r'(t)\|\,dt`,
        },
        {
          text: 'Mechanical work uses only the force component along the directed displacement. Dot the force at the current point with the path derivative. Reversing the path reverses the work for the same position-dependent field.',
          math: String.raw`\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt`,
        },
        {
          text: 'The notation P dx + Q dy + R dz expresses the same dot product. In each term replace the coordinate differential by its signed parameter derivative times dt.',
        },
        {
          text: 'A new increasing parameter that traces the same path once changes neither integral. A time-dependent force or a resistance depending on velocity would require additional information before comparing routes.',
        },
      ],
    },
    {
      title: 'When the endpoints suffice',
      steps: [
        {
          text: 'A field is conservative on a region when it equals the gradient of a single-valued differentiable potential φ there. Along a path the chain rule turns the work integrand into a total derivative.',
          math: String.raw`\int_C\nabla\phi\cdot d\mathbf r=\phi(\mathbf r(b))-\phi(\mathbf r(a))`,
        },
        {
          text: 'Consequently all routes with the same endpoints in that region give equal work. Every closed route gives zero. Conversely, suppose F is continuous on an open connected domain and every closed route has zero circulation. Define φ by integrating from a fixed reference point. Two routes give the same value because following one and reversing the other makes a closed loop. To find φₓ, append a short segment along x. Its work divided by the signed step tends to the local x component by continuity. The other components follow in the same way.',
        },
        {
          text: 'In mechanics one often defines potential energy U by F = −∇U. Then work is initial U minus final U. Identify the sign convention before comparing two endpoint values.',
        },
        {
          text: 'For a continuously differentiable planar field (P,Q), a potential requires Pᵧ = Qₓ. This condition is sufficient on an open simply connected region, where loops can shrink to points within the domain. A hole can defeat that inference.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A wire and a force along the same helix',
      prompt:
        'A wire follows r(t) = (cos t, sin t, t) for 0 ≤ t ≤ 2π with coordinates in meters. Its density is 2 kg/m. A separate test moves a point along the same route in force field (−y, x, 3) N, using meter coordinates. Find wire mass and force work.',
      steps: [
        {
          text: 'The derivative of the position is (−sin t, cos t, 1). Its norm is √2. Multiplying this arc factor by the line density gives the mass contribution.',
          math: String.raw`m=2\int_0^{2\pi}\sqrt2\,dt=4\pi\sqrt2\ \mathrm{kg}`,
        },
        {
          text: 'Substitute the path into the force before taking a dot product. The two horizontal terms contribute one and the vertical term contributes three.',
          math: String.raw`W=\int_0^{2\pi}(\sin^2t+\cos^2t+3)\,dt=8\pi\ \mathrm J`,
        },
      ],
      check:
        'On a return along the same route the measured force work changes sign. The same wire still has positive mass.',
    },
    {
      title: 'Recover the function lost in a partial integral',
      prompt:
        'Find a potential for F = (2xy + 3, x² + 2y) on the entire plane. Compute its work from (0, 1) to (2, 3) in dimensionless units.',
      steps: [
        {
          text: 'The derivative of the first component with respect to y and that of the second with respect to x both equal 2x. Integrate the first component in x. A term depending only on y has zero x derivative and must be included.',
          math: String.raw`\phi=x^2y+3x+g(y)`,
        },
        {
          text: 'Differentiate in y and match the second component. This gives g′ = 2y, so g = y² plus a constant.',
          math: String.raw`\phi=x^2y+3x+y^2+C`,
        },
        {
          text: 'The endpoint difference is 27 − 1 = 26. Any connecting piecewise smooth route gives that value.',
        },
      ],
      check:
        'Move horizontally first at y = 1 to collect 10, then vertically at x = 2 to collect 16. The two segments give the predicted total.',
    },
    {
      title: 'A missing point matters',
      prompt:
        'For the field (−y, x)/(x² + y²), the two planar mixed-derivative tests agree away from the origin. Determine whether a single potential can describe the whole punctured plane.',
      steps: [
        {
          text: 'Use one counterclockwise unit circle. The field on it is (−sin t, cos t), exactly the path derivative. Their dot product is one.',
          math: String.raw`\oint_C\mathbf F\cdot d\mathbf r=\int_0^{2\pi}1\,dt=2\pi`,
        },
        {
          text: 'A nonzero closed integral rules out a single-valued potential on the whole domain. The origin is missing, so this loop cannot be contracted to a point while staying in the field’s domain.',
        },
      ],
      check:
        'On the right half-plane alone, arctan(y/x) supplies a potential. That local description cannot track an unrestricted full turn with a single continuous angle value.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'A wire has positive line density. A fixed spatial force field does nonzero work on a point traveling along it. How do the wire mass and signed work change if the route is reversed?',
      options: [
        {
          text: 'Mass stays fixed and work changes sign.',
          feedback: 'Arc length uses the tangent magnitude. Work uses the signed tangent itself.',
        },
        {
          text: 'Mass and work both change sign.',
          feedback: 'A scalar density multiplies a positive arc element regardless of the order of travel.',
        },
        {
          text: 'Mass and work both stay fixed.',
          feedback: 'The force is fixed at each location, while the differential displacement reverses.',
        },
      ],
      correct: 0,
      hint: 'Compare the factors ||r′|| and r′ under the parameter change t → a + b − t.',
      solution: [
        {
          text: 'The scalar integral is independent of orientation. Reversing a vector work integral multiplies it by −1.',
        },
      ],
      check: 'If original work was zero its negative is also zero. The sign rule remains valid.',
    },
    {
      kind: 'number',
      prompt:
        'A straight wire follows (3t, 4t) m for 0 ≤ t ≤ 1. Its density is 1 + 2t kg/m. Find total mass.',
      label: 'Mass',
      unit: 'kg',
      value: 10,
      abs: 0.001,
      slips: [
        {
          value: 2,
          feedback:
            'This integrates density against the parameter. A unit change of parameter spans five meters of wire.',
        },
        { value: 5, feedback: 'The starting density is one, but it rises along the wire.' },
      ],
      hint: 'Find arc length per unit t before integrating the density.',
      solution: [
        {
          text: 'The derivative magnitude is five. The line density increases linearly from one to three.',
          math: String.raw`m=5\int_0^1(1+2t)\,dt=10\ \mathrm{kg}`,
        },
      ],
      check: 'The wire is five meters long and carries a mean density of 2 kg/m.',
    },
    {
      kind: 'number',
      prompt:
        'A planar force field in newtons is F = (2y, x), with coordinates entered in meters. Follow the path (t, t²) from t = 0 to t = 1. Give the work to three decimal places in joules.',
      label: 'Signed work',
      unit: 'J',
      value: 4 / 3,
      abs: 0.00055,
      slips: [
        {
          value: 2 / 3,
          feedback:
            'Each component contributes 2t² to the dot product. Include the horizontal and vertical work terms.',
        },
        {
          value: 1,
          feedback:
            'That is the result along a different path moving horizontally first and then vertically. The work by this field depends on the route. At each point the field itself is fixed.',
        },
      ],
      hint: 'Use the force (2t², t) and the path derivative (1, 2t).',
      solution: [
        {
          text: 'The dot product simplifies to a single polynomial.',
          math: String.raw`W=\int_0^1(2t^2+2t^2)\,dt=\frac43\ \mathrm J\approx1.333\ \mathrm J`,
        },
      ],
      check:
        'Here Pᵧ = 2 and Qₓ = 1. They differ, so an endpoint-only method is unavailable on the whole plane.',
    },
    {
      kind: 'choice',
      prompt:
        'After integrating a planar field’s first component with respect to x, what should be appended before matching the second component?',
      options: [
        {
          text: 'Only a scalar constant.',
          feedback: 'A function depending solely on y is also invisible to the first partial derivative.',
        },
        {
          text: 'An unknown function of y.',
          feedback:
            'Differentiating it with respect to x contributes zero. The y component determines its derivative.',
        },
        {
          text: 'An arbitrary function of both x and y.',
          feedback:
            'An arbitrary x dependence would generally change the first component that was already matched.',
        },
      ],
      correct: 1,
      hint: 'Which functions have zero x derivative throughout a rectangular domain?',
      solution: [
        {
          text: 'Write φ = ∫P dx + g(y) on the rectangle. Differentiate this expression with respect to y and match Q. The remaining equation for g′ must depend only on y.',
        },
      ],
      check: 'A final additive constant never changes the gradient.',
    },
    {
      kind: 'number',
      prompt:
        'A conservative force is defined by potential energy U = 5x² + 2y² in joules for coordinates in meters. Find its work moving a point from (2, 1) to (1, 2).',
      label: 'Force work',
      unit: 'J',
      value: 9,
      abs: 0.001,
      slips: [
        {
          value: -9,
          feedback: 'This is the change in potential energy. The force is the negative gradient of U.',
        },
      ],
      hint: 'Evaluate both endpoint energies. A decrease in stored energy gives positive work by this force.',
      solution: [
        {
          text: 'The endpoint energies are 22 J and 13 J, respectively.',
          math: String.raw`W=U_{\rm initial}-U_{\rm final}=22-13=9\ \mathrm J`,
        },
      ],
      check: 'Reversing the trip would require this force to do −9 J of work.',
    },
  ],
  assignment: {
    title: 'Which route changes actuator work?',
    brief:
      'A point moves in the plane from (0, 0) to (2, 1) m. A position-dependent field applies F = (2x + ay, 3x + 2y) N, with x and y entered in meters. Compare three directed routes, each followed once. Route H goes horizontally then vertically, V goes vertically then horizontally and D follows the diagonal. Assume the same field regardless of velocity.',
    deliverables: [
      'Derive the value of a for which work is path independent over the whole plane. Construct and verify a potential for this case.',
      'Find work on H, V and D for a = 1. Show the parameterization or limits used in every integral.',
      'Find the work around the loop H followed by reversed V. Interpret the sign using the direction of traversal.',
      'A colleague reports a different work on H after slowing the motion. Identify which modeling premise would need to change for that claim to be physically possible.',
    ],
    review: [
      {
        text: 'The planar derivative condition gives a = 3. The plane is simply connected and the field is smooth. A potential for that case is x² + 3xy + y². Its derivatives are 2x + 3y and 3x + 2y, matching both force components. Its endpoint difference gives 11 J along every route.',
      },
      {
        text: 'With a = 1, only the horizontal component contributes on a horizontal leg, and only the vertical component contributes on a vertical leg. The integrals below give work in joules.',
        math: String.raw`\begin{aligned}W_H&=\int_0^2 2x\,dx+\int_0^1(6+2y)\,dy=4+7=11\\W_V&=\int_0^1 2y\,dy+\int_0^2(2x+1)\,dx=1+6=7\end{aligned}`,
      },
      {
        text: 'For D take (x, y) = (2t, t) with 0 ≤ t ≤ 1. The force becomes (5t, 8t) and the derivative is (2, 1), giving work of 9 J.',
        math: String.raw`W_D=\int_0^1 18t\,dt=9\ \mathrm J`,
      },
      {
        text: 'H followed by reverse V runs counterclockwise and gives +4 J. The opposite traversal gives −4 J. Slowing an unchanged route in this fixed field cannot alter its work. Time dependence, velocity dependence or an altered route could explain a different observation.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §6.1 · Vector Fields',
      url: 'https://openstax.org/books/calculus-volume-3/pages/6-1-vector-fields',
      lookFor: 'Compare the displacement along a prescribed path with the direction supplied by a field.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §6.2 · Line Integrals',
      url: 'https://openstax.org/books/calculus-volume-3/pages/6-2-line-integrals',
      lookFor: 'Identify the scalar speed factor in one integral and the signed dot product in the other.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §6.3 · Conservative Vector Fields',
      url: 'https://openstax.org/books/calculus-volume-3/pages/6-3-conservative-vector-fields',
      lookFor:
        'Check the domain before declaring path independence. Practice recovering the unknown function in a partial antiderivative.',
    },
  ],
} satisfies Week
