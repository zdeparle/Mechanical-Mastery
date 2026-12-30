import figures from '../figures/materials/01'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'Property data and a load-bearing tie',
  question:'A steel tie is too heavy. Would an aluminum tie of the same length be lighter if it had to stretch by exactly as little?',
  goals:['Read a property table with its specimen condition and loading direction.','Convert strength and stiffness requirements to minimum areas.','Derive a material ranking for one active constraint and test where it breaks down.'],
  needs:['Axial stress and strain.','Mass, density and consistent length units.'],workshop:'05-01',
  sections:[
    s('Start with the part and its history',
      t('Two pieces with the same chemical composition can have different strengths. Deforming one at low temperature changes its population of crystal defects. Heating it later may rearrange those defects or grow new grains. The test result belongs to the composition, processing history and structure together.'),
      t('Read the heading of a property table before the numbers. Look for alloy and condition, product form, thickness, direction relative to rolling, temperature and loading rate. A typical laboratory value and a lower bound for released stock answer different questions.'),
      t('For uniaxial loading, Young’s modulus E is the slope of the initial linear part of the stress–strain curve. The specimen stiffness EA/L also depends on geometry. A yield measure marks a specified departure from elastic behavior. Density converts required volume to mass. A large yield strength alone says little about elastic stretch under a fixed force.')),
    {title:'Measure the material slope through a compliant fixture',steps:[
      {text:'Two specimens of the same stock and orientation have equal area 40 mm² and uniform lengths 60 and 180 mm. In the same elastic force interval an extra 2.0 kN produces 0.070 and 0.130 mm of extra crosshead travel, measured across the specimen and fixture together. Assume a common linear fixture compliance and no slip.'},
      {text:'Using differences removes any constant travel zero. Divide travel increment by force increment to get 0.035 and 0.065 mm/kN. Each still includes the fixture because the fixture stretches when the force rises.',
        math:'C(L)=\\frac{\\Delta u}{\\Delta F}=C_f+\\frac{L}{EA}'},
      {text:'Subtract the two measured compliances, longer specimen minus shorter. The common fixture term now cancels. The extra 120 mm of stock accounts for 0.030 mm/kN.',
        math:'\\begin{aligned}EA&=120/0.030=4000\\,\\mathrm{kN}\\\\E&=4000/40=100\\,\\mathrm{kN/mm^2}=100\\,\\mathrm{GPa}\\end{aligned}'},
      {text:'Substitution gives a fixture compliance of 0.020 mm/kN from either specimen. A third length of 100 mm should give 0.045 mm/kN. A disagreement would call for checks on seating, cross section and material matching before using this modulus.'}
    ]},
    s('Translate a limit into an area',
      t('Consider a straight prismatic tie in static tension F. Use a uniform axial stress away from the grips, small strain, linear elasticity and a fixed length L. Let S be a supplied permissible stress for this exercise. Include any required reduction in S once.'),
      t('The nominal stress F/A must be at most S. For a linear elastic tie, strain is both δ/L and F/(AE). Equating them gives δ = FL/(AE). Impose the extension limit on that expression to get a second lower bound on area. Both must hold. Pick the larger lower bound before asking about available stock sizes.',String.raw`A_\sigma=\frac{F}{S},\qquad A_\delta=\frac{FL}{E\delta_{\max}},\qquad A_{\min}=\max(A_\sigma,A_\delta)`),
      t('A force in newtons over an area in square millimetres gives a stress in MPa. Use lengths in mm and convert GPa to MPa. A hole or a shoulder introduces local behavior that the uniform model omits. Record it as a separate analysis task.')),
    s('Derive the ranking from the constraint',
      t('If stretch alone governs and area varies continuously, substitute the stiffness area into mass. Every candidate sees the same force, length and displacement limit. The only material factor left is density divided by modulus.',String.raw`m_\delta=\rho L A_\delta=\frac{FL^2}{\delta_{\max}}\frac{\rho}{E}`),
      t('Minimum mass under that assumption favors large E/ρ. If permissible stress governs instead, the relevant index is S/ρ. Neither ranking applies unchanged to a beam with adjustable depth, a fixed section or a part that must conduct heat.'),
      t('Check which bound actually governs for each material, then round to realizable geometry. A material that wins the continuous comparison can lose once a standard size forces excess area. Finally, ask whether the evidence for each governing property is comparable.'))
  ],
  worked:[
    ex('Replace a steel tie','Compare a steel-like tie (E = 210 GPa, ρ = 7800 kg/m³) with an aluminum-like tie (E = 70 GPa, ρ = 2700 kg/m³). Both have the same length, force and extension. Ignore strength for this comparison.',[
      t('Assume prismatic ties operating in linear elasticity. For a common force and length, δ = FL/(EA) fixes EA when δ must be the same. The aluminum-like tie needs three times as much area as the steel-like tie.'),
      t('The mass ratio of the new to the old tie is 3 × 2700/7800 = 1.0385. Matching extension makes this replacement about 3.85% heavier.')],
      'With the original area it would be lighter but stretch three times as much.'),
    ex('Find the controlling requirement','A tie carries 12 kN over 450 mm. Use S = 150 MPa, E = 180 GPa and δ limit = 0.250 mm. Find the minimum area.',[
      t('The stress bound gives 12,000/150 = 80.0 mm². Stretch gives 12,000 × 450/(180,000 × 0.250) = 120 mm².'),
      t('Use 120 mm². The resulting nominal stress is 100 MPa. The stretch requirement is active even though there is stress margin.')],
      'Doubling S alone leaves the area unchanged.'),
    ex('Read a transverse result','A rolled strip has a reported longitudinal permissible stress of 180 MPa and transverse value of 125 MPa. A cut tie is loaded transversely with 10.0 kN over 70 mm². Check the nominal stress criterion only.',[
      t('The nominal stress is 10,000/70 = 142.9 MPa. The relevant comparison is with 125 MPa because the force acts across the rolling direction.'),
      t('This orientation requires at least 80.0 mm². The apparently favorable comparison to 180 MPa addresses a different cut.')],
      'To compare the cut with a coupon result, mark the rolling direction on the blank and the coupon axis on the test record. If those directions cannot be related to the tie axis, neither property value settles the check.')
  ],
  practice:[
    num('A uniform tie carries 24.0 kN. The supplied permissible stress is 160 MPa. Find its minimum area from stress alone.','Area','mm²',150,.05,'Convert the force to newtons and use N per square millimetre.',[
      t('Divide 24,000 by 160 to obtain 150 mm².')],
      'This area says nothing yet about the extension.'),
    num('A 500 mm tie under 6.00 kN may stretch 0.200 mm. Use E = 75.0 GPa. Find the minimum area from stiffness.','Area','mm²',200,.05,'Write E as 75,000 N/mm².',[
      t('The required axial stiffness is 6000/0.200 = 30,000 N/mm. Multiply by L/E to obtain 200 mm².')],
      'The implied axial strain is 0.000400.'),
    decide('An axial tie has fixed length and tensile load. Its uniform cross-sectional area is free to vary and its only constraint is a maximum elastic extension. Which property should be maximized for least mass?',[
      ['E divided by density','Substitution of the area bound leaves the inverse of this ratio in the mass.'],['Permissible stress alone','Changing strength need not affect elastic stretch.'],['Density divided by E','This quantity is proportional to mass under the stated constraint.']],0,'Eliminate area from ρAL using the active constraint.',[
      t('Mass is a positive common factor times ρ/E. Maximizing E/ρ therefore minimizes mass.')],
      'Changing the type of loading changes the ranking problem.'),
    num('A uniform tie of area 180 mm² and length 400 mm has density 2800 kg/m³. Ignore holes. Find mass.','Mass','g',201.6,.1,'Find the volume in cubic centimetres or cubic metres.',[
      t('The volume is 72,000 mm³ = 72 cm³. Density is 2.80 g/cm³. Their product is 201.6 g.')],
      'Using 180 cm² would inflate the result by a factor of 100.')
  ],
  assignment:assignment('Select from two stock lists','A uniform 600 mm tie carries 9.00 kN in tension with an extension limit of 0.400 mm. Material A has E = 200 GPa, S = 180 MPa and ρ = 7800 kg/m³. Material B has E = 75 GPa, S = 120 MPa and ρ = 3000 kg/m³. Both are available in 60, 80, 160 and 200 mm². Use nominal properties for a preliminary comparison and neglect connections.',
    ['Find continuous area bounds and the lightest listed size for each material.','Check stress and extension at the chosen sizes and compare masses.','If the extension limit becomes 0.450 mm, repeat the choice and describe one property check before procurement.'],
    [t('For A, the bounds are 50.0 and 67.5 mm², requiring 80 mm² from stock. For B they are 75.0 and 180 mm², requiring 200 mm².'),
     t('A has 112.5 MPa, 0.3375 mm extension and 374.4 g mass. B has 45 MPa, 0.360 mm and 360.0 g. B is lighter with the original stock and limit. With continuously variable area, however, A at 67.5 mm² weighs 315.9 g and B at 180 mm² weighs 324.0 g. Rounding to stock costs A the larger mass penalty.'),
     t('At 0.450 mm the stiffness bounds drop to 60 and 160 mm², both available. The masses become 280.8 and 288.0 g, respectively. The stock size changes reverse the ranking. A is now lighter. For either new size the nominal extension uses the entire allowance, so a lower-bound modulus and actual area tolerance matter before release.')]),
  readings:[reading("DoITPoMS · Introduction to Mechanical Properties of Materials","https://www.doitpoms.ac.uk/tlplib/mechanical_properties/index.php",'Locate the part of a stress–strain curve used to find elastic modulus.'),reading("DoITPoMS · Introduction To Anisotropy","https://www.doitpoms.ac.uk/tlplib/anisotropy/index.php",'Explain why the material axes should be identified on a test report.')]
} satisfies Week
