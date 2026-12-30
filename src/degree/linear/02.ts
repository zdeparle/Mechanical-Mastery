import figures from '../figures/linear/02'
import type { Week } from '../types'

export default {
  figures,
  id: '02',
  title: 'Span and linear independence',

  question:
    'A third actuator can reduce the largest individual effort without adding a new direction of motion. How can both statements hold?',
  goals: [
    'Express a requested output as a linear combination of available columns.',
    'Distinguish the span of a list from independence of its coefficients.',
    'Identify an unreachable target or a redundant actuator and interpret physical restrictions on the coefficients.',
  ],
  needs: [
    'Read a system in fixed column order and solve it by elimination.',
    'Scale and add component vectors.',
    'Identify the difference between a signed command and a nonnegative command.',
  ],
  workshop: '03-01',
  onPaper: {
    after:"Remove a column for a reason",
    title:"A trim motor that adds no direction",
    ask:"Each signed step of two indexing motors moves a stage by (2, 1) or (1, 2) μm, respectively. A trim motor adds (1, 1) μm per signed step. Assume exact superposition, unlimited travel and whole steps only. Does the trim motor change the real span? Does it change which integer positions are reachable from zero? Start with (4, 4) μm and then settle the question for the entire integer grid.",
    steps:[
      {text:"Call the first two step vectors a and b. They are nonparallel and span the plane. The trim step c lies in that same plane and can be written using fractional weights.",
        math:"\\mathbf c=(\\mathbf a+\\mathbf b)/3"},
      {text:"With just the first two motors, adding the two coordinates of a requested move exposes an integer restriction. All positions are measured in micrometers.",
        math:"(x,y)=m\\mathbf a+n\\mathbf b\\quad\\Longrightarrow\\quad x+y=3(m+n)"},
      {text:"At (4, 4) the sum is 8, which fails that test. One step from each of the three motors reaches the target exactly."},
      {text:"Each main motor followed by a reverse trim step produces a unit grid step. Signed repetitions reach every integer point.",
        math:"\\mathbf a-\\mathbf c=(1,0),\\qquad\\mathbf b-\\mathbf c=(0,1)"},
    ],
    verify:"Without the trim motor the sum test is also sufficient for any integer target. Solving gives m = x − (x + y)/3 and n = y − (x + y)/3. Both are whole numbers exactly when three divides the sum.",
  },
  sections: [
    {
      title: 'Read a matrix by columns',
      steps: [
        {
          text: 'If column aⱼ gives the response to one unit of input j, then superposition predicts the response to a set of signed commands. The row equations and this column combination describe exactly the same model.',
          math: String.raw`A\mathbf x=x_1\mathbf a_1+\cdots+x_n\mathbf a_n=\mathbf b`,
        },
        {
          text: 'The span of a list contains all its linear combinations with unrestricted scalar coefficients. It contains zero because all coefficients can be zero. A target belongs to the span exactly when the corresponding system is consistent.',
        },
        {
          text: 'A nonzero direction spans a line through the origin. Two nonparallel directions in ordinary space span a plane through the origin. In a higher-dimensional sensor model, the same definitions apply even when a drawing would be inconvenient. To test polynomial responses, fix the coefficient order first. For example, represent 1 − 3t² by (1, 0, −3) in increasing powers through degree two. A combination vanishes for every t exactly when it cancels all three coefficient entries.',
        },
        {
          text: 'A unilateral actuator can impose an extra restriction such as xⱼ ≥ 0. A target in the mathematical span may still be impossible to produce with those commands. Check feasibility after finding the algebraic solution family.',
        },
      ],
    },
    {
      title: 'Ask whether two different commands can agree',
      steps: [
        {
          text: 'A list of columns is linearly independent when the only combination giving zero uses all-zero coefficients. One nonzero coefficient vector giving zero proves dependence.',
          math: String.raw`A\mathbf c=\mathbf0\quad\Longrightarrow\quad \mathbf c=\mathbf0\quad\text{for independent columns}`,
        },
        {
          text: 'If two commands give the same output, subtract them. The difference gives zero. Conversely, adding any zero-output command to an existing solution leaves its output unchanged.',
          math: String.raw`A(\mathbf x_1-\mathbf x_2)=\mathbf0,\qquad A(\mathbf x+t\mathbf c)=A\mathbf x\quad(A\mathbf c=\mathbf0)`,
        },
        {
          text: 'Thus independent columns give at most one command for each output. Existence is a separate question. A tall matrix can have independent columns and still miss many possible targets.',
        },
        {
          text: 'A pivot in every column leaves no free coefficient in the homogeneous system. More columns than rows force dependence because each pivot uses a different row. One zero column also makes a list dependent.',
        },
      ],
    },
    {
      title: 'Remove a column for a reason',
      steps: [
        {
          text: 'A dependence relation with a nonzero coefficient on a particular column lets you solve for that column using the others. Removing it preserves the span. A different column with coefficient zero in that relation might still be essential.',
        },
        {
          text: 'In reduced form, pivot columns have distinct leading ones and zeros everywhere else. Each nonpivot column is a combination of them, with its entries in the pivot rows as coefficients. Row operations are reversible, so these same relations hold among the original columns. Select the original columns at the pivot positions to keep the physical responses.',
        },
        {
          text: 'Suppose row reduction and operating limits leave three commands (1 + 2t, 8 − t, 3 + t) with 0 ≤ t ≤ 3. The sum is 12 + 2t, smallest at t = 0. If one drive saturates before the others, you may instead want to minimize the largest command.',
          math: String.raw`g(t)=\max\{1+2t,\;8-t,\;3+t\}`,
        },
        {
          text: 'The largest of several straight lines follows one line between successive crossings. Its minimum on a closed interval can be found by checking the endpoints and all crossings inside. Here the second line stays on top until it meets the first at t = 7/3. The third is then below both. Afterward the first rises, giving a minimum peak of 17/3 instead of the peak of 8 at t = 0.',
        },
        {
          text: 'On a real machine, a redundant column may still share load, reduce peak command or give an alternative after a failure. Preserving the span says nothing about those benefits under bounded inputs.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Two columns cover a plane',
      prompt:
        'A linear response has columns a = (1, 2, 0) and b = (0, 1, 1). Can it generate (3, 8, 2)? Could a second command pair produce the same output?',
      steps: [
        {
          text: 'The first row fixes the coefficient of a at three. The third fixes the coefficient of b at two. Check the remaining row rather than solving a second independent two-equation problem.',
          math: String.raw`3(1,2,0)+2(0,1,1)=(3,8,2)`,
        },
        {
          text: 'For a zero output, the same first and third rows force both coefficients to vanish. The columns are independent. This target has exactly one command pair.',
        },
      ],
      check:
        'Changing only the middle reading to nine would make the target unreachable. Every reachable vector here satisfies y = 2x + z.',
    },
    {
      title: 'An unused direction inside a dependence relation',
      prompt:
        'Consider the four vectors a = (1, 0, 0), b = (0, 1, 0), c = (1, 1, 0) and d = (0, 0, 1). Which individual columns can be removed without shrinking their span?',
      steps: [
        {
          text: 'The first three satisfy a + b − c = 0. Solve this equation for any one of them. Each can individually be represented by the other two.',
        },
        {
          text: 'Column d is the only source of a nonzero third coordinate. Removing it would confine the output to the xy-plane. Thus the original list is dependent even though d is essential.',
        },
      ],
      check:
        'Removing both a and b together would also reduce the span. The claim concerns one removal at a time.',
    },
    {
      title: 'A pull-only drive',
      prompt:
        'Two cable directions give output force (1, 0) N and (1, 1) N per unit command. Determine whether a target of (0, 3) N is reachable with signed commands and with nonnegative commands.',
      steps: [
        {
          text: 'Let the coefficients be u and v. The second output component requires v = 3, then the first gives u = −3.',
          math: String.raw`u(1,0)+v(1,1)=(u+v,v)=(0,3)`,
        },
        {
          text: 'The two independent directions span the entire plane with signed coefficients. Their unique solution for this request requires a negative first command. A pull-only pair in the stated directions cannot produce it.',
        },
      ],
      check:
        'Every allowed nonnegative combination has first component at least as large as its second. The target fails that inequality.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt: 'Solve u(2, 1) + v(1, −1) = (7, 2). What is the coefficient v?',
      label: 'Second coefficient',
      unit: '',
      value: 1,
      abs: 0.0001,
      slips: [
        {
          value: 3,
          feedback: 'Three is the coefficient of the first column. Use the second row to recover v.',
        },
      ],
      hint: 'Add the component equations to eliminate v.',
      solution: [{ text: 'Adding 2u + v = 7 to u − v = 2 gives 3u = 9. Then 3 − v = 2 gives v = 1.' }],
      check: 'The reconstructed vector (6, 3) + (1, −1) matches both target components.',
    },
    {
      kind: 'choice',
      prompt:
        'An exact system has four equations and six unknowns. What must hold about the six columns of its coefficient matrix?',
      options: [
        {
          text: 'The columns obey a nontrivial linear relation.',
          feedback:
            'At most four pivot columns are possible, leaving at least two free coefficients in the homogeneous system.',
        },
        {
          text: 'The columns span the four-dimensional output space.',
          feedback:
            'The columns might all lie on one line. Having many columns does not guarantee a pivot in every row.',
        },
        {
          text: 'The six columns are linearly independent.',
          feedback: 'Independence depends on the homogeneous equation and the coefficient matrix alone.',
        },
      ],
      correct: 0,
      hint: 'Ask how many pivot positions four rows can support.',
      solution: [
        {
          text: 'The homogeneous system always has the zero solution. Its free variables also give nonzero solutions, proving dependence.',
        },
      ],
      check: 'An inconsistent particular right side would not alter this dependence relation.',
    },
    {
      kind: 'number',
      prompt:
        'The vectors (1, 0, 1) and (0, 2, 1) generate a target (4, 6, z). Find the only z that makes the target reachable.',
      label: 'Required third coordinate',
      unit: '',
      value: 7,
      abs: 0.001,
      slips: [
        {
          value: 10,
          feedback:
            'The second basis direction supplies two units of the second coordinate per unit coefficient.',
        },
      ],
      hint: 'Find the two command coefficients from the first two rows, then evaluate the remaining row.',
      solution: [
        {
          text: 'The coefficients are four and three. Both columns contribute one unit of z per coefficient, so the third output must be 4 + 3 = 7.',
        },
      ],
      check: 'The combination (4, 0, 4) + (0, 6, 3) reproduces the complete target.',
    },
    {
      kind: 'choice',
      prompt:
        'A matrix has independent columns. A particular right side is outside their span. How many solutions does that system have?',
      options: [
        {
          text: 'One, because every column is independent.',
          feedback:
            'Independence prevents multiple solutions but cannot guarantee that a target lies in the span.',
        },
        {
          text: 'None, because the target is unreachable.',
          feedback: 'Consistency is precisely membership of the right side in the column span.',
        },
        {
          text: 'Infinitely many, because the target needs an extra direction.',
          feedback: 'No coefficient choice supplies a direction outside the span.',
        },
      ],
      correct: 1,
      hint: 'Separate the question of existence from the question of uniqueness.',
      solution: [
        {
          text: 'For example, the first two Cartesian unit vectors in three dimensions are independent. Every combination has third component zero, so none can produce the third unit vector.',
        },
      ],
      check: 'Changing the target to any point in the column span would instead give exactly one solution.',
    },
    {
      kind: 'number',
      prompt:
        'An actuator command q₀ = (2, 0, 3) achieves a target. A known zero-output command is c = (−1, 2, 1). Along q = q₀ + t c, choose the largest t ≥ 0 that keeps all commands nonnegative. What is the second command at that setting?',
      label: 'Second command',
      unit: '',
      value: 4,
      abs: 0.001,
      slips: [
        {
          value: 2,
          feedback: 'That is the limiting parameter t. The second command changes twice as fast as t.',
        },
      ],
      hint: 'Only one component decreases with t. Find when it reaches zero.',
      solution: [
        {
          text: 'The commands are (2 − t, 2t, 3 + t). For t ≥ 0 only the first can turn negative. It reaches zero at t = 2, where the second command is 2 × 2 = 4.',
        },
      ],
      check: 'The new command (0, 4, 5) differs from q₀ by twice the given zero-output command.',
    },
  ],
  assignment: {
    title: 'Keep a redundant actuator or remove it?',
    brief:
      'A fixture has force columns a = (2, 1, 0), b = (0, 1, 2) and c = (1, 1, 1), in newtons per unit command. It needs force (6, 7, 8) N. Commands u, v and w must be nonnegative and no larger than 3 each. Compare operating with all three actuators to removing c.',
    deliverables: [
      'Exhibit a dependence relation. Derive an equation satisfied by every reachable force triple even with unrestricted commands.',
      'Express the entire command family for the target in terms of w. Intersect the command restrictions to obtain the allowed interval.',
      'Find the setting minimizing the largest of u, v and w. Verify the resulting force.',
      'Determine whether removing c changes the unrestricted span or the ability to reach this target under the limits.',
    ],
    review: [
      {
        text: 'The relation a + b = 2c shows redundancy. For each column, the first component minus twice the second plus the third is zero. The same is then true of every combination. For the target, 6 − 2(7) + 8 = 0.',
      },
      {
        text: 'The first and third rows give u = 3 − w/2 and v = 4 − w/2. The second row then holds automatically. The upper bound on v requires w ≥ 2. All limits together give 2 ≤ w ≤ 3.',
      },
      {
        text: 'Since v exceeds u by one, minimize the larger of v and w. At w = 2 the larger command is v = 3. At w = 3 it is w itself. Since v decreases and w increases, the larger of the two decreases until their crossing and then increases. The crossing lies in the allowed interval.',
        math: String.raw`4-w/2=w,\qquad(u,v,w)=(5/3,8/3,8/3)`,
      },
      {
        text: 'The components reconstruct as (6, 7, 8) N. Removing c preserves the unrestricted span but forces w = 0 and v = 4 for this target. The available drive would exceed its stated command limit.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Vector Equations and Spans',
      url: 'https://textbooks.math.gatech.edu/ila/spans.html',
      lookFor:
        'Match each component equation with the corresponding vector equation. Separate unrestricted combinations from positive physical commands.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Matrix Equations',
      url: 'https://textbooks.math.gatech.edu/ila/matrix-equations.html',
      lookFor: 'Connect consistency of Ax = b to the space spanned by the columns.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Linear Independence',
      url: 'https://textbooks.math.gatech.edu/ila/linear-independence.html',
      lookFor:
        'Check the difference between one dependent list and a specific vector belonging to the span of its neighbors.',
    },
  ],
} satisfies Week
