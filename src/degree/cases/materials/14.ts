import drawings from '../../figures/cases/materials/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'The strap that would not hold its pull',
  weeks:['08','11','12','13'],
  setup:'A stretched strap loses tension. What should the fixture hold constant to isolate unloading of one constituent?',
  main:{
    brief:'Consider a perfectly bonded, void-free axial strap 350 mm long with total area 45 mm². Continuous aligned fibres occupy 18% of the volume and have elastic modulus 48 GPa. Model the polymer matrix as a Maxwell element with spring modulus 3.00 GPa and dashpot viscosity 10800 GPa·s. Its total strain is spring strain plus dashpot strain. The constituents share axial extension and carry force in parallel. Apply 0.840 mm extension rapidly compared with viscous motion, then hold this extension for 90 min. Treat the dashpot strain as initially zero. Neglect inertia, damage, temperature change, transverse restraint and grip slip. Positive force and extension mean tension. The exercise requires at least 1000 N throughout the hold.',
    tasks:[
      num('What total tensile force is present immediately after the extension step?','Initial pull','N',1198.8,.4,
        'At the instant of loading the matrix spring takes the whole matrix strain. Add constituent forces using their actual areas.',
        [t('The imposed strain is 0.840/350 = 0.00240. Fibre and matrix stresses are 115.2 and 7.20 MPa. The area-weighted mean is 26.64 MPa.',String.raw`F(0)=45[0.18(115.2)+0.82(7.20)]=1198.8\ \mathrm{N}`)],
        'A composite modulus of 11.10 GPa lies between the two elastic moduli and gives the same instantaneous result.',
        [[933.12,'This includes only the fibre force. The matrix spring responds immediately too.'],[265.68,'This includes only the matrix force. Apply the fibre stress to its share of the area.']]),
      decide('Which part of the force record should remain constant in the ideal hold?',[
        ['The matrix force because its total strain is fixed','The spring and dashpot can exchange strain even at fixed total extension.'],
        ['The total pull because force must balance on both ends','Equal opposing end forces may decrease together while the specimen remains in equilibrium.'],
        ['The fibre force because fibre strain stays fixed','Their stress follows the imposed extension directly. The matrix can relax independently at that same extension.']
      ],2,'Distinguish compatibility of the two constituents from compatibility of the two elements inside the matrix.',
        [t('Fixed total strain leaves the fibre stress unchanged. The matrix spring unloads as its dashpot accumulates strain, so the grip reaction falls toward the fibre force.')],
        'If the matrix viscosity approached infinity there would be no relaxation during a finite hold.'),
      num('When does the pull first reach 1000 N? Count minutes from the end of the extension step.','Threshold time','min',82.76355649752271,.04,
        'Subtract the permanent fibre contribution before taking a logarithm. The time constant of the matrix at fixed strain is viscosity divided by spring modulus.',
        [t('The fibre force is 933.12 N and the initial matrix force is 265.68 N. The matrix time constant is 3600 s or 60 min.',String.raw`1000=933.12+265.68e^{-t/60},\qquad t=60\ln\frac{265.68}{1000-933.12}=82.76\ \mathrm{min}`)],
        'The threshold lies between the initial and final forces. Monotone decay makes the crossing unique.',
        [[60*Math.log(1198.8/1000),'A single exponential applied to the whole strap would predict that even the elastic fibres eventually unload.']])
    ],
    defend:'Would you accept the 90 min pull requirement? Explain why neither the initial tensile modulus nor the long-time force as t tends to infinity determines that decision alone.',
    review:[
      t('A volume fraction also gives the area fraction here because both constituents run the full gauge length. The parallel force sum is valid at every instant.'),
      t('At 90 min the fibre force still contributes 933.12 N. The matrix adds 265.68 exp(−1.5) N, bringing the total to 992.40 N. The requirement fails during the final minutes.'),
      t('Raising viscosity delays the crossing without changing either the initial force or its long-time limit. The force at 90 min does change. Here it decides the test because the force falls monotonically.')
    ]
  },
  transfer:{
    brief:'A new rig imposes constant axial force instead of fixed extension. Apply a rapid step giving a constant mean stress of 26.64 MPa over the original area. Start from a fresh, unloaded strap of the same construction. The new requirement is extension no greater than 1.010 mm for 90 min. Use the same small-strain model. Let subscripts f and m denote fibres and matrix, and f = 0.18 denote fibre fraction.',
    math:String.raw`\bar\sigma=fE_f\epsilon+(1-f)\sigma_m,\qquad \dot\epsilon=\frac{\dot\sigma_m}{E_m}+\frac{\sigma_m}{\eta}`,
    tasks:[
      num('Find the effective time constant for decay of matrix stress during the force hold.','Effective time constant','min',77.08333333333333,.04,
        'Differentiate the constant mean stress. Use the resulting relation between strain rate and matrix stress rate in the Maxwell equation.',
        [t('The fibres stretch further as the matrix unloads. Eliminating the strain rate gives a first-order exponential with a longer time constant.',String.raw`\tau=\eta\left(\frac{1}{E_m}+\frac{1-f}{fE_f}\right)=4625\ \mathrm{s}=77.083\ \mathrm{min}`)],
        'If the parallel elastic stiffness were very large, the correction would approach zero and the fixed-extension time scale would return.',
        [[60,'That result sets the strain rate to zero. Here the force is fixed and strain may grow.']]),
      num('How much extension has accumulated in total at 90 min?','Total extension','mm',1.0047564620397091,.0008,
        'The rapid stress step fixes the initial strain through the instantaneous modulus. At long times the elastic fibres carry the entire force.',
        [t('The initial extension is 0.840 mm. The final extension tends to 350 × 26.64/(0.18 × 48000) = 1.07917 mm. The remaining gap to that value decays on the new time scale.',String.raw`\delta(90)=1.07917+(0.840-1.07917)e^{-90/77.0833}\approx1.00476\ \mathrm{mm}`)],
        'Extension increases monotonically and cannot exceed its fibre-only asymptote.'),
      decide('What does this result support?',[
        ['The 90 min hold passes, but a continuous hold eventually fails.','The extension stays inside the ceiling at 90 min and later approaches a larger value.'],
        ['The load step violates the extension limit at once.','The matrix has an elastic response before the dashpot moves.'],
        ['The extension remains bounded by 1.010 mm forever.','A finite asymptote can still lie beyond a specified bound.']
      ],0,'Compare the initial value, the scheduled endpoint and the long-time limit separately.',
        [t('The 90 min margin is about 0.00524 mm. Solving the same exponential for 1.010 mm puts the crossing near 95.63 min.')],
        'A hold of 100 min would cross the limit without any change in material properties.')
    ],
    defend:'What simultaneous force and displacement evidence would distinguish the two boundary conditions in a test with compliant grips?',
    review:[
      t('Use extension measured on the gauge section and an independent axial force record. A fixed actuator position may include deflection of the grips.'),
      t('A steady force with growing gauge extension supports the second idealization. If both change appreciably, include fixture compliance before attributing the fitted time constant to the polymer.')
    ]
  },
  rubric:[
    'Did I separate the permanent fibre force from the relaxing matrix force in the fixed-extension test?',
    'Did I derive the changed time constant from constant total force and equal constituent strain?',
    'Did I distinguish the 90 min result from the eventual limit and identify how to check the fixture assumption?'
  ]
} satisfies StudyCase
