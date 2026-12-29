import figures from '../figures/fea/08'
import {reported} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Constant-strain triangles and patch tests',
  question:'How can three straight edges reproduce an exact strain field, and why can an assembly of such triangles still bend too stiffly?',
  goals:['Build triangle shape functions from signed area and nodal coordinates.','Recover constant strain and verify an element stiffness entry.','Design a patch test that exercises interior equilibrium as well as interpolation.'],
  needs:['Area of a triangle from coordinates','Plane stress constitutive law','Matrix products and spatial derivatives'],
  sections:[
    {title:'Build the linear triangle',steps:[
        {text:'Order three noncollinear nodes counterclockwise and assign two translations per node. An affine scalar field a + bx + cy has three coefficients. Matching three nodal values uniquely determines them. Apply the same construction independently to each displacement component.'},
        {text:'The signed double area is the determinant of two edge vectors. A negative value means the chosen ordering is reversed. For the stated element convention reorder nodes and their connectivity consistently. A vanishing determinant means the interpolation is undefined.',math:String.raw`2A=(x_2-x_1)(y_3-y_1)-(x_3-x_1)(y_2-y_1)`},
        {text:'For each node i take (i,j,k) cyclically as (1,2,3), (2,3,1) and (3,1,2). This gives the shape function that equals one at i and zero on the opposite edge.',math:String.raw`N_i=\frac{x_jy_k-x_ky_j+(y_j-y_k)x+(x_k-x_j)y}{2A}`},
        {text:'At any interior point all three weights are nonnegative and sum to one. Along a shared straight edge the interpolation depends only on its two endpoints. Matching these nodal translations enforces displacement continuity across that edge.'},
      ]},
    {title:'Differentiate once',steps:[
        {text:'Let bᵢ and cᵢ be the derivatives of Nᵢ with respect to x and y. For the displacement ordering (u₁,v₁,u₂,v₂,u₃,v₃), assemble B from three two-column blocks. Using engineering shear gives the following arrangement.',math:String.raw`B_i=\begin{bmatrix} b_i&0\\0&c_i\\c_i&b_i\end{bmatrix},\quad B=[B_1\ B_2\ B_3],\quad K_e=tA B^TDB`},
        {text:'All derivatives are constant. For uniform thickness t and constant D the entire element has one strain and stress. Multiplication by area evaluates the constant integral exactly. A stress gradient within one triangle is absent from this approximation.'},
        {text:'Predict the x derivatives for the triangle with coordinates (0,0), (4,0), (0,2) in mm. A constant unit displacement must still have zero derivative.',program:{source:String.raw`y = [0, 0, 2]
twice_area = 8
dx = [(y[(i+1)%3] - y[(i+2)%3]) / twice_area
      for i in range(3)]
print(dx)`,output:'[-0.25, 0.25, 0.0]',explain:'The last shape depends only on y. The first two x derivatives cancel for a common translation.'}},
      ]},
    {title:'Challenge the assembly with a patch',steps:[
        {text:'Build a small irregular group of triangles with at least one unconstrained interior node. Impose an affine displacement on the outer boundary of a homogeneous patch with no body force. Solve for the interior motion rather than prescribing every node.'},
        {text:'The exact strain is constant, so a compatible implementation should reproduce that affine field and have vanishing residual at interior nodes within roundoff. Also test a rigid translation and rotation for zero strain. These checks exercise connectivity, interpolation and equilibrium.'},
        {text:'Passing the test is necessary for this formulation but does not establish good accuracy on a coarse bending mesh. Bending needs a strain gradient across the depth. A coarse constant-strain mesh can appear overly stiff, particularly with poor element shapes.'},
      ]},
    {title:'Why should the forces vanish at a free interior node?',steps:[
      {text:'Join the interior point C = (2, 2) mm to the corners (0, 0), (8, 0) and (0, 6) mm. Use thickness 2 mm, a common constant stress state and no body loads. Take normal stresses of 60 and 40 MPa in x and y with +10 MPa shear.'},
      {text:'Order each triangle along its counterclockwise outer edge, then back through C. For directed edge increments Δx and Δy, multiply the interior shape gradient by the triangle area A. The area cancels its denominator.',
        math:'A\\nabla N_C=\\frac12\\begin{bmatrix}-\\Delta y\\\\\\Delta x\\end{bmatrix},\\qquad \\mathbf f_C=t\\begin{bmatrix}60&10\\\\10&40\\end{bmatrix}A\\nabla N_C'},
      {text:'For the first edge, A∇N is (0, 4) mm. The internal force contribution is (80, 320) N. The other edges contribute (−440, −380) and (360, 60) N.'},
      {text:'The sum vanishes because the directed edge increments close. Moving C anywhere strictly inside keeps that cancellation for the same stress. A nonzero residual under an affine patch test warrants checking orientation, connectivity and assembly.'}
    ]},
  ],
  worked:[
    {title:'Recover a stress without a matrix library',prompt:'Take nodes (0,0), (40,0), (0,20) mm. Their displacement pairs in mm are (0,0), (0.040,0) and (0.010,−0.005). Use plane stress with E = 200 GPa and ν = 0.25. Reconstruct both displacement components and find the three in-plane stresses.',
      steps:[
        {text:'The weights are 1 − x/40 − y/20, x/40 and y/20. Hence u = 0.001x + 0.0005y and v = −0.00025y.'},
        {text:'Strains are (0.001, −0.00025, 0.0005). The negative transverse strain exactly matches free Poisson contraction for this axial strain.'},
        {text:'Normal stresses are 200 and 0 MPa. Shear modulus is 80000 MPa, giving 40 MPa shear stress.'},
      ],check:'Direct interpolation at each of the three vertices recovers the supplied displacements. This checks the field before any constitutive calculation.'},
    {title:'Interpret one diagonal term',prompt:'Number the vertices (0,0), (40,0) and (0,20) mm in that order. Use thickness 2 mm, E = 120 GPa and ν = 0.20 in plane stress. Find the stiffness entry for a horizontal displacement of node 2 with all other components fixed.',
      steps:[
        {text:'The shape N₂ = x/40 has derivative 1/40 in x and zero in y. A unit horizontal motion there creates only axial strain.'},
        {text:'The relevant modulus entry is 120000/(1 − 0.20²) = 125000 MPa. Element volume is 2(40 × 20/2) = 800 mm³.'},
        {text:'The diagonal coefficient is 800(125000)(1/40)² = 62500 N/mm.'},
      ],check:'For a 0.01 mm test displacement the energy is 0.5(62500)(0.01²) = 3.125 N·mm. A free rigid motion of all nodes together would store no energy.'},
    {
      title:"A triangle invents shear during bending",
      prompt:"In a small-strain patch with x and y in mm, prescribe the smooth field u = −κxy and v = κx²/2 with κ = 0.000100 mm⁻¹. One linear triangle has vertices (0,0), (20,0), (20,10) mm. Apply the exact field at those vertices. For shear modulus 60 GPa, compare the triangle’s shear stress with the exact value. What happens if all triangle coordinates are halved in the same field?",
      steps:[
        {text:"Differentiate the smooth displacements. The two contributions to engineering shear cancel at every point. The axial strain varies with depth.",math:"\\gamma_{xy}=-\\kappa x+\\kappa x=0,\\qquad\\varepsilon_x=-\\kappa y"},
        {text:"The vertex displacements in mm are (0,0), (0,0.0200) and (−0.0200,0.0200). The triangle interpolates one plane through each component’s three values.",math:"u_h=-0.00200y,\\qquad v_h=0.00100x"},
        {text:"Engineering shear becomes −0.00100. Multiplying by 60,000 MPa gives a spurious −60.0 MPa. The interpolated axial strain also vanishes across this triangle, missing the bending gradient."},
        {text:"Halving the coordinates quarters each quadratic nodal value. Dividing the smaller differences by half the distance halves the gradients. The spurious shear stress becomes −30.0 MPa."},
      ],
      check:"For the original triangle the top node lies 10 mm above the second. Their horizontal displacements differ by −0.0200 mm, fixing the interpolated vertical gradient at −0.00200. An affine patch test can pass while this curved field still demands refinement.",
    },
  ],
  practice:[
    {kind:'number',label:'Signed double area',unit:'mm²',value:32,abs:0.01,slips:[
        {value:16,feedback:'This is the triangle area. The shape expression uses twice that value.'},
      ],prompt:'Nodes are numbered (1,1), (7,3), (3,7) mm. Calculate the signed double area in this order.',hint:'Subtract node 1 from each of the other nodes and take the planar determinant.',
      solution:[
        {text:'The two edge vectors are (6,2) and (2,6) mm.'},
        {text:'The determinant is 6(6) − 2(2) = +32 mm².'},
      ],check:'The positive sign is consistent with the chosen counterclockwise order.'},
    {kind:'number',label:'Shape weight at node 1',unit:'',value:0.35,abs:0.0005,slips:[
        {value:0.65,feedback:'This is the sum of the weights associated with the other two vertices.'},
      ],prompt:'A triangle has vertices (0,0), (20,0), (0,10) mm. Evaluate the shape associated with the first vertex at point (5,4) mm.',hint:'Find the two coordinate weights first and use partition of unity.',
      solution:[
        {text:'The second and third shapes are 5/20 = 0.25 and 4/10 = 0.40.'},
        {text:'The first shape is 1 − 0.25 − 0.40 = 0.35.'},
      ],check:'All three are positive, placing the point inside the triangle.'},
    {kind:'choice',correct:1,options:[
        {text:'Recover the imposed affine field at a different set of points.',feedback:'More interpolation samples still leave every degree of freedom prescribed.'},
        {text:'Solve the interior equations with only the boundary prescribed.',feedback:'Check the free-node solution against the affine field and check its residual. This tests the assembled equilibrium equations.'},
        {text:'Test each triangle with the same prescribed motions in isolation.',feedback:'The element calculation can pass even when the assembled connectivity is wrong.'},
      ],prompt:'A programmer prescribes exact affine motions at every node of a patch, then verifies that computed strains are constant. What important check is still missing?',hint:'A prescribed value is never obtained by solving its free equilibrium equation.',
      solution:[
        {text:'The current test exercises the strain calculation for known nodal inputs.'},
        {text:'Leave at least one interior node free, solve and compare its displacement and incident element stresses with the exact affine field.'},
      ],check:'An incorrect connectivity map could preserve one element’s derivative calculation while corrupting the assembled equilibrium.'},
    reported({kind:'number',label:'Engineering shear',unit:'με',value:600,abs:0.2,slips:[
        {value:300,feedback:'That result is the symmetric tensor shear, half the engineering shear.'},
      ],prompt:'For a right triangle with vertices (0,0), (30,0) and (0,20) mm, only two displacement components are nonzero. Node 2 moves vertically +0.006 mm and node 3 moves horizontally +0.008 mm. Find engineering shear.',hint:'The two nonzero gradients enter the same engineering shear component.',
      solution:[
        {text:'The vertical gradient of u is 0.008/20 = 0.0004. The horizontal gradient of v is 0.006/30 = 0.0002.'},
        {text:'Their sum is 0.0006, or 600 microstrain.'},
      ],check:'Both normal strains vanish. A nonzero normal reading here suggests interchanged components or degrees of freedom.'},'length ratio'),
  ],
  assignment:{title:'Create an irregular patch test',brief:'Use a 60 by 40 mm rectangle with corners (0,0), (60,0), (60,40) and (0,40) mm. Connect each edge to the interior point (24,15) mm to make four counterclockwise triangles. At the exterior prescribe u = 0.010 + 0.001x + 0.0002y and v = −0.020 − 0.0003x + 0.0005y, in mm. Use homogeneous plane stress, E = 100 GPa, ν = 0.25 and thickness 2 mm. No body loads act.',
    deliverables:['Calculate the expected interior displacement, common strain and stresses.','Assemble the two free equations or test their residual by summing the interior nodal forces from the four elements. Show how an edge pair cancels.','Recover the total stored energy and propose a second test with zero strain.'],
    review:[
        {text:'The interior point should move (+0.0370, −0.0197) mm. Strains are (0.001, 0.0005, −0.0001). Plane stresses in MPa are (120,80,−4).'},
        {text:'For each triangle the interior force is thickness times area times its B block transposed times stress. The area cancels the double area in each derivative. The remaining terms involve oriented differences of consecutive outer coordinates.'},
        {text:'For a boundary edge with increments (Δx,Δy), the interior shape gradient times area is (−Δy,Δx)/2. With 2 mm thickness, multiplying by the stress matrix gives the interior holding force. In order from the lower edge around the rectangle these forces are (−240,4800), (−4800,160), (240,−4800) and (4800,−160) N. They sum to zero. Equivalently, each interior edge has opposite traction on its two sides with the same nodal weights.'},
        {text:'Total energy is 0.5(120 × 0.001 + 80 × 0.0005 + 0.0004)(60 × 40 × 2) = 384.96 N·mm. For a separate test replace the original field with u = 0.010 − 0.0002y and v = −0.020 + 0.0002x in mm. The cross derivatives cancel and both normal derivatives vanish. Every element should store zero energy.'},
      ]},
  readings:[
    {title:'University of Alberta, triangular elements',url:'https://engcourses-uofa.ca/books/introduction-to-solid-mechanics/finite-element-analysis/two-dimensional-solid-elements/triangular-elements/',lookFor:'Derive affine shape functions and the constant strain-displacement matrix.'},
    {title:'University of Alberta, element requirements',url:'https://engcourses-uofa.ca/books/introduction-to-solid-mechanics/finite-element-analysis/two-dimensional-solid-elements/general-requirements-for-an-element/',lookFor:'Identify the completeness and compatibility requirements that motivate a patch test.'},
    {title:'University of Florida EML 4507, two-dimensional solid mechanics',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter6.pdf',lookFor:'Check the ordering of force and displacement components in the planar element.'},
  ],
} satisfies Week
