import drawing from '../../figures/labs/circuits/03'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Which branch changed when the recorder was attached?',
  question:
    'A two-node sensor emulator passes its bench check. With a recorder attached, the source currents no longer match the drawing. Can the extra current be represented by a resistor?',
  predict:
    'A resistor between two nodes carries current only when their voltages differ. Predict what the supply readings could reveal if both node voltages were equal and the bridge current vanished.',
  context: [
    t(
      'In the DC model node A connects to ground through 2 kΩ and node B through 4 kΩ. An unknown resistor R joins A and B. Separate sources inject signed currents Iₐ and Iᵦ into their nodes. Negative injection means that source absorbs current. Voltages are relative to the same ground.',
    ),
    t(
      'Define bridge current positive from A to B. Use volts, milliamperes and kilohms. The recorder, when present, draws an extra unknown i from B to ground.',
      String.raw`j=\frac{V_A-V_B}{R},\qquad I_A=\frac{V_A}{2}+j,\qquad I_B=\frac{V_B}{4}-j+i`,
    ),
    t(
      'Fit R with the recorder absent. At the first attached reading infer the extra current drawn at B. Fit two candidates to that same reading, a constant current sink and a fixed shunt resistance. Require each subsequent B residual to be at most 0.010 mA in magnitude.',
    ),
  ],
  record: {
    title: 'Independent DC operating points',
    method:
      'Synthetic resistive balances. Use the printed inputs as exact. Trials 1 to 4 have no recorder. Trial 5 sets the sink current and shunt resistance for the two candidates. Reserve 6 and 7 for distinguishing the two proposed models.',
    columns: ['Trial', 'A (V)', 'B (V)', 'Iₐ (mA)', 'Iᵦ (mA)'],
    rows: [
      [1, 1, 0.6, 0.9, -0.25],
      [2, 0.4, 0.8, -0.2, 0.6],
      [3, 1.2, 1.2, 0.6, 0.3],
      [4, 0.2, 0.8, -0.5, 0.8],
      [5, 1.4, 1.6, 0.5, 1],
      [6, 1.6, 0.8, 1.6, -0.4],
      [7, 0.8, 1.2, 0, 1],
    ],
  },
  tasks: [
    num(
      'Infer the bridge resistance using trial 1 and check it with the reversal in trial 2.',
      'Bridge resistance',
      'kΩ',
      1,
      0.0005,
      'The A shunt draws Vₐ/2 mA. The rest of the injected current crosses the bridge.',
      [
        t(
          'At trial 1 the bridge carries 0.9 − 0.5 = 0.4 mA under 1.0 − 0.6 = 0.4 V. Their ratio gives 1 kΩ.',
        ),
        t(
          'At trial 2 the bridge voltage is −0.4 V and its current is −0.2 − 0.2 = −0.4 mA, giving the same positive resistance.',
        ),
      ],
      'Trial 3 confirms both ground branches but has zero bridge voltage, so it cannot determine R on its own.',
      [[0.4 / 0.9, 'The A source supplies its shunt as well as the bridge. Subtract the shunt current.']],
    ),
    num(
      'How much additional current does the recorder draw in trial 5?',
      'Recorder draw',
      'mA',
      0.4,
      0.0005,
      'Add the node balances to remove the bridge current. Subtract both known currents to ground.',
      [
        t(
          'The combined injection is 0.5 + 1.0 = 1.5 mA. Known ground currents sum to 1.4/2 + 1.6/4 = 1.1 mA.',
        ),
        t('The difference is 0.4 mA. At 1.6 V this could be a 4 kΩ shunt or the proposed constant sink.'),
      ],
      'This single operating point gives both candidate models the same prediction.',
      [
        [
          0.6,
          'The B source also feeds a bridge current toward A. Include that branch or use the two-node balance.',
        ],
      ],
    ),
    num(
      'For trial 6 compute the signed B current residual under the constant-sink model, observed minus predicted.',
      'Constant-sink residual',
      'mA',
      -0.2,
      0.0005,
      'Keep the extra current inferred in trial 5 fixed. Include the signed bridge current from A to B.',
      [
        t('The bridge contributes 0.8 mA into B. The predicted injection is 0.8/4 − 0.8 + 0.4 = −0.2 mA.'),
        t('The recorded injection is −0.4 mA. Observed minus predicted is −0.2 mA, outside the gate.'),
      ],
      'The observed negative injection is consistent with a source absorbing some current arriving over the bridge.',
      [[0.2, 'Use the signed source reading minus its prediction even when both values are negative.']],
    ),
    decide(
      'Which equivalent circuit should the next DC calculation use?',
      [
        [
          'Use a constant current sink because it fits the first attached point.',
          'At the held voltages its current is too large by 0.200 and 0.100 mA.',
        ],
        [
          'Use a 4 kΩ recorder shunt in parallel with the existing B shunt.',
          'The two held residuals vanish at the printed precision and the original A balance still closes.',
        ],
        [
          'Disconnect the bridge in the model whenever the B source current is negative.',
          'Negative source injection is permitted. It does not indicate an open branch.',
        ],
      ],
      1,
      'Recover i from the combined current balance at both held voltages and compare voltage divided by i.',
      [
        t(
          'Trials 6 and 7 give 0.200 and 0.300 mA for i. The corresponding voltages of 0.8 and 1.2 V both yield 4 kΩ.',
        ),
        t(
          'The resistor candidate passes the held checks. Over the tested range the resulting combined B-to-ground resistance is 2 kΩ.',
        ),
      ],
      'A matching DC resistance cannot establish the recorder’s response to rapid signals.',
    ),
  ],
  report: assignment(
    'Check the equivalent circuit by power balance',
    'Use trial 6 to calculate the signed power supplied by each source, the power dissipated by each of the four resistors and the total mismatch. Explain how the sign of the B reading enters the audit.',
    [
      'State current and delivery signs.',
      'List both source contributions and four resistor powers in milliwatts.',
      'Check the power residual and describe the limits of the equivalent model.',
    ],
    [
      t(
        'Positive injection at positive voltage supplies power. Source A gives 1.6 × 1.6 = 2.56 mW. Source B gives 0.8 × (−0.4) = −0.32 mW, so net delivery is 2.24 mW.',
      ),
      t(
        'The A shunt dissipates 1.28 mW, each B shunt dissipates 0.16 mW and the bridge dissipates 0.64 mW. These sum to 2.24 mW.',
      ),
      t(
        'The residual is zero at the displayed precision. This supports a passive shunt representation for these static readings. Frequency dependence and operation beyond the tested voltages still need characterization.',
      ),
    ],
  ),
  readings: [
    reading(
      'MIT 6.002 · Basic circuit analysis method',
      'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l2/',
      'Compare KCL at a single node with the sum of two neighboring node equations.',
    ),
  ],
} satisfies Investigation
