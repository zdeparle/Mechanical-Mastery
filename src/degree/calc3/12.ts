import figures from '../figures/calc3/12'
import type { Week } from '../types'

export default {
  figures,
  id: '12',
  title: 'Green’s theorem, divergence and curl',

  question:
    'Flow circles a blocked core. Can a circulation measurement on the outer rim be explained entirely by the local curl in the accessible region?',
  goals: [
    'Distinguish circulation along a boundary from flux across it and state the positive orientation for each.',
    'Apply both forms of Green’s theorem, including a region with an inner boundary.',
    'Interpret divergence and curl locally and compute their three-dimensional forms.',
  ],
  needs: [
    'Parameterize a plane curve with a chosen orientation.',
    'Integrate a vector field along a directed path.',
    'Use partial derivatives and a double integral over a bounded region.',
  ],
  workshop: '07-01',
  sections: [
    {
      title: 'Motion along an edge or across it?',
      steps: [
        {
          text: 'Let F = (P,Q) describe a planar velocity. In a positive traversal the region stays to your left. The outer boundary runs counterclockwise. Each hole boundary runs clockwise.',
        },
        {
          text: 'Circulation measures the component along the directed tangent. Outward flux uses the right-pointing normal relative to that positive traversal. Rotate the displacement (dx, dy) a quarter turn clockwise to obtain the outward normal element.',
          math: String.raw`\begin{aligned}\Gamma&=\oint_{\partial D}P\,dx+Q\,dy\\ \Phi&=\oint_{\partial D}P\,dy-Q\,dx\end{aligned}`,
        },
        {
          text: 'Both integrals of a velocity in m/s around a planar curve in meters have units of m²/s. Outward flux in this two-dimensional model is volume flow per unit depth for a uniform extrusion.',
        },
        {
          text: 'Reversing the tangent reverses circulation. For flux with a fixed physical outward normal, the normal must remain outward even if you choose a reversed parameterization.',
        },
      ],
    },
    {
      title: 'Add little rectangles and cancel shared edges',
      steps: [
        {
          text: 'Around a small rectangle, the right and left edge contributions from Q differ by roughly Qₓ times the area. The lower and upper contributions from P differ by roughly −Pᵧ times the area. Neighboring rectangles traverse shared edges in opposite directions.',
        },
        {
          text: 'Green’s theorem formalizes that cancellation for a bounded region with piecewise smooth positively oriented boundary and a field with continuous first partials on a neighborhood of its closure.',
          math: String.raw`\oint_{\partial D}P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA`,
        },
        {
          text: 'Apply the same identity to the rotated field (−Q, P) to obtain the flux form. Its area integrand is the planar divergence.',
          math: String.raw`\oint_{\partial D}P\,dy-Q\,dx=\iint_D(P_x+Q_y)\,dA`,
        },
        {
          text: 'When there is a hole, include its directed boundary. A singularity inside the hole is allowed if the field is smooth on and near the actual region. Filling the hole would change the hypotheses.',
        },
      ],
    },
    {
      title: 'Local rates in three dimensions',
      steps: [
        {
          text: 'Divergence gives the net outward flux per unit volume in the small-volume limit. Curl encodes circulation per unit area around small oriented planar loops. Its component along the loop normal gives that signed rate.',
        },
        {
          text: 'For a differentiable field F = (P,Q,R), divergence is scalar and curl is a vector. Preserve the order of the partials in each component.',
          math: String.raw`\nabla\cdot\mathbf F=P_x+Q_y+R_z`,
        },
        {
          text: 'For a loop normal to positive x, the positive in-plane order is y then z because their unit vectors cross to positive x. Applying the planar circulation formula in that plane gives the y derivative of R minus the z derivative of Q. Cycling the axes supplies the remaining components. For a planar field with zero third component and no z dependence, only the third curl component survives.',
          math: String.raw`\nabla\times\mathbf F=(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)`,
        },
        {
          text: 'If the needed second partial derivatives are continuous, mixed derivatives cancel in the curl of a gradient and in the divergence of a curl. These identities are useful checks. A global potential still depends on the domain.',
        },
      ],
    },
    {title:'How fast does a tiny marked square turn?',steps:[
      {text:'In a differentiable planar velocity field (P, Q), follow two tiny material lines initially along positive x and positive y. Measure both angular rates counterclockwise. Ignore the translation of their common corner.'},
      {text:'For a horizontal line, divide the difference in vertical velocity between its ends by its length. As the length tends to zero, the turning rate approaches the partial derivative of Q with respect to x. For the vertical line, a rightward motion of the upper end turns it clockwise. Its turning rate is the negative partial derivative of P with respect to y.'},
      {text:'The mean is the local rigid rotation rate. The difference describes how quickly the original right angle closes. Meanwhile the two fractional side-length rates add to give the first-order area change.',
        math:'\\begin{aligned}\\omega&=\\tfrac12(Q_x-P_y)\\\\\\text{closing rate}&=Q_x+P_y\\\\\\frac{\\dot A}{A}&=P_x+Q_y\\end{aligned}'},
      {text:'Take P = 2x + 6y and Q = 2x − y with positions in meters and velocities in m/s. The lines turn at +2 and −6 rad/s. Their mean is −2 rad/s even though the horizontal line turns counterclockwise. The angle closes at 8 rad/s and area grows at a fractional rate of 1 s⁻¹.'},
      {text:'For rigid rotation the two line rates coincide. The right angle then stays intact, and the scalar curl is twice their common rate.'}
    ]},
  ],
  worked: [
    {
      title: 'Rotation without expansion',
      prompt:
        'At each point in the plane a velocity field is (−ωy, ωx), with constant positive angular rate ω. Find circulation and outward flux around a counterclockwise circle centered at the origin with radius R.',
      steps: [
        {
          text: 'The velocity is tangential, so flux vanishes. Its magnitude on the circle is ωR. Multiply by circumference for circulation.',
          math: String.raw`\Gamma=2\pi\omega R^2,\qquad \Phi=0`,
        },
        {
          text: 'The derivative check gives Qₓ − Pᵧ = 2ω and Pₓ + Qᵧ = 0. Multiply each by disk area to recover both results.',
        },
      ],
      check:
        'The circulation density is twice the angular rate. Nonzero circulation can coexist with zero net outward flux.',
    },
    {
      title: 'Recover area from the perimeter',
      prompt:
        'Find the area enclosed by x = a cos t, y = b sin t for 0 ≤ t ≤ 2π with a and b positive. Use only a boundary integral.',
      steps: [
        {
          text: 'Choose P = −y/2 and Q = x/2. The scalar curl is one, so Green’s theorem converts the area to the following line integral.',
          math: String.raw`A=\tfrac12\oint_{\partial D}(x\,dy-y\,dx)`,
        },
        {
          text: 'The given parameterization begins at (a, 0) and heads upward, which is positive. Substitution produces the constant ab after adding cosine squared and sine squared.',
          math: String.raw`A=\tfrac12\int_0^{2\pi}ab\,dt=\pi ab`,
        },
      ],
      check:
        'Setting both semiaxes equal recovers the disk area. A clockwise parameterization would give the negative signed area.',
    },
    {
      title: 'A field can shear while preserving local volume',
      prompt:
        'In Cartesian coordinates evaluate divergence and curl of F = (yz, 2xz, 3xy). Describe what they say at (1, 2, 3).',
      steps: [
        { text: 'Each component lacks its own coordinate, so every term of the divergence is zero.' },
        {
          text: 'For curl, the x component is 3x − 2x. The y component is y − 3y. The z component is 2z − z.',
          math: String.raw`\nabla\times\mathbf F=(x,-2y,z)`,
        },
        {
          text: 'At (1, 2, 3) the curl vector is (1, −4, 3). A small planar loop with normal along positive z and right-hand orientation has circulation per area tending to 3 as it shrinks to the point. The local net flux per volume is zero.',
        },
      ],
      check:
        'Taking the divergence of this curl gives 1 − 2 + 1 = 0, consistent with the mixed-partial identity.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'For an annulus in the xy-plane, which traversal places the material region to the left on both boundary components?',
      options: [
        {
          text: 'Outer counterclockwise and inner clockwise.',
          feedback:
            'At the inner edge the annular region is outside the hole. Clockwise travel keeps that exterior on the left.',
        },
        {
          text: 'Both counterclockwise.',
          feedback: 'A counterclockwise inner traversal keeps the missing disk on the left.',
        },
        {
          text: 'Outer clockwise and inner counterclockwise.',
          feedback: 'This reverses both parts of the positive boundary.',
        },
      ],
      correct: 0,
      hint: 'At the rightmost point of the inner circle, the annulus lies to the right on the page. Which way must you travel?',
      solution: [
        {
          text: 'Move downward at the inner circle’s rightmost point. Then your left side faces the annular region. The outer circle requires upward motion there.',
        },
      ],
      check: 'The corresponding outward normal at the inner boundary points into the hole.',
    },
    {
      kind: 'number',
      prompt:
        'A planar field is F = (−2y, 5x). Find its circulation around the rectangle 0 ≤ x ≤ 3, 0 ≤ y ≤ 2 traversed clockwise. Coordinates and field are dimensionless.',
      label: 'Signed circulation',
      unit: '',
      value: -42,
      abs: 0.001,
      slips: [
        {
          value: 42,
          feedback:
            'That corresponds to the counterclockwise boundary. Reverse the sign for the specified route.',
        },
        {
          value: 0,
          feedback:
            'The divergence vanishes. Circulation instead uses the difference of the cross derivatives.',
        },
      ],
      hint: 'Compute Qₓ − Pᵧ and apply the orientation sign after integrating.',
      solution: [
        {
          text: 'The scalar curl is 5 − (−2) = 7. The rectangle has area six. Clockwise traversal supplies a minus sign.',
          math: String.raw`\Gamma=-\iint_D7\,dA=-42`,
        },
      ],
      check: 'The field points upward at the right edge, opposite to the clockwise path there.',
    },
    {
      kind: 'number',
      prompt:
        'For planar velocity (3x, −y) m/s with coordinates in meters, find the outward flux per unit depth across a circle of radius 2 m. Report two decimal places.',
      label: 'Outward flux in m²/s',
      unit: 'm²/s',
      value: 8 * Math.PI,
      abs: 0.0051,
      slips: [
        {
          value: 0,
          feedback:
            'The two cross derivatives vanish. The divergence uses the derivatives along the matching coordinates.',
        },
        {
          value: 16 * Math.PI,
          feedback:
            'The second velocity component decreases with y. Its contribution to divergence is negative.',
        },
      ],
      hint: 'The divergence is constant. Multiply it by the enclosed disk area.',
      solution: [
        {
          text: 'The divergence is 3 − 1 = 2 per second. The area is 4π m².',
          math: String.raw`\Phi=8\pi\ \mathrm{m^2/s}\approx25.13\ \mathrm{m^2/s}`,
        },
      ],
      check: 'The flow converges along y but expands more strongly along x. Net outflow is positive.',
    },
    {
      kind: 'choice',
      prompt:
        'The field (−y, x)/(x² + y²) has scalar curl zero wherever defined. Why can its counterclockwise unit-circle circulation be nonzero?',
      options: [
        {
          text: 'The circle has corners.',
          feedback: 'The circle is smooth and closed. Its shape satisfies the ordinary boundary requirement.',
        },
        {
          text: 'Green’s theorem requires zero divergence too.',
          feedback:
            'The circulation identity uses the scalar curl. It does not require divergence to vanish.',
        },
        {
          text: 'The field is undefined at the enclosed origin.',
          feedback:
            'The ordinary disk is missing a point of regularity. Removing a small disk creates an inner boundary whose circulation also enters.',
        },
      ],
      correct: 2,
      hint: 'Inspect the entire interior of the proposed integration region.',
      solution: [
        {
          text: 'Apply Green’s theorem to an annulus excluding the singularity. Zero curl gives zero sum of the outer and oppositely oriented inner circulation, allowing either one to be nonzero.',
        },
      ],
      check:
        'Direct evaluation on the unit circle gives 2π. There is no contradiction once the domain is respected.',
    },
    {
      kind: 'number',
      prompt: 'For F = (2z, 3x, 4y), what is the y component of curl in a right-handed frame?',
      label: 'Curl component along y',
      unit: '',
      value: 2,
      abs: 0.001,
      slips: [
        {
          value: -2,
          feedback: 'The positive y component uses P_z − R_x. Reversing those terms changes the sign.',
        },
        { value: 3, feedback: 'Three is the derivative Qₓ, which enters the z component.' },
      ],
      hint: 'A loop normal to positive y lies in the z–x plane. Cycle the coordinate labels in the planar curl formula.',
      solution: [
        {
          text: 'The derivative of 2z with respect to z is two. The derivative of 4y with respect to x is zero.',
          math: String.raw`(\nabla\times\mathbf F)_y=P_z-R_x=2`,
        },
      ],
      check: 'The full curl is (4, 2, 3). Each component is constant.',
    },
  ],
  assignment: {
    title: 'Account for a masked vortex core',
    brief:
      'A planar velocity field in m/s is the sum of (0.3x − 4y, 2x + 0.2y) and 1.2(−y, x)/(x² + y²), with x and y entered in meters. The accessible region is inside x²/9 + y²/4 = 1 but outside a circular mask of radius 0.50 m centered at the origin. Include both boundary curves.',
    deliverables: [
      'Find divergence and scalar curl throughout the accessible region. Verify the contribution of the second term by differentiation.',
      'Use Green’s theorem for the net outward flux per depth and the circulation of the entire positively oriented boundary.',
      'Evaluate the inner boundary circulation separately with its actual orientation. Infer the circulation of the counterclockwise outer ellipse.',
      'Explain which hypothesis fails if the same field is integrated over the filled ellipse.',
    ],
    review: [
      {
        text: 'The linear field contributes divergence 0.5 s⁻¹ and scalar curl 6 s⁻¹. For the added term, write d = x² + y². Its matching partials are 2.4xy/d² and −2.4xy/d². Both cross partials equal 1.2(y² − x²)/d².',
      },
      {
        text: 'Accessible area is (6 − 0.25)π m². Multiply by divergence for net outward flux and by scalar curl for total positive circulation.',
        math: String.raw`\Phi=2.875\pi\ \mathrm{m^2/s},\qquad\Gamma_{\partial D}=34.5\pi\ \mathrm{m^2/s}`,
      },
      {
        text: 'The inner circle runs clockwise. For the linear part alone the entire inner disk is a valid integration region, so its clockwise circulation is −6π(0.50)². The singular term must be treated separately on the inner circle. The second term has tangential speed 1.2/0.50 opposite to traversal, giving −2.4π. The inner total is −3.9π m²/s.',
      },
      {
        text: 'Write the full directed sum as outer plus inner. The counterclockwise outer circulation is [34.5 − (−3.9)]π = 38.4π m²/s. As a check the smooth field accounts for 36π m²/s around the full ellipse. The remaining 2.4π m²/s comes from the singular term. Extending through the mask would encounter the undefined origin. A smooth-field theorem over the filled ellipse would then lose its justification.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §6.4 · Green’s Theorem',
      url: 'https://openstax.org/books/calculus-volume-3/pages/6-4-greens-theorem',
      lookFor:
        'Track which side of each boundary contains the region. Compare the circulation and outward-flux forms.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §6.5 · Divergence and Curl',
      url: 'https://openstax.org/books/calculus-volume-3/pages/6-5-divergence-and-curl',
      lookFor:
        'Compute the three curl components and divergence separately before interpreting local rotation or expansion.',
    },
  ],
} satisfies Week
