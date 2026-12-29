import figures from '../figures/calc3/01'
import type { Week } from '../types'

export default {
  figures,
  id: '01',
  title: 'Vectors and projections in space',

  question:
    'A force sensor reports three components. How much of the load drives the carriage, and how much must its straight guide resist?',
  goals: [
    'Construct a displacement and unit direction from two spatial points in a common frame.',
    'Derive the dot product interpretation of angle, signed component and mechanical work.',
    'Separate a vector into parallel and perpendicular parts and verify their reconstruction.',
  ],
  needs: [
    'Use Cartesian coordinates and signed differences.',
    'Apply Pythagoras and the cosine rule.',
    'Convert between millimeters and meters before calculating work.',
  ],
  workshop: '03-01',
  onPaper: {
    after:"When two sensors share part of a direction",
    title:"Can two probes establish which way a pad slipped?",
    ask:"Two probes read the same planar displacement along unit directions (1, 0) and (24, 7)/25. Their readings are 2.40 and 2.36 mm. Each displayed value can differ from its true projection by up to 0.05 mm, with every pair of errors possible. Find the full range of the vertical displacement. Would halving both error limits, with the same readings, settle the sign?",
    steps:[
      {text:"Write the true projections as a and b. The second probe is nearly horizontal. Most of its reading must be removed to isolate the vertical motion.",
        math:"a=x,\\quad 25b=24x+7y,\\quad y=(25b-24a)/7"},
      {text:"The displayed readings alone give +0.20 mm. To make y as small as possible, take b low and a high. Reversing both choices gives the maximum.",
        math:"|y-0.20|\\le(25+24)(0.05)/7=0.35\\quad\\text{in mm}"},
      {text:"The pad could have moved anywhere from −0.15 to +0.55 mm vertically. At half the error limit the interval narrows to 0.025 through 0.375 mm. Both ends are positive."},
    ],
    verify:"At the lower extreme the displacement (2.45, −0.15) mm projects to 2.45 and 2.31 mm. Both discrepancies are allowed. Replacing the oblique probe with a vertical one would make its own error bound apply directly to y.",
  },
  sections: [
    {
      title: 'Points locate attachments. Differences describe motion.',
      steps: [
        {
          text: 'Choose a right-handed orthonormal frame with mutually perpendicular unit axes. A point depends on its origin. A displacement records a change in position. Subtract the start from the finish component by component.',
          math: String.raw`\mathbf d=\overrightarrow{AB}=(B_x-A_x,B_y-A_y,B_z-A_z)`,
        },
        {
          text: 'A common translation of both points leaves this difference unchanged. Reversing the endpoints reverses the vector. Magnitude follows by applying the Pythagorean theorem twice.',
          math: String.raw`\|\mathbf d\|=\sqrt{d_x^2+d_y^2+d_z^2}`,
        },
        {
          text: 'Divide a nonzero vector by its magnitude to retain direction alone. Each dimensionless component is the cosine of an angle with the corresponding positive axis. Their squares sum to one.',
          math: String.raw`\mathbf u=\frac{\mathbf d}{\|\mathbf d\|},\qquad u_x^2+u_y^2+u_z^2=1`,
        },
        {
          text: 'Coincident points supply no direction. A tiny separation relative to the position uncertainty can also make a computed direction unreliable.',
        },
      ],
    },
    {
      title: 'Recover the angle from coordinates',
      steps: [
        {
          text: 'Place vectors a and b at a common tail. The side connecting their tips has length equal to the norm of their difference. Expand its square component by component.',
          math: String.raw`\|\mathbf a-\mathbf b\|^2=\|\mathbf a\|^2+\|\mathbf b\|^2-2\sum_i a_i b_i`,
        },
        {
          text: 'The cosine rule gives the same squared length. Matching the last terms identifies the dot product. Its component sum stays meaningful even when one vector vanishes, although the angle then has no definition.',
          math: String.raw`\mathbf a\cdot\mathbf b=\sum_i a_ib_i=\|\mathbf a\|\,\|\mathbf b\|\cos\theta`,
        },
        {
          text: 'A positive dot product indicates an acute angle or alignment. A negative value indicates an obtuse angle or opposition. Two nonzero vectors with zero dot product are perpendicular.',
        },
        {
          text: 'For a constant force and displacement in meters, the dot product gives signed work in joules. A perpendicular load can be large and still contribute zero work for that displacement.',
          math: String.raw`W=\mathbf F\cdot\Delta\mathbf r`,
        },
      ],
    },
    {
      title: 'Separate an axial reading from a vector',
      steps: [
        {
          text: 'A sensor pointed along a unit vector u reports the signed component s. Multiplying that scalar by the directed unit vector reconstructs the parallel force. Subtract it from the load to find the transverse residual.',
          math: String.raw`s=\mathbf F\cdot\mathbf u,\quad \mathbf F_\parallel=s\mathbf u,\quad \mathbf F_\perp=\mathbf F-s\mathbf u`,
        },
        {
          text: 'The residual must have zero dot product with the axis. Its length and the signed axial component also obey a squared-length check.',
          math: String.raw`\|\mathbf F\|^2=s^2+\|\mathbf F_\perp\|^2`,
        },
        {
          text: 'If a direction d is convenient but unnormalized, divide the dot product by the squared length to get the coefficient multiplying d. This coefficient is generally different from the axial reading.',
          math: String.raw`\mathbf F_\parallel=\frac{\mathbf F\cdot\mathbf d}{\mathbf d\cdot\mathbf d}\,\mathbf d`,
        },
        {
          text: 'For any possible axial approximation t u, the squared residual equals the squared perpendicular residual plus (s − t)². The projection therefore gives the closest vector on that axis.',
        },
      ],
    },
    {title:'When two sensors share part of a direction',steps:[
      {text:'Two load cells measure the same planar force along unit directions (3, 4)/5 and (−3, 4)/5. They report +22 N and −14 N. Can you simply add the two vectors projected onto those axes?'},
      {text:'Each sensor sees some of what the other measures because the directions have dot product 7/25. Write both observations as constraints on the same Cartesian components, entered in newtons.',
        math:'\\begin{aligned}3F_x+4F_y&=110\\\\-3F_x+4F_y&=-70\\end{aligned}'},
      {text:'Adding gives 8Fᵧ = 40. Subtracting the second equation from the first gives 6Fₓ = 180. The recovered force is (30, 5) N. Project it back onto both axes to recover the two readings.'},
      {text:'The tempting vector sum gives (21.6, 6.4) N. Its first reading would be only 18.08 N. Adding projections directly works for mutually perpendicular sensing axes spanning the plane.'},
      {text:'Nearly parallel axes make the recovery sensitive to small errors. If the force were free to point out of the plane, these two readings would leave its perpendicular component unknown.'}
    ]},
  ],
  worked: [
    {
      title: 'A cable pulls toward its anchor',
      prompt:
        'A straight cable with negligible weight runs from a lug at (0.2, −0.3, 0.1) m to an anchor at (0.5, 0.1, 1.3) m. Its tension is 650 N. Find the force it applies to the lug and the angle it makes with positive z.',
      steps: [
        {
          text: 'Subtract lug position from anchor position. A taut cable pulls the lug toward the anchor.',
          math: String.raw`\mathbf d=(0.3,0.4,1.2)\,\mathrm m,\qquad \|\mathbf d\|=1.3\,\mathrm m`,
        },
        {
          text: 'The normalized direction is (3, 4, 12)/13. Multiply by the tension. The third direction cosine determines the requested angle.',
          math: String.raw`\mathbf F=(150,200,600)\,\mathrm N,\quad \theta=\arccos(12/13)\approx22.62^\circ`,
        },
      ],
      check:
        'The horizontal resultant is 250 N. Combining it with 600 N vertically recovers the specified 650 N.',
    },
    {
      title: 'A large force does little work',
      prompt:
        'A clamp applies a constant force (80, −30, 40) N while its point of application moves by (3, 4, −2) mm. Find the work done by that force.',
      steps: [
        {
          text: 'Take signed products in matching directions. Here only the first component contributes positive work.',
          math: String.raw`W=80(3)-30(4)+40(-2)=40\ \mathrm{N\cdot mm}`,
        },
        {
          text: 'Convert the length factor from millimeters to meters. The result is 0.040 J. The cancellation explains why a force with magnitude above 90 N does so little net work.',
        },
      ],
      check:
        'The total possible magnitude is force magnitude times displacement magnitude, about 0.508 J. The computed work lies well within that limit.',
    },
    {
      title: 'Nearest motion on a guide',
      prompt:
        'A stage requests displacement (5, 1, 1) mm. Its only available motion lies on the line in direction (1, 2, 2), with either sense allowed. Find the closest available displacement.',
      steps: [
        {
          text: 'Use the unnormalized direction. The projection coefficient is the dot product divided by the squared direction length.',
          math: String.raw`t=\frac{5+2+2}{1+4+4}=1\ \mathrm{mm}`,
        },
        {
          text: 'The closest displacement is (1, 2, 2) mm. Subtracting it leaves (4, −1, −1) mm. The axial travel is 3 mm because the direction vector has magnitude three.',
        },
      ],
      check:
        'The residual has dot product 4 − 2 − 2 = 0 with the guide. Any change along that guide would increase squared error.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A force (12, −6, 4) N acts on a carriage. The positive guide direction is proportional to (−2, 1, 2). Find the signed component along the guide to three decimal places in newtons.',
      label: 'Axial component',
      unit: 'N',
      value: -22 / 3,
      abs: 0.00055,
      slips: [
        {
          value: -22,
          feedback:
            'That dot product used the full direction vector. Divide by its length to get the unit-direction reading.',
        },
        {
          value: 22 / 3,
          feedback:
            'The load opposes the stated positive direction. A signed component carries that information.',
        },
      ],
      hint: 'Normalize the direction first. Which of the three signed products is positive?',
      solution: [
        {
          text: 'The guide vector has length three. Project onto its unit direction.',
          math: String.raw`s=\frac{12(-2)-6(1)+4(2)}3\,\mathrm N=-\frac{22}3\,\mathrm N\approx-7.333\,\mathrm N`,
        },
      ],
      check: 'The magnitude of a component cannot exceed the full force magnitude of 14 N.',
    },
    {
      kind: 'choice',
      prompt:
        'A force probe reads a nonzero component along its positive axis. A technician reverses the positive arrow, keeping the force and axis line fixed. What happens to the reading and the projected force vector?',
      options: [
        {
          text: 'The reading and projected vector both reverse.',
          feedback:
            'The reading reverses, but the unit vector used to reconstruct the parallel force reverses too.',
        },
        {
          text: 'The reading reverses and the projection stays fixed.',
          feedback: 'The product of the signed reading and the unit direction contains two sign changes.',
        },
        {
          text: 'The reading and projection both stay fixed.',
          feedback: 'A signed component depends on the positive direction assigned to the line.',
        },
      ],
      correct: 1,
      hint: 'Replace u by −u first in the dot product and then in the vector reconstruction.',
      solution: [
        {
          text: 'The scalar changes sign. Multiplying that new scalar by the reversed unit direction returns the same vector.',
          math: String.raw`(\mathbf F\cdot(-\mathbf u))(-\mathbf u)=(\mathbf F\cdot\mathbf u)\mathbf u`,
        },
      ],
      check:
        'The residual is unchanged too. The physical decomposition depends on the line, while the scalar coordinate depends on orientation.',
    },
    {
      kind: 'number',
      prompt:
        'Two unit-direction components are −0.36 and +0.48. The direction points below the horizontal plane, with z positive upward. Find the missing z component.',
      label: 'Vertical direction cosine',
      unit: '',
      value: -0.8,
      abs: 0.0001,
      slips: [
        {
          value: 0.8,
          feedback: 'That is the upward branch. Use the direction condition to select the sign.',
        },
        {
          value: -0.64,
          feedback:
            'That is the negative of the squared component. Extract the square root before applying the sign.',
        },
      ],
      hint: 'The squared components of a unit vector add to one.',
      solution: [
        {
          text: 'The first two squares sum to 0.36. The remaining square is 0.64. Choose its negative root.',
          math: String.raw`u_z=-\sqrt{1-0.36^2-0.48^2}=-0.80`,
        },
      ],
      check:
        'The horizontal projection has magnitude 0.60. Together with a vertical magnitude of 0.80 it gives unit length.',
    },
    {
      kind: 'number',
      prompt:
        'The magnitude of a measured load is 130 N. Its signed reading along a specified unit direction is −120 N. Find the magnitude of the transverse residual.',
      label: 'Transverse magnitude',
      unit: 'N',
      value: 50,
      abs: 0.001,
      slips: [
        {
          value: 10,
          feedback:
            'Subtracting the magnitudes treats the components as collinear. The two parts are perpendicular.',
        },
        { value: -50, feedback: 'A residual vector has direction, but its magnitude is nonnegative.' },
      ],
      hint: 'Use the squared-length identity for perpendicular components.',
      solution: [
        {
          text: 'Both signs of the same axial reading contribute the same square.',
          math: String.raw`\|\mathbf F_\perp\|=\sqrt{130^2-(-120)^2}\,\mathrm N=50\,\mathrm N`,
        },
      ],
      check: 'These two measurements do not determine the direction of the transverse force around the axis.',
    },
    {
      kind: 'choice',
      prompt:
        'A constant force has zero dot product with a nonzero displacement. Which claim follows for every force satisfying this condition?',
      options: [
        {
          text: 'The force has zero magnitude.',
          feedback: 'A nonzero perpendicular force also gives a zero dot product.',
        },
        {
          text: 'The force has a defined angle of 90° to the displacement.',
          feedback: 'That would follow for a known nonzero force. A zero force has no defined direction.',
        },
        {
          text: 'The force does zero work over the move.',
          feedback:
            'Constant-force work equals the dot product. This holds even when the force itself is zero.',
        },
      ],
      correct: 2,
      hint: 'Consider a zero force as well as a nonzero transverse force.',
      solution: [
        {
          text: 'For a constant force, the dot product with the total displacement gives the work. A zero result permits either a vanishing force or a nonzero force perpendicular to the displacement.',
        },
      ],
      check:
        'If force varies along the motion, a single endpoint reading and the net displacement generally do not determine work.',
    },
  ],
  assignment: {
    title: 'Separate carriage drive and guide reaction',
    brief:
      'A straight, frictionless guide runs from A = (0, 0, 0) m to B = (0.30, −0.15, 0.30) m. A carriage moves from A to B under a constant applied force (120, −60, 150) N. Ignore gravity and other loads. Assume the guide enforces zero transverse acceleration and supplies only a transverse reaction.',
    deliverables: [
      'Resolve the applied force into a signed reading along A to B and the two component vectors parallel and perpendicular to the guide.',
      'Find the guide reaction on the carriage. Check its magnitude against a hypothetical transverse model limit of 25 N.',
      'Calculate applied work in two ways. State the guide’s work and explain what changes if the carriage instead travels from B to A with the same applied force.',
    ],
    review: [
      {
        text: 'Length is 0.45 m. The positive unit vector is (2, −1, 2)/3. The signed reading is [120(2) + (−60)(−1) + 150(2)]/3 = 200 N. Multiplying by the unit vector gives the parallel part.',
        math: String.raw`\mathbf F_\parallel=(400,-200,400)/3\ \mathrm N`,
      },
      {
        text: 'The transverse part is (−40, 20, 50)/3 N. Its dot product with the guide is zero. Force balance in the transverse plane gives a reaction equal and opposite to that residual.',
      },
      {
        text: 'Reaction magnitude is √500 ≈ 22.36 N, below the stated model limit. The reaction does zero work because the carriage moves along the guide.',
      },
      {
        text: 'Applied work is 200 × 0.45 = 90 J. Direct component products give 36 + 9 + 45 = 90 J. If the carriage starts at B and moves toward A, the guide reaction remains the same. With the axis still defined from A to B, the reading stays +200 N and the signed displacement becomes −0.45 m. The force removes 90 J of kinetic energy. Under these loads alone, a carriage released from rest at B cannot make the return. Its initial velocity must point toward A and its initial kinetic energy must be at least 90 J.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §2.1 · Vectors in the Plane',
      url: 'https://openstax.org/books/calculus-volume-3/pages/2-1-vectors-in-the-plane',
      lookFor:
        'Compare component addition with head-to-tail addition. Keep the starting and ending points in order.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §2.2 · Vectors in Three Dimensions',
      url: 'https://openstax.org/books/calculus-volume-3/pages/2-2-vectors-in-three-dimensions',
      lookFor: 'Check how a three-dimensional displacement separates a point from a direction.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §2.3 · The Dot Product',
      url: 'https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product',
      lookFor:
        'Trace the angle identity through the projection formula. Identify which result is scalar and which is a vector.',
    },
  ],
} satisfies Week
