import drawings from '../../figures/cases/physics1/14'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'How much stroke does a capture carriage require?',
  weeks: ['05', '06', '07', '12'],
  setup:
    'A slider latches to a parked carriage before compressing a spring. Where should your calculation change models, and what carries across that boundary?',
  main: {
    brief:
      'On a horizontal rail a 0.500 kg slider traveling at +3.00 m/s latches to a stationary 1.000 kg carriage. Take laboratory right as positive and capture as instantaneous. At x = 0 the pair immediately meets a relaxed 100 N/m spring. During compression a constant resistance of 2.00 N opposes motion. Ignore rotation and other horizontal forces after capture. The travel limit is x = 105 mm. Nominal capture has zero external horizontal impulse. Allow −0.030 to +0.030 N·s during capture alone for the range check.',
    tasks: [
      num(
        'Find the nominal change in translational kinetic energy during capture, final minus initial.',
        'Energy change',
        'J',
        -1.5,
        0.00051,
        'Balance momentum first. Evaluate energies in one frame.',
        [
          t(
            'Initial momentum is 0.500 × 3.00 = 1.50 kg·m/s. Dividing by the combined 1.50 kg gives a shared velocity of +1.00 m/s.',
          ),
          t('Kinetic energy changes from 2.250 J to 0.750 J, giving −1.500 J.'),
        ],
        'Relative speed vanishes while total momentum stays fixed.',
        [
          [
            1.5,
            'That is the positive magnitude of the loss. Report final energy minus initial energy.',
          ],
          [0, 'Sticking conserves total momentum here. Relative motion disappears during capture.'],
        ],
      ),
      num(
        'Find nominal compression at the first stop.',
        'First stop',
        'mm',
        104.09673645990856,
        0.0051,
        'Start the work balance immediately after latching.',
        [
          t(
            'Use metres for x. The spring stores 50x² joules and the resistance removes 2x joules. Their sum must equal the available 0.750 J.',
          ),
          t(
            'The positive root is about 0.104097 m, or 104.097 mm. The negative root is outside compression.',
            String.raw`x=\frac{-2+\sqrt{2^2+4(50)(0.750)}}{100}\ \mathrm m`,
          ),
        ],
        'With no resistance the spring would need about 122.47 mm, farther than this result.',
        [[Math.sqrt(1.5 / 100) * 1000, 'That ignores energy transferred by the 2 N resistance.']],
      ),
      num(
        'Allow the full impulse range. What unconstrained stroke reaches zero speed in the most demanding trial?',
        'Required stroke',
        'mm',
        106.51482126612676,
        0.0051,
        'Maximize post-capture momentum magnitude.',
        [
          t(
            'Post-capture momentum remains positive, from 1.47 to 1.53 kg·m/s. Speed spans 0.980 to 1.020 m/s. The largest initial energy for compression is 0.7803 J.',
          ),
          t(
            'Solving 50x² + 2x = 0.7803 gives 106.515 mm. The function increases for nonnegative x, so larger energy always requires more travel.',
          ),
        ],
        'The opposite impulse endpoint gives 101.680 mm.',
      ),
      decide(
        'Which claim about the limited carriage can the model support?',
        [
          [
            'No trial reaches the stop before turning.',
            'The largest permitted capture impulse leaves more energy than the spring and resistance can absorb in 105 mm. Compare those two energies before ruling out contact.',
          ],
          [
            'Every trial reaches the stop and rebounds.',
            'Some trials stop earlier. No law for impact with the travel limit is supplied.',
          ],
          [
            'Some trials hit the limit while still moving.',
            'Compare available energy with all the work done before reaching the boundary.',
          ],
        ],
        2,
        'Calculate the energy absorbed by the spring and resistance over the actual stroke.',
        [
          t('At 0.105 m the spring and resistance account for 50(0.105)² + 2(0.105) = 0.76125 J.'),
          t(
            'The largest trial still has 0.01905 J of translation at that point. The nominal trial cannot reach it.',
          ),
        ],
        'Unconstrained stroke quantifies how much travel is needed.',
      ),
    ],
    defend:
      'Justify the worst impulse direction. Explain why a translational energy change alone cannot identify the energy dissipated inside the latch.',
    review: [
      t(
        'During capture the external impulse J changes total momentum. The compression interval starts with kinetic energy determined by that momentum.',
        String.raw`p^+=m_s v_s+J,\qquad \frac{(p^+)^2}{2M}=\frac12 kx^2+Fx`,
      ),
      t('The positive endpoint increases needed stroke from 104.097 to 106.515 mm.'),
      t(
        'Latch dissipation also requires external work from force and application-point velocity, plus any other energy storage or losses.',
      ),
    ],
  },
  transfer: {
    brief:
      'Use the zero-impulse trial again and start a new clock at maximum compression. The spring pushes only while compressed. At rest only a holding element opposes the spring. It can supply any force up to 9.50 N in magnitude. If motion resumes, the element releases and the 2.00 N resistance opposes sliding in either direction. Compare this element with an alternative rated at 11.0 N. Assume rest persists whenever static balance is possible.',
    tasks: [
      num(
        'Find the least static holding capacity that can keep the pair at its nominal turning point.',
        'Required capacity',
        'N',
        10.409673645990856,
        0.00051,
        'Test static balance first.',
        [
          t('The spring pushes left. The holder must supply kx to the right.'),
          t(
            'Multiplication gives 100 × 0.10409674 ≈ 10.4097 N. Sliding resistance alone cannot decide rest.',
          ),
        ],
        'Capacity is an upper bound. A stronger element supplies only the force needed for balance.',
      ),
      num(
        'For the 9.50 N element, when does the spring first lose contact after the clock starts?',
        'First separation',
        's',
        0.22179132223773432,
        0.0000051,
        'During leftward motion the resistance points right. Shift the coordinate by the new force-balance position and solve a cosine motion.',
        [
          t(
            'The smaller element cannot hold. On return the equation is 1.50 x″ = 2 − 100x. The shifted equilibrium is xₑ = 0.020 m.',
            String.raw`x(t)=x_e+(x_{\max}-x_e)\cos\!\left(\sqrt{k/M}\,t\right)`,
          ),
          t('Setting the cosine to −0.020/(0.10409674 − 0.020) gives 0.221791 s.'),
        ],
        'At a quarter period 20 mm of compression remains.',
        [
          [
            Math.PI / (2 * Math.sqrt(100 / 1.5)),
            'A quarter period reaches the shifted equilibrium. The spring is still compressed there.',
          ],
        ],
      ),
      decide(
        'What would a simulated contact flag show 0.230 s after each turning point?',
        [
          [
            'Spring contact in the 11.0 N trial alone.',
            'Only the weaker element permits return.',
          ],
          [
            'Spring contact in both trials.',
            'Instantaneous rest requires a force balance to persist.',
          ],
          [
            'Spring contact in neither trial.',
            'Check static capacity before assigning a sliding direction.',
          ],
        ],
        0,
        'Test static balance before timing the return.',
        [
          t('The 11.0 N element supports the needed force. The pair remains stationary.'),
          t(
            'With the smaller element the pair leaves the spring moving left and cannot reverse under resistance alone.',
          ),
        ],
        'No tensile spring force acts after contact ends.',
      ),
    ],
    defend:
      'Explain why one quarter of an undamped period gives the wrong contact time. Check the return speed sign and whether the pair could stop before separation.',
    review: [
      t(
        'For the weaker element, force changes sign at 0.020 m. The pair passes that location moving left.',
      ),
      t(
        'Subtracting return friction work from released elastic energy gives about 0.33361 J at separation, so velocity is about −0.667 m/s. The stronger element prevents sliding.',
      ),
    ],
  },
  rubric: [
    'Did I distinguish momentum during capture from work during compression?',
    'Did I stop the prediction at the travel limit when necessary?',
    'Did I test the static law before reversing friction and shifting equilibrium?',
  ],
} satisfies StudyCase
