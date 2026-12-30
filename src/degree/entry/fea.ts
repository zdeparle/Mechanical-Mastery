import figuresE2 from '../figures/returns/fea/E2'
import figuresE3 from '../figures/returns/fea/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Recover axial stiffness from material and geometry',
    repair: {
      title: 'Work in one force and length system',
      why: 'The first bar element should reproduce the elastic extension from Mechanics of Materials. That hand calculation also checks the units of a stiffness matrix.',
      url: '/courses/solids/03',
      steps: [
        text('A uniform bar of length 400 mm has area 60 mm² and modulus 70 GPa. Express the modulus as 70 000 N/mm².'),
        text('Axial stiffness is EA/L = 10 500 N/mm. A centered 3150 N tensile force gives 0.30 mm of extension in the linear elastic model.'),
        text('Doubling length at fixed area halves stiffness. Splitting one physical bar into two shorter elements cannot change its end-to-end stiffness.')
      ]
    },
    checks: [
      numerical('A straight uniform bar is 500 mm long with area 75 mm² and modulus 200 GPa. Under a centered 6 kN tensile load, find its linear elastic extension.',
        'Extension', 'mm', 0.2, 0.0001, 'First compute the axial stress in N/mm² and divide by the modulus in the same units.',
        [text('Stress is 6000/75 = 80 MPa. The elastic strain is 80/200 000 = 0.0004.'),
         text('Multiplying by 500 mm gives 0.20 mm of extension.')],
        'The stiffness 200 000 × 75/500 = 30 000 N/mm restores 6000 N at this extension.',
        [[0.0004, '0.0004 is strain. Multiplying by the gauge length gives extension.'], [200, 'A modulus of 200 GPa is 200 000 MPa. Check the force and area units.']]),
      decide('A uniform axial bar with end stiffness k is divided into two equal segments in series. Each segment keeps the original area and material. How stiff is each segment on its own?',
        [['k/2', 'Half the original length makes an individual segment less compliant.'],
         ['2k', 'EA stays fixed while the length in the denominator halves.'],
         ['k', 'The complete pair has stiffness k. Each segment sees only half the original extension under the same force.']],
        1, 'Apply EA/L to one segment rather than the complete bar.',
        [text('A segment has length L/2 and stiffness EA/(L/2) = 2EA/L.'),
         text('Each segment contributes half the original compliance. Their sum restores the physical bar.')],
        'Under the same force the extensions of the two segments add to the original extension.')
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Check displacement compatibility at a shared point',
    repair: {
      title: 'Keep one displacement for a bonded joint',
      why: 'The compatibility condition from Mechanics of Materials explains why two connected axial members share a displacement even when their forces differ.',
      url: '/courses/solids/04',
      steps: [
        text('Two parallel axial bars connect a fixed wall to one rigid plate constrained to translate. Their stiffnesses are 1 and 3 kN/mm. There is no initial gap or preload.'),
        text('A total pull of 8 kN produces 8/(1 + 3) = 2 mm of translation. The bars carry 2 and 6 kN.'),
        text('Both forces satisfy the same displacement. Their sum balances the external pull.')
      ]
    },
    checks: [
      decide('Two elastic ties run perpendicular to a pair of parallel rigid plates. The plates remain parallel and separate by 1 mm along the ties. The ties initially fit exactly, and their axial stiffnesses are k and 4k. Which quantity is equal in both ties?',
        [['Axial force', 'Force is proportional to stiffness at a common extension.'],
         ['Stored strain energy', 'Each energy is half its stiffness times the common extension squared.'],
         ['End-to-end extension', 'Both ties connect the same translating plates without slip or gaps.']],
        2, 'Trace the two endpoint positions on each plate.',
        [text('The prescribed separation increases the distance between the ends of each aligned tie by 1 mm.'),
         text('The stiffer tie therefore carries four times the force and stores four times the elastic energy.')],
        'With a gap at one end, connection geometry alone would no longer ensure the same elastic extension.'),
      numerical('Two parallel spring members of stiffness 4 and 6 kN/mm restrain a rigid slider. Both engage from zero with no preload. A 15 kN axial load is applied at equilibrium. What force magnitude is carried by the softer member?',
        'Softer member force', 'kN', 6, 0.001, 'Solve for the common extension before computing either member force.',
        [text('Parallel stiffness is 10 kN/mm, so the slider moves 15/10 = 1.5 mm.'),text('The softer member carries 4 × 1.5 = 6 kN.')],
        'The other member carries 9 kN. The sum is 15 kN and both force-to-stiffness ratios equal 1.5 mm.',
        [[9, '9 kN is the force in the stiffer member.'], [7.5, 'Equal load sharing would require equal stiffness with this common extension.']])
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Distinguish a free displacement from an inconsistent load',
    repair: {
      title: 'Find what the equations leave undetermined',
      why: 'Linear solves in Numerical Methods need independent constraints. A free rigid translation can leave the internal force fully determined while the absolute displacement is unknown.',
      url: '/courses/numerical/02',
      steps: [
        text('A single spring responds only to u₂ − u₁. A measured extension of 2 mm permits the pairs (0, 2), (1, 3) and infinitely many others.'),
        text('Adding a common translation preserves both the extension and the internal force. Choosing u₁ = 0 fixes a reference.'),
        text('A net external force on a completely free assembly presents a different problem. Static equilibrium would then require another force.')
      ]
    },
    checks: [
      numerical('A linear spring has stiffness 800 N/mm. Its left endpoint moves 0.12 mm right and its right endpoint moves 0.17 mm right, both measured from an unloaded state. Find the tension magnitude.',
        'Spring tension', 'N', 40, 0.01, 'Subtract the two endpoint translations in a common frame.',
        [text('The length increases by 0.17 − 0.12 = 0.05 mm.'),text('The spring carries 800 × 0.05 = 40 N in tension.')],
        'Subtracting 0.12 mm from both motions puts the left end at zero and leaves the tension unchanged.',
        [[136, '136 N would require the left end to stay fixed.'], [232, 'Adding these movements would fit opposite directions of motion.']]),
      decide('A free axial spring has just two ends, no supports and no body force. External loads of 30 N left at its left end and 20 N right at its right end act on it. What does static equilibrium permit?',
        [['No static displacement pair', 'A 10 N net force remains on the whole spring. Internal forces cannot remove it.'],
         ['Infinitely many translated static pairs', 'A free translation would be possible only if the applied loads also balanced.'],
         ['One pair after choosing an origin', 'A coordinate choice does not supply the missing external force.']],
        0, 'Add the two endpoint force equations. What happens to the internal spring force?',
        [text('The internal forces cancel. The remaining external sum is −30 + 20 = −10 N.'),text('No static displacement field can satisfy both endpoint balances without another external force.')],
        'A physical support could provide the missing 10 N. That would change the modeled system.')
    ]
  }
] satisfies Entry[]
