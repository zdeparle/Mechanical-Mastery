import figuresE1 from '../figures/returns/materials/E1'
import figuresE3 from '../figures/returns/materials/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Infer the load carried by one member',
    repair: {
      title: 'Resolve the member force before choosing an area',
      why: 'A material comparison needs the load carried by the proposed tie. A joint balance from Statics separates that force from the total supported weight.',
      url: '/courses/statics/02',
      steps: [
        text('Two identical taut ties meet at a pin supporting 800 N. Each tie rises 30° above horizontal on its own side. Symmetry and horizontal balance give equal tension.'),
        text('Each vertical component must be 400 N. Since sin 30° = 1/2, each tie carries 800 N.'),
        text('Lifting the ties toward vertical increases their vertical fraction and reduces the tension needed for the same load.')
      ]
    },
    checks: [
      decide('A load hangs from a pin between two symmetric, weightless cables. Their upper ends move closer together while remaining above the pin, so both cables make a smaller angle to vertical. For the same stationary load, what happens to tension in each cable?',
        [['It falls.', 'Each unit of tension now provides a larger upward component.'],
         ['It stays constant.', 'Only the vertical component per cable stays constant.'],
         ['It rises.', 'Tension would rise for cables spreading farther from vertical.']],
        0, 'Compare the fraction of each cable pull that points upward.',
        [text('With angle θ measured from vertical, 2T cos θ balances the fixed weight.'),text('As θ decreases toward zero, cosine rises and the required T falls.')],
        'In the limiting case of two vertical cables with equal load sharing, each carries half the weight.'),
      numerical('A weightless pin supports 720 N downward. A horizontal tie pulls left. An inclined tie pulls up and right along a line with 5 units of rise per 12 of run. Find the tension in the inclined tie at equilibrium.',
        'Inclined tension', 'N', 1872, 0.1, 'Only the inclined tie has a vertical component. Normalize its direction using both legs.',
        [text('The direction triangle has hypotenuse 13, so the upward fraction is 5/13.'),
         text('Set (5/13)T = 720 N to obtain T = 1872 N.')],
        'The horizontal tie carries 1728 N. The resultant of the 1728 N and 720 N components has magnitude 1872 N.',
        [[720, '720 N is the vertical component. The tie also supplies a horizontal component.'], [1728, '1728 N is the horizontal component. The total tension includes both components.']])
    ]
  },
  {
    skill: 'Convert mass fractions into amounts of substance',
    repair: {
      title: 'Use the molar mass of each constituent separately',
      why: 'A composition given by mass does not directly count atoms. The mole conversion from Chemistry lets you compare atomic fractions in an alloy.',
      url: '/courses/chemistry/01',
      steps: [
        text('Use a 100 g basis for a binary sample containing 40% A by mass. Take molar masses of 20 g/mol for A and 60 g/mol for B.'),
        text('There are 40/20 = 2 mol of A atoms and 60/60 = 1 mol of B atoms. The atomic fraction of A is 2/3.'),
        text('The lighter atoms account for a larger share of the count than of the mass.')
      ]
    },
    checks: [
      numerical('A model binary alloy contains 18 g of element A and 42 g of element B. Their molar masses are 30 and 70 g/mol, respectively. Find the atomic fraction of A as a number between 0 and 1.',
        'Atomic fraction', '', 0.5, 0.0001, 'Divide each mass by its own molar mass before forming a fraction.',
        [text('A contributes 18/30 = 0.60 mol of atoms. B contributes 42/70 = 0.60 mol of atoms.'),
         text('The fraction of A atoms is 0.60/(0.60 + 0.60) = 0.50.')],
        'The ratio of the masses exactly matches the ratio of the molar masses. The counts must be equal.',
        [[0.3, '18/60 = 0.30 is the mass fraction.'], [0.6, '0.60 mol is the amount of A before division by the total amount.']]),
      decide('A binary specimen has equal numbers of A and B atoms. An A atom has twice the mass of a B atom. What fraction of the specimen mass belongs to A?',
        [['One half', 'One half is the atomic fraction. The masses per atom differ.'],
         ['Two thirds', 'Each A and B pair has three units of mass, two of them in A.'],
         ['One third', 'The lighter B atoms supply one third of the mass.']],
        1, 'Form a representative pair containing one atom of each type.',
        [text('If an atom of B weighs one mass unit, an atom of A weighs two.'),text('The same fraction 2/(2 + 1) holds for any number of pairs.')],
        'The heavier species must contribute more than half the total mass at equal count.')
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Compare directions inside a cube',
    repair: {
      title: 'Build direction vectors from endpoint differences',
      why: 'Crystal directions describe displacements relative to repeat lengths. For a cubic cell the normalization used for a three-dimensional force in Statics applies directly.',
      url: '/courses/statics/01',
      steps: [
        text('In a cube of edge a, the displacement to the opposite corner is (a, a, a). Its length is a√3.'),
        text('The unit vector has three equal components 1/√3. Its cosine with the positive x direction is 1/√3.'),
        text('The edge length cancels from the direction. Doubling the cube size changes length but preserves the angle.')
      ]
    },
    checks: [
      numerical('A square face in a cube lies in the xy plane. From one corner the displacement to the opposite corner is (a, a, 0), with a positive. What is the cosine of its angle to positive x?',
        'Direction cosine', '', Math.SQRT1_2, 0.001, 'Divide the x component by the full face diagonal.',
        [text('The length of (a, a, 0) is a√2.'),text('The cosine is a/(a√2) = 1/√2, about 0.707.')],
        'A square diagonal bisects the right angle. The cosine of 45° gives the same result.',
        [[1/Math.sqrt(3), 'A body diagonal has three nonzero components. This diagonal stays on a face.'], [0.5, 'One half is the square of the direction cosine.']]),
      decide('In a cube, which displacement is perpendicular to the face diagonal (a, a, 0) for positive a?',
        [['(a, 0, a)', 'The common positive x component contributes a² with no cancellation.'],
         ['(−a, −a, 0)', 'This points back along the original line.'],
         ['(a, −a, a)', 'The x and y terms cancel and the original diagonal has no z component.']],
        2, 'Take each dot product with the given diagonal.',
        [text('A vector (x, y, z) is perpendicular here when ax + ay = 0.'),text('Only (a, −a, a) has x + y = 0.')],
        'Its projection onto the xy face follows the other diagonal of a square. Adding z motion cannot change the dot product.')
    ]
  }
] satisfies Entry[]
