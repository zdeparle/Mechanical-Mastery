import figures from '../figures/calc3/09'
import type { Week } from '../types'

export default {
  figures,
  id: '09',
  title: 'Changes of variables and Jacobians',

  question:
    'A circular pressure map is stretched and sheared onto a real contact patch. Which factor converts each computed patch to actual area?',
  goals: [
    'Identify a change of variables that straightens the boundary or simplifies the field.',
    'Derive the local area or volume scale from the derivative matrix and choose the correct direction of the transformation.',
    'Check orientation, units and one-to-one coverage before interpreting an integral.',
  ],
  needs: [
    'Use independent parameters to describe a region.',
    'Calculate partial derivatives and the area of a parallelogram.',
    'Evaluate rectangular and polar double integrals.',
  ],
  workshop: '05-01',
  sections: [
    {
      title: 'Follow a tiny rectangle into the new region',
      steps: [
        {
          text: 'Write physical coordinates as a map T(u,v) = (x(u,v), y(u,v)). A small increase in u moves along the first column of the derivative matrix. A small increase in v moves along the second.',
          math: String.raw`DT=\begin{pmatrix}x_u&x_v\\y_u&y_v\end{pmatrix}`,
        },
        {
          text: 'The two column directions span a small parallelogram to first order. Its signed area per unit parameter area is their determinant, called the Jacobian determinant.',
          math: String.raw`J=\frac{\partial(x,y)}{\partial(u,v)}=x_u y_v-x_v y_u`,
        },
        {
          text: 'A negative sign means the map reverses orientation. Scalar area remains nonnegative, so the area integral uses the absolute value. Include the units of the two columns when the inputs carry different dimensions.',
          math: String.raw`\iint_D f(x,y)\,dA=\iint_U f(T(u,v))\,|J(u,v)|\,du\,dv`,
        },
      ],
    },
    {
      title: 'Map the domain exactly once',
      steps: [
        {
          text: 'A convenient sufficient setup is a continuously differentiable map from the interior of U onto the intended interior, one-to-one there with nonzero Jacobian. Boundary seams of zero area can be handled separately. Check hypotheses before applying the substitution.',
        },
        {
          text: 'A nonzero Jacobian gives local invertibility but cannot rule out distant parameter pairs that map to the same point. For example, take 0 ≤ r ≤ 1 and 0 ≤ θ < 4π. Every noncentral point of the disk has two parameter pairs, at azimuths separated by 2π. Integrating the area factor r on that entire rectangle would give 2π for a disk of area π.',
        },
        {
          text: 'If you started from u(x,y) and v(x,y), the determinant you computed converts physical area to parameter area. Invert its magnitude before using it in the opposite direction, and express any remaining variables in the new coordinates.',
          math: String.raw`\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac{1}{\left|\partial(u,v)/\partial(x,y)\right|}`,
        },
        {
          text: 'A zero determinant on an interior curve is a warning to inspect the map. The rule may still work after dividing the region into valid pieces. First establish which physical points each piece covers.',
        },
      ],
    },
    {
      title: 'Compose scale factors and extend to volume',
      steps: [
        {
          text: 'For two successive smooth changes, the chain rule multiplies the derivative matrices. Determinants multiply as well. A disk mapped first to an ellipse and then by a shear acquires the scale of both transformations.',
        },
        {
          text: 'In three dimensions, three local edge vectors form a parallelepiped. The magnitude of their scalar triple product is its volume per unit parameter volume.',
          math: String.raw`dV=\left|\mathbf T_u\cdot(\mathbf T_v\times\mathbf T_w)\right|\,du\,dv\,dw`,
        },
        {
          text: 'As a check, integrate one in the new coordinates and compare with a geometric area or volume. Then check a nonsymmetric test field. Equal areas alone cannot detect two regions in different locations.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Straighten four diagonal boundaries',
      prompt:
        'Let D satisfy 0 ≤ x + y ≤ 4 and 1 ≤ x − y ≤ 3. Integrate x² − y² over this dimensionless parallelogram.',
      steps: [
        {
          text: 'Set u = x + y and v = x − y. The bounds become a rectangle and the field factors as uv. Solve back for the physical coordinates.',
          math: String.raw`x=(u+v)/2,\qquad y=(u-v)/2`,
        },
        {
          text: 'The determinant of this inverse map is −1/2. Keep its magnitude in the area element.',
          math: String.raw`I=\frac12\int_0^4\int_1^3 uv\,dv\,du=\frac12(8)(4)=16`,
        },
      ],
      check:
        'The physical area is 4. The average value of uv over this rectangle is the product of the separate averages, 2 × 2 = 4. The two factors recover 16.',
    },
    {
      title: 'Between hyperbolas and rays',
      prompt:
        'Find the area of the first-quadrant region with 1 ≤ xy ≤ 4 and 1 ≤ y/x ≤ e². Use u = xy and v = y/x.',
      steps: [
        {
          text: 'In the first quadrant the inverse must use positive roots. This restriction gives exactly one point per positive parameter pair.',
          math: String.raw`x=\sqrt{u/v},\qquad y=\sqrt{uv}`,
        },
        {
          text: 'The forward map gives a compact determinant. Its first row is (y, x) and its second row is (−y/x², 1/x).',
          math: String.raw`\frac{\partial(u,v)}{\partial(x,y)}=\frac{2y}{x}=2v`,
        },
        {
          text: 'The area scale from the rectangle back into the plane is 1/(2v). Integrate that variable factor.',
          math: String.raw`A=\int_1^4\int_1^{e^2}\frac{1}{2v}\,dv\,du=3`,
        },
      ],
      check:
        'Allowing the third quadrant too would introduce a reflected copy of the same area. The positive-root map covers just the stated first-quadrant piece.',
    },
    {
      title: 'A sheared block keeps its volume',
      prompt:
        'Map the unit cube by x = 2u + v, y = 3v + 4w and z = 5w, with physical coordinates in centimeters. Find the resulting volume.',
      steps: [
        {
          text: 'The parameter-edge columns are (2, 0, 0), (1, 3, 0) and (0, 4, 5) cm. The triangular derivative matrix has determinant 2 × 3 × 5.',
        },
        {
          text: 'The scale factor is constant, so integration over a parameter volume of one gives 30 cm³. The off-diagonal shear terms alter angles and edge lengths while preserving this determinant.',
        },
      ],
      check:
        'The base spanned by the first two columns has area 6 cm². The last edge contributes a perpendicular height of 5 cm, giving 30 cm³.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A unit square in u and v maps to physical coordinates in meters by x = 2u + 3v and y = 4u − v. Find the mapped area.',
      label: 'Area',
      unit: 'm²',
      value: 14,
      abs: 0.001,
      slips: [
        {
          value: -14,
          feedback:
            'The signed determinant is negative because the image orientation is reversed. Area takes its magnitude.',
        },
        {
          value: 1 / 14,
          feedback:
            'The supplied map already runs from a unit square to the physical region. No reciprocal is needed.',
        },
      ],
      hint: 'The image edges are the two columns (2, 4) and (3, −1).',
      solution: [
        {
          text: 'Take the determinant in column order and then its absolute value.',
          math: String.raw`A=|2(-1)-3(4)|\,\mathrm{m}^2=14\,\mathrm{m}^2`,
        },
      ],
      check:
        'The original parameter square has unit area, so the determinant magnitude alone gives the full physical area.',
    },
    {
      kind: 'choice',
      prompt:
        'The forward change from physical coordinates to normalized coordinates is u = x/4 and v = y/3. What physical area element belongs in an integral over u and v?',
      options: [
        {
          text: 'du dv / 12.',
          feedback:
            'That determinant converts physical area to normalized area. The requested direction is the inverse.',
        },
        {
          text: '12 du dv.',
          feedback:
            'Each unit interval in u spans four physical units and each unit interval in v spans three.',
        },
        { text: '7 du dv.', feedback: 'Independent edge scales multiply in an area calculation.' },
      ],
      correct: 1,
      hint: 'Write x and y as functions of u and v before differentiating.',
      solution: [
        {
          text: 'The inverse map has diagonal entries four and three. The product is twelve.',
          math: String.raw`\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=12`,
        },
      ],
      check: 'A unit parameter square should map to a 4 by 3 rectangle.',
    },
    {
      kind: 'number',
      prompt:
        'For x = u² − v² and y = 2uv, find the local area scale at (u, v) = (1, 2). Coordinates are dimensionless.',
      label: 'Local area scale',
      unit: '',
      value: 20,
      abs: 0.001,
      slips: [
        {
          value: 5,
          feedback:
            'The squared distance in the parameter plane is five. Include both factors of two from the derivatives.',
        },
      ],
      hint: 'Find the two derivative columns. They are perpendicular and have equal lengths here.',
      solution: [
        {
          text: 'The determinant is 4u² + 4v². Evaluating at the stated point gives 20.',
          math: String.raw`J=\begin{vmatrix}2u&-2v\\2v&2u\end{vmatrix}=4(u^2+v^2)`,
        },
      ],
      check:
        'The pairs (1, 2) and (−1, −2) map to the same physical point. A nonzero local scale does not establish global uniqueness.',
    },
    {
      kind: 'choice',
      prompt:
        'A substitution uses x = u² and y = v on −1 ≤ u ≤ 1, 0 ≤ v ≤ 1. How should you integrate one over the physical image exactly once?',
      options: [
        {
          text: 'Use the signed determinant 2u over the entire parameter region.',
          feedback: 'The two branches have opposite orientations and would cancel, producing zero area.',
        },
        {
          text: 'Integrate |2u| over the entire parameter region.',
          feedback:
            'Both halves of the parameter rectangle cover the same physical square, so this doubles its area.',
        },
        {
          text: 'Integrate 2u over just the half with 0 ≤ u ≤ 1.',
          feedback:
            'The positive branch covers the square once. Its zero determinant lies only on a boundary.',
        },
      ],
      correct: 2,
      hint: 'Which parameter pairs reach the point (1/4, 1/2)?',
      solution: [
        {
          text: 'The physical image is the unit square. On the nonnegative branch the map is one-to-one, giving area one.',
          math: String.raw`\int_0^1\int_0^1 2u\,dv\,du=1`,
        },
      ],
      check: 'The negative branch alone, with absolute determinant, would yield the same answer.',
    },
    {
      kind: 'number',
      prompt:
        'A triangular patch in parameter coordinates has area 1/2. An affine map has constant absolute determinant 6 mm² per parameter area. Uniform surface density is 0.04 g/mm². Find the patch mass in grams.',
      label: 'Mass',
      unit: 'g',
      value: 0.12,
      abs: 0.0001,
      slips: [
        { value: 0.24, feedback: 'The parameter triangle occupies half a unit square. Include its area.' },
      ],
      hint: 'Convert the parameter area to physical area first, then multiply by areal density.',
      solution: [
        {
          text: 'Physical area is 6 × 1/2 = 3 mm². The density supplies 0.04 g for each square millimeter, giving a total of 0.12 g.',
        },
      ],
      check: 'Translating the patch changes neither the determinant nor the stated uniform density.',
    },
  ],
  assignment: {
    title: 'Audit a transformed pressure map',
    brief:
      'A dimensionless unit disk u² + v² ≤ 1 maps onto a flat contact patch by x = 30u + 10v and y = 20v, with x and y in millimeters. Normal pressure is 1.2(1 − u² − v²) N/mm² and points in one fixed direction. An analyst claims the shear term 10v increases the total force. Compare with the map having that term removed and the same pressure at each parameter location.',
    deliverables: [
      'Find the area scale and physical area. Explain whether the map can cover a physical point twice.',
      'Switch to polar coordinates in the parameter disk and calculate total force and mean pressure. Show both area factors.',
      'Determine what fraction of the force falls inside the image of the disk of parameter radius one half. Compare with its fraction of the area.',
      'Evaluate the analyst’s claim and name one geometric feature that does change with the shear.',
    ],
    review: [
      {
        text: 'The two derivative columns are (30, 0) and (10, 20) mm. Their determinant is 600 mm². Here the map is linear, so this nonzero determinant also ensures global invertibility. With x and y entered in millimeters, recover v = y/20, then u = (x − 10v)/30. Physical area is 600π mm².',
      },
      {
        text: 'A parameter radius s supplies the polar factor s. Every pressure contribution also requires the physical area scale.',
        math: String.raw`F=600(1.2)\int_0^{2\pi}\int_0^1(1-s^2)s\,ds\,d\theta=360\pi\ \mathrm N`,
      },
      {
        text: 'Total force is about 1130.97 N and mean pressure is 0.60 N/mm². Up to a parameter radius t, the radial integral is t²/2 − t⁴/4. Divide by its full-disk value 1/4 to obtain a force fraction 2t² − t⁴. At t = 1/2 this is 7/16 of the force on 1/4 of the area.',
      },
      {
        text: 'The determinant remains 600 without the shear, and the pressure in the parameter disk is unchanged. Both patches carry the same total force. Their horizontal extent differs. The largest x on the sheared disk is the maximum dot product of (30, 10) with a unit vector. It is √1000 ≈ 31.62 mm, up from 30 mm without the shear. The negative edge moves by the same amount in the opposite direction.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §5.7 · Change of Variables in Multiple Integrals',
      url: 'https://openstax.org/books/calculus-volume-3/pages/5-7-change-of-variables-in-multiple-integrals',
      lookFor:
        'Verify the direction of the Jacobian in each substitution and identify where one-to-one coverage is needed.',
    },
  ],
} satisfies Week
