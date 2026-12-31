import drawings from '../../figures/cases/machine/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Can the clamp pull from either side?',
  weeks: ['02', '05', '06', '07'],
  setup: 'A removable tooling plate has three small friction pads. A cable pulls along a line offset from the pad centroid. How could one pad begin to slide even if the sum of the three friction capacities exceeds the pull?',
  main: {
    brief: 'In a virtual fixture, the three pads sit at (0, 48), (−36, −24) and (36, −24) mm about their centroid. A cable applies 2.10 kN in +x along y = −60 mm. Use counterclockwise positive moment. Until slip, assume equal isotropic shear stiffness and the rigid-plate rule shown for the load transmitted at each pad. Each pad has one bolt and one friction plane with coefficient 0.240. A simultaneous centered separating force of 9.00 kN divides equally among the three axial joints. Take bolt and member stiffnesses 100 and 300 kN/mm. Before service each installed preload can differ from its common target P by ±0.400 kN and each stack can then settle by 0 to 0.0080 mm. All combinations are possible. Require retained compression and at most 10.50 kN tension per bolt in service. For this model a pad holds when its demand is no greater than its available static friction.',
    math: String.raw`\mathbf f_i=\mathbf F/3+\frac{M_z}{\sum_j (x_j^2+y_j^2)}(-y_i,x_i)`,
    tasks: [
      num('Find the largest in-plane force magnitude demanded at any pad before slip.',
        'Largest pad demand', 'kN', Math.hypot(1.2,.75), 0.001,
        'Resolve the direct and rotational shares as vectors at each pad. The cable moment is positive at this offset.', [
          t('Use the centroidal sum of squared radii.', String.raw`J=48^2+2(36^2+24^2)=6048\ \mathrm{mm^2},\qquad M_z=126\ \mathrm{kN\,mm}`),
          t('The top pad carries (−0.30, 0) kN. The other two carry (1.20, ±0.75) kN.', String.raw`f_{\max}=\sqrt{1.20^2+0.75^2}=1.41510\ \mathrm{kN}`),
        ], 'The net y force cancels. The three signed x components sum to the cable pull.', [
          [1.2, 'The lower pads carry opposite transverse components that cancel globally but contribute to each local demand.'],
          [1.7, 'Check the sign of the moment from a rightward pull below the origin. Its contribution at the top points left.'],
        ]),
      num('What minimum nominal preload P per bolt prevents local slip under every allowed assembly variation?',
        'Minimum target', 'kN', 3.25+Math.hypot(1.2,.75)/.24, 0.002,
        'Settlement consumes preload through the bolt and member in series. External separation then reduces contact force according to the joint stiffness fraction.', [
          t('The series stiffness is 75 kN/mm. The largest preload loss is 0.600 kN. Bolt load fraction C is 0.25.', String.raw`Q_{\min}=P-0.400-0.600-(1-0.25)(3)=P-3.25`),
          t('Require local friction to cover the largest vector magnitude.', String.raw`P_{\min}=3.25+\frac{\sqrt{1.20^2+0.75^2}}{0.240}\approx9.14624\ \mathrm{kN}`),
        ], 'The resulting minimum clamp is positive, consistent with using the closed-joint stiffness fraction.', [
          [8.54624, 'The minimum installed value can still lose preload during settlement.'],
          [6.16667, 'Equal direct shear alone cannot resist the applied couple. Use the largest local load.'],
        ]),
      decide('Which proposed nominal preload passes every service screen?',
        [
          ['9.10 kN', 'The least retained local friction is slightly too small, despite ample total friction.'],
          ['9.25 kN', 'At the lowest installed preload the pads still hold after settlement. At the highest preload the bolt stays within its tension limit.'],
          ['9.40 kN', 'An upper preload error with no settlement gives a service tension of 10.55 kN.'],
        ], 1,
        'For the largest bolt tension, choose the assembly errors in the opposite direction from the slip check.', [
          t('The upper extreme adds the bolt share of the separating force to the highest installed preload.', String.raw`B_{\max}=P+0.400+0.25(3.00)=P+1.15`),
          t('The preload target must lie between 9.14624 and 9.35 kN. Only 9.25 kN falls inside.'),
        ], 'For 9.25 kN the weakest clamp provides 1.44 kN of local friction and the highest bolt tension is 10.40 kN.'),
    ],
    defend: 'Explain why different assemblies control the slip and tension bounds. Show how a pad can transmit a force opposite the cable direction while the total force and moment remain correct.',
    review: [
      t('The upper pad’s leftward component helps carry a positive moment. The two lower pads contribute larger rightward forces. The rotational shares sum to zero force and supply the entire couple.'),
      t('Low initial preload and the greatest settlement give the least friction. High installation preload and zero settlement give the greatest bolt tension.'),
      t('The no-slip assumption justifies the elastic distribution only inside its load bound. After first slip the same distribution cannot predict further motion.'),
    ],
  },
  transfer: {
    brief: 'The cable must now pull in +x along a line above the origin, with adjustable offset y between 0 and 60 mm. Keep the hardware, separation load and assembly bounds. The nominal preload may be set continuously to any value satisfying the service limits.',
    tasks: [
      {...num('What is the greatest positive offset that any admissible preload can support?',
        'Maximum offset', 'mm', 45.84, 0,
        'Use the highest target consistent with bolt tension. The reversed moment now adds directly to the top pad demand.', [
          t('At P = 9.35 kN the least available friction is 0.240(9.35 − 3.25) = 1.464 kN.', String.raw`f_{\rm top}=0.700+\frac{48(2.10)y}{6048}=0.700+y/60`),
          t('The lower pads have smaller rotational radii and a partly opposing direct component.', String.raw`y_{\max}=60(1.464-0.700)=45.84\ \mathrm{mm}`),
        ], 'The top demand rises monotonically on the entire positive offset interval.', [
          [44.4, 'That offset uses the earlier discrete preload. The revised setting can reach the continuous tensile bound.'],
        ]),
        context:'length limit',limitFeedback:{
          below:'A smaller offset leaves clamp reserve at the highest allowable preload. Increase the moment arm until the first pad reaches its limit.',
          above:'At this offset the controlling pad needs more friction than the bolt limit permits. Recheck the moment about the centroid.'
        }},
      decide('A proposed guide requires y = +60 mm. Which change is necessary?',
        [
          ['Raise the preload to the value needed for slip and leave the bolt specification unchanged.', 'That setting exceeds the upper bolt tension bound.'],
          ['Retain the original setting since only the sign of the moment changed.', 'The top pad now carries the rotational and direct contributions in the same direction.'],
          ['Change the guide or joint design because the present preload interval is empty.', 'At +60 mm the top pad requires more friction than the tensile bound permits.'],
        ], 2,
        'Compare the required friction against the best attainable lower-bound capacity.', [
          t('At +60 mm the top demand is 1.70 kN.', String.raw`P_{\rm slip}=3.25+1.70/0.240=10.333\ \mathrm{kN}`),
          t('The upper tensile constraint permits only 9.35 kN. Preload adjustment cannot close the gap.'),
        ], 'Changing the force direction on a fixed line would reverse every component together. Moving the line changes their relative signs.'),
    ],
    defend: 'Contrast reversing the cable force on its original line with moving that line across the centroid. Which operation would preserve the three demand magnitudes?',
    review: [
      t('A full force reversal on a fixed line reverses both direct and moment terms, preserving all magnitudes in this symmetric friction model.'),
      t('Moving the line alone reverses only the moment. At +60 mm the top pad governs and local friction is deficient, even at the maximum permitted preload.'),
    ],
  },
  rubric: [
    'Did I close both vector and moment balance before comparing local friction?',
    'Did I distinguish the series stiffness for settlement from the joint load fraction for separation?',
    'Did I identify why changing the offset changes the limiting pad?',
  ],
} satisfies StudyCase
