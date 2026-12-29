import figures from '../figures/measure/01'
import type { Week } from '../types'

export default {
  figures,
  id: '01',
  title: 'Measurands, references and traceability',

  question:
    'Two careful inspectors disagree about the length of the same spacer. One reports a contact reading at room temperature and the other reports a length corrected to 20 °C. Did they measure the same quantity?',
  goals: [
    'Define a measurand with its object, location, operating state and reference conditions.',
    'Build a signed measurement equation from raw indications, corrections and conversion factors.',
    'Audit the evidence needed to connect a reported value to a reference through calibration.',
  ],
  needs: [
    'Convert units and interpret a linear expansion coefficient.',
    'Distinguish a sample mean, systematic offset and repeat scatter.',
  ],
  sections: [
    {
      title: 'Specify the quantity before choosing the sensor',
      steps: [
        {
          text: 'A measurand is the quantity intended to be measured. “Length of the spacer” leaves choices about which faces, where on those faces, applied contact force, temperature and support. Different reasonable procedures can therefore target different quantities.',
        },
        {
          text: 'An operational definition might request the separation of specified faces along a marked centerline at 20 °C under a stated contact force after thermal equilibrium. If the faces are not parallel, centerline separation and maximum thickness are different quantities.',
        },
        {
          text: 'For a changing signal also specify location, time origin, duration, bandwidth and whether the reported quantity is a peak, a mean or a root mean square. The mean of a fluctuating voltage and its RMS answer different questions even on the same interval.',
        },
        {
          text: 'Set the decision and precision need before selecting equipment. Range, resolution, sensitivity, loading and dynamic response can all limit a conclusion. Fine display increments alone do not establish small measurement uncertainty.',
        },
      ],
    },
    {
      title: 'Carry signs and units through the measurement chain',
      steps: [
        {
          text: 'The instrument reports an indication. A measurement model combines that indication with references and influence quantities to estimate the measurand. Define the indication error as indicated minus reference under specified conditions. Its additive correction is the negative of that error.',
          math: String.raw`e_{\rm ind}=I-X_{\rm ref},\qquad c=-e_{\rm ind},\qquad X_{\rm corrected}=I+c`,
        },
        {
          text: 'For a comparator displaying part minus reference, first correct the indicated difference. Then add the reference value at the conditions of comparison. A sign check is simple. A longer part must produce a positive corrected difference if the stated convention holds.',
        },
        {
          text: 'If linear thermal expansion from the reference temperature is modeled by L(T) = L₀[1 + α(T − T₀)], solve for the reference-condition length. Use the coefficient for the object being corrected and explicitly state the temperature range of the model.',
          math: String.raw`L_0=\frac{L(T)}{1+\alpha(T-T_0)}`,
        },
        {
          text: 'Predict the difference between the mean raw comparator indication and the corrected mean. Both entries are in micrometers and the check indicates +1.5 μm with equal reference lengths.',
          program: {
            source: `raw = [7.1, 7.4, 7.1]
zero = 1.5
indication = sum(raw)/len(raw)
print(round(indication, 3), round(indication-zero, 3))`,
            output: '7.2 5.7',
            explain:
              'A high zero shifts all readings upward. Subtract the measured zero error once. Rereading the same biased instrument would not remove the offset.',
          },
        },
      ],
    },
    {title:'Could a longer reading hide two equal lengths?',steps:[
      {text:'A comparator reports reference minus part in micrometers. It reads +2 μm at equal lengths and −8 μm in a test. The reference is 50.000 mm at 20 °C and is now at 30 °C. The part is at 35 °C. Use constant linear coefficients of 10 and 20 μm/(m·K) respectively, a stable unit slope and the same defined contact load.'},
      {text:'Correct the comparator first. A difference of −10 μm means the warm part is longer. Expand the reference to its own test temperature.',
        math:'L_r=50.000[1+10^{-5}(30-20)]=50.005\\ \\mathrm{mm}'},
      {text:'Subtract the signed difference to recover the warm part length. Then undo the expansion of that part alone.',
        math:'L_{p,35}=50.005-(-0.010)=50.015\\ \\mathrm{mm},\\quad L_{p,20}=\\frac{50.015}{1.00030}=50.000\\ \\mathrm{mm}'},
      {text:'The nominal estimates agree at 20 °C. A conclusion about agreement within a tolerance still needs uncertainties for both temperatures, the reference and the comparison.'}
    ]},
    {
      title: 'Audit the reference chain',
      steps: [
        {
          text: 'Calibration establishes a relationship between reference quantity values and indications under specified conditions, including the associated uncertainties. Adjustment changes instrument behavior. Verification asks whether a specified requirement is met. They serve different purposes.',
        },
        {
          text: 'Metrological traceability belongs to a measurement result. It requires a documented chain of calibrations connecting the result to a stated reference, with uncertainty contributed at each stage. An instrument brand, a resolution claim or a sticker alone cannot establish that chain.',
        },
        {
          text: 'Record the instrument and reference identifiers, relevant calibration functions and uncertainties, range, date, configuration, environmental limits and evidence of stability since calibration. Preserve raw data and the particular reduction equation so another analyst can reconstruct the result.',
        },
        {
          text: 'A traceable result can still have excessive uncertainty for a given tolerance. A complete report identifies the corrected value, units, conditions, associated uncertainty, coverage convention and limitations. When the uncertainty is missing, say which evidence is absent.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Choose between a peak and an average',
      prompt:
        'A logger retains only four equally spaced force samples, 0, 4, 8 and 4 N. Calculate the sample mean, sample RMS and largest recorded value. Can this establish the continuous peak?',
      steps: [
        {
          text: 'The arithmetic sample mean is 16/4 = 4 N. RMS is the square root of the mean squared value, √[(0 + 16 + 64 + 16)/4] = √24 ≈ 4.899 N.',
        },
        {
          text: 'The largest recorded sample is 8 N. A larger force might have occurred between samples. No interpolation or bandwidth information was supplied.',
        },
      ],
      check:
        'The nonnegative sample mean is below RMS, which is below the observed maximum. None of these calculations identifies the unsampled continuous maximum.',
    },
    {
      title: 'Recover a length from a signed comparison',
      prompt:
        'A reference length at the comparison temperature is 24.998 mm. A part-minus-reference comparator reads +9 μm. When both inputs are equal the comparator reads +2 μm. Assume a unit response slope with a stable additive offset over this range. Estimate the part length under these conditions.',
      steps: [
        {
          text: 'The indicated difference is high by 2 μm. The corrected part-minus-reference difference is +7 μm = +0.007 mm.',
        },
        { text: 'Add the signed difference to 24.998 mm to obtain 25.005 mm.' },
      ],
      check:
        'The part is 7 μm longer than the reference and 5 μm longer than a nominal 25 mm. Mixing those baselines changes the result.',
    },
    {
      title: 'Read a calibration record',
      prompt:
        'A temperature probe reads 40.30 °C in a stable reference environment assigned 40.10 °C. The probe calibration certificate assigns expanded uncertainty 0.08 °C to the indicated error at this point with coverage factor 2. Find the indicated error, correction and corresponding standard uncertainty for this calibration contribution.',
      steps: [
        {
          text: 'The indication error is 40.30 − 40.10 = +0.20 °C. The additive correction is −0.20 °C at this point under the stated conditions.',
        },
        {
          text: 'Divide expanded uncertainty by its coverage factor to recover 0.04 °C standard uncertainty for the calibration contribution.',
        },
      ],
      check:
        'Applying the correction to the certificate reading returns 40.10 °C. Additional effects during use, including thermal contact, remain outside this calculation.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Additive correction',
      unit: 'μm',
      value: -4,
      abs: 0.005,
      slips: [
        { value: 4, feedback: 'That is indicated minus reference. A correction must remove that error.' },
      ],
      prompt:
        'A length instrument reads 30.004 mm on a 30.000 mm reference under the test conditions. Find the additive correction at this point in μm.',
      hint: 'Add the correction to the indication to recover the reference.',
      solution: [{ text: 'The indication error is +0.004 mm. The correction is −0.004 mm = −4 μm.' }],
      check: 'Adding −4 μm to the original indication recovers the assigned length.',
    },
    {
      kind: 'choice',
      prompt:
        'A shaft diameter varies along its length. The drawing specifies diameter at section P under stated measurement conditions. With those conditions fixed, which measurement targets the specified quantity?',
      hint: 'A location requirement must survive the reduction from raw readings to a reported number.',
      options: [
        {
          text: 'The largest diameter anywhere on the shaft.',
          feedback: 'That answers an envelope question rather than the stated section requirement.',
        },
        {
          text: 'The local diameter measured at section P.',
          feedback: 'The location and conditions define which quantity the result should represent.',
        },
        {
          text: 'The average of all sections weighted by their axial spacing.',
          feedback: 'A whole-shaft average can hide a local deviation at the required position.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Keep the designated section as part of the measurement definition. Also document how diameter is defined if the section is out of round.',
        },
      ],
      check: 'Two shafts with equal mean diameter can have different values at the required section.',
    },
    {
      kind: 'number',
      label: 'Corrected indication',
      unit: 'kPa',
      value: 48.7,
      abs: 0.005,
      slips: [
        {
          value: 49.3,
          feedback: 'The signed correction is already specified. Add it once instead of reversing its sign.',
        },
      ],
      prompt:
        'A pressure indication is 49.0 kPa. The applicable calibration record gives an additive correction of −0.30 kPa. Find the corrected pressure under the same conditions.',
      hint: 'The correction is a signed quantity, not the indication error.',
      solution: [{ text: 'Add the signed correction to obtain 49.0 + (−0.30) = 48.70 kPa.' }],
      check: 'A negative correction reduces the reported value.',
    },
    {
      kind: 'choice',
      prompt:
        'A digital gauge resolves 0.001 mm. Which additional evidence is central to a traceability claim for a particular dimensional result?',
      hint: 'Ask how the numerical indication is connected to an identified reference.',
      options: [
        {
          text: 'A series of repeated readings with no visible spread.',
          feedback: 'Repeats may support a repeatability estimate without revealing a shared offset.',
        },
        {
          text: 'A checking gauge that shows one more decimal place.',
          feedback: 'Display resolution does not document a reference chain.',
        },
        {
          text: 'A documented calibration chain with uncertainties.',
          feedback:
            'These records connect the reported result to a reference and show where uncertainty enters.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Verify that the chain applies to the instrument, range, method and conditions used. Include the uncertainty contributions associated with the actual measurement.',
        },
      ],
      check: 'The reference evidence and the decision tolerance still need to be evaluated together.',
    },
    {
      kind: 'number',
      label: 'Standard uncertainty contribution',
      unit: 'N',
      value: 0.15,
      abs: 0.0005,
      slips: [
        {
          value: 0.6,
          feedback:
            'Expanded uncertainty equals k times the corresponding standard uncertainty. Divide by k.',
        },
      ],
      prompt:
        'A force reference has expanded uncertainty 0.30 N with coverage factor k = 2. What standard uncertainty should enter the budget for this contribution?',
      hint: 'Rearrange U = ku.',
      solution: [{ text: 'The standard uncertainty is u = 0.30/2 = 0.15 N.' }],
      check: 'Multiplying 0.15 N by two recovers the certificate’s expanded value.',
    },
  ],
  assignment: {
    title: 'Reconstruct a spacer length at its reference temperature',
    brief:
      'A comparator measures part minus reference along the marked centerline of two spacers under the same specified contact load. Both are at 25 °C. The reference length at 20 °C is 100.0004 mm. Take expansion coefficients 11.5 μm/(m·K) for the reference and 23 μm/(m·K) for the part. The comparator indicates +12.4 μm with a +1.4 μm zero error. Assume linear expansion and negligible deformation differences.',
    deliverables: [
      'Write the measurement equation for the part length at 20 °C with the two expansions handled separately.',
      'Calculate the reference length at 25 °C and the part length at both temperatures. Compare with using only the corrected indication and the 20 °C reference.',
      'Specify a result record and identify information missing for a complete uncertainty statement.',
    ],
    review: [
      {
        text: 'Write R₂₀ for the reference length and L₂₀ for the part length. In millimetres, L₂₀ = [R₂₀(1 + 5αref) + (12.4 − 1.4)/1000]/(1 + 5αpart), with α in K⁻¹. The corrected difference of +11.0 μm applies at 25 °C. Expand the reference by multiplying 100.0004 mm by 1 + 11.5 × 10⁻⁶·5. Add 0.0110 mm at 25 °C and divide the result by 1 + 23 × 10⁻⁶·5 to recover the part at 20 °C.',
      },
      {
        text: 'The reference is approximately 100.006150 mm at 25 °C. The part is about 100.017150 mm there and 100.005649 mm at 20 °C. Skipping both expansion corrections would produce 100.011400 mm, about 5.75 μm too high.',
      },
      {
        text: 'Record the face location, contact load definition, temperatures, raw difference, correction, instrument and reference identifiers and reduction model. Reference uncertainty, zero stability, repeat scatter, temperature uncertainty and coefficient uncertainty are missing. The extra calculated digits are useful for auditing arithmetic only.',
      },
    ],
  },
  readings: [
    {
      title: 'JCGM · Measurand',
      url: 'https://jcgm.bipm.org/vim/en/2.3.html',
      lookFor:
        'Identify what needs to be specified about the quantity and object before comparing measurement results.',
    },
    {
      title: 'JCGM · Calibration',
      url: 'https://jcgm.bipm.org/vim/en/2.39.html',
      lookFor:
        'Distinguish the role of a calibration from changing the instrument or checking a requirement.',
    },
    {
      title: 'JCGM · Metrological traceability',
      url: 'https://jcgm.bipm.org/vim/en/2.41.html',
      lookFor: 'Follow the reference chain and identify where uncertainty must be documented.',
    },
    {
      title: 'NIST · Expanded uncertainty and coverage factors',
      url: 'https://physics.nist.gov/cuu/Uncertainty/coverage.html',
      lookFor: 'Check the relation between a coverage factor, standard uncertainty and expanded uncertainty.',
    },
  ],
} satisfies Week
