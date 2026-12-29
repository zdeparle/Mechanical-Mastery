import figures from '../figures/measure/09'
import type { Week } from '../types'

export default {
  figures,
  id: '09',
  title: 'Contact temperature measurements',

  question:
    'A calibrated surface thermometer reads lower than expected. Its wires conduct heat away while its excitation current warms the sensing element. Can the two errors cancel and still conceal a faulty estimate?',
  goals: [
    'Separate lead resistance and self-heating errors in a resistance thermometer.',
    'Apply reference-junction compensation with a nonlinear thermocouple relation.',
    'Recover a surface temperature from a specified two-path thermal model and test its sensitivity.',
  ],
  needs: [
    'Use a voltage-current relation for a resistor and evaluate a quadratic.',
    'Balance steady heat rates at a node and distinguish thermal resistance from electrical resistance.',
  ],
  sections: [
    {
      title: 'Measure the resistance of the intended element',
      steps: [
        {
          text: 'A resistance temperature detector, or RTD, reports its own element temperature. Over a specified short interval a calibrated line R = R₀ + S(T − T₀) can approximate the resistance. A wider interval may require a polynomial, tabulation or separate ranges.',
        },
        {
          text: 'With two wires, the measured voltage divided by current includes both lead resistances. If their sum is Rₗ and the calibration slope S is positive, ignoring the leads biases indicated temperature upward.',
          math: String.raw`T_{\rm ind}=T_0+\frac{V/I-R_0}{S},\qquad T_{\rm ind}-T_{\rm element}=\frac{R_l}{S}`,
        },
        {
          text: 'A compensated three-wire circuit can estimate a lead drop using a matched path. Check its dependence on lead equality and current matching. An ideal four-wire circuit senses the element voltage with negligible current in the two sense leads, excluding the voltage drops in the current leads.',
        },
        {
          text: 'All resistance methods still dissipate electrical power I²R in the element. If thermal resistance to the surroundings is θ in K/W, the steady temperature increment is θI²R. Reducing current also reduces the available voltage signal, so readout noise and resolution matter.',
        },
      ],
    },
    {
      title: 'Establish the thermocouple reference',
      steps: [
        {
          text: 'A pair of dissimilar homogeneous conductors produces a voltage associated with a temperature difference. For a specified thermocouple type let E(T) be the tabulated voltage with a reference at 0 °C. With consistent polarity, the measured voltage is a difference of these tabulated values.',
          math: String.raw`V=E(T_h)-E(T_r),\qquad T_h=E^{-1}\!\left[V+E(T_r)\right]`,
        },
        {
          text: 'The simple relation assumes both transitions to the instrument conductors are at the same reference temperature Tᵣ. A compensation sensor must represent that temperature. If a gradient separates the two terminals, one sensor reading may no longer define a valid common reference. A room thermometer far from the terminals can give a misleading reference.',
        },
        {
          text: 'First convert the reference temperature to its equivalent voltage. Add that voltage with the correct sign, then invert the table. Adding a temperature after inverting V alone is exact only under suitable linearity and zero-intercept conditions.',
        },
        {
          text: 'Predict whether changing the reference temperature changes the compensated voltage. This invented calibration is in mV with temperatures in °C.',
          program: {
            source: `def emf(t):
    return 0.04*t + 0.00002*t*t
raw = [emf(100)-emf(r) for r in (0, 20)]
print([round(x, 3) for x in raw], round(raw[1]+emf(20), 3))`,
            output: '[4.2, 3.392] 4.2',
            explain:
              'The reference shift changes the raw reading by 0.808 mV. Correctly restoring the reference voltage recovers the same 4.2 mV for the hot junction.',
          },
        },
      ],
    },
    {
      title: 'Account for contact and heat leakage',
      steps: [
        {
          text: 'Represent the sensor as one temperature Tₘ coupled to a surface at Tₛ by conductance Gₛ and to ambient at Tₐ by conductance Gₐ. A known electrical power P enters the sensor. Assume steady conditions, uniform nodes, linear conductances and negligible disturbance of the surface.',
        },
        {
          text: 'Heat entering from the surface plus electrical power must equal heat leaving to ambient. Solve for the surface temperature, retaining the sign of the ambient term.',
          math: String.raw`G_s(T_s-T_m)+P=G_a(T_m-T_a)`,
        },
        {
          text: 'The surface correction grows with the temperature difference and the ratio of parasitic to intended conductance. Self-heating contributes the opposite sign when inferring the surface from a warm sensor.',
          math: String.raw`T_s=T_m+\frac{G_a}{G_s}(T_m-T_a)-\frac{P}{G_s}`,
        },
        {
          text: 'If conductances are unknown, one steady reading may fit several surface temperatures. Varying current can separate a self-heating trend under fixed contact. A second contact condition, independent surface reference or thermal model is still needed to estimate heat leakage.',
        },
      ],
    },
    {title:'Can a second air temperature identify the contact loss?',steps:[
      {text:'At 20 °C air temperature a contact probe settles at 61.25 °C with 2.50 mW internal power and 62.50 °C with 5.00 mW. At 30 °C air and 2.50 mW it reads 63.25 °C. Assume fixed surface temperature, two constant linear heat paths and negligible disturbance of the surface.'},
      {text:'Subtract the first two steady balances. Surface and air terms cancel except for the common response to probe temperature. This identifies total conductance.',
        math:'G_s+G_a=\\frac{5.00-2.50}{62.50-61.25}=2.00\\ \\mathrm{mW/K}'},
      {text:'Compare the two records at equal power. A 10 K air change produces a 2 K probe change, giving the fraction coupled to air.',
        math:'\\frac{G_a}{G_s+G_a}=\\frac2{10},\\qquad G_a=0.40,\\quad G_s=1.60\\quad(\\mathrm{mW/K})'},
      {text:'Use the first record. Air removes 0.40 × 41.25 = 16.50 mW. The surface supplies 14.00 mW, so its temperature is 61.25 + 14.00/1.60 = 70.00 °C. A changed contact during the third run would undermine the inference.'}
    ]},
  ],
  worked: [
    {
      title: 'Subtract both lead resistances',
      prompt:
        'A two-wire thermometer reports 115.80 Ω. Its calibration is 100.00 Ω at 0 °C with slope 0.385 Ω/K. Each lead contributes 0.20 Ω. Ignore self-heating. Find the element temperature and uncorrected bias.',
      steps: [
        {
          text: 'Subtract 0.40 Ω to obtain 115.40 Ω. The increase over zero is 15.40 Ω. Dividing by 0.385 Ω/K gives a temperature of 40 °C.',
        },
        { text: 'If both leads are left in the reading, the additional indication is 0.40/0.385 ≈ 1.039 K.' },
      ],
      check: 'The correction is downward. One lead alone accounts for only half the total extra resistance.',
    },
    {
      title: 'Reduce current and review the signal',
      prompt:
        'A 120 Ω sensing element draws 2 mA. Its effective thermal resistance to an isothermal bath is 250 K/W. Assume constant resistance for this small increment. Compare with a 1 mA setting.',
      steps: [
        {
          text: 'At 2 mA power is 0.002²·120 = 0.00048 W, giving a rise of 0.120 K. The nominal voltage is 240 mV.',
        },
        { text: 'At 1 mA the nominal voltage is 120 mV and the power is 0.00012 W. The rise is 0.030 K.' },
      ],
      check:
        'Halving current halves voltage and quarters heating. A fixed input-voltage noise then produces twice the resistance uncertainty.',
    },
    {
      title: 'Check a nonlinear compensation shortcut',
      prompt:
        'Over 0 to 150 °C use the synthetic calibration E(T) = 0.04T + 0.00002T² in mV, with T in °C. A thermocouple reads 3.392 mV at a 20 °C reference. Compare correct compensation with adding 20 °C after direct inversion.',
      steps: [
        {
          text: 'The reference contributes 0.808 mV. Restoring it gives 4.200 mV, which corresponds to 100 °C on the given monotonic calibration.',
        },
        {
          text: 'To invert a reading e in mV, solve 0.00002T² + 0.04T − e = 0. The root inside the stated range is [√(0.04² + 0.00008e) − 0.04]/0.00004. At e = 3.392 this gives about 81.48 °C. Adding 20 °C would produce 101.48 °C, about 1.48 K too high.',
        },
      ],
      check: 'Substituting 100 and 20 °C into the difference of the two EMFs recovers the original voltage.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Uncorrected bias',
      unit: 'ΔK',
      value: 2,
      abs: 0.0005,
      slips: [{ value: 1, feedback: 'Both leads carry the measurement current and contribute resistance.' }],
      prompt:
        'A two-wire sensor has two 0.40 Ω leads. The element sensitivity is +0.40 Ω/K. Neglect all other errors. Find the temperature bias from neglecting the leads, indicated minus true.',
      hint: 'Convert the sum of both added resistances to a temperature interval.',
      solution: [{ text: 'The added 0.80 Ω corresponds to 0.80/0.40 = +2 K.' }],
      check: 'The result is a temperature difference independent of the choice of Celsius or kelvin zero.',
    },
    {
      kind: 'choice',
      prompt:
        'A four-wire RTD has an ideal high-impedance voltage input. Doubling the excitation current raises its reported steady temperature despite a constant bath. Which mechanism best fits a rise proportional to current squared?',
      hint: 'Focus on power deposited at the sensing element itself.',
      options: [
        {
          text: 'Voltage drop across the sense leads under zero sense current.',
          feedback: 'No current through those leads gives no resistive voltage drop.',
        },
        {
          text: 'Self-heating from electrical dissipation.',
          feedback: 'Over a small interval with fixed thermal resistance the rise follows I²R.',
        },
        {
          text: 'An unchanged zero offset in the resistance calibration.',
          feedback: 'A constant resistance offset creates a fixed temperature bias.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Four-wire sensing removes the current-lead voltage contribution under the stated assumptions. The element still dissipates energy as current passes through it.',
        },
      ],
      check:
        'Compare the observed change at several currents after settling and check for current-dependent electronic offsets too.',
    },
    {
      kind: 'number',
      label: 'Hot-junction temperature',
      unit: '°C',
      value: 80,
      abs: 0.005,
      slips: [
        {
          value: 60,
          feedback:
            'That is the temperature difference for this linear calibration. Include the reference junction.',
        },
      ],
      prompt:
        'An ideal linear thermocouple has E(T) = 0.050T mV with T in °C. It reads +3.00 mV with a 20 °C reference. Find the hot-junction temperature.',
      hint: 'Compute the equivalent EMF at 20 °C before solving for the hot junction.',
      solution: [
        { text: 'The reference EMF is 1.00 mV. The restored EMF is 4.00 mV, corresponding to 80 °C.' },
      ],
      check: 'The junctions differ by 60 K. At 0.050 mV/K that produces 3.00 mV.',
    },
    {
      kind: 'choice',
      prompt:
        'A passive sensor has positive thermal conductances to a 90 °C surface and 30 °C ambient. There are no other heat paths or sources. Where must its steady temperature lie?',
      hint: 'What signs must the two heat rates have for their sum to vanish?',
      options: [
        {
          text: 'Strictly between 30 and 90 °C.',
          feedback:
            'At steady state the two conductances give a weighted average with both weights positive.',
        },
        {
          text: 'Exactly 90 °C for any nonzero surface conductance.',
          feedback: 'At 90 °C no heat enters from the surface, yet the ambient path still carries heat away.',
        },
        {
          text: 'Below 30 °C if ambient conductance is larger.',
          feedback: 'Both paths would then deliver heat into the sensor.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Set total heat input to zero. The result is (90Gₛ + 30Gₐ)/(Gₛ + Gₐ). The larger conductance pulls the result toward its own temperature.',
        },
      ],
      check: 'Letting one conductance approach zero recovers the opposite reservoir’s temperature.',
    },
    {
      kind: 'number',
      label: 'Surface temperature',
      unit: '°C',
      value: 82,
      abs: 0.005,
      slips: [
        { value: 70, feedback: 'This is the sensor temperature before allowing for heat loss to ambient.' },
      ],
      prompt:
        'At steady state a passive sensor reads 70 °C in 22 °C ambient. The conductance to the surface is 0.080 W/K and to ambient 0.020 W/K. There is no other heat exchange. Find the surface temperature.',
      hint: 'Find the heat lost to ambient and use it to infer the surface-to-sensor drop.',
      solution: [
        {
          text: 'Ambient heat loss is 0.020·48 = 0.96 W. The surface must supply this across 0.080 W/K, requiring a 12 K drop. The surface is at 82 °C.',
        },
      ],
      check: 'The sensor lies closer to the surface because that conductance is four times larger.',
    },
  ],
  assignment: {
    title: 'Separate two opposing temperature biases',
    brief:
      'A simulated four-wire sensor has calibration R = 100 + 0.385T Ω with T in °C. At the same steady test condition its resistance is 130.8385 Ω at 1 mA and 130.9540 Ω at 2 mA. Use the local empirical model Tₘ = T₀ + bI² with I in mA. Ambient is 20 °C. An independent contact study puts the surface-to-ambient conductance ratio Gₛ/Gₐ between 15 and 25, nominally 19.',
    deliverables: [
      'Reduce both readings and extrapolate to zero current. State what a third current would test.',
      'Infer the nominal surface temperature and the range from contact uncertainty alone under the two-path model.',
      'Decide whether this record guarantees a surface below 83 °C. Explain what a better electrical calibration could and could not settle.',
    ],
    review: [
      {
        text: 'The indicated temperatures are 80.1 and 80.4 °C. The slope in squared current is (80.4 − 80.1)/(4 − 1) = 0.1 K/mA² and the zero-current intercept is 80.0 °C. For example, at 1.5 mA the line predicts 80.0 + 0.1 × 1.5² = 80.225 °C before rounding. Test that prediction after the same settling procedure. An extra point is needed because two distinct currents already determine both line coefficients.',
      },
      {
        text: 'At zero current the inferred surface is 80 + 60/19 ≈ 83.158 °C. The contact range gives a minimum of 80 + 60/25 = 82.4 °C and a maximum of 80 + 60/15 = 84.0 °C.',
      },
      {
        text: 'The range crosses 83 °C. The record cannot establish the claim. Further electrical calibration could reduce uncertainty in the intercept. An independent thermal check is needed to constrain heat leakage and verify that the surface remained unchanged.',
      },
    ],
  },
  readings: [
    {
      title: 'Analog Devices · RTD measurement system design essentials',
      url: 'https://www.analog.com/en/resources/technical-articles/rtd-measurement-system-design-essentials.html',
      lookFor:
        'Compare two-, three- and four-wire temperature measurement paths and the effect of current on self-heating.',
    },
    {
      title: 'Texas Instruments · A basic guide to thermocouple measurements',
      url: 'https://www.ti.com/lit/an/sbaa274a/sbaa274a.pdf',
      lookFor:
        'Follow the conversion from the measured thermocouple EMF and terminal temperature to an equivalent reference voltage.',
    },
    {
      title: 'NIST · Thermocouple calibration services',
      url: 'https://www.nist.gov/pml/sensor-science/temperature-humidity/thermocouples-calibrations-services',
      lookFor:
        'Identify the temperature scale and reference conventions used when a thermocouple is calibrated.',
    },
  ],
} satisfies Week
