import drawings from '../../figures/cases/fea/07'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'Can the alignment tie carry the second load?',
  weeks:['02','04','05'],
  setup:'Draw the only free joint. Which axial force can you find from vertical balance alone? How does that force enter the horizontal balance? What would heating change?',
  main:{
    brief:'A planar test bracket has one free pin and two fixed anchor pins. Unit vectors from the anchors to the free pin are (1, 0) for a horizontal tie and (0.6, 0.8) for a diagonal bar. Their axial stiffnesses are 900 and 500 N/mm respectively. The tie has no initial strain. A uniform temperature change gives the diagonal a free extension of 0.100 mm. A force of (180, 120) N acts at the free pin. Use fixed small-displacement directions, positive right and up, zero support movement and tension positive. Both members initially support either sign. Neglect weight, bending and geometric stiffness.',
    tasks:[
      num('Find the horizontal displacement of the free pin relative to the original unloaded, unheated geometry.','Horizontal movement','mm',.100,.00005,'Resolve the diagonal force from vertical equilibrium before finding tie extension.',[
        t('The diagonal tension supplies the entire 120 N vertical balance, so its magnitude is 150 N. The horizontal tie carries 180 − 0.6 × 150 = 90 N.'),
        t('The fixed horizontal anchor makes tie extension equal to the X displacement, 90/900 = 0.100 mm.')],
        'The diagonal supplies half the horizontal resistance.',[[.2,'You assigned the whole horizontal force to the tie.']]),
      num('Find the vertical displacement on the same reference.','Vertical movement','mm',.425,.00005,'Project the two displacements along the diagonal and distinguish its free and elastic extensions.',[
        t('The total diagonal extension is 150/500 + 0.100 = 0.400 mm. Set 0.6u + 0.8v equal to this length.'),
        t('With u = 0.100 mm the result is v = (0.400 − 0.060)/0.8 = 0.425 mm.')],
        'The displaced pin projects 0.400 mm along the bar.',[[.30,'This would satisfy the elastic extensions with the temperature change omitted.']]),
      num('Compute the total elastic strain energy stored in the two members at the stated load and temperature.','Elastic energy','mJ',27,.001,'Use only the elastic part of each extension. One N·mm is one millijoule.',[
        t('The tie stores 90²/(2 × 900) = 4.5 N·mm and the diagonal stores 150²/(2 × 500) = 22.5 N·mm. Their sum is 27 mJ.')],
        'Free thermal expansion stores no elastic energy by itself.',[[34.5,'Half the applied force dotted into the total displacement includes an initial-strain contribution.']]),
      decide('The temperature input is removed while the applied force stays fixed. In the stated linear model, what must happen?',[
        ['Only vertical motion changes.','Two independent equilibrium directions determine both axial forces. The tie still fixes the same horizontal extension.'],
        ['Only the diagonal force drops.','A drop in that force would upset vertical balance.'],
        ['The entire displacement stays fixed.','That would prevent the loss of free extension and change the diagonal force.']],0,
        'Compare the number of unknown member forces with the independent equilibrium equations.',[
          t('With the same forces, total diagonal extension drops by 0.100 mm. Vertical displacement drops by 0.125 mm.')],
        'Boundary conditions matter. A third constraint could produce a thermal force.')
    ],
    defend:'Reproduce the displacement by assembling the two contributions to the global stiffness and equivalent load. Explain why an equilibrium check alone cannot catch a missing thermal term.',
    review:[
      t('A member with direction n contributes k times its direction outer product. After eliminating the anchors, the system in N and mm is',String.raw`\begin{bmatrix}1080&240\\240&320\end{bmatrix}\begin{bmatrix}u\\v\end{bmatrix}=\begin{bmatrix}180\\120\end{bmatrix}+500(0.100)\begin{bmatrix}0.6\\0.8\end{bmatrix}.`),
      t('Multiplying by (0.100, 0.425) mm returns (210, 160) N. Subtract free extension when recovering diagonal force. Its 150 N tension and the 90 N tie force balance the physical load.'),
      t('The no-heat solution also balances the external load. Comparing the projected diagonal extension with its elastic plus free parts tests compatibility and material input independently.')
    ]},
  transfer:{
    brief:'Replace the horizontal member by an initially taut, unprestressed tension-only cable of the same axial stiffness. Change the force to (50, 160) N. Keep the heated diagonal and the original small-displacement directions. There is no other support.',
    tasks:[
      num('If the cable were incorrectly treated as a bilateral bar, what signed axial force would equilibrium require in it?','Trial cable force','N',-70,.001,'The diagonal must still carry the vertical load.',[
        t('The diagonal needs 160/0.8 = 200 N. The trial tie force is 50 − 0.6 × 200 = −70 N.')],
        'The compression sign contradicts the cable model.',[[70,'Tension is positive. The needed horizontal reaction opposes the one supplied by a taut cable.']]),
      decide('What does the corrected linear model predict at this load?',[
        ['A stable equilibrium with zero horizontal motion.','A slack cable cannot constrain that motion.'],
        ['A unique displacement with the cable at zero force.','The remaining stiffness is rank one and the load is not aligned with it.'],
        ['No equilibrium in the stated fixed directions.','The diagonal alone cannot balance both force components.']],2,'Check whether the applied load is parallel to the remaining member.',[
          t('With the cable off, vertical equilibrium fixes the horizontal resistance at 120 N, while only 50 N is applied.')],
        'Large motion could change directions, outside the linear model.'),
      {...num('At the same vertical force, find the horizontal applied force at the boundary of positive cable tension.','Boundary force','N',120,0,'Set trial cable tension equal to zero.',[
        t('The diagonal contributes 0.6 × 160/0.8 = 120 N horizontally.')],
        'Above this value positive cable tension is possible.'),
        context:'specified limit',limitFeedback:{
          below:'The diagonal would supply more horizontal resistance than this load needs. The trial cable force would be compressive.',
          above:'This load already puts the cable in tension. Return to the boundary where the diagonal alone balances both components.'
        }}
    ],
    defend:'Describe the motion left unconstrained when the cable goes slack. Explain why simply forcing the negative result to zero fails.',
    review:[
      t('A small step along (−0.8, 0.6) brings the cable ends closer while leaving diagonal length unchanged to first order. The load component along that direction is −0.8(50) + 0.6(160) = 56 N. Neither the slack cable nor the bar resists that motion.'),
      t('The applied force has a nonzero projection on that direction. A revised model needs additional support or justified geometry changes. Even at the zero-tension boundary the linear slack model cannot determine both displacements uniquely.')
    ]},
  rubric:['Did I distinguish imposed extension from strain that stores energy?','Can I recover both forces independently of the matrix solve?','Did I test both equilibrium and admissible force sign after replacing the tie?']
} satisfies StudyCase
