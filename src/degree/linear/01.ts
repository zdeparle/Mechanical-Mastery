import figures from '../figures/linear/01'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '01',
  title: 'Linear systems and row reduction',

  question:
    'Three flow meters report three numbers. Do those readings actually determine all three branch flows?',
  goals: [
    'Translate simultaneous balances into a linear system and an augmented matrix with named unknowns.',
    'Use legal row operations, classify pivots and contradictions, and recover every solution.',
    'Separate exact consistency, uniqueness and physical feasibility using units, signs and residuals.',
  ],
  needs: [
    'Collect terms in a linear equation and solve a pair of equations by substitution.',
    'Track a signed flow into or out of a junction.',
    'Convert measurements into a common unit.',
  ],
  workshop: '04-02',
  sections: [
    {
      title: 'Choose the unknowns before the rows',
      steps: [
        {
          text: 'A linear equation adds fixed multiples of unknowns to match a known right side. Products of unknowns, reciprocals of unknowns and squared unknowns are outside this form. A coefficient may be negative or zero.',
          math: String.raw`a_1x_1+\cdots+a_nx_n=b`,
        },
        {
          text: 'Fix an order for the unknowns. Keep that column order through every equation. Put a zero in any position whose unknown does not appear. Each row can represent a different measurement or physical balance.',
        },
        {
          text: 'For m equations and n unknowns, arrange the coefficients in an m by n matrix A. Put the unknowns and readings in column vectors x and b. The expression Ax = b says each row of coefficients acting on x must reproduce its reading.',
        },
        {
          text: 'The augmented matrix [A | b] keeps each right side with its equation. Choose consistent numerical units before elimination. A sum of two equations representing different quantities needs appropriate scale factors or a prior nondimensionalization.',
        },
      ],
    },
    {
      title: 'Eliminate without losing an equation',
      steps: [
        {
          text: 'Three reversible operations preserve the simultaneous solution set. Exchange two rows, multiply a row by a nonzero constant, or add a multiple of one row to another. Apply the operation to the entire augmented row.',
        },
        {
          text: 'A pivot is the first nonzero entry in an echelon row. Choose a nonzero pivot, exchange rows if necessary and clear entries below it. Move to the right and downward. Skip a candidate column when all remaining entries there are zero.',
        },
        {
          text: 'In row echelon form, zero rows sit at the bottom and pivots move strictly right as rows descend. Back-substitute from the last nonzero equation. To reach reduced row echelon form, also make pivots one and clear entries above them.',
        },
        {
          text: 'If a pivot depends on an unknown calibration value, mark the values making it zero before dividing. For example, suppose elimination leaves h y = 2h. Every nonzero h gives y = 2. At h = 0 the row reads 0 = 0. For h y = 2 instead, h = 0 gives a contradiction. Substitute the exceptional value into the full system and look for another pivot before deciding whether y is free.',
        },
        {
          text: 'The reduced form is unique for exact data even when elimination routes differ. For instance, the echelon equations x + 2y + z = 5 and 2y − 4z = 6 first give y − 2z = 3 after division. Subtract twice this new row from the first to get x + 5z = −1. Now z is free, and both leading variables can be read in terms of it. Early rounding can turn a nearly redundant constraint into a misleading pivot or erase a small inconsistency.',
        },
      ],
    },
    {
      title: 'Read the whole solution set',
      steps: [
        {
          text: 'First inspect the augmented column. A row with zero coefficients and nonzero right side asserts that zero equals a nonzero number. One such row rules out every exact solution.',
          math: String.raw`\begin{bmatrix}0&0&0&\vert&4\end{bmatrix}\quad\Longrightarrow\quad 0=4`,
        },
        {
          text: 'In a consistent system, every variable column with a pivot supplies a leading variable. Assign independent parameters to the remaining variables. With no free variables there is one solution. With any free variable there are infinitely many over the real numbers.',
        },
        {
          text: 'A row of all zeros records a redundant condition. It does not by itself decide uniqueness. Count leading variables among the coefficient columns after checking consistency.',
        },
        {
          text: 'Insert the proposed answer into the original rows. The residual r = b − Ax measures the mismatch in the reading units. Zero residual verifies a solution. It does not tell you whether another solution exists or whether a negative flow is physically allowed.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Recover three support loads from pair readings',
      prompt:
        'Three vertical pads carry upward loads x, y and z in newtons. A test reports x + y = 120, y + z = 90 and x + z = 110. Recover the loads using elimination.',
      steps: [
        {
          text: 'Keep column order x, y, z. Subtract row one from row three. Then add row two to row three.',
          math: String.raw`\left[\begin{array}{ccc|c}1&1&0&120\\0&1&1&90\\1&0&1&110\end{array}\right]\to\left[\begin{array}{ccc|c}1&1&0&120\\0&1&1&90\\0&0&2&80\end{array}\right]`,
        },
        {
          text: 'The last equation gives z = 40 N. Row two gives y = 50 N. Row one gives x = 70 N. All three variable columns contain pivots.',
        },
      ],
      check:
        'Adding the original readings counts each pad twice. Half their sum is 160 N, equal to the sum of the recovered loads.',
    },
    {
      title: 'An apparently complete set of speed readings',
      prompt:
        'Let x, y and z be signed velocity components in m/s, measured along three prescribed axes. Sensors report x + y = 6, x − z = 2 and y + z = 4 in m/s. Find every signed solution. What changes if motion is allowed only in the positive sense or at rest along each axis?',
      steps: [
        {
          text: 'Adding the last two equations reproduces the first. One equation is redundant, and x and y can be written in terms of z.',
          math: String.raw`z=t,\qquad x=2+t,\qquad y=4-t`,
        },
        {
          text: 'Every real t gives an algebraic solution in the stated velocity units. The physical restriction requires t ≥ 0 and t ≤ 4. Throughout that range x is already positive.',
        },
        {
          text: 'The solution set is a line before the restriction and a segment afterward. A direct independent reading of z would select one point if its value lay within the segment.',
        },
      ],
      check:
        'Choosing t = 0 and t = 4 gives different physical triples, both reproducing all three readings. The measurements cannot distinguish them.',
    },
    {
      title: 'When rounding or setup deserves inspection',
      prompt:
        'A calibration file treats two relations as exact, 2u − v = 3.00 and 4u − 2v = 6.02. Determine what they establish.',
      steps: [
        {
          text: 'Subtract twice the first equation from the second, including the right side.',
          math: String.raw`\left[\begin{array}{cc|c}2&-1&3.00\\4&-2&6.02\end{array}\right]\ \to\ \left[\begin{array}{cc|c}2&-1&3.00\\0&0&0.02\end{array}\right]`,
        },
        {
          text: 'The augmented pivot proves exact inconsistency. A small discrepancy may reflect uncertainty, units or a model failure. These two equations alone cannot identify the cause.',
        },
      ],
      check:
        'Replacing 6.02 with 6.00 would remove the contradiction but leave one free variable. Agreement and identifiability are separate checks.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'A proposed row step replaces row two by three times row one, discarding its original contents. Does that always preserve the solution set?',
      options: [
        {
          text: 'Yes, if row one has a nonzero coefficient.',
          feedback: 'The original second equation could still contain independent information.',
        },
        {
          text: 'No, the old second row may be lost.',
          feedback:
            'The proposed operation can discard an independent condition. Adding three times row one to row two would be reversible.',
        },
        {
          text: 'Yes, provided the matrix is square.',
          feedback: 'A square system can lose a constraint just as a rectangular one can.',
        },
      ],
      correct: 1,
      hint: 'Try the two equations x = 1 and y = 2. Which unknown would disappear?',
      solution: [
        {
          text: 'Replacing y = 2 by 3x = 3 leaves y unrestricted. The original system had only one solution. An elementary row operation must preserve both directions of implication.',
        },
      ],
      check: 'A legal row addition can be undone by subtracting the same multiple of the unchanged row.',
    },
    {
      kind: 'number',
      prompt: 'Solve x + 2y = 13 and 3x − y = 4. What is x?',
      label: 'First unknown',
      unit: '',
      value: 3,
      abs: 0.0001,
      slips: [
        {
          value: 5,
          feedback: 'That value belongs to y. Keep the variable order fixed while back-substituting.',
        },
      ],
      hint: 'Add twice the second equation to the first so the y terms cancel.',
      solution: [
        {
          text: 'The combined equation is 7x = 21, so x = 3. The original second equation then gives y = 5.',
        },
      ],
      check: 'The first relation reads 3 + 10 = 13 and the second reads 9 − 5 = 4.',
    },
    discrete({
      kind: 'number',
      prompt:
        'A consistent echelon system has seven unknowns and pivots in variable columns 1, 2, 4 and 7. How many independent real parameters describe its solutions?',
      label: 'Free parameters',
      unit: 'count',
      value: 3,
      abs: 0.001,
      slips: [
        {
          value: 4,
          feedback: 'Four is the count of leading variables. Assign parameters to the remaining columns.',
        },
      ],
      hint: 'The augmented column is separate from the seven variable columns.',
      solution: [
        {
          text: 'Columns 3, 5 and 6 contain no pivots. Each corresponding variable may be chosen freely and each leading variable then follows from an equation.',
        },
      ],
      check: 'The four leading and three free variables account for all seven unknowns.',
    },{count:['parameter','parameters','free parameter','free parameters']}),
    {
      kind: 'choice',
      prompt:
        'A five-equation system in three unknowns reduces to three variable pivots and two all-zero rows, with no contradiction. Which conclusion follows?',
      options: [
        {
          text: 'Exactly one solution.',
          feedback: 'Every unknown is a leading variable and all equations are consistent.',
        },
        {
          text: 'A family with two free parameters.',
          feedback:
            'Zero rows count redundant equations. Free parameters belong to nonpivot variable columns.',
        },
        {
          text: 'No solution.',
          feedback: 'Extra equations can agree exactly with earlier constraints.',
        },
      ],
      correct: 0,
      hint: 'Count the variable columns without pivots after checking the augmented column.',
      solution: [
        {
          text: 'All three unknowns are determined by the leading equations. Neither of the two remaining rows restricts the solution further.',
        },
      ],
      check: 'Adding another duplicate equation to a solved square system gives the same behavior.',
    },
    {
      kind: 'number',
      prompt:
        'Two branch flows in L/min are proposed as x = 6 and y = 2. The recorded balance is 2x − y = 11 L/min. Using measured minus modeled as the residual, what is its signed value?',
      label: 'Residual',
      unit: 'L/min',
      value: 1,
      abs: 0.001,
      slips: [
        { value: -1, feedback: 'That uses model minus reading. Keep the stated residual convention.' },
        { value: 10, feedback: 'That is the predicted reading. Compare it with the measured right side.' },
      ],
      hint: 'Evaluate the left side first, then subtract it from eleven.',
      solution: [{ text: 'The model gives 2(6) − 2 = 10 L/min. The signed residual is 11 − 10 = +1 L/min.' }],
      check:
        'The proposed pair underpredicts this reading, so a positive measured-minus-modeled residual is consistent.',
    },
  ],
  assignment: {
    title: 'Choose the missing meter',
    brief:
      'A steady network has branch flows x, y and z in L/min. Its recorded balances are x + y = 14, x − z = 5 and y + z = 9. The allowed directions require x, y and z nonnegative. The equipment also limits x to at most 10 and requires y at least 6. Two available channels would read either 2x + 2y or x + 2y.',
    deliverables: [
      'Reduce the three recorded equations and express every solution with one parameter. Give its feasible interval under all operating restrictions.',
      'Choose the extra channel that can distinguish all the feasible settings. Justify your choice using the complete solution family.',
      'If the informative channel reads 21 L/min, recover each flow and verify every restriction.',
      'An archived copy instead has y + z = 9.2 with the first two balances unchanged. State what is established under the exact model and what additional evidence would be needed to assign a cause.',
    ],
    review: [
      {
        text: 'The last two balance rows sum to the first. Use t = z in L/min. Then x = 5 + t and y = 9 − t. Nonnegativity requires 0 ≤ t ≤ 9. The bound x ≤ 10 gives t ≤ 5. The requirement y ≥ 6 gives t ≤ 3. Their intersection with nonnegativity leaves 0 ≤ t ≤ 3.',
      },
      {
        text: 'The first available channel would always give 28. The second varies one-for-one with the parameter in the opposite direction.',
        math: String.raw`x+2y=5+t+2(9-t)=23-t`,
      },
      {
        text: 'A reading of 21 selects t = 2. The flows are (7, 7, 2) L/min. The checks in L/min are 7 + 7 = 14, 7 − 2 = 5, 7 + 2 = 9 and 7 + 2(7) = 21. Every flow is nonnegative. The first flow is below ten and the second above six.',
      },
      {
        text: 'With the archived number the last two rows would require x + y = 14.2, contradicting the stated 14. Inspect calibration uncertainty, timestamps and units before attributing the discrepancy to any one meter.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Systems of Linear Equations',
      url: 'https://textbooks.math.gatech.edu/ila/systems-of-eqns.html',
      lookFor:
        'Inspect what each row asserts about the same unknowns and how solution sets appear geometrically.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Row Reduction',
      url: 'https://textbooks.math.gatech.edu/ila/row-reduction.html',
      lookFor: 'Compare legal row operations and the cases that produce a pivot in the augmented column.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Parametric Form',
      url: 'https://textbooks.math.gatech.edu/ila/parametric-form.html',
      lookFor:
        'Write the full family, including a particular solution and a direction for every free parameter.',
    },
  ],
} satisfies Week
