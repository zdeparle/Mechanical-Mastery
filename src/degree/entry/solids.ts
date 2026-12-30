import figuresE1 from '../figures/returns/solids/E1'
import figuresE3 from '../figures/returns/solids/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Recover a section force from one side of a cut',
    repair: {
      title: 'Draw the force the removed side must supply',
      why: 'A stress calculation begins with the force across a particular section. The cut method in Statics isolates that force from the total applied load.',
      url: '/courses/statics/09',
      steps: [
        text('A straight bar carries a 70 N pull to the right at its right end and a 20 N push to the left at an intermediate collar. A support at the far left balances the bar.'),
        text('Cut just left of the collar and retain the right piece. The two external loads sum to 50 N rightward. The cut must pull this piece left with 50 N.'),
        text('Cut just right of the collar instead. Only the 70 N end load remains on the right piece, so the tension there is 70 N.')
      ]
    },
    checks: [
      numerical('A stationary horizontal bar carries three collinear forces. At x = 0 the force is 12 kN left, at x = 1 m it is 17 kN right and at x = 3 m it is 5 kN left. Find the axial force at x = 2 m, taking tension as positive.',
        'Signed section force', 'kN', -5, 0.001, 'Isolate the short right piece and decide whether its cut face is pushed or pulled.',
        [text('The end force on the right piece is 5 kN left. The cut supplies 5 kN right.'),
         text('The cut pushes inward on this piece. The axial force is compressive and has signed value −5 kN.')],
        'The left piece has net external force 5 kN right before the cut force. Its cut face needs the opposite push.',
        [[5, '5 kN is the magnitude. An inward push has a negative axial sign.'], [12, '12 kN is the tension in the interval before the 17 kN force.']]),
      decide('A straight bar in tension is cut on a plane perpendicular to its axis. On the left piece, the cut force points right. Which statement describes the same section on the right piece?',
        [['The force points left and indicates tension.', 'Opposite forces pull both pieces away from their interiors.'],
         ['The force points right and indicates tension.', 'Matching directions would leave a net internal force on the joined bar.'],
         ['The force points left and indicates compression.', 'A leftward force on the left face of the right piece pulls outward.']],
        0, 'A tension sign describes the action relative to the face. A vector direction refers to fixed axes.',
        [text('The two pieces transmit equal and opposite forces at their interface.'),text('Both forces act outward from their own piece, so both report the same tensile load.')],
        'Rejoin the pieces. The cut forces disappear in their sum.')
    ]
  },
  {
    skill: 'Distinguish area from its second moment',
    repair: {
      title: 'Count the powers of length',
      why: 'Axial force spreads over area, while bending depends on distance from an axis. Statics distinguishes an area integral from an integral weighted by distance squared.',
      url: '/courses/statics/13',
      steps: [
        text('For a 10 mm by 30 mm rectangle the area is 300 mm². About its horizontal centroidal axis, with 30 mm vertical, the second moment is 10 × 30³/12 = 22 500 mm⁴.'),
        text('Converting millimeters to meters multiplies the area number by 10⁻⁶ and the second moment number by 10⁻¹².'),
        text('The ratio of second moment to area has units of length squared. Its square root is a length.')
      ]
    },
    checks: [
      decide('Every length of a rectangular section doubles. The reference axis passes through its center and stays parallel to the same side. How do area A and second moment I about that axis scale?',
        [['A × 2 and I × 8', 'These factors could arise if only the perpendicular depth doubled.'],
         ['A × 4 and I × 4', 'The contribution of each area also gains a factor from the squared distance.'],
         ['A × 4 and I × 16', 'Each small area quadruples and its squared distance also quadruples.']],
        2, 'Start with the integral of y² over the area.',
        [text('Doubling width and depth multiplies area by 2².'),text('The new y² is four times the old value at corresponding points, so I grows by 4 × 4 = 16.')],
        'The rectangular formula bh³/12 has four factors of length.'),
      numerical('A rectangular section has a centroidal second moment of 0.0000036 m⁴ about a specified axis. Express the same moment about the same axis in mm⁴.',
        'Second moment of area', 'mm⁴', 3.6e6, 1, 'Each of the four powers of length carries the meter to millimeter conversion.',
        [text('One meter is 1000 mm, so one m⁴ is 10¹² mm⁴.'),text('Multiplying 3.6 × 10⁻⁶ by 10¹² gives 3 600 000 mm⁴.')],
        'A 200 mm wide by 60 mm deep rectangle gives this value from 200 × 60³/12. Converting the two dimensions first gives 0.0000036 m⁴.',
        [[3.6, 'A factor of one million converts area in m². Two further length factors remain.'], [3600, 'A factor of one billion converts cubic meters. This quantity has a fourth power.']])
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Separate a normal load from an in-plane load',
    repair: {
      title: 'Subtract the normal vector contribution',
      why: 'The normal and shear actions on an inclined section come from the vector projection taught in Multivariable Calculus.',
      url: '/courses/calc3/01',
      steps: [
        text('Use unit normal n = (0.6, 0.8) in a plane problem. A force F = (10, 0) N has scalar normal component F · n = 6 N.'),
        text('The normal vector contribution is 6n = (3.6, 4.8) N. Subtract it from F to obtain the tangent contribution (6.4, −4.8) N.'),
        text('Its dot product with n is zero. Its magnitude is 8 N, completing a 6–8–10 triangle.')
      ]
    },
    checks: [
      numerical('A 260 N force across a flat section has signed normal component −100 N. Find the magnitude of its component lying in the section.',
        'In-plane force', 'N', 240, 0.01, 'The normal and in-plane vectors are perpendicular.',
        [text('Their squared magnitudes add to 260² N². The sign of the normal component disappears on squaring.'),
         text('The remaining magnitude is √(260² − 100²) = 240 N.')],
        'The reconstructed magnitude √(240² + 100²) equals 260 N.',
        [[160, 'Subtracting magnitudes directly would require collinear components.'], [100, '100 N is the magnitude perpendicular to the section.']]),
      decide('Keep the same oblique force F with nonzero normal and tangential parts and reverse the chosen unit normal n on a fixed plane. What changes in the decomposition of F?',
        [['Both the scalar F · n and the in-plane vector reverse.', 'The in-plane vector depends on the product (F · n)n. Both factors change sign.'],
         ['The scalar F · n changes sign and the in-plane vector stays fixed.', 'The vector projection onto the normal line remains the same.'],
         ['The scalar F · n stays fixed and the in-plane vector reverses.', 'A dot product is linear in the normal and changes sign on reversal.']],
        1, 'Replace n with −n in F − (F · n)n.',
        [text('The signed scalar becomes −F · n. Multiplication by the reversed normal restores the original projected vector.'),
         text('Subtracting this vector from the unchanged force gives the same in-plane component.')],
        'This changes the reference direction only. Isolating the opposite piece of a cut would also reverse the actual transmitted force.')
    ]
  }
] satisfies Entry[]
