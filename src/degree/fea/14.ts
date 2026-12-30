import figures from '../figures/fea/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Verification review of a loaded lug',
  question:'A pin-loaded lug shows its highest stress at the fixed edge, far from the hole of interest. What evidence would support a design decision?',
  goals:['Construct a traction distribution with a verified force and moment.','Compare a finite element output with a section estimate, an energy check and systematic refinement.','Separate numerical convergence from uncertainty in the support, contact and material model.'],
  needs:['Stress in a net section','Planar traction and virtual work','Convergence studies and singularities'],
  workshop:'06-01',
  sections:[
    {title:'State the decision at a physical location',steps:[
        {text:'An attachment lug is a plate-like feature with a hole carrying load from a pin into a wider structure. Decide whether the question concerns net-section force, clearance at the pin, local yielding at the bore, fatigue at the transition or flexibility of the support. These quantities do not have identical modeling requirements.'},
        {text:'As an initial nominal screen for a centered tensile load P, a plate of width w, thickness t and hole radius r has two net ligaments with combined area t(w − 2r). A common projected bearing reference uses the projected hole area 2rt.',math:String.raw`\sigma_{\rm net}=\frac{P}{t(w-2r)},\qquad p_{\rm proj}=\frac{P}{2rt}`},
        {text:'These are mean reference values, and they use different areas. Neither resolves local peak stress. A traction-free hole in remote tension is a valuable separate benchmark for a mesh but has a different boundary condition from a hole loaded by a pin.'},
      ]},
    {title:'Verify the load footprint',steps:[
        {text:'For a simplified thin lug, take a prescribed radial pressure p₀ cos θ on the right half of the bore with θ measured from +x, between −π/2 and +π/2. From the pin onto the lug the traction points away from the hole center. Let the other half be free.'},
        {text:'Each arc segment carries force magnitude p₀ cos θ times t r dθ. Project again onto x. Vertical components cancel in symmetric pairs and each force passes through the center.',math:String.raw`P=trp_0\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta=\frac{\pi trp_0}{2},\qquad p_0=\frac{2P}{\pi tr}`},
        {text:'Test a midpoint integration for 8 mm thickness, 10 mm radius and a chosen pressure scale. Check the sign of the net force before checking a stress contour.',program:{source:String.raw`from math import cos, pi
n = 12
dt = pi / n
p0 = 300 / pi
fx = 0
for i in range(n):
    t = -pi/2 + (i+0.5)*dt
    fx += 8*10*dt*p0*cos(t)**2
print(round(fx))`,output:'12000',explain:'Horizontal pressure components add on both sides of the symmetry line. The cosine squared integrates to π/2 over the half-circle.'}},
        {text:'A prescribed pressure can verify load transfer without predicting where a real pin contacts the hole. Clearance, pin bending, friction and thickness effects can alter the distribution. A contact analysis should derive reactions from relative motion and test its own convergence.'},
      ]},
    {title:'Choose evidence for a release review',steps:[
        {text:'Start with a reduced model that reproduces reactions, section forces and far-field deformation. Use a full model when asymmetry matters. If reflecting the upper half across the horizontal centerline, restrain normal displacement on the cut, apply the appropriate fraction of total load and keep physical thickness unchanged.'},
        {text:'Refine separately around the bore and the attachment. Preserve the same physical geometry and compare the same reported components. A large fixed-edge peak may arise where an ideal clamp ends abruptly. Test a measured support radius and compliance separately from a change of mesh.'},
        {text:'For an initially unstressed linear elastic model with stationary supports and proportional loading from zero, check strain energy against half the dot product of the consistent applied force vector and displacement vector. Conservative loading alone does not ensure this one-half factor if the response is nonlinear. A distributed pin load may require a work-equivalent displacement, rather than a displacement at an arbitrary point on the bore.',math:String.raw`u_P=\frac{f^Tu}{P},\qquad U=\tfrac12P u_P`},
        {text:'Report the domain of the conclusion. If only one region is adequately modeled, label what has been verified there and identify the missing evidence for the rest of the part.'},
      ]},
    {title:'Can opposite forces cancel and still contribute to the energy?',steps:[
      {text:'Use two discrete radial loads as a check on bore-load processing. The upper and lower load points lie at (6, 8) and (6, −8) mm from the center. Applied forces at those points are (3, 4) and (3, −4) kN. They sum to a horizontal 6 kN and create zero moment about the center.'},
      {text:'For a linear model with stationary supports and proportional loading from zero, suppose the displacement pairs in millimeters are (0.040, 0.015) and (0.040, −0.015). Pair each force with its own motion.',
        math:'{\\bf f}^T{\\bf u}=2[3(0.040)+4(0.015)]=0.360\\ \\mathrm J'},
      {text:'This gives stored energy of 0.180 J and a work-equivalent displacement of 0.060 mm. Using only horizontal translations would give 0.120 J. The omitted vertical force pair does positive work because the two points move apart.'},
      {text:'Replacing a footprint by its resultant preserves work for a rigid translation. For a deforming bore, check the actual load distribution and its matching displacements.'}
    ]},
  ],
  worked:[
    {title:'Compare three stress references',prompt:'A nominal 12 kN axial force acts on a lug 50 mm wide and 8 mm thick with a centered circular bore of radius 10 mm. Compare net-section stress, projected pressure and the peak of a radial cosine pressure acting on the loaded semicircle.',
      steps:[
        {text:'The net area is 8(50 − 20) = 240 mm². Mean tensile stress is 50 MPa.'},
        {text:'Projected area is 2(10)(8) = 160 mm². Nominal bearing pressure is 75 MPa.'},
        {text:'The chosen cosine amplitude is 2(12000)/(π × 8 × 10) ≈ 95.49 MPa. Its ratio to projected pressure is 4/π.'},
      ],check:'The different numbers reflect different definitions. A local equivalent stress near the bore requires solving the surrounding elastic field.'},
    {title:'Explain a discrepancy in energy',prompt:'In a linear elastic model with stationary supports and zero initial stress, a 10 kN load is represented by parallel forces of 2, 5 and 3 kN. Their simultaneous displacements along the force direction are 0.040, 0.050 and 0.060 mm. Find the work-equivalent displacement and the strain energy after a proportional ramp.',
      steps:[
        {text:'The force-displacement dot product is 2(0.040) + 5(0.050) + 3(0.060) = 0.510 kN·mm, or 0.510 J.'},
        {text:'Dividing by 10 kN gives 0.0510 mm. The final energy is half the dot product, 0.255 J.'},
        {text:'Using only the central displacement gives 0.250 J and using the largest gives 0.300 J.'},
      ],check:'The work-equivalent motion lies between the three displacements for these parallel positive forces. For a model with changing contact, incremental work needs its own evaluation.'},
    {
      title:"A pin load can balance over the wrong arc",
      prompt:"A simulated lug has an 8.00 mm thickness and a bore radius of 10.0 mm. A radial pressure acts outward on the bore over angles −β to +β measured from +x. It equals p₀ cos θ there and vanishes elsewhere. The x resultant must be 10.0 kN. A model review limits the prescribed peak to 90 MPa. Compare β = 90° and 45°. How wide must the half-angle be within this range?",
      steps:[
        {text:"The transverse components cancel. Each patch of area tr dθ contributes its radial force times cos θ along x. Both the pressure profile and the projection supply a cosine.",math:"P=trp_0\\int_{-\\beta}^{\\beta}\\cos^2\\theta\\,d\\theta=trp_0(\\beta+\\sin\\beta\\cos\\beta)"},
        {text:"Use radians in the integral. At 90° the peak is about 79.58 MPa. At 45° it rises to 97.25 MPa, above the limit. Both profiles give zero moment about the bore center."},
        {text:"The denominator increases with half-angle because its angular factor has derivative 2 cos² β. Solve the boundary equation and keep the larger angles.",math:"\\beta+\\sin\\beta\\cos\\beta=\\frac{10000}{8(10)(90)}\\quad\\Rightarrow\\quad\\beta_*\\approx51.7124^\\circ"},
        {text:"A whole-degree choice of 52° gives 89.75 MPa. This checks only the prescribed footprint. The actual contact arc and the local material stress would require independent evidence."},
      ],
      check:"The projected pressure P/(2rt) equals 62.5 MPa in both cases. That average cannot establish the peak, even with exact force and moment balance.",
    },
  ],
  practice:[
    {kind:'number',label:'Net-section mean stress',unit:'MPa',value:40,abs:0.02,slips:[
        {value:25,feedback:'This is the average on the uncut gross section.'},
      ],prompt:'A lug of thickness 10 mm and width 64 mm has a 24 mm diameter hole. Find the mean tensile stress across both net ligaments carrying 16 kN total.',hint:'Subtract the full hole diameter once from the plate width.',
      solution:[
        {text:'The combined ligament width is 64 − 24 = 40 mm. Net area is 400 mm².'},
        {text:'Mean stress is 16000/400 = 40 MPa.'},
      ],check:'For symmetric loading, each 200 mm² ligament carrying 8 kN would give the same average.'},
    {kind:'number',label:'Cosine pressure amplitude',unit:'MPa',value:63.66198,abs:0.02,slips:[
        {value:50,feedback:'This is the projected bearing average, which differs from the peak of the cosine distribution.'},
      ],prompt:'A radial pressure p₀ cos θ acts outward from the bore center over the right semicircle of a 15 mm radius hole in an 8 mm thick lug. Measure θ from +x and leave the other half unloaded. Find p₀ for a +12 kN horizontal resultant.',hint:'Projection of the radial force introduces a second cosine in the horizontal integral.',
      solution:[
        {text:'The force is π(8)(15)p₀/2 in N with p₀ in MPa.'},
        {text:'Solving gives p₀ = 24000/(120π) ≈ 63.662 MPa.'},
      ],check:'The vertical resultant is zero because the matching vertical components have opposite signs.'},
    {kind:'choice',correct:2,options:[
        {text:'Circularity and the drawing tolerance on shape.',feedback:'The shape matches while the loading and finite geometry may differ substantially.'},
        {text:'Element count and local mesh spacing at the hole.',feedback:'Element count cannot establish applicability of an analytical solution.'},
        {text:'Traction, boundary distances and nominal stress basis.',feedback:'The infinite-sheet factor relates a traction-free hole to remote uniaxial stress, while a pin supplies contact loading.'},
      ],prompt:'A reviewer proposes multiplying the lug net-section stress by three because a classical circular hole solution gives that factor. What should the analyst check?',hint:'Compare both the applied boundary traction on the hole and the stress used as the reference.',
      solution:[
        {text:'Nominal net-section stress is calculated over the remaining ligaments.'},
        {text:'The classical infinite-sheet problem uses remote gross stress and no applied bore traction. It is a separate verification case.'},
      ],check:'Reproducing the benchmark is useful evidence for the formulation. The actual lug still requires its own loading and geometry.'},
    {kind:'number',label:'Stored energy',unit:'J',value:0.36,abs:0.001,slips:[
        {value:0.42,feedback:'The larger displacement occurs at only one load. Use both force-displacement pairs.'},
      ],prompt:'A stationary fixture supports two parallel nodal loads of 4 and 8 kN. The corresponding displacements along the forces are 0.040 and 0.070 mm. Both loads increase proportionally from zero in linear elasticity. Find final strain energy.',hint:'Pair each load with its own displacement before applying the work factor.',
      solution:[
        {text:'The final product sum is 4(0.040) + 8(0.070) = 0.720 kN·mm.'},
        {text:'Half of this sum is 0.360 J because a kN times a mm equals one joule.'},
      ],check:'The work-equivalent displacement is 0.060 mm, smaller than the greatest node movement.'},
  ],
  assignment:{title:'Review a lug analysis under two decisions',brief:'A thin linear elastic lug has width 54 mm, radius 12 mm and thickness 10 mm. A +18 kN force is represented by radial cosine pressure over the right half-bore. The support is idealized as a sharp clamp. Four synthetic mesh reports at h = 4, 2, 1 and 0.5 mm give work-equivalent displacements 0.055, 0.061, 0.06250 and 0.062875 mm, maximum unaveraged bore equivalent stresses 146, 158, 161 and 161.75 MPa, and clamp peaks 210, 260, 338 and 448 MPa. The fine run reports reaction −18.00 kN along x, zero transverse force and energy 0.565875 J. Limits are 0.065 mm for work-equivalent displacement and 170 MPa local equivalent stress throughout the lug.',
    deliverables:['Verify nominal stress, pressure amplitude, force and energy. State any missing equilibrium data.','Calculate convergence estimates for the displacement and bore. Decide whether a finite clamp value can be inferred from these reports.','A second converged fixture model adds 0.004 mm to work-equivalent motion. Write separate conclusions for discretization, model sensitivity and the evidence required before a whole-lug decision.'],
    review:[
        {text:'Net area is 300 mm² and nominal stress 60 MPa. Projected pressure is 75 MPa. Cosine amplitude is about 95.49 MPa. Force balance closes and half of 18(0.062875) gives 0.565875 J. The pin tractions have zero moment about the bore center because every force is radial. The clamp reaction forces and any support couples must therefore sum to zero moment about that same point. The reported resultant alone cannot establish this.'},
        {text:'Each displacement and bore sequence gives p = 2 in both windows. Conditional limits are 0.063 mm and 162 MPa, within their stated limits under this specific idealization. The sharp-clamp increments grow, so a positive-order finite peak extrapolation is unsupported.'},
        {text:'The second model suggests 0.067 mm, exceeding the displacement criterion. The original extrapolate leaves 0.065 − 0.063 = 0.002 mm reserve. Changing the support adds twice that much. Agreement under refinement of the first support model cannot resolve the fixture choice. Measure support motion under representative force and include its uncertainty.'},
        {text:'The original bore result does not close a whole-part stress requirement. Resolve the attachment footprint and edge geometry, examine a contact model for the pin, test material assumptions and report which evidence is still missing.'},
      ]},
  readings:[
    {title:'Abaqus, mesh convergence and a sharp attachment',url:'https://ceae-server.colorado.edu/v2016/books/gsa/ch04s04.html',lookFor:'Compare convergence of displacement and stress at different features in a connecting lug.'},
    {title:'COMSOL, singularities and stress concentrations',url:'https://www.comsol.com/blogs/singularities-in-finite-element-models-dealing-with-red-spots',lookFor:'Identify how a sharp support can create a mesh-sensitive maximum.'},
    {title:'Abaqus benchmark, circular hole under uniaxial tension',url:'https://ceae-server.colorado.edu/v2016/books/bmk/ch01s18ach131.html',lookFor:'Check the loading and normalization in a separate circular-hole benchmark.'},
    {title:'MIT 2.092, the analysis process',url:'https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec02/',lookFor:'Organize the final analysis around the physical question and the chosen model.'},
  ],
} satisfies Week
