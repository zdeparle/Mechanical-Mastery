import figures from '../figures/fea/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Convergence, recovery and singular stress',
  question:'Displacement has settled to four figures while a local peak rises on every mesh. How should an analyst decide what to report?',
  goals:['Estimate observed convergence order and an asymptotic limit when justified.','Separate element sampling and averaging from actual spatial accuracy.','Distinguish a resolved concentration from a possible singular stress with a testable physical model.'],
  needs:['Logarithms and ratios','Interpolation and stress recovery','Loads and stresses near geometric details'],
  workshop:'12-04',
  sections:[
    {title:'Keep the quantity and model fixed',steps:[
        {text:'Define a scalar output Q and its extraction rule before refinement. A displacement at a physical coordinate, a section resultant, an unaveraged component at a specified distance and the largest displayed equivalent stress are different outputs. Select the one tied to the design decision.'},
        {text:'Use at least three systematically refined meshes and hold the load footprint, support conditions, geometry and element formulation fixed. A new contact width or a new fillet radius changes the physical model. Test that change separately from discretization.'},
        {text:'Let h decrease by a constant factor r greater than one on each level. If a dominant power-law error Chᵖ describes the sequence, the ratio of successive differences estimates p. Use the signed differences to check whether the assumed monotone regime is plausible.',math:String.raw`Q_h=Q_*+Ch^p,\qquad p\approx\frac{\ln[(Q_c-Q_m)/(Q_m-Q_f)]}{\ln r}`},
        {text:'A positive stable order allows a conditional extrapolation. A reversal of sign, a vanishing difference or an erratic order requires more evidence. The difference between the extrapolate and fine value is an estimate under a model of error.',math:String.raw`Q_*\approx Q_f+\frac{Q_f-Q_m}{r^p-1}`},
      ]},
    {title:'Inspect how a stress became a reported number',steps:[
        {text:'In displacement elements, strain follows from a derivative. Stress is often computed at integration points and then extrapolated or averaged for nodal reporting. Adjacent elements sharing an exact displacement can return different stresses at a common node.'},
        {text:'Averaging can smooth a visible jump while leaving an inaccurate field. Compare averaged and unaveraged results with the same component, coordinate basis and location. A jump across different materials may be physically legitimate even with continuous traction.'},
        {text:'Taking equivalent stress before averaging gives a different result from computing it after averaging the tensor. Equal tensile and compressive uniaxial stresses can average to a zero tensor while both have positive equivalent stress.'},
      ]},
    {title:'Test the source of a growing maximum',steps:[
        {text:'A round hole under smooth remote loading can have a finite elastic concentration. For an infinite sheet with a traction-free circular hole in uniform uniaxial tension, the largest boundary hoop stress is three times the remote stress. A finite-width plate, contact-loaded hole or nearby edge changes that factor.'},
        {text:'A mathematical point force in a two-dimensional continuum or an ideal sharp reentrant corner can instead produce a singular field. As sampling points move closer to the singularity, a peak can increase even when displacement away from the feature converges.'},
        {text:'Compare a fixed physical offset, section force and local peak across meshes. If a real load patch or radius is known, model it and repeat the study. Never silently discard an inconvenient peak. A real crack or sharp notch may require a fracture or fatigue quantity with a physical basis.'},
      ]},
  ],
  worked:[
    {title:'Estimate a displacement limit',prompt:'For h = 8, 4 and 2 mm a fixture displacement is 0.480, 0.510 and 0.5175 mm. Assume one leading error power and systematic refinement. Estimate p and the limiting value.',
      steps:[
        {text:'The changes are +0.030 and +0.0075 mm. Their ratio is 4, so p = ln(4)/ln(2) = 2.'},
        {text:'The fine estimate needs an additional 0.0075/(4 − 1) = 0.0025 mm. Extrapolated displacement is 0.5200 mm.'},
        {text:'The result lies on the opposite side of a hypothetical 0.519 mm limit from the last mesh. Resolve the discrepancy with a further refinement and review of modeling uncertainties.'},
        {text:'For a different fixture, the displacements in mm at successive halvings of mesh size are 0.250, 0.280 and 0.295. Predict the order and the limit before running the calculation.',program:{source:String.raw`from math import log2
a, b, c = 0.25, 0.28, 0.295
p = log2((a-b)/(b-c))
limit = c + (c-b)/(2**p - 1)
print(round(p, 2), round(limit, 3))`,output:'1.0 0.31',explain:'Each successive change halves. The inferred order is one, so the remaining correction equals the last increase.'}},
      ],check:'For the original fixture, a 1 mm mesh should produce about 0.519375 mm if that single error power continues to dominate.'},
    {title:'Investigate a growing local maximum',prompt:'A continuum model with a point force reports nearby stress maxima 80, 113 and 160 MPa as element size halves twice. A component 5 mm away gives 49.0, 50.0 and 50.2 MPa. What can be inferred?',
      steps:[
        {text:'The maximum increments increase from 33 to 47 MPa. They do not support extrapolation to a finite value with positive p under the assumed model.'},
        {text:'At a fixed offset the increments instead fall from 1.0 to 0.2 MPa. At the offset the change ratio is 1.0/0.2 = 5. The estimated remaining increase is 0.2/(5 − 1) = 0.05 MPa, suggesting a limit near 50.25 MPa if the trend persists.'},
        {text:'The point force is a candidate singular idealization. Recover the resultant and obtain the actual force distribution or a defensible contact model before assessing local strength.'},
      ],check:'The offset trend is evidence about that particular location. It does not establish the admissibility of the actual loaded surface.'},
    {
      title:"Should the stress jump at a bonded seam be smoothed?",
      prompt:"A plane-stress mesh joins two isotropic sheets along a straight bond. Its unit normal is (0.6,0.8) and tangent is (−0.8,0.6). On the two sides the unaveraged triples (σₓ,σᵧ,τₓᵧ) in MPa are A = (100,50,0) and B = (151.2,78.8,−38.4). Both have ν = 0.25, with E of 65 and 145 GPa respectively. Check traction and tangential strain compatibility. Does either side exceed a 140 MPa tangential normal-stress ceiling?",
      steps:[
        {text:"Use the same normal n on both sides when comparing traction. Multiplying each symmetric stress matrix by n gives the same vector. The opposing physical faces therefore balance.",math:"\\sigma_A n=\\sigma_B n=(60,40)\\ \\mathrm{MPa},\\qquad \\sigma_{nn}=n^{\\mathsf T}\\sigma n=68\\ \\mathrm{MPa}"},
        {text:"The normal stress along the tangent t can differ. Project each tensor onto t, or subtract the common normal stress from its trace.",math:"\\sigma_{tt,A}=150-68=82\\ \\mathrm{MPa},\\qquad \\sigma_{tt,B}=230-68=162\\ \\mathrm{MPa}"},
        {text:"The seam must stretch equally on both sides. In plane stress the two stress states and different elastic moduli give the same tangential strain. The jump is compatible with the bond.",math:"\\varepsilon_{tt}=\\frac{\\sigma_{tt}-\\nu\\sigma_{nn}}{E},\\qquad\\frac{82-17}{65000}=\\frac{162-17}{145000}=0.00100"},
        {text:"Side B exceeds the specified ceiling. Equal averaging would display 122 MPa, concealing that local result. Preserve each material’s value in the review."},
      ],
      check:"The stress difference is 80 times the outer product of the tangent with itself, in MPa. Multiplying that difference by the normal gives zero because the two directions are orthogonal.",
    },
  ],
  practice:[
    {kind:'number',label:'Observed order',unit:'',value:1.5849625,abs:0.002,slips:[
        {value:3,feedback:'This is the change ratio. Convert it to an exponent for the specified refinement factor.'},
      ],prompt:'On meshes with successive halving of size, an output is 8.0, 8.9 and 9.2 mm. Estimate the observed order under a single leading error term.',hint:'Find the ratio of the two changes, then ask which power of two gives that ratio.',
      solution:[
        {text:'The two increases are 0.9 and 0.3 mm, with ratio 3.'},
        {text:'The order is ln(3)/ln(2) ≈ 1.585.'},
      ],check:'The observed exponent need not equal an integer, especially before asymptotic behavior is established.'},
    {kind:'number',label:'Extrapolated displacement',unit:'mm',value:1.008,abs:0.0002,slips:[
        {value:1.032,feedback:'Adding the whole last change assumes a different rate of error reduction.'},
      ],prompt:'A scalar displacement is 0.960 mm on the medium mesh and 0.996 mm on the fine mesh. Assume r = 2 and p = 2 from a separate convergence study. Estimate the limiting value.',hint:'Divide the observed difference by r raised to p minus one before correcting the fine result.',
      solution:[
        {text:'The last change is +0.036 mm. The remaining correction is +0.036/3 = 0.012 mm.'},
        {text:'The extrapolate is 0.996 + 0.012 = 1.008 mm.'},
      ],check:'The medium and fine errors relative to this limit are −0.048 and −0.012 mm. Their magnitudes differ by four.'},
    {kind:'choice',correct:1,options:[
        {text:'Choose the coarsest mesh whose peak is below the allowable.',feedback:'That selects the result using the desired decision without establishing accuracy.'},
        {text:'Refine models at the measured bounds on corner radius.',feedback:'Resolving the real feature tests whether a finite local value can be established.'},
        {text:'Average stresses from elements touching the sharp corner.',feedback:'Averaging over a changing patch cannot establish whether the physical radius gives a finite peak.'},
      ],prompt:'A local stress rises with refinement at a sharp modeled corner. Values a fixed 2 mm away are stable. Which next action best distinguishes physical concentration from an idealization artifact?',hint:'Investigate the actual geometry and the point at which the quantity is evaluated.',
      solution:[
        {text:'Stable offset stress suggests the problematic region is local. It does not by itself diagnose the cause.'},
        {text:'Changing a physical radius and changing element size are two independent experiments. Keep the radius fixed within each study.'},
      ],check:'If the sharp feature is a true crack, a fracture parameter may be more meaningful than a peak continuum stress.'},
    {kind:'number',label:'Classical hole stress',unit:'MPa',value:105,abs:0.03,slips:[
        {value:35,feedback:'The remote stress is the baseline. The hole redistributes the boundary stress.'},
      ],prompt:'Use the infinite elastic sheet benchmark with a traction-free circular hole under 35 MPa remote uniaxial tension. What is the largest boundary hoop stress?',hint:'Use the reference factor for remote gross-section tension.',
      solution:[
        {text:'The stated infinite-sheet concentration factor is three.'},
        {text:'The maximum boundary hoop stress is 3(35) = 105 MPa.'},
      ],check:'A bearing-loaded pin hole does not satisfy the traction-free boundary assumption and needs a new reference.'},
  ],
  assignment:{title:'Review a refinement claim before a release decision',brief:'On meshes of size 4, 2, 1 and 0.5 mm a model reports deflections of 0.720, 0.780, 0.795 and 0.79875 mm. A sharp restraint peak is 152, 195, 251 and 327 MPa. Stress at a fixed 6 mm offset is 76, 82, 83.5 and 83.875 MPa. A report claims a 0.800 mm displacement limit and 210 MPa local stress limit are both met because the second mesh passes.',
    deliverables:['Estimate orders and limits using both consecutive three-mesh windows for displacement and offset stress.','Write a review of the peak trend and identify which claims the sequence supports.','Propose a follow-up geometry or loading model and a decision rule for the narrow displacement reserve.'],
    review:[
        {text:'Both windows give p = 2 for displacement and offset stress. Extrapolates are 0.800 mm and 84 MPa. The displacement approaches the limit without a demonstrated reserve.'},
        {text:'At h = 0.25 mm the assumed displacement law predicts 0.7996875 mm. Agreement at that point would support the discretization estimate while leaving input and model error unresolved.'},
        {text:'Peak increments are 43, 56 and 76 MPa, incompatible with the positive-order model of convergence to a finite value. The second-mesh pass cannot support the stress claim.'},
        {text:'Represent the physical support footprint, contact and actual edge geometry. Verify force transfer and refine around the revised feature. For an inclusive limit, use a predeclared rule such as requiring the displacement estimate plus a justified upper allowance for all remaining errors to be at most 0.800 mm. At the current extrapolate any positive allowance leaves the claim unresolved.'},
      ]},
  readings:[
    {title:'NASA Glenn Research Center, spatial convergence',url:'https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html',lookFor:'Identify the assumptions required by the observed-order and extrapolation formulas.'},
    {title:'COMSOL, singularities and stress concentrations',url:'https://www.comsol.com/blogs/singularities-in-finite-element-models-dealing-with-red-spots',lookFor:'Distinguish a possible singular field from a finite physical concentration.'},
    {title:'Abaqus benchmark, circular hole under uniaxial tension',url:'https://ceae-server.colorado.edu/v2016/books/bmk/ch01s18ach131.html',lookFor:'Check the loading and geometric assumptions of a circular-hole reference problem.'},
  ],
} satisfies Week
