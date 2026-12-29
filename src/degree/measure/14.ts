import figures from '../figures/measure/14'
import type { Week } from '../types'

export default {
  figures,
  id: '14',
  title: 'Independent verification of a pump test',

  question:
    'A pump report claims at least 80% efficiency. Can an independent reviewer reproduce the number, identify its energy boundary and determine whether the record supports that claim?',
  goals: [
    'Construct a traceable measurement equation for hydraulic, shaft and electrical power.',
    'Validate calibration on separate reference points before reducing a held-out operating record.',
    'Apply a prespecified uncertainty rule, identify the most influential measurements and justify a follow-up study.',
  ],
  needs: [
    'Evaluate the steady mechanical energy balance between two measured sections.',
    'Invert a linear calibration, propagate independent standard uncertainties and compare a result against a guard band.',
  ],
  sections: [
    {
      title: 'Draw the boundary in words',
      steps: [
        {
          text: 'Consider a steady liquid stream entering at section 1 and leaving at section 2. State the pressure tap locations, elevations, flow direction and velocity averaging convention. For constant density and unit kinetic-energy coefficients, the increase in mechanical energy per unit volume is a pressure equivalent ΔΠ.',
          math: String.raw`\Delta\Pi=p_2-p_1+\rho g(z_2-z_1)+\tfrac12\rho(v_2^2-v_1^2)`,
        },
        {
          text: 'The net hydraulic power gained by the stream is QΔΠ. For equal elevation and equal mean velocity this reduces to Q times the outlet-minus-inlet static pressure. Measuring far from the pump can include losses in connecting pipework and change the interpretation.',
        },
        {
          text: 'Define positive shaft power as delivered to the pump and positive flow as inlet to outlet. At steady speed n in rpm and torque T in N·m, the pump efficiency compares hydraulic power with shaft input. The combined drive and pump efficiency compares hydraulic power with electrical input at the stated terminals.',
          math: String.raw`P_s=T\frac{2\pi n}{60},\qquad \eta_p=\frac{Q\Delta\Pi}{P_s},\qquad \eta_{\rm overall}=\frac{Q\Delta\Pi}{P_{\rm elec}}`,
        },
        {
          text: 'For an ordinary steady pumping case with no other energy inputs and a consistent boundary, hydraulic power cannot exceed shaft input. Check sign, scaling and storage before interpreting a result outside the expected range. A plausible ratio alone cannot establish correct calibration.',
        },
      ],
    },
    {
      title: 'Freeze the analysis before verification',
      steps: [
        {
          text: 'Write the reduction model, calibration rules, exclusions, control limits and decision rule before examining the operating record. Identify which reference points determine coefficients and which independently test them. Retain the original channels, timestamps and environmental conditions with units.',
        },
        {
          text: 'For a linear channel y = a + bx, use reference pairs to estimate a and b. Invert the line using x̂ = (y − a)/b with b nonzero. At a check point, report the signed residual x̂ − xᵣ in the physical units of the reference value xᵣ. Two points define a line exactly and supply no residual degrees of freedom. Include additional check points and evidence of linearity, drift and hysteresis where required.',
        },
        {
          text: 'Require simultaneous measurements over a documented steady interval. When fluctuations matter, evaluate averages of synchronized products. Check timing, filtering, saturation and the effect of variation within the interval. An energy ratio over a record uses the ratio of integrated powers.',
        },
        {
          text: 'Compare the arithmetic mean of two instantaneous efficiencies with the ratio of energies for these two equal-duration records. Which weighting follows from the energy balance?',
          program: {
            source: `hydraulic = [60, 160]
shaft = [100, 200]
ratios = [a/b for a, b in zip(hydraulic, shaft)]
print(round(sum(ratios)/2, 3), round(sum(hydraulic)/sum(shaft), 3))`,
            output: '0.7 0.733',
            explain:
              'The higher-input interval supplies twice as much energy. Dividing total hydraulic energy by total shaft energy weights the two ratios accordingly.',
          },
        },
      ],
    },
    {
      title: 'Ask which uncertainty controls the decision',
      steps: [
        {
          text: 'For equal elevations and velocities let p denote the positive pressure rise. With a positive steady operating point, differentiate the product and quotient. The signs determine cancellation or reinforcement of shared errors.',
          math: String.raw`\frac{\delta\eta_p}{\eta_p}\approx \frac{\delta Q}{Q}+\frac{\delta p}{p}-\frac{\delta T}{T}-\frac{\delta n}{n}`,
        },
        {
          text: 'For independent inputs combine their relative standard uncertainties in quadrature and multiply by ηₚ. For correlated channels add the signed covariance terms. Two channels affected by the same uncertain voltage reference may be partly correlated even when their repeat noise is independent.',
        },
        {
          text: 'This project uses a lower guard value ηₚ − 2u(ηₚ) against a specified minimum. Treat the factor two as a stated engineering rule. An exact probability of compliance would require distributional and model assumptions beyond this arithmetic.',
        },
        {
          text: 'Rank variance contributions before recommending better sensors. For independent contributions, set one term to zero and recompute the result as an optimistic bound. For correlated channels reconsider the shared source and its covariance terms together. If the criterion still fails, reducing only that term cannot resolve the decision at the current nominal operating point.',
        },
      ],
    },
    {title:'How precise must the torque measurement become?',steps:[
      {text:'At a steady pump point with equal inlet and outlet speeds and elevations, estimated efficiency is 0.780. Relative standard uncertainties are 0.90% in flow, 0.80% in pressure rise, 0.20% in speed and 1.50% in torque. Assume independence and first-order propagation. Require efficiency minus twice its standard uncertainty to reach 0.755.'},
      {text:'The current lower value is about 0.74983. Hold the estimate fixed for planning. Solve the rule for the entire relative standard uncertainty budget.',
        math:'\\frac{u_\\eta}{\\eta}\\le\\frac{0.780-0.755}{2(0.780)}\\approx0.016026'},
      {text:'Subtract the three fixed contributions in variance units. A negative remainder would rule out a torque-only improvement.',
        math:'u_{T,\\rm rel}\\le\\sqrt{(0.025/1.560)^2-0.009^2-0.008^2-0.002^2}\\approx1.0384\\%'},
      {text:'At 1.00% relative standard uncertainty in torque the predicted lower value is 0.75538. Check that the quoted uncertainty covers the installed load, speed and temperature. A new measurement could change the point estimate too.'}
    ]},
  ],
  worked: [
    {
      title: 'Restore the elevation and velocity terms',
      prompt:
        'A steady 0.003 m³/s water stream has density 1000 kg/m³. The outlet pressure is 100 kPa above the inlet. The outlet is 0.50 m higher, with mean speed 3 m/s compared with 2 m/s at inlet. Assume unit kinetic-energy coefficients and g = 9.81 m/s². Find the gain in hydraulic power.',
      steps: [
        {
          text: 'The elevation contribution is 4905 Pa. The velocity contribution is 0.5·1000·(9 − 4) = 2500 Pa. Both add to the static rise.',
        },
        { text: 'The pressure equivalent is 107405 Pa. Multiplying by 0.003 m³/s gives 322.215 W.' },
      ],
      check:
        'A static-pressure-only calculation gives 300 W and misses the increase in gravitational and kinetic energy.',
    },
    {
      title: 'Compare two legitimate efficiencies',
      prompt:
        'A pump transfers 2.5 L/s through a 120 kPa rise at equal elevation and speed in the fluid sections. The shaft supplies 3 N·m at 1200 rpm. Electrical input to the drive is 450 W. Find pump and overall efficiency.',
      steps: [
        { text: 'Hydraulic output is 2.5·120 = 300 W. Shaft input is 3·1200·2π/60 ≈ 376.991 W.' },
        { text: 'Pump efficiency is about 79.58%. The overall efficiency is 300/450 ≈ 66.67%.' },
      ],
      check:
        'Drive efficiency is 376.991/450 ≈ 83.78%. Multiplying it by the pump efficiency cancels shaft power and gives 300/450.',
    },
    {
      title: 'Evaluate a shared calibration scale',
      prompt:
        'A flow reading and torque reading are each proportional to exactly the same uncertain positive gain g. All other inputs are fixed. What contribution does that gain make to the inferred pump efficiency?',
      steps: [
        {
          text: 'Write Q = gQ₀ and T = gT₀. The gain appears once in the numerator and once in the denominator.',
        },
        {
          text: 'It cancels algebraically, so its contribution to the ratio is zero. The individual powers remain uncertain.',
        },
      ],
      check:
        'Cancellation would be incomplete for unequal gain sensitivities or additive offsets. Do not assume it merely because both instruments share a manufacturer.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Hydraulic power',
      unit: 'W',
      value: 540,
      abs: 0.005,
      slips: [
        {
          value: 540000,
          feedback: 'A liter is 0.001 cubic meter. Convert both pressure and flow to consistent units.',
        },
      ],
      prompt:
        'A steady pump raises liquid pressure by 180 kPa at a flow of 3.0 L/s. Upstream and downstream velocities and elevations are equal. Find hydraulic power delivered to the liquid.',
      hint: 'A kPa multiplied by a liter per second gives one watt.',
      solution: [{ text: 'The product is 180000 Pa·0.003 m³/s = 540 W.' }],
      check: 'Pressure times volume is work and dividing by time gives power.',
    },
    {
      kind: 'choice',
      prompt:
        'A two-point calibration predicts both fitting points exactly. Which additional observation most directly tests whether its interpolation is credible?',
      hint: 'Seek evidence that was not used to select the line.',
      options: [
        {
          text: 'An independent in-range reference with known uncertainty.',
          feedback: 'The held-out point supplies a residual where the line will actually be used.',
        },
        {
          text: 'The same two points printed with more decimal places.',
          feedback: 'A line still has two adjustable parameters for two distinct points.',
        },
        {
          text: 'A flow estimate obtained by requiring efficiency to equal the target.',
          feedback: 'That uses the claim itself to define an input and cannot verify it independently.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Freeze the line and use it to predict the third reference. Compare the signed residual with a prespecified criterion that reflects reference and calibration uncertainty.',
        },
      ],
      check: 'One successful check still leaves other parts of the range and later drift to investigate.',
    },
    {
      kind: 'number',
      label: 'Shaft torque',
      unit: 'N·m',
      value: 10 / Math.PI,
      abs: 0.00055,
      slips: [
        {
          value: 1 / 3,
          feedback: 'The speed is given in revolutions per minute. Use angular speed in radians per second.',
        },
      ],
      prompt:
        'A shaft supplies 600 W at 1800 rpm in steady positive rotation. Find torque in N·m to three decimals.',
      hint: 'Divide power by 2π times revolutions per second.',
      solution: [
        { text: 'Speed is 30 revolutions per second, or 60π rad/s. Torque is 600/(60π) ≈ 3.183 N·m.' },
      ],
      check: 'At half the angular speed the same power would require twice the torque.',
    },
    {
      kind: 'choice',
      prompt:
        'An uncertainty screen requires η − 2u ≥ 0.75. A repeatable record gives η = 0.76 with standard uncertainty 0.01. What does this record establish under the screen?',
      hint: 'Evaluate the lower guard value before comparing with the minimum.',
      options: [
        {
          text: 'The central value alone establishes compliance.',
          feedback: 'The rule applies to the lower guard value.',
        },
        {
          text: 'The result does not establish compliance under the rule.',
          feedback: 'The lower guard value is 0.74. The record falls short of the evidence required.',
        },
        {
          text: 'True efficiency is below 0.75.',
          feedback: 'An inconclusive guarded result does not prove a true shortfall.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Subtract twice the standard uncertainty. The guarded result 0.74 lies below 0.75. More precise evidence or a changed operating condition could alter the decision.',
        },
      ],
      check: 'With the same mean, standard uncertainty no greater than 0.005 would satisfy this rule.',
    },
    {
      kind: 'number',
      label: 'Efficiency standard uncertainty',
      unit: 'percentage points',
      value: 4,
      abs: 0.005,
      slips: [
        {
          value: 5,
          feedback:
            'Five percent is the relative uncertainty of the ratio. Apply it to the efficiency of 80% to obtain an absolute uncertainty.',
        },
      ],
      prompt:
        'A pump efficiency estimate is 80%. Independent relative standard uncertainties in hydraulic output and shaft input are 3% and 4%. Report the first-order absolute standard uncertainty of efficiency in percentage points.',
      hint: 'Combine relative uncertainties in quadrature, then multiply by the nominal efficiency.',
      solution: [
        {
          text: 'The relative standard uncertainty is √(0.03² + 0.04²) = 0.05. Multiplying by 0.80 gives 0.040, or 4 percentage points.',
        },
      ],
      check: 'The nominal value plus one standard uncertainty is 84%.',
    },
  ],
  assignment: {
    title: 'Submit an independent pump review',
    brief:
      'Use these constructed records for steady water flow at matched inlet and outlet elevations and velocities. Pressure calibration pairs (kPa, V) are (0, 0.20) and (200, 4.20). Torque pairs (N·m, V) are (0, 0.10) and (10, 2.10). Use straight lines. Independent checks are (100 kPa, 2.210 V) and (5 N·m, 1.104 V). Allow absolute residuals through 0.80 kPa and 0.030 N·m. The held-out operating run reports pressure 3.400 V, torque 1.660 V, flow 5.000 L/s, speed 1200 rpm and electrical input 1230 W. Independent standard uncertainties already including calibration are 2 kPa, 0.05 N·m, 0.040 L/s and 2 rpm. Require pump efficiency minus twice its standard uncertainty to be at least 0.800.',
    deliverables: [
      'Document the frozen measurement equations, run the two reference checks and explain what those checks can establish.',
      'Report hydraulic, shaft and electrical powers, losses by boundary, pump and overall efficiencies, and the guarded decision for the pump.',
      'Rank variance contributions, test whether perfect pressure measurement alone could pass the rule, and propose a confirmatory data plan. Preserve the original decision in the handoff.',
    ],
    review: [
      {
        text: 'Use p = (Vₚ − 0.20)/0.020 kPa and T = (Vₜ − 0.10)/0.200 N·m with voltages entered numerically in volts. Independent check residuals are +0.50 kPa and +0.020 N·m. Both meet their criteria. Two checks cannot establish full-range behavior.',
      },
      {
        text: 'The held-out readings give 160 kPa and 7.80 N·m. Hydraulic power is 800 W, shaft power about 980.177 W and electrical input 1230 W. The pump accounts for about 180.177 W of loss and the drive about 249.823 W. Pump efficiency is 81.618% and overall efficiency is 65.041%.',
      },
      {
        text: 'Combine relative terms 2/160, 0.040/5, 0.05/7.8 and 2/1200 in descending order of contribution. Multiplying the quadrature sum by 0.81618 gives standard uncertainty about 0.01326 and a lower guard value about 0.78965. The record falls short of the specified evidence.',
      },
      {
        text: 'With pressure uncertainty set to zero, the remaining standard uncertainty is 0.81618√[(0.040/5)² + (0.05/7.8)² + (2/1200)²] ≈ 0.008477. Even this optimistic calculation leaves a lower guard value about 0.79923. Address both pressure and flow calibration and verify the torque zero and synchronized operating point. Repeat on independent records with the same rule. Report this study as a simulated review, with no claim of physical qualification.',
      },
    ],
  },
  readings: [
    {
      title: 'Ahmari and Kabir · Pump head, power and efficiency',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Applied_Fluid_Mechanics_Lab_Manual_%28Ahmari_and_Kabir%29/01%3A_Lab_Manual/01.10%3A_Experiment_%2310%3A_Pumps',
      lookFor:
        'Identify the energy boundary of the published pump and motor efficiency. Compare it with the shaft-input pump efficiency used here.',
    },
    {
      title: 'NIST · Liquid flow standards',
      url: 'https://www.nist.gov/laboratories/tools-instruments/liquid-flow-standards',
      lookFor: 'Examine how independent mass and time records support a reference liquid flow.',
    },
    {
      title: 'NIST · Combining uncertainty components',
      url: 'https://physics.nist.gov/cuu/Uncertainty/combination.html',
      lookFor:
        'Use signed sensitivity coefficients and covariance when two inputs share a calibration source.',
    },
    {
      title: 'JCGM 106 · Measurement uncertainty in conformity assessment',
      url: 'https://www.bipm.org/en/doi/10.59161/JCGM106-2012',
      lookFor:
        'Separate the measurement result, acceptance rule and risk of an incorrect conformity statement.',
    },
  ],
} satisfies Week
