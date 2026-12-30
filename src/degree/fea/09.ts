import figures from '../figures/fea/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Mapped quadrilaterals and integration',
  question:'How can a four-node element pass a center check while part of its mapping folds over or a deformation costs no energy?',
  goals:['Map coordinates and gradients between a reference square and a physical element.','Apply tensor-product quadrature and check its exactness.','Recognize inverted mappings, underintegration modes and parasitic shear.'],
  needs:['Chain rule and two-by-two determinants','Polynomial quadrature','Plane strain-displacement matrices'],
  onPaper: {
    after: 'Tell excess stiffness from a missing constraint',
    title: 'The energy of a square element',
    ask: 'How much strain energy does center-only integration miss? A four-node square maps x = 20ξ and y = 20η in mm from −1 ≤ ξ, η ≤ 1. Thickness is 1 mm. In small-strain plane stress, use E = 2000 MPa and ν = 0. Prescribe the bilinear displacement field u = 0, v = 0.020ξη mm. Use no stabilization.',
    steps: [
      {
        text: 'Divide each parent-coordinate derivative by 20 mm to obtain a physical gradient. The shear component here is engineering shear.',
        math: '\\begin{aligned}\\varepsilon_x&=0,\\qquad \\varepsilon_y=0.001\\xi\\\\\\gamma_{xy}&=0.001\\eta\\end{aligned}',
      },
      {
        text: 'At the center both varying strains vanish. At every two-by-two Gauss location their squares are 10⁻⁶/3. With ν = 0, the shear modulus is E/2.',
        math: '\\begin{aligned}w&=\\tfrac12(E\\varepsilon_y^2+G\\gamma_{xy}^2)\\\\&=0.0005\\ \\mathrm{N/mm^2}\\end{aligned}',
      },
      {
        text: 'The four weights are one and the Jacobian determinant is 400 mm². One central sample misses all of the energy.',
        math: 'U=4(400)(1)(0.0005)=0.8\\ \\mathrm{N\\,mm}',
      },
    ],
    verify:
      'The area averages of ξ² and η² on this square are both 1/3, so exact integration gives the same 0.8 N·mm. The element geometry is regular. The missing energy comes from where the strains were sampled.',
  },
  sections:[
    {title:'Use the same weights for shape and displacement',steps:[
        {text:'Number the corners of a reference square counterclockwise from (−1,−1). Let ξᵢ and ηᵢ be their signed coordinates. Each bilinear shape function equals one at its own corner and zero at the other three. The isoparametric construction uses those weights for geometry and for field interpolation.',math:String.raw`N_i=\tfrac14(1+\xi_i\xi)(1+\eta_i\eta),\qquad x=\sum_i N_ix_i,\qquad u=\sum_i N_i u_i`},
        {text:'The rules for y and v are identical. A distorted physical quadrilateral can still reproduce any affine displacement in physical x and y because the coordinate and field maps share the same basis.'},
        {text:'Let J have physical-coordinate rows and reference-coordinate columns. The gradient as a column transforms by the inverse transpose. The signed determinant measures local area scaling.',math:String.raw`J=\frac{\partial(x,y)}{\partial(\xi,\eta)},\qquad \nabla_{x,y}N_i=J^{-T}\nabla_{\xi,\eta}N_i,\qquad dA=\det J\,d\xi\,d\eta`},
        {text:'Use a positive, one-to-one mapping. A zero determinant prevents gradient recovery and a sign change indicates folding. For a straight-sided bilinear quadrilateral, write the position vector as a + bξ + cη + dξη. The two columns of J are b + dη and c + dξ. Their determinant is affine because the potential ξη term contains the determinant of two identical d columns, which is zero. Checking its four corner values reveals the extreme signs. Also check connectivity and the physical boundary.'},
      ]},
    {title:'Which inverse transforms the shape gradient?',steps:[
      {text:'Let x = 4ξ + η and y = 2ξ + 3η in millimeters. For the upper-right reference node use N = (1 + ξ)(1 + η)/4. At the center both reference derivatives are 1/4.'},
      {text:'A small step in ξ moves the physical point along (4, 2) mm per unit step. A step in η moves along (1, 3) mm. The physical gradient must return the correct directional change along each column of J.',
        math:'4N_{,x}+2N_{,y}=\\tfrac14,\\qquad N_{,x}+3N_{,y}=\\tfrac14'},
      {text:'Solve to obtain (0.025, 0.075) per millimeter. These two equations are the rows of J transposed acting on a column gradient.'},
      {text:'Using the plain inverse on that column would instead give (0.050, 0.050) per millimeter. Testing the ξ step then gives 0.30 instead of 0.25. An area check would still pass because transposition leaves the determinant unchanged.'}
    ]},
    {title:'Choose enough integration points',steps:[
        {text:'The stiffness integrand includes physical derivatives, the material law, thickness and the determinant. For a rectangle or parallelogram the map is affine and a two-by-two Gauss rule integrates the constant-property bilinear element stiffness exactly. For general distorted quadrilaterals the inverse Jacobian can make the integrand rational.'},
        {text:'On the interval from −1 to 1, a two-point Gauss rule uses positions ±1/√3 with unit weights. The tensor product of two such rules uses four samples and integrates a polynomial through degree three in each separate coordinate.',math:String.raw`\int_{-1}^1\int_{-1}^1 f(\xi,\eta)\,d\xi\,d\eta\ \approx\ \sum_{i=1}^2\sum_{j=1}^2 f(\xi_i,\eta_j)`},
        {text:'Predict the integral of a squared gradient-like term. In the code, the coefficient multiplying y² is three. Compare the result with a single center sample of weight four.',program:{source:String.raw`a = 1 / 3**0.5
q = [-a, a]
v = sum(x*x + 3*y*y for x in q for y in q)
print(round(v, 3))`,output:'5.333',explain:'Each sample contributes four thirds. The tensor-product rule captures both quadratic terms missed by the center.'}},
      ]},
    {title:'Tell excess stiffness from a missing constraint',steps:[
        {text:'At one center point the planar strain operator can measure at most three independent strain combinations for eight displacements. A free nondegenerate element should have three rigid motions. With one unstabilized point it has at least two additional zero-energy patterns, often called hourglass modes.'},
        {text:'For instance, assigning horizontal displacements proportional to ξη gives alternating nodal signs. Both derivatives vanish at the center despite nonzero deformation elsewhere. A center-only energy calculation misses it.'},
        {text:'An exactly integrated bilinear quadrilateral can instead be too stiff in bending. For example, the field u = −κxy and v = κx²/2 has axial strain −κy and zero shear. On an axis-aligned rectangle the bilinear space can reproduce u, but it cannot supply the quadratic v whose derivative cancels u,y. The remaining shear introduces spurious energy. Investigate element formulation, order and aspect ratio before weakening integration. A verified stabilization scheme requires its own energy and convergence checks.'},
      ]},
  ],
  worked:[
    {title:'Transform a corner gradient',prompt:'A rectangular element spans x = 0 to 8 mm and y = 0 to 4 mm. Find the physical gradient of the lower-left shape at the center and the Jacobian determinant.',
      steps:[
        {text:'The map is x = 4(1 + ξ) and y = 2(1 + η). The Jacobian diagonal is 4 and 2 mm, giving determinant 8 mm².'},
        {text:'At the center both reference derivatives of the first shape are −1/4.'},
        {text:'Apply the inverse transpose to obtain (−1/16, −1/8) per mm. The shorter side has the larger gradient magnitude.'},
      ],check:'The reference area is 4. Multiplying by 8 mm² gives the correct 32 mm² physical area.'},
    {title:'Catch an invalid corner',prompt:'A candidate mapping in mm is x = (1 + ξ)(2 − 2.2η) and y = 1 + η. A check at the center and all four two-point Gauss locations reports positive determinants. Is the mapping usable?',
      steps:[
        {text:'The Jacobian is triangular with determinant 2 − 2.2η in mm².'},
        {text:'At η = 1/√3 the determinant is about 0.730 mm², still positive. At η = 1 it falls to −0.2 mm².'},
        {text:'The mapping collapses along η = 2/2.2 and reverses orientation above that line. Reject this element and repair its geometry.'},
      ],check:'Taking the absolute value of the determinant would conceal the sign change and leave the folded geometry unresolved.'},
    {
      title:"How accurate is four-point integration on a tapered panel?",
      prompt:"A bilinear element maps −1 ≤ ξ,η ≤ 1 to x = 20ξ(1 + η/2) and y = 10η in mm. Prescribe u = 0.020ξ mm and v = 0. Thickness is 2 mm, E = 100 GPa and ν = 0 in plane stress. Compare its strain energy from a two-by-two Gauss rule with the exact integral of this same displacement field. Does the integration error stay within 0.5%?",
      steps:[
        {text:"Write a = 1 + η/2, which stays positive. Along a fixed y, ξ changes at rate 1/(20a) per mm of x. At fixed nonzero x, the magnitude of ξ decreases toward larger y. Use this change in ξ to recover the shear term.",math:"\\det J=200a\\ \\mathrm{mm^2},\\qquad\\varepsilon_x=\\frac{0.001}{a},\\qquad\\gamma_{xy}=-\\frac{0.001\\xi}{a}"},
        {text:"With ν = 0 the shear modulus is E/2. Multiply half of Eεₓ² + Gγₓᵧ² by thickness and the area factor. A reciprocal factor remains.",math:"U=20\\int_{-1}^{1}(1+\\xi^2/2)\\,d\\xi\\int_{-1}^{1}\\frac{d\\eta}{1+\\eta/2}=20\\,\\frac73(2\\ln3)\\approx102.537\\ \\mathrm{N\\,mm}"},
        {text:"The two-point rule integrates the ξ polynomial exactly. Evaluating the reciprocal at η = ±1/√3 with unit weights gives 24/11. The resulting energy is 101.818 N·mm, about 0.701% low. The integration misses the target."},
      ],
      check:"With the taper removed, x = 20ξ and the y derivative of u vanishes. The resulting constant energy density integrates to 80 N·mm even with one center point. Exactness on a rectangle does not settle the tapered case.",
    },
  ],
  practice:[
    {kind:'number',label:'Jacobian determinant',unit:'mm²',value:15,abs:0.02,slips:[
        {value:60,feedback:'This is physical area. Divide by the reference area to get the local scale.'},
      ],prompt:'An axis-aligned element maps the reference square from −1 to 1 onto a 10 by 6 mm rectangle in counterclockwise order. Find its constant determinant.',hint:'Each physical dimension is spread over two units of reference coordinate.',
      solution:[
        {text:'The two coordinate scale factors are 10/2 = 5 and 6/2 = 3 mm.'},
        {text:'Their product is 15 mm².'},
      ],check:'Integrating over the four square reference units reproduces 60 mm².'},
    {kind:'number',label:'Integral estimate',unit:'',value:2.66666667,abs:0.001,slips:[
        {value:0.6666667,feedback:'That is one point value. The four tensor-product weights each equal one.'},
      ],prompt:'Integrate ξ² + η² on the reference square with the two-by-two Gauss rule. Find the sum of all weighted values.',hint:'Each of the four points has both squared coordinates equal to one third.',
      solution:[
        {text:'Each sample evaluates to 2/3 and has unit weight.'},
        {text:'The four contributions sum to 4(2/3) = 8/3 ≈ 2.6667.'},
      ],check:'Direct polynomial integration gives the same result. A center sample alone would give zero.'},
    {kind:'choice',correct:2,options:[
        {text:'The plane element has five rigid motions.',feedback:'Two translations and one rotation span the planar rigid motions.'},
        {text:'The five modes prove the element has negative elastic modulus.',feedback:'A rank deficiency can occur even with a positive definite material matrix.'},
        {text:'Two missed deformation modes plus three rigid motions.',feedback:'Three measured strain components can constrain at most three of eight motions.'},
      ],prompt:'A free four-node plane quadrilateral with eight translation coordinates uses one integration point and no stabilization. Its stiffness has five zero eigenvalues. What do they represent for a regular element?',hint:'Count in-plane rigid motions and compare that count with the strain rank at one sample.',
      solution:[
        {text:'The free element has eight nodal components and rank at most three with this rule.'},
        {text:'Five zero-energy patterns include the three physical rigid motions and two additional mechanisms in the usual nondegenerate case.'},
      ],check:'Test an alternating nodal displacement and compare the strain away from the integration point.'},
    {kind:'number',label:'Minimum determinant',unit:'mm²',value:1,abs:0.01,slips:[
        {value:6,feedback:'This is the center value. The minimum lies at a corner.'},
      ],prompt:'The signed Jacobian determinant of a bilinear quadrilateral is 6 + 2ξ − 3η in mm². Find its minimum on the reference square.',hint:'Use the endpoint of each coordinate that makes its own term smallest.',
      solution:[
        {text:'Choose ξ = −1 to obtain −2 from the first variable and η = +1 to obtain −3 from the second.'},
        {text:'The minimum is 6 − 2 − 3 = 1 mm².'},
      ],check:'The opposite corner gives 11 mm². Although both are positive, the variation warrants a distortion review.'},
  ],
  assignment:{title:'Audit quadrature on a tapered patch',brief:'A tapered quadrilateral is described by x = (1 + ξ)(3 + η) mm and y = 2(1 + η) mm on the reference square. The thickness is 2 mm. Prescribe u = 0.001x and v = 0. Evaluate a second trial field u = 0.01ξη mm and v = 0 separately.',
    deliverables:['Find the physical vertices, determinant range and area. Compare one-point and two-by-two area integration.','Show that the first field is represented exactly. With E = 96 GPa and ν = 0.20 in plane stress, compute its total strain energy.','For the second field compare the center strain with the strain at (ξ,η) = (0,1). Explain why an exact area calculation can coexist with zero calculated deformation energy.'],
    review:[
        {text:'Vertices are (0,0), (4,0), (8,4) and (0,4) mm. The determinant 2(3 + η) ranges from 4 to 8 mm². Both rules recover the trapezoid area of 24 mm².'},
        {text:'Coordinate interpolation reproduces u = 0.001x. The strain vector is (0.001,0,0), giving σₓ = 100 MPa and energy 0.5(100)(0.001)(24)(2) = 2.4 N·mm.'},
        {text:'For the second trial both reference derivatives vanish at the center. At (0,1) they are (0.01,0) mm. Here x,ξ = 4 mm, x,η = 1 mm, y,ξ = 0 and y,η = 2 mm. The chain rule gives 4u,x = 0.01 and u,x + 2u,y = 0 after dividing by 1 mm. Therefore u,x = 0.0025 and u,y = −0.00125.'},
        {text:'The center rule gives zero energy for that mode while a neighborhood away from the center stores positive energy. Area and stiffness integrate different functions, so checking area alone misses this defect.'},
      ]},
  readings:[
    {title:'University of Alberta, mapped elements and Gauss integration',url:'https://engcourses-uofa.ca/finite-element-analysis/one-and-two-dimensional-isoparametric-elements-and-gauss-integration/',lookFor:'Check the mapping and the inverse Jacobian used to obtain physical derivatives.'},
    {title:'University of Alberta, Gauss integration',url:'https://engcourses-uofa.ca/books/introduction-to-solid-mechanics/finite-element-analysis/one-and-two-dimensional-isoparametric-elements-and-gauss-integration/gauss-integration/',lookFor:'Identify the polynomial degree captured by each quadrature rule and the origin of spurious modes.'},
    {title:'University of Florida EML 4507, isoparametric elements',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter7.pdf',lookFor:'Follow numerical integration of the element stiffness on a reference domain.'},
  ],
} satisfies Week
