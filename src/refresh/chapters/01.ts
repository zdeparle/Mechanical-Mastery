import type {MathCase} from '../catalog'

export default [
  {
    id: '01-01',
    connection: 'Lay the scale beside the tray. A mark tells you where to start counting. Travel begins with the gap to the next mark.',
    example: 'Nine equally spaced marks cover 32 mm from first to last. How far apart are they?',
    steps: [
      'Touch the first mark. You have passed no gaps. Reaching the ninth takes eight gaps.',
      'Share the length equally. Each gap spans 32 mm ÷ 8 = 4 mm.',
    ],
    prompt: 'The first and last of 13 equally spaced encoder lines are 54 mm apart. How far does the reader travel from one line to the next?',
    unit: 'mm', answer: 4.5, tolerance: 0.01, domain: 'positive',
    range: [4, 5], scale: 'A dozen gaps of 4 mm span 48 mm. At 5 mm each they span 60 mm.',
    hint: 'Number the first line zero. What number belongs on the last line?',
    mistakes: [
      [54/13, 'Dividing by the number of lines counts a gap before the first line. Count only the gaps you cross.'],
      [12, 'That is the number of gaps. Share the measured length among them.'],
    ],
    solution: 'There are 13 − 1 = 12 gaps. The pitch, or distance between neighbors, is 54 mm ÷ 12 = 4.5 mm.',
    verify: 'Two gaps span 9 mm. Six such pairs recover the full 54 mm.',
    reference: {label: 'OpenStax University Physics I, unit conversion', url: 'https://openstax.org/books/university-physics-volume-1/pages/1-3-unit-conversion'},
  },
  {
    id: '01-02',
    connection: 'A diagonal belt gives two perpendicular components. Pythagoras finds the length of a component. The direction of travel supplies its sign.',
    example: 'A tray moves 13 cm diagonally, including 5 cm upward. It heads right. What is its horizontal change if right is positive?',
    steps: [
      'The diagonal is the longest side. The square of the horizontal distance is 13² − 5² = 144 cm².',
      'Take the square root to get 12 cm. Motion to the right gives +12 cm.',
    ],
    prompt: 'A guide moves a parcel 17 cm in a straight line up and to the left. The rise is 8 cm. With right positive, find the signed horizontal change.',
    unit: 'cm', answer: -15, tolerance: 0.01,
    range: [-17, -12], scale: 'The leftward component must be negative. A rise under half the travel leaves most of the diagonal along the horizontal.',
    hint: 'Find the missing square first. Put the direction back after taking the root.',
    mistakes: [
      [15, 'That is the length of the horizontal leg. Which way does it point on the chosen axis?'],
      [-9, 'Subtracting the lengths treats both motions as collinear. Here their squares add.'],
    ],
    solution: 'The horizontal leg has length √(17² − 8²) = √225 = 15 cm. Left is negative, so the change is −15 cm.',
    verify: 'Squaring removes the sign. Both ±15 cm fit the lengths, but only the negative value points left.',
    reference: {label: 'OpenStax University Physics I, coordinate systems and vector components', url: 'https://openstax.org/books/university-physics-volume-1/pages/2-2-coordinate-systems-and-components-of-a-vector'},
  },
  {
    id: '01-03',
    connection: 'The conveyor has a zero mark at each station. Switching stations changes the printed coordinate even if the parcel stays still.',
    example: 'A stop reads −18 mm on a ruler. Put the new zero at −30 mm, keeping right positive. Where is the stop now?',
    steps: [
      'Measure from the new origin to the stop. Subtract the old coordinate of the new origin.',
      'The new reading is −18 mm − (−30 mm) = +12 mm. The stop lies to the right of the new zero.',
    ],
    prompt: 'A clamp sits at +13 cm on the old scale. A replacement scale has its zero at the old +42 cm mark. Both scales increase to the right. What does the clamp read now?',
    unit: 'cm', answer: -29, tolerance: 0.01,
    range: [-35, -25], scale: 'The clamp is left of the new origin by roughly the gap from 10 to 40 cm.',
    hint: 'Imagine standing at the new zero and walking to the clamp. Which coordinate is your starting point?',
    mistakes: [
      [29, 'That gives the distance or the walk back from clamp to zero. Start the signed walk at zero.'],
      [55, 'Adding the origin shift moves the clamp farther right on paper. A zero to its right must give a negative coordinate.'],
    ],
    solution: 'New reading = clamp coordinate − new origin. Here +13 cm − (+42 cm) = −29 cm.',
    verify: 'Undo the shift. Starting at +42 cm and walking 29 cm left puts the clamp back at +13 cm.',
    reference: {label: 'OpenStax University Physics I, position and displacement', url: 'https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity'},
  },
  {
    id: '01-04',
    connection: 'When travel grows with time squared, doubling a timer reading quadruples the travel. Work backward by undoing the scale factor before the square.',
    example: 'A gate moves from rest with travel equal to (3 cm/s²) times elapsed time squared. When has it moved 12 cm?',
    steps: [
      'Divide out the coefficient. The centimeters cancel, leaving 12 cm ÷ (3 cm/s²) = 4 s².',
      'Both signs square to the same value. Elapsed time after release gives the positive root, 2 s.',
    ],
    prompt: 'For a tray starting from rest, travel equals (2.5 cm/s²) times elapsed time squared throughout the run. How long after release has it moved 90 cm?',
    unit: 's', answer: 6, tolerance: 0.01, domain: 'positive',
    range: [5, 7], scale: 'At 5 s the tray has traveled 62.5 cm. At 7 s it has traveled over 120 cm.',
    hint: 'Use the stated coefficient of time squared. Divide by it once, then inspect the units.',
    mistakes: [
      [36, 'That quotient has units of seconds squared. Which operation turns it into seconds?'],
      [-6, 'The negative root satisfies the algebra. The timer starts at release and only runs forward.'],
    ],
    solution: 'Divide 90 cm by 2.5 cm/s² to get 36 s². The positive square root is 6 s.',
    verify: 'Half that time gives one quarter of the travel. At 3 s the tray has covered 22.5 cm.',
    reference: {label: 'OpenStax University Physics I, free fall', url: 'https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall'},
  },
] satisfies MathCase[]
