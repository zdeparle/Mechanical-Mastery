import drawing from '../../figures/labs/materials/05'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Can the barrier lose a tenth of a millimetre?',
  question:
    'A two-layer barrier carries a steady tracer flux. A supplier proposes thinning the second layer. Does the original profile support the new flux limit?',
  predict:
    'At an interface with no accumulation, can the concentration slope change while the flux stays constant? Predict which layer must show the steeper slope if its diffusivity is smaller.',
  context: [
    t(
      'A neutral tracer diffuses in the positive x direction through two flat layers of the same area. The layer A to B interface is at x = 0.20 mm in both designs. Assume constant diffusivities, no reaction, no interface resistance and unit partition coefficient so concentration is continuous.',
    ),
    t(
      'Use a steady one-dimensional model with Dₐ = 2.00 × 10⁻¹⁰ m²/s. Flux J is uniform. Each layer contributes a concentration drop J times thickness divided by diffusivity.',
      String.raw`J=-D\frac{dc}{dx}=\frac{c_{\rm left}-c_{\rm right}}{L_A/D_A+L_B/D_B}`,
    ),
    t(
      'The end concentrations are fixed at 100 and 50 mol/m³. Design 1 has total thickness 0.60 mm and design 2 has 0.50 mm. Accept a design only at positive flux no greater than 12 μmol/(m²·s). Fit the second diffusivity from design 1 only.',
    ),
  ],
  record: {
    title: 'Steady tracer concentration through bonded layers',
    method:
      'Synthetic exact linear profiles by layer. Positions are measured from the high-concentration face. Use all rows for design 1 and reserve design 2 for the independent interface and flux checks.',
    columns: ['Design', 'x (mm)', 'c (mol/m³)'],
    rows: [
      [1, 0, 100],
      [1, 0.1, 95],
      [1, 0.2, 90],
      [1, 0.3, 80],
      [1, 0.4, 70],
      [1, 0.5, 60],
      [1, 0.6, 50],
      [2, 0, 100],
      [2, 0.2, 87.5],
      [2, 0.5, 50],
    ],
  },
  tasks: [
    num(
      'Use layer A to find the signed flux in design 1.',
      'Flux',
      'μmol/(m²·s)',
      10,
      0.005,
      'Convert the distance in the derivative to metres. A falling concentration in positive x gives a positive flux.',
      [
        t('The layer A slope is (90 − 100)/0.00020 = −50,000 mol/m⁴.'),
        t('Multiplying by −2.00 × 10⁻¹⁰ m²/s gives +0.000010 mol/(m²·s), or +10 μmol/(m²·s).'),
      ],
      'The intermediate point at 0.10 mm lies halfway down the layer A concentration drop.',
      [
        [
          -10,
          'Fick’s law includes a minus sign because the net transport runs down the concentration gradient.',
        ],
      ],
    ),
    num(
      'Infer the ratio Dᵦ/Dₐ from the original profile.',
      'Diffusivity ratio',
      '',
      0.5,
      0.0005,
      'Continuity at steady state equates the products of diffusivity and slope on the two sides.',
      [
        t('The layer B slope is (50 − 90)/0.00040 = −100,000 mol/m⁴, twice the magnitude in A.'),
        t('For equal flux, Dᵦ/Dₐ is 50,000/100,000 = 0.5. Hence Dᵦ is 1.00 × 10⁻¹⁰ m²/s.'),
      ],
      'A smaller diffusivity requires a larger concentration drop per unit distance for the same flux.',
      [[2, 'This is the ratio of the slope magnitudes. The diffusivities enter inversely for fixed flux.']],
    ),
    num(
      'Predict the flux after the reduction in layer B thickness.',
      'Revised flux',
      'μmol/(m²·s)',
      12.5,
      0.005,
      'Keep the two end concentrations fixed while allowing the interface concentration to change.',
      [
        t(
          'The A resistance term in the flux relation is 0.00020/(2 × 10⁻¹⁰) = 1.0 × 10⁶ s/m. The new B term is 3.0 × 10⁶ s/m.',
        ),
        t('Divide the concentration drop of 50 mol/m³ by 4.0 × 10⁶ s/m. The result is 12.5 μmol/(m²·s).'),
      ],
      'The original total resistance was 5.0 × 10⁶ s/m. The revised flux is 25% higher.',
      [[12, 'Scaling by the total thickness ratio alone treats both layers as one uniform material.']],
    ),
    decide(
      'What action follows after checking the reserved interface concentration?',
      [
        [
          'Approve the thinner design from the intermediate concentration.',
          'A physically plausible concentration does not ensure compliance with the flux limit.',
        ],
        [
          'Reject both designs because the profile slope changes.',
          'A change of diffusivity can produce exactly this slope change while flux remains continuous.',
        ],
        [
          'Keep design 1 because the thinner option exceeds the flux limit.',
          'The revised interface concentration of 87.5 mol/m³ reproduces 12.5 μmol/(m²·s) through A.',
        ],
      ],
      2,
      'Use only the first 0.20 mm of the held record to recover flux. Compare it with the 12 μmol/(m²·s) gate.',
      [
        t(
          'The revised A drop of 12.5 mol/m³ gives a flux of 12.5 μmol/(m²·s). In B the 37.5 mol/m³ drop over 0.30 mm gives the same value.',
        ),
        t(
          'The original 10 passes. At the assigned end conditions the thinner design exceeds the limit by 0.5 μmol/(m²·s).',
        ),
      ],
      'If the interface stored tracer, the flux could differ temporarily across the two layers.',
    ),
  ],
  report: assignment(
    'Set a revised thickness requirement',
    'Hold layer A fixed and solve for the smallest layer B thickness that meets the gate. Choose the thinnest permitted layer B thickness in increments of 0.01 mm and check its neighbor.',
    [
      'Calculate the required total transport resistance.',
      'Report the continuous and discrete thicknesses with their predicted fluxes.',
      'State a material assumption the profile comparison cannot verify.',
    ],
    [
      t(
        'A 50 mol/m³ drop at 12 × 10⁻⁶ mol/(m²·s) requires at least 4.16667 × 10⁶ s/m. Subtracting the A term leaves 3.16667 × 10⁶ s/m.',
      ),
      t(
        'At the fitted Dᵦ this means 0.31667 mm of layer B at the continuous boundary. Select 0.32 mm. It gives 50/4.2 = 11.905 μmol/(m²·s), while 0.31 mm gives 50/4.1 = 12.195 μmol/(m²·s).',
      ),
      t(
        'The result assumes the same diffusivity when thickness changes. Check the actual interface and processing history. A nonunit partition coefficient would also alter the interpretation of concentrations on each side.',
      ),
    ],
  ),
  readings: [
    reading(
      'DoITPoMS · Diffusion',
      'https://www.doitpoms.ac.uk/tlplib/diffusion/index.php',
      'Identify how a spatial concentration gradient and the diffusivity set a signed flux.',
    ),
    reading(
      'MIT OpenCourseWare · 24. Diffusion',
      'https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/reactions-and-kinetics/24-diffusion/',
      'Review the steady balance needed to join two regions without local generation.',
    ),
  ],
} satisfies Investigation
