import drawing from '../../figures/labs/controls/09'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Which derivative signal keeps the slide drive out of saturation?',
  question:
    'An offline replay shows a force spike whenever the position command changes. Can changing only the derivative input eliminate clipping on both command edges?',
  predict:
    'At an abrupt command change the encoder may hardly move. Predict what a backward difference of position error will report compared with a difference of measured position alone.',
  context: [
    t(
      'Replay the same recorded command r and position y through two controllers. The interval is 20 ms. Use Kp = 3 N/mm and Kd = 0.20 N·s/mm. The integral term is disabled. Before the first sample both signals are zero.',
    ),
    t(
      'Controller E differentiates tracking error. Controller M differentiates measured position with a minus sign. Each uses the current error for proportional action. Define Δ as the current reading minus the preceding reading.',
      String.raw`u_E=K_p(r-y)+K_d\frac{\Delta r-\Delta y}{h},\qquad u_M=K_p(r-y)-K_d\frac{\Delta y}{h}`,
    ),
    t(
      'Clip each requested force to the interval from −5 to +5 N for delivery. Commands are held for one full interval, including the last. Prefer the controller that avoids all clipping on this replay. Do not infer the resulting motion without a plant model.',
    ),
  ],
  record: {
    title: 'Independent command and encoder trace',
    method:
      'Synthetic position record for a reference step and partial reversal. Use nominal times and the printed hundredths of a millimetre as exact inputs for the replay. Only the encoder positions from 100 ms onward are reserved. Use the command history to isolate the change in requested force at the second edge.',
    columns: ['Time (ms)', 'Command (mm)', 'Encoder (mm)'],
    rows: [
      [0, 0, 0],
      [20, 1, 0.01],
      [40, 1, 0.12],
      [60, 1, 0.34],
      [80, 1, 0.65],
      [100, 0.4, 0.78],
      [120, 0.4, 0.7],
      [140, 0.4, 0.53],
      [160, 0.4, 0.43],
    ],
  },
  tasks: [
    num(
      'What unclipped force does E request at 20 ms?',
      'First E request',
      'N',
      12.87,
      0.005,
      'Use the change from zero tracking error. Express the sample interval in seconds.',
      [
        t('The error becomes 1 − 0.01 = 0.99 mm. Proportional action gives 2.97 N.'),
        t('Derivative action adds 0.20 × 0.99/0.020 = 9.90 N. The request is 12.87 N before limiting.'),
      ],
      'The delivered force cannot exceed 5 N on this actuator.',
      [[5, 'That is the clipped force. Reconstruct the controller output before applying the limit.']],
    ),
    num(
      'At 100 ms what is the signed request of E minus the request of M before clipping?',
      'Edge difference',
      'N',
      -6,
      0.005,
      'Cancel the common proportional and measured-rate terms algebraically.',
      [
        t('Only Kd Δr/h distinguishes these two requests. The command changes from 1 to 0.4 mm.'),
        t(
          'Multiplying −0.60 mm by 0.20/0.020 gives −6 N. For this edge E requests −8.44 N and M requests −2.44 N.',
        ),
      ],
      'Between edges the two formulas request identical forces for the recorded signals.',
      [[6, 'The command falls on the second edge, giving a negative signed difference.']],
    ),
    num(
      'Sum the absolute difference between requested and delivered force for E times the hold duration over the complete record.',
      'Clipped impulse magnitude',
      'N·s',
      0.2262,
      0.00005,
      'Find every request outside the limits. Integrate the absolute excess at each hold, including both signs.',
      [
        t(
          'Only 20 and 100 ms exceed a limit. The rejected magnitudes are 12.87 − 5 = 7.87 N and 8.44 − 5 = 3.44 N.',
        ),
        t('Their sum times 0.020 s is 0.2262 N·s. This metric counts rejected effort in both directions.'),
      ],
      'The signed difference would partly cancel over the two events.',
      [
        [
          0.0886,
          'That result permits opposite signed clipping errors to cancel. The requested measure adds their magnitudes.',
        ],
      ],
    ),
    decide(
      'Which conclusion is supported by this replay?',
      [
        [
          'Controller M avoids clipping on this record.',
          'It removes command-step derivative action while retaining measured-rate feedback. Check tracking and noise in a closed-loop model.',
        ],
        [
          'Controller M has no derivative response to encoder noise.',
          'Both laws include a backward difference of the measured signal.',
        ],
        [
          'The recorded positions prove the same settling time under both controllers.',
          'The two sequences were evaluated on a common record. They would deliver different forces to a moving plant.',
        ],
      ],
      0,
      'Compare the largest absolute M request with 5 N and ask where the position record came from.',
      [
        t(
          'Controller M requests 2.87 N on the upward edge and −2.44 N on the downward edge. All other M magnitudes are below 2.87 N.',
        ),
        t('It passes the replay gate. Future encoder motion could change when M actually drives the plant.'),
      ],
      'A gradual command ramp would spread the extra derivative contribution over multiple holds.',
    ),
  ],
  report: assignment(
    'Specify a noise check for the revised drive',
    'Provide a reproducible clipping audit. Then bound the change of M’s requested force if each encoder reading has an independent bounded error of up to ±0.01 mm in either direction. Use worst-case signs and keep the command fixed.',
    [
      'List both peak absolute requests and clipped intervals.',
      'Bound the current and previous sample error contributions together.',
      'Check remaining force headroom and state what a closed-loop test must still establish.',
    ],
    [
      python(
        'Inspect the two controller replays before clipping.',
        `r = [0,1,1,1,1,.4,.4,.4,.4]
y = [0,.01,.12,.34,.65,.78,.70,.53,.43]
for edge in (1, 0):
    u = [0]
    for i in range(1, len(r)):
        d = edge*(r[i]-r[i-1]) - (y[i]-y[i-1])
        u.append(3*(r[i]-y[i]) + 10*d)
    print(round(max(map(abs, u)), 2), [20*i for i,v in enumerate(u) if abs(v)>5])`,
        `12.87 [20, 100]
2.87 []`,
        'The times in the list are the start of each clipped 20 ms hold.',
      ),
      t(
        'With encoder error δ, the force error is −13δ at the current sample plus 10δ from the previous sample in N for errors entered in mm. Opposite signs can add to 0.23 N.',
      ),
      t(
        'A conservative M peak of 2.87 + 0.23 = 3.10 N leaves 1.90 N of headroom on the record. Recheck closed-loop tracking, overshoot and measured-rate noise before replacing the drive law.',
      ),
    ],
  ),
  readings: [
    reading(
      'Åström and Murray · PID Control',
      'https://fbswiki.org/wiki/index.php/PID_Control',
      'Locate derivative action on the measurement path and relate abrupt setpoint changes to actuator demand.',
    ),
  ],
} satisfies Investigation
