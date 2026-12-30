import figures from '../figures/statics/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Spatial supports and three-dimensional equilibrium',
  question:'A cable holds a hatch open. How can moving a tool leave the cable tension unchanged but overload a hinge?',
  goals:[
    'Translate ideal spatial joints and bearings into a defensible set of reaction components.',
    'Use a moment projection to isolate one unknown without solving all six equations together.',
    'Test an entire set of vector balances, including the moment that a free shaft cannot resist.',
  ],
  needs:['Cross products and moments about an oriented line','Planar support models','Unit vectors and vector magnitudes'],
  workshop:'01-02',
  onPaper: {
    after:"Count a direction only once",
    title:"How high can a side load act on a locating fixture?",
    ask:"All coordinates are in meters. A rigid part sits on frictionless pads pushing along +z at (0,0,0), (0.6,0,0) and (0,0.4,0). Side stops push along +y at (0,0,0.05) and (0.6,0,0.05), and along +x at (0,0.2,0.1). Each contact can only push. Weight 600 N acts down through x = 0.2, y = 0.1. A force (−100,−150,0) N acts at (0.3,0.2,h). For 0.10 ≤ h ≤ 0.60, find the greatest height allowing static balance. Check all six contacts.",
    steps:[
      {text:"Call the floor reactions A, B, C in the listed order. Horizontal force balance gives 100 N at the x stop and a total of 150 N at the two y stops. Balance the z moment about the origin to obtain the second y reaction E.",
        math:"0.6E-0.2(100)+0.3(-150)-0.2(-100)=0\\quad\\Rightarrow\\quad E=75\\ \\mathrm N"},
      {text:"The other y stop also carries 75 N. For the x moment, C opposes the weight moment. Include both the applied side load and the y stops at their own heights.",
        math:"0.4C-60+150h-0.05(150)=0\\quad\\Rightarrow\\quad C=(67.5-150h)/0.4"},
      {text:"Requiring C ≥ 0 limits h to 0.45 m. Check the y moment and the remaining vertical force balance at this height, with forces in newtons.",
        math:"B=\\frac{120+0.1(100)-100h}{0.6}=\\frac{425}{3},\\qquad A=600-B-C=\\frac{1375}{3}"},
      {text:"At 0.45 m both A and B are positive and C has just unloaded. All side reactions remain positive. A greater height would require the third pad to hold the part down."},
    ],
    verify:"About the floor line through A and B, the y forces supply a couple of 150(0.45 − 0.05) = 60 N·m, exactly balancing the weight moment without help from C. The x forces have no moment about that line.",
  },
  sections:[
    {title:'Model the freedoms of an actual connection',steps:[
      {text:'A rigid body in space can translate in three directions and rotate about three independent axes. A ball-and-socket joint fixes one point while permitting rotation. Its ideal reaction has three force components and no couple. A clamp can also transmit three moment components.'},
      {text:'Consider two short, self-aligning bearings on a common x axis. An ideal smooth journal supplies transverse forces in y and z. A locator can additionally react axial force in x. Unless explicitly restrained, both allow spin about x. Real bearings may have thrust or moment capacities that require a different model.'},
      {text:'Using one axial locator and one axially floating bearing leaves five reaction components. Those five can constrain five freedoms. To hold a nonzero applied torque about x, a separate connection must prevent spin. If both bearings locate axially, the sharing of thrust usually needs deformation or installation information.'},
    ]},
    {title:'Use geometry to eliminate reactions',steps:[
      {text:'Choose a point A on a support axis. Form six scalar equations from two vector balances. Include true applied couples directly in the moment sum.',math:String.raw`\sum\mathbf F=\mathbf0,\qquad\sum(\mathbf r_{Ai}\times\mathbf F_i)+\sum\mathbf M_i=\mathbf0`},
      {text:'A force applied at another point B on the same axis has no moment projected along that axis. Neither support force enters that one projected equation. A cable with an off-axis line often becomes the only unknown left.'},
      {text:'For an x axis through both supports, a force applied at (x, y, z) supplies the moment below. Its x coordinate disappears. A hanging load can therefore move parallel to the hinge without changing its opening moment.',math:String.raw`M_x=yF_z-zF_y`},
      {text:'The remaining moments about y and z still depend on x. Use them to split transverse reactions. Then solve the three force balances. Check any moment equation you did not use, even if it contains no unknown.'},
    ]},
    {title:'Count a direction only once',steps:[
      {text:'A cable at an arbitrary angle can have three nonzero force components, but the geometry supplies their ratios. Use one tension unknown. A bearing with two transverse components instead has an unknown direction within its reaction plane.'},
      {text:'A rating on total transverse force applies to the magnitude of the combined components. Two components each below the rating can produce an excessive resultant. Distinguish a radial criterion from a criterion on the full force.',math:String.raw`R_{\rm radial}=\sqrt{R_y^2+R_z^2},\quad R_{\rm total}=\sqrt{R_x^2+R_y^2+R_z^2}`},
      {text:'Use three-dimensional point coordinates when reactions act on different lines. Solving two plane views independently works only if the shared quantities and any moments from out-of-plane offsets remain consistent.'},
    ]},
    {title:'Does the mount resist every turning direction?',steps:[
      {text:'A light rigid platform has a ball joint at O and three axial links with spherical ends. Each can push or pull. With O as the origin, the links attach at A = (0, 0.40, 0), B = (0, 0, 0.30) and C = (0.20, 0.10, 0) in meters. Take positive link forces along +z, +x and (0, 3, 4)/5 respectively. The only applied load is a couple (−10, 1, −3) N·m.'},
      {text:'The ball joint supplies no moment about O. Cross each attachment vector with its link’s positive unit direction. The three vectors below give the moments per unit force, in meters.',
        math:'\\begin{aligned}\\mathbf m_A&=(0.40,0,0)\\\\\\mathbf m_B&=(0,0.30,0)\\\\\\mathbf m_C&=(0.08,-0.16,0.12)\\end{aligned}'},
      {text:'Only link C supplies a z moment. Use that equation first, then keep both other contributions from C. With forces in newtons, the three moment balances require',
        math:'\\begin{aligned}0.12F_C&=3\\\\0.40F_A+0.08F_C&=10\\\\0.30F_B-0.16F_C&=-1\\end{aligned}'},
      {text:'The forces are 25 N at C, 20 N at A and 10 N at B. Add their force vectors and reverse the sum to obtain the joint reaction (−10, −15, −40) N.'},
      {text:'Now direct positive link C along +z. Its moment arm vector becomes (0.10, −0.20, 0) m. Three unknown link forces remain, yet none can oppose the applied z moment. As C approaches this orientation from its original direction, the required force grows without bound.'}
    ]},
  ],
  worked:[
    {title:'Split forces between two bearings',prompt:'A massless horizontal shaft lies along x. A locator A at x = 0 can react all three force components. A floating bearing B at x = 1.00 m reacts only in y and z. Two loads act on the centerline, (−100, −240, −320) N at x = 0.200 m and (0, 150, −100) N at x = 0.800 m. Neither bearing supplies a couple. Find both reactions.',steps:[
      {text:'Every force intersects the shaft axis. The x moment equation is already satisfied. Moments about y use −xFz and those about z use xFy.',math:String.raw`\begin{aligned}0&=0.2(320)+0.8(100)-B_z\\0&=0.2(-240)+0.8(150)+B_y\end{aligned}`},
      {text:'The two applied moments about z sum to −48 + 120 = 72 N·m. Bearing B must supply the opposite moment, hence the negative y force. Both applied z forces contribute the same sense about y, giving B a positive z force. The result is (0, −72, 144) N.'},
      {text:'Force balance gives A = (100, 162, 276) N. Only A can react the axial load.'},
    ],check:'The total support force is (100, 90, 420) N. A separate 5 N·m drive torque about x would remain unbalanced with these supports alone.'},
    {title:'Choose the useful cable component',prompt:'A light horizontal platform is hinged along x by a locator at A = (0, 0, 0) and a floating bearing at B = (1.2, 0, 0) m. A 600 N downward load acts at (0.6, 0.4, 0) m. A cable joins (1.2, 0.8, 0) to (1.2, 0, 0.6) m. Take z upward. Find tension and reactions.',steps:[
      {text:'The cable unit direction is (0, −0.8, 0.6). About the hinge only its upward component contributes. The bearing forces disappear.',math:String.raw`0.8(0.6T)-0.4(600)=0\quad\Rightarrow\quad T=500\,\mathrm N`},
      {text:'The cable pulls 400 N toward negative y and 300 N upward. About y through A, the tool and cable moments are +0.6(600) and −1.2(300) N·m. They cancel, leaving Bz = 0. About z the balance is 1.2Bᵧ − 1.2(400) = 0 with forces in N, giving Bᵧ = +400 N.'},
      {text:'The locator carries the remaining 300 N upward. The floating bearing carries a nonzero transverse force even though its vertical reaction vanishes.'},
    ],check:'The 300 N cable lift acts at twice the load’s y offset. Equal hinge moments are obtained from unequal vertical forces.'},
    {
      title:"Move the thrust line to balance two radial loads",
      prompt:"A light indexing column has bearings at A = (0, 0, 0) and B = (0, 0, 0.40) m. Both provide radial forces, A also takes thrust, and a brake supplies only a z couple. A single load (−120, 0, −600) N acts at (e, 0.050, 0.30) m in right-handed axes. Choose e from 0 to 0.060 m to minimize the larger radial bearing force. What couple must the brake supply?",
      steps:[
        {text:"Take moments about A. Sliding the load in x changes the y moment of the thrust. Its x moment and the twisting moment stay fixed.",math:"\\mathbf M_{A,F}=(-30,\\,600e-36,\\,6)\\ \\mathrm{N\\,m}"},
        {text:"The brake applies −6 N·m about z. Bearing B adds (−0.40Bᵧ, 0.40Bₓ, 0) in N·m. Use moments to get B, then force balance to get A. Use newtons and meters.",math:"B_y=-75,\\quad B_x=90-1500e,\\qquad A_y=75,\\quad A_x=120-B_x"},
        {text:"Both radial loads have the same absolute y component. Their x components sum to 120 N, so at least one has magnitude 60 N or more. Make them both +60 N to achieve that lower bound."},
        {text:"Select e = 20 mm. Each bearing then takes about 96.05 N radially. The additional 600 N thrust on A is outside the stated objective.",math:"R_A=R_B=\\sqrt{60^2+75^2}\\ \\mathrm N"},
      ],
      check:"Canceling the y moment instead would put e at 60 mm. That would remove the x reaction at B but raise the radial load at A to about 141.5 N.",
    },
  ],
  practice:[
    {kind:'number',label:'Signed x moment',unit:'N·m',value:-86,abs:0.05,
      prompt:'A handle at (0.400, 0.300, 0.200) m receives (120, 100, −220) N. Find the signed moment about the positive x axis through the origin.',
      hint:'Use yFz − zFy. A force parallel to the selected axis makes no contribution about that axis.',
      slips:[{value:-66,feedback:'The downward component gives that contribution. Include the horizontal force along y at a height of 0.200 m.'}],
      solution:[
        {text:'The vertical force contributes −66 N·m. The y force contributes −20 N·m.'},
        {text:'Their sum is −86 N·m. Sliding the application point parallel to the x axis would preserve this one component.'},
      ],check:'Recomputing from a different origin on the same x axis leaves y and z unchanged.'},
    {kind:'choice',prompt:'A shaft is held by two ideal ball-and-socket joints at distinct points A and B. What can be determined about the response to a pure applied couple around line AB?',
      options:[
        {text:'Six force unknowns suffice to balance the couple.',feedback:'Project moments onto AB. Both force application points lie on that axis.'},
        {text:'Opposite thrust forces along AB can cancel the couple.',feedback:'Collinear forces have zero couple arm. Axial thrust cannot supply a twisting moment.'},
        {text:'The supports cannot balance a couple about AB.',feedback:'Neither support transmits a couple, and each support force has zero projected moment about AB.'},
      ],correct:2,hint:'Imagine rotating the body around AB while keeping the two joint centers fixed.',
      solution:[
        {text:'The two ideal joints leave rotation about their connecting line free. Every support reaction has zero moment component along that line.'},
        {text:'The applied axial couple remains, so static equilibrium is impossible. An additional moment restraint or an off-axis force is needed.'},
      ],check:'Six listed unknowns can hide a free rotation and a redundant axial restraint at the same time.'},
    {kind:'number',label:'Transverse reaction magnitude at B',unit:'N',value:125,abs:0.2,
      prompt:'Two short bearings at x = 0 and x = 0.800 m support a light shaft. Bearing B is at the larger x. A centerline force (0, −120, −160) N acts at x = 0.500 m. Find the radial reaction magnitude at B. Both bearings supply only transverse forces.',
      hint:'The y and z loads have the same x coordinate. Each component produces the same fraction of its balancing reaction at B.',
      slips:[{value:200,feedback:'This is the applied load magnitude. Moment balance sets how much of it reaches B.'},{value:100,feedback:'This is the vertical component at B. Combine both transverse components.'}],
      solution:[
        {text:'Moments about the left bearing give Bᵧ = 120(0.500/0.800) = 75 N and Bz = 160(0.500/0.800) = 100 N.'},
        {text:'Their resultant is √(75² + 100²) = 125 N.'},
      ],check:'The other bearing carries 75 N in the same transverse direction. The two resultants add to 200 N.'},
    {kind:'number',label:'Required tension',unit:'N',value:750,abs:0.1,
      prompt:'A hinge permits rotation about the x-axis, with positive z vertically upward. A 600 N downward force acts at y = 0.600 m. A cable at y = 0.800 m and z = 0 has z direction cosine +0.600. No other interaction has a moment about x. Find the tension needed for the axial moment balance.',
      hint:'The cable’s full tension does not act vertically. Compute its x moment per newton first.',
      slips:[{value:450,feedback:'This is the upward force needed at the cable attachment. Divide by the vertical direction cosine.'}],
      solution:[
        {text:'The applied hinge moment is −360 N·m. The cable contributes 0.800 × 0.600 = 0.480 N·m per newton of tension.'},
        {text:'Balancing the moments requires 360/0.480 = 750 N.'},
      ],check:'The cable lifts with 450 N at a larger arm than the original 600 N load.'},
  ],
  assignment:{
    title:'Mark the usable strip on a hinged hatch',
    brief:'A horizontal hatch is held by ideal supports at A = (0, 0, 0) and B = (1.50, 0, 0) m. A supplies three forces and B only y and z forces. A cable runs from (1.50, 1.00, 0) to (0.75, 0, 1.50) m. The hatch weighs 480 N at (0.75, 0.50, 0) m. A 240 N tool sits at (x, 0.75, 0) with 0 ≤ x ≤ 1.50 m. Take z upward. Limit the cable tension to 560 N, the full reaction magnitude at A to 450 N and the radial magnitude at B to 210 N.',
    deliverables:[
      'Find the cable force vector from moment balance about the hinge axis. Explain why moving the tool along its strip leaves this vector unchanged.',
      'Derive both bearing vectors as functions of x. Determine the whole allowable interval and identify the governing limit.',
      'Recommend the smallest admissible x in whole centimeters. Verify both reaction magnitudes there and explain what would change if A could float along x too.',
    ],
    review:[
      {text:'The cable direction is (−3, −4, 6)/√61. Its upward force must supply the moment 480(0.50) + 240(0.75) = 420 N·m at a 1 m arm. The cable force is (−210, −280, 420) N with magnitude 546.72 N. Moving the tool in x leaves its y arm unchanged.'},
      {text:'About z through A the cable contributes 1.50(−280) − 1.00(−210) = −210 N·m. Hence 1.50Bᵧ = 210. About y the balance is −1.50Bz + 0.75(480) + 240x − 1.50(420) = 0. Use x in meters and forces in newtons. Force balance now gives the components of A.',math:String.raw`\begin{aligned}\mathbf B&=(0,140,160x-180)\\\mathbf A&=(210,140,480-160x)\end{aligned}`},
      {text:'The B criterion requires |160x − 180| ≤ √(210² − 140²). The lower endpoint is approximately 0.14672 m and the upper one exceeds the end of the strip at 1.50 m. At A, impose (480 − 160x)² ≤ 450² − 210² − 140². The vertical component at A stays positive, so the allowable strip starts at (480 − √(450² − 210² − 140²))/160 ≈ 0.671508 m and ends at 1.50 m. At 0.67 m the full reaction exceeds 450 N.'},
      {text:'Choose x = 0.68 m. A carries about 448.88 N and B about 157.07 N. Releasing the axial restraint at A as well would leave the −210 N axial cable component unbalanced.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 5.5, 3D Rigid Body Equilibrium',url:'https://engineeringstatics.org/Chapter_05-3d-rigid-body-equilibrium.html',lookFor:'Identify which support conditions in a spatial problem can transmit force along the shaft.'},
    {title:'Engineering Statics, 4.4, 3D Moments',url:'https://engineeringstatics.org/Chapter_04-moments-in-three-dimensions.html',lookFor:'Choose a convenient point on the selected axis before forming a point moment.'},
  ],
} satisfies Week
