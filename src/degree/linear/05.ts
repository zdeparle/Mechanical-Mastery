import figures from '../figures/linear/05'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '05',
  title: 'Subspaces, rank and nullity',

  question:
    'If four actuators drive a mechanism with only two independently measurable outputs, which changes leave every reading fixed?',
  goals: [
    'Check whether a set is a vector subspace or a translated set of solutions.',
    'Construct bases for a column space and a nullspace without confusing original and reduced columns.',
    'Use rank and nullity to count independent output directions and invisible input changes.',
  ],
  needs: [
    'Write a solution family in terms of free variables.',
    'Test a list for independence and spanning.',
    'Interpret a matrix as a map from inputs to outputs.',
  ],
  sections: [
    {
      title: 'Which operations keep you inside the set?',
      steps: [
        {
          text: 'A subspace contains zero and is closed under addition and scalar multiplication. Equivalently, it is nonempty and retains every linear combination of any two of its members.',
        },
        {
          text: 'The solutions of Ax = 0 form the nullspace. If Au and Av both vanish, so does every combination of them. The column space consists of attainable outputs. It is a subspace because sums and scalings of output vectors come from the corresponding input combinations.',
          math: String.raw`\operatorname{Null}A=\{\mathbf x:A\mathbf x=0\},\quad \operatorname{Col}A=\{A\mathbf x:\mathbf x\in\mathbb R^n\}`,
        },
        {
          text: 'For a fixed nonzero b, a consistent equation Ax = b has solution set xₚ plus the nullspace. This is an affine translate and excludes the origin. Its possible differences still form a subspace.',
        },
        {
          text: 'The same definitions apply to objects other than coordinate lists. Quadratic-or-lower polynomials form a vector space. Polynomials of degree exactly two fail closure because leading terms can cancel.',
        },
      ],
    },
    {
      title: 'Count directions by choosing a basis',
      steps: [
        {
          text: 'A basis is an independent list that spans the whole space under discussion. Spanning gives an expansion for each vector. Independence makes its coefficients unique.',
        },
        {
          text: 'Any two bases of a finite-dimensional space have the same number of vectors, called its dimension. Write the first independent vector as a combination of a spanning list. At least one coefficient is nonzero. Solve for that old vector and replace it by the new one without losing the span. Each later independent vector still needs at least one of the unused old vectors in its expansion, since it is outside the span of those already inserted. The replacements cannot outnumber the original list. Apply that argument in both directions to two bases.',
        },
        {
          text: 'A real symmetric matrix equals its transpose. Mirrored entries are tied together, so a symmetric 3 by 3 matrix has six independent entries. If the sum of the diagonal entries must vanish, the final diagonal entry is fixed by the other two.',
          math: String.raw`S=\begin{bmatrix}a&b&c\\b&d&e\\c&e&-a-d\end{bmatrix}`,
        },
        {
          text: 'The five remaining entries are free. Turning each one on separately with value one gives five matrices. They span the allowed set, and each can be identified by inspecting its own free position. This proves the dimension is five.',
        },
        {
          text: 'The zero space has dimension zero. Its basis is the empty list. Including a zero vector would introduce a nontrivial dependence coefficient immediately.',
        },
        {
          text: 'When choosing a basis from candidate vectors, place them in columns and reduce. Keep the original vectors at the pivot indices. Row operations preserve coefficient relations but can move the actual columns to a different output subspace.',
        },
      ],
    },
    {
      title: 'One free input produces one null direction',
      steps: [
        {
          text: 'In a homogeneous system, assign one free variable the value one, set all other free variables to zero and solve for the leading variables. Repeat for every free variable.',
        },
        {
          text: 'The resulting special solutions are independent because each has a distinct coordinate one among the free positions. They span the nullspace because combining them with any requested free values reproduces those values and their determined leading entries.',
        },
        {
          text: 'For an m by n matrix of rank r there are r pivot columns and n − r free variables. Rank counts output directions. Nullity counts independent inputs lost by the map.',
          math: String.raw`\dim(\operatorname{Col}A)=r,\quad\dim(\operatorname{Null}A)=n-r`,
        },
        {
          text: 'Rank plus nullity therefore equals the input dimension n. The output dimension m bounds rank from above but does not replace n in this identity.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'The original columns survive the selection',
      prompt:
        'A map has columns a = (1, 2, 1), b = (2, 4, 2) and c = (0, 1, 1). Find a column-space basis and a nullspace basis.',
      steps: [
        {
          text: 'Column b is twice a. Columns a and c are independent because only a can provide a nonzero first coordinate. Keep a and c as a basis in the original output frame.',
        },
        {
          text: 'The equation Ax = 0 becomes (x₁ + 2x₂)a + x₃c = 0. Both displayed coefficients must vanish.',
          math: String.raw`\mathbf x=t(-2,1,0)`,
        },
        {
          text: 'The single nonzero vector (−2, 1, 0) is a basis for the nullspace. The column space has dimension two and the nullspace dimension one.',
        },
      ],
      check:
        'The dimensions sum to the three input coordinates. Direct substitution of the null vector gives −2a + b = 0.',
    },
    {
      title: 'A constraint on polynomial shapes',
      prompt:
        'Consider real polynomials p(t) of degree at most two that satisfy p(1) = 0. Determine whether they form a subspace and give a basis.',
      steps: [
        {
          text: 'Evaluation at one is linear. Adding two polynomials that vanish there preserves the condition, and scalar multiplication does too. The zero polynomial belongs.',
        },
        {
          text: 'Write p = a + bt + ct². The condition gives a = −b − c, leaving two free coefficients.',
          math: String.raw`p(t)=b(t-1)+c(t^2-1)`,
        },
        {
          text: 'The two displayed polynomials are independent because only the second carries a quadratic term. They form a basis of dimension two.',
        },
      ],
      check:
        'A constant polynomial with nonzero value cannot belong. Replacing the condition by p(1) = 1 would instead produce an affine set.',
    },
    {
      title: 'A lost mode in a network of sensors',
      prompt:
        'Three instruments report x − y, y − z and z − x from three temperatures. Find every perturbation invisible to the instruments. Can they determine the common temperature level?',
      steps: [
        {
          text: 'A zero-output change requires the first two perturbation coordinates to be equal and the second and third to be equal. The final equation adds nothing.',
          math: String.raw`\Delta\mathbf T=c(1,1,1)`,
        },
        {
          text: 'Nullity is one and rank is two. The readings determine differences, leaving the common level undetermined. All attainable reading triples sum to zero.',
        },
      ],
      check:
        'Adding the same ten degrees to each temperature leaves all three channels unchanged. One independent absolute-temperature reading would remove that ambiguity.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt: 'Which set is a subspace of the real plane?',
      options: [
        { text: 'All pairs with x + y = 1.', feedback: 'The origin fails the condition.' },
        {
          text: 'All pairs with x ≥ 0.',
          feedback: 'Multiplying a pair with positive x by −1 leaves the set.',
        },
        {
          text: 'All pairs with x + 2y = 0.',
          feedback: 'This is the nullspace of one homogeneous linear equation.',
        },
      ],
      correct: 2,
      hint: 'Test zero, closure under addition and closure under multiplication by a negative number.',
      solution: [
        {
          text: 'The set x + 2y = 0 consists of all multiples of (−2, 1). It contains the origin and every linear combination of its members.',
        },
      ],
      check: 'A line in the plane is a vector subspace exactly when it passes through the origin.',
    },
    discrete({
      kind: 'number',
      prompt:
        'A matrix maps nine real inputs to six outputs and has rank four. What is the dimension of its nullspace?',
      label: 'Nullity',
      unit: 'count',
      value: 5,
      abs: 0.001,
      slips: [
        {
          value: 2,
          feedback:
            'Six minus four counts the missing output dimensions. The nullspace lives in the input space.',
        },
        {
          value: 4,
          feedback:
            'Four is the number of independent output directions. Count the remaining input coordinates.',
        },
      ],
      hint: 'Use the number of columns in the rank–nullity equation.',
      solution: [
        {
          text: 'Nine columns contain four pivot columns and five free ones. Each free variable produces one independent null vector.',
          math: String.raw`\dim(\operatorname{Null}A)=9-4=5`,
        },
      ],
      check:
        'Four independent output directions plus five lost input directions account for all nine inputs.',
    },{count:['nullity','dimension','dimensions']}),
    {
      kind: 'number',
      prompt:
        'The reduced homogeneous system reads x₁ + 3x₂ − 2x₄ = 0 and x₃ + 4x₄ = 0. For the special solution with x₂ = 0 and x₄ = 1, find x₁.',
      label: 'First coordinate',
      unit: '',
      value: 2,
      abs: 0.001,
      slips: [
        { value: -2, feedback: 'The first row has −2x₄ on the left. Move it across the equality.' },
        { value: -4, feedback: 'That is the value of the third coordinate.' },
      ],
      hint: 'Fix the two free coordinates before recovering the leading ones.',
      solution: [
        {
          text: 'Insert the specified values into both pivot equations.',
          math: String.raw`x_1=2x_4-3x_2=2,\qquad x_3=-4x_4=-4`,
        },
      ],
      check: 'The vector (2, 0, −4, 1) makes both original left sides zero.',
    },
    {
      kind: 'choice',
      prompt:
        'A row reduction of A has pivot columns 1 and 3. Which vectors are guaranteed to form a basis for the column space of A?',
      options: [
        {
          text: 'Columns 1 and 3 of the original matrix.',
          feedback:
            'The row operations preserve column relationships. The original vectors remain in the required output coordinates.',
        },
        {
          text: 'Columns 1 and 3 of the reduced matrix.',
          feedback:
            'These span the reduced column space, which can occupy a different part of the output space.',
        },
        {
          text: 'All nonzero original columns.',
          feedback: 'A nonzero column can still be a combination of others.',
        },
      ],
      correct: 0,
      hint: 'The selection survives row operations. Ask whether the individual output vectors survive them too.',
      solution: [
        {
          text: 'An invertible sequence of row operations preserves exactly the coefficient vectors producing zero. Therefore pivot indices identify an independent spanning subset of the original columns.',
        },
      ],
      check: 'Reducing the single column (1, 2) to (1, 0) preserves its rank but changes the line it spans.',
    },
    discrete({
      kind: 'number',
      prompt:
        'Real polynomials of degree at most three satisfy p(0) = 0 and p′(0) = 0. What is the dimension of this polynomial subspace?',
      label: 'Dimension',
      unit: 'count',
      value: 2,
      abs: 0.001,
      slips: [
        {
          value: 1,
          feedback: 'Both t² and t³ satisfy the conditions. Neither is a scalar multiple of the other, so a single free coefficient cannot describe the whole family.',
        },
        {
          value: 3,
          feedback:
            'The derivative constraint removes the linear coefficient as well as the constant removed by p(0).',
        },
      ],
      hint: 'Write all four coefficients explicitly and evaluate both constraints.',
      solution: [
        {
          text: 'Evaluating p at zero picks out its constant coefficient. Evaluating p′ there picks out the linear one. Both vanish. The coefficients of t² and t³ remain free, giving dimension 2.',
          math: String.raw`p(t)=a t^2+b t^3`,
        },
      ],
      check: 'The polynomials t² and t³ are independent and both meet the conditions.',
    },{count:['dimension','dimensions']}),
  ],
  assignment: {
    title: 'Map invisible changes in a four-input fixture',
    brief:
      'A fixture accepts signed commands u, v, w and s. Its channels read u + w, v + s and u + v + w + s. All values are normalized and all commands are independently adjustable. The requested triple is (5, 3, 8).',
    deliverables: [
      'Write the response matrix. Find rank, a column-space basis and the equation satisfied by every reachable output.',
      'Construct a basis for the nullspace and write the complete family producing the requested triple.',
      'A new channel reports u − v. Determine the remaining nullity and identify one invisible motion after adding it.',
      'Propose one more scalar reading that resolves the remaining ambiguity. Justify it on the surviving null direction.',
    ],
    review: [
      {
        text: 'In the order (u, v, w, s) the rows are (1, 0, 1, 0), (0, 1, 0, 1) and (1, 1, 1, 1). Columns three and four repeat the first two. Columns one and two, (1, 0, 1) and (0, 1, 1), are independent by their first two entries. They form a column-space basis, giving rank two. The third reading must equal the first two added together.',
      },
      {
        text: 'The input family is a particular command plus two independent invisible changes.',
        math: String.raw`\mathbf x=(5,3,0,0)+a(-1,0,1,0)+b(0,-1,0,1)`,
      },
      {
        text: 'On a null change the new reading is −a + b. Requiring zero gives a = b, leaving nullity one and basis vector (−1, −1, 1, 1).',
      },
      {
        text: 'A direct reading of w changes by one along that remaining direction. Holding it fixed forces the last coefficient to zero. A repeat of the original third reading would add no information.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Subspaces',
      url: 'https://textbooks.math.gatech.edu/ila/subspaces.html',
      lookFor: 'Try an addition and a negative scalar multiplication in each candidate subspace.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Basis and Dimension',
      url: 'https://textbooks.math.gatech.edu/ila/dimension.html',
      lookFor: 'Check how row reduction selects original columns to form a basis.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · The Rank Theorem',
      url: 'https://textbooks.math.gatech.edu/ila/rank-thm.html',
      lookFor:
        'Find the number of free variables and identify which ambient dimension equals rank plus nullity.',
    },
  ],
} satisfies Week
