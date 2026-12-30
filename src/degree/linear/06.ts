import figures from '../figures/linear/06'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '06',
  title: 'Coordinates and the four subspaces',

  question:
    'Several gauges measure pressure differences around a network. How can the same matrix reveal both an invisible pressure shift and a contradictory set of readings?',
  goals: [
    'Convert a vector between coordinate systems without changing the underlying physical vector.',
    'Locate the column, row, null and left null spaces in the correct ambient spaces.',
    'Use left-null relations to test data compatibility and right-null vectors to describe ambiguity in the inputs.',
  ],
  needs: [
    'Construct a basis and a nullspace from pivots.',
    'Multiply and transpose matrices.',
    'Recognize a dot product as a weighted sum of matching components.',
  ],
  onPaper: {
    after:"Two spaces on the input side",
    title:"A pallet with only paired weighings",
    ask:"Four loads sit at x = 0, 0.1, 0.2 and 0.3 m on a pallet of negligible mass. Exact weighings of neighboring pairs give m₁ + m₂ = 12 kg, m₂ + m₃ = 14 kg and m₃ + m₄ = 15 kg. The masses are nonnegative. Use the row space and nullspace to decide whether total mass and center of mass are determined. Bound every possible center position.",
    steps:[
      {text:"The first and last rows add to the all-ones weight vector, so the total is observable. The middle channel is unnecessary for this particular quantity.",
        math:"M=12+15=27\\ \\mathrm{kg}"},
      {text:"A change in the first mass forces equal and opposite changes in its neighbors down the line. Dot this invisible direction with the position weights. Its nonzero result rules out a unique first moment.",
        math:"\\mathbf n=(1,-1,1,-1),\\qquad \\mathbf x\\cdot\\mathbf n=-0.2\\ \\mathrm m"},
      {text:"Write the first mass as t in kg and propagate through all three readings. The nonnegativity bounds leave an entire interval.",
        math:"\\mathbf m=(t,12-t,2+t,13-t)\\ \\mathrm{kg},\\quad 0\\le t\\le12"},
      {text:"The first moment falls steadily as t increases. The smallest center position occurs at t = 12. The range is about 0.115 to 0.204 m.",
        math:"\\bar x=\\frac{5.5-0.2t}{27}\\ \\mathrm m,\\quad \\frac{3.1}{27}\\le\\frac{\\bar x}{\\mathrm m}\\le\\frac{5.5}{27}"},
    ],
    verify:"Both (0, 12, 2, 13) and (12, 0, 14, 1) kg give exactly the three reported readings. Weighing loads 1 and 3 together would resolve the ambiguity because their sum changes by twice the change in t.",
  },
  sections: [
    {
      title: 'A coordinate list depends on the chosen basis',
      steps: [
        {
          text: 'Let B have a basis of the input space as its columns, written in the standard frame. The coordinate vector [x]ᴮ lists the weights needed to rebuild x from those columns. For a full basis B is square and invertible.',
          math: String.raw`\mathbf x=B[\mathbf x]_B,\qquad [\mathbf x]_B=B^{-1}\mathbf x`,
        },
        {
          text: 'With another full basis C for the same space, first reconstruct in standard coordinates and then resolve in C. The order follows the direction of the conversion.',
          math: String.raw`[\mathbf x]_C=C^{-1}B[\mathbf x]_B`,
        },
        {
          text: 'For a map A with input basis B and output basis C, convert input coefficients to ordinary coordinates using B. Apply A, then resolve the result in C by multiplying by C⁻¹. The complete matrix in those coordinates is C⁻¹AB. For a scalar measurement gᵀx and x = Bc, its weights on the coefficients c are Bᵀg. These numbers give the reading for one unit of each basis command and may differ from the coordinates B⁻¹g of the arrow g. If the map acts on one space and both bases are B, the result is B⁻¹AB.',
        },
        {
          text: 'An oblique basis can make the coefficient list look shorter or longer than the physical vector. To recover the squared length from coefficients c, compute (Bc)ᵀ(Bc) = cᵀ(BᵀB)c in an orthonormal physical frame. The shortcut cᵀc works for every c exactly when the basis columns have unit length and are mutually perpendicular.',
        },
      ],
    },
    {
      title: 'Two spaces on the input side',
      steps: [
        {
          text: 'For a real m by n matrix A, the row space belongs to the n-dimensional input space. Treat each row as a vector of input weights. The nullspace consists of inputs producing zero output.',
        },
        {
          text: 'The condition Ax = 0 says x has zero dot product with each row. It is therefore perpendicular to every combination of the rows. Conversely, any vector perpendicular to every row gives zero output.',
          math: String.raw`\operatorname{Null}A=(\operatorname{Row}A)^\perp`,
        },
        {
          text: 'Elementary row operations preserve the row span, so nonzero echelon rows form a row-space basis. Their count is the rank r, leaving n − r null dimensions.',
        },
      ],
    },
    {
      title: 'Two spaces on the output side',
      steps: [
        {
          text: 'The column space in the m-dimensional output space contains the attainable readings. The left nullspace consists of weights y satisfying yᵀA = 0, equivalently Aᵀy = 0.',
        },
        {
          text: 'A left-null vector has zero dot product with every column and therefore with every reachable output. The column and left null spaces are perpendicular complements.',
          math: String.raw`\operatorname{Null}(A^T)=(\operatorname{Col}A)^\perp`,
        },
        {
          text: 'Column rank equals row rank because either count equals the pivot count. The left nullspace has dimension m − r. Checking b against an entire basis of it is enough to decide exact consistency.',
          math: String.raw`A\mathbf x=\mathbf b\text{ is consistent}\ \Longleftrightarrow\ \mathbf y^T\mathbf b=0\quad\forall\mathbf y\in\operatorname{Null}(A^T)`,
        },
        {
          text: 'For a difference measurement from station i to station j, enter −1 at i and +1 at j. Add readings around a closed walk, reversing the sign of an edge traversed backward. Every pressure then appears once with each sign for each visit. The total must vanish.',
          math: String.raw`(p_b-p_a)+(p_c-p_b)-(p_c-p_a)=0`,
        },
        {
          text: 'To get independent checks in a connected network, first join every station without closing a loop. Each remaining channel closes a loop with a path in that first set. Its check contains a channel unique to that check. If one channel is in error, only loops using it can fail. Several channels may still explain the same pattern of failures.',
        },
        {
          text: 'A failed check identifies a combination of readings inconsistent with the model. It may leave several individual sensors, calibration settings or model assumptions as possible causes.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'One displacement in two different bases',
      prompt:
        'A displacement uses coefficient pair (3, 1) in the ordered basis (1, 1), (1, −1). Find standard coordinates and then its coefficients in the ordered basis (2, 0), (1, 1).',
      steps: [
        {
          text: 'Multiply the first basis vectors by their weights and add.',
          math: String.raw`\mathbf x=3(1,1)+(1,-1)=(4,2)`,
        },
        {
          text: 'Write the new coefficients as p and q. The y-coordinate forces q = 2, then the x-coordinate gives 2p + q = 4. The new pair is (1, 2).',
        },
      ],
      check:
        'Reconstructing 1(2, 0) + 2(1, 1) gives (4, 2). Neither coefficient pair is itself the standard physical component list.',
    },
    {
      title: 'All four spaces in a two-row example',
      prompt: 'Let A have rows (1, 2, −1) and (2, 4, −2). Give a basis for each fundamental subspace.',
      steps: [
        {
          text: 'The second row doubles the first, giving rank one. A row-space basis is (1, 2, −1). Its input equation x + 2y − z = 0 has two independent free variables.',
          math: String.raw`\operatorname{Null}A=\operatorname{span}\{(-2,1,0),(1,0,1)\}`,
        },
        {
          text: 'The column space is spanned by (1, 2). A perpendicular output direction is (−2, 1), which spans the left nullspace. Every output must have second component twice the first.',
        },
      ],
      check:
        'The input dimensions are 1 + 2 = 3 and the output dimensions 1 + 1 = 2. The two nullspaces encode different physical questions.',
    },
    {
      title: 'Carry a transformation through a basis change',
      prompt:
        'A map exchanges the two standard coordinates, T(x, y) = (y, x). Express it in the basis b₁ = (1, 1), b₂ = (1, −1) for both input and output.',
      steps: [
        {
          text: 'The first basis vector maps to itself. The second maps to its negative. Express those responses in the same basis, giving columns (1, 0) and (0, −1).',
          math: String.raw`[T]_B=\begin{bmatrix}1&0\\0&-1\end{bmatrix}`,
        },
        {
          text: 'The first coefficient measures a shared component and stays fixed. The second measures a difference and changes sign.',
        },
      ],
      check:
        'The standard vector (4, 2) has coordinates (3, 1). The transformed pair (3, −1) reconstructs (2, 4).',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'Coordinates (−2, 3) refer to the ordered basis (1, 2), (4, −1). Find the standard second component.',
      label: 'Second component',
      unit: '',
      value: -7,
      abs: 0.001,
      slips: [
        {
          value: 3,
          feedback:
            'Three is a coefficient in the given basis. Each basis vector contributes to the physical second component.',
        },
      ],
      hint: 'Multiply each coefficient by the second entry of its own basis vector.',
      solution: [
        {
          text: 'The first direction contributes −4 and the second contributes −3. The standard vector is (10, −7).',
          math: String.raw`-2(1,2)+3(4,-1)=(10,-7)`,
        },
      ],
      check: 'Reversing the basis order without reordering coefficients would produce a different vector.',
    },
    {
      kind: 'choice',
      prompt:
        'A six-output, four-input matrix has rank three. Where does a left-null vector live and what does it do?',
      options: [
        {
          text: 'It has four entries and produces zero output.',
          feedback: 'That describes a right-null vector in the input space.',
        },
        {
          text: 'It has six entries and combines attainable readings to zero.',
          feedback:
            'Its components multiply the six output channels. The combined row of coefficients vanishes.',
        },
        {
          text: 'It has three entries and cancels three output readings.',
          feedback:
            'The ambient vector length is determined by the number of outputs. Rank gives the dimension of a subspace.',
        },
      ],
      correct: 1,
      hint: 'Inspect the dimensions in Aᵀy = 0.',
      solution: [
        {
          text: 'Aᵀ has six columns. Therefore y needs six entries. Every compatible b = Ax satisfies yᵀb = yᵀAx = 0.',
        },
      ],
      check: 'The left nullspace has dimension 6 − 3 = 3 even though each of its vectors has six entries.',
    },
    {
      kind: 'number',
      prompt:
        'A known left-null direction is (2, −1, 3). The measured output is (4, 5, −2). Compute the signed compatibility check yᵀb using that exact direction.',
      label: 'Signed check',
      unit: '',
      value: -3,
      abs: 0.001,
      slips: [
        {
          value: 3,
          feedback: 'The sign is fixed by the chosen left-null vector. The third product is negative.',
        },
        { value: 0, feedback: 'The entries are measured values that may be inconsistent. A single zero dot product would pass this one check. The stated weights give a nonzero sum for these data.' },
      ],
      hint: 'Take the dot product without normalizing the specified weights.',
      solution: [
        {
          text: 'Compute 2(4) − 5 + 3(−2) = −3. The nonzero result disproves exact consistency for these readings.',
        },
      ],
      check:
        'Multiplying the checking vector by a nonzero scalar changes the numerical residual but preserves whether it vanishes.',
    },
    discrete({
      kind: 'number',
      prompt:
        'A matrix with eight rows and five columns has a two-dimensional right nullspace. What is its left nullity?',
      label: 'Left nullity',
      unit: 'count',
      value: 5,
      abs: 0.001,
      slips: [
        { value: 3, feedback: 'Three is the rank. Subtract it from the number of output channels.' },
        {
          value: 6,
          feedback: 'Subtract rank from the number of rows. The right nullity is a different quantity.',
        },
      ],
      hint: 'Recover rank from the input dimension and right nullity first.',
      solution: [
        {
          text: 'The rank is 5 − 2 = 3. The left nullspace is perpendicular to the columns in the eight-dimensional output space. Its dimension is 8 − 3 = 5.',
        },
      ],
      check:
        'The input dimensions sum to five and the output dimensions sum to eight. The common rank is three.',
    },{count:['nullity','dimension','dimensions']}),
    {
      kind: 'choice',
      prompt: 'After reducing A to row echelon form, which procedure gives a basis of its row space for any starting matrix?',
      options: [
        {
          text: 'Take the nonzero echelon rows.',
          feedback:
            'Reversible operations preserve the row span, and the leading positions make nonzero echelon rows independent.',
        },
        {
          text: 'Take every original row that is nonzero.',
          feedback: 'Distinct nonzero rows may be dependent. One may be a multiple of another.',
        },
        {
          text: 'Take the original pivot columns.',
          feedback: 'Those give a column-space basis and can even have a different vector length.',
        },
      ],
      correct: 0,
      hint: 'An elementary row operation replaces rows by reversible linear combinations of rows.',
      solution: [
        {
          text: 'The resulting rows span the same space. A nonzero coefficient on the earliest participating echelon row leaves its pivot uncanceled by later rows, proving independence.',
        },
      ],
      check: 'Removing zero rows cannot change the span.',
    },
  ],
  assignment: {
    title: 'Audit five pressure differences',
    brief:
      'Four station pressures p₁ through p₄ are in kPa. Five channels report, in order, p₂ − p₁, p₃ − p₂, p₄ − p₃, p₄ − p₁ and p₃ − p₁. A run records (2, −1, 4, 5, 1) kPa. Assume each channel initially follows its stated exact relation.',
    deliverables: [
      'Write the 5 by 4 response matrix. Find its rank, right-null direction and two independent left-null checks.',
      'Verify the recorded run. With p₁ = 100 kPa, recover all four station pressures. Explain the role of that additional datum.',
      'Another run gives (2, −1, 4, 5.3, 1) kPa. Identify the failed check. Show whether one can uniquely locate a single bad channel by giving at least two possible one-channel repairs.',
    ],
    review: [
      {
        text: 'In station order, the first three rows are (−1, 1, 0, 0), (0, −1, 1, 0) and (0, 0, −1, 1). Their leading entries are in different columns, so they are independent. Row four is their sum and row five is the sum of the first two. Rank is three. The common shift (1, 1, 1, 1) spans the right nullspace.',
      },
      {
        text: 'For readings b, use c₁ = b₁ + b₂ + b₃ − b₄ and c₂ = b₁ + b₂ − b₅. The two relations are independent because only the first uses channel four and only the second uses channel five.',
      },
      {
        text: 'Both checks vanish for the initial data. The reference fixes the common shift, giving station pressures (100, 102, 101, 105) kPa.',
      },
      {
        text: 'In the second run c₁ = −0.3 kPa while c₂ = 0. Restoring channel four to 5 kPa returns the first set of pressures. Changing channel three alone to 4.3 kPa instead gives (100, 102, 101, 105.3) kPa with the same reference. Both versions satisfy all five corrected readings. Since the second check is already zero, a nonzero change to channel one, two or five alone would spoil it. An independent measurement is needed to choose between them.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Bases as Coordinate Systems',
      url: 'https://textbooks.math.gatech.edu/ila/bases-as-coord-systems.html',
      lookFor: 'Distinguish a physical vector from its list of coefficients in an ordered basis.',
    },
    {
      title: 'MIT 18.06SC · The Four Fundamental Subspaces',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-four-fundamental-subspaces/',
      lookFor:
        'Place all four spaces beside the domain and output space, then check the two dimension counts.',
    },
    {
      title: 'MIT 18.06SC · Graphs, Networks, Incidence Matrices',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/graphs-networks-incidence-matrices/',
      lookFor: 'Identify a common node shift and a closed-loop consistency relation in a directed network.',
    },
  ],
} satisfies Week
