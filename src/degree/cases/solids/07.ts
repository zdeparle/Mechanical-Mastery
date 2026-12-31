import drawings from '../../figures/cases/solids/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'Why did the index marks drift apart?',
  weeks:['01','02','04','05'],
  setup:'A drive transmits torque through two concentric members. What can the total torque tell you by itself, and what motion of the end fittings would you need to establish before dividing that torque?',
  main:{
    brief:'A 600 mm long drive has a solid 24 mm diameter core with shear modulus 26 GPa. Around it is a separate tube with 26 mm inside diameter, 32 mm outside diameter and shear modulus 78 GPa. Both run the full length between rigid end plates. No shear crosses the radial gap. The left plate is fixed and the right plate turns under a slowly applied positive torque of 148 N·m. All four connections initially engage without play and transmit torque without slip or added compliance. Assume linear elasticity, small twist, circular sections and no axial force or bending. Ignore local end stresses. The exercise requires right-plate rotation no greater than 1.05° and peak shear stress no greater than 11 MPa in the core and 35 MPa in the tube.',
    tasks:[
      num('How much of the applied torque does the tube carry? Give its positive resisting magnitude.','Tube torque','N·m',124.6906828901497,.06,
        'Make a cut across both members. After torque equilibrium, write one equation enforcing the plate rotation at each member.',
        [t('For either member the angular stiffness is GJ/L. Equal end rotation requires the torque share to follow that stiffness. The hollow tube uses a difference of fourth powers.',String.raw`J_c=\frac{\pi24^4}{32},\quad J_t=\frac{\pi(32^4-26^4)}{32},\quad T_t=148\frac{78J_t}{26J_c+78J_t}=124.691\ \mathrm{N\,m}`)],
        'The tube is stiffer in both material and section. It should take more than half the torque but less than the full 148 N·m.',
        [[74,'Equal rotation only implies equal torque if both angular stiffnesses match.'],[23.30931710985,'That is the share carried by the solid core. Subtract it from the applied torque.']]),
      num('How far does the right plate turn in degrees at full torque?','Plate rotation','°',.946204967734226,.0015,
        'Evaluate both stiffnesses in N·m per radian, then divide the total torque by their sum.',
        [t('Using metres and pascals gives stiffnesses of 1411.45 and 7550.43 N·m/rad. The rotation is 148/8961.88 = 0.0165144 rad or 0.946205°.')],
        'Use the core torque alone with the core stiffness. It must give the same angle.',
        [[.0165143920857,'The dimensionless ratio of torque to stiffness gives radians. Enter rad explicitly or convert to degrees.']]),
      decide('Which conclusion follows when the shear limits are checked along with indexing?',[
        ['The tube exceeds its limit because its outer radius is larger.','The larger radius increases local shear at a given twist. Compute its magnitude before judging the limit.'],
        ['The core exceeds its limit because it carries the total applied torque.','The core shares the plate rotation and carries only part of the torque.'],
        ['The three limits hold, with the tube nearest its own percentage limit.','Compare stress with each material limit and angle with the indexing limit. The tube uses about 98% of its allowance.']
      ],2,'Use τ = G r φ/L at each outer radius, with φ in radians. Compare fractions of the three permitted values.',
        [t('The outer fibres reach 8.59 MPa in the core and 34.35 MPa in the tube. The fractions of limit are about 78%, 98% and 90% for core, tube and rotation respectively.')],
        'Equal twist makes the stress ratio equal to the ratio of G times outer radius. Here the tube stress is four times the core stress.')
    ],
    defend:'Why can these two members share torque without a bond along their lengths? Explain the load path and the quantity that must agree at the plates.',
    review:[
      t('Each member transfers a couple from the right plate to the left. A cut through both carries their sum, so equilibrium alone leaves one unknown split.'),
      t('The plates tie the two end rotations together. The tube and core experience the same twist over 600 mm, even though their outer fibres have different strains.'),
      t('Assigning half the load to each would predict different rotations. That would require relative motion at a connection or deformation of a supposedly rigid plate.')
    ]
  },
  transfer:{
    brief:'After reassembly only the right tube connection has play. The core engages immediately. The tube carries no torque until the plate advances 0.250° from its unloaded reference, then engages rigidly in the positive direction. Keep all dimensions, limits and the slow ramp to 148 N·m. Ignore impact and friction during engagement.',
    tasks:[
      num('What is the total rotation from the unloaded reference at full torque?','Rotation with play','°',1.1568311212648843,.002,
        'Check whether the torque needed to take up the play is reached. After contact the core twists through the whole angle and the tube through less.',
        [t('Let g be the play in radians. Contact begins when the core alone supplies 1411.45g = 6.16 N·m. At full load the active torque balance contains both stiffnesses.',String.raw`148=k_c\phi+k_t(\phi-g),\quad\phi=\frac{148+k_tg}{k_c+k_t}=1.15683^\circ`)],
        'The increase should lie between zero and 0.250°. The core carries the initial increment on its own.',
        [[1.19620496773,'Adding all the play to the original rotation ignores the extra torque already carried by the core at engagement.']]),
      decide('Which requirement now prevents acceptance of this assembly?',[
        ['Only the tube shear limit','The tube has less elastic twist after the clearance is taken up.'],
        ['Only the rotation limit','The plate loses accuracy while the redistributed shear stresses remain within their individual limits.'],
        ['Both the core shear and rotation limits','Core stress increases, but its new magnitude stays below 11 MPa.']
      ],1,'Subtract the play only for the tube. Evaluate stresses at the two different elastic twist angles.',
        [t('Core stress rises to 10.50 MPa. Tube stress drops to 32.92 MPa. Both pass, while 1.15683° exceeds 1.05°.')],
        'The new torques of 28.50 and 119.50 N·m recover the full applied torque.')
    ],
    defend:'How would an angle-versus-torque test distinguish play in this coupling from a uniform reduction in both shear moduli?',
    review:[
      t('Look for a change in slope near 6.16 N·m. Below that point only the core resists rotation. Above it the combined stiffness returns to its original value.'),
      t('Reducing both moduli with tight fittings changes the slope over the entire ramp. A single full-load reading could conceal the distinction.')
    ]
  },
  rubric:[
    'Did I show both overall torque equilibrium and the rotational constraint that closes the stiffness calculation?',
    'Did I distinguish rotation at the plate from the elastic twist of the tube after contact?',
    'Did I calculate both shear margins and identify a measurable change in the loading slope?'
  ]
} satisfies StudyCase
