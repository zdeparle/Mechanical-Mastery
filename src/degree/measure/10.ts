import figures from '../figures/measure/10'
import type { Week } from '../types'

export default {
  figures,
  id: '10',
  title: 'Pressure and flow measurements',

  question:
    'A differential-pressure meter reports more water than the collection record accounts for. How large is the discrepancy after allowing for pressure, geometry, calibration and timing?',
  goals: [
    'Convert among absolute, gauge and differential pressure and correct a hydrostatic offset.',
    'Derive a converging-section flow relation from continuity and the mechanical energy balance.',
    'Compare pressure-derived and collection-derived flow estimates with first-order uncertainty.',
  ],
  needs: [
    'Apply steady incompressible continuity and Bernoulli’s equation.',
    'Combine independent standard uncertainties using local sensitivities.',
  ],
  onPaper: {
    after:"Test against a collection record",
    title:"Is extra collected mass a clock error or a tare error?",
    ask:"A diverter collects a steady stream for a commanded time t plus a repeatable extra time τ. Every reported mass includes the same additive tare error b. At one flow, 8.00 and 20.00 s commands give 2.480 and 6.080 kg. At an independently known 0.150 kg/s, a 10.00 s command gives 1.550 kg. Assume full capture without loss. Determine both errors. Could more timings at the first flow separate them?",
    steps:[
      {text:"At fixed mass rate q, both errors affect the intercept of reported mass against commanded time. Subtract runs to identify the first rate.",
        math:"m=qt+(q\\tau+b),\\qquad q_1=\\frac{6.080-2.480}{20-8}=0.300\\ \\mathrm{kg/s}"},
      {text:"The excess above qt is 0.080 kg for the first flow and 0.050 kg for the second. The change in excess isolates the extra time.",
        math:"\\tau=\\frac{0.080-0.050}{0.300-0.150}\\ \\mathrm s=0.200\\ \\mathrm s"},
      {text:"At the lower flow the extra time adds 0.030 kg. The rest is a +0.020 kg tare error. Extra timings at just one flow would measure the same combined intercept."},
    ],
    verify:"At 20.00 s the actual capture lasts 20.20 s, yielding 6.060 kg before the balance adds 0.020 kg. As flow tends to zero the clock contribution vanishes and the tare error remains.",
  },
  sections: [
    {
      title: 'Define the reference at each pressure port',
      steps: [
        {
          text: 'Absolute pressure refers to vacuum. Gauge pressure subtracts the specified ambient pressure. A differential sensor reports the pressure at its positive port minus that at its negative port. Two simultaneous gauge readings sharing one ambient reference can be subtracted directly.',
        },
        {
          text: 'A liquid-filled static connection transmits a hydrostatic difference. With z increasing upward, the pressure at the sensor plus ρgz at the sensor equals the pressure plus ρgz at the tap. Account for the fluid in the connection itself.',
          math: String.raw`p_{\rm sensor}=p_{\rm tap}+\rho g(z_{\rm tap}-z_{\rm sensor})`,
        },
        {
          text: 'A sensor below the tap reads higher for a continuous positive-density liquid column. For a differential measurement apply the correction to each side. Equal heads cancel. Gas pockets, different fill densities or temperature gradients can defeat that cancellation.',
        },
        {
          text: 'A static wall tap measures a different quantity from a stagnation probe. A larger pressure difference can reflect elevation, flow acceleration or irreversible loss. Label the two locations and the measured pressure type before interpreting any difference.',
        },
      ],
    },
    {
      title: 'Use the right geometry for a pressure meter',
      steps: [
        {
          text: 'Consider a horizontal converging section with upstream diameter D, throat diameter d and β = d/D below one. For an incompressible steady flow, the smaller area A₂ gives v₂ = Q/A₂ and v₁ = β²v₂. Use cross-sectional mean velocities and unit kinetic-energy coefficients.',
        },
        {
          text: 'Ignoring losses for the ideal relation, the drop in static pressure supplies the increase in kinetic energy per volume. Substitution produces the fourth power of the diameter ratio.',
          math: String.raw`p_1-p_2=\tfrac12\rho v_2^2(1-\beta^4)`,
        },
        {
          text: 'For forward flow introduce a calibrated discharge coefficient C_d multiplying the ideal prediction. Use the pressure difference at the stated taps, corrected to their locations. A downstream pressure-recovery tap would describe another geometry.',
          math: String.raw`Q=C_d\frac{\pi d^2}{4}\sqrt{\frac{2\Delta p}{\rho(1-\beta^4)}}`,
        },
        {
          text: 'The coefficient may depend on Reynolds number, installation and tap arrangement. A zero or reversed pressure difference near the sensor offset calls for checking direction and resolution. Taking an absolute value can hide a reversed connection.',
        },
      ],
    },
    {
      title: 'Test against a collection record',
      steps: [
        {
          text: 'With no leakage, evaporation or change in storage between the meter and collector, net mass divided by density and elapsed time gives the mean volumetric flow over the interval. A tare removes the initial mass. Record the actual start and stop convention.',
        },
        {
          text: 'For a steady fluid and positive Δp, logarithmic differentiation of the meter model with fixed D gives the local fractional sensitivities. Increasing d affects both throat area and β. In ln Q the area term contributes 2 to the coefficient of δd/d. Differentiating −½ ln(1 − β⁴) contributes another 2β⁴/(1 − β⁴), so the total is 2/(1 − β⁴).',
          math: String.raw`\frac{\delta Q}{Q}\approx\frac{\delta C_d}{C_d}+\frac{2}{1-\beta^4}\frac{\delta d}{d}+\frac{\delta(\Delta p)}{2\Delta p}-\frac{\delta\rho}{2\rho}`,
        },
        {
          text: 'Combine independent contributions in quadrature after multiplying by their coefficients. A shared density estimate creates covariance across the meter and the collection calculation. Write Q₁ for the meter and Q₂ for collection. A common fractional density error e changes Q₁ − Q₂ by approximately (−Q₁/2 + Q₂)e. This sign matters because the same density enters the collector as 1/ρ.',
        },
        {
          text: 'A fluctuating pressure also changes the reduction. Predict which average is larger for two equal-duration intervals with positive pressures and fixed meter coefficient. The common scale factor is omitted.',
          program: {
            source: `from math import sqrt
dp = [1, 9]
average_flow = sum(sqrt(p) for p in dp)/len(dp)
flow_from_average = sqrt(sum(dp)/len(dp))
print(average_flow, round(flow_from_average, 3))`,
            output: '2.0 2.236',
            explain:
              'The square root is concave. Applying it after averaging overstates the mean of the two quasi-steady flows. Rapid transients would also require checking the validity of the steady model.',
          },
        },
      ],
    },
    {title:'Did the meter zero move, or did its scale change?',steps:[
      {text:'Two steady full-stream collections give 1.00 and 2.00 L/s while the corresponding raw differential readings are 4.50 and 16.50 kPa. Model forward flow as Q = K√(y − b) with positive K and constant pressure offset b. Use exact observations for this model check.'},
      {text:'Square and rearrange so the raw reading y is linear in squared reference flow. Subtracting the two equations removes b.',
        math:'y=b+Q^2/K^2,\\qquad \\frac1{K^2}=\\frac{16.50-4.50}{2^2-1^2}=4.00\\ \\frac{\\mathrm{kPa}}{(\\mathrm{L/s})^2}'},
      {text:'The fitted scale is 0.50 L/s per square root of kPa and the offset is +0.50 kPa. At a held-out collection rate of 1.50 L/s, the model predicts the raw reading.',
        math:'y_{\\rm predicted}=0.50+4(1.50)^2=9.50\\ \\mathrm{kPa}'},
      {text:'If the raw channel reads 9.80 kPa instead, its residual is +0.30 kPa. The two-parameter fit misses this point. Verify the no-flow zero and collection timing before assigning the discrepancy to the meter coefficient.'}
    ]},
  ],
  worked: [
    {
      title: 'Refer pressure to an elevated tap',
      prompt:
        'A sensor reads 45.000 kPa gauge and sits 0.50 m below the tap. The static fill has density 1000 kg/m³. Take g = 9.81 m/s² and ambient pressure 98.000 kPa absolute. Find the tap pressure on both scales.',
      steps: [
        {
          text: 'The sensor receives an added 1000·9.81·0.50 = 4905 Pa of liquid head. Subtract 4.905 kPa to obtain 40.095 kPa gauge at the tap.',
        },
        { text: 'Add the local ambient reference. The tap pressure is 138.095 kPa absolute.' },
      ],
      check:
        'The lower sensor has higher pressure. Adding ambient before removing the head gives the same final absolute value.',
    },
    {
      title: 'Convert the throat pressure difference',
      prompt:
        'A horizontal meter has D = 20 mm, d = 10 mm and C_d = 0.975. Water density is 1000 kg/m³ and the upstream-to-throat static drop is 3.00 kPa. Estimate steady flow.',
      steps: [
        {
          text: 'The ratio β is 0.5, so 1 − β⁴ = 0.9375. The ideal throat velocity is √(6000/937.5) ≈ 2.530 m/s.',
        },
        {
          text: 'Multiply by the throat area π·0.010²/4 and by 0.975. The result is approximately 0.00019372 m³/s, or 11.623 L/min.',
        },
      ],
      check:
        'The mean upstream speed is one quarter of the actual throat speed because the upstream area is four times larger.',
    },
    {
      title: 'Check partial cancellation of density uncertainty',
      prompt:
        'At a common nominal density, a pressure meter indicates 20 L/min and collection indicates 19 L/min. Their dependencies on density are proportional to ρ⁻¹ᐟ² and ρ⁻¹ respectively. What standard uncertainty does a shared 1% relative density uncertainty contribute to the signed difference, meter minus collection?',
      steps: [
        {
          text: 'For a small fractional density change e, the two readings change by −10e and −19e L/min respectively. Their difference changes by (−10 + 19)e = 9e L/min.',
        },
        { text: 'The corresponding standard contribution is 9·0.01 = 0.09 L/min.' },
      ],
      check:
        'Treating density as independent across the two reductions would count a common input twice and miss the partial cancellation.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Gauge pressure',
      unit: 'kPa',
      value: -14,
      abs: 0.005,
      slips: [
        {
          value: 14,
          feedback:
            'The local absolute pressure is below atmospheric pressure. Preserve the sign when subtracting ambient.',
        },
      ],
      prompt:
        'A pressure port is at 84 kPa absolute in a room at 98 kPa absolute. Determine the gauge pressure relative to that room.',
      hint: 'Which reference is subtracted from the absolute reading?',
      solution: [{ text: 'Gauge pressure is 84 − 98 = −14 kPa.' }],
      check: 'Adding the 98 kPa reference back gives a positive 84 kPa absolute.',
    },
    {
      kind: 'choice',
      prompt:
        'A liquid-filled positive line descends from its tap to a differential sensor. The negative line connects at the same elevation as its tap. Both taps have equal static pressure, with no flow in the lines. What is the indicated difference before any head correction?',
      hint: 'Apply the hydrostatic relation to each connection independently.',
      options: [
        {
          text: 'Zero because the two tap pressures agree.',
          feedback: 'The sensor receives pressures at the ends of the connections.',
        },
        {
          text: 'Negative because the positive line runs downward.',
          feedback: 'A liquid column gains pressure downward.',
        },
        {
          text: 'Positive because only the positive side gains hydrostatic head.',
          feedback: 'The line configuration adds pressure at the positive port.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The positive line adds ρg times its vertical descent. The negative line adds zero for equal end elevations.',
        },
      ],
      check: 'Giving both sides identical fill and descent would cancel the difference.',
    },
    {
      kind: 'number',
      label: 'Mean volume flow',
      unit: 'L/min',
      value: 24,
      abs: 0.005,
      slips: [{ value: 0.4, feedback: 'That is the flow in liters per second. Convert to a minute basis.' }],
      prompt:
        'A collector rises from 4.0 to 16.0 kg in 30.0 s. Fluid density is 1000 kg/m³ and the full stream reaches the collector. Find mean flow in L/min.',
      hint: 'Use the change in mass before converting to volume.',
      solution: [
        {
          text: 'The collected mass is 12 kg, equivalent to 12 L. Dividing by half a minute gives 24 L/min.',
        },
      ],
      check: 'At the same rate a full minute would collect 24 kg.',
    },
    {
      kind: 'choice',
      prompt:
        'At low forward flow, a meter uses Q = K√Δp with constant K > 0. The positive indicated Δp is comparable to its possible zero offset. Why question a first-order fractional uncertainty estimate for Q?',
      hint: 'Examine the derivative of the square root near zero.',
      options: [
        {
          text: 'The plausible pressure interval may cross zero.',
          feedback: 'The local forward-flow approximation can fail over the plausible interval.',
        },
        {
          text: 'A square root has zero sensitivity at zero.',
          feedback: 'Its positive-side slope grows without bound as its argument approaches zero.',
        },
        {
          text: 'Taking the magnitude preserves flow direction.',
          feedback: 'An absolute value removes evidence of a reversed port or offset.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Inspect a zero check and the signed pressure range first. Use a model covering the actual direction and sensor resolution, or report that positive flow cannot be resolved.',
        },
      ],
      check:
        'A well-resolved positive pressure far above the offset is more suitable for local linearization.',
    },
    {
      kind: 'number',
      label: 'Flow uncertainty contribution',
      unit: '%',
      value: 1.5,
      abs: 0.0005,
      slips: [
        { value: 3, feedback: 'A square-root relationship halves the relative sensitivity to pressure.' },
      ],
      prompt:
        'The pressure difference in a steady forward-flow meter is 8.00 kPa with standard uncertainty 0.24 kPa. The flow is proportional to its square root and all other inputs are fixed. Find the first-order relative standard uncertainty in flow as a percent.',
      hint: 'Differentiate the logarithm of the flow with respect to the logarithm of pressure difference.',
      solution: [
        {
          text: 'The relative pressure uncertainty is 0.24/8 = 3%. The relative flow contribution is half of that, or 1.5%.',
        },
      ],
      check: 'The absolute units of pressure cancel before taking the percentage.',
    },
  ],
  assignment: {
    title: 'Review two flow estimates before accepting a calibration',
    brief:
      'Use a steady horizontal meter with upstream diameter 40 mm, throat diameter 20.00 mm, C_d = 0.970 and corrected static drop 12.00 kPa. A simultaneous full-stream collection gains 45.00 kg in 30.00 s. Use fixed density 1000 kg/m³ and exact upstream diameter. Independent standard uncertainties are 0.02 mm on throat diameter, 0.006 on C_d, 0.20 kPa on the drop, 0.20 kg on net mass and 0.10 s on duration. Use first-order propagation.',
    deliverables: [
      'Calculate both flows in L/min and their signed difference, meter minus collection.',
      'Calculate the standard uncertainty of each estimate and their difference. Apply a review rule that flags an absolute discrepancy above twice the combined standard uncertainty.',
      'Name two plausible causes and propose independent records that would distinguish them. Explain whether changing C_d to force agreement is justified.',
    ],
    review: [
      {
        text: 'The pressure-based flow is about 92.511 L/min. Collection gives 90.000 L/min. The signed discrepancy is +2.511 L/min.',
      },
      {
        text: 'For the meter combine relative terms 0.006/0.970, (2/0.9375)·0.02/20 and 0.20/24 in quadrature. The standard uncertainty is about 0.980 L/min. Collection gives 90 times the quadrature sum of 0.20/45 and 0.10/30, or 0.500 L/min.',
      },
      {
        text: 'The difference has standard uncertainty about 1.100 L/min. The discrepancy exceeds the review threshold of about 2.201 L/min. A positive zero error on the pressure channel raises the meter result. Missing the first part of the collection while the timer runs lowers the other estimate. Check the pressure zero and tap heights independently, then compare the collection timestamps with a separate record of the diversion and weighing. One disagreement cannot identify a coefficient error on its own.',
      },
    ],
  },
  readings: [
    {
      title: 'Ahmari and Kabir · Hydrostatic pressure',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Applied_Fluid_Mechanics_Lab_Manual_%28Ahmari_and_Kabir%29/01%3A_Lab_Manual/01.1%3A_Experiment_%231%3A_Hydrostatic_Pressure',
      lookFor:
        'Confirm the pressure change with elevation and distinguish a local pressure from a force integrated over an area.',
    },
    {
      title: 'Ahmari and Kabir · Bernoulli measurements',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Applied_Fluid_Mechanics_Lab_Manual_%28Ahmari_and_Kabir%29/01%3A_Lab_Manual/01.2%3A_Experiment_%232%3A_Bernoulli%27s_Theorem_Demonstration',
      lookFor:
        'Follow the tap locations through the converging passage and compare velocity and static head.',
    },
    {
      title: 'NIST · Liquid flow standards',
      url: 'https://www.nist.gov/laboratories/tools-instruments/liquid-flow-standards',
      lookFor: 'Find how a liquid-flow standard establishes reference flow from measured mass and time.',
    },
  ],
} satisfies Week
