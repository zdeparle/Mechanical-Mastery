import figures from '../figures/fea/07'
import {reported} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Two-dimensional elasticity and model choice',
  question:'A thin sheet and the middle of a long tunnel have the same cross section. Why do their two-dimensional stiffness matrices differ?',
  goals:['Relate planar displacement gradients to engineering strains.','Choose between plane stress and plane strain from out-of-plane conditions.','Convert boundary traction and thickness into consistent work and reaction units.'],
  needs:['Hooke’s law and Poisson contraction','Partial derivatives','Stress transformation and equivalent stress'],
  workshop:'05-02',
  onPaper: {
    after:"Supply the dimensions omitted by the mesh",
    title:"A cut through a panel in pure shear",
    ask:"What restraint belongs on the middle cut of a flat panel in pure shear? The panel is 100 mm wide in x and 2 mm thick. It has u = 0.001y and v = 0.001x, in mm about its center. Use small-strain plane stress with shear modulus 25 GPa. Keep only the half at y ≥ 0. Find the required cut displacement condition and horizontal force on this half.",
    steps:[
      {text:"Across y = 0 the horizontal displacement reverses and the vertical displacement stays the same. Set tangential u to zero on the cut. Symmetry leaves normal v free. A rigid shift in y and a rigid rotation still fit this condition. If the exterior loads are tractions alone, fix the two rigid motions separately. For this field, take v = 0 at x = 0 and v = 0.050 mm at x = 50 mm on the cut."},
      {text:"Both cross derivatives change the right angle. The constant shear stress is positive on the positive y face in the x direction.",
        math:"\\begin{aligned}\\gamma_{xy}&=0.001+0.001=0.002\\\\\\tau_{xy}&=25000(0.002)=50\\ \\mathrm{MPa}\\end{aligned}"},
      {text:"The retained material has a downward outward normal on the cut. Reverse the shear sign and integrate over width times thickness.",
        math:"F_x=-50(100)(2)=-10000\\ \\mathrm N"},
    ],
    verify:"The top face carries +10 kN in x. The vertical sides contribute no horizontal force. An ordinary mirror restraint would let the cut slide and could not balance that top force.",
  },
  sections:[
    {title:'Keep the shear convention visible',steps:[
        {text:'Let u and v denote small displacements along x and y. Normal strains are derivatives along the corresponding axes. Engineering shear strain is the change in the original right angle to first order. It combines two cross derivatives.',math:String.raw`\boldsymbol\varepsilon=[\varepsilon_x,\varepsilon_y,\gamma_{xy}]^T=[u_{,x},v_{,y},u_{,y}+v_{,x}]^T`},
        {text:'Pair this vector with stresses (σₓ, σᵧ, τₓᵧ). Their dot product gives twice the linear elastic energy density for loading from zero. If a code stores tensor shear strain εₓᵧ, it is one half the engineering shear. Check that convention before comparing shear plots.'},
        {text:'A rigid rotation u = −ωy and v = ωx gives zero engineering shear because the two terms cancel. This inexpensive test can reveal a sign error in a strain-displacement matrix.'},
      ]},
    {title:'Select the out-of-plane idealization',steps:[
        {text:'A thin plate with free faces and in-plane loading can often be approximated by zero out-of-plane stress away from local constraints. Thickness is free to change through Poisson strain. The isotropic plane stress law relates the in-plane vectors by the following matrix.',math:String.raw`D_{\rm ps}=\frac{E}{1-\nu^2}\begin{bmatrix}1&\nu&0\\\nu&1&0\\0&0&(1-\nu)/2\end{bmatrix}`},
        {text:'Plane strain models a long uniform region where out-of-plane strain and both associated shear strains can be taken as zero. Establish whether axial motion is actually restrained. A long body free to extend uniformly may require generalized plane strain.',math:String.raw`D_{\rm pe}=\frac{E}{(1+\nu)(1-2\nu)}\begin{bmatrix}1-\nu&\nu&0\\\nu&1-\nu&0\\0&0&(1-2\nu)/2\end{bmatrix}`},
        {text:'For isotropic linear plane strain without initial strains, recover σ_z = ν(σₓ + σᵧ). Include it when computing three-dimensional equivalent stress. In the absence of transverse shear, the three normal stresses contribute half the sum of (σₓ − σᵧ)², (σᵧ − σ_z)² and (σ_z − σₓ)² to squared von Mises stress. Add 3τₓᵧ² before taking the square root. Both plane models have the same shear modulus G. Compare stiffness for the same imposed strain to see the effect of restricting lateral contraction.'},
      ]},
    {title:'Supply the dimensions omitted by the mesh',steps:[
        {text:'If the physical surface traction is force per area, a plane stress mesh with uniform thickness t carries edge line load equal to traction times thickness. A boundary resultant follows by integrating along the edge. In plane strain results often refer to a specified unit depth. State that depth before interpreting reaction units.'},
        {text:'For displacement interpolation N and strain operator B, integrate the stiffness over physical area A and the traction over the relevant boundary Γ. The same thickness must appear consistently.',math:String.raw`K_e=t\int_A B^TDB\,dA,\qquad f_\Gamma=t\int_\Gamma N^T\bar{\mathbf t}\,ds`},
        {text:'A symmetry boundary prevents motion normal to its mirror plane and permits tangential movement for the symmetric deformation. Loading, geometry, support conditions and material orientation must respect the reflection. Compare the modeled fraction’s force with the same fraction of the full problem.'},
      ]},
  ],
  worked:[
    {title:'Compare a prescribed strain under two laws',prompt:'Take E = 200 GPa and ν = 0.25. Impose εₓ = 0.001 and εᵧ = γₓᵧ = 0. Find all normal stresses under plane stress and plane strain.',
      steps:[
        {text:'Using MPa, plane stress gives σₓ = 200000(0.001)/(1 − 0.25²) ≈ 213.33 MPa and σᵧ ≈ 53.33 MPa. The third stress is zero.'},
        {text:'Under plane strain the prefactor is 200000/(1.25 × 0.50) = 320000 MPa. The stresses are σₓ = 240 MPa and σᵧ = 80 MPa.'},
        {text:'Recover σ_z = 0.25(240 + 80) = 80 MPa. Both transverse directions now have zero strain and equal stress. These principal stresses (240, 80, 80) MPa give a von Mises stress of 160 MPa. Dropping the third component would raise the reported value to about 212 MPa.'},
      ],check:'The extra out-of-plane restraint raises the force needed for the same imposed axial strain. A free uniaxial stress test would give yet another relation.'},
    {title:'Load one edge of a quarter model',prompt:'A 4 mm thick plate of full height 100 mm carries 12 MPa uniform axial traction on each of two opposing end faces. Symmetry allows the upper-right quarter to be modeled. Find the total force on its right edge.',
      steps:[
        {text:'The quarter model contains the upper half of the right edge, length 50 mm. The traction remains 12 N/mm² on that physical portion.'},
        {text:'Line load is 12(4) = 48 N/mm. The integrated right edge force is 48(50) = 2400 N.'},
        {text:'The opposite end of the full plate is absent from this quadrant. Its influence appears through symmetry conditions on the cut.'},
      ],check:'Mirroring across the horizontal midplane restores a 4800 N force on the entire right edge. Dividing the original right-end force by four would underload this edge.'},
    {
      title:"A longitudinal restraint between two plane idealizations",
      prompt:"An isotropic block carries uniform stresses σₓ = 100 MPa and σᵧ = 50 MPa. E = 150 GPa and ν = 0.30. Its z faces, 100 mm apart and each 400 mm², are linked by an initially unstressed linear spring of 600,000 N/mm that resists either sign of length change. Assume uniform stress, free lateral sliding and no shear. Find the z strain and stress. How well would plane stress or plane strain represent them?",
      steps:[
        {text:"Contraction along z compresses the external spring. The compressed spring then pushes the faces apart and puts the block in axial tension. With tension positive, the axial stress the spring applies is proportional to the negative of the strain.",math:"\\sigma_z=-\\frac{kL}{A}\\varepsilon_z=-150000\\varepsilon_z\\quad(\\mathrm{MPa})"},
        {text:"Use the three-dimensional isotropic compliance law. Move the spring term to the left and solve.",math:"E\\varepsilon_z=\\sigma_z-\\nu(\\sigma_x+\\sigma_y),\\qquad 300000\\varepsilon_z=-45"},
        {text:"The longitudinal strain is −150 microstrain and the longitudinal stress is +22.5 MPa. Plane stress would allow −300 microstrain at zero stress. Plane strain would require +45 MPa at zero strain."},
      ],
      check:"The block shortens by 0.0150 mm. The spring supplies 9000 N, equal to the computed stress times face area. The finite restraint is as stiff axially as the block, placing its response halfway between the two idealizations.",
    },
  ],
  practice:[
    reported({kind:'number',label:'Engineering shear',unit:'με',value:300,abs:0.2,slips:[
        {value:150,feedback:'This is the tensor shear component. The work vector here uses engineering shear.'},
      ],prompt:'For small deformation u = 0.0008y and v = −0.0005x in consistent length units, find engineering shear strain in microstrain.',hint:'Combine both cross derivatives before converting to microstrain.',
      solution:[
        {text:'The two cross derivatives are +0.0008 and −0.0005.'},
        {text:'Their sum is +0.0003, or +300 microstrain.'},
      ],check:'If the cross derivatives had equal magnitude and opposite sign they would describe a pure infinitesimal rotation.'},'length ratio'),
    {kind:'number',label:'Out-of-plane stress',unit:'MPa',value:30,abs:0.05,slips:[
        {value:0,feedback:'Zero out-of-plane normal stress defines the other common planar assumption.'},
      ],prompt:'An isotropic plane strain analysis without thermal strain reports σₓ = 140 MPa and σᵧ = −40 MPa. Use ν = 0.30. Find the missing normal stress.',hint:'Impose zero normal strain in the third direction using three-dimensional isotropic compliance.',
      solution:[
        {text:'The compliance equation is 0 = [σ_z − ν(σₓ + σᵧ)]/E.'},
        {text:'Thus σ_z = 0.30(140 − 40) = 30 MPa.'},
      ],check:'A pair of equal and opposite in-plane normal stresses would give zero out-of-plane stress under this law.'},
    {kind:'choice',correct:2,options:[
        {text:'Read the plane stress contour under the head as its through-thickness pressure.',feedback:'That component is set to zero in the plane stress assumption.'},
        {text:'Use plane strain to obtain the third normal stress directly.',feedback:'A recovered Poisson stress does not represent an applied head contact pressure and a varying through-thickness field.'},
        {text:'Resolve contact pressure through the thickness in a local model.',feedback:'The bolt introduces a local normal traction missing from plane stress. Check load transfer between the local model and the full bracket.'},
      ],prompt:'A flat web of a thin bracket is loaded in its plane. A separate review asks about the out-of-plane crushing field directly under a bolt head. Which model choice is defensible?',hint:'Identify whether the requested stress component exists in the assumed formulation.',
      solution:[
        {text:'A thin-web approximation can still be useful for global in-plane load transfer.'},
        {text:'The local question needs boundary conditions on the distinct faces and a compatible model of contact and material behavior.'},
      ],check:'The integral of local pressure over the contact patch should recover the transmitted normal force.'},
    {kind:'number',label:'Resultant traction force',unit:'N',value:1800,abs:0.2,slips:[
        {value:300,feedback:'Multiplication by edge length alone leaves a per-thickness quantity.'},
      ],prompt:'A 6 mm thick plane stress mesh has uniform 15 MPa tangential traction along a straight 20 mm edge. Find the total force magnitude transferred through that edge.',hint:'The traction is force per physical area. Restore the thickness in the edge integral.',
      solution:[
        {text:'The loaded physical area is 6(20) = 120 mm².'},
        {text:'Force is 15(120) = 1800 N.'},
      ],check:'A load input accepting N/mm instead of MPa would need 90 N/mm here.'},
  ],
  assignment:{title:'Check a constitutive implementation with an affine field',brief:'Use an isotropic patch with E = 120 GPa, ν = 0.20 and uniform thickness 5 mm. Its four corners form a 40 by 20 mm rectangle. Prescribe u = 0.001x + 0.0004y and v = −0.0001x − 0.0002y in mm with x and y in mm. Consider both plane stress and plane strain.',
    deliverables:['Derive the constant engineering strain and recover all stress components in each model.','Compute elastic energy for each patch. Give the equivalent resultant on its right face for the plane stress case.','Add a rigid rotation and translation. Explain which results must remain invariant to first order.'],
    review:[
        {text:'The engineering strain vector is (0.001, −0.0002, 0.0003). G = 50000 MPa gives 15 MPa shear. Plane stress gives σₓ = 120 MPa, σᵧ = 0 and σ_z = 0.'},
        {text:'Plane strain gives σₓ ≈ 126.667 MPa, σᵧ ≈ 6.667 MPa and σ_z ≈ 26.667 MPa. Both in-plane normal stresses rise with added restraint.'},
        {text:'Multiply half the stress-strain dot product by 4000 mm³. In plane stress the energy is 2000[120(0.001) + 0 + 15(0.0003)] = 249 N·mm. Plane strain gives about 259.67 N·mm. Its extra σ_z acts through zero strain. The change comes from the in-plane terms. Plane stress traction on the right face gives a resultant (+12000,+1500) N.'},
        {text:'An added translation has zero gradient. The rotation has a skew-symmetric gradient, so strains, stresses and energies stay unchanged in small-deformation theory.'},
      ]},
  readings:[
    {title:'University of Alberta, plane isotropic elasticity',url:'https://engcourses-uofa.ca/books/introduction-to-solid-mechanics/constitutive-laws/linear-elastic-materials/plane-isotropic-linear-elastic-materials-constitutive-laws/',lookFor:'Derive the in-plane stress matrices from different out-of-plane constraints.'},
    {title:'University of Florida EML 4507, two-dimensional solid mechanics',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter6.pdf',lookFor:'Check the engineering shear convention and thickness term in the stiffness integral.'},
    {title:'MIT 2.001, multiaxial strain and elasticity',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec13/',lookFor:'Compare a prescribed strain state with the three-dimensional compliance law.'},
  ],
} satisfies Week
