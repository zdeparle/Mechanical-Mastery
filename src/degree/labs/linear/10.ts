import drawing from '../../figures/labs/linear/10'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Predict the ready fraction of a tool pool',
  question:
    'A shop rotates tools between ready and service states. Does the normal transfer matrix support a six-cycle readiness target, and can it be reused for a different shift?',
  predict:
    'Predict what the sum of the two state entries should do if no tools enter or leave. Does conserving that sum force the ready fraction to stay fixed?',
  context: [
    t(
      'Use a column vector z of ready and service percentages, in that order. The modeled mean next-cycle state is Az. Within a shift type, transitions use constant fractions independent of the current mix. Entries represent expected proportions, so individual tool counts need not be integers after a prediction.',
    ),
    t(
      'Infer the columns of A from the two pure starting mixes. A conserved total requires each column to sum to one. A stationary mix is an eigenvector with eigenvalue one normalized to a total of 100.',
      String.raw`A\mathbf z_*=\mathbf z_*,\qquad R_*+S_*=100`,
    ),
    t(
      'The remaining eigenvalue describes the factor multiplying departures along a zero-total direction. Test whether each shift type agrees with the normal matrix to within 1 percentage point in both output channels. Require a predicted mean ready fraction of at least 70% after six normal cycles from all tools in service.',
    ),
  ],
  record: {
    title: 'Expected transfers for controlled starting mixes',
    method:
      'Synthetic transition records were calculated from two shift-specific rules. The printed percentages are exact case means. Shift 0 is normal and shift 1 is an alternate staffing pattern. Calibrate with the first two rows only and reserve all mixed starts for checking the normal matrix.',
    columns: ['Shift', 'Ready in (%)', 'Service in (%)', 'Ready out (%)', 'Service out (%)'],
    rows: [
      [0, 100, 0, 90, 10],
      [0, 0, 100, 30, 70],
      [0, 80, 20, 78, 22],
      [0, 20, 80, 42, 58],
      [0, 50, 50, 60, 40],
      [1, 50, 50, 55, 45],
      [1, 20, 80, 34, 66],
    ],
  },
  tasks: [
    num(
      'Find the ready percentage of the normal stationary mix.',
      'Stationary ready fraction',
      '%',
      75,
      0.0005,
      'At equilibrium the expected flow from ready to service balances the opposite flow.',
      [
        t(
          'The normal transition columns are (0.90,0.10) and (0.30,0.70). A stationary mix must satisfy 0.10R = 0.30S.',
        ),
        t('With R + S = 100, this gives R = 75 and S = 25.'),
      ],
      'Applying the normal matrix to (75,25) returns the same state.',
      [
        [
          90,
          'Ninety percent is the chance of remaining ready in one step. The stationary mix also includes returns from service.',
        ],
      ],
    ),
    num(
      'Determine the eigenvalue acting on the zero-total displacement (1,−1).',
      'Departure multiplier',
      '',
      0.6,
      0.0005,
      'The image of this vector is the first column minus the second.',
      [
        t('The difference between the two transition columns is (0.60,−0.60).'),
        t(
          'This is 0.60 times (1,−1). A departure from the stationary mix with the same total therefore shrinks by a factor of 0.60 each cycle.',
        ),
      ],
      'The sum of eigenvalues 1 + 0.60 equals the matrix trace 0.90 + 0.70.',
      [
        [
          1,
          'The unit eigenvalue belongs to the stationary direction. The requested direction changes the mixture at fixed total.',
        ],
      ],
    ),
    num(
      'From an all-service start, predict the ready percentage after six normal cycles. Report to three decimals.',
      'Ready at cycle six',
      '%',
      75 * (1 - 0.6 ** 6),
      0.00055,
      'Subtract the stationary ready percentage from the all-service starting value. Apply the departure multiplier six times, then add the stationary percentage back.',
      [
        t(
          'The initial vector is (75,25) − 75(1,−1). After six cycles the stationary part remains and the deviation is multiplied by 0.60⁶.',
        ),
        t('Divide the ready entry by the total of 100. The ready fraction is 0.75(1 − 0.60⁶) = 0.715008, or 71.501% to three decimals.'),
      ],
      'Cycle five gives only 69.168%, so the threshold is crossed on cycle six.',
      [
        [
          75,
          'That is the limiting percentage. The initial deviation remains partly present after six cycles.',
        ],
      ],
    ),
    decide(
      'Which staffing claim does the validation record support?',
      [
        [
          'Conservation of pool size validates both shift forecasts.',
          'The output total can agree even with incorrect transfers between states.',
        ],
        [
          'Only the normal shift supports the six-cycle target.',
          'The alternate shift gives materially fewer ready tools than the normal rule predicts.',
        ],
        [
          'The normal model predicts that every observed pool will reach exactly 75% ready.',
          'The model predicts means and convergence to a limit. It supplies no guarantee for a finite random pool.',
        ],
      ],
      1,
      'Compare rows with identical input mixes across the two shift types.',
      [
        t(
          'The normal checks predict 78, 42 and 60% ready, matching all three rows. For the alternate shift the same inputs predict 60 and 42% compared with 55 and 34%.',
        ),
        t('The alternate misses are 5 and 8 percentage points. Neither meets the one-point limit.'),
      ],
      'The paired service errors have opposite signs and equal magnitudes because totals are conserved.',
    ),
  ],
  report: assignment(
    'Separate model validity from a staffing guarantee',
    'Use the two alternate-shift checks to propose a new column-conserving model. Identify what must happen before relying on it for a six-cycle plan.',
    [
      'Recover its two ready-output coefficients from the mixed inputs.',
      'Report the new stationary mix and six-cycle prediction from all-service.',
      'Explain the need for independent validation before applying this new estimate to staffing.',
    ],
    [
      t(
        'Let a and b be alternate ready-output coefficients. The two rows give 50a + 50b = 55 and 20a + 80b = 34. Thus a = 0.90 and b = 0.20. Complement each coefficient for the service row.',
      ),
      t(
        'Balance gives 0.10R = 0.20S, so the stationary ready fraction is two thirds. The departure multiplier is 0.70. After six cycles the predicted ready fraction is (2/3)(1 − 0.70⁶) ≈ 58.823%. This misses the target even as a mean.',
      ),
      t(
        'These two mixed starts now serve as fitting data for the alternate matrix. Obtain additional mixtures and consecutive-cycle records before accepting that model. A guarantee about actual tool counts also needs a variation model.',
      ),
    ],
  ),
  readings: [
    reading(
      'Georgia Tech Interactive Linear Algebra · Eigenvalues and Eigenvectors',
      'https://textbooks.math.gatech.edu/ila/eigenvectors.html',
      'Use invariant directions to distinguish a fixed mixture from a decaying zero-total perturbation.',
    ),
    reading(
      'Georgia Tech Interactive Linear Algebra · The Characteristic Polynomial',
      'https://textbooks.math.gatech.edu/ila/characteristic-polynomial.html',
      'Check the second eigenvalue from the characteristic polynomial of the reconstructed matrix.',
    ),
  ],
} satisfies Investigation
