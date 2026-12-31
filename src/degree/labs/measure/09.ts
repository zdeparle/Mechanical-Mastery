import drawing from '../../figures/labs/measure/09'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Which thermometer error survives current reversal?',
  question:
    'A resistance thermometer reads warmer when its excitation changes. Can the log separate a fixed voltage offset from heating and identify a usable current setting?',
  predict:
    'Reverse the current while holding its magnitude and the junction temperatures fixed. Which voltage changes sign, the resistive drop or the junction offset? Does the dissipated power change sign?',
  context: [
    t(
      'The sensor uses separate current and voltage leads. It sits in a constant bath and has reached equilibrium at each current magnitude. A common voltage b from dissimilar junctions stays fixed when current reverses. Nominal current is exact here.',
    ),
    t(
      'Treat self-heating as an empirical resistance increase proportional to the square of the current magnitude I over this range. Use I in mA, voltage in mV and resistance in Ω. The zero-current calibration is R₀ = 100 + 0.400T with T in °C.',
      String.raw`V_+=b+I(R_0+aI^2),\qquad V_-=b-I(R_0+aI^2)`,
    ),
    t(
      'Use the 1 and 2 mA pairs for fitting. Require each reserved pair resistance to agree with the model within 0.005 Ω. Among tested magnitudes choose the largest whose offset-corrected temperature before any heating correction is within 0.10 °C of the inferred bath temperature.',
    ),
  ],
  record: {
    title: 'Signed voltage readings at reversed excitation',
    method:
      'Synthetic steady readings from a low-current polynomial response and an offset. Use the printed values, rounded to 0.0001 mV. Reserve the final four rows at 1.5 and 3 mA for independent reduction.',
    columns: ['Current (mA)', 'Voltage (mV)'],
    rows: [
      [1, 120.035],
      [-1, -120.005],
      [2, 240.175],
      [-2, -240.145],
      [1.5, 180.0825],
      [-1.5, -180.0525],
      [3, 360.555],
      [-3, -360.525],
    ],
  },
  tasks: [
    num(
      'Estimate the common voltage offset by averaging the pair offset estimates at 1 and 2 mA.',
      'Offset',
      'μV',
      15,
      0.005,
      'Add the signed voltages in each pair to cancel the resistive contribution.',
      [
        t('The sums are 120.035 − 120.005 = 0.030 mV and 240.175 − 240.145 = 0.030 mV.'),
        t('Each sum contains two copies of b. Both estimates give 0.015 mV, or 15 μV.'),
      ],
      'A zero-current voltage reading would test this estimate separately if junction temperatures stayed unchanged.',
      [[30, 'The positive and negative records each include one copy of the offset.']],
    ),
    num(
      'Estimate the coefficient a in the resistance model.',
      'Heating coefficient',
      'Ω/mA²',
      0.02,
      0.00005,
      'Subtract signed voltages in each pair, divide by twice the current magnitude and compare resistance against squared current.',
      [
        t(
          'At 1 mA the pair difference divided by 2 mA gives 120.020 Ω. At 2 mA divide 480.320 mV by 4 mA to obtain 120.080 Ω.',
        ),
        t(
          'The change of 0.060 Ω spans a change of 3 mA² in squared excitation. The slope is 0.020 Ω per mA².',
        ),
      ],
      'Doubling the current magnitude multiplies the predicted heating increment by four.',
      [[0.06, 'Divide the resistance increment by the difference of squared current magnitudes.']],
    ),
    num(
      'Extrapolate to zero current and convert the fitted resistance to a bath temperature.',
      'Bath temperature',
      '°C',
      50,
      0.005,
      'The intercept is the measured resistance minus a times the squared current magnitude.',
      [
        t(
          'At 1 mA, subtracting 0.020 Ω gives 120.000 Ω. The 2 mA point gives the same intercept after subtracting 0.080 Ω.',
        ),
        t('Subtract the calibration offset of 100 Ω and divide by 0.400 Ω/°C. The estimate is 50.00 °C.'),
      ],
      'Reversing current alone leaves the 1 mA temperature 0.05 °C above the extrapolated bath.',
      [[50.05, 'This uses the offset-corrected 1 mA resistance before removing heating.']],
    ),
    decide(
      'What is the largest tested current magnitude meeting the temperature criterion after reversal alone?',
      [
        [
          '1.5 mA because it lies between the two fit points.',
          'Its 0.045 Ω heating increment is 0.1125 °C. That exceeds the specified 0.10 °C.',
        ],
        [
          '3 mA because its two polarities make the offset negligible.',
          'Reversal removes the offset but leaves a 0.45 °C heating effect at this setting.',
        ],
        [
          '1 mA because the residual heating is 0.05 °C.',
          'The next larger tested magnitude already exceeds the temperature allowance. Both held pair resistances support the fitted curve.',
        ],
      ],
      2,
      'The temperature limit corresponds to a resistance change of 0.040 Ω. Check every tested magnitude.',
      [
        t(
          'The reserved pair estimates are 120.045 and 120.180 Ω, exactly matching the predictions at the shown precision.',
        ),
        t(
          'At 1, 1.5, 2 and 3 mA the heating increments are 0.05, 0.1125, 0.20 and 0.45 °C. Only the first qualifies.',
        ),
      ],
      'The model predicts a limiting magnitude of √2 mA. That exact setting was never tested.',
    ),
  ],
  report: assignment(
    'Check what a single polarity would hide',
    'At 1 mA compare the temperature inferred from each polarity separately, using signed voltage divided by signed current and no offset correction. Assess a proposed tighter 0.02 °C tolerance.',
    [
      'Report each separate apparent resistance and temperature.',
      'Explain which error appears to cancel and evaluate the reversed estimate.',
      'Propose a new check that targets the tighter requirement.',
    ],
    [
      t(
        'The separate apparent resistances are 120.035 Ω and 120.005 Ω. They give 50.0875 °C and 50.0125 °C.',
      ),
      t(
        'The negative polarity appears to clear the tighter limit because its offset contribution partly cancels heating. The paired reading gives 50.0500 °C, which fails that tighter limit.',
      ),
      t(
        'The fitted heating model suggests a magnitude at most √0.4 ≈ 0.632 mA for the tighter condition. Test a lower-current pair with adequate voltage resolution. This extrapolation below the supplied range needs confirmation.',
      ),
    ],
  ),
  readings: [
    reading(
      'Analog Devices · RTD measurement system design essentials',
      'https://www.analog.com/en/resources/technical-articles/rtd-measurement-system-design-essentials.html',
      'Review resistance thermometer excitation, lead configuration and the tradeoff between heating and voltage sensitivity.',
    ),
  ],
} satisfies Investigation
