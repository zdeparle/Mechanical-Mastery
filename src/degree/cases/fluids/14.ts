import drawings from '../../figures/cases/fluids/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Which bypass keeps the sample moving?',
  weeks: ['05', '08', '11', '12'],
  setup: 'A pump feeds a narrow sample line and a parallel bypass. How could reducing total pump flow increase the sample flow? Sketch the pressures that would have to change.',
  main: {
    brief: 'A tabletop recirculator sends a Newtonian liquid through two parallel paths between large headers at the same elevation. The sample path is a fully developed circular tube, length 1.80 m, bore 4.00 mm. The bypass has the calibrated pressure drop shown below. Neglect other losses, end effects and header velocities. Take density 880 kg/m³ and viscosity 0.025 Pa·s. Use the laminar tube law provisionally, accepting it here for Reynolds number below 2000. At steady operation the pump pressure rise p must stay at or below 72 kPa while the sample receives at least 6.50 mL/s. In both numerical curves use kPa and mL/s, with Q for total flow and b for bypass flow.',
    math: String.raw`p_{\rm pump}=92-0.30Q^2,\qquad p_{\rm bypass}=1.60b^2`,
    tasks: [
      num('What pressure drop would the sample tube require at a calibration flow of 5.00 mL/s?',
        'Sample pressure drop', 'kPa', 128*.025*1.8*5e-6/(Math.PI*.004**4)/1000, 0.015,
        'Use the diameter form of the fully developed tube relation with volume flow in cubic metres per second.', [
          t('With bore D, the viscous resistance multiplies volume flow.', String.raw`\Delta p=\frac{128\mu L}{\pi D^4}q`),
          t('Insert 5 × 10⁻⁶ m³/s, obtaining the conversion needed for the numerical pump curves.', String.raw`\Delta p=35.810\ \mathrm{kPa},\qquad R=7.16197\ \mathrm{kPa/(mL/s)}`),
        ], 'Doubling this calibration flow would double the pressure drop under the same laminar model.', [
          [35.80986219567645/16, 'Check whether the fourth power contains the radius or diameter and use the corresponding coefficient.'],
          [35809.8622, 'The SI relation gives pascals. The curve uses kilopascals.'],
        ]),
      num('With both paths open, what steady flow reaches the sample?',
        'Sample flow', 'mL/s', 6.67336695689622, 0.003,
        'Use the common pressure as the unknown. At trial pressure p, compute both flows and compare their sum with pump delivery.', [
          t('The parallel paths experience the same pressure difference. Equate their sum to the pump characteristic.', String.raw`\frac{p}{7.16197}+\sqrt{p/1.60}=\sqrt{(92-p)/0.30}`),
          t('The left side increases as the right side falls. Bracketing between 47 and 48 kPa gives a unique crossing.', String.raw`p=47.7945\ \mathrm{kPa},\qquad q=p/R=6.6734\ \mathrm{mL/s}`),
        ], 'Adding 5.4655 mL/s through the bypass gives 12.1389 mL/s at the pump.', [
          [12.1388535673, 'This is the total delivered flow. Subtract the bypass contribution.'],
          [9.25652866, 'This answer treats the sample tube as the only open path.'],
        ]),
      decide('Which engineering disposition follows from both the operating limits and the flow regime?',
        [
          ['Reject the flow model because high total pump delivery implies turbulent flow in the sample tube.', 'The Reynolds number uses the sample velocity and its own diameter.'],
          ['Reject pressure compliance because shutoff pressure exceeds the limit.', 'This screen applies to the stated steady operating point. The pump has positive flow there.'],
          ['Accept the modeled point because both limits pass with a laminar sample flow.', 'The sample flow clears the target, the common pressure is below its cap and the estimated tube Reynolds number is about 75.'],
        ], 2,
        'Compute a tube Reynolds number using the sample branch alone.', [
          t('Convert sample flow to mean velocity or use the equivalent diameter relation.', String.raw`Re_D=\frac{4\rho q}{\pi D\mu}\approx74.8`),
          t('This supports the laminar assumption. The two operating limits are met with about 0.17 mL/s excess sample flow and 24.2 kPa pressure reserve.'),
        ], 'A laminar Reynolds number alone cannot rule out inlet effects or incorrect bore dimensions.'),
    ],
    defend: 'Explain why replacing Q by the sample flow in the pump equation changes the design decision margin. Defend the uniqueness of the positive operating point.',
    review: [
      t('The tube law is linear in its flow. The bypass has a different resistance law, so equal endpoint pressure differences do not imply equal flow rates.'),
      t('A single trial pressure fixes both branch demands. Pump delivery falls with pressure as their combined demand rises.', String.raw`Q_{\rm load}=p/R+\sqrt{p/1.60}`),
      t('The unique point delivers 6.67 mL/s to the sample. Deleting the bypass would predict 9.26 mL/s and greatly overstate the margin. Reynolds number and pressure must be checked on the installed system.'),
    ],
  },
  transfer: {
    brief: 'The liquid viscosity doubles. The pump and three candidate bypass cartridges have been independently characterized at this temperature. Keep the original pump curve. Each bypass now follows p = Kb² with K equal to 3.20, 6.40 or 12.80 in the same numerical units. The revised sample target is at least 4.80 mL/s. The 72 kPa operating limit remains.',
    tasks: [
      num('Find the minimum common pressure that can deliver the revised sample target.',
        'Minimum pressure', 'kPa', 128*.05*1.8*4.8e-6/(Math.PI*.004**4)/1000, 0.015,
        'Start with the sample demand alone. The bypass determines whether the pump can reach the required pressure.', [
          t('Doubling viscosity doubles the tube resistance.', String.raw`R'=14.32394\ \mathrm{kPa/(mL/s)}`),
          t('The lowest feasible pressure occurs at the minimum sample flow.', String.raw`p_{\min}=R'(4.80)=68.755\ \mathrm{kPa}`),
        ], 'Only about 3.25 kPa separates this pressure from the upper limit.', [
          [34.37747, 'Doubling viscosity doubles the sample resistance. Check whether the pressure calculation still uses the original viscosity.'],
        ]),
      decide('Which bypass cartridge, if any, meets both revised limits?',
        [
          ['K = 6.40', 'The common pressure falls inside the narrow admissible band.'],
          ['K = 3.20', 'An easier bypass diverts enough flow to leave the sample below its minimum.'],
          ['K = 12.80', 'The added restriction drives operating pressure above its allowed value.'],
          ['No cartridge satisfies both conditions.', 'Evaluate the middle cartridge using the new viscosity at both pressure boundaries.'],
        ], 0,
        'Compare pump delivery minus total branch demand at the two pressure limits for each cartridge.', [
          t('A crossing inside the pressure band needs a nonnegative residual at its lower edge and a nonpositive one at its upper edge.', String.raw`f(p)=\sqrt{(92-p)/0.30}-p/R'-\sqrt{p/K}`),
          t('The predicted operating pressures in order of increasing K are 66.56, 71.27 and 74.58 kPa. The middle cartridge supplies about 4.98 mL/s through the sample.'),
        ], 'A larger bypass resistance raises pressure even as total pump output decreases.'),
    ],
    defend: 'Justify the selected cartridge without solving each nonlinear equation to full precision. Explain which uncertainty in tube geometry especially deserves a check.',
    review: [
      t('At the two limiting pressures solve for the bypass coefficient that exactly balances the pump.', String.raw`K(p)=\frac{p}{\left[\sqrt{(92-p)/0.30}-p/R'\right]^2}`),
      t('The allowable range is about 4.29 to 7.31. Only 6.40 lies inside. A bore error has a fourth-power effect on tube resistance and could consume the small pressure margin.'),
    ],
  },
  rubric: [
    'Did my balances keep pressure common across the two paths while adding flow rates?',
    'Did I test the flow regime using the tube’s own speed and dimensions?',
    'Did I show why one cartridge misses the sample target and another exceeds the pressure cap?',
  ],
} satisfies StudyCase
