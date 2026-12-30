import figures from '../figures/machine/07'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Eccentric fastener and weld groups',
  question:'Which fastener or section of weld sees the greatest shear when a bracket load misses the group center?',
  goals:['Reduce an offset load to a force and a signed couple.','Superpose direct and rotational shear vectors in an ideal fastener group.','Extend the elastic distribution to a weld throat and check force and moment closure.'],
  needs:['Planar moments about a point','Vector components and length','Centroids and integration'],
  workshop:'04-01',
  onPaper: {
    after:"Model the small rotation",
    title:"Three bearing pins with unequal stiffness",
    ask:"Can one pin carry more shear than the total applied load? A rigid plate has engaged pins at x = 0, 40 and 80 mm on one horizontal line. Treat them as linear springs in either direction with in-plane stiffnesses k, k and 2k. Apply 880 N downward at x = 90 mm. Ignore friction. Report vertical forces transmitted to the support, positive upward.",
    steps:[
      {text:"Let w be each stiffness divided by k. Locate the center where a pure small rotation gives zero net force. Direct load divides in proportion to w.",
        math:"\\bar x=\\frac{0+40+2(80)}{4}=50\\ \\mathrm{mm}"},
      {text:"Take moments about this center. Weight each squared lever arm by its relative stiffness.",
        math:"\\begin{aligned}M&=-880(90-50)=-35200\\ \\mathrm{N\\,mm}\\\\J_w&=50^2+10^2+2(30^2)=4400\\ \\mathrm{mm^2}\\end{aligned}"},
      {text:"Add direct shear to the force from rotation. The rotation term scales with w times the signed arm. Its coefficient M/Jw is −35200/4400 = −8 N/mm, adding downward force on the right. Use x in mm.",
        math:"\\begin{aligned}f_y&=w[-220-8(x-50)]\\ \\mathrm N\\\\(f_1,f_2,f_3)&=(180,-140,-920)\\ \\mathrm N\\end{aligned}"},
      {text:"The third pin transmits 920 N downward. The first transmits 180 N upward, which allows one magnitude to exceed the net force."},
    ],
    verify:"About the first pin, 40(−140) + 80(−920) = −79,200 N·mm, the same as 90(−880). The three forces sum to −880 N. Loss of bearing engagement would change the stiffness model.",
  },
  sections:[
    {title:'Choose a model for the interface',steps:[
        {text:'Consider a rigid plate carrying a force in its own plane. With frictional restraint neglected, suppose every identical fastener is engaged in bearing and has the same linear in-plane stiffness. A small translation of the plate gives each fastener the same displacement and direct shear.'},
        {text:'Choose the group centroid as origin. Replace the applied force at its original point by the same force at the centroid and a couple positive counterclockwise. Define the vectors below as loads transmitted from plate to support. Forces on the plate have the opposite sign.',math:String.raw`M=x_P F_y-y_P F_x,\qquad \mathbf f_i^{\,d}=\frac{\mathbf F}{n}`},
        {text:'A preloaded friction joint before slip uses a different load model. Hole clearance can delay bearing engagement, and a flexible plate can concentrate force near the load. State what is known about these conditions before assuming equal direct load.'},
      ]},
    {title:'Model the small rotation',steps:[
        {text:'A positive small rotation moves a fastener at coordinates (x,y) along the tangent proportional to (−y,x). Elastic compatibility makes the rotational shear magnitude proportional to the distance from the centroid. The constant follows by requiring the group to transmit the applied couple.'},
        {text:'For identical fasteners the sum Jg has units of length squared. Sum the force components at each fastener before finding its magnitude. The rotational terms sum to zero force because the coordinates are measured from the centroid.',math:String.raw`J_g=\sum_i(x_i^2+y_i^2),\qquad \mathbf f_i=\frac{\mathbf F}{n}+\frac{M}{J_g}(-y_i,x_i)`},
        {text:'A farthest fastener carries the highest pure rotational component. Adding direct shear can strengthen or oppose it, so several equally distant fasteners can have different demands. For dissimilar linear stiffnesses the centroid and rotational sum must be stiffness weighted.'},
      ]},
    {title:'Replace points by a continuous throat',steps:[
        {text:'Idealize a narrow weld of constant effective throat thickness t as a line with total length L. The throat area element is t ds. Choose the line centroid and form the polar area integral over the throat.',math:String.raw`A_w=tL,\qquad J_w=t\int_L(x^2+y^2)\,ds,\qquad \boldsymbol{\tau}=\frac{\mathbf F}{A_w}+\frac{M}{J_w}(-y,x)`},
        {text:'The factor t changes the units of the integral from length cubed to length to the fourth. Using line force per unit length instead is equivalent if you divide by the throat thickness once at the end.'},
        {text:'This in-plane elastic group estimate omits local toe and root effects, residual stress, end details and out-of-plane bending. Use only a compatible specified screening criterion. A nominal throat value is insufficient to establish fatigue life or a qualified welding procedure.'},
      ]},
    {title:'Where does an L-shaped weld carry its largest shear?',steps:[
      {text:'Two ideal line welds run from the origin to (60, 0) and (0, 60) mm. Each has 3 mm effective throat. Ignore the finite overlap at the corner. The two run midpoints have equal weight, giving a throat centroid at (15, 15) mm.'},
      {text:'A downward 2700 N force at x = 45 mm transmits −81,000 N·mm about that centroid. Use centroidal coordinates X and Y for the group. The two contributions to the polar integral are equal.',
        math:'J_w=2(3)\\int_0^{60}[(s-15)^2+15^2]\\,ds=270000\\ \\mathrm{mm^4}'},
      {text:'Direct shear is −7.5 MPa vertically. Adding the clockwise rotational contribution gives the following transmitted components in MPa with X and Y in millimeters.',
        math:'\\boldsymbol\\tau=(0.30Y,\\,-7.5-0.30X)'},
      {text:'At the corner, horizontal tip and vertical tip the magnitudes are 5.41, 21.48 and 13.83 MPa. Why are those three checks sufficient? Each component is linear along each run. The squared magnitude is a convex quadratic, so its maximum occurs at an endpoint. Both outer tips have the same radius, but only one is critical.'}
    ]},
  ],
  worked:[
    {title:'An offset hanging load',prompt:'Four fasteners occupy (±30, ±40) mm about their centroid. A vertical 4 kN downward force acts at x = +75 mm. Identify the greatest transmitted fastener resultant.',
      steps:[
        {text:'Use a rigid plate and identical engaged fasteners with linear shear stiffness. Assume the fasteners carry all the load. The direct share is (0, −1000) N each. The couple is −300000 N·mm and the group sum is 4(30² + 40²) = 10000 mm².'},
        {text:'At (+30,+40), the rotational force is (1200, −900) N. Adding direct shear gives (1200, −1900) N, with magnitude about 2247 N.'},
        {text:'Both right fasteners have that magnitude. At the left pair the vertical component is only −100 N, with the same 1200 N horizontal magnitude.'},
      ],check:'The two right vertical components and two left vertical components sum to −4000 N. The two upper horizontal components point right. They cancel the lower pair as forces, but all four add clockwise moments. The vertical forces contribute −108000 N·mm and the horizontal forces contribute −192000 N·mm.'},
    {title:'Check the ends of a straight weld',prompt:'An ideal vertical line weld spans y = −50 to +50 mm at x = 0 with 4 mm effective throat. A 2 kN horizontal force to the right acts at y = +25 mm. Find the endpoint shear stresses.',
      steps:[
        {text:'Area is 400 mm². Direct shear is 5 MPa in +x. The couple is −50000 N·mm.'},
        {text:'The polar integral is 4(100³/12) ≈ 333333 mm⁴. The rotational x component at the upper end is +7.5 MPa and at the lower end −7.5 MPa.'},
        {text:'The totals are +12.5 and −2.5 MPa. The upper end governs the magnitude. Local shear near the lower end reverses direction.'},
      ],check:'The average of the two endpoint values is 5 MPa, recovering the original force for a linear stress distribution.'},
    {
      title:"Can one shear reading locate the pull?",
      prompt:"Three identical engaged pins on a rigid plate lie at (30, 0), (−15, 30) and (−15, −30) mm. A single pull, with no added couple, transmits a net (+1200, −600) N to the support. The pin at x = 30 transmits +100 N vertically. Use linear isotropic shear stiffness, no friction and counterclockwise positive. Does the reading locate a unique attachment point?",
      steps:[
        {text:"The pin coordinates average to zero. Subtract the common direct share to isolate the vertical contribution of rotation at the right pin.",math:"F_{y,\\rm rot}=100-(-600/3)=300\\ \\mathrm N"},
        {text:"Each rotational component is proportional to its perpendicular lever arm. Recover the moment using the sum of squared radii.",math:"J_g=3150\\ \\mathrm{mm^2},\\qquad M=\\frac{300J_g}{30}=31500\\ \\mathrm{N\\,mm}"},
        {text:"For a single pull with no free couple, all possible attachment coordinates in millimeters lie on one line. Both (0, −26.25) and (20, −36.25) satisfy it.",math:"xF_y-yF_x=M\\quad\\Rightarrow\\quad y=-26.25-0.5x"},
      ],
      check:"The two example points differ by (20, −10) mm, parallel to the transmitted force. Sliding the pull along this direction leaves every pin force unchanged in the rigid model.",
    },
  ],
  practice:[
    {kind:'number',label:'Applied moment',unit:'N·m',value:-84,abs:0.05,slips:[
        {value:-60,feedback:'The rightward force above the centroid creates a clockwise moment as well.'},
      ],prompt:'An in-plane force with components (+600, −900) N acts at (+80,+20) mm about a group center. Find the signed transmitted moment, positive counterclockwise.',hint:'Account for both components of force and their different perpendicular arms.',
      solution:[
        {text:'The downward force contributes 0.080(−900) = −72 N·m.'},
        {text:'The horizontal contribution is −0.020(600) = −12 N·m, giving −84 N·m.'},
      ],check:'Each individual force would rotate the isolated plate clockwise about the centroid.'},
    {kind:'number',label:'Fastener resultant',unit:'N',value:1250,abs:0.5,slips:[
        {value:1750,feedback:'The two contributions are perpendicular. Add them as vectors.'},
      ],prompt:'Two identical fasteners at (0, ±40) mm connect a rigid plate to a support. Both are engaged in bearing with equal linear stiffness. Neglect friction. The group transmits a force (0, −2000) N at its centroid and an additional counterclockwise couple of 60 N·m. Find the upper fastener force magnitude.',hint:'The rotational load on this fastener is horizontal and the direct load is vertical.',
      solution:[
        {text:'A pair of opposite horizontal forces separated by 80 mm must have magnitude 60000/80 = 750 N.'},
        {text:'At the top the horizontal force points left to transmit the positive couple. A rigid translation shared by equal, engaged elements supplies 1000 N downward at each fastener. Resultant magnitude is √(750² + 1000²) = 1250 N.'},
      ],check:'The opposite fastener has the same magnitude and opposite horizontal component.'},
    {kind:'choice',correct:2,options:[
        {text:'Yes, the bolt stiffnesses are equal.',feedback:'Equal stiffness gives equal force only under equal elastic displacement after engagement.'},
        {text:'Yes, when the applied force passes through the centroid.',feedback:'Zero applied moment does not close a clearance gap.'},
        {text:'No, the current contact set must be resolved first.',feedback:'Only an engaged bearing surface can push on the plate through its hole.'},
      ],prompt:'A rigid plate attaches through four equally stiff bolts, but only one bolt touches its hole wall under a small horizontal movement. Friction is negligible. Can the equal-share bearing model be used immediately?',hint:'Identify which elements can actually develop a reaction under this movement.',
      solution:[
        {text:'Compatibility includes any gap that must close before an elastic force develops.'},
        {text:'Resolve the unilateral contacts and equilibrium. Additional bolts may engage as translation or rotation increases.'},
      ],check:'A lone contact may be unable to equilibrate a general force and moment. The plate can continue moving before reaching equilibrium.'},
    {kind:'number',label:'Peak throat shear',unit:'MPa',value:20,abs:0.05,slips:[
        {value:40,feedback:'The centroid-to-end distance is 40 mm, even though the weld is 80 mm long.'},
      ],prompt:'A straight vertical weld of 80 mm length and 3 mm throat transmits a pure in-plane couple of 64 N·m. Use the line model to find the largest shear magnitude.',hint:'The maximum distance from the line centroid is one half of the length.',
      solution:[
        {text:'The polar area integral is 3(80³)/12 = 128000 mm⁴.'},
        {text:'Peak stress is 64000(40)/128000 = 20 MPa.'},
      ],check:'The end stresses oppose each other and integrate to zero net force under a pure couple.'},
  ],
  assignment:{title:'Reposition a bracket load',brief:'Four identical engaged fasteners at (±40, ±30) mm transmit a 6 kN downward force. A bracket can place its line of action at x = +60 or +30 mm. Each fastener has an illustrative elastic group limit of 2.50 kN resultant. Ignore friction and out-of-plane effects.',
    deliverables:['Show the vector result at each corner for both options.','Reconstruct the applied wrench from your corner forces and select a feasible offset.','Find the largest positive continuous offset at the given limit and identify one physical reason a real group could deviate.'],
    review:[
        {text:'For 60 mm the couple is −360000 N·mm. Horizontal components have magnitude 1080 N. Right vertical components are −2940 N and left components −60 N. The peak is about 3.132 kN.'},
        {text:'For 30 mm the horizontal magnitudes are 540 N and vertical components are −2220 N at right and −780 N at left. The peak is about 2.285 kN. This option passes. Both cases give −6000 N total vertical force.'},
        {text:'For an offset e in mm, each right-hand force has magnitude √((18e)² + (1500 + 24e)²) N. At the limit, 900e² + 72000e − 4000000 = 0 with e in mm. The positive root is about 37.746 mm. On a 0.1 mm grid, 37.7 mm passes and 37.8 mm fails.'},
        {text:'The direct forces have zero net moment about the centroid. For e = 30 mm the vertical forces contribute −115200 N·mm and the horizontal pair at each height contributes −32400 N·mm. Their sum recovers −180000 N·mm. Clearance, plate flexibility or unequal bearing stiffness can invalidate the assumed distribution.'},
      ]},
  readings:[
    {title:'MIT Fundamentals of Design, structural connections',url:'https://pergatory.mit.edu/2.007/resources/FUNdaMENTALs%20Book%20pdf/FUNdaMENTALs%20Topic%209.PDF',lookFor:'Trace force transfer through fasteners, plates and welded connections.'},
    {title:'NASA Reference Publication 1228, Fastener Design Manual',url:'https://ntrs.nasa.gov/citations/19900009424',lookFor:'Examine the use of vector addition in an eccentrically loaded fastener group.'},
  ],
} satisfies Week
