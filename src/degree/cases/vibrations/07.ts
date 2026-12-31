import drawings from '../../figures/cases/vibrations/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Why do the two displacement probes disagree?',
  weeks: ['04', '05', '06'],
  setup: 'A small rotor sits on a shaking table. One probe rides with the table and another references the laboratory floor. Can a rotor imbalance reduce the reading of either probe? Give a phase argument before calculating.',
  main: {
    brief: 'A horizontal single-mode model has total translating mass 6.00 kg, stiffness 60.0 kN/m and viscous damping 96.0 N·s/m. Both spring and damper connect the housing to the moving table. Let x be absolute housing displacement, y table displacement and z = x − y mount travel. The table moves as y = 0.200 cos(90t) mm, t in seconds. A synchronous single-plane rotor unbalance U = 800 g·mm applies a horizontal force with amplitude UΩ² at Ω = 90 rad/s. During the test that force is 180° out of phase with y. Assume linear steady harmonic response and neglect other inputs. Limits are 0.750 mm peak mount travel and 0.390 mm peak absolute housing displacement. Use the real part of complex amplitudes times exp(iΩt).',
    tasks: [
      num('What peak displacement does the table-mounted probe read?',
        'Peak relative travel', 'mm', 0.2265071976602033, 0.0003,
        'Write Newton’s law for x and substitute x = y + z. The effective force due to the table depends on acceleration.', [
          t('The effective table input is in phase with displacement. The rotor force opposes it.', String.raw`(k-m\Omega^2+\mathrm i c\Omega)Z=\Omega^2(mY-U)=9.72-6.48=3.24\ \mathrm N`),
          t('Use the magnitude of the complex dynamic stiffness.', String.raw`|Z|=\frac{3.24}{|11400+\mathrm i8640|}=0.22651\ \mathrm{mm}`),
        ], 'The base alone produces a larger relative response. The rotor cancels part of its effective force.', [
          [1.132536, 'This adds the full amplitudes. The imposed phase puts the two effective forces in opposition.'],
          [0.054, 'Dividing by static stiffness neglects both inertia and viscous reaction at this speed.'],
        ]),
      num('What peak displacement does the floor-referenced probe read?',
        'Absolute peak', 'mm', 0.40436773639808027, 0.0003,
        'Retain the phase of mount motion when restoring the base displacement to form x.', [
          t('Divide the force by the complex stiffness before adding the base.', String.raw`Z=(0.18052-\mathrm i0.13681)\ \mathrm{mm}`),
          t('Add the real table amplitude and then take the magnitude.', String.raw`|X|=|(0.38052-\mathrm i0.13681)|=0.40437\ \mathrm{mm}`),
        ], 'The result lies between the difference and sum of the individual displacement amplitudes.', [
          [0.426507, 'Adding peak magnitudes assumes coincident positive peaks. Damping shifts the mount response.'],
          [0.38052, 'The in-phase component still has a quadrature companion. Retain both in the magnitude.'],
        ]),
      decide('Which inspection result belongs in the phase-locked test record?',
        [
          ['Both requirements pass on the table-mounted reading.', 'That probe directly observes travel, while absolute motion includes table displacement.'],
          ['The mount exceeds its travel limit while the housing stays inside the absolute limit.', 'The larger reading belongs to the absolute probe and the tighter limit belongs to that same quantity.'],
          ['Travel passes while absolute housing motion exceeds the limit.', 'The respective peaks are about 0.227 and 0.404 mm. The absolute limit is 0.390 mm.'],
        ], 2,
        'Pair each acceptance limit with its own reference frame.', [
          t('The linear spring and damper deform with the relative motion. The travel margin is approximately 0.523 mm.'),
          t('The floor-referenced displacement exceeds its cap by about 0.014 mm. Record the failed limit beside the passing travel result.'),
        ], 'A second check uses the absolute-coordinate equation with the table forcing (k + icΩ)Y.'),
    ],
    defend: 'Explain why the rotor force and effective base force subtract, yet the two displacement magnitudes cannot simply be added. State what a synchronized phase channel would verify.',
    review: [
      t('Inertia depends on absolute acceleration. The spring and damper respond to relative motion.', String.raw`m\ddot z+c\dot z+kz=F_{\rm rotor}-m\ddot y`),
      t('For sinusoidal y, the table term is in phase with y. The rotor force is opposite, leaving 3.24 N. Damping then gives Z a phase lag relative to y.'),
      t('Retain a common time reference for both probes and the rotor mark. Simultaneous traces should close x = z + y sample by sample even though their peak times differ.'),
    ],
  },
  transfer: {
    brief: 'After each restart the phase of the rotor force relative to the table can be arbitrary. The frequency and both limits are unchanged. A balance mechanism can move any mass from 0 to 40 g from the shaft axis to a 32 mm radius exactly opposite the original imbalance, leaving total translating mass unchanged. Require the limits for every restart phase.',
    tasks: [
      num('What is the least mass relocation that satisfies the travel limit alone for all phases?',
        'Relocated mass', 'g', 21.110586785573197, 0.005,
        'For travel, combine the largest possible effective force with the permitted response. Express the remaining imbalance budget in g·mm.', [
          t('At worst alignment the base term and residual imbalance reinforce.', String.raw`|U_{\rm res}|\le\frac{0.000750|11400+\mathrm i8640|}{90^2}-6(0.0002)=1.24461\times10^{-4}\ \mathrm{kg\,m}`),
          t('Relocating mass reduces the initial unbalance toward zero.', String.raw`|800-32m_g|\le124.461,\qquad m_{g,\min}=21.111\ \mathrm g`),
        ], 'A 25 g relocation cancels the rotor unbalance. The travel limit allows roughly 21.111 to 28.889 g. Moving more than 25 g builds up residual unbalance on the opposite side.', [
          [25, 'This cancels all rotor unbalance. The travel criterion allows a finite residual.'],
        ]),
      decide('Can a permitted relocation guarantee both requirements for every phase?',
        [
          ['No. The table alone exceeds the absolute motion limit.', 'For arbitrary phase the worst absolute motion cannot be smaller than the base-only response.'],
          ['Yes. Perfect balance removes all harmonic motion from the housing.', 'It removes the rotating force. The spring and damper still transmit table motion.'],
          ['Yes. Tune the residual unbalance to cancel the table at the original phase.', 'A favorable cancellation at one restart does not control the others.'],
        ], 0,
        'Find the smallest possible worst-phase absolute displacement. Start with the base contribution to X.', [
          t('The unbalance contribution can align with the base contribution in absolute coordinates. Its smallest worst-phase addition is zero.', String.raw`|X_{\rm base}|=0.200\frac{|60000+\mathrm i8640|}{|11400+\mathrm i8640|}=0.84757\ \mathrm{mm}`),
          t('Even this lower bound on worst-phase response exceeds the 0.390 mm absolute limit.'),
        ], 'Reducing the table amplitude or changing the support dynamics would require a fresh assessment.'),
    ],
    defend: 'Explain why the worst phases for relative and absolute motion need not coincide. Estimate the largest table amplitude that would satisfy the absolute limit with perfect balance.',
    review: [
      t('Base forcing in relative coordinates is real for the chosen phase convention. In absolute coordinates the damping term shifts its phase. A rotor angle that maximizes one response need not maximize the other.'),
      t('With no residual unbalance, scale the absolute base response linearly.', String.raw`Y_{\max}=0.200(0.390/0.84757)\approx0.0920\ \mathrm{mm}`),
    ],
  },
  rubric: [
    'Did my equation assign the spring and damper to relative motion and the inertia to absolute motion?',
    'Did I use complex addition before converting either probe result to a peak?',
    'Did I distinguish a favorable phase from a guarantee over all possible phases?',
  ],
} satisfies StudyCase
