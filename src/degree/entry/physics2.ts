import {direction,distance,normal,element} from './bridges/physics2'
import figuresE1 from '../figures/returns/physics2/E1'
import figuresE3 from '../figures/returns/physics2/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Project a vector onto a signed axis',
    repair: {
      preparation:[direction], related:'Review vectors in Multivariable calculus',
      title: 'Normalize the direction first',
      why: 'Fields and forces are vectors. The projection from Multivariable Calculus isolates the part a probe measures along its own axis.',
      url: '/courses/calc3/01',
      steps: [
        text('An axis points along (3, 4). Its unit direction is (3/5, 4/5). A force (10, −5) N has signed component (30 − 20)/5 = 2 N along it.'),
        text('Reverse the axis. The reported component becomes −2 N without changing the force.'),
        text('A unit direction also keeps the component magnitude no larger than the original vector length.')
      ]
    },
    checks: [
      decide('Two equal 10 N forces make angles of +60° and −60° from positive x in the same plane. Which vector gives their sum in newtons?',
        [['(20, 0)', 'The two magnitudes would add along x only for two purely horizontal forces.'],
         ['(0, 0)', 'The transverse components oppose one another, but both horizontal components point right.'],
         ['(10, 0)', 'Each force contributes 5 N along x and the remaining components cancel.']],
        2, 'Reflect the first arrow across the x axis. Which component changes sign?',
        [text('Each horizontal component is 10 cos 60° = 5 N. The vertical components are ±10 sin 60°.'),
         text('The sum is 10 N rightward with zero vertical component.')],
        'Joining the two arrows head to tail forms an equilateral triangle with their resultant.'),
      numerical('A sensor axis points from (0, 0) toward (−8, 6). A force in this frame is (9, 2) N. Find the signed scalar component along the sensor axis.',
        'Axial component', 'N', -6, 0.001, 'Use the direction from the origin toward the stated point, with length scaled to one.',
        [text('The axis vector has length 10. Its unit direction is (−0.8, 0.6).'),
         text('The dot product is −0.8 × 9 + 0.6 × 2 = −6 N.')],
        'The perpendicular component along (0.6, 0.8) is 7 N. The squared components 36 + 49 recover 9² + 2².',
        [[-60, 'The raw dot product uses an axis ten times unit length.'], [6, 'A positive magnitude drops the information that this force points mostly against the axis.']])
    ]
  },
  {
    skill: 'Rescale an inverse-square force',
    repair: {
      preparation:[distance], related:'Review gravity in Physics I',
      title: 'Form a force ratio before inserting distances',
      why: 'The separation dependence in the gravity law reappears in the magnitude of an electric force. The direction depends on the source and test object.',
      url: '/courses/physics1/11',
      steps: [
        text('Two fixed masses attract with force F at separation r. Increasing their separation to 3r multiplies the denominator by 9.'),
        text('The new force is F/9. If one mass also doubles, the result is 2F/9.'),
        text('Keep the source factor and distance factor separate. Doubling both the source mass and distance gives half the original force.')
      ]
    },
    checks: [
      numerical('Two point masses attract with 45 N at a separation of 2 m in a model. The masses stay fixed and the separation becomes 3 m. Use inverse-square scaling. What is the new force magnitude?',
        'Attraction', 'N', 20, 0.001, 'The product of force and squared separation stays constant.',
        [text('The distance grows by a factor of 3/2. The force therefore falls by the factor (2/3)².'),
         text('The new magnitude is 45 × 4/9 = 20 N.')],
        'Both configurations give 180 N·m² for force times squared separation.',
        [[30, 'A single factor of 2/3 would apply to an inverse-distance law.'], [101.25, 'The force decreases as separation grows. Check the direction of the ratio.']]),
      decide('In the point-mass law F = GmM/r², one mass grows by a factor of four and the other stays fixed. Which new separation keeps the attraction unchanged?',
        [['2r', 'Doubling distance multiplies the squared denominator by four.'],
         ['4r', 'The squared denominator would grow sixteenfold.'],
         ['r/2', 'A smaller separation would strengthen the attraction further.']],
        0, 'The denominator must grow by the same factor as the numerator.',
        [text('Let the new separation be kr. The ratio of the new force to the old one is 4/k².'),
         text('Setting that ratio to 1 gives k² = 4. A separation is positive, so k = 2.')],
        'For this change both numerator and denominator quadruple.')
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Integrate a normal component over a surface',
    repair: {
      preparation:[normal,element], related:'Review surface integrals in Multivariable calculus',
      title: 'Count what crosses the chosen face',
      why: 'Flux through an oriented surface depends only on the normal part of a field. A flow example from Multivariable Calculus makes the sign visible.',
      url: '/courses/calc3/13',
      steps: [
        text('Take a 2 m² opening with its normal pointing upward. A uniform velocity has components 4 m/s east and 3 m/s down.'),
        text('The dot product with the upward normal is −3 m/s. Multiplying by area gives signed volume flow −6 m³/s.'),
        text('A stronger eastward velocity alone leaves this flow unchanged. Turning the chosen normal downward would reverse the reported sign.')
      ]
    },
    checks: [
      numerical('A flat 0.8 m² panel has unit normal (0.6, 0, 0.8). The uniform flow velocity is (2, 5, −4) m/s. Find signed volume flow across the panel in the chosen direction.',
        'Signed flow', 'm³/s', -1.6, 0.001, 'Take the dot product before multiplying by the panel area.',
        [text('The normal speed is 2 × 0.6 + 5 × 0 − 4 × 0.8 = −2 m/s.'),text('The signed flow is −2 × 0.8 = −1.6 m³/s.')],
        'The negative z contribution outweighs the positive x contribution. The y flow runs parallel to the panel.',
        [[-2, '−2 m/s is the normal component before integrating over the area.'], [1.6, 'This magnitude corresponds to flow against the chosen normal.']]),
      decide('A closed rectangular box is immersed in a spatially uniform nonzero vector field. Its faces use outward normals. What does the sum of the signed fluxes over all six faces equal?',
        [['The field magnitude times total area', 'That expression would require the field to point outward normally at every face.'],
         ['Zero for every orientation of the box', 'Opposite faces have equal areas and opposite normals in the same field.'],
         ['Zero only with one face normal to the field', 'Turning the box preserves the pairing of opposite faces.']],
        1, 'Group the faces into opposite pairs and retain each sign.',
        [text('For a pair with area A and normals n and −n, the contributions are A times the two opposite normal components.'),
         text('Each pair sums to zero. The total vanishes even if all six faces have nonzero flux.')],
        'A field that changes across the box would require separate values at the opposite faces.')
    ]
  }
] satisfies Entry[]
