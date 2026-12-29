import figures from '../figures/controls/10'
import type { Week } from '../types'

export default {
  figures,
  id: '10',
  title: 'State feedback and pole placement',

  question:
    'Position and velocity are available on a positioning axis. Can one actuator assign both closed-loop poles, and what extra calculation makes the axis settle at the commanded position?',
  goals: [
    'Build a state-space realization and test reachability of a linear model.',
    'Place a pair of continuous-time poles by coefficient matching with a stated feedback sign.',
    'Calculate a nominal reference gain and diagnose offset under an unmodeled constant force.',
  ],
  needs: [
    'Multiply matrices, determine rank and find the characteristic polynomial of a two-by-two matrix.',
    'Derive a mass–damper–spring balance and relate pole positions to decay.',
  ],
  onPaper: {
    after:"Supply the correct equilibrium effort",
    title:"Can the integrating stage reach its target?",
    ask:"A stage satisfies dx/dt = −2x + u + d with x in mm, time in seconds and u, d in mm/s. Set dz/dt = r − x and u = −kx + gz. Choose gains for poles −3 and −5 s⁻¹. Can a command r = 0.40 mm be held against d = −0.30 mm/s if the actuator is limited to ±1.00 mm/s?",
    steps:[
      {text:"For pole placement set r and d to zero and assume no clipping. The negative x in the integral row produces a positive constant term.",
        math:"\\begin{aligned}P(s)&=\\det\\begin{bmatrix}s+2+k&-g\\\\1&s\\end{bmatrix}\\\\&=s^2+(2+k)s+g\\end{aligned}"},
      {text:"Match coefficients to (s + 3)(s + 5). The integral state has units of mm·s.",
        math:"k=6\\ \\mathrm{s^{-1}},\\qquad g=15\\ \\mathrm{s^{-2}}"},
      {text:"A constant integral state requires x = r. The original plant then sets the required command, independently of either feedback gain.",
        math:"u_{\\rm hold}=2(0.40)-(-0.30)=1.10\\ \\mathrm{mm/s}"},
      {text:"The actuator falls short. Integral action can maintain a nonzero command at zero error only if the required command is available."},
    ],
    verify:"At the positive limit the largest steady position is (1.00 − 0.30)/2 = 0.35 mm. The remaining 0.05 mm error keeps increasing z under the stated law, so the nominal poles do not describe that interval.",
  },
  sections: [
    {
      title: 'Identify the directions available to the actuator',
      steps: [
        {
          text: 'Use ẋ = Ax + Bu, y = Cx with n states, scalar input u and no direct feedthrough. State entries can have different units. For a translating mass choose x = [position, velocity]ᵀ. Only the acceleration equation receives force directly.',
        },
        {
          text: 'The input can still affect position through the velocity state. The solution separates the initial-state contribution from the history of applied effort. Expanding the matrix exponential shows the directions B, AB, A²B and higher powers.',
          math: String.raw`x(t)=e^{At}x(0)+\int_0^t e^{A(t-\tau)}B u(\tau)\,d\tau`,
        },
        {
          text: 'By the Cayley–Hamilton theorem, A satisfies its own characteristic polynomial. Multiplying that identity by B expresses AⁿB as a linear combination of the first n directions. Higher powers add no new directions. In an unconstrained linear time-invariant model the pair (A,B) is reachable when the matrix below has rank n.',
          math: String.raw`\mathcal R=[\,B\quad AB\quad\cdots\quad A^{n-1}B\,]`,
        },
        {
          text: 'Rank is an ideal structural test. Poor scaling or weak actuator authority can make a formally reachable direction costly to control. In a physical design inspect required effort, uncertainty and limits separately.',
        },
      ],
    },
    {
      title: 'Place poles with an explicit sign convention',
      steps: [
        {
          text: 'Choose u = −Kx + Nr with gain row K and scalar reference factor N. The closed state equation has matrix A − BK. For a reachable single-input pair, state feedback can assign the characteristic polynomial, with complex roots in conjugate pairs for real gains.',
        },
        {
          text: 'For a mass m, damping c and stiffness k, feed back displacement and velocity with gains kₓ and kᵥ. Divide the force balance by mass to obtain the monic characteristic polynomial.',
          math: String.raw`p(s)=s^2+\frac{c+k_v}{m}s+\frac{k+k_x}{m}`,
        },
        {
          text: 'Match its coefficients to the desired quadratic. Position gain adds effective stiffness in N/m. Velocity gain adds damping in N·s/m. A numerically larger gain is not in itself evidence of a more aggressive design when units differ.',
        },
        {
          text: 'Predict the reachable directions for this normalized stage. Its input vector is twice the second column of the identity. The input reaches acceleration directly and affects position through the velocity state.',
          program: {
            source: `A = [[0, 1], [-6, -5]]
B = [0, 2]
AB = [sum(a*b for a,b in zip(row,B)) for row in A]
det = B[0]*AB[1]-B[1]*AB[0]
print(AB, det)`,
            output: '[2, -10] -4',
            explain:
              'The nonzero determinant shows that B and AB span both state coordinates. The second component of AB alone would not establish this.',
          },
        },
        {
          text: 'If a mode is unreachable its eigenvalue cannot be moved by this state feedback. Stabilization can still be possible when every unreachable mode already decays. This weaker property is called stabilizability.',
        },
      ],
    },
    {
      title: 'Supply the correct equilibrium effort',
      steps: [
        {
          text: 'Assume A − BK is stable, the output is scalar and its static input gain is nonzero. At a constant reference set the state derivative to zero. The resulting DC reference gain must equal one for nominal tracking.',
          math: String.raw`x_\infty=-(A-BK)^{-1}BNr,\qquad N=\frac{-1}{C(A-BK)^{-1}B}`,
        },
        {
          text: 'In scaled coordinates take the model shown and measure x₁. The columns B and AB are (0, −1) and (−2, 3), so both directions are reachable. A negative input coefficient changes the gain signs in A − BK.',
          math: String.raw`A=\begin{bmatrix}-1&2\\0&-3\end{bmatrix},\quad B=\begin{bmatrix}0\\-1\end{bmatrix},\quad A-BK=\begin{bmatrix}-1&2\\k_1&-3+k_2\end{bmatrix}`,
        },
        {
          text: 'For poles −4 and −6, match minus the trace and the determinant to the desired coefficients.',
          math: String.raw`4-k_2=10,\qquad 3-k_2-2k_1=24`,
        },
        {
          text: 'Thus k₂ = −6 and k₁ = −7.5. At x₁ = r, the first row requires x₂ = r/2. The second row then gives 0 = −7.5r − 9r/2 − Nr, so N = −12. Check the original equilibrium input. It must be −3r/2, exactly what this law commands.',
        },
        {
          text: 'For a position output on the spring stage this reduces to N = k + kₓ. With x equal to the target and velocity zero, the requested actuator force then matches the spring’s holding requirement.',
        },
        {
          text: 'A constant unknown load or a changed spring rate generally leaves a tracking error with a fixed N. One option is to augment the state with the integral of r − y. Call that new state z. For regulation about a fixed command, the new bottom row of the unforced augmented matrix is [−C, 0]. The corresponding entry of the input column is zero when the sensor has no direct feedthrough. Recheck reachability and closed-loop poles of the augmented system and handle saturation explicitly.',
        },
        {
          text: 'A fast pole pair can impose a high initial command Nr on a large step. Verify the trajectory with the actual actuator and available state measurements. If the motion hits a limit, the assigned linear modes no longer describe that interval.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Check a weak input direction',
      prompt:
        'For A with diagonal entries −1 and +2 and all off-diagonal entries zero, let B = [1, 0]ᵀ. Can state feedback stabilize the origin?',
      steps: [
        {
          text: 'The vector AB is [−1, 0]ᵀ. The reachability matrix has rank one. No input changes the second state equation ẋ₂ = 2x₂.',
        },
        {
          text: 'For any K the second row of A − BK remains [0, 2]. The closed matrix is triangular with an eigenvalue +2, so stabilization fails.',
        },
      ],
      check:
        'If the second diagonal entry were −2 instead, the unreachable mode would decay. Full pole assignment would still be impossible.',
    },
    {
      title: 'Choose stiffness and damping gains',
      prompt:
        'A mass of 1 kg with c = 1 N·s/m and k = 2 N/m is force controlled. Place the closed-loop poles at −2 and −5 s⁻¹ using u = −kₓx − kᵥv + Nr.',
      steps: [
        {
          text: 'The target polynomial is (s + 2)(s + 5) = s² + 7s + 10. The physical coefficients require 1 + kᵥ = 7 and 2 + kₓ = 10.',
        },
        {
          text: 'Choose kᵥ = 6 N·s/m and kₓ = 8 N/m. For unit nominal position tracking the reference gain is N = 10 N/m.',
        },
      ],
      check:
        'Once position equals the 0.10 m command and velocity is zero, the request is −8(0.10) + 10(0.10) = 0.20 N. At the same command from rest at x = 0 the request would instead be 1.00 N.',
    },
    {
      title: 'Recover the reference scale from a matrix',
      prompt:
        'A closed state model has A − BK with rows (0,1) and (−12,−7), input vector B = [0,3]ᵀ and output y = 2x₁. Find N for unit command-to-output DC gain.',
      steps: [
        { text: 'At equilibrium x₂ = 0 and −12x₁ + 3Nr = 0. Thus x₁ = Nr/4 and y = Nr/2.' },
        { text: 'Requiring y = r gives N = 2. The output scale of two must enter the calculation.' },
      ],
      check: 'The poles are −3 and −4, so this equilibrium is attracting in the linear model.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Reachability determinant',
      unit: '',
      value: -1,
      abs: 0.0005,
      slips: [
        { value: 1, feedback: 'Keep the requested column order B then AB when taking the determinant.' },
      ],
      prompt:
        'In scaled coordinates A has rows (0,1) and (−4,−3), with B = [0,1]ᵀ. Find the signed determinant of the two-column reachability matrix [B, AB].',
      hint: 'Compute AB from A’s second column.',
      solution: [{ text: 'AB = [1,−3]ᵀ. The determinant is 0·(−3) − 1·1 = −1.' }],
      check: 'The nonzero result establishes two independent reachable directions.',
    },
    {
      kind: 'choice',
      prompt:
        'A two-state linear plant has one unreachable mode at −6 s⁻¹ and a reachable unstable mode. Which statement holds for unrestricted state feedback?',
      hint: 'Separate complete eigenvalue assignment from stabilizing only the unstable mode.',
      options: [
        {
          text: 'No feedback can stabilize a plant unless it is fully reachable.',
          feedback: 'An unreachable mode that already decays need not be moved to obtain stability.',
        },
        {
          text: 'Both eigenvalues can be assigned anywhere.',
          feedback: 'The unreachable mode retains its eigenvalue.',
        },
        {
          text: 'Stability is possible with one pole fixed at −6 s⁻¹.',
          feedback:
            'This is the stabilizable case even though arbitrary assignment of both poles is unavailable.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Assign the reachable mode to a stable location. Because the remaining mode is already stable, all modes can then decay.',
        },
      ],
      check: 'Changing the unreachable eigenvalue to +6 would prevent this conclusion.',
    },
    {
      kind: 'number',
      label: 'Position gain',
      unit: 'N/m',
      value: 14,
      abs: 0.005,
      slips: [
        {
          value: 18,
          feedback:
            'That is the desired total effective stiffness. Subtract the physical stiffness already present.',
        },
      ],
      prompt:
        'A force-controlled mass of 2 kg has spring stiffness 4 N/m. With negative position and velocity feedback, select the position gain for the target monic polynomial s² + 6s + 9.',
      hint: 'Match the constant coefficient (k + kₓ)/m to nine.',
      solution: [{ text: 'The total stiffness must be 2·9 = 18 N/m. Subtracting 4 N/m leaves kₓ = 14 N/m.' }],
      check: 'Substitution gives (4 + 14)/2 = 9 s⁻².',
    },
    {
      kind: 'choice',
      prompt:
        'A stable single-input loop uses u = −Kx + Nr and has nonzero command-to-output DC gain. Change the scalar N while keeping A, B and K fixed. Which property stays the same?',
      hint: 'Identify which terms multiply the state vector.',
      options: [
        {
          text: 'The nominal closed-loop poles.',
          feedback: 'Those poles come from A − BK, which does not contain N.',
        },
        {
          text: 'Initial force for a step from rest.',
          feedback: 'That request is Nr and changes when N changes.',
        },
        {
          text: 'The command-to-output DC gain.',
          feedback: 'For a nonzero channel the DC gain scales with N.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The homogeneous state dynamics are unchanged. N scales the external forcing and therefore affects response amplitudes.',
        },
      ],
      check: 'Saturation caused by a large reference command would break the assumed linear model.',
    },
    {
      kind: 'number',
      label: 'Equilibrium position change',
      unit: 'mm',
      value: -5,
      abs: 0.005,
      slips: [
        {
          value: 5,
          feedback: 'The additional load is signed negative. Retain its direction in the displacement.',
        },
      ],
      prompt:
        'A stable state-feedback stage has total effective stiffness 800 N/m and no integral action. With the reference fixed, an extra disturbance force of −4 N enters the actuator channel. Find the equilibrium position change in mm.',
      hint: 'At rest the incremental spring and feedback forces balance the added load.',
      solution: [{ text: 'The change is −4/800 m = −0.005 m = −5 mm.' }],
      check: 'A constant reference scaling cannot automatically remove a new unknown disturbance.',
    },
  ],
  assignment: {
    title: 'Assign poles on a translating cart',
    brief:
      'A cart obeys 2ẍ + 6ẋ + 4x = u + d in SI units. Use measured position and speed with u = −kₓx − kᵥẋ + Nr. Target poles are −3 and −4 s⁻¹. The actuator is limited to ±2 N. Consider a step from zero command and rest at x = 0 to a 0.10 m command, followed by a constant opposing load of 0.60 N.',
    deliverables: [
      'Form the state matrices with position first and verify reachability. Choose the feedback gains and N for nominal steady position tracking.',
      'Check initial effort and determine whether a purely linear step response is credible for this step.',
      'Calculate the loaded equilibrium and verify the actual required force. Propose a correction for a repeatable position offset and identify what must be checked after redesign.',
    ],
    review: [
      {
        text: 'A has rows (0,1) and (−2,−3), while B = [0,0.5]ᵀ. The determinant of [B,AB] is −0.25. Match s² + 7s + 12 to obtain kᵥ = 8 N·s/m and kₓ = 20 N/m. Choose N = 24 N/m.',
      },
      {
        text: 'From rest the initial requested effort is 2.4 N, exceeding the 2 N limit. The physical response starts with clipped effort. The nominal linear pole pair cannot predict the full transient.',
      },
      {
        text: 'At the loaded equilibrium 24x = 24·0.10 − 0.60 = 1.80 N, giving x = 0.075 m. The actuator supplies 0.90 N, consistent with 4x + 0.60 and within limits. A measured-load feedforward term or a redesigned integral loop could address the offset. Check stability, saturation and recovery under the revised design.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · State Feedback',
      url: 'https://fbswiki.org/wiki/index.php/State_Feedback',
      lookFor: 'Examine the reachability test and how a reference signal enters a state-feedback law.',
    },
    {
      title: 'Iqbal · State Variable Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/08%3A_State_Variable_Models',
      lookFor: 'Connect a physical state choice to the matrices in a linear realization.',
    },
    {
      title: 'Iqbal · Controllers for State Variable Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/09%3A_Controller_Design_for_State_Variable_Models',
      lookFor: 'Compare pole placement with reference tracking and integral augmentation.',
    },
  ],
} satisfies Week
