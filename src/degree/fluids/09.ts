import figures from '../figures/fluids/09'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Dimensional analysis and similarity',
  question:'Can a small water-channel model predict the force on a full-size vehicle if the model runs at the same speed?',
  goals:['Construct independent dimensionless groups using dimensional rank.','Match a governing similarity parameter and scale a force.','Explain why matching every group may be impossible and document the resulting limitation.'],
  needs:['Force, pressure and viscosity in base dimensions.','Rank and null spaces of small linear systems.'],
  sections:[
    s('Choose variables with a physical argument',
      t('Suppose the drag F on a rigid submerged body of fixed shape depends on density ρ, dynamic viscosity μ, speed U and length L. Assume no free surface, appreciable compressibility or roughness changes. These exclusions determine what the correlation could predict.'),
      t('Assign each variable a column of mass, length and time exponents. A product of powers has no dimensions when the exponent vector lies in the null space. With n variables and dimensional rank r, there are n − r independent groups.',String.raw`[F]=M L T^{-2},\quad [\mu]=M L^{-1}T^{-1},\quad [\rho]=M L^{-3},\quad [U]=L T^{-1}`),
      t('Here the five columns have rank three. Choose ρ, U and L as repeating variables. They span the three base dimensions without forming their own dimensionless product. Solve for the powers that cancel the dimensions of F and μ.')),
    s('Read the groups as competing mechanisms',
      t('Canceling the dimensions of force gives F/(ρU²L²). For μρᵃUᵇLᶜ, canceling mass and time gives a = b = −1. Canceling length then gives c = −1. The group μ/(ρUL) is the reciprocal of Reynolds number. For a geometrically fixed body the resulting relation can be organized as a drag coefficient versus Reynolds number.',String.raw`\frac{F}{\rho U^2 L^2}=\Phi(Re),\qquad Re=\frac{\rho U L}{\mu}=\frac{UL}{\nu}`),
      t('The inertial term in the momentum equation scales as ρU²/L, while the viscous term scales as μU/L². Their ratio is Re. This derivation also shows why the characteristic length and speed must describe the same physical feature in both tests.'),
      t('Several choices of dimensionless groups can describe the same data. A conventional drag coefficient uses ½ρU² and a specified area. The factor of two and area convention affect numerical values, so quote the definition with any data.')),
    s('Plan the scale test',
      t('Geometric similarity fixes shape and corresponding lengths. Kinematic similarity asks for corresponding velocity patterns. Dynamic similarity asks for the relevant force ratios to match. Equal Reynolds number may suffice for the stated submerged-body model if boundary conditions and flow regime are comparable.'),
      t('A gravity wave problem introduces Froude number. When compressibility matters, compare U with the local speed of sound a through Mach number. Free surfaces with strong capillary effects introduce Weber number, where σ is surface tension.',String.raw`Fr=\frac{U}{\sqrt{gL}},\qquad Ma=\frac{U}{a},\qquad We=\frac{\rho U^2L}{\sigma}`),
      t('In the same liquid and gravity, matching Re requires speed proportional to 1/L. Matching Fr requires speed proportional to √L. A reduced model cannot generally do both. State which effect matters most, measure sensitivity to the other and bound the inference.')),
    {title:'Will the wake fit the instrument bandwidth?',steps:[
      {text:'A submerged 0.24 m model component sheds vortices at 5 Hz in a 4 m/s stream of kinematic viscosity 1.0 × 10⁻⁶ m²/s. A smaller, geometrically similar copy spans 0.08 m in a liquid with viscosity 0.8 × 10⁻⁶ m²/s. Assume Reynolds number controls the wake, with no cavitation or free-surface effects.'},
      {text:'Match Reynolds number first. The smaller scale and new viscosity require 9.6 m/s.',
        math:'Re=\\frac{4(0.24)}{10^{-6}}=960000,\\qquad U_m=\\frac{Re\\,\\nu_m}{L_m}'},
      {text:'The travel time L/U is the natural clock. The number of shedding cycles in that time is the dimensionless Strouhal number. At matched conditions it stays fixed.',
        math:'St=\\frac{fL}{U}=0.30,\\qquad f_m=St\\frac{U_m}{L_m}=36\\ \\mathrm{Hz}'},
      {text:'A transducer calibrated only through 32 Hz misses the intended test range. Reducing speed alone to fit the instrument would spoil Reynolds similarity.'}
    ]}
  ],
  worked:[
    ex('Construct the force group','Seek a dimensionless product FρᵃUᵇLᶜ. Determine its powers.',[
      t('Mass gives 1 + a = 0. Time gives −2 − b = 0. These fix a = −1 and b = −2.'),
      t('Length requires 1 − 3a + b + c = 0. Thus c = −2. The product is F/(ρU²L²).')],
      'The denominator has units kg·m/s², confirming the reduction.'),
    ex('Scale an underwater test','A one-quarter-length model in the same liquid represents a 2 m/s full-size submerged body. Assume unchanged fluid properties and geometrically similar reference areas. What model speed matches Reynolds number? Compare the force magnitudes if the force coefficients match.',[
      t('Equal UL/ν requires model speed 8 m/s. The speed-squared ratio is 16 and the area ratio is 1/16.'),
      t('At matched force coefficient the two force magnitudes are equal. The smaller model gains exactly as much in dynamic pressure as it loses in area.')],
      'Check that the higher speed avoids new effects such as cavitation.'),
    ex('Predict a gravity-dominated wave','A one-ninth-length open-channel model runs under the same gravity as a prototype at 6 m/s. Match Froude number and find the model-to-prototype time ratio.',[
      t('The model speed is 6√(1/9) = 2 m/s.'),
      t('A crossing time scales as L/U. Its ratio is (1/9)/(1/3) = 1/3.')],
      'With the same kinematic viscosity the model Re would be just 1/27 of full scale.')
  ],
  practice:[
    num('A passage has diameter 0.030 m and mean speed 1.50 m/s. The liquid kinematic viscosity is 1.5 × 10⁻⁶ m²/s. Find the diameter Reynolds number.','Reynolds number','',30000,1,'Use UL/ν directly when kinematic viscosity is supplied.',[
      t('The diameter Reynolds number is 1.50 × 0.030/(1.5 × 10⁻⁶) = 30000.')],
      'No density is needed once ν is given.'),
    num('A submerged prototype travels at 4 m/s. A geometrically similar model is one third as long. Both use the same fluid at the same temperature. What model speed matches the Reynolds number?','Model speed','m/s',12,.01,'The products UL must agree.',[
      t('The model needs three times the prototype speed, or 12 m/s.')],
      'A same-speed trial would have only one third of the target Re.',[[4/Math.sqrt(3),'That speed would match Froude number under equal gravity.']]),
    num('A flume model has one twenty-fifth the length of the prototype. The prototype flow speed is 15 m/s. Gravity is the same. Find the model speed for equal Froude number.','Model speed','m/s',3,.001,'Match speed divided by the square root of gravity times length.',[
      t('Speed scales with the square root of length. The model speed is 15/5 = 3 m/s.')],
      'Smaller gravity-wave models operate at lower speeds.'),
    decide('A model matches global Reynolds number and shape. Its wall roughness height has the same absolute value as that of a body ten times longer. Which issue remains?',[
      ['Relative roughness is ten times larger on the model.','The dimensionless roughness height must use the corresponding length.'],['The roughness effect has been matched exactly.','Equal absolute dimensions violate the length scaling.'],['Reynolds number already includes roughness height.','Re uses fluid properties, characteristic speed and the chosen reference length.']],0,'Compare the ratios of roughness height to body length.',[
      t('The same roughness divided by a tenth of the length gives ten times the ratio. Surface transition or drag can change even at the target Reynolds number.')],
      'Document the surface condition with the test result.')
  ],
  assignment:assignment('Design a scale comparison','A 2 m submerged body travels at 1.2 m/s in water with ν = 1.0 × 10⁻⁶ m²/s and density 1000 kg/m³. A 0.50 m model runs in another liquid with ν = 1.5 × 10⁻⁶ m²/s and density 850 kg/m³. The facility speed limit is 8 m/s. Assume only Reynolds number and fixed shape affect the force coefficient.',
    ['Find the required speed and check the facility limit.','A matched run gives model force 153 N. Predict the full-scale force using similar reference areas.','Describe a failure of the similarity argument if the body moves close to the free surface.'],
    [t('Prototype Re = 1.2 × 2/10⁻⁶ = 2.4 million. Matching requires model speed 2.4 × 10⁶ × 1.5 × 10⁻⁶/0.50 = 7.2 m/s, within the stated limit.'),
     t('The model-to-prototype force ratio is (850/1000)(7.2/1.2)²(0.50/2)² = 1.9125. The inferred full-size force is 153/1.9125 = 80 N.'),
     t('A nearby free surface can add wave resistance. At equal gravity the model Fr is 6/√0.25 = 12 times the prototype value. Froude matching alone would require 1.2√0.25 = 0.60 m/s and give model Re = 200,000, only one twelfth of the target. A measured force including waves cannot be transferred by the original force ratio alone.')]),
  readings:[reading("Purdue ME 309 · Dimensional Analysis · Buckingham-Pi Theorem and Method of Repeating Variables","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/DimensionalAnalysis_BuckinghamPi_MethodOfRepeatingVariables_Reading.pdf",'Form an independent set of repeating variables and solve the exponent equations.'),reading("Purdue ME 309 · Dimensional Analysis · Modeling and Similarity","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/DimensionalAnalysis_ModelingAndSimilarity_Reading.pdf",'Distinguish geometric similarity from matching the relevant force ratios.'),reading("Purdue ME 309 · Dimensional Analysis · Dimensionless Governing Equations and Significant Dimensionless Numbers","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/DimensionalAnalysis_DimensionlessGoverningEqs_Reading.pdf",'Nondimensionalize a momentum balance to identify the scale of each term.')]
} satisfies Week
