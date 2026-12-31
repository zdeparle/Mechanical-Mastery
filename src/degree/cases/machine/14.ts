import drawings from '../../figures/cases/machine/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Can a display turntable stop twice in quick succession?',
  weeks: ['02', '09', '10', '14'],
  setup: 'A display turntable stops between demonstrations. Increasing the reduction makes a motor-side brake more effective at the table. Sketch what happens to the motor rotor’s stored energy and the heat released at each stop.',
  main: {
    brief: 'A virtual turntable has output inertia 0.0520 kg·m² and starts each stop at 32.0 rad/s. A lossless rigid reducer has speed ratio g = motor speed divided by table speed. Motor-side inertia is 0.00200 kg·m² including the brake rotor. The motor supplies no torque during braking. A motor-side brake supplies a constant opposing torque between 0.910 and 1.060 N·m until rest, with no other resisting loads. Every stop deposits 72% of the lost kinetic energy into a lumped rotor of heat capacity 68.0 J/K. Model each deposit as instantaneous at the scheduled stop time. The rotor cools exponentially toward ambient with time constant 65.0 s. Initially stops are evenly spaced by 9.00 s. Require stopping time ≤ 0.750 s for every permitted torque and repeating peak temperature rise ≤ 3.65 K. Ignore heat from acceleration.',
    tasks: [
      num('For g = 4, determine the longest possible stop time.',
        'Longest stop', 's', .672/.910, 0.001,
        'Refer both inertias to the shaft where brake torque is defined. Use the motor speed at the start of braking.', [
          t('Reflected table inertia combines with the rotor inertia.', String.raw`J_m^*=0.00200+\frac{0.0520}{4^2}=0.00525\ \mathrm{kg\,m^2},\qquad \omega_m=128\ \mathrm{rad/s}`),
          t('The least torque gives the longest stop.', String.raw`t_{\max}=\frac{0.00525(128)}{0.910}=0.73846\ \mathrm s`),
        ], 'At the table, a fourfold brake torque acting on the output-referred inertia gives the same time.', [
          [0.457143, 'The motor-side rotor also loses angular momentum during braking.'],
          [0.633962, 'This is the shortest stop at the largest brake torque.'],
        ]),
      num('For g = 4, calculate the peak rotor temperature rise after many evenly spaced stops.',
        'Periodic peak rise', 'ΔK', 3.521789163483503, 0.003,
        'Lossless gearing preserves kinetic energy. Carry the remaining rotor temperature from one scheduled event to the next.', [
          t('Compute the total energy removed from the two rotating inertias and the resulting temperature jump.', String.raw`E=\tfrac12(0.052+0.002g^2)(32)^2=43.008\ \mathrm J,\qquad H=0.72E/68=0.45538\ \mathrm K`),
          t('A repeating peak equals its decayed remainder plus one jump.', String.raw`\theta_{\rm pk}=\frac{H}{1-e^{-9/65}}=3.52179\ \mathrm K`),
        ], 'Changing the constant brake torque changes the duration. With no other load it leaves the energy per complete stop unchanged.', [
          [0.45538, 'That is a single stop from ambient. The preceding pulse has not cooled away when the next one arrives.'],
          [3.28885, 'Replacing the pulses with a constant heat rate estimates the mean. Individual peaks rise above that mean.'],
        ]),
      decide('Which of the available ratios 3, 4 and 5 should enter the next review if both limits are mandatory?',
        [
          ['Only 3, because less rotor energy means a shorter stop.', 'At the lowest torque the gearing loses too much mechanical advantage. The stop takes about 0.821 s.'],
          ['Both 4 and 5, because greater torque at the table improves the deadline.', 'The rotor starts faster at ratio 5 and exceeds the thermal limit.'],
          ['Only 4, because one neighboring ratio misses the deadline and the other exceeds the heat limit.', 'The middle ratio meets both constraints at the stated duty.'],
        ], 2,
        'Compare ratio effects on motor angular momentum and kinetic energy separately.', [
          t('The time and heat screens have different ratio dependences.', String.raw`t_{\max}=\frac{32}{0.910}(0.052/g+0.002g),\qquad E=512(0.052+0.002g^2)`),
          t('At ratios 3, 4 and 5 the respective times are 0.821, 0.738 and 0.717 s. The periodic rises are 2.935, 3.522 and 4.276 K.'),
        ], 'Increasing the ratio indefinitely would eventually lengthen the stop because motor-side angular momentum also grows.'),
    ],
    defend: 'Explain why one torque extreme controls stopping time but no torque extreme controls deposited energy in this model. Identify a check that would matter before using the pulse approximation.',
    review: [
      t('Angular impulse depends on torque times duration, while dissipated work removes the full initial kinetic energy.', String.raw`T_b t=J_m^*\omega_m,\qquad T_b\Delta\phi_m=\tfrac12J_m^*\omega_m^2`),
      t('At g = 4 both limits pass. The model holds the rotor heat fraction fixed, so a stronger brake changes the delivery rate without changing the deposited energy.'),
      t('The longest stop is about 1.1% of the cooling time constant. A short thermal pulse is plausible at this scale. Local surface temperatures or a varying heat partition would need separate evidence.'),
    ],
  },
  transfer: {
    brief: 'Keep g = 4 and the same initial speed at every stop. The exhibit changes to pairs of stops. First the gap is 2.00 s, then 16.00 s, repeating indefinitely. Later the scheduler can choose any whole short gap from 2 through 9 s, with the other gap completing 18 s. Assume speed recovery is feasible and keep the pulse model and both limits.',
    tasks: [
      num('What is the higher repeating temperature rise for the initial pair of gaps?',
        'Highest paired rise', 'ΔK', 3.708172249513246, 0.003,
        'Track the two distinct post-stop temperatures. Follow a high peak through the long gap, a new deposit, the short gap and another deposit.', [
          t('The hotter event follows the shorter gap. Let A and B be the peaks after the long and short intervals respectively.', String.raw`A=e^{-16/65}B+H,\qquad B=e^{-2/65}A+H`),
          t('Combine the two equations over an 18 s block.', String.raw`B=H\frac{1+e^{-2/65}}{1-e^{-18/65}}=3.70817\ \mathrm K`),
        ], 'The other peak is about 3.3544 K. Their difference persists even with unchanged mean stop frequency.', [
          [3.521789, 'A uniform 9 s schedule has the same average heating but a different peak.'],
          [0.89696, 'This uses a single pair from ambient and omits heat retained from previous pairs.'],
        ]),
      decide('What is the smallest whole short gap that restores both limits without changing the number of stops per 18 s?',
        [
          ['Four seconds', 'The continuous short-gap lower bound lies just above four seconds.'],
          ['Five seconds', 'Five is the first allowed integer whose hotter event stays within 3.65 K.'],
          ['Nine seconds', 'Uniform spacing works but imposes more separation than the thermal bound demands.'],
        ], 1,
        'Replace the short interval by a variable. The two cooling factors still multiply to exp(−18/65).', [
          t('Impose the thermal cap at the hotter event.', String.raw`e^{-t_s/65}\le\frac{3.65(1-e^{-18/65})}{H}-1`),
          t('The continuous bound is 4.105 s. Use 5 s followed by 13 s. The unchanged inertia, speed and torque preserve the stop-time result.'),
        ], 'The hotter peak decreases as the short gap approaches the equal-spacing schedule.'),
    ],
    defend: 'Explain why a measurement of average rotor temperature cannot distinguish these schedules reliably. Specify the timing of a decisive temperature comparison.',
    review: [
      t('Each 18 s block deposits twice the same heat. At periodic equilibrium the integrated cooling must match that input, so the mean temperature rise is unchanged.'),
      t('Measure both post-stop peaks after many blocks and label each by the preceding gap. The original pair exceeds 3.65 K immediately after the short gap. The 5 s and 13 s schedule addresses that peak.'),
    ],
  },
  rubric: [
    'Did I apply the brake torque and the reflected inertia on the same shaft?',
    'Did I include both kinetic energies before allocating rotor heat?',
    'Did I retain both post-stop peaks and solve for the first admissible whole gap?',
  ],
} satisfies StudyCase
