import drawings from '../../figures/cases/heat/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Should the mounting pad stay?',
  weeks: ['01', '02', '05'],
  setup: 'A heated platen cools between repeated impressions. Sketch its temperature over several cycles from a cold start. Could attaching it to a more conductive base ever increase the highest temperature?',
  main: {
    brief: 'A tabletop imprinting model uses an isothermal aluminum platen of heat capacity 360 J/K, initially at 25 °C. A heater delivers 80 W for 45 s, then zero for 105 s, repeating indefinitely. A fixed area of 0.050 m² exchanges heat with 25 °C air at h = 25 W/(m²·K). A separate mounting pad has area 0.0060 m², thickness 2.00 mm and conductivity 0.250 W/(m·K). It conducts to a massive base held at 25 °C. Treat the pad as a steady plane wall of negligible heat capacity. Ignore other contacts, radiation and changes of material properties. A cold-base trial passes if the peak in repeated service stays at or below 41.0 °C. Use unrounded intermediate values.',
    tasks: [
      num('How hot is the platen at the end of the very first heating interval?',
        'Cold-start peak', '°C', 25+40*(1-Math.exp(-45/180)), 0.015,
        'Both loss paths see the same platen temperature. Add their conductances and solve a single heated-capacitance balance.', [
          t('The air and pad conductances are 1.25 and 0.75 W/K. Their sum gives a 180 s time constant.', String.raw`360\dot T=80-2(T-25)`),
          t('The on-state equilibrium is 65 °C. Only part of the initial gap closes in 45 s.', String.raw`T_1=65-(65-25)e^{-45/180}=33.848^\circ\mathrm C`),
        ], 'An insulated platen would reach 35 °C in the same interval. Heat loss lowers this prediction.', [
          [35, 'The entire pulse energy would remain in the platen only if both heat paths were absent.'],
          [65, 'This is the asymptotic temperature under uninterrupted heating. The first pulse is much shorter.'],
        ]),
      num('Calculate the limiting peak after many identical cycles.',
        'Periodic peak', '°C', 40.648992999794146, 0.015,
        'Express the next peak in terms of the preceding peak. Cooling and reheating each carry forward a fraction of the previous excess temperature.', [
          t('Let θ be peak excess above 25 °C. The off interval leaves θ exp(−105/180). The next pulse adds the cold-start rise to the decayed remainder.', String.raw`\theta_{j+1}=e^{-150/180}\theta_j+40(1-e^{-45/180})`),
          t('Set successive peaks equal.', String.raw`T_{\rm pk}=25+\frac{40(1-e^{-45/180})}{1-e^{-150/180}}=40.649^\circ\mathrm C`),
        ], 'Cooling this peak for 105 s yields a trough near 33.73 °C, above the original starting temperature.', [
          [37, 'Average power determines the cycle mean for constant conductance. The peak exceeds the mean.'],
          [33.84797, 'After a finite cooling interval the platen returns only partway to ambient.'],
        ]),
      decide('Which statement is supported for continuous repetition of this cold-base duty?',
        [
          ['The repeating duty fails because the on-state equilibrium exceeds 41 °C.', 'That equilibrium would require power to remain on. The repeated finite intervals have a lower peak.'],
          ['The duty passes because peaks from this start approach a limiting value below 41 °C.', 'The recurrence has positive gain below unity. The limiting peak bounds the whole cold-start sequence.'],
          ['The duty passes solely because the time-averaged temperature is below 41 °C.', 'A mean below the limit cannot rule out a brief overshoot.'],
        ], 1,
        'Examine how a peak below the fixed point moves under one complete cycle.', [
          t('Subtract the limiting peak from the recurrence. Each cycle multiplies the signed difference by exp(−150/180), between zero and one.'),
          t('From this cold start the peaks rise toward 40.649 °C. The idealized margin is about 0.35 K.'),
        ], 'Temperature increases throughout heating and decreases during the rest interval because it stays between the two equilibrium temperatures.'),
    ],
    defend: 'Derive an independent energy check using the cycle mean. Explain why it helps check the peak calculation without replacing it.',
    review: [
      t('The cycle stores no net energy at the periodic limit.', String.raw`80(45)=2(150)(\bar T-25),\qquad \bar T=37^\circ\mathrm C`),
      t('That mean falls between the modeled trough of 33.73 °C and peak of 40.65 °C. Assuming constant average power would erase the 3.65 K excursion above the mean.'),
      t('Only the combined resistance and heat capacity determine how much of an earlier pulse survives the rest interval. A cold-start test alone misses accumulated heat.'),
    ],
  },
  transfer: {
    brief: 'The base now belongs to a warmed test fixture held at 48.0 °C. The air remains at 25 °C. The pad may be removed and replaced by an ideal insulating spacer without changing air exposure. Keep the heater schedule. For this separate warm-base duty the allowed periodic peak is 48.0 °C.',
    tasks: [
      num('With the pad still installed, what is the new periodic peak?',
        'Warm-base peak', '°C', 49.273992999794146, 0.015,
        'Find the zero-power equilibrium with two different boundary temperatures. Express temperature relative to that equilibrium.', [
          t('Conductances stay unchanged. The unpowered equilibrium shifts toward the warmer boundary.', String.raw`T_0=\frac{1.25(25)+0.75(48)}{2}=33.625^\circ\mathrm C`),
          t('The pulse-driven excess is unchanged because neither capacity nor total conductance changed.', String.raw`T_{\rm pk}=33.625+15.649=49.274^\circ\mathrm C`),
        ], 'The peak shifts by 0.75/2 of the base-temperature change.', [
          [63.64899, 'Only the pad sees the warmer base. The air remains at 25 °C.'],
        ]),
      decide('Which mounting choice meets the warm-base criterion?',
        [
          ['Retain the pad to conduct heat away from the component.', 'The heat direction reverses whenever the base is warmer than the platen.'],
          ['Rule out both choices with the base at the limit.', 'A spacer removes the base path. The temperature then depends on the air and pulse schedule.'],
          ['Use the insulating spacer under the stated warm-base conditions.', 'Cooling through the air alone gives a periodic peak of about 47.80 °C.'],
        ], 2,
        'Removing the pad changes the zero-power equilibrium and the time constant. Recompute both.', [
          t('With only air cooling the conductance is 1.25 W/K and the time constant is 288 s.', String.raw`T_{\rm pk}=25+\frac{64(1-e^{-45/288})}{1-e^{-150/288}}=47.804^\circ\mathrm C`),
          t('The spacer meets the warm-base criterion by about 0.20 K. The pad exceeds it.'),
        ], 'Removing a heat path can reduce the peak when that path also feeds heat into the platen.'),
    ],
    defend: 'Estimate the base temperature at which the two mounting choices give equal periodic peaks. Explain the sign of the pad heat flow during the warm-base cycle.',
    review: [
      t('With the pad the base sensitivity is 0.375 K per kelvin. Equate the two peak predictions.', String.raw`T_b=25+(47.804-40.649)/0.375\approx44.08^\circ\mathrm C`),
      t('With a 48 °C base the platen ranges from about 42.36 to 49.27 °C. Heat enters from the base during the cooler part of the cycle and leaves through the pad near the top.'),
    ],
  },
  rubric: [
    'Did I combine simultaneous heat paths as conductances and retain both boundary temperatures?',
    'Did I verify the repeated peak against a whole-cycle energy balance?',
    'Did I calculate the spacer’s new time constant and explain when pad heat reverses direction?',
  ],
} satisfies StudyCase
