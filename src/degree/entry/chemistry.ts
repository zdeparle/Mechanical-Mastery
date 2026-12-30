import figuresE2 from '../figures/returns/chemistry/E2'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Form a mass per unit volume',
    repair: {
      title: 'Carry both units into a concentration',
      why: 'Chemistry uses small masses and volumes together. The unit tracking from Computing works on paper before any chemical formulas appear.',
      url: '/courses/computing/01',
      steps: [
        text('A color standard contains 6 mg of dye in 150 mL of finished solution. Express the volume as 0.150 L before asking how much dye one liter would contain.'),
        text('The concentration is 6/0.150 = 40 mg/L. Every 50 mL portion of this uniform solution contains 2 mg.'),
        text('Three such portions recover the original dye mass. This check uses the volume of solution after mixing.')
      ]
    },
    checks: [
      numerical('A uniform liquid contains 0.045 g of dissolved material in 250 mL of final solution. Find the mass of dissolved material per liter.',
        'Mass concentration', 'mg/L', 180, 0.01, 'Scale the sample to a full liter and convert grams to milligrams.',
        [text('The sample contains 45 mg in a quarter of a liter.'),text('Four equal portions contain 180 mg in 1 L. The concentration is 180 mg/L.')],
        'Multiplying 180 mg/L by 0.250 L gives the original 45 mg.',
        [[0.18, '0.18 is the number of grams per liter. Check the numerator unit.'], [45, '45 mg is the mass in the original quarter-liter portion.']]),
      decide('A well-mixed solution contains 12 g of salt in 600 mL. A 100 mL portion is poured out without evaporation. How do salt mass and salt concentration change in the remaining solution?',
        [['Mass falls and concentration rises.', 'That would require the removed portion to contain less salt per unit volume than the original.'],
         ['Mass and concentration both fall.', 'The mass of salt falls in the same fraction as the volume. Their ratio is preserved.'],
         ['Mass falls and concentration stays fixed.', 'Removing a representative sample removes both salt and liquid in proportion.']],
        2, 'Calculate how much salt travels with one sixth of the solution.',
        [text('The poured portion contains 2 g. There are 10 g left in 500 mL.'),text('Both 12/0.600 and 10/0.500 equal 20 g/L.')],
        'Evaporating pure solvent would be a different process. It would leave all the salt behind.')
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Recover a quantity from a calibration table',
    repair: {
      title: 'Bracket the reading before taking a fraction',
      why: 'A chemistry instrument often reports a signal in place of a concentration. The interpolation method in Computing identifies both the estimate and the range that supports it.',
      url: '/courses/computing/06',
      steps: [
        text('Two standards give signals of 14 and 34 divisions at concentrations of 5 and 15 mg/L. Assume a straight response between these standards.'),
        text('A reading of 19 lies (19 − 14)/(34 − 14) = 1/4 of the way across. The concentration is 5 + (1/4)(15 − 5) = 7.5 mg/L.'),
        text('A signal of 39 falls beyond both standards. Extending the same slope there would need a separate assumption.')
      ]
    },
    checks: [
      decide('An instrument reads 90 divisions at 2 g/L, 60 at 4 g/L and 50 at 8 g/L. Use a straight segment between each adjacent pair. Which concentration gives a reading of 55 divisions?',
        [['6 g/L', 'The reading is halfway from 60 to 50, so the concentration is halfway from 4 to 8 g/L.'],
         ['5 g/L', 'One quarter of the last concentration interval would lower the signal by only 2.5 divisions.'],
         ['7.25 g/L', 'Joining the two end standards with one line skips the change of slope at 4 g/L.']],
        0, 'Find the two consecutive signals that enclose the observation.',
        [text('The applicable slope is (50 − 60)/(8 − 4) = −2.5 divisions per g/L.'),
         text('A drop of 5 divisions requires 2 g/L above the 4 g/L standard, giving 6 g/L.')],
        'The estimate lies between 4 and 8 g/L. The local slope reproduces 55 divisions.'),
      numerical('A synthetic liquid table gives densities of 820 kg/m³ at 15 °C and 796 kg/m³ at 35 °C. Assume linear variation over this interval. Estimate the density at 20 °C.',
        'Density', 'kg/m³', 814, 0.01, 'Calculate the fraction of the temperature interval traversed from 15 °C.',
        [text('The temperature is 5/20 = 1/4 of the way from the first row to the second.'),text('The density drops by a quarter of 24 kg/m³, leaving 814 kg/m³.')],
        'The answer must lie closer to 820 than to 796 because the temperature is nearer the cooler row.',
        [[808, 'The mean density would correspond to 25 °C.'], [826, 'Density decreases as temperature increases in these data.']])
    ]
  },
  {
    skill: 'Read a small difference between large masses',
    repair: {
      title: 'Keep the common offset through subtraction',
      why: 'A small mass obtained by subtraction can be sensitive to rounding. Computing examines loss of detail when nearly equal numbers are combined.',
      url: '/courses/computing/08',
      steps: [
        text('A container reads 73.408 g empty and 73.421 g filled. The difference is 0.013 g, or 13 mg. Rounding both readings to tenths first would erase the sample.'),
        text('A fixed zero shift of +0.020 g in both readings cancels exactly in the difference.'),
        text('Separate deviations of 1 mg per reading could instead add up to 2 mg of error. Identify the error model before combining bounds.')
      ]
    },
    checks: [
      {...numerical("Two displayed masses are 24.815 g before drying and 24.789 g afterwards. Each reading can differ independently from the true mass by up to 0.002 g. What is the smallest possible mass lost?",
        "Minimum loss", "mg", 22, 0,
        "Minimize the starting mass and maximize the finishing mass.", [
          text("The smallest permitted initial mass is 24.813 g. The largest final mass is 24.791 g."),
          text("Subtracting gives a loss of at least 0.022 g = 22 mg."),
        ],
        "The displayed loss is 26 mg. A worst-case 4 mg deviation gives the interval from 22 to 30 mg.",
        [[26, "26 mg is the central estimate. The two independent errors may act in opposite directions."], [24, "A 2 mg allowance covers a single reading. Both have independent bounds."]]),context:"specified limit",
        limitFeedback:{
          below:"The loss would require a reading beyond its allowed error. Use the smallest starting mass and the largest final mass.",
          above:"The true loss could be smaller. The two displays can err in opposite directions. Try that extreme combination.",
        }},
      decide('A balance adds the same unknown constant in grams to every reading. Assume exact scale and no rounding. Which quantity can be found exactly by weighing an empty cup and then the same cup plus liquid?',
        [['The mass of the empty cup', 'Its display contains the unknown offset. A zero reference would be needed.'],
         ['The mass of liquid added', 'The difference cancels the common shift in the two displays.'],
         ['The ratio of full mass to empty mass', 'An additive shift usually changes a ratio, even when both readings share the shift.']],
        1, 'Write both displays using an unknown additive constant.',
        [text('For cup mass c, liquid mass m and offset b, the two displays are c + b and c + m + b.'),
         text('Their difference is m. Changing the assumed offset changes c while leaving m fixed.')],
        'Displays of 20 and 25 g imply 5 g of liquid whether the offset is zero or 1 g.')
    ]
  }
] satisfies Entry[]
