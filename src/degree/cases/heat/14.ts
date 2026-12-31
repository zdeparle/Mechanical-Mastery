import drawings from '../../figures/cases/heat/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Does more airflow help a wet print dry?',
  weeks: ['01', '07', '10', '13'],
  setup: 'A wet print dries on a temperature-controlled platen. Before changing the fan, identify the power and mass balances. Could more airflow reduce the heater power needed for a specified water removal rate?',
  main: {
    brief: 'Model a continuously wetted test sheet of exposed area 0.0750 m². At steady state the entire surface has temperature T in °C. A heater supplies up to 36.0 W through an insulated backing. Air and large black surroundings are at 22.0 °C. Take h = 16 W/(m²·K), mass transfer coefficient km = 0.0140 m/s, bulk water vapor concentration 0.600 mol/m³, emissivity 0.90 and Stefan–Boltzmann constant 5.67 × 10⁻⁸ W/(m²·K⁴). Use the supplied dilute transfer model between 20 and 29 °C. Water arrives at surface temperature. Take molar mass 0.0180 kg/mol and latent heat 2.44 MJ/kg. Ignore edge losses and storage. The trial requires at least 0.800 g/min of evaporation while T ≤ 27.0 °C.',
    math: String.raw`c_s(T)=1.280+0.0720(T-25)\ \mathrm{mol/m^3},\qquad \dot n=k_m A(c_s-c_\infty)`,
    tasks: [
      num('What is the lowest surface temperature that can supply the target evaporation rate under this air condition?',
        'Required temperature', '°C', 25.353713501861648, 0.005,
        'Convert the target to moles per second and infer the required concentration difference before solving for temperature.', [
          t('The target fixes the molar flow and the surface concentration.', String.raw`\dot n_*=\frac{0.800}{60000(0.0180)},\qquad c_s=0.600+\frac{\dot n_*}{0.0140(0.0750)}=1.30547\ \mathrm{mol/m^3}`),
          t('Invert the local equilibrium relation.', String.raw`T_*=25+(1.30547-1.280)/0.0720=25.354^\circ\mathrm C`),
        ], 'The local concentration increases with temperature, so colder surfaces remove less water here.', [
          [17.02038, 'A dry-air assumption can give this value. It is below the 20 °C model limit. Include the specified bulk concentration and check the temperature range again.'],
        ]),
      num('What heater power is needed at exactly the target rate?',
        'Heater demand', 'W', 37.9005428151511, 0.02,
        'Combine the latent term with the signs of both surface exchanges at the required temperature.', [
          t('Evaporation consumes power even at zero surface-to-air temperature difference.', String.raw`P_{\rm latent}=(0.800/60000)(2.44\times10^6)=32.533\ \mathrm W`),
          t('Both other terms here remove heat. Use absolute temperatures for the fourth powers.', String.raw`P=P_{\rm latent}+hA(T_*-22)+\epsilon\sigma A[(T_*+273.15)^4-295.15^4]`),
          t('Convection carries 4.024 W and radiation carries 1.343 W. The heater must deliver about 37.90 W.'),
        ], 'A heater rating based on latent energy alone misses more than 5 W in this condition.', [
          [32.53333, 'The surface is warmer than both the air and the surroundings. Include both outward heat rates.'],
          [36.55779, 'Radiation remains positive even with a modest temperature difference. Use kelvin inside each fourth power.'],
        ]),
      decide('What does this model establish for the original air setting?',
        [
          ['The trial passes because the required temperature is below 27 °C.', 'A temperature can satisfy the print limit while exceeding the heater’s capacity to maintain it.'],
          ['The target is infeasible at this setting because the minimum required heater power exceeds its rating.', 'A cooler surface loses evaporation rate. A warmer one requires still more power.'],
          ['Raising the surface to 27 °C will meet the target within the existing power budget.', 'Evaporation, convection and net radiation all increase over that interval.'],
        ], 1,
        'Check which way each term changes as T rises above the lowest qualifying temperature.', [
          t('The target temperature lies in the allowed interval, but the heater falls about 1.90 W short at that point.'),
          t('Both sensible losses and the evaporation term increase with T. The shortfall cannot be cured by a hotter command.'),
        ], 'A steady heater cap constrains surface temperature through the total energy balance.'),
    ],
    defend: 'Explain why calculating water removal from available heater power divided by latent heat would give the wrong disposition. Identify the temperature range where the direction of the sensible exchanges reverses.',
    review: [
      t('Converting 36 W directly to evaporation predicts 0.885 g/min. It implicitly sends the full input to the phase change.'),
      t('The required mass transfer fixes T near 25.35 °C. At this temperature the air and enclosure together remove about 5.37 W. That leaves too little heater power for the target.'),
      t('Below 22 °C both environmental terms instead supply energy to the wet surface. Their directions follow temperature differences, not the presence of a heater.'),
    ],
  },
  transfer: {
    brief: 'A higher fan setting raises h to 24 W/(m²·K) and km to 0.0210 m/s. It leaves 34.0 W available for the heater, and its waste heat leaves elsewhere. Inlet humidity can now vary. Keep the same wet surface, surroundings, temperature limit and minimum removal rate. Treat bulk vapor concentration as the adjustable humidity variable.',
    tasks: [
      num('What is the greatest bulk vapor concentration at which both limits can still be met?',
        'Maximum vapor concentration', 'mol/m³', 0.6417987022849896, 0.0003,
        'At the limiting humidity use both the full heater rating and the target evaporation. The remaining power sets a surface temperature before you solve for humidity.', [
          t('After evaporation, 1.4667 W remains for sensible losses. The balance has one root near 22 °C.', String.raw`1.46667=1.8(T-22)+0.90\sigma A[(T+273.15)^4-295.15^4]`),
          t('The root is 22.6682 °C. Use the larger mass coefficient to recover the allowed bulk concentration.', String.raw`c_{\infty,\max}=c_s(22.6682)-\dot n_*/(0.0210 A)=0.64180\ \mathrm{mol/m^3}`),
        ], 'The displayed 0.64180 mol/m³ rounds slightly upward. To set a ceiling in steps of 0.0001 mol/m³, check the unrounded root. At 0.6417 the model needs just under 34 W. At 0.6418 it needs just over.', [
          [0.652355, 'Neglecting radiation allocates too much of the remaining power to convection and overestimates allowed humidity.'],
        ]),
      decide('A supply-air contract allows 0.600 to 0.650 mol/m³. Which assessment is supported for the new fan?',
        [
          ['It cannot meet the target anywhere because heater power fell.', 'A larger mass coefficient lowers the temperature required to reach the target in the drier part of the range.'],
          ['It meets the target throughout because the mass transfer coefficient rose by 50%.', 'The wettest inlet exceeds the concentration compatible with the available power.'],
          ['It covers part of the range because available power runs out toward the wet end.', 'The limiting concentration lies inside the offered range.'],
        ], 2,
        'Compare both endpoints with the concentration at the joint power and evaporation boundary.', [
          t('At 0.600 mol/m³ the required temperature is about 22.09 °C. The two sensible losses are small and the total demand is about 32.73 W.'),
          t('At 0.650 mol/m³ the required temperature rises beyond the 34 W balance. Limiting inlet humidity would change the supported operating range.'),
        ], 'The limiting temperature stays well below 27 °C. This boundary comes from power and mass transport together.'),
    ],
    defend: 'Explain why the stronger fan can save heater power at the dry inlet even though the convective coefficient rises. Which assumption limits extension of this conclusion to the entire drying time of a real sheet?',
    review: [
      t('A higher mass coefficient reduces the vapor concentration difference required for a fixed evaporation rate. At the dry inlet this moves the surface much closer to room temperature, shrinking the heat-loss driving differences.'),
      t('The surface must remain continuously wet. Once internal diffusion or partial dry-out controls water supply, the prescribed surface equilibrium and area can cease to describe the sheet.'),
    ],
  },
  rubric: [
    'Did I convert mass to molar rate and distinguish the bulk and surface concentrations?',
    'Did I use the correct sign and temperature scale for each environmental exchange?',
    'Did I establish the maximum humidity from both conservation laws and state why wet area matters?',
  ],
} satisfies StudyCase
