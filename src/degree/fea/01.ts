import figures from '../figures/fea/01'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Choosing a model and a benchmark',
  question:'A finite element model predicts 0.16 mm of movement where a hand calculation predicts 0.12 mm. Which assumption would you test first?',
  goals:['Select dimensionality and degrees of freedom from the physical question.','Establish a signed equilibrium and stiffness benchmark before discretization.','Separate numerical verification from agreement with physical data.'],
  needs:['Axial stress and elastic extension','Equilibrium of forces and moments','Consistent unit systems'],
  workshop:'05-01',
  onPaper: {
    after:"Set a quantitative reference",
    title:"Swap the load and the probe",
    ask:"Could both runs come from the same linear elastic mesh? At bracket ports A and B, positive force and probe travel share a direction at each port. A +150 N load at A alone gives −0.12 mm at B. A +100 N load at B alone gives −0.06 mm at A. Treat results as exact. Assume small motion, fixed supports, an unchanged mesh and no initial stress.",
    steps:[
      {text:"Imagine applying both loads slowly, first A and then B. Compare with the reverse order. The final elastic energy is the same. Each load’s work on its own displacement is also unchanged."},
      {text:"The load applied first stays constant while the second moves its point of application. Its extra work has no factor of one half. Let u(A,B) be travel at A due to load B alone.",
        math:"\\begin{aligned}P_Au(A,B)&=P_Bu(B,A)\\\\(150\\ \\mathrm N)u(A,B)&=100(-0.12)\\ \\mathrm{N\\,mm}\\end{aligned}"},
      {text:"The second run should give −0.08 mm. The reported cross terms disagree in N·mm. Check the probe coordinates, load directions and restraints used in each run.",
        math:"150(-0.06)=-9\\ne-12=100(-0.12)"},
    ],
    verify:"Scale each test to +300 N. Reciprocity would give the same displacement at the other port. Instead the two predictions are −0.24 and −0.18 mm. A gap that closes in only one test would invalidate this comparison.",
  },
  sections:[
    {title:'Define the output before building the mesh',steps:[
        {text:'Finite element analysis replaces a continuous field by a finite collection of unknowns. A structural displacement formulation usually solves for nodal translations and sometimes rotations. Interpolation inside small regions called elements gives displacements between nodes. Differentiating that field gives strains, which a material law turns into stresses.'},
        {text:'State the physical output and where it is measured. Extension of an inline transducer between reference marks, local strain under a bonded gauge and peak shear in the adhesive are three different questions. The same mesh can be excellent for one and incapable of answering another.'},
        {text:'A straight axial bar is adequate for mean elongation under centered tension far from its ends. A beam allows bending rotations and transverse displacement. A planar continuum can resolve a hole in a thin web. A three-dimensional representation may be needed for through-thickness contact or an adhesive edge.'},
        {text:'Specify loading, support compliance, temperature and whether deformation alters the load path. Begin with a model simple enough to check. Add physical detail when an output needs it and compare each revision with the previous baseline.'},
      ]},
    {title:'Set a quantitative reference',steps:[
        {text:'A uniform prismatic bar with Young modulus E, area A and length L extends under a centered tensile force P. Under linear elasticity the stress is P/A and strain is stress divided by E. Multiplying strain by length gives extension.',math:String.raw`u=\frac{PL}{EA},\qquad k=\frac{P}{u}=\frac{EA}{L}`},
        {text:'Combine this with whole-body equilibrium. With a positive axial force at the right and a fixed left end, the left support exerts a negative reaction. The stored elastic energy of a linearly loaded bar is half the final force times displacement.',math:String.raw`R=-P,\qquad U=\tfrac12 Pu`},
        {text:'Check all dimensions. In an N and mm model, stress and modulus are in N/mm², numerically MPa, and energy is in N·mm. One N·mm equals 0.001 J. For dynamics the consistent mass unit in this system is N·s²/mm, or 1000 kg.'},
      ]},
    {title:'Use a discrepancy to discriminate between models',steps:[
        {text:'Numerical verification asks whether the equations chosen are being solved correctly. Check signs, units, reactions, simple exact solutions and changes under mesh refinement. A solver residual near zero establishes that the assembled algebraic equations have been satisfied to a tolerance. It says little about the choice of physical boundary conditions.'},
        {text:'Validation compares predictions with appropriate observations. Check the same quantity under the same fixture, loading and instrument locations. Include uncertainty in both inputs and measurement. Several physical explanations can fit one displacement.'},
        {text:'For a possible fixture effect, move the reference from the actuator to marks on the part. For an uncertain modulus, compare a second specimen length under the same load. The next measurement should distinguish alternatives that predict the same original reading.'},
      ]},
  ],
  worked:[
    {title:'Check a transducer against the fixture',prompt:'A bonded inline sensor has a 200 mm uniform active bar of area 50 mm² and E = 200 GPa. The applied tension is 6 kN. A simulated displacement between machine grips is 0.160 mm. Can series compliance explain the difference from bar extension?',
      steps:[
        {text:'In N and mm the expected bar extension is 6000(200)/(200000 × 50) = 0.120 mm. Stress is 120 MPa.'},
        {text:'The extra travel is 0.040 mm. A combined grip compliance of 0.040/6 ≈ 0.00667 mm/kN would account for it, equivalent to 150 kN/mm.'},
        {text:'This is one possible explanation. Calculate the displacement difference between nodes at the active bar ends and compare it with a measurement at those marks.'},
      ],check:'Elastic energy is 0.36 J in the bar and 0.12 J in the candidate grip spring. Their sum agrees with half the load times total travel.'},
    {title:'Catch a missing thickness',prompt:'A thin strip is 80 mm long, 20 mm wide and 4 mm thick. Its modulus is 70000 MPa. Under a 2800 N axial resultant a plane stress model predicts 0.160 mm displacement. Examine a possible unit-thickness setting.',
      steps:[
        {text:'The intended area is 20(4) = 80 mm², so the axial extension should be 2800(80)/(70000 × 80) = 0.040 mm.'},
        {text:'At a modeled thickness of 1 mm with unchanged total force, the area falls to 20 mm². Extension rises to 0.160 mm.'},
        {text:'Inspect both the thickness and whether the load was entered as a total force or an edge traction. At a fixed traction of 2800/80 = 35 MPa, the 1 mm model instead receives only 700 N. Its strain stays the same and the predicted extension returns to 0.040 mm.'},
      ],check:'A factor of four points to a testable hypothesis. Confirm it by inspecting the integrated force and section area rather than changing the modulus to fit the result.'},
    {
      title:"What the average of two strain readings can hide",
      prompt:"An elastic strip of rectangular area 120 mm² and depth 10.0 mm carries 4800 N in tension. Young’s modulus is 200 GPa. Over the same 80 mm gauge length, opposite faces extend by 20.8 and 11.2 μm. Assume uniform axial force and bending moment, plane sections and exact readings. Does a centered axial model capture the mean extension and the largest face stress? Estimate the magnitude of load eccentricity consistent with both readings.",
      steps:[
        {text:"Divide the two extensions by gauge length. The face strains are 260 and 140 microstrain. Their average agrees with the axial prediction.",math:"\\varepsilon_0=\\frac{4800}{200000(120)}=0.000200,\\qquad \\Delta L_0=16.0\\ \\mathrm{\\mu m}"},
        {text:"The strain difference is evidence of curvature. Multiply the strains by E to recover 52 and 28 MPa at the faces. A centered bar would report 40 MPa everywhere."},
        {text:"The bending contribution at either face has magnitude 12 MPa. For a rectangle, section modulus is area times depth divided by six. Equate the implied moment to force times eccentricity.",math:"|M|=12\\frac{120(10)}{6}=2400\\ \\mathrm{N\\,mm},\\qquad |e|=0.500\\ \\mathrm{mm}"},
      ],
      check:"The curvature magnitude from the gauges is 0.000120/10 = 0.000012 mm⁻¹. With I = 1000 mm⁴, the product EI times curvature recovers 2400 N·mm. A bending coordinate is necessary to represent the face difference.",
    },
  ],
  practice:[
    {kind:'number',label:'Expected extension',unit:'mm',value:0.15,abs:0.0005,slips:[
        {value:150,feedback:'The numerical modulus 200 is in GPa. In N/mm² it is a thousand times greater.'},
      ],prompt:'A 300 mm uniform rod of area 90 mm² and modulus 200 GPa carries 9 kN centered tension. Find the end-to-end elastic extension.',hint:'Use 200000 N/mm² with the geometry in mm.',
      solution:[
        {text:'Stress equals 9000/90 = 100 MPa. Strain is 100/200000 = 0.0005.'},
        {text:'The extension is 300(0.0005) = 0.150 mm.'},
      ],check:'Add 1 mm to both end displacements. Each absolute value changes, but the right displacement minus the left stays at 0.150 mm.'},
    {kind:'choice',correct:2,options:[
        {text:'Refine the same axial bar mesh until the edge shear stabilizes.',feedback:'Axial bar kinematics contain no local adhesive shear field to recover.'},
        {text:'Use average bar stress as the adhesive shear.',feedback:'The force transfer geometry and stress components differ.'},
        {text:'Model shear transfer across the bond.',feedback:'The local field requires compatible geometry, constitutive behavior and boundary conditions for the interface.'},
      ],prompt:'An axial bar element reproduces the exact elongation of a uniform rod. A design question now asks for adhesive shear near one edge of a bonded pad. Which conclusion follows?',hint:'Identify the fields the original model can represent.',
      solution:[
        {text:'The axial model supplies a useful global load or displacement check.'},
        {text:'A local model needs the pad, substrate and an appropriate interface law. Compare its transmitted force with the global balance.'},
      ],check:'Even this richer model may have a singular ideal edge. Define the output and physical length scale before relying on a peak.'},
    {kind:'number',label:'Support reaction',unit:'N',value:-1800,abs:0.1,slips:[
        {value:1800,feedback:'This is the resultant of the applied forces. The support must oppose it.'},
      ],prompt:'A model has one axial support at the left. Applied nodal forces are +2400 N at the right and −600 N at an intermediate point. In static equilibrium, what force does the support exert on the model?',hint:'Use the complete free body before evaluating internal element forces.',
      solution:[
        {text:'The applied forces sum to 2400 − 600 = 1800 N.'},
        {text:'The unique reaction is −1800 N.'},
      ],check:'Adding the reaction to the two applied forces gives zero without any information about stiffness.'},
    {kind:'number',label:'Elastic energy',unit:'J',value:0.2,abs:0.0005,slips:[
        {value:0.4,feedback:'The product of the final force and final displacement is twice the work for this linear ramp.'},
      ],prompt:'A linear elastic model with fixed supports has a single load that increases from zero to 2500 N. The displacement at the force in its direction reaches 0.160 mm. Find stored energy in joules.',hint:'Integrate the increasing load against displacement, converting millimetres to metres.',
      solution:[
        {text:'The average force during the linear ramp is 1250 N.'},
        {text:'Multiply by 0.000160 m to find 0.200 J.'},
      ],check:'An elastic unloading along the same path would return this amount of work.'},
  ],
  assignment:{title:'Isolate a load-train error',brief:'Two nominally identical material coupons have uniform areas of 40 mm² and active lengths of 100 and 250 mm. At 4 kN the measured grip separations increase by 0.105 and 0.180 mm. Assume a shared linear fixture compliance in series and a common unknown Young modulus. A proposed simulation uses E = 200 GPa with rigid grips. Treat these readings as exact for the fit.',
    deliverables:['Compute both simulated grip extensions and their signed discrepancies, defined as observation minus simulation.','Infer a modulus and a shared fixture compliance from both measurements. Predict a 160 mm coupon at 2 kN.','Propose a validation measurement that tests a different physical assumption from an additional exact fit to two readings.'],
    review:[
        {text:'Rigid grips predict 0.050 and 0.125 mm. Each measurement exceeds that prediction by 0.055 mm. A shared displacement contribution is plausible.'},
        {text:'For each coupon the grip motion is PL/(EA) + PC, where C is fixture compliance. Subtract the two observations at the same force to cancel PC. The extra 150 mm contributes 0.075 mm, giving strain 0.0005 under 100 MPa and E = 200 GPa. Fixture compliance is 0.055/4 = 0.01375 mm/kN.'},
        {text:'At 2 kN and 160 mm, bar extension is 0.040 mm and fixture movement is 0.0275 mm. Predicted grip travel is 0.0675 mm.'},
        {text:'Test the new coupon at several forces while measuring both the active span and grip motion. A force-dependent discrepancy or hysteresis would challenge the assumed shared linear compliance.'},
      ]},
  readings:[
    {title:'University of Florida EML 4507, an introduction to finite element analysis',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Lect01_Intro_FEM.pdf',lookFor:'Examine the relationship between structural idealization and a finite element calculation.'},
    {title:'MIT 2.092, the analysis process',url:'https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec02/',lookFor:'Distinguish the physical problem, the mathematical model and its numerical solution.'},
    {title:'University of Illinois, axial loading and thermal effects',url:'https://mechref.engr.illinois.edu/sol/axial.html',lookFor:'Build an independent extension benchmark from axial strain.'},
  ],
} satisfies Week
