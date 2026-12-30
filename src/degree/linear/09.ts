import figures from '../figures/linear/09'
import type { Week } from '../types'

export default {
  figures,
  id: '09',
  title: 'Least squares and QR',

  question:
    'Four reference loads disagree slightly with the straight line printed on a load cell’s data sheet. How do you estimate an offset and a gain, and which checks can expose a poor model?',
  goals: [
    'Translate a calibration experiment into a least-squares problem with an explicit error model.',
    'Derive the normal equations and solve a full-column-rank problem by reduced QR.',
    'Use the residual and rank to distinguish a computational check from a physical claim.',
  ],
  needs: [
    'Find the projection of a vector onto an orthonormal basis.',
    'Perform back substitution in an upper triangular system.',
    'Keep known inputs separate from uncertain measurements.',
  ],
  onPaper: {
    after:"Know what the check establishes",
    title:"Reconcile two belt pulls with a noisier total",
    ask:"Two parallel belt pulls x and y are read as 3 N and 4 N. A third instrument reads their sum as 10 N. The three independent readings have error scales 1, 1 and 2 N. Fit x and y by minimizing the sum of squared residuals divided individually by their squared error scales. Does an ordinary unweighted fit give the same answer? Explain which residuals should be orthogonal to which columns.",
    steps:[
      {text:"Divide both sides of each measurement equation by its own error scale. Using numerical forces in newtons, only the last row changes.",
        math:"B=\\begin{bmatrix}1&0\\\\0&1\\\\1/2&1/2\\end{bmatrix},\\quad \\mathbf d=\\begin{bmatrix}3\\\\4\\\\5\\end{bmatrix}"},
      {text:"The scaled residual is perpendicular to both columns of B. The two equations say that each single-pull correction is one quarter of the remaining discrepancy in the total.",
        math:"x-3=y-4=\\frac{10-x-y}{4}"},
      {text:"Writing both corrections as c gives 4c = 3 − 2c. The fit is x = 3.5 N and y = 4.5 N. The scaled residual is (−0.5, −0.5, 1), with squared length 1.5."},
      {text:"Equal weighting gives c = 3 − 2c, hence pulls of 4 N and 5 N. That estimate scores 2.25 under the specified criterion."},
    ],
    verify:"The raw residual (−0.5, −0.5, 2) N fails the unweighted orthogonality test. Scaling the last residual and the last matrix row each by one half restores a zero dot product for each column.",
  },
  sections: [
    {
      title: 'Decide which discrepancy to minimize',
      steps: [
        {
          text: 'Take reference loads as known. Put the measured output in b, one reading per row. To estimate an offset and a gain, put a column of ones and the reference loads in A. In this model the output-direction errors are comparable across readings.',
        },
        {
          text: 'A least-squares estimate makes the squared Euclidean length of r = b − Ax as small as possible. The fitted vector lies in the column space. Change one coefficient by t. If its column is c, the squared error becomes ‖r − tc‖² = ‖r‖² − 2t cᵀr + t²‖c‖².',
        },
        {
          text: 'For a minimum at t = 0 the linear term must vanish, since either sign of t is allowed. Enforcing cᵀr = 0 for every column gives the normal equations. The projection argument from last week also proves sufficiency.',
          math: String.raw`A^T(b-A\hat x)=0\quad\Longrightarrow\quad A^TA\hat x=A^Tb`,
        },
        {
          text: 'The closest fitted vector is unique. If a channel model imposes a known compatibility check nᵀy = 0 and its column space fills that plane, the same fit can be found by projecting the data directly onto the plane. This recovers a consistent prediction before choosing any input coefficients. Its coefficients are unique when A has full column rank, because then the only input mapped to zero is zero. Repeating a measurement at a single load can reduce noise in the average while leaving gain and offset inseparable.',
        },
      ],
    },
    {
      title: 'Build a triangular system from orthogonal columns',
      steps: [
        {
          text: 'Take independent columns of A in order. Normalize the first column. From the next column remove the part along each previous unit direction. Normalize what remains. This constructs the reduced QR factorization.',
        },
        {
          text: 'In modified Gram–Schmidt, update a working copy after each projection. For column j begin with v = aⱼ. For each earlier i compute the coefficient and immediately subtract.',
          math: String.raw`r_{ij}=q_i^Tv,\qquad v\leftarrow v-r_{ij}q_i,\qquad r_{jj}=\|v_{\rm final}\|`,
        },
        {
          text: 'If the final length is positive, divide the remaining v by that length to get qⱼ. A zero length in exact arithmetic signals a dependent column. Stop this full-column-rank procedure before dividing. In floating-point arithmetic a very small remainder warrants a check of scaling and numerical rank. In exact arithmetic, A = QR with Q having orthonormal columns and R upper triangular. An m by n matrix with m ≥ n gives an m by n reduced Q and an n by n R.',
        },
        {
          text: 'If the goal is an orthonormal basis for the span, a zero remainder means the current column adds no direction. Skip that column and test later columns against the retained directions. For example, two copies of a horizontal vector followed by a vertical vector still span the plane. This reduced list does not make the original coefficients unique.',
        },
        {
          text: 'The fitted vector is QQᵀb. Equate it to QRx and multiply by Qᵀ. Solve the triangular system by back substitution.',
          math: String.raw`R\hat x=Q^Tb`,
        },
      ],
    },
    {
      title: 'Know what the check establishes',
      steps: [
        {
          text: 'When A includes a column of ones the residuals must sum to zero. A load column also makes the sum of load times residual zero. Round coefficients only after checking these two quantities.',
        },
        {
          text: 'Fitting the wrong response curve can satisfy both identities. Look for residuals with a repeating sign pattern, drift over time or growth with load. A holdout reading at a new load is more informative about predictive accuracy than another calculation on the training rows.',
        },
        {
          text: 'In finite precision forming AᵀA can bury the information that separates nearly parallel columns. Its condition number in the Euclidean norm is the square of the condition number of full-rank A. A stable orthogonal factorization, often implemented with reflections, avoids forming that product. A narrow range of input loads still limits what can be learned.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A centered load-cell calibration',
      prompt:
        'Use equal weights. At known loads 0, 1, 2 and 3 kN, a cell reports 1, 3, 4 and 8 mV. Fit offset plus gain. Interpret the residuals in the measured output direction.',
      steps: [
        {
          text: 'Center the load at 1.5 kN. The centered values (−1.5, −0.5, 0.5, 1.5) sum to zero, so this column and the constant column are perpendicular. The fitted value at the mean load is the mean output, 4 mV.',
        },
        {
          text: 'Compute the gain by projecting onto the centered column z. Translate the intercept back to zero load.',
          math: String.raw`g=\frac{z^Tb}{z^Tz}=\frac{11}{5}=2.2\ \mathrm{mV/kN},\qquad a=4-1.5g=0.7\ \mathrm{mV}`,
        },
        {
          text: 'Fits are 0.7, 2.9, 5.1 and 7.3 mV. The measured-minus-fitted residuals are 0.3, 0.1, −1.1 and 0.7 mV. The largest discrepancy occurs at 2 kN. Recheck that load before assigning a cause.',
        },
      ],
      check:
        'Residuals sum to zero and the weighted sum 0.1 − 2.2 + 2.1 also vanishes. Neither identity guarantees linear behavior between the measured loads.',
    },
    {
      title: 'Carry out a two-column QR solve',
      prompt:
        'Fit b = (2, 1, 4) with columns (1, 1, 0) and (1, 0, 1). Use reduced QR and minimize squared residual.',
      steps: [
        {
          text: 'Normalize the first column to get q₁ = (1, 1, 0)/√2. The projection of column two along q₁ is (1/2, 1/2, 0). The remainder is (1/2, −1/2, 1), giving q₂ = (1, −1, 2)/√6.',
        },
        {
          text: 'Record the projection coefficient and the lengths of the first column and the orthogonal remainder. The second diagonal entry is the length of this remainder, √(3/2). Apply the same two unit vectors to b.',
          math: String.raw`R=\begin{bmatrix}\sqrt2&1/\sqrt2\\0&3/\sqrt6\end{bmatrix},\qquad Q^Tb=\begin{bmatrix}3/\sqrt2\\9/\sqrt6\end{bmatrix}`,
        },
        { text: 'The second row gives x₂ = 3. The first gives x₁ = 0. The fitted vector is (3, 0, 3).' },
      ],
      check:
        'Residual (−1, 1, 1) is perpendicular to both original columns, including the column with zero fitted coefficient.',
    },
    {
      title: 'A calibration that cannot separate two parameters',
      prompt:
        'Every reference is at 4 N. The three measured outputs are 11, 12 and 13 counts. Use a line with free offset and gain.',
      steps: [
        {
          text: 'The load column is four times the constant column. Every fit predicts the same value on all three rows. The closest constant output is their mean, 12 counts.',
        },
        {
          text: 'All pairs satisfying offset + 4 gain = 12 are minimizers. The pairs (12, 0) and (0, 3) predict different readings at 0 N.',
        },
      ],
      check:
        'A new row at 0 N separates the columns in exact arithmetic. More rows at 4 N leave their dependence unchanged.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Gain',
      unit: 'mV/N',
      value: 2.6,
      abs: 0.0005,
      slips: [
        {
          value: 2.75,
          feedback:
            'Averaging the two gains gives equal weight to both ratios. The same gain error creates twice as much voltage error at the higher load.',
        },
      ],
      prompt:
        'A zero-offset transducer model predicts gF mV for a known load F in N. Measured outputs are 3 and 5 mV at 1 and 2 N, respectively. Find the gain minimizing the sum of squared voltage errors.',
      hint: 'Use one column whose entries are the two loads.',
      solution: [
        {
          text: 'With zero offset the two predictions are g and 2g in mV. The residual must be perpendicular to the load column.',
          math: String.raw`1(3-g)+2(5-2g)=0`,
        },
        {
          text: 'Collect the gain terms to get 5g = 13. The gain is 2.6 mV/N and the predicted voltages are 2.6 and 5.2 mV.',
        },
      ],
      check: 'The residuals are 0.4 and −0.2 mV. Their weighted sum 1(0.4) + 2(−0.2) vanishes even though their ordinary sum does not.',
    },
    {
      kind: 'choice',
      prompt:
        'A candidate least-squares residual has entries (1, −2, 1) for reference inputs (0, 1, 2). Does it satisfy the normal equations for an unweighted line with intercept?',
      hint: 'Test the residual against each of the two actual columns.',
      options: [
        {
          text: 'Yes, both required dot products are zero.',
          feedback: 'Both the ordinary sum and the input-weighted sum vanish.',
        },
        {
          text: 'No, it contains nonzero entries.',
          feedback: 'An overdetermined system can have a nonzero residual at the minimum.',
        },
        {
          text: 'No, three inputs require three parameters.',
          feedback: 'The model specifies two parameters. Extra rows test the line.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The residual sum is 1 − 2 + 1 = 0 and the input dot product is 0 − 2 + 2 = 0. Its pattern could still indicate curvature in the response.',
        },
      ],
      check: 'Adding an input-squared column would introduce a third dot product of 2.',
    },
    {
      kind: 'number',
      label: 'Second diagonal entry',
      unit: '',
      value: 5,
      abs: 0.0005,
      slips: [
        {
          value: 25,
          feedback: 'The diagonal entry is a length. Take the square root of the remaining squared length.',
        },
      ],
      prompt:
        'Reduced QR with positive diagonal uses first column (2, 0, 0) and second column (7, 3, 4). Find the second diagonal entry of R.',
      hint: 'Remove the component along the unit direction of the first column.',
      solution: [
        { text: 'The first unit column is (1, 0, 0), so the remainder is (0, 3, 4). Its length is 5.' },
      ],
      check: 'The projection and remainder account for the original squared length 49 + 25 = 74.',
    },
    {
      kind: 'number',
      label: 'First coefficient',
      unit: '',
      value: -1.5,
      abs: 0.0005,
      slips: [
        {
          value: 1.5,
          feedback:
            'Subtract the contribution from the second column before dividing by the first diagonal entry.',
        },
      ],
      prompt:
        'A reduced QR fit gives R with rows (2, 3) and (0, 4), and Qᵀb = (3, 8). Find the first coefficient.',
      hint: 'Solve the bottom row before using the top row.',
      solution: [{ text: 'The second coefficient is 8/4 = 2. Then 2x₁ + 6 = 3 gives x₁ = −1.5.' }],
      check:
        'Substitution returns the projected coordinates (3, 8), which generally have fewer entries than b.',
    },
    {
      kind: 'choice',
      prompt:
        'One reading is the sum of two sensor responses, each with a separate gain and a known zero offset. The two command columns are identical. Which change can make the separate gains identifiable?',
      hint: 'Ask which intervention can raise the column rank.',
      options: [
        {
          text: 'Average more repeats at the same commands.',
          feedback: 'This can reduce random variation in the response but keeps the two columns identical.',
        },
        { text: 'Scale one column by a nonzero constant.', feedback: 'The columns remain proportional.' },
        {
          text: 'Test one nonzero command at a time.',
          feedback: 'These new rows form an independent two-column block.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Identical command columns determine only the sum of the two gains. Independent excitation can vary one contribution while the other is held fixed.',
        },
      ],
      check:
        'In the isolated trials, the gain of each channel can be inferred from its own slope if offset is known.',
    },
  ],
  assignment: {
    title: 'Write a calibration acceptance note',
    brief:
      'A position standard sets known coordinates −2, −1, 0, 1 and 2 mm. A sensor reports 5, 7, 8, 11 and 14 counts in that order. Fit offset plus gain by equal-weight least squares. A separate 3 mm check gives 18 counts. For this exercise the held-out absolute error must be at most 1 count.',
    deliverables: [
      'Report both coefficients with units and explain how centering simplifies the fit.',
      'List all five residuals, check the two normal equations and give the sum of squared residuals.',
      'Evaluate the withheld point. Recommend a next measurement and distinguish extrapolation from a fit within the measured range.',
    ],
    review: [
      {
        text: 'The coordinates sum to zero. The offset is the mean response 9 counts. The gain is (−10 − 7 + 11 + 28)/10 = 2.2 counts/mm.',
      },
      {
        text: 'Predictions are 4.6, 6.8, 9, 11.2 and 13.4 counts. The residuals are (0.4, 0.2, −1, −0.2, 0.6) counts. They sum to zero. The coordinate-weighted check is −0.8 − 0.2 + 0 − 0.2 + 1.2 = 0 in count·mm. Their sum of squares is 1.60 counts².',
      },
      {
        text: 'The model predicts 15.6 counts at 3 mm, so the absolute error 2.4 counts exceeds the limit. The check lies outside the fitted range. Repeat it with intermediate points and reversed travel to test for curvature and dependence on approach direction.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · The Method of Least Squares',
      url: 'https://textbooks.math.gatech.edu/ila/least-squares.html',
      lookFor:
        'Compare the normal equations for an inconsistent linear system with the closest vector in its column space.',
    },
    {
      title: 'MIT 18.06SC · Orthogonal Matrices and Gram-Schmidt',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/orthogonal-matrices-and-gram-schmidt/',
      lookFor: 'Track the lengths and projection coefficients that become entries of the triangular factor.',
    },
  ],
} satisfies Week
