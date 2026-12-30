import figures from '../figures/materials/11'
import {reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Creep and stress relaxation',
  question:'A clamp holds its original gap while its force slowly falls. Would a constant-load creep test give the same time record?',
  goals:['Distinguish prescribed load from prescribed displacement.','Infer a stress exponent from steady creep rates at fixed temperature.','Derive creep and relaxation responses for a spring and viscous element in series.'],
  needs:['Elastic strain and force balance.','First-order differential equations and logarithms.'],workshop:'05-03',
  sections:[
    s('Name the controlled variable',
      t('In a creep test a specified sustained stress produces a time-dependent strain. In a relaxation test a specified strain produces a time-dependent stress. A fixture of finite stiffness can let both vary. First draw the specimen and fixture together, then mark the quantity actually held fixed.'),
      t('In a constant-force test, engineering stress stays fixed if the original area is used. True stress rises as the current area falls. Specify which stress appears in a reported material law, especially after appreciable deformation.'),
      t('A metal creep record can show a decelerating initial rate, an interval near a minimum rate and an accelerating interval leading to rupture. A fit to the middle region alone contains no final-failure rule.')),
    s('Compare steady rates',
      t('Over a restricted temperature and stress range, a common empirical description multiplies a power of stress by a thermal activation factor. The coefficient A carries units tied to the chosen stress and time convention.',String.raw`\dot\varepsilon_s=A\sigma^n\exp\left(-\frac{Q}{RT}\right)`),
      t('Taking a ratio at constant temperature removes A and the exponential. The slope on a log-rate versus log-stress plot gives n. Form ratios in consistent units so the logarithms act on dimensionless numbers.',String.raw`n=\frac{\ln(\dot\varepsilon_2/\dot\varepsilon_1)}{\ln(\sigma_2/\sigma_1)}`),
      t('A second temperature at fixed stress can similarly estimate Q if the mechanism and structure are unchanged. Boundaries, diffusion paths and recovery can change the controlling mechanism. Validate a fitted range before extending it to a new duty.')),
    s('Resolve the simplest relaxation model',
      t('In the uniaxial Maxwell model a spring of modulus E and a dashpot of viscosity η act in series. Stress is common and strains add. The spring strain rate is the stress rate divided by E. The dashpot strain rate is stress divided by η.',String.raw`\dot\varepsilon=\frac{\dot\sigma}{E}+\frac{\sigma}{\eta}`),
      t('Impose a rapid strain step and then fix the total strain. As the dashpot extends, the spring must unload. Set the total strain rate to zero after the step. Rearranging gives dσ/dt = −(E/η)σ. Over a time interval t, the stress ratio is therefore exp(−Et/η). The time constant is η/E.',String.raw`\sigma(t)=\sigma_0e^{-t/\tau},\qquad \tau=\frac{\eta}{E}`),
      t('Holding a stress step instead leaves an immediate elastic strain σ/E plus a linear creep term σt/η. The simple model relaxes to zero stress and creeps without bound. A nonzero long-time elastic plateau or bounded creep requires a different arrangement.')),
    {title:'A locked test frame can still change the specimen strain',steps:[
      {text:'A tensile insert and a linear fixture spring carry the same force F in series. Hold the temperature constant. Lock their combined extension at 0.12 mm immediately after a rapid displacement step. The insert is 10 mm long with area 100 mm². Its Maxwell spring has E = 1000 MPa and the dashpot has viscosity 60000 MPa·s. Fixture stiffness is 20000 N/mm.'},
      {text:'Take the insert and fixture initially relaxed. Before the dashpot moves, the two elastic compliances add to 0.00015 mm/N, giving F₀ = 800 N. During the hold the dashpot extends at LF/(Aη). The two elastic extensions together must shrink at the same rate. Call the fixture stiffness k.',
        math:'\\left(\\frac L{AE}+\\frac1k\\right)\\dot F+\\frac{LF}{A\\eta}=0'},
      {text:'The force decays exponentially. The fixture increases the observed time constant from the material value of 60 s to 90 s.',
        math:'\\tau_{\\rm test}=\\frac\\eta E+\\frac{A\\eta}{kL}'},
      {text:'After 90 s the force is about 294 N. Fixture travel has fallen from 0.040 to 0.0147 mm. Insert extension has risen from 0.080 to 0.1053 mm even though the recorded total never moved.'},
      {text:'Measure local extension to test the fixed-strain assumption. A constant fixture stiffness here changes the time constant but still gives one exponential. It cannot explain every departure from that form.'}
    ]}
  ],
  worked:[
    ex('Measure the stress exponent','At the same temperature the reported steady strain rates are 2.0 × 10⁻⁸ per second at 50 MPa and 3.2 × 10⁻⁷ per second at 100 MPa. Find n.',[
      t('The stress ratio is 2. The rate ratio is 16.'),
      t('Use n = ln 16/ln 2 = 4. A ten percent stress increase in this range would multiply rate by 1.1⁴ ≈ 1.46.')],
      'The exponent is dimensionless. It does not depend on whether both stresses are expressed in Pa or MPa.'),
    ex('Relax a constrained insert','Assume a Maxwell element with E = 2.0 GPa and η = 2.4 × 10¹¹ Pa·s. Its initial stress under a fixed strain step is 12 MPa. Find stress at 120 s.',[
      t('Divide the viscosity by 2.0 × 10⁹ Pa for a time constant of 120 s.'),
      t('After one time constant the stress is 12/e = 4.41 MPa. The total strain has remained fixed.')],
      'A time constant leaves about 36.8% of the original stress.'),
    ex('Run the other boundary condition','Impose a stress step of 12 MPa on a relaxed Maxwell element with E = 2.0 GPa and η = 2.4 × 10¹¹ Pa·s. Hold that stress fixed. Estimate strain immediately and after 120 s, starting from zero strain.',[
      t('The spring contributes 12/2000 = 0.006. The dashpot rate is 12 × 10⁶/(2.4 × 10¹¹) = 5.0 × 10⁻⁵ per second.'),
      t('Over 120 s the dashpot adds 0.006. Total strain becomes 0.012 or 1.2%.')],
      'The same material constants produced rising strain in one experiment and falling stress in the other.')
  ],
  practice:[
    num('Double the applied stress at fixed temperature. The fitted steady rate increases from 3 × 10⁻⁹ to 24 × 10⁻⁹ per second. Find the stress exponent.','Exponent','',3,.001,'Compare the rate ratio with a power of two.',[
      t('The ratio is eight. The equation 2ⁿ = 8 gives n = 3.')],
      'It is the ratio of logarithms.'),
    num('A spring of modulus 500 MPa and a dashpot of viscosity 7.50 × 10¹⁰ Pa·s form a Maxwell element. Find its stress relaxation time under held strain.','Time constant','s',150,.1,'Write both properties using pascals before forming the time scale.',[
      t('At fixed total strain the dashpot takes up the strain lost by the spring. The stress decays exponentially at a fractional rate E/η.'),
      t('The time constant is the reciprocal of that rate. Dividing 7.50 × 10¹⁰ Pa·s by 5.00 × 10⁸ Pa gives 150 s.')],
      'After 150 s the stress should be 1/e of its initial value. Doubling the viscosity would double the time.',[[1.5e8,'Convert the spring modulus from MPa to Pa before dividing the viscosity by it.']]),
    decide('A long test at strictly constant strain settles reproducibly at 35% of the initial stress after all observed transients decay. Which feature would a single Maxwell element miss if the plateau persists indefinitely?',[
      ['An immediate elastic load','Its spring can provide this.'],['A finite relaxation time','The ratio η/E supplies one.'],['A nonzero equilibrium stress','Its exponential tends to zero.']],2,'Evaluate the long-time limit of the Maxwell response.',[
      t('A spring in parallel with a relaxing branch is one way to provide persistent elastic resistance at fixed strain.')],
      'A finite record alone cannot prove the asymptotic limit.'),
    reported(num('Assume a constant strain rate of 2.00 × 10⁻⁸ per second over 10.0 h. Find the accumulated strain increment in microstrain.','Increment','με',720,.5,'Convert hours to seconds and strain to millionths.',[
      t('The increment is 2.00 × 10⁻⁸ × 36,000 = 0.000720, equal to 720 microstrain.')],
      'This increment excludes any initial elastic strain.'),'length ratio')
  ],
  assignment:assignment('Challenge a constant-gap clamp model','A simulated clamp with fixed insert strain reads 160 N at t = 0 and 96 N at t = 120 s. The force at 240 s is reserved for a check and reads 70 N. Assume fixed cross section, a single Maxwell mode and no other load path initially.',
    ['Infer the time constant from the first two records and predict force at 240 s.','Quantify the residual and infer a time constant from the second interval alone.','Give a competing model and one observation that separates a material effect from movement of the fixture.'],
    [t('The first ratio is 0.60, giving τ = −120/ln(0.60) = 234.9 s. A further interval gives 96 × 0.60 = 57.6 N.'),
     t('The measured residual is +12.4 N. The second ratio is 70/96, giving about 380 s. A single time constant cannot fit all three values exactly.'),
     t('An elastic spring in parallel with a Maxwell branch gives F(t) = F∞ + (160 − F∞) exp(−t/τ). A positive F∞ permits successively smaller fractional losses. With three readings and three fitted parameters, this model needs a new reading for an independent test. Check actual insert displacement independently throughout the hold and record temperature. Movement of a compliant fixture would violate the assumed strain condition.')]),
  readings:[reading("DoITPoMS · Creep Deformation of Metals","https://www.doitpoms.ac.uk/tlplib/creep/index.php",'Separate primary, secondary and tertiary regions on a creep record.'),reading("MIT OpenCourseWare · Engineering viscoelasticity","https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/d173f95347f59d59dd9b7387ab4303e7_MIT3_11F99_visco.pdf",'Derive the series-element equation and compare the step-stress and step-strain responses.')]
} satisfies Week
