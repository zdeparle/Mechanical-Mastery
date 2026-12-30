import figures from '../figures/materials/09'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Fracture, flaws and toughness',
  question:'A plate carries a nominal stress well below yield. Why does a report of a sharp crack change the engineering question?',
  goals:['Use a stated crack convention and geometry factor in an opening-mode calculation.','Relate a stress-intensity measure to energy release.','Identify limits of a linear-elastic screening result.'],
  needs:['Elastic stress, yield and stored energy.','Square roots and length conversion.'],workshop:'05-02',
  sections:[
    s('Read the crack convention before the length',
      t('A sharp crack concentrates deformation in a small region near its tip. In a linear elastic solution the leading stress field scales as the inverse square root of distance from the tip. The coefficient K measures the amplitude of that field. A pointwise elastic stress evaluated exactly at an ideal sharp tip is singular.'),
      t('For the opening mode under a specified tensile stress σ, use a geometry factor Y consistent with the stress definition and crack size a. For an internal through crack labeled 2a, a is half the total length. For an edge crack, a often denotes the entire depth from the edge.',String.raw`K_I=Y\sigma\sqrt{\pi a}`),
      t('Use length in metres with MPa to obtain MPa·√m. For a crack depth given in mm, divide by 1000 before taking the square root. Equivalently, divide a value in MPa·√mm by √1000 to express it in MPa·√m. For a real plate, Y may change appreciably as the remaining ligament shrinks.')),
    s('Compare like measures of resistance',
      t('A toughness value is meaningful with its test conditions, loading mode, orientation, thickness and temperature. A valid plane-strain toughness KIC requires sufficient constraint and a suitably small plastic region. A maximum load on a thin coupon alone cannot establish that value.'),
      t('With a compatible critical K and constant Y, the idealized onset relation can be rearranged for a crack size. Treat the result as a model prediction. If the geometry factor depends on size, solve the original equation with that dependence retained.',String.raw`a_c=\frac{1}{\pi}\left(\frac{K_c}{Y\sigma}\right)^2`),
      t('The inverse-square dependence is strong. A 20% increase in stress reduces this modeled critical size to 1/1.2² ≈ 69.4% of the earlier value. Check net-section yielding, constraint and other failure mechanisms separately.')),
    {title:'How much does a changing geometry factor matter?',steps:[
      {text:'For a hypothetical edge crack let Y = 1 + a/b over depths 1 to 5 mm, with b = 20 mm. Hold remote tension at 100 MPa. Compare mode-I intensity with a teaching threshold of 13 MPa·√m. Assume linear elasticity with a small nonlinear zone throughout this interval.'},
      {text:'Both Y and √a increase, so the intensity increases strictly. At the initial 1 mm depth Y = 1.05. Keeping it there would predict a threshold depth of about 4.88 mm. As the crack grows, that calculation understates the driving intensity.'},
      {text:'Keep a in millimeters for the fit and convert it to meters under the root. Test a depth on each side of the crossing.',
        math:'K(a)=100(1+a/20)\\sqrt{\\pi a/1000}\\quad\\text{in MPa}\\sqrt{\\mathrm m}'},
      {text:'At 3.79 mm the result is 12.980 MPa·√m. At 3.80 mm it is 13.002 MPa·√m. The unique crossing lies between them. To tighten the interval, evaluate the midpoint and keep the side that still brackets 13.'},
      {text:'This comparison tests one assumed geometry law. A real calculation would need the factor for the actual plate, crack and loading along with suitable resistance data.'}
    ]},
    s('Connect loading to energy',
      t('The energy release rate G is the decrease in total potential energy per increment of projected crack area. This area counts one advancing crack plane even though two surfaces form. At fixed displacement no further load work enters during the extension. At fixed force include the work done as compliance changes. In isotropic linear elasticity with opening mode only it relates to K through an effective modulus.',String.raw`G=\frac{K_I^2}{E'},\qquad E'=\begin{cases}E&\text{plane stress}\\ E/(1-\nu^2)&\text{plane strain}\end{cases}`),
      t('With K in Pa·√m and E in Pa the result has units Pa·m, equivalent to J/m². Crack resistance can include plastic dissipation, deflection or bridging, and can increase as a crack grows.'),
      t('The model assumes the nonlinear zone is small relative to relevant crack and ligament dimensions. Large-scale yielding or substantial stable tearing requires other characterization. A teaching threshold has no authority to release a damaged component.'))
  ],
  worked:[
    ex('Use the half-length','A wide teaching plate contains a centered through crack of total length 2.00 mm normal to 100 MPa tension. Assume Y = 1. Find K.',[
      t('The formula takes a = 1.00 mm = 0.00100 m. The square root of πa is 0.05605 √m.'),
      t('At 100 MPa the amplitude is 5.605 MPa·√m.')],
      'Using the total length would overstate K by √2.'),
    ex('Invert a simplified screen','Take Y = 1.12 constant, σ = 160 MPa and a compatible teaching value Kc = 25 MPa·√m. Estimate the onset edge-crack depth.',[
      t('Divide Kc by Yσ to obtain 0.13951 √m. Squaring and dividing by π gives 0.006195 m.'),
      t('The modeled depth is about 6.20 mm. A geometry correction at that depth would have to be checked before using this estimate.')],
      'Doubling the specified stress quarters the estimate for unchanged Y and Kc.'),
    ex('Convert to an energy measure','Use K = 15.0 MPa·√m and E = 200 GPa under plane stress. Find G.',[
      t('Use the common pascal basis. The numerator is (15.0 × 10⁶)² Pa²·m. The denominator is 200 × 10⁹ Pa.'),
      t('The result is 1125 J/m². Under plane strain with ν = 0.30, the same K would give 0.91 times this value.')],
      'The conversion depends on constraint through the modulus.')
  ],
  practice:[
    num('An edge crack is 2.00 mm deep. Use Y = 1.10 and tensile stress 120 MPa. Find the opening stress intensity.','Stress intensity','MPa·√m',1.1*120*Math.sqrt(Math.PI*.002),.01,'Enter the crack depth in metres under the radical.',[
      t('The intensity is 1.10 × 120 × √(π × 0.00200) = 10.46 MPa·√m.')],
      'Using millimetres directly would give a numerical value √1000 times larger in MPa·√mm.'),
    num('Hold Y and Kc fixed. If applied tensile stress is multiplied by 1.25, what fraction of the previous critical crack size remains?','Size ratio','',.64,.001,'Square the inverse stress ratio.',[
      t('At the threshold, Yσ√(πa) equals the same toughness in both cases. Multiplying σ by 1.25 requires √a to fall by the reciprocal factor. The ratio of critical sizes is 1/(1.25)² = 0.640.')],
      'A larger stress brings the threshold to a smaller crack.'),
    decide('The estimated nonlinear region is comparable to the remaining ligament. How should a linear-elastic K comparison be reported?',[
      ['Provisional because yielding is extensive.','The elastic near-tip region may be too small to justify the criterion.'],['Conclusive below nominal yield stress.','The local plastic region is the concern.'],['A valid plane-strain toughness test.','A calculation cannot establish the required test validity.']],0,'Which dimensions must be large compared with the nonlinear region?',[
      t('A substantial yielded ligament can invalidate the elastic model. Additional elastic-plastic analysis and applicable test data are needed.')],
      'Nominal stress and crack-tip validity answer different questions.'),
    num('For plane stress take E = 100 GPa and K = 10.0 MPa·√m. Find G.','Energy release rate','J/m²',1000,1,'Convert both quantities to a pascal basis.',[
      t('Under plane stress use G = K²/E. With K = 10⁷ Pa·√m and E = 10¹¹ Pa, division gives 1000 Pa·m. Since Pa·m = N/m = J/m², the release rate is 1000 J/m².')],
      'The same result is 1.00 kJ/m².')
  ],
  assignment:assignment('Decide whether a claim survives measurement bounds','A teaching model uses Y = 1.12 and opening stress 125 MPa. An edge crack is reported to lie between 1.60 and 2.50 mm depth. A separate load record permits stress up to 150 MPa. Compare against a supplied screening level of 14.0 MPa·√m. Assume positive independent bounds and the same geometry factor throughout.',
    ['Evaluate the two crack depths at the nominal stress.','Find the worst combination and decide whether the supplied interval stays below the screen.','List the evidence missing for a structural decision and distinguish a screen exceedance from observed failure.'],
    [t('At 125 MPa the two K values are 9.93 and 12.41 MPa·√m. Both are below the supplied number.'),
     t('K increases with both positive stress and depth. At 150 MPa and 2.50 mm it is 14.89 MPa·√m. The interval therefore includes a modeled exceedance. At 150 MPa the depth at equality is (14/(1.12 × 150))²/π m, about 2.21 mm. This lies inside the reported depth interval.'),
     t('This is a calculation across bounds. Check crack shape and sizing, residual stress, geometry-factor variation, actual material toughness and constraint, loading history and yielding. The calculation documents an unresolved condition without establishing a physical fracture event.')]),
  readings:[reading("DoITPoMS · Brittle Fracture","https://www.doitpoms.ac.uk/tlplib/brittle_fracture/index.php",'Compare the energy and stress-intensity descriptions of crack opening.'),reading("MIT OpenCourseWare · Introduction to fracture mechanics","https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/e5bca953e1dbd0cd0376f0f77033dc0d_MIT3_11F99_frac.pdf",'Identify the assumed crack geometry before using a tabulated expression.'),reading("DoITPoMS · Toughening of Materials","https://www.doitpoms.ac.uk/tlplib/toughen/index.php",'Choose one mechanism that raises the energy needed for crack extension.')]
} satisfies Week
