import figures from '../figures/fea/03'
import {reported} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Virtual work and the axial element',
  question:'Why can a bar with piecewise constant element stress give accurate motion even though its stress gradient is wrong inside each element?',
  goals:['Move from local equilibrium to a weak statement with boundary work.','Derive stiffness and loading from displacement shape functions.','Recognize which results a two-node bar can reproduce exactly.'],
  needs:['Integration by parts','Axial force and strain','Matrix transposition'],
  workshop:'02-04',
  sections:[
    {title:'Turn a differential balance into virtual work',steps:[
        {text:'Let x increase along a straight bar. Define tensile axial force N = EA u′ and positive line load q acting in the positive x direction. Static equilibrium on a short segment requires N′ + q = 0. Fix the left end and prescribe force P on the right end.'},
        {text:'Multiply by a virtual displacement w that vanishes at the prescribed left end and integrate. Integration by parts transfers a derivative onto w. Before rearranging, the integrated derivative contributes [wN]₀ᴸ − ∫ w′N dx. The left term vanishes because w(0) = 0. The right term is w(L)P because N(L) = P. Moving the negative integral to the other side gives the weak form.',math:String.raw`\int_0^L w' EA u'\,dx=\int_0^L w q\,dx+w(L)P`},
        {text:'The left side is internal virtual work and the right side is external virtual work. The same displacement boundary that prescribes the trial solution forces the corresponding virtual displacement to vanish, even if the prescribed value itself is nonzero.'},
        {text:'This weak form requires first derivatives in the work integral. Continuous piecewise linear displacements can therefore be used even though their slopes can jump across elements. Equilibrium is enforced against the available virtual motions.'},
      ]},
    {title:'Interpolate the field on one element',steps:[
        {text:'On a local interval from zero to length ℓ, the two linear shape functions each equal one at their own node and zero at the other. Their sum is one. This property reproduces any rigid translation without spurious strain.',math:String.raw`N_1=1-\frac{x}{\ell},\quad N_2=\frac{x}{\ell},\qquad u_h=N_1u_1+N_2u_2`},
        {text:'Here N with a subscript denotes a shape function. The constant derivative row B maps nodal displacement to strain. It has inverse-length units.',math:String.raw`B=\begin{bmatrix}-1/\ell&1/\ell\end{bmatrix},\qquad \varepsilon_h=B\mathbf u_e`},
        {text:'Use the same interpolation for virtual displacements. Because their nodal coefficients can vary independently at free degrees of freedom, the work statement supplies the element stiffness matrix and the consistent force vector.',math:String.raw`K_e=\int_0^\ell B^TEAB\,dx,\qquad \mathbf f_e=\int_0^\ell \mathbf N^T q\,dx,\qquad \mathbf N=[N_1\ N_2]`},
        {text:'For constant EA, the stiffness is the spring matrix with rate EA/ℓ. If EA varies along the element, keep it inside the integral. Uniform strain is still a kinematic restriction of this approximation.'},
      ]},
    {title:'Distinguish exact nodal values from exact fields',steps:[
        {text:'For constant EA and no distributed load, the exact displacement of a straight segment under end forces is linear. A two-node element can reproduce that field. A uniform distributed load instead gives a linearly varying force and a quadratic displacement.'},
        {text:'The displacement line through the two exact endpoint values has slope equal to the average exact strain. For a constant-EA element, each test-function derivative is constant. Its internal work depends on the integral of u′, which is just the difference of the two end displacements. A straight interpolant through the exact nodal values gives that same difference. With exact load integration it therefore satisfies the discrete work equations.'},
        {text:'Compute support reactions from the full nodal balance including the distributed load vector. A stress recovered from the first element alone can differ from the exact support stress. Request the quantity needed by the design and check its own error.'},
      ]},
    {title:'How can a displacement field fit both ends and fail equilibrium?',steps:[
      {text:'A uniform bar has L = 250 mm and EA = 3.0 MN. Hold the left end fixed and prescribe d = 0.10 mm at the right, with no line load. Try the curved field below. Any value of a gives the correct end motions.',
        math:'s=x/L,\\qquad u=d[s+as(1-s)]'},
      {text:'Differentiate with respect to x. The factor 1/L comes from the normalized coordinate. On changing variables back into the energy integral, dx supplies one factor of L.',
        math:'U=\\frac{EA d^2}{2L}\\int_0^1[1+a(1-2s)]^2\\,ds=60(1+a^2/3)\\ \\mathrm{N\\,mm}'},
      {text:'At a = 0.6 the energy is 67.2 N·mm. Test a small increase of a. Its virtual displacement is zero at both supports, so the external virtual work vanishes.'},
      {text:'Internal virtual work is the energy derivative times that increment. At a = 0.6 the derivative is 24 N·mm per unit of a. Only a = 0 balances every such variation. That gives constant strain and the lower energy of 60 N·mm.'}
    ]},
  ],
  worked:[
    {title:'Build an element matrix from its derivative row',prompt:'A 150 mm bar element has A = 60 mm² and E = 200000 N/mm². Nodal displacements are 0.020 and 0.050 mm. Find strain, stress and the element holding forces.',
      steps:[
        {text:'The displacement gradient is (0.050 − 0.020)/150 = 0.0002. The common part of the displacement cancels.'},
        {text:'The stress is 200000(0.0002) = 40 MPa. The tensile force is 40(60) = 2400 N.'},
        {text:'Integrating BᵀEAB gives a diagonal coefficient of 80000 N/mm and off-diagonal of −80000 N/mm. Multiplying by the displacement pair gives −2400 and +2400 N.'},
      ],check:'The two ways to find force agree and adding a uniform translation leaves both results unchanged.'},
    {title:'Resolve an apparent reaction discrepancy',prompt:'A 100 mm constant bar with EA = 100000 N is fixed at its left end and free at the right. A uniform positive 2 N/mm load acts along the full length. Compare one linear element with the exact equilibrium solution.',
      steps:[
        {text:'Each nodal load is the integral of one shape function times q, giving 100 N. The free-node stiffness is 1000 N/mm, so tip displacement is 0.100 mm.'},
        {text:'The element force from its strain is 100 N. The left support reaction includes the applied left nodal load, giving −100 − 100 = −200 N.'},
        {text:'Exact section force is 2(100 − x) N, varying from 200 to zero. Integrating N/EA over the bar gives the same 0.100 mm end motion.'},
      ],check:'The constant element force is the average exact force. Mistaking it for the support force would halve the required reaction.'},
    {
      title:"A correct free-end displacement with the wrong load-point motion",
      prompt:"An axial tie of length 400 mm and constant EA = 1.20 MN is fixed at x = 0 and free at the right end. A collar at x = 100 mm applies +1200 N along the tie. Model the entire tie with one linear element and a work-equivalent nodal load. Compare its right-end displacement and stored energy with the exact axial solution. Where would one extra node matter most?",
      steps:[
        {text:"At the collar the displacement interpolates with weights 0.75 and 0.25. Matching virtual work puts 900 N at the fixed end and 300 N at the free end."},
        {text:"The one-element stiffness is 3000 N/mm. The right end moves 0.100 mm, but interpolation places the collar at one quarter of that motion.",math:"u_h(100)=0.0250\\ \\mathrm{mm},\\qquad U_h=\\tfrac12(1200)(0.0250)=15.0\\ \\mathrm{N\\,mm}"},
        {text:"In the actual tie only the first 100 mm carries axial force. The rest translates without stretching. The collar and free end both move 0.100 mm.",math:"U=\\frac{1200^2(100)}{2(1200000)}=60.0\\ \\mathrm{N\\,mm}"},
        {text:"Put a node at the collar. Two linear segments can represent the exact slope change and the corresponding jump in internal force."},
      ],
      check:"In the coarse model the fixed row gives reaction −300 − 900 = −1200 N. Equilibrium and even the remote displacement agree with the exact solution while the energy is four times too small.",
    },
  ],
  practice:[
    reported({kind:'number',label:'Element strain',unit:'με',value:250,abs:0.2,slips:[
        {value:83.333,feedback:'The left end moves toward negative x. This adds to the increase in length.'},
      ],prompt:'The two endpoints of a 240 mm linear bar have signed displacements −0.020 and +0.040 mm in increasing x order. Find strain in microstrain.',hint:'Subtract the left displacement including its sign.',
      solution:[
        {text:'The relative displacement is 0.040 − (−0.020) = 0.060 mm.'},
        {text:'Strain is 0.060/240 = 0.00025, or 250 microstrain.'},
      ],check:'Moving both ends +1 mm would leave the same strain.'},'length ratio'),
    {kind:'choice',correct:1,options:[
        {text:'0.30 mm, equal to the actual displacement.',feedback:'An added nonzero variation would change the prescribed value.'},
        {text:'Zero for a fixed prescribed value.',feedback:'All admissible variations leave prescribed motion unchanged.'},
        {text:'A free value at the reaction node.',feedback:'Uncertainty about a reaction does not make the displacement free to vary.'},
      ],prompt:'A trial displacement must equal 0.30 mm at a prescribed node. What value must an admissible virtual displacement take there?',hint:'Imagine adding a small multiple of the virtual motion without changing the imposed boundary value.',
      solution:[
        {text:'Two admissible trial fields have the same displacement at the prescribed node.'},
        {text:'Their difference is zero there. This is the essential condition on the test field.'},
      ],check:'The reaction can be recovered after solving from the original constrained row.'},
    {kind:'number',label:'Off-diagonal stiffness',unit:'N/mm',value:-15000,abs:1,slips:[
        {value:15000,feedback:'This is the diagonal coefficient. One positive and one negative derivative enter the off-diagonal term.'},
      ],prompt:'Find the signed off-diagonal term in the stiffness of a 200 mm two-node bar with E = 75000 MPa and A = 40 mm².',hint:'The two shape derivatives have opposite signs.',
      solution:[
        {text:'The product of the two derivatives is −1/200² in inverse square millimetres.'},
        {text:'Multiplying by EA and integrating over 200 mm gives −75000(40)/200 = −15000 N/mm.'},
      ],check:'Adding the matching diagonal coefficient gives zero under a unit rigid translation.'},
    {kind:'number',label:'Tip displacement',unit:'mm',value:0.36,abs:0.001,slips:[
        {value:0.54,feedback:'The whole distributed force was placed at the tip. The left shape function also receives a share.'},
      ],prompt:'A 300 mm uniform bar with EA = 500000 N is fixed at the left. The right end carries +300 N and a uniform positive line load of 2 N/mm acts throughout. Find the tip displacement with one linear element and consistent loading.',hint:'At the free node include both the end force and its share of the line load.',
      solution:[
        {text:'The free-node load is 300 + 2(300)/2 = 600 N.'},
        {text:'The displacement is 600(300)/500000 = 0.360 mm.'},
      ],check:'The exact section force varies from 900 to 300 N. Its 600 N average gives the same extension.'},
  ],
  assignment:{title:'Refine for strain after the displacement has converged',brief:'A uniform 400 mm bar has EA = 800000 N and A = 8 mm². Fix the left end and apply a constant positive 4 N/mm line load with the right end traction free. Compare meshes of one, two and four equal linear elements, using consistent loads.',
    deliverables:['Find exact N(x), end displacement and stress at the fixed end.','For each mesh calculate the free-end displacement, support reaction and first-element stress.','Find the fewest equal elements giving at most 2% error when the first-element stress is used as a support estimate. Explain one better way to estimate support stress here.'],
    review:[
        {text:'Equilibrium gives N(x) = 4(400 − x) N with x in mm. End motion is 4(400²)/(2 × 800000) = 0.400 mm. Fixed-end stress is 1600/8 = 200 MPa.'},
        {text:'The meshes all give the same 0.400 mm tip and −1600 N reaction. Their first-element stresses equal the exact average over the first element, giving 100, 150 and 175 MPa.'},
        {text:'For n equal elements the midpoint of the first lies at x = 200/n mm. The linear stress there equals its element average, 200 − 100/n MPa. The fractional shortfall is (100/n)/200 = 1/(2n). At least 25 elements are needed for 2% or less by that particular estimator.'},
        {text:'In this axial benchmark the reaction magnitude divided by the known area gives the support section stress directly. That shortcut would not resolve a local three-dimensional attachment stress.'},
      ]},
  readings:[
    {title:'MIT 2.092, virtual work',url:'https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec04/',lookFor:'Identify the boundary work and restrictions on virtual motion.'},
    {title:'University of Florida EML 4507, weighted residual and energy methods',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter2.pdf',lookFor:'Recover the derivative transfer and the displacement interpolation in one dimension.'},
    {title:'MIT 2.092, finite element formulation',url:'https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec05/',lookFor:'Follow the passage from element contributions to assembled equations.'},
  ],
} satisfies Week
