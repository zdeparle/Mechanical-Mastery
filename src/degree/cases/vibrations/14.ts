import drawings from '../../figures/cases/vibrations/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'A quiet midpoint on a moving rail',
  weeks: ['09', '10', '12', '13'],
  setup: 'Two shakers push a slender rail in opposite directions while an optical probe watches the middle. Sketch a displacement pattern the probe could miss. Which second location would you inspect?',
  main: {
    brief: 'A simply supported uniform rail is 1.50 m long with mass per length 5.00 kg/m. Retain only its first two transverse bending shapes, normalized as shown. Their natural angular frequencies are 45 and 180 rad/s with modal damping ratios 0.020 and 0.012. Two massless ideal force inputs have signed peak amplitudes +3.20 N at x = L/4 and −3.20 N at x = 3L/4. Both oscillate at Ω = 179 rad/s. Assume linear steady response with time factor exp(iΩt), no other loads and initially noncontact measurements. The peak displacement limit is 1.70 mm at each force point. A monitoring proposal would watch only x = L/2.',
    math: String.raw`\phi_j(x)=\sin(j\pi x/L),\quad M_j=\int_0^L \mu\phi_j^2\,dx,\quad D_j=M_j(\omega_j^2-\Omega^2+\mathrm i2\zeta_j\omega_j\Omega)`,
    tasks: [
      num('Find the modal mass corresponding to the given second shape.',
        'Modal mass', 'kg', 3.75, 0.001,
        'Integrate the square of the shape, including both lobes with the same weight.', [
          t('The kinetic-energy integrand contains the local speed squared. Its mean shape factor is one half.', String.raw`\int_0^L\sin^2(2\pi x/L)\,dx=L/2`),
          t('Use the mass per length with the stated normalization.', String.raw`M_2=5(1.50)/2=3.75\ \mathrm{kg}`),
        ], 'The first shape has the same modal mass under this normalization.', [
          [7.5, 'The entire rail does not move at the antinode velocity. Include the squared shape.'],
          [0, 'The two lobes cancel in a signed integral but both contribute kinetic energy.'],
        ]),
      num('What is the predicted peak at the left force point, x = L/4?',
        'Left peak', 'mm', 2.001835619494165, 0.002,
        'Project both signed loads onto each shape, solve for each complex modal amplitude and reconstruct the displacement.', [
          t('At the two force points the first shape has equal values, and the second has values +1 and −1.', String.raw`Q_1=0,\qquad Q_2=3.20(1)+(-3.20)(-1)=6.40\ \mathrm N`),
          t('Only the second shape responds in this model.', String.raw`|X_L|=\frac{1000(6.40)}{3.75\sqrt{359^2+773.28^2}}=2.00184\ \mathrm{mm}`),
        ], 'The right point has the same amplitude with the opposite sign of its complex displacement.', [
          [1.000918, 'Both actuators contribute in the same direction to the second modal load.'],
          [6400/(3.75*359), 'Ignoring the imaginary term discards damping close to the second resonance.'],
        ]),
      decide('How should the midpoint monitoring proposal be judged?',
        [
          ['Adopt it because the zero resultant force guarantees a quiet rail.', 'The pair has a nonzero projection onto the second mode even though its resultant vanishes.'],
          ['Reject it because the midpoint misses the excessive motion.', 'One observation can be exactly zero on a vibrating structure. The force points are second-mode antinodes.'],
          ['Adopt it after increasing instrument gain at midspan.', 'Amplifying a geometric zero cannot recover this second-mode response.'],
        ], 1,
        'Compare both the load projection and the observation factor for each mode.', [
          t('At midspan only the first shape contributes to the observation.', String.raw`X(L/2)=q_1\sin(\pi/2)+q_2\sin(\pi)=0`),
          t('The second shape is driven but invisible there. Noncontact measurements at the force points directly test the 1.70 mm requirement.'),
        ], 'Two simultaneous quarter-point traces should have opposite phase under the ideal symmetric model.'),
    ],
    defend: 'Explain why a zero at the midpoint and an excessive quarter-point response can coexist. Distinguish a mode that receives no generalized force from one the instrument cannot observe.',
    review: [
      t('Each modal contribution contains its force projection, dynamic flexibility and observation factor. Either a zero projection or a zero observed shape can eliminate that contribution.'),
      t('The first shape receives no modal force. The second carries 6.40 N of generalized force but vanishes at midspan. The predicted quarter-point peaks are about 2.002 mm.'),
      t('A physical test should include both sides. Small differences in support stiffness or force phase can break the ideal symmetry.'),
    ],
  },
  transfer: {
    brief: 'A contact instrument now adds a 0.120 kg point mass at L/4 while measuring there. Keep both applied forces, the original two shapes as a basis, and the original stiffness and damping matrices. Add only the instrument inertia. For v containing the two shape values at L/4, the point mass adds 0.120 vvᵀ to the modal mass matrix. Independently assess both force-point limits with this instrument attached.',
    math: String.raw`\left[\operatorname{diag}(D_1,D_2)-0.120\,\Omega^2 vv^{\mathsf T}\right]q=Q`,
    tasks: [
      num('What peak does the attached left instrument now predict?',
        'Loaded left peak', 'mm', 1.6618291562725005, 0.001,
        'Keep the off-diagonal inertia. In the first row eliminate q₁ in favor of q₂, then use both components in the measured displacement.', [
          t('With v = (1/√2, 1), write the symmetric dynamic matrix using a, b and d in N/m.', String.raw`\begin{aligned}a&=-114482.46+\mathrm i1208.25,\quad b=-2718.769\\d&=-2498.67+\mathrm i2899.80\end{aligned}`),
          t('Solve the two rows, then reconstruct the observation.', String.raw`q_2=\frac{6.40}{d-b^2/a},\qquad q_1=-\frac ba q_2,\qquad |q_1/\sqrt2+q_2|=1.66183\ \mathrm{mm}`),
        ], 'The added mass perturbs the dynamic stiffness most visibly near a resonance.', [
          [1.67197, 'Treating only the second mode as heavier removes the cross inertia introduced by a local mass.'],
        ]),
      decide('Which finding follows for the instrumented rail?',
        [
          ['Results at both points pass on the left reading alone.', 'One-sided added mass breaks the symmetry that made the two amplitudes equal.'],
          ['The right side retains the uninstrumented amplitude.', 'Both modal coordinates change when the mass matrix changes.'],
          ['Only the left point falls below the limit.', 'Within the loaded case the first mode partly cancels the second on the left and reinforces it on the right. Both peaks are smaller than before the instrument was attached.'],
        ], 2,
        'At the right point reverse only the second shape value. Keep the complex first-mode contribution.', [
          t('The right observation is the signed combination of the same modal coordinates.', String.raw`X_R=q_1/\sqrt2-q_2,\qquad |X_R|=1.71859\ \mathrm{mm}`),
          t('The right side still exceeds 1.70 mm. A single left reading now understates the larger response.'),
        ], 'Adding the two physical displacements cancels the second mode and exposes the small first-mode contribution.'),
    ],
    defend: 'Explain why adding local inertia couples the retained modes. Propose a measurement that could test this loading effect without moving the contact instrument to the other side.',
    review: [
      t('The local kinetic energy includes a product of the two modal velocities.', String.raw`T_p=\tfrac12m_p(\dot q_1/\sqrt2+\dot q_2)^2`),
      t('That product drives the off-diagonal term. Keep the mass fixed and use optical probes at both quarter points with a shared time reference. Removing the mass should restore the near-antisymmetric pattern if the model is adequate.'),
    ],
  },
  rubric: [
    'Did I use squared mode shapes for inertia and signed shapes for force projection?',
    'Did I distinguish a midpoint node from cancellation of the loading?',
    'Did I reconstruct both complex point responses after adding the cross inertia?',
  ],
} satisfies StudyCase
