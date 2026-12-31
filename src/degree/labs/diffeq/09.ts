import drawing from '../../figures/labs/diffeq/09'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Does the flow regulator retain a positive equilibrium?',
  question:
    'A proposed change lowers the conductance of a modeled flow outlet. Can the system still maintain a positive steady flow, and how does the existing operating point respond to small disturbances?',
  predict:
    'For positive flow q, compare pressure p = aq − bq³ with p = sq. The constants a, b and s are positive. Start with s below a. As s grows, where does the positive intersection move? Can it disappear?',
  context: [
    t(
      'Use a scaled two-state teaching model. Flow q, pressure p and time are dimensionless. Positive q denotes forward flow. The simulator returns instantaneous derivatives at selected states, not successive observations along one trajectory.',
    ),
    t(
      'The inlet term has unknown positive coefficients a and b. The outlet flow is cp with c positive. Infer a, b and c from the calibration rows before using any reserved derivative pairs.',
      String.raw`\dot q=aq-bq^3-p,\qquad \dot p=q-cp`,
    ),
    t(
      'At equilibrium both derivatives vanish. A positive equilibrium must satisfy p = q/c and q² = (a − 1/c)/b. For a real two-state continuous-time Jacobian, a negative trace and positive determinant imply eigenvalues with negative real parts. Evaluate the nonlinear derivatives at the operating point.',
    ),
    t(
      'Accept the current fit only if every reserved derivative agrees within 0.005. The proposed outlet setting c = 0.50 must retain a strictly positive equilibrium to pass the additional screen.',
    ),
  ],
  record: {
    title: 'Rate samples at prescribed scaled states',
    method:
      'Synthetic derivative samples were generated from a common pair of polynomial rate laws. All printed entries are exact dimensionless values. Use the first three rows flagged 0 for parameter recovery. Reserve every row flagged 1 for testing the current model, before changing c.',
    columns: ['q', 'p', 'dq/dt', 'dp/dt', 'Check'],
    rows: [
      [0.5, 0, 0.625, 0.5, 0],
      [1, 0, 0.5, 1, 0],
      [0, 0.5, -0.5, -1, 0],
      [1, 0.5, 0, 0, 1],
      [0.8, 0.5, 0.188, -0.2, 1],
      [1.2, 0.5, -0.428, 0.2, 1],
      [1, 0.6, -0.1, -0.2, 1],
      [1, 0.4, 0.1, 0.2, 1],
    ],
  },
  tasks: [
    num(
      'Determine the inlet linear coefficient a from the two nonzero-flow calibration rows.',
      'Linear coefficient a',
      '',
      1.5,
      0.0005,
      'For p = 0 divide the first rate equation by q. The result is a line in q².',
      [
        t('The two rows give a − 0.25b = 1.25 and a − b = 0.5. The difference gives 0.75b = 0.75.'),
        t('Thus b = 1 and a = 1.5. The remaining calibration row gives −0.5c = −1 and hence c = 2.'),
      ],
      'The first rate law gives −0.5 when q = 0 and p = 0.5, independently of a and b.',
      [[0.5, 'At unit flow the observed ratio is a minus b. The cubic contribution has not vanished.']],
    ),
    num(
      'For the current outlet, compute the Jacobian trace at the positive equilibrium.',
      'Jacobian trace',
      '',
      -3.5,
      0.0005,
      'Substitute the positive stationary flow into the derivative a − 3bq², then include the pressure row’s diagonal derivative.',
      [
        t(
          'The fitted equilibrium is q = 1 and p = 0.5. The top-left derivative is 1.5 − 3 = −1.5 and the bottom-right derivative is −2.',
        ),
        t('The trace is −3.5. The off-diagonal terms are −1 and +1, so the determinant is 4.'),
      ],
      'A finite difference using 0.8 and 1.2 gives a nearby slope. A cubic has a nonzero centered-difference error at finite spacing.',
      [
        [
          -0.5,
          'This is the trace at the zero-flow equilibrium. Evaluate the Jacobian at the requested positive state.',
        ],
      ],
    ),
    num(
      'Find the critical positive outlet coefficient at which the positive equilibrium first meets zero as c decreases. Give four decimals.',
      'Critical c',
      '',
      2 / 3,
      0.000055,
      'A positive real root disappears when its squared flow reaches zero.',
      [
        t('At the boundary a − 1/c = 0. With a = 1.5, this gives c = 1/1.5 = 2/3.'),
        t(
          'The critical value is approximately 0.6667. A strictly positive equilibrium requires c greater than this value.',
        ),
      ],
      'At equality the zero-flow Jacobian has zero determinant, so a linear stability test there needs special care.',
      [[1.5, 'The coefficient c appears reciprocally in the equilibrium condition.']],
    ),
    decide(
      'Which decision fits both the reserved rate records and the proposed outlet requirement?',
      [
        [
          'Accept both because the current positive state is locally stable.',
          'Changing c changes the intersection and the Jacobian.',
        ],
        [
          'Retain the fit but reject the setting because a positive equilibrium is absent.',
          'The reserved rates agree. The new squared-flow equation has no positive real root.',
        ],
        [
          'Reject the fit because the rate magnitudes differ on opposite sides.',
          'A cubic generally gives asymmetric rates at finite offsets from a nonzero equilibrium.',
        ],
      ],
      1,
      'Check the reserved derivatives with c = 2 before substituting the proposed c in the equilibrium equation.',
      [
        t(
          'All reserved pairs match. At q = 0.8 and 1.2 with p = 0.5 the calculated flow rates are +0.188 and −0.428.',
        ),
        t(
          'At c = 0.50 the positive equilibrium would need q² = 1.5 − 2 = −0.5. The proposed setting fails the stated condition.',
        ),
      ],
      'This is a screening conclusion for the scaled model. It does not predict the complete transient of an actual regulator.',
    ),
  ],
  report: assignment(
    'Explain the stability boundary',
    'Characterize local behavior at the current positive state, verify a local slope using reserved data and assess whether changing to c = 0.80 would restore a locally stable positive state.',
    [
      'Give the current eigenvalues and compare an observed finite-difference slope with its derivative.',
      'Solve for the positive state at c = 0.80 and evaluate trace and determinant.',
      'State the scope of the conclusion and name missing evidence about a real actuator.',
    ],
    [
      t(
        'The current eigenvalues are −1.75 ± 0.96825i. The centered flow slope is (−0.428 − 0.188)/0.4 = −1.54, differing from −1.50 by the cubic correction −0.2².',
      ),
      t(
        'At c = 0.80, q² = 0.25, so q = 0.50 and p = 0.625. The inlet derivative is 0.75. Trace is −0.05 and determinant is 1 − 0.75·0.80 = 0.40. The state is locally asymptotically stable in the model.',
      ),
      t(
        'The small negative trace suggests weak decay. Check actual flow and pressure response under the new condition, including delays and saturation, before using this local model for a physical decision.',
      ),
    ],
  ),
  readings: [
    reading(
      'Jiří Lebl, Notes on Diffy Qs 8.1 · Linearization, critical points, and equilibria',
      'https://www.jirka.org/diffyqs/html/linearization_section.html',
      'Find an equilibrium by setting both rates to zero, then evaluate the derivative matrix at that state.',
    ),
    reading(
      'Jiří Lebl, Notes on Diffy Qs 8.2 · Stability and classification of isolated critical points',
      'https://www.jirka.org/diffyqs/html/nlinstability_section.html',
      'Relate the signs and discriminant of the characteristic polynomial to the local behavior.',
    ),
  ],
} satisfies Investigation
