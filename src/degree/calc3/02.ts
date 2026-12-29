import figures from '../figures/calc3/02'
import type { Week } from '../types'

export default {
  figures,
  id: '02',
  title: 'Cross products, lines and planes',

  question:
    'A probe intersects the plane through three mounting pads. Does its tip actually land inside the supported triangle?',
  goals: [
    'Use a right-handed cross product for orientation, area and signed moment about an axis.',
    'Build a line from a point and direction, and a plane from points or a normal.',
    'Distinguish parallel, intersecting and skew objects, with physical limits on line parameters.',
  ],
  needs: [
    'Subtract two position vectors in a common orthonormal frame.',
    'Normalize a nonzero direction and take a dot product.',
    'Solve two simultaneous linear equations.',
  ],
  workshop: '04-02',
  sections: [
    {
      title: 'Choose the order of the edges',
      steps: [
        {
          text: 'In right-handed coordinates the cross product of two nonparallel vectors points perpendicular to their plane. Curl the fingers of your right hand from the first toward the second through the smaller angle. The thumb marks the positive normal.',
          math: String.raw`\mathbf a\times\mathbf b=(a_yb_z-a_zb_y,\ a_zb_x-a_xb_z,\ a_xb_y-a_yb_x)`,
        },
        {
          text: 'The magnitude is base length times perpendicular height, hence the area of the parallelogram spanned by the vectors. A triangle made from the same edges has half that area.',
          math: String.raw`\|\mathbf a\times\mathbf b\|=\|\mathbf a\|\|\mathbf b\|\sin\theta`,
        },
        {
          text: 'Reversing the order reverses the normal while leaving its magnitude intact. A zero cross product means parallel directions or at least one zero vector. Three collinear points leave the plane undetermined.',
        },
        {
          text: 'Dot a third edge with this area vector to obtain signed volume. Its magnitude is the volume of a parallelepiped. The corresponding tetrahedron built on the three edges from one corner occupies one sixth of it.',
          math: String.raw`V_{\rm signed}=(\mathbf a\times\mathbf b)\cdot\mathbf c`,
        },
      ],
    },
    {
      title: 'Moments about points and axes',
      steps: [
        {
          text: 'Measure r from the reference point O to any point on the line of action of a force F. The cross product gives moment about O. With meters and newtons the result is in N·m.',
          math: String.raw`\mathbf M_O=\mathbf r\times\mathbf F`,
        },
        {
          text: 'Sliding the application point along the same force line adds a multiple of F to r, whose cross product with F is zero. Moving to a different parallel line can change the moment.',
        },
        {
          text: 'For a directed axis through O, project the moment onto the unit direction u. A positive value means the right-hand sense around that axis. Moving O along this same axis leaves its signed projection unchanged.',
          math: String.raw`M_{\rm axis}=\mathbf u\cdot(\mathbf r\times\mathbf F)`,
        },
      ],
    },
    {
      title: 'Intersect a directed path with a plane',
      steps: [
        {
          text: 'A line through P in nonzero direction d contains positions P + t d. For a ray keep t ≥ 0. For the segment from P to Q use d = Q − P with 0 ≤ t ≤ 1.',
        },
        {
          text: 'A plane through A with nonzero normal n contains exactly the points X whose displacement from A is perpendicular to n. With a second and third point, take the ordered cross product of the edges from A.',
          math: String.raw`\mathbf n\cdot(\mathbf X-\mathbf A)=0,\quad \mathbf n=(\mathbf B-\mathbf A)\times(\mathbf C-\mathbf A)`,
        },
        {
          text: 'Insert the line into the plane equation. A nonzero denominator gives a unique line intersection. Check the parameter range afterward.',
          math: String.raw`t=\frac{\mathbf n\cdot(\mathbf A-\mathbf P)}{\mathbf n\cdot\mathbf d}`,
        },
        {
          text: 'For a finite triangular face also test the hit X in the plane. Solve X − A = α(B − A) + β(C − A). The three vertex weights 1 − α − β, α and β sum to one. Requiring all three to be nonnegative places X on or inside the triangle. One zero weight puts the point on the opposite edge if the other two are nonnegative.',
        },
        {
          text: 'In the line-intersection formula, a zero denominator means motion parallel to the plane. If the numerator also vanishes, the whole line lies in the plane. Otherwise no intersection exists. For a normal pointing along n, the signed distance of P from the plane is n · (P − A)/‖n‖. Its magnitude is the ordinary perpendicular distance. The order P − A matters for the signed value.',
        },
      ],
    },
    {
      title: 'Two lines need independent parameters',
      steps: [
        {
          text: 'In space two nonparallel lines can miss one another. Give each its own parameter, solve two independent component equations and check the third. A common parameter would instead ask about simultaneous arrival if the parameter represented time.',
        },
        {
          text: 'For nonparallel directions d and e, their cross product gives a common perpendicular. The separation of two moving points is Q − P + s e − t d. Its projection on the common perpendicular stays constant because both variable terms project to zero. Since d and e span the perpendicular’s normal plane, choose s and t to cancel the rest of the separation. The fixed projection magnitude is the shortest distance between the infinite lines.',
          math: String.raw`D=\frac{|(\mathbf Q-\mathbf P)\cdot(\mathbf d\times\mathbf e)|}{\|\mathbf d\times\mathbf e\|}`,
        },
        {
          text: 'A positive distance here means skew lines. For parallel directions the formula divides by zero. Remove the parallel component of the starting-point separation instead. Finite segments may be farther apart if the nearest points lie outside them.',
        },
        {
          text: 'For a line direction d and plane normal n, the smaller angle α from the line to the plane complements the smaller angle with the normal line. The perpendicular component sets its sine.',
          math: String.raw`\sin\alpha=\frac{|\mathbf d\cdot\mathbf n|}{\|\mathbf d\|\|\mathbf n\|},\quad 0\le\alpha\le\pi/2`,
        },
        {
          text: 'Two planes with nonparallel normals intersect along a direction perpendicular to both normals. Their cross product gives that direction. To fix the line, find a point satisfying both plane equations.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A torque sensor on a tilted shaft',
      prompt:
        'From a point on the shaft to a handle the offset is (0.30, −0.10, 0.20) m. An operator applies (20, 80, −10) N. Find the signed torque about the shaft pointing along (0, 3, 4).',
      steps: [
        {
          text: 'Take offset crossed with force in that order. The first component, for example, is (−0.10)(−10) − 0.20(80).',
          math: String.raw`\mathbf M=(-15,7,26)\,\mathrm{N\cdot m}`,
        },
        {
          text: 'Divide the axis direction by five. Project the moment onto this unit vector.',
          math: String.raw`M_{\rm shaft}=(3\cdot7+4\cdot26)/5=25\,\mathrm{N\cdot m}`,
        },
      ],
      check:
        'The full moment magnitude is about 30.82 N·m. Only its axial projection contributes to the specified shaft torque.',
    },
    {
      title: 'Recover the plane from three touches',
      prompt:
        'A coordinate probe records A = (1, 0, 2), B = (3, 1, 3) and C = (0, 2, 4) in millimeters. Find their plane and the perpendicular distance from D = (1, 1, 6).',
      steps: [
        {
          text: 'The two edges are (2, 1, 1) and (−1, 2, 2) mm. Their cross product is (0, −5, 5) mm². A proportional normal (0, −1, 1) is sufficient for the plane equation.',
        },
        {
          text: 'Insert A to fix the offset. At D, the plane expression has residual 3 mm. Divide by the length of the chosen normal.',
          math: String.raw`z-y=2,\qquad D_{\perp}=\frac{|6-1-2|}{\sqrt2}\,\mathrm{mm}\approx2.121\,\mathrm{mm}`,
        },
      ],
      check:
        'All three touches satisfy z − y = 2. Moving straight down by 3 mm reaches the plane but travels farther than the perpendicular route.',
    },
    {
      title: 'An apparent collision in a plan view',
      prompt:
        'Two infinite guide lines have points (t, 0, 0) and (0, s, 3), respectively, in centimeters. Do they intersect?',
      steps: [
        {
          text: 'Matching x and y forces t = s = 0. The z-coordinates still differ by 3 cm. Looking down the z-axis hides this separation.',
        },
        {
          text: 'The cross product of the x and y directions is the positive z direction. Projecting (0, 0, 3) onto it gives a separation of 3 cm. The two lines are skew.',
        },
      ],
      check:
        'At t = s = 0 the squared distance is nine in cm². Any other parameter pair adds t² + s² to that value.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A right-handed frame gives two edges from a common vertex, (3, 0, 0) mm and (1, 4, 0) mm. Find the area of their triangle.',
      label: 'Triangle area',
      unit: 'mm²',
      value: 6,
      abs: 0.001,
      slips: [
        {
          value: 12,
          feedback: 'That is the parallelogram area. The diagonal divides it into two equal triangles.',
        },
      ],
      hint: 'The first edge lies along x. Which component of the other edge supplies the perpendicular height?',
      solution: [{ text: 'The cross product is (0, 0, 12) mm². Half its magnitude is 6 mm².' }],
      check:
        'Base 3 mm times height 4 mm divided by two gives the same area regardless of the second edge’s x-component.',
    },
    {
      kind: 'choice',
      prompt:
        'Swap two nonparallel edge vectors of a triangle, reversing the cross-product normal to its plane. Take a fixed point off that plane. Which quantity changes sign?',
      options: [
        {
          text: 'Its signed distance along the unit normal.',
          feedback:
            'The cross product reverses, and so does a scalar projection onto the resulting oriented normal.',
        },
        {
          text: 'The ordinary area of the triangle.',
          feedback: 'Area uses the magnitude of the cross product. Swapping the factors preserves it.',
        },
        {
          text: 'Its shortest distance to the plane.',
          feedback: 'Shortest distance uses an absolute value. It remains nonnegative and unchanged.',
        },
      ],
      correct: 0,
      hint: 'Track the effect of exchanging the factors before and after taking a magnitude.',
      solution: [
        {
          text: 'The shared vertex and the set of plane points stay fixed. Only the chosen orientation reverses.',
          math: String.raw`\mathbf b\times\mathbf a=-(\mathbf a\times\mathbf b)`,
        },
      ],
      check:
        'A point on the plane would have zero signed distance in either orientation. This point was specified to lie off it.',
    },
    {
      kind: 'number',
      prompt:
        'A bracket receives force (0, 50, −20) N at offset (0.12, 0.04, 0.03) m from the origin. What is its signed moment about positive x through the origin?',
      label: 'Axial moment',
      unit: 'N·m',
      value: -2.3,
      abs: 0.0005,
      slips: [
        { value: 2.3, feedback: 'Check the order of the cross product. The position vector comes first.' },
        {
          value: 6,
          feedback: 'The product 0.12 × 50 is part of the moment about z. For x, focus on the y–z plane.',
        },
      ],
      hint: 'Use the y and z components for a moment around x.',
      solution: [
        {
          text: 'The negative z force at positive y and the positive y force at positive z both give a negative x moment.',
          math: String.raw`M_x=r_y F_z-r_z F_y=0.04(-20)-0.03(50)=-2.30\ \mathrm{N\cdot m}`,
        },
      ],
      check:
        'Sliding the application point along x changes other moment components while preserving this one.',
    },
    {
      kind: 'number',
      prompt:
        'A ray starts at (1, 1, 5) m and follows direction (2, 0, −1). It hits the plane z = 2 m. Find actual travel to the hit to three decimal places in meters.',
      label: 'Travel',
      unit: 'm',
      value: 3 * Math.sqrt(5),
      abs: 0.00055,
      slips: [
        {
          value: 3,
          feedback:
            'That is the vertical drop and the numerical line parameter. The direction vector has length √5.',
        },
      ],
      hint: 'First find the parameter from z. Then multiply by the length of the direction vector.',
      solution: [
        {
          text: 'Solve 5 − t = 2, giving a positive parameter of three. The displacement is (6, 0, −3) m.',
          math: String.raw`D=\sqrt{6^2+3^2}\,\mathrm m=3\sqrt5\,\mathrm m\approx6.708\,\mathrm m`,
        },
      ],
      check: 'The sloping ray travels farther than the perpendicular distance of 3 m.',
    },
    {
      kind: 'choice',
      prompt:
        'A line passes through P and has direction d. A plane through A has nonzero normal n. Both n · d and n · (P − A) are zero. How many intersection points exist?',
      options: [
        {
          text: 'No points of the line.',
          feedback:
            'Its direction lies parallel to the plane, but its initial point already lies in the plane.',
        },
        {
          text: 'The entire line.',
          feedback: 'Both the constant and parameter-dependent terms in the plane equation vanish.',
        },
        {
          text: 'Exactly one, at P.',
          feedback: 'Motion along d never changes the plane residual. No other point can leave the plane.',
        },
      ],
      correct: 1,
      hint: 'Substitute P + t d directly into the plane equation before dividing.',
      solution: [
        {
          text: 'The resulting equation is zero for every real parameter value.',
          math: String.raw`\mathbf n\cdot(\mathbf P-\mathbf A)+t\,\mathbf n\cdot\mathbf d=0`,
        },
      ],
      check:
        'With a nonzero starting residual and the same direction, the line would miss the plane entirely.',
    },
  ],
  assignment: {
    title: 'Will the probe reach the triangular pad?',
    brief:
      'The vertices of a flat triangular pad are A = (0, 0, 20), B = (30, 60, 20) and C = (0, 40, 40), all in millimeters. A point probe starts at P = (25, 40, 65) and moves in direction (−1, 0, −2) for up to 38 mm of actual travel. Assume exact positions and no obstruction.',
    deliverables: [
      'Give the supporting plane, oriented normal from AB crossed with AC, and pad area.',
      'Find the first forward intersection of the probe line with that plane. Compare actual travel with the available stroke.',
      'Write the hit as A + α(B − A) + β(C − A). Check α, β and 1 − α − β to decide whether it lies on the finite pad.',
      'Repeat the reach decision for a 35 mm stroke. Explain why a plane intersection alone cannot establish contact.',
    ],
    review: [
      {
        text: 'The edges have cross product (1200, −600, 1200) mm². Divide by its length 1800 for the unit normal (2, −1, 2)/3. Pad area is 900 mm².',
        math: String.raw`2x-y+2z=40\quad\text{with coordinates in millimeters}`,
      },
      {
        text: 'On the line the left side equals 140 − 6t. Solving gives t = 50/3 in the chosen coordinates. Actual travel is 50√5/3 ≈ 37.268 mm. The hit is (25/3, 40, 95/3) mm.',
      },
      {
        text: 'The x component gives 30α = 25/3, so α = 5/18. The z component gives 20β = 95/3 − 20, so β = 7/12. The y check is 60α + 40β = 40. The third weight is 1 − 31/36 = 5/36. All three weights are positive, placing the point strictly inside the pad.',
      },
      {
        text: 'The 38 mm stroke reaches the pad. The 35 mm stroke stops short. A complete test needs a forward hit, enough physical travel and membership in the finite face.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §2.4 · The Cross Product',
      url: 'https://openstax.org/books/calculus-volume-3/pages/2-4-the-cross-product',
      lookFor:
        'Connect the cross product orientation to the area and torque examples. Reverse one vector and inspect each sign.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §2.5 · Equations of Lines and Planes in Space',
      url: 'https://openstax.org/books/calculus-volume-3/pages/2-5-equations-of-lines-and-planes-in-space',
      lookFor:
        'Compare the parametric line and point-normal plane forms. Check the cases in which no division is allowed.',
    },
  ],
} satisfies Week
