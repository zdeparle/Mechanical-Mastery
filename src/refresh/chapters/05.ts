import type {MathCase} from '../catalog'

export default [
  {
    id: '05-01',
    connection: 'The load on a test coupon spreads over an area. Changing the length unit changes both dimensions of that area.',
    example: 'A flat coupon has a cross section of 2.4 cm². What area should appear beside a stress in N/mm²?',
    steps: [
      'One centimeter along each edge makes a square 10 mm by 10 mm, or 100 mm².',
      'Multiply by the area conversion. The section is 2.4 cm² × (100 mm²/cm²) = 240 mm².',
    ],
    prompt: 'A tie has 0.085 cm² of metal across a cut perpendicular to the pull. Express this area in square millimeters.',
    unit: 'mm²', answer: 8.5, tolerance: 0.01, domain: 'positive',
    range: [6, 10], scale: 'One tenth of a square centimeter covers ten square millimeters. The cut is just under that size.',
    hint: 'Apply 10 mm per centimeter once for the width and once for the thickness.',
    mistakes: [
      [0.85, 'That changes just one dimension to millimeters. The other dimension needs the same conversion.'],
      [0.00085, 'A smaller unit needs a larger count to cover the same cut. Check which side of the conversion goes on top.'],
    ],
    solution: 'The area multiplier is 10² = 100. Thus 0.085 cm² × 100 mm²/cm² = 8.5 mm².',
    verify: 'A 1 mm by 8.5 mm strip has that area. Its sides are 0.1 cm and 0.85 cm, giving the original area.',
    reference: {label: 'OpenStax University Physics I §12.3, stress and strain', url: 'https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus'},
  },
  {
    id: '05-02',
    connection: 'A strain gauge can print millionths while the material plot uses percent. Changing the scale preserves tension and compression signs.',
    example: 'A gauge reads +750 microstrain. What percentage strain belongs on the plot?',
    steps: [
      'One microstrain is one millionth. Divide by a million to obtain +0.000750 as a length ratio.',
      'Multiply the ratio by 100 for percent. The reading is +0.075%.',
    ],
    prompt: 'The gauge uses negative readings for shortening. A compressed coupon shows −1350 microstrain, where one microstrain is one millionth. Express this signed strain as a percent.',
    unit: '%', answer: -0.135, tolerance: 0.0001,
    range: [-0.2, -0.1], scale: 'One thousand microstrain equals a tenth of a percent. The magnitude here is between one and two thousand microstrain.',
    hint: 'Divide out the millionths. Then find how many hundredths of a full length the result represents.',
    mistakes: [
      [-0.00135, 'That is the signed length ratio. Type its unit as strain or multiply the ratio by a hundred for percent.'],
      [0.135, 'A unit change preserves the sign. Which sign does this gauge use for shortening?'],
    ],
    solution: 'Divide −1350 by 1 000 000 to get −0.00135. Multiplying by 100 converts that ratio to −0.135%.',
    verify: 'On an initial 100 mm length, that percentage corresponds to a change of −0.135 mm. The specimen gets shorter.',
    reference: {label: 'Roylance, Stress–Strain Curves', url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_of_Materials_%28Roylance%29/01%3A_Tensile_Response_of_Materials/1.04%3A_Stress-Strain_Curves'},
  },
  {
    id: '05-03',
    connection: 'A strap can hang loose or carry tension. To find its stretch, subtract the initial slack from the increase in distance between its ends. A negative result means slack remains and the stretch is zero.',
    example: 'A guided plunger moves 0.18 mm toward a pad. Initially a 0.07 mm gap separates the two. If the pad has a fixed backing, how much does it compress?',
    steps: [
      'Measure travel after contact as motion minus gap. Before contact the pad compression stays at zero.',
      'Select the larger of zero and the difference. Here 0.18 mm − 0.07 mm = 0.11 mm of compression.',
    ],
    prompt: 'A tension-only strap starts with 0.24 mm of slack. One end stays fixed. The other slides along the line joining the ends, moving 0.55 mm away and then 0.16 mm back. Assume the stretch is fully recoverable. How much stretch remains?',
    unit: 'mm', answer: 0.15, tolerance: 0.001, domain: 'nonnegative',
    range: [0.1, 0.2], scale: 'The end finishes about 0.4 mm outward. Nearly a quarter millimeter is needed just to take up slack.',
    hint: 'Find the final position relative to the starting point. Subtract the slack once and keep zero if the result is negative.',
    mistakes: [
      [0.31, 'That is the peak stretch. Include the return motion before evaluating the final stretch.'],
      [0.39, 'That is the net outward displacement. How much of it merely takes up slack?'],
    ],
    solution: 'The end travels 0.55 + 0.16 = 0.71 mm in all. The net outward displacement is 0.55 − 0.16 = 0.39 mm. The stretch is the larger of zero and the displacement beyond the slack, so it is 0.39 mm − 0.24 mm = 0.15 mm.',
    verify: 'Another 0.15 mm of return just removes the stretch. The strap is then straight with zero tension. Any further return leaves slack.',
    reference: {label: 'Purdue CE 474, equilibrium and compatibility', url: 'https://engineering.purdue.edu/~aprakas/CE474/CE474-Ch3-ForceMethod.pdf'},
  },
  {
    id: '05-04',
    connection: 'For a solid round shaft the polar moment of area scales with diameter to the fourth power. A required change in that moment calls for two square roots.',
    example: 'A diameter starts at 8 mm. What diameter gives 16 times the polar moment for the same solid circular shape?',
    steps: [
      'The new-to-old diameter ratio raised to the fourth power must equal 16. Take the positive square root twice, giving 4 and then 2.',
      'The diameter doubles to 16 mm. The ratio itself has no length unit.',
    ],
    prompt: 'For two solid circular shafts, polar moment scales as diameter to the fourth power. The first diameter is 14 mm. What diameter gives the second shaft exactly three times the first shaft’s polar moment?',
    unit: 'mm', answer: 14*Math.pow(3,0.25), tolerance: 0.01, domain: 'positive',
    range: [16, 21], scale: 'A diameter factor near 1.2 gives about twice the moment. A factor of 1.5 gives about five times. The desired diameter lies between.',
    hint: 'Apply the fourth root to the dimensionless factor alone. Multiply the result by the original diameter.',
    mistakes: [
      [14*Math.sqrt(3), 'One square root would match a quantity proportional to diameter squared. This one has two more diameter factors.'],
      [42, 'Tripling the diameter would triple each of four factors. Find the same smaller multiplier for all four.'],
    ],
    solution: 'The diameter ratio is √(√3) ≈ 1.31607. Keeping precision until the end gives 14 mm × √(√3) ≈ 18.43 mm.',
    verify: 'Raise the rounded diameter ratio, 18.43/14, to the fourth power. It returns about three. A hollow shaft with fixed wall thickness needs a different relation.',
    reference: {label: 'Engineering LibreTexts, Strength of Materials, torsion', url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Strength_of_Materials/06%3A_Torsion'},
  },
] satisfies MathCase[]
