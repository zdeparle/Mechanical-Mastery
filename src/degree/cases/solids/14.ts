import drawings from '../../figures/cases/solids/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'One gauge on a loaded spindle',
  weeks:['10','11','12','13'],
  setup:'A strain rosette monitors the tensile side of a bending spindle. Which stresses can one surface patch reveal, and what additional symmetry would let you extend its reading to the rest of the section?',
  main:{
    brief:'A stationary solid circular spindle of diameter 28 mm carries a bending couple and a torque. There is no axial load or transverse force at the section. Point A is on the extreme tensile fibre. Local x runs along the spindle and y is tangent to the circumference, positive in the direction used to measure the gauge angles. Three ideal grids at A report +620 microstrain at 0°, +737 at +45° and −303 at −45°. Use engineering shear strain. Assume a homogeneous isotropic linear elastic material, E = 208 GPa and ν = 0.30. The surface is in plane stress. Ignore thermal strain, residual stress and local disturbances. The classroom limit is a maximum von Mises stress of 220 MPa anywhere in this section.',
    tasks:[
      num('What signed shear stress τxy acts on the measured patch?','Surface shear','MPa',83.2,.06,
        'Subtract the inclined readings before converting to stress. The engineering shear strain contributes half its value to each diagonal with opposite signs.',
        [t('The difference between the diagonal readings is 1040 microstrain. With G = E/[2(1 + ν)] = 80 GPa, the shear stress is positive.',String.raw`\gamma_{xy}=\epsilon_{45}-\epsilon_{-45},\qquad\tau_{xy}=80000(1040\times10^{-6})=83.2\ \mathrm{MPa}`)],
        'The +45° grid stretches more than the −45° grid, consistent with positive engineering shear.',
        [[41.6,'Half the difference is the tensor shear component. Multiply engineering shear strain by G, or tensor shear by 2G.'],[-83.2,'The grid angles are signed. Subtract the minus-angle reading from the plus-angle reading.']]),
      num('What is the magnitude of the torque transmitted by this spindle?','Transmitted torque','N·m',358.6140580443363,.12,
        'Use the outer radius in τ = Tr/J. For a solid circle, the polar second moment is twice the planar second moment.',
        [t('The measured shear is due to torsion alone in this model. In millimetres and MPa, the stress times the polar section modulus gives N·mm.',String.raw`|T|=\frac{83.2\pi(28)^3}{16}\ \mathrm{N\,mm}=358.614\ \mathrm{N\,m}`)],
        'The same stress at twice the diameter would require eight times the torque. The section modulus must have dimensions of length cubed.',
        [[179.307029,'Using the planar bending moment of area in torsion halves the torque for a circular section.']]),
      decide('Do the three readings support the proposed load model and the specified stress limit?',[
        ['Yes. The readings fit Poisson contraction with peak stress below the limit.','The inferred transverse stress is zero. Both extreme bending fibres reach the same equivalent stress in this first loading.'],
        ['No. The negative diagonal reading shows a separate compressive hoop load.','A diagonal strain includes both shear and normal contributions. Reconstruct the transverse strain before inferring a load.'],
        ['No. Adding the bending stress to √3 times the shear stress gives more than 220 MPa.','The prescribed distortion-energy measure combines components through their squares.']
      ],0,'Add the diagonal readings to find εx + εy. Then test whether transverse stress vanishes before forming the equivalent stress.',
        [t('The transverse strain is 737 − 303 − 620 = −186 microstrain, exactly −νεx. Axial bending stress is 128.96 MPa. The equivalent stress is 193.38 MPa.',String.raw`\sigma_v=\sqrt{\sigma_x^2+3\tau_{xy}^2}`)],
        'Bending stress decreases in magnitude toward the neutral axis. Torsional shear decreases toward the centre. Neither is larger inside than at an extreme fibre.')
    ],
    defend:'Which observation tests the assumed absence of circumferential stress? Why would using only the largest normal gauge reading miss part of the yield check?',
    review:[
      t('The sum of the diagonal readings removes shear. Subtracting the axial reading leaves a direct check on the transverse contraction expected for zero hoop stress.'),
      t('The difference of those same gauges isolates torsion. The reconstructed shear contributes to distortion even on a patch with zero hoop stress.'),
      t('At the opposite extreme the bending stress reverses, while the shear magnitude stays fixed. Squaring the components gives equal equivalent stress there. This symmetry depends on the absence of a uniform axial stress.')
    ]
  },
  transfer:{
    brief:'An added concentric compressive load produces a uniform axial stress of −55 MPa. The original bending couple and torque remain fixed. Keep the 220 MPa limit. Disregard second-order deflection and buckling in this local section exercise. Point A stays at the same material location.',
    tasks:[
      num('Find the new maximum equivalent stress anywhere in the section.','Largest equivalent stress','MPa',233.6835501270896,.1,
        'Add the axial offset to the signed bending stress separately at the two extremes. Compare magnitudes before applying the yield criterion.',
        [t('The axial extremes become +73.96 MPa and −183.96 MPa. The compressive side now controls. The torsion is unchanged.',String.raw`\sigma_{v,\max}=\sqrt{183.96^2+3(83.2)^2}=233.684\ \mathrm{MPa}`)],
        'The two new axial stresses still differ by twice the original bending magnitude. Their mean is −55 MPa.',
        [[161.977781,'This is the new stress at A. The added compression intensifies bending stress on the opposite side.']]),
      decide('A monitor on A alone reports a falling equivalent stress. What is the appropriate finding for this section?',[
        ['Accept because the originally most stretched fibre improved.','The largest tensile strain need not locate the largest distortion energy after adding compression.'],
        ['Reject the monitor data because torsion cannot coexist with compression.','The assumed linear material permits both loads. The fall at A follows directly from axial superposition.'],
        ['Flag the section because stress is too high on the opposite side.','The model predicts a real improvement at A and a larger deterioration on the opposite side.']
      ],2,'Compare the local change at A with the change in maximum absolute axial stress across the section.',
        [t('At A the result falls to 161.98 MPa. At the opposite fibre it rises above the specified ceiling. Both predictions follow from the same load increment.')],
        'A concentric tensile increment of the same magnitude would interchange the two governing locations.')
    ],
    defend:'How could a second instrument distinguish a change in axial thrust from an increase in the original bending couple?',
    review:[
      t('Place a second axial grid at the opposite extreme. Under the stated model, average the two axial readings to estimate uniform extension or shortening.'),
      t('Half their difference isolates bending. Here the mean strain changes by −55/208000 ≈ −264 microstrain while the half-difference remains 620 microstrain. A changed bending couple would alter the latter.')
    ]
  },
  rubric:[
    'Did I recover transverse strain and engineering shear using independent combinations of the three readings?',
    'Did I identify which location maximizes the combined stress before and after applying thrust?',
    'Did I explain how opposite axial gauges separate a uniform strain change from changed curvature?'
  ]
} satisfies StudyCase
