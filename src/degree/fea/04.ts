import figures from '../figures/fea/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Distributed loads, thermal strain and order',
  question:'Which nodal loads reproduce the work of a distributed force, and why can heating create a nodal force pair on a free bar?',
  goals:['Integrate consistent element loads and test their virtual work.','Treat a prescribed thermal strain as an initial strain with a signed equivalent load.','Distinguish adding elements from increasing interpolation order.'],
  needs:['Linear shape functions and virtual work','Free thermal strain','Polynomial integration'],
  workshop:'05-03',
  sections:[
    {title:'Match work for every available displacement pattern',steps:[
        {text:'Replacing a line load by forces at the nodes must reproduce its work under every test field in the chosen element space. For a two-node linear bar, a uniform test displacement checks the total force and a linearly increasing test checks its first moment along the bar.'},
        {text:'For a line load interpolated between end intensities q₁ and q₂ over length ℓ, integrate each shape function times the load. Load units are force per length.',math:String.raw`\mathbf f_q=\frac{\ell}{6}\begin{bmatrix}2q_1+q_2\\q_1+2q_2\end{bmatrix}`},
        {text:'For a load growing linearly from zero to q₂, set s = x/ℓ. The right share is ℓq₂∫₀¹ s² ds = ℓq₂/3. Divide by the total ℓq₂/2 to see why the right node receives two thirds and the left only one third. An equal split preserves the resultant but changes the work under a stretching test field.'},
      ]},
    {title:'Separate total strain from elastic strain',steps:[
        {text:'For a uniform temperature increment ΔT, thermal strain εₜ equals αΔT. The displacement gradient measures total strain. Only the portion remaining after subtracting free thermal strain enters the linear stress law.',math:String.raw`\sigma=E(Bu-\varepsilon_T),\qquad \varepsilon_T=\alpha\Delta T`},
        {text:'Substituting the stress into virtual work and moving the known strain term to the load side gives an equivalent vector. For a constant two-node element it is a self-equilibrated pair.',math:String.raw`\mathbf f_T=\int_0^\ell B^TEA\varepsilon_T\,dx=EA\varepsilon_T\begin{bmatrix}-1\\1\end{bmatrix}`},
        {text:'This is an algebraic representation of thermal strain. It creates the free expansion of a singly anchored bar without creating a net force. With both ends fixed, displacements vanish, the supports react against the equivalent pair and the actual stress is compressive for positive heating.'},
        {text:'Predict the signs in this restrained example. The modulus is in MPa and the last result is the right reaction in newtons.',program:{source:String.raw`E, A = 70000, 50
free_strain = 20e-6 * 30
stress = E * (0 - free_strain)
print(round(stress), round(stress * A))`,output:'-42 -2100',explain:'Zero total strain leaves a negative elastic strain under heating. The right support pushes back toward the left.'}},
      ]},
    {title:'Increase approximation order deliberately',steps:[
        {text:'Subdivide elements to reduce their characteristic size h, or increase polynomial order p inside each element. A three-node quadratic bar uses endpoint and midpoint displacements. In a normalized coordinate s from 0 to 1 its three shape functions are listed in spatial order.',math:String.raw`N_1=(1-s)(1-2s),\qquad N_2=4s(1-s),\qquad N_3=s(2s-1)`},
        {text:'Check the values at s = 0, 0.5 and 1. Integrating these functions distributes a uniform load in the ratio 1 to 4 to 1. The midpoint test motion contributes work even when both endpoint motions are zero.'},
        {text:'For constant EA and uniform line load the exact displacement is quadratic. A correctly integrated quadratic element can represent it on a smooth span. Put a node at a material discontinuity or concentrated force so the approximation can accommodate a slope change.'},
      ]},
    {title:'Can zero thermal nodal forces hide a moving midpoint?',steps:[
      {text:'A 300 mm uniform bar has EA = 2 MN and α = 10 μm/(m·K). Its left end is fixed and the right end is free. With s = x/L, impose a temperature change of 48s − 24 kelvin throughout each cross section. No mechanical loads act.'},
      {text:'A linear element uses constant shape derivatives. Its thermal vector therefore depends on the average temperature change. Here that average is zero.',
        math:'\\mathbf f_T=EA\\alpha\\begin{bmatrix}-1\\\\1\\end{bmatrix}\\int_0^1(48s-24)\\,ds=\\mathbf0'},
      {text:'The element gives zero displacement everywhere. Evaluating EA times total strain minus EA times thermal strain at the ends would give +480 N and −480 N. But axial equilibrium requires constant force, and the free tip requires zero.'},
      {text:'Integrate the free strain to recover the exact motion. The midpoint moves left by 0.018 mm while the tip stays put.',
        math:'u(s)=L\\alpha(24s^2-24s)'},
      {text:'A correctly integrated quadratic element can reproduce the curve. A check of only tip motion and reaction would never expose this error.'}
    ]},
  ],
  worked:[
    {title:'Replace a triangular loading',prompt:'A two-node bar of length 180 mm experiences axial line load rising linearly from zero to 6 N/mm. Compute both consistent nodal loads and test the virtual work when the right end moves 0.1 mm and the left remains fixed.',
      steps:[
        {text:'The resultant is half of 180(6) = 540 N. The formula gives 180 N at left and 360 N at right.'},
        {text:'The nodal virtual work is 360(0.1) = 36 N·mm.'},
        {text:'The distributed work is the integral of 6s times 0.1s over 180 ds, giving the same 36 N·mm.'},
      ],check:'Splitting the load equally would give only 27 N·mm for this virtual motion despite passing the total force check.'},
    {title:'Compare free and restrained heating',prompt:'A 500 mm bar with E = 200 GPa, A = 80 mm² and α = 12 μm/(m·K) is heated by 40 K. Compare a fixed left end with a free right end against two fixed ends.',
      steps:[
        {text:'Free thermal strain is 0.00048. The equivalent nodal pair has magnitude 200000(80)(0.00048) = 7680 N.'},
        {text:'Allowing the right end to move gives 0.240 mm extension, zero elastic strain and zero stress.'},
        {text:'Fixing both ends gives total strain zero. Elastic strain is −0.00048 and stress is −96 MPa.'},
      ],check:'The fixed bar carries 7680 N of compression. Left reaction on the bar is positive and right reaction negative, balancing with zero net axial force.'},
    {
      title:"A heated pair that loads itself",
      prompt:"Two initially stress-free bars, each 400 mm long, connect a rigid wall to one rigid cap guided in translation. Bar A has EA = 7.00 MN and expansion coefficient 20 microstrain per kelvin. Bar B has EA = 14.0 MN and 12 microstrain per kelvin. Both warm by 50 K. The cap carries no external axial force. Find its travel and the signed axial force in each bar, taking extension and tension as positive.",
      steps:[
        {text:"Calculate each free thermal extension before joining the nodes. Bar A would extend 0.400 mm and B would extend 0.240 mm. Their axial stiffnesses are 17,500 and 35,000 N/mm."},
        {text:"At the shared cap both total extensions equal u. Elastic force depends on the difference between u and the free extension. Balance the two forces.",math:"17500(u-0.400)+35000(u-0.240)=0\\quad\\Rightarrow\\quad u\\approx0.29333\\ \\mathrm{mm}"},
        {text:"A is compressed relative to its free state and carries about −1.867 kN. B is stretched beyond its free state and carries +1.867 kN. The stiffer bar pulls the common displacement closer to its own expansion."},
      ],
      check:"The free lengths would differ by 0.160 mm. Equal and opposite forces close that difference through the sum of the two compliances. Dividing 0.160 by (1/17500 + 1/35000) gives the same force magnitude.",
    },
  ],
  practice:[
    {kind:'number',label:'Right nodal force',unit:'N',value:240,abs:0.1,slips:[
        {value:210,feedback:'This is half the resultant. A growing load does more work at the right node.'},
      ],prompt:'A linear two-node bar of length 120 mm carries a positive axial line load rising linearly from 2 N/mm at the left end to 5 N/mm at the right. Find the consistent force at its right node.',hint:'Integrate the load times the shape function that increases from zero to one.',
      solution:[
        {text:'The right share is 120(2 + 2 × 5)/6 = 240 N.'},
        {text:'The left share is 120(2 × 2 + 5)/6 = 180 N.'},
      ],check:'Together they give 420 N, the length times the average intensity.'},
    {kind:'number',label:'Restrained thermal stress',unit:'MPa',value:42,abs:0.03,slips:[
        {value:-42,feedback:'This sign would correspond to restrained heating. Cooling causes the bar to pull on its supports.'},
      ],prompt:'A uniform bar is fixed at both ends and cooled by 30 K. Let E = 70 GPa and α = 20 μm/(m·K). Find signed axial stress, taking tension as positive.',hint:'Cooling produces a negative free strain. The actual total strain is zero.',
      solution:[
        {text:'The thermal strain is −0.00060.'},
        {text:'Elastic strain is 0 − (−0.00060) = +0.00060. Stress is 70000(0.00060) = +42 MPa.'},
      ],check:'An end released to contract would restore the free motion and reduce the ideal stress to zero.'},
    {kind:'choice',correct:0,options:[
        {text:'Join two continuous elements at the area step.',feedback:'The two neighboring elements can have different strains while transmitting the same axial force.'},
        {text:'Average the area and use one constant strain everywhere.',feedback:'A single strain at one averaged area loses the actual strain jump.'},
        {text:'Constrain both sides of the area step to zero displacement.',feedback:'An internal change of area does not add an external support.'},
      ],prompt:'A bar changes cross-sectional area abruptly halfway along its length under an end force. Which first change is most useful when a single polynomial element gives a smooth strain across the step?',hint:'Determine which physical quantity must remain continuous at the step when no point load acts there.',
      solution:[
        {text:'Axial force must match across the transition, while strain is force divided by EA.'},
        {text:'A shared node permits the displacement slope to change without introducing a gap.'},
      ],check:'This axial representation can reproduce section averages. A local stress concentration at the shoulder still needs additional geometry.'},
    {kind:'number',label:'Midpoint load',unit:'N',value:400,abs:0.05,slips:[
        {value:200,feedback:'Equal thirds preserve total load but fail the independent midpoint virtual motion.'},
      ],prompt:'A quadratic bar with a midpoint node spans 200 mm. For uniform 3 N/mm axial line load, find the consistent midpoint force.',hint:'Integrate the midpoint shape 4s(1 − s) over the unit interval.',
      solution:[
        {text:'The midpoint shape has integral 4(1/2 − 1/3) = 2/3.'},
        {text:'The load is two thirds of 3(200), giving 400 N.'},
      ],check:'The two end nodes each receive 100 N, recovering 600 N in total.'},
  ],
  assignment:{title:'Audit a heated tie under self-loading',brief:'A 300 mm bar of EA = 300000 N is fixed at the left and free at the right. Apply a uniform +2 N/mm axial line load and a temperature change giving free strain +0.0004. Assume small strain, constant properties and no other loads.',
    deliverables:['Compute the mechanical and thermal nodal vectors for one linear element. Solve for end displacement and reaction.','Compare the element elastic force with the true force at the center and at both ends.','Use the exact field to predict the displacement of a midpoint node in one quadratic element. Quantify the difference from linear interpolation.'],
    review:[
        {text:'Mechanical loads are (+300,+300) N and thermal terms (−120,+120) N. Right displacement is 420/(300000/300) = 0.420 mm. The reaction is −420 − (300 − 120) = −600 N.'},
        {text:'The element elastic force is 300000(0.420/300 − 0.0004) = 300 N. Cut a section at x and isolate the free segment. Its remaining line load requires a tensile force 2(300 − x) = 600 − 2x N. Uniform heating adds no force here because the right end can move. The constant estimate is exact at the center and differs by 300 N at either end.'},
        {text:'Integrate total strain to obtain u(x) = (600x − x²)/300000 + 0.0004x in mm. At 150 mm the exact displacement is 0.285 mm. The exact field is quadratic, so one quadratic element with exact integration reproduces it. The midpoint discrepancy comes from the mechanical term −x²/300000. A linear element already captures the thermal term.'},
        {text:'Linear interpolation gives 0.210 mm at the midpoint, 0.075 mm too low, despite exact end displacement and force balance.'},
      ]},
  readings:[
    {title:'University of Florida EML 4507, weighted residual and energy methods',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter2.pdf',lookFor:'Check how interpolation determines consistent loading in a one-dimensional weak form.'},
    {title:'University of Florida EML 4507, spring, bar and truss elements',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter1.pdf',lookFor:'Compare mechanical and thermal load contributions to a bar formulation.'},
    {title:'University of Illinois, axial loading and thermal effects',url:'https://mechref.engr.illinois.edu/sol/axial.html',lookFor:'Relate thermal expansion, constraint and elastic stress.'},
  ],
} satisfies Week
