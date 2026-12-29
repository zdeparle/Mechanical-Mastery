import type {MathCase} from '../catalog'

export default [
  {
    id: '06-01',
    connection: 'At an ideal point force the shear diagram has two heights at the same station. A signed jump compares the limiting heights immediately to either side.',
    example: 'Scanning left to right, a trace goes from −6 N just before a point to +10 N just after it. What is the jump?',
    steps: [
      'Use the new height minus the old height. Keep the signs attached to both readings.',
      'The jump is +10 N − (−6 N) = +16 N. The trace steps upward.',
    ],
    prompt: 'A shear trace reads +26 N immediately left of a wheel and −31 N immediately right. What is the signed jump in the trace when scanning from left to right?',
    unit: 'N', answer: -57, tolerance: 0.01,
    range: [-65, -50], scale: 'The trace falls by roughly thirty newtons to zero and then by roughly thirty more.',
    hint: 'Start at the value on the left. Which change would carry that value to the one on the right?',
    mistakes: [
      [57, 'That is the jump size. The right reading lies below the left one, so the sign matters.'],
      [-5, 'Adding the two signed readings gives their sum. The jump measures how far the second lies from the first.'],
    ],
    solution: 'Right limit minus left limit gives −31 N − (+26 N) = −57 N.',
    verify: 'Start at +26 N and add the jump to reach −31 N. No horizontal distance enters this difference.',
    reference: {label: 'Engineering Statics, shear and bending diagrams', url: 'https://engineeringstatics.org/graphical_method.html'},
  },
  {
    id: '06-02',
    connection: 'A hole removes area and the contribution of that area to a weighted mean. Keep all vertical coordinates measured from the same datum.',
    example: 'A section of 90 mm² has its center at 10 mm above the base. Remove 30 mm² centered 6 mm above the base. Where is the remaining area centered?',
    steps: [
      'Subtract the area times height of the hole. The remaining first moment is 90 × 10 − 30 × 6 = 720 mm³.',
      'Divide by the remaining area of 60 mm². Its center is 12 mm above the base, away from the low cutout.',
    ],
    prompt: 'A plate section has area 160 mm² and centroid 14 mm above its base. An internal slot removes 40 mm² centered 23 mm above the base. Find the new centroid height.',
    unit: 'mm', answer: 11, tolerance: 0.01, domain: 'positive',
    range: [9, 13], scale: 'The hole takes a quarter of the area from above the old center, so the new center should drop a few millimeters.',
    hint: 'The hole reduces both the numerator and the denominator of the area-weighted mean.',
    mistakes: [
      [8.25, 'Dividing by the original area leaves metal in the denominator that has already been removed from the numerator.'],
      [15.8, 'Adding a patch above the old center would move it upward. Here the slot removes that patch.'],
    ],
    solution: 'The remaining first moment is (160 × 14 − 40 × 23) mm³ = 1320 mm³. The remaining area is 120 mm². Their quotient is 11 mm.',
    verify: 'Put the hole back on paper. Combining 120 mm² at 11 mm and 40 mm² at 23 mm restores a center at 14 mm.',
    reference: {label: 'Engineering Statics, integral properties', url: 'https://engineeringstatics.org/Chapter_10-integral-properties-of-shapes.html'},
  },
  {
    id: '06-03',
    connection: 'A rail drawing may list the second moment of area in cm⁴ while the calculation uses millimeters. The area contributes two length factors and the squared distance contributes two more.',
    example: 'A section table lists 1.8 cm⁴. What number belongs in a calculation using mm⁴?',
    steps: [
      'One square centimeter contains 100 mm². The squared distance also gains a factor of 100.',
      'Together they give 100 × 100 = 10 000. The same section has a second moment of 18 000 mm⁴.',
    ],
    prompt: 'A rail supplier lists a second moment of area of 46 500 mm⁴. Express the same property about the same axis in cm⁴. One centimeter equals ten millimeters.',
    unit: 'cm⁴', answer: 4.65, tolerance: 0.001, domain: 'positive',
    range: [4, 5], scale: '4 cm⁴ equals 40 000 mm⁴ and 5 cm⁴ equals 50 000 mm⁴. The table entry falls between them.',
    hint: 'Divide by ten once for each length factor. Count the factors in the exponent.',
    mistakes: [
      [465, 'Dividing by one hundred accounts for area alone. The squared distance changes units too.'],
      [465000000, 'The larger unit takes a smaller count. Reverse the direction of the conversion.'],
    ],
    solution: 'Converting from millimeters to centimeters gives a factor of 1/10 four times. The result is 46 500 ÷ 10 000 = 4.65 cm⁴.',
    verify: 'Multiplying by ten four times restores 46 500 mm⁴. Changing the unit leaves the physical rail and reference axis untouched.',
    reference: {label: 'Engineering Statics, parallel axis theorem', url: 'https://engineeringstatics.org/parallel-axis-theorem-section.html'},
  },
  {
    id: '06-04',
    connection: 'With the same cross section, material and end conditions, an ideal slender column’s critical load varies as the inverse square of its length.',
    example: 'A 3 m column must reach four times its original critical load in this model. What length gives that factor?',
    steps: [
      'Divide the old length by the new length, then square the ratio for the load multiplier. A factor of four needs an old-to-new length ratio of two.',
      'The new length is 3 m ÷ 2 = 1.5 m. A larger critical load calls for a shorter column.',
    ],
    prompt: 'In a range where critical load is proportional to the inverse square of length, a mast starts at 2.4 m. Holding all else fixed, what length makes its critical load 64% of the original?',
    unit: 'm', answer: 3, tolerance: 0.001, domain: 'positive',
    range: [2.6, 3.5], scale: 'A lower critical load requires more length. Doubling the length would leave only a quarter of the original load, too large a reduction.',
    hint: 'Take the positive square root of the load ratio. It gives the old length divided by the new one.',
    mistakes: [
      [1.92, 'Multiplying by the square root makes the mast shorter. Check which length belongs on top in an inverse square.'],
      [3.75, 'Dividing by the full load ratio would undo a simple inverse. Remove the square first.'],
    ],
    solution: 'The load ratio is 0.64. Its positive square root is 0.8, so 2.4 m divided by the new length equals 0.8. The new length is 3 m.',
    verify: 'Substitution gives (2.4/3)² = 0.64. A change to the end restraints would also change the effective length.',
    reference: {label: 'MIT 2.002, elastic buckling of slender columns, §5', url: 'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/9aebe9fc6669d928aa716a5033cc9c9f_lab_1_s04.pdf#page=5'},
  },
] satisfies MathCase[]
