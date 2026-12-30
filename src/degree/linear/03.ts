import figures from '../figures/linear/03'
import type { Week } from '../types'

export default {
  figures,
  id: '03',
  title: 'Linear maps and matrix products',

  question:
    'A probe reading is first corrected for cross-talk and then rotated into machine coordinates. Can the software reverse those operations without changing the answer?',
  goals: [
    'Test additivity and homogeneity, distinguishing a linear map from one with an offset.',
    'Build a matrix from coordinate responses and interpret its columns, domain and output dimension.',
    'Compose maps in the correct order and connect pivot conditions with one-to-one and onto behavior.',
  ],
  needs: [
    'Multiply a matrix by a column vector.',
    'Recognize independent input directions and a column span.',
    'Use a signed rotation in the plane.',
  ],
  workshop: '03-02',
  sections: [
    {
      title: 'What does linearity allow you to infer?',
      steps: [
        {
          text: 'A map T is linear if it respects addition and scalar multiplication for every allowed pair of input vectors and scalar. These two properties combine into one statement.',
          math: String.raw`T(a\mathbf u+b\mathbf v)=aT(\mathbf u)+bT(\mathbf v)`,
        },
        {
          text: 'A linear map sends zero to zero. A fixed nonzero sensor offset breaks that property. Subtracting a known zero-input reading can leave a linear response over an operating range, provided the remaining gains obey superposition.',
        },
        {
          text: 'Passing the zero test alone is insufficient. Squaring a number gives zero at zero, yet doubling the input multiplies the output by four. A saturated device can also pass a few local tests without obeying linearity globally.',
        },
      ],
    },
    {
      title: 'Determine the columns experimentally',
      steps: [
        {
          text: 'In ordinary coordinates each input x is a sum of scaled coordinate vectors eⱼ. Apply linearity to that sum. The response to eⱼ becomes column j of the matrix.',
          math: String.raw`T(\mathbf x)=\sum_j x_jT(\mathbf e_j),\qquad A=[T(\mathbf e_1)\ \cdots\ T(\mathbf e_n)]`,
        },
        {
          text: 'A map from n input coordinates to m output coordinates uses an m by n matrix. If the input coordinates have physical units, a column describes output per unit of the corresponding input.',
        },
        {
          text: 'A calibration may use two independent planar commands u and v instead of unit steps. For a requested direction d, first solve au + bv = d. Then T(d) = aT(u) + bT(v). For an affine instrument, difference each output from the zero-input reading before forming the combination. Add the baseline back once.',
        },
        {
          text: 'A map is one-to-one when distinct inputs never give the same output. For a matrix this holds exactly when every column has a pivot, since two inputs agreeing in output differ by a solution of Ax = 0. A map is onto its full coordinate output space when every output is attainable. This holds exactly when every row has a pivot in the coefficient matrix, leaving no possible contradiction for any right side.',
        },
        {
          text: 'Changing the declared output space can change the onto statement. A two-input map into three-dimensional space can cover a particular plane while still missing the rest of space.',
        },
      ],
    },
    {
      title: 'The rightmost matrix acts first',
      steps: [
        {
          text: 'Suppose A accepts n inputs and gives m intermediate values, and B accepts those m values to give p outputs. Their composite BA has p rows and n columns. Inner dimensions must match the shared variables and units.',
          math: String.raw`\mathbf x\ \xrightarrow{\ A\ }\ A\mathbf x\ \xrightarrow{\ B\ }\ B(A\mathbf x)=(BA)\mathbf x`,
        },
        {
          text: 'Apply B to each response column of A. Equivalently, entry i,j is row i of B dotted with column j of A.',
          math: String.raw`(BA)_{ij}=\sum_{k=1}^m B_{ik}A_{kj}`,
        },
        {
          text: 'The transpose Aᵀ takes column j of A as row j. Suppose a display forms a weighted sum of a reading vector y = Ax with weights w. The weight placed on xⱼ is the dot product of w with column j of A. Those input weights are exactly the entries of Aᵀw.',
          math: String.raw`w^T(Ax)=(A^Tw)^Tx`,
        },
        {
          text: 'Composition is associative. Grouping a sequence differently is legitimate, but reversing its order can alter the map even for square matrices. Transposing a product reverses factor order.',
          math: String.raw`(BA)^T=A^T B^T`,
        },
        {
          text: 'A fixed offset d gives an affine map Ax + d. A second stage By + c transforms the first offset too. The combined output is BAx + Bd + c. For the linear part, two inputs become indistinguishable if their difference is lost by A or if A sends their difference to a nonzero vector that B sends to zero. To test the second possibility, check what B does on outputs that A can actually produce.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Build a quarter-turn from two observations',
      prompt:
        'A planar map is known to be linear and sends the horizontal unit vector to (0, 1) and the vertical unit vector to (−1, 0). Find its matrix and the image of (3, −2).',
      steps: [
        {
          text: 'Place the two responses in the columns in input order. The minus sign belongs in the upper right entry.',
          math: String.raw`R=\begin{bmatrix}0&-1\\1&0\end{bmatrix}`,
        },
        {
          text: 'Combine three copies of column one and negative two copies of column two. The result is (2, 3), consistent with a counterclockwise quarter turn.',
        },
      ],
      check:
        'Both the original and transformed vectors have length √13. The two vectors are also perpendicular.',
    },
    {
      title: 'A shear before or after a stretch',
      prompt:
        'In one common coordinate frame let S(x, y) = (x + y, y) and D(x, y) = (2x, y). Compare D after S with S after D.',
      steps: [
        {
          text: 'The first route doubles the entire sheared horizontal coordinate. The second doubles just the original horizontal component before adding y.',
          math: String.raw`DS=\begin{bmatrix}2&2\\0&1\end{bmatrix},\qquad SD=\begin{bmatrix}2&1\\0&1\end{bmatrix}`,
        },
        {
          text: 'The input (0, 1) gives (2, 1) on the first route and (1, 1) on the second. These maps differ despite having the same domain and output dimensions.',
        },
      ],
      check: 'Testing only (1, 0) would miss the difference. Both routes agree on that one direction.',
    },
    {
      title: 'Recoverability from three channels',
      prompt:
        'A transducer maps the input pair (x, y) to the output triple (x + y, x − y, 2x). Determine whether the map is one-to-one and onto all triples.',
      steps: [
        {
          text: 'The first two channels determine x and y uniquely by a sum and a difference.',
          math: String.raw`x=(b_1+b_2)/2,\qquad y=(b_1-b_2)/2`,
        },
        {
          text: 'The final channel must equal b₁ + b₂. The map is one-to-one and its image is a plane inside three-dimensional output space.',
        },
      ],
      check:
        'The reading (0, 0, 1) has no input. The first two zeros would force the third reading to be zero as well.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt: 'Which map is linear on the whole real plane?',
      options: [
        {
          text: 'T(x, y) = (x + 2, y).',
          feedback: 'The fixed translation gives a nonzero output for zero input.',
        },
        {
          text: 'T(x, y) = (x², y).',
          feedback: 'The zero test passes but scaling the first input changes that output quadratically.',
        },
        {
          text: 'T(x, y) = (3x − y, 2y).',
          feedback: 'Each output is a fixed linear combination of the input coordinates.',
        },
      ],
      correct: 2,
      hint: 'Try the zero vector and then compare T(2x, 2y) with twice T(x, y).',
      solution: [
        {
          text: 'A matrix with rows (3, −1) and (0, 2) gives the map (x, y) ↦ (3x − y, 2y). Matrix multiplication distributes over addition and commutes with scalar multiplication.',
        },
      ],
      check: 'The test must hold for all real vectors and all real scalar factors.',
    },
    {
      kind: 'number',
      prompt:
        'A linear two-input map sends (1, 0) to (4, −2, 1) and (0, 1) to (3, 5, 0). What is the second component of the image of (−2, 3)?',
      label: 'Second output',
      unit: '',
      value: 19,
      abs: 0.001,
      slips: [
        {
          value: 11,
          feedback:
            'The first column has second entry −2. Multiplying that by the first input −2 gives positive four.',
        },
        { value: 1, feedback: 'One is the first output. Read the second entry from each response column.' },
      ],
      hint: 'The second row consists of the second coordinates of the two measured columns.',
      solution: [
        { text: 'Multiply the second row by the input column.', math: String.raw`(-2)(-2)+5(3)=19` },
      ],
      check: 'The full output is (1, 19, −2).',
    },
    {
      kind: 'number',
      prompt:
        'A transformation A first maps (x, y) to (x − y, 2x). A second map B sends (u, v) to (3u + v, u). What is the entry in row 1, column 1 of BA?',
      label: 'First diagonal entry',
      unit: '',
      value: 5,
      abs: 0.001,
      slips: [
        { value: 2, feedback: 'Two is the first entry of AB. The stated order applies A first.' },
        { value: 3, feedback: 'The second output of A contributes to the first output of B too.' },
      ],
      hint: 'Send (1, 0) through A, then B, and inspect the first output.',
      solution: [
        {
          text: 'A sends the first coordinate vector to (1, 2). B sends that result to (5, 1), the first column of BA.',
        },
      ],
      check: 'Direct substitution gives first output 3(x − y) + 2x = 5x − 3y.',
    },
    {
      kind: 'choice',
      prompt:
        'A 3 by 5 matrix has a pivot in all three rows. The stated output space is the full real three-dimensional space. Which description fits?',
      options: [
        {
          text: 'Onto but not one-to-one.',
          feedback: 'Every target is consistent, yet two variable columns are free.',
        },
        {
          text: 'One-to-one but not onto.',
          feedback: 'Five independent columns would need five pivot rows. Here every output is attainable.',
        },
        {
          text: 'Both one-to-one and onto.',
          feedback: 'Every input would have to be uniquely recoverable, which two free variables prevent.',
        },
      ],
      correct: 0,
      hint: 'Compare the number of pivots separately with the row and column counts.',
      solution: [
        {
          text: 'Every right side is reachable. The homogeneous equation has two free variables, so each attainable output comes from many inputs.',
        },
      ],
      check:
        'A 5 by 3 matrix with three pivots would reverse those properties for a full five-dimensional output space.',
    },
    {
      kind: 'number',
      prompt:
        'A pickup reports y = 2x + 3 in normalized units. Software maps y to z = −4y + 1. What is the output offset of the full chain at zero input?',
      label: 'Output offset',
      unit: '',
      value: -11,
      abs: 0.001,
      slips: [
        { value: 4, feedback: 'The second map scales the first offset before adding its own.' },
        { value: 1, feedback: 'The first pickup already has a nonzero output at x = 0.' },
      ],
      hint: 'First compute the intermediate y at x = 0.',
      solution: [
        { text: 'The pickup offset is also scaled by the second map. At x = 0, y = 3 and the output offset is −4(3) + 1 = −11.', math: String.raw`z=-4(2x+3)+1=-8x-11` },
      ],
      check: 'The composite gain is −8 while the offset is −11. These describe different effects.',
    },
  ],
  assignment: {
    title: 'Place the zero correction in the right frame',
    brief:
      'A two-channel probe reports raw vector q in millimeters. At true zero it reads b = (0.2, −0.1) mm. First subtract b. In sensor coordinates apply cross-talk correction S(x, y) = (x − 0.1y, y). Then rotate by 90° counterclockwise into machine coordinates with R(x, y) = (−y, x). One raw reading is (2.2, 2.9) mm.',
    deliverables: [
      'Write the complete mapping as Mq + d. Derive M and d from the order of operations.',
      'Calculate the machine reading and verify that the raw zero reading maps to zero.',
      'A colleague proposes subtracting b and then rotating before applying the same entries of S. Evaluate the alternative and quantify its vector error relative to the specified chain.',
      'Design a two-direction check plus a zero check that distinguishes any two different affine calibrations on the plane in exact arithmetic.',
    ],
    review: [
      {
        text: 'The specified map is RS(q − b). The first row of RS is (0, −1) and the second is (1, −0.1). Transform the baseline through both maps before changing its sign.',
        math: String.raw`M=\begin{bmatrix}0&-1\\1&-0.1\end{bmatrix},\qquad d=(-0.1,-0.21)\ \mathrm{mm}`,
      },
      {
        text: 'After zero correction the reading is (2, 3) mm. The shear gives (1.7, 3) mm and rotation gives (−3, 1.7) mm. Check the expanded calibration at q = b. The product Mb = (0.1, 0.21) mm cancels d exactly.',
      },
      {
        text: 'Rotation first gives (−3, 2) mm. Applying S then produces (−3.2, 2) mm. The alternative minus the specified answer is (−0.2, 0.3) mm.',
      },
      {
        text: 'Use b and the two offsets b + (1, 0) mm and b + (0, 1) mm. The expected values are (0, 0), (0, 1) and (−1, −0.1) mm. Subtract the first response from each of the other two and divide by the 1 mm steps to recover both columns. The baseline then fixes d as the baseline response minus Mb. Together these data determine the whole affine calibration.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Linear Transformations',
      url: 'https://textbooks.math.gatech.edu/ila/linear-transformations.html',
      lookFor: 'Use additivity and homogeneity to prove how a map acts on a general linear combination.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Matrix Multiplication',
      url: 'https://textbooks.math.gatech.edu/ila/matrix-multiplication.html',
      lookFor:
        'Evaluate a matrix product one response column at a time, then check with a row-by-column calculation.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · One-to-one and Onto Transformations',
      url: 'https://textbooks.math.gatech.edu/ila/one-to-one-onto.html',
      lookFor: 'Translate both properties into pivot conditions for the stated domain and output space.',
    },
  ],
} satisfies Week
