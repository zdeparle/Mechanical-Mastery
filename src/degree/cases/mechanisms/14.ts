import drawings from '../../figures/cases/mechanisms/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Where should the roller bearing go?',
  weeks: ['09', '12', '13', '14'],
  setup: 'A printing roller projects beyond the left bearing of a driven shaft. Sketch the reaction directions. If that bearing moves past the roller, must the right bearing benefit too?',
  main: {
    brief: 'A horizontal shaft lies on the x axis, with simple radial ball bearings A at x = 0 and B at x = 240 mm. A belt at x = 150 mm pulls with 1.60 kN in +z throughout the cycle. During printing a roller at x = −60 mm also carries 2.40 kN in −y. During cleaning the roller load vanishes. Assume steady speeds, negligible weight and no other transverse loads or couples. Torque reactions are coaxial. Each repeated block has 18 min of printing at 420 rpm and 12 min of cleaning at 1260 rpm. Use each resultant radial load as P, basic ball life in millions of revolutions and linear damage accumulation. Over 8000 operating hours require damage at each station ≤ 1. Ratings C are 14.0 kN at A and 8.00 kN at B.',
    math: String.raw`L_{10}=(C/P)^3,\qquad D=\sum_i\frac{N_i}{10^6 L_{10,i}}`,
    tasks: [
      num('Find the magnitude of the bearing reaction at A during printing.',
        'Printing reaction', 'kN', Math.hypot(3,.6), 0.002,
        'Take moments about B separately for the roller load and the perpendicular belt load.', [
          t('The roller is farther from B than A is. Its contribution at A exceeds the applied load.', String.raw`A_y=2.40(300/240)=3.00,\quad A_z=-1.60(90/240)=-0.60\ \mathrm{kN}`),
          t('Combine perpendicular forces at the same station.', String.raw`P_A=\sqrt{3.00^2+0.60^2}=3.0594\ \mathrm{kN}`),
        ], 'The other bearing reacts downward by 0.60 kN to close the vertical balance.', [
          [3.6, 'These forces occupy perpendicular planes. Sum their squares before taking the magnitude.'],
          [Math.hypot(1.8,.6), 'Check whether the roller lies inside the span. Its lever arm about B is 300 mm.'],
        ]),
      num('What constant radial load at A would consume the same basic life over the same total revolutions as the repeating block?',
        'Equivalent radial load', 'kN', 2.13189150158884, 0.002,
        'Find each speed interval’s share of shaft revolutions. Determine which power of P appears in damage.', [
          t('A print interval has 7560 revolutions and a cleaning interval 15,120. Only the belt acts during cleaning.', String.raw`P_{\rm print}=3.0594,\quad P_{\rm clean}=0.600\ \mathrm{kN}`),
          t('Equal damage over the total revolution count requires the cubic mean.', String.raw`P_{\rm eq}=\left(\frac{3.0594^3+2(0.600)^3}{3}\right)^{1/3}=2.132\ \mathrm{kN}`),
        ], 'The equivalent load lies below the largest load but above the revolution-weighted arithmetic mean.', [
          [2.58473, 'Time weighting would hold if both speeds were equal. Cleaning contributes twice as many revolutions as printing.'],
          [1.4198, 'The revolution weights are right. The basic life exponent makes the damage nonlinear in load.'],
        ]),
      decide('Which finding belongs in the original bearing review?',
        [
          ['Both bearings meet the life screen.', 'A has fewer high-load revolutions but their cubic damage exceeds its available basic life.'],
          ['Only A meets the screen.', 'Compare equivalent loads against ratings reduced for the required number of revolutions.'],
          ['Neither bearing meets the screen.', 'At B the required rating is below 8 kN when both intervals are accumulated correctly.'],
          ['Only B meets the screen.', 'The calculated rating demands are about 15.21 kN for A and 7.57 kN for B.'],
        ], 3,
        'At B the roller causes a reversed vertical reaction during printing. Include the steady belt load in both intervals.', [
          t('There are 16,000 blocks in the specified duty. For B the two radial loads are √(0.60² + 1.00²) and 1.00 kN.', String.raw`C_{\rm req}=\left[\frac{16000}{10^6}\left(7560P_p^3+15120P_c^3\right)\right]^{1/3}`),
          t('A requires 15.21 kN and B requires 7.57 kN. The installed A rating is insufficient.'),
        ], 'Ratings are compared with calculated rating demand. They are not direct limits on individual radial loads.'),
    ],
    defend: 'Explain why the direction of B’s vertical reaction matters in statics but disappears from the basic life expression. Identify one limit this life screen cannot establish.',
    review: [
      t('About A the overhung roller and a downward reaction at B create opposite moments. Upward reactions at both bearings would violate equilibrium.'),
      t('Resolve signed components first and then use their resultant. Accumulate damage over the correct revolution count.', String.raw`D_A=(15.206/14)^3\approx1.28,\qquad D_B=(7.570/8)^3\approx0.85`),
      t('B passes this basic fatigue screen. The result does not establish acceptable shaft deflection, lubrication or resistance to peak static loads.'),
    ],
  },
  transfer: {
    brief: 'A revised frame puts A at x = −120 mm. Keep B, the pulley and the roller at their original coordinates. The radial supports remain simple, and the duty and ratings stay unchanged. Additional compatible bearings of rating 9.00 or 11.0 kN are available for either seat. Minimize the number of replacements, then use the lowest adequate new rating.',
    tasks: [
      num('Calculate the minimum basic dynamic rating now required at B.',
        'Rating at B', 'kN', 8.719073789271171, 0.005,
        'Use moments about the relocated A. The roller and belt have different fractions of the new span.', [
          t('B carries 0.40 kN vertically while printing and 1.20 kN from the belt throughout.', String.raw`P_{Bp}=\sqrt{0.40^2+1.20^2},\qquad P_{Bc}=1.20\ \mathrm{kN}`),
          t('Apply the same 16,000 blocks to the new reactions.', String.raw`C_{B,\rm req}=\left(120.96P_{Bp}^3+241.92P_{Bc}^3\right)^{1/3}=8.719\ \mathrm{kN}`),
        ], 'The fast cleaning interval now carries a greater belt reaction at B.', [
          [7.5698, 'The change of support station also changes belt-load division, even though the belt stays put.'],
        ]),
      decide('Which service action meets the stated replacement policy?',
        [
          ['Retain A and install a 9.00 kN bearing at B.', 'The new required rating at A is below its existing 14.0 kN, and 9.00 kN suffices at B.'],
          ['Keep A and B with the roller now inside the span.', 'B now carries a larger share of the continuous belt load.'],
          ['Replace A with 11.0 kN and leave B unchanged.', 'A can pass with that rating, but B would remain undersized.'],
        ], 0,
        'Evaluate A separately after moving it. Retain passing hardware before ranking new parts.', [
          t('The new loads at A are √(2.00² + 0.40²) and 0.40 kN. Its required rating falls to 10.14 kN.'),
          t('The original A passes. The smallest new rating meeting the revised B demand is 9.00 kN.'),
        ], 'The relocation changes which bearing controls the design.'),
    ],
    defend: 'Explain how moving A relieved its own duty while increasing the rating needed at B. Name the interval most sensitive to the belt-load change.',
    review: [
      t('The roller enters the support span, reducing its vertical contribution at both stations. Moving A also increases the belt moment arm about A from 150 to 270 mm.'),
      t('B now carries 1.20 kN from the belt over the fast cleaning interval as well as while printing. That repeated increase outweighs the reduction in its roller reaction. Only B needs replacement.'),
    ],
  },
  rubric: [
    'Did I preserve the sign of the overhung reaction until equilibrium closed?',
    'Did I use shaft revolutions and the cubic load law in both duty intervals?',
    'Did I recalculate both bearing reactions before selecting replacement hardware?',
  ],
} satisfies StudyCase
