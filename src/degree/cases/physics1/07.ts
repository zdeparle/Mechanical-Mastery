import drawings from '../../figures/cases/physics1/07'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  drawings,
  title: 'Will the sample stay on the shuttle?',
  weeks: ['01', '04', '05', '07'],
  setup:
    'A sample speeds up while approaching the rear of its moving platform. In which frame would you check whether it stays aboard?',
  main: {
    brief:
      'A 1.20 kg sample slides across a horizontal shuttle. In the laboratory, right is positive. Initial velocities are +0.600 m/s for the sample and +3.40 m/s for the shuttle. A drive holds the shuttle speed fixed. The point sample starts 1.400 m ahead of the rear edge. The normal force equals its weight, g = 9.80 m/s² and the kinetic friction coefficient is 0.290. Neglect other horizontal forces, rotation and drive losses. Once velocities match, the sample rides with the shuttle.',
    tasks: [
      num(
        'On a sufficiently long deck, what rearward distance does the sample use before sliding ends?',
        'Relative travel',
        'm',
        1.379310344827586,
        0.000055,
        'Integrate the speed difference until it vanishes.',
        [
          t(
            'Kinetic friction acts to the right on the sample, giving acceleration 0.290 × 9.80 = 2.842 m/s². The initial slip speed is 2.80 m/s.',
          ),
          t(
            'Slip falls linearly to zero in 2.80/2.842 ≈ 0.98522 s. Its triangular area gives 1.37931 m.',
            String.raw`s_{\rm slip}=\frac{(V-v_0)^2}{2\mu_k g}`,
          ),
        ],
        'The remaining deck allowance is about 20.69 mm.',
        [[1.9704433497536944, 'That is laboratory distance. The rear edge moves too.']],
      ),
      num(
        'How much positive work does the drive supply during this sliding interval?',
        'Drive work',
        'J',
        11.424,
        0.00051,
        'Use the force and displacement at the drive.',
        [
          t(
            'Friction on the shuttle is −3.4104 N. The drive supplies +3.4104 N. Its impulse equals the sample momentum increase, 1.20 × 2.80 = 3.36 N·s.',
          ),
          t(
            'Since the drive acts at a constant speed, its work is speed times impulse, 3.40 × 3.36 = 11.424 J.',
          ),
        ],
        'Drive work and friction work on the shuttle cancel.',
        [[6.72, 'That is the sample energy gain. Include sliding losses.']],
      ),
      num(
        'Find the mechanical energy converted to heat at the contact during sliding.',
        'Contact heat',
        'J',
        4.704,
        0.00051,
        'The two contact forces have opposite signs but act at different velocities. Use their total power.',
        [
          t(
            'Integrate friction magnitude times relative speed to obtain force times slip distance.',
          ),
          t(
            'The result is 3.4104 × 1.3793103 ≈ 4.704 J. The remaining drive work becomes sample kinetic energy.',
          ),
        ],
        'The sample gains 0.5 × 1.20 × (3.40² − 0.600²) = 6.720 J. Together the two contributions close the drive balance.',
      ),
      decide(
        'Which explanation reconciles the horizontal momentum and energy changes?',
        [
          [
            'The contact pair cancels, so the two bodies conserve momentum.',
            'The drive supplies an external impulse throughout sliding.',
          ],
          [
            'The drive adds momentum and sliding dissipates energy.',
            'Friction does positive work on the slower sample and more negative work on the faster shuttle.',
          ],
          [
            'Both bodies lose kinetic energy and momentum to friction.',
            'Friction accelerates the sample in the laboratory. The drive offsets the opposite impulse on the shuttle.',
          ],
        ],
        1,
        'Compare the sample and whole-system balances.',
        [
          t('The shuttle has no net force. External drive impulse increases sample momentum.'),
          t(
            'Opposite contact forces cancel in the force sum. Their powers involve different velocities and leave a net loss.',
          ),
        ],
        'At equal velocities the contact power difference vanishes.',
      ),
    ],
    defend:
      'Show that the finite deck supports the full calculation. Explain why multiplying friction magnitude by the laboratory travel of the sample gives the wrong heat.',
    review: [
      t(
        'Integrated shuttle speed minus sample speed gives 1.37931 m of slip, inside the available length.',
      ),
      t(
        'The drive acts through the shuttle displacement. Friction on the sample acts through a shorter displacement.',
      ),
      t(
        'The energy ledger is 11.424 J supplied, 6.720 J gained by the sample and 4.704 J dissipated. The drive impulse prevents use of isolated-system momentum conservation.',
      ),
    ],
  },
  transfer: {
    brief:
      'Now give the shuttle mass 2.80 kg. At 0.300 s disconnect the drive without impulse and let the shuttle coast. Keep the initial velocities and friction. This shorter deck permits 1.185 m of rearward slip. The transfer requires a common laboratory speed of at least 2.80 m/s. Compute a candidate motion on unlimited deck, then check its validity.',
    tasks: [
      num(
        'What common speed follows disconnection?',
        'Coasting speed',
        'm/s',
        2.81578,
        0.0000051,
        'Update the sample speed to the disconnect instant before applying momentum conservation.',
        [
          t(
            'The sample reaches 0.600 + 2.842 × 0.300 = 1.4526 m/s. The shuttle still travels at 3.40 m/s.',
          ),
          t(
            'After disconnection the combined horizontal impulse is zero. The mass-weighted speed is (1.20 × 1.4526 + 2.80 × 3.40)/4 = 2.81578 m/s.',
          ),
        ],
        'This speed lies between both velocities at disconnection.',
        [
          [
            2.56,
            'That conserves momentum from initial contact and omits the first 0.300 s of drive impulse.',
          ],
        ],
      ),
      num(
        'How much relative deck travel is used from first contact through the candidate speed match?',
        'Total slip',
        'm',
        1.1791502413793102,
        0.000055,
        'Integrate the relative speed in two pieces. After release both accelerations reduce the speed difference.',
        [
          t('The first interval consumes 0.300(2.80 + 1.9474)/2 = 0.71211 m.'),
          t(
            'The shuttle now decelerates at 3.4104/2.80 = 1.218 m/s². The slip speed falls at 4.060 m/s². The second interval uses 1.9474²/(2 × 4.060) ≈ 0.46704 m.',
          ),
          t('Total relative travel is 1.17915 m.'),
        ],
        'Slip stops at roughly 0.780 s after contact, earlier than with continuous drive.',
      ),
      decide(
        'What disposition does this model support for the shorter deck?',
        [
          [
            'The length check fails.',
            'Including shuttle deceleration reduces total rearward slip sufficiently.',
          ],
          [
            'The speed check fails.',
            'During coasting the combined momentum still includes the earlier drive impulse.',
          ],
          [
            'Both checks pass.',
            'The common speed and available length both clear their respective limits.',
          ],
        ],
        2,
        'Check the greatest slip before comparing the terminal speeds.',
        [
          t(
            'Rearward slip increases until the common speed is reached. The rear clearance remaining is about 5.85 mm.',
          ),
          t(
            'The common speed clears the minimum by 0.01578 m/s. No continuing horizontal force requires further friction.',
          ),
        ],
        'Small margins would warrant a separate uncertainty analysis if input ranges were supplied.',
      ),
    ],
    defend:
      'Identify precisely when the pair becomes isolated horizontally. Explain why checking position at the candidate matching instant also checks every earlier instant.',
    review: [
      t(
        'Adding the initial drive impulse of 1.02312 N·s to starting momentum confirms the speed at matching.',
      ),
      t(
        'Relative velocity retains one sign across the acceleration change. The final sliding position controls clearance.',
      ),
    ],
  },
  rubric: [
    'Did I measure available deck length in the same frame as slip?',
    'Did my energy balance distinguish contact heat from work on one body?',
    'Did I apply momentum conservation only after the drive impulse ended?',
  ],
} satisfies StudyCase
