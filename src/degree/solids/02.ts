import figures from '../figures/solids/02'
import {reported} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Strain and elastic response',
  question:'Two displacement instruments disagree on the stiffness of one specimen. Which part of the test is each measuring?',
  goals:[
    'Recover axial strain, lateral strain and shear distortion from small displacement data.',
    'Select a material modulus from a stress–strain record and separate specimen compliance from fixture compliance.',
    'Interpret unloading, residual strain and the area under a measured curve.',
  ],
  needs:['Axial stress in a uniform gauge section','Slopes and areas of piecewise linear records','Small angles in radians'],
  workshop:'05-02',
  sections:[
    {title:'Compare changes over a known gauge length',steps:[
      {text:'Mark two points on a specimen separated by an initial gauge length L₀. A rigid translation moves both marks equally and contributes no extension. Engineering normal strain measures their change of separation relative to the original separation.',math:String.raw`\varepsilon=\frac{L-L_0}{L_0},\qquad 1\,\mu\varepsilon=10^{-6}`},
      {text:'In a nonuniform bar let u(x) be axial displacement. The local small axial strain is du/dx. Between marks at x₁ and x₂ the extension is u(x₂) − u(x₁) = ∫ du/dx dx over those marks. Dividing by x₂ − x₁ shows why an extensometer reports the average strain over its gauge length. A short highly strained zone and a longer gently strained region can generate the same reading.'},
      {text:'For two initially perpendicular material lines, engineering shear strain measures their small change of angle. For small in-plane displacements u along x and v along y, add the two line rotations that close the right angle.',math:String.raw`\gamma_{xy}=\frac{\partial u}{\partial y}+\frac{\partial v}{\partial x}`},
      {text:'For a small counterclockwise rigid rotation of angle θ, u = −θy and v = θx to first order. The cross derivatives are −θ and +θ, so they cancel in the shear strain. The off-diagonal strain tensor component is half the engineering shear. Keeping those conventions separate is essential when rotating strain measurements.'},
    ]},
    {title:'Choose the slope that answers the question',steps:[
      {text:'On a uniaxial test plot, engineering stress uses the original area. Engineering strain uses the original gauge length. Use the slope of a straight elastic interval for Young’s modulus. Away from a straight line, a tangent slope describes an incremental response and a secant connects two specified points.'},
      {text:'With free lateral surfaces in an isotropic linear material, positive axial tension usually produces a lateral contraction. Define Poisson’s ratio with a minus sign. Isotropy also relates the shear modulus to E and ν.',math:String.raw`E=\frac{\Delta\sigma}{\Delta\varepsilon},\quad \nu=-\frac{\varepsilon_t}{\varepsilon_a},\quad G=\frac{E}{2(1+\nu)}`},
      {text:'A single axial stiffness in N/mm describes a whole specimen. Its value changes with length and area. A modulus in MPa describes a material response for a specified loading regime. A crosshead reading also includes movement outside the measured gauge section.'},
      {text:'If deformation is large, distinguish engineering measures from true stress F/A using the current area and logarithmic axial strain. Integrating each length increment divided by current length gives ln(L/L₀). After localized necking, an overall length measurement cannot resolve the local strain.'},
    ]},
    {title:'Unload before calling the behavior elastic',steps:[
      {text:'A point on a curved loading record does not establish how far the material will recover. Measure unloading or state an unloading law. If unloading is linear with slope Eᵤ, subtract the elastic return from the peak strain.',math:String.raw`\varepsilon_{\rm residual}=\varepsilon_{\max}-\frac{\sigma_{\max}}{E_u}`},
      {text:'For uniaxial loading, a small extension dL takes work F dL. Dividing by initial gauge volume A₀L₀ gives (F/A₀)(dL/L₀) = σ dε. Thus the area under the engineering stress–strain curve gives work per initial gauge volume. The unloading area is energy returned to the loading device. For a linear unloading line it is a triangle.',math:String.raw`w_{\rm in}=\int\sigma\,d\varepsilon,\qquad w_{\rm return}=\frac{\sigma_{\max}^2}{2E_u}`},
      {text:'A difference between input and returned work can include heat, stored changes in the material and time-dependent effects. A residual measured immediately after unloading may change with time. Specify when the measurement was made.'},
    ]},
  ],
  worked:[
    {title:'Extract two elastic constants',prompt:'A freely contracting coupon of initial width 20.0 mm and gauge length 100 mm is loaded in uniaxial tension to 140 MPa. Gauge length grows by 0.0700 mm and width falls by 0.00420 mm. Assume isotropic linear elasticity and zero initial stress. Determine Young’s modulus and Poisson’s ratio, then infer the shear modulus.',steps:[
      {text:'Normalize each dimensional change by its own starting length. Axial strain is +700 microstrain and lateral strain is −210 microstrain.'},
      {text:'The stress divided by the axial strain gives 200000 MPa or 200 GPa. Negating the strain ratio gives ν = 0.300.'},
      {text:'The isotropic relation gives a shear modulus of about 76.92 GPa.',math:String.raw`G=\frac{200}{2(1.300)}\,\mathrm{GPa}`},
    ],check:'Using the axial gauge length to normalize the width change would give a different ratio without changing either measured displacement.'},
    {title:'Separate rotation and shear',prompt:'A sheet has small in-plane displacements u = 0.002y and v = −0.001x, with coordinates and displacements in the same length unit. Determine axial strains and engineering shear strain.',steps:[
      {text:'The horizontal displacement has no x dependence, and the vertical displacement has no y dependence. Both normal strains vanish to first order.'},
      {text:'The cross derivatives sum to 0.002 − 0.001 = 0.001 rad. The tensor shear component is 0.0005.'},
      {text:'The local rigid rotation is half the difference of the cross derivatives, (−0.001 − 0.002)/2 = −0.0015 rad. Rotation and shear can coexist.'},
    ],check:'Changing the second coefficient to −0.002 would give zero first-order shear despite nonzero displacement at many points.'},
    {
      title:"Which modulus predicts the next small load?",
      prompt:"A uniform 100 mm pad of original area 500 mm² is tested in uniaxial tension with free sides. Its reversible law in engineering measures is σ = 1000ε + 2,000,000ε³ in MPa for 0 ≤ ε ≤ 0.012. At strain 0.010 estimate the extra force for another 0.010 mm extension. Find the energy stored up to strain 0.010 and test the triangular area approximation.",
      steps:[
        {text:"The current stress is 12 MPa. The secant from zero measures the whole loading path with one slope. The next increment depends on the local tangent.",math:"E_s=\\sigma/\\varepsilon=1200\\ \\mathrm{MPa},\\qquad E_t=1000+6{,}000{,}000\\varepsilon^2=1600\\ \\mathrm{MPa}"},
        {text:"The extra extension corresponds to strain 0.0001. Use the tangent for a first-order prediction and multiply the engineering stress increment by the original area.",math:"\\Delta F\\simeq 500(1600)(0.0001)=80\\ \\mathrm N"},
        {text:"Integrate the stress against strain. The area is work per original volume. Reversibility lets the pad return it on unloading.",math:"u=\\left[500\\varepsilon^2+500{,}000\\varepsilon^4\\right]_0^{0.010}=0.055\\ \\mathrm{N/mm^2}"},
        {text:"The original volume is 50,000 mm³, so the pad stores 2750 N·mm or 2.75 J. A triangle using the final stress gives 3.00 J. The straight chord lies above this upward-curving loading law."},
      ],
      check:"Substituting strain 0.0101 in the full law gives a force increase of 80.301 N. The tangent estimate is close. The secant would predict only 60 N.",
    },
  ],
  practice:[
    reported({kind:'number',label:'Axial strain',unit:'με',value:600,abs:0.1,
      prompt:'Two gauge marks initially 75.0 mm apart separate by another 0.0450 mm. Find the engineering strain in microstrain.',
      hint:'First form the dimensionless ratio using the same length unit. Convert to millionths.',
      slips:[{value:60,feedback:'Check the conversion to millionths. One percent is 10000 microstrain.'}],
      solution:[
        {text:'Divide 0.0450 by 75.0 to obtain 0.000600.'},
        {text:'Multiplying by one million gives +600 microstrain.'},
      ],check:'The same change is 0.0600%. The two units count the same strain on different scales.'},'length ratio'),
    {kind:'number',label:'Poisson’s ratio',unit:'',value:.28,abs:.001,
      prompt:'A uniaxial tensile test with free sides gives +750 microstrain along the load and −210 microstrain transversely, both elastic. Estimate Poisson’s ratio.',
      hint:'Use lateral strain over longitudinal strain and include the conventional minus sign.',
      slips:[{value:-.28,feedback:'The measured strain ratio is negative. The conventional definition includes a leading minus sign.'}],
      solution:[
        {text:'Both readings have the same strain unit, which cancels.'},
        {text:'The negative ratio of −210 to +750 gives ν = 0.280.'},
      ],check:'A positive ratio here means contraction accompanies axial tension.'},
    {kind:'choice',prompt:'Two tensile specimens have identical material and cross section but one has twice the free gauge length. Compare their elastic force versus extension slopes using ideal fixtures.',
      options:[
        {text:'The longer specimen has twice the slope.',feedback:'For a given strain the longer gauge extends farther while carrying the same force.'},
        {text:'The longer specimen has the same slope.',feedback:'The material slopes match on stress versus strain axes. Force versus extension still depends on gauge length.'},
        {text:'The longer specimen has half the slope.',feedback:'The elastic stiffness is EA/L, so doubling length halves the force per unit extension.'},
      ],correct:2,hint:'Replace stress with force divided by area and strain with extension divided by initial length.',
      solution:[
        {text:'From F/A = EΔL/L the force slope with respect to extension is EA/L.'},
        {text:'With identical E and A, doubling L halves the slope. Converting both tests to stress and strain recovers the common material modulus.'},
      ],check:'At the same force the longer specimen extends twice as much.'},
    {kind:'number',label:'Residual strain',unit:'%',value:.18,abs:.001,
      prompt:'A coupon reaches 0.300% engineering strain at 240 MPa. It unloads linearly to zero stress with slope 200 GPa. Find the strain remaining in percent, assuming no later recovery.',
      hint:'Convert the modulus to MPa before dividing stress by slope. Convert the recoverable strain to percent before subtracting.',
      slips:[{value:.12,feedback:'This is the part recovered. Subtract it from the peak to find the remainder.'}],
      solution:[
        {text:'The elastic return is 240/200000 = 0.00120, or 0.120%.'},
        {text:'The remaining strain is 0.300% − 0.120% = 0.180%.'},
      ],check:'An initial 100 mm gauge would retain 0.180 mm extension at zero stress under this model.'},
  ],
  assignment:{
    title:'Separate frame compliance from specimen extension',
    brief:'A specimen has initial gauge length 50.0 mm, cross section 80.0 mm² and width 10.0 mm. At applied loads 0, 4, 8 and 12 kN the extensometer gives extensions 0, 0.0125, 0.0250 and 0.1000 mm. Crosshead travel at the same loads is 0, 0.0325, 0.0650 and 0.1600 mm. At 8 kN the width has decreased by 0.00150 mm. Treat the first three points as linear elastic, interpolate subsequent loading linearly and use the initial specimen slope for unloading from 12 kN.',
    deliverables:[
      'Find the true elastic specimen slope in N/mm, E and ν. Estimate the apparent modulus someone would infer from the early crosshead readings alone.',
      'Fit the extra compliance outside the gauge section. Check it against every nonzero load, including the last point.',
      'Predict the residual gauge strain and integrate the measured loading record to estimate gauge work in, work returned and the difference. Explain what the final loading segment alone cannot establish.',
    ],
    review:[
      {text:'At 8 kN the stress is 100 MPa and axial strain is 0.000500. Specimen stiffness is 320000 N/mm and E = 200 GPa. Width strain is −0.000150, giving ν = 0.300. Using the crosshead travel as if it were gauge extension gives a strain of 0.0650/50 = 0.00130 at 8 kN. The apparent modulus 100/0.00130 MPa ≈ 76.92 GPa includes the extra compliance.'},
      {text:'Subtract the extensometer from the crosshead. The extra movement is 0.0200, 0.0400 and 0.0600 mm, respectively. A constant compliance of 0.00500 mm/kN fits all three points.'},
      {text:'Unloading returns 12000/320000 = 0.0375 mm. The residual extension is 0.0625 mm or 0.125% of gauge length. This uses the stipulated unloading slope.'},
      {text:'One kN·mm equals one joule. The gauge loading area is 4(0.0250) + 10(0.0750) = 0.850 J. The unloading triangle returns 6(0.0375) = 0.225 J, leaving 0.625 J unrecovered. The final loading slope alone could not prove permanent set or assign the unrecovered work entirely to heat.'},
    ],
  },
  readings:[
    {title:'University of Illinois, strain measurement',url:'https://mechref.engr.illinois.edu/sol/strain.html',lookFor:'Compare strains measured over a finite gauge with local displacement gradients.'},
    {title:'MIT 3.11, stress–strain curves',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_ss/',lookFor:'Trace how axis choices and unloading assumptions affect the interpretation of a tensile curve.'},
    {title:'MIT 3.11, constitutive relations',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_const/',lookFor:'Look for the assumptions connecting longitudinal and shear moduli.'},
  ],
} satisfies Week
