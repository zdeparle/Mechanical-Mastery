import figures from '../figures/statics/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Moments, couples and equivalent loads',
  question:'Can a single force applied through a mounting plate replace three loads acting in space?',
  goals:[
    'Find the signed moment of a force about a point or an oriented axis.',
    'Translate a force to another point with the compensating couple.',
    'Reduce a spatial load system and test whether a residual twisting moment is unavoidable.',
  ],
  needs:['Cross products and scalar projections','Right-handed axes and meter conversions'],
  workshop:'04-01',
  sections:[
    {title:'A point moment and an axis moment answer different questions',steps:[
      {text:'For a force at A, form the vector from the chosen moment center O to A. The cross product gives a vector perpendicular to both position and force. Its magnitude is force times the shortest distance from O to the force line.',math:String.raw`\mathbf M_O=\mathbf r_{OA}\times\mathbf F,\qquad |\mathbf M_O|=rF\sin\theta`},
      {text:'In a plane with x right and y up the positive z moment is counterclockwise. The scalar xFᵧ − yFₓ is the sum of the signed moments of the components. This follows from the distributive property of the cross product, often called Varignon’s theorem for moments.'},
      {text:'For a hinge axis through O with positive direction e, only the component of moment along the axis tends to turn the hinge. Choose e to have unit length. Choosing another point on the axis changes the point moment by a vector perpendicular to e.',math:String.raw`M_{\rm axis}=\hat{\mathbf e}\cdot(\mathbf r_{OA}\times\mathbf F)`},
      {text:'A large point moment can have zero hinge component. It can still load the hinge bearings. Report which quantity you calculated and define the positive axis direction.'},
    ]},
    {title:'Move a force without losing its moment',steps:[
      {text:'Two equal, opposite forces on parallel, distinct lines form a couple. Their force sum vanishes. Their moment equals one force magnitude times the line separation with the appropriate sense. Changing the reference point adds a term proportional to zero total force, so a couple has the same moment about every point.'},
      {text:'To apply a force originally at A through point B, preserve its vector and add the moment of the original force about B. A pure couple can be placed anywhere on that rigid body for an external analysis.',math:String.raw`\mathbf M_{\rm add}=\mathbf r_{BA}\times\mathbf F`},
      {text:'For several loads, add the force vectors to obtain R. Add all point moments about O and all applied couples to obtain M at O. When reporting the system at another point P, carry the change of reference explicitly.',math:String.raw`\mathbf M_P=\mathbf M_O-\mathbf r_{OP}\times\mathbf R`},
    ]},
    {title:'Can one force reproduce everything?',steps:[
      {text:'When the resultant force is zero, a nonzero moment leaves a pure couple. If the moment also vanishes, the external system is in balance and no replacement load is needed. Test for zero force before dividing by its squared magnitude. A nonzero resultant in a plane can always reproduce its perpendicular moment by choosing the correct line. In space, any moment made by a single force must be perpendicular to that force.'},
      {text:'The dot product of the moment with R is unaffected by any shift of reference. For nonzero R, its parallel moment is therefore unavoidable. A zero parallel component permits reduction to one force.',math:String.raw`\mathbf M_\parallel=\frac{\mathbf M_O\cdot\mathbf R}{\mathbf R\cdot\mathbf R}\,\mathbf R`},
      {text:'Seek the closest point on the force line, so its offset is perpendicular to R. Cross the required balance M = r × R + M∥ on the left with R. The parallel term vanishes. Expanding R × (r × R) gives r(R · R) − R(R · r), and the second term is zero. Division by the squared force magnitude gives the offset below. Every point along a line through this offset parallel to R has the same residual couple.',math:String.raw`\mathbf r_0=\frac{\mathbf R\times\mathbf M_O}{\|\mathbf R\|^2},\qquad \mathbf r_0\times\mathbf R=\mathbf M_O-\mathbf M_\parallel`},
      {text:'The offset has units of length. Reversing the cross-product order flips its sign. Check the proposed replacement by taking its moment back about O.'},
    ]},
    {title:'Where can the actuator attach?',steps:[
      {text:'At a fixture origin O the load reduces to R = (40, −20, 40) N and M = (7.6, −0.2, −3.2) N·m. A replacement actuator can deliver the force along its axis and a couple about that axis. Its mounting plate lies in the plane x = 0.14 m.'},
      {text:'The dot product M · R is 180 N²·m. Divide by the squared force magnitude of 3600 N². This leaves a length of 0.05 m multiplying R. The actuator must supply the resulting couple wherever it attaches.',
        math:'\\mathbf M_\\parallel=0.05\\,\\mathrm m\\,\\mathbf R=(2,-1,2)\\,\\mathrm{N\\,m}'},
      {text:'Find the closest point on the force line. Its dot product with R should vanish. From there travel a signed distance s along the unit force direction.',
        math:'\\begin{aligned}\\mathbf r_0&=\\frac{\\mathbf R\\times\\mathbf M}{3600\\,\\mathrm{N^2}}=(0.02,0.12,0.04)\\,\\mathrm m\\\\\\mathbf r(s)&=\\mathbf r_0+s(2,-1,2)/3\\end{aligned}'},
      {text:'The x coordinate must grow by 0.12 m, so s = 0.18 m. The mounting point is (0.14, 0.06, 0.16) m. Its force moment about O is (5.6, 0.8, −5.2) N·m. Restoring the couple recovers all three original components.'},
      {text:'If the line were parallel to the plate, check whether it already lay in the plate. Otherwise no attachment there could reproduce this load using the force and an axial couple.'}
    ]},
  ],
  worked:[
    {title:'Measure torque on a skew drive shaft',prompt:'A mechanic applies (40, 60, −20) N at (0.200, −0.100, 0.300) m relative to a point on a shaft. The positive shaft direction is (0, 3, 4). Find the signed shaft torque.',steps:[
      {text:'Use the position first and force second in the cross product. The x component is (−0.100)(−20) − 0.300(60) = −16 N·m. The other two components are both positive.',math:String.raw`\mathbf M_O=(-16,16,16)\,\mathrm{N\,m}`},
      {text:'The unit shaft direction is (0, 0.6, 0.8). The dot product gives (0.6 + 0.8)16 = +22.4 N·m.'},
    ],check:'The point moment magnitude is about 27.71 N·m. The shaft projection cannot exceed it.'},
    {title:'Locate an equivalent planar load',prompt:'A plate carries 1200 N down at x = 1.80 m, 500 N right at y = 0.300 m and a counterclockwise couple of 90 N·m. Take the origin at the lower left. Where can a single equivalent force cross y = 0?',steps:[
      {text:'Adding forces gives R = (500, −1200) N. Both forces turn clockwise about the origin. The added couple opposes that sense.',math:String.raw`M_O=[-1200(1.80)-500(0.300)+90]\,\mathrm{N\,m}=-2220\,\mathrm{N\,m}`},
      {text:'At y = 0 the horizontal component has no moment. Solve −1200x = −2220 in newton meters, giving x = 1.85 m.'},
      {text:'This identifies a point on the equivalent line. A physical plate too short to reach it could instead take the force at another point together with a compensating couple.'},
    ],check:'Substituting x = 1.85 m gives the correct signed moment. Dividing by the resultant magnitude would give a perpendicular distance, a different geometric quantity.'},
    {
      title:"Does a probe transmit a twist as well as a force?",
      prompt:"A six-component balance reports force (60, −80, 100) N and moment (25, 3, −10.6) N·m about the origin in right-handed axes. The only loading is at a probe tip on the plane z = 0.25 m. The tip can transmit a force and possibly a free couple about z. Locate the tip and decide whether a force alone explains the readings. Take all readings as exact.",
      steps:[
        {text:"A z couple cannot contribute to the first two moment channels. With z fixed, the nonzero vertical force makes those two equations sufficient to locate the tip.",math:"M_x=100y+20=25,\\qquad M_y=15-100x=3"},
        {text:"The coordinates are x = 0.12 m and y = 0.05 m. Predict the third moment from the force at that location.",math:"M_{z,F}=0.12(-80)-0.05(60)=-12.6\\ \\mathrm{N\\,m}"},
        {text:"The measured z moment exceeds that prediction by +2.0 N·m. Include this positive z couple at the tip. Moving the point in the plane to correct the third channel would disturb at least one of the first two."},
      ],
      check:"A force alone always has a moment perpendicular to itself. Here F · M = 200 N²·m. The recovered couple accounts for the entire nonzero dot product through 100 N times 2 N·m.",
    },
  ],
  practice:[
    {kind:'number',label:'Moment about the pin',unit:'N·m',value:13,abs:0.02,
      prompt:'A pin lies at the origin. A force (−50, 80) N acts at (100, 100) mm. With x right, y up and positive counterclockwise, find the moment about the pin.',
      hint:'Both components turn in the same sense. Convert to meters before adding their moments.',
      slips:[{value:3,feedback:'The leftward component acts above the pin. Its moment is counterclockwise here.'}],
      solution:[
        {text:'The vertical component gives +8 N·m. The horizontal component gives −(0.100)(−50) = +5 N·m.'},
        {text:'Together they produce +13 N·m about the pin.'},
      ],check:'The perpendicular arm is about 0.138 m, slightly smaller than the 0.141 m distance to the point.'},
    {kind:'number',label:'Couple to add at B',unit:'N·m',value:-36,abs:0.02,
      prompt:'A 300 N downward force originally acts at A with x = 0.500 m. It is moved to B at x = 0.380 m. What couple must accompany it to preserve the original effect? Counterclockwise is positive.',
      hint:'Take the moment of the original force about B. The replacement force passes directly through B.',
      slips:[{value:36,feedback:'The moved force alone produces less clockwise moment. The added couple must restore the missing clockwise contribution.'}],
      solution:[
        {text:'A is 0.120 m right of B. The downward force turns clockwise about B.'},
        {text:'Multiplication gives −0.120 × 300 = −36.0 N·m.'},
      ],check:'At the origin the replacement gives −114 − 36 = −150 N·m, matching the original.'},
    {kind:'choice',prompt:'A force system has R = (0, 0, 200) N and M at the origin equal to (5, 0, 8) N·m. What remains after shifting the resultant to remove as much moment as possible?',
      options:[
        {text:'A couple of 5 N·m around x',feedback:'A vertical force offset in y can produce the x moment. Check which moment component no such force can make.'},
        {text:'A couple of 8 N·m around z',feedback:'The force cannot generate moment about its own direction. The x moment is removable by offsetting the line.'},
        {text:'No couple at all',feedback:'The moment has a nonzero projection on the force direction. Shifting the force line preserves that projection.'},
      ],correct:1,hint:'Any cross product of a position vector with a vertical force has zero vertical component.',
      solution:[
        {text:'An offset of 5/200 = 0.025 m along positive y reproduces +5 N·m about x.'},
        {text:'The +8 N·m about z remains as a free couple. The resultant still acts in positive z.'},
      ],check:'Place the new force back at the origin with its compensating moment. Both original moment components reappear.'},
    {kind:'number',label:'Signed moment about the diagonal',unit:'N·m',value:6,abs:0.02,
      prompt:'A force of 100 N along positive z acts at (0, 0.100, 0) m. Find its moment about the axis from the origin toward (3, 4, 0).',
      hint:'The moment vector lies along x. Project it on the normalized axis.',
      slips:[{value:10,feedback:'This is the full point moment. Only the component along the diagonal is requested.'}],
      solution:[
        {text:'The cross product of a positive y radius and a positive z force gives +10 N·m along x.'},
        {text:'The x component of the axis unit vector is 3/5, so the signed projection is +6 N·m.'},
      ],check:'Reversing the specified axis direction would give −6 N·m without changing the physical force.'},
  ],
  assignment:{
    title:'Specify a load fixture on a flat plate',
    brief:'A rigid tool experiences three forces. At (0.250, 0, 0) m it receives (0, 80, 0) N. At (0, 0.150, 0) m it receives (0, 0, 100) N. At (0, 0, 0.100) m it receives (60, 0, 0) N. Replace the system with one force and, if necessary, a couple parallel to that force. The actuator passes through a window in the plane z = 0, bounded by 0 ≤ x ≤ 80 mm and 0 ≤ y ≤ 50 mm. It can provide a parallel couple of at most 24 N·m.',
    deliverables:[
      'Find the resultant force and moment about the origin. Decide whether any single force could reproduce both.',
      'Calculate the closest point of the required force line to the origin and locate the crossing of the plate. Test the window and couple capacity.',
      'Reconstruct the moment about the origin from the plate coordinates and residual couple. At z = 0, identify the smallest in-plane distance from the actuator centerline crossing to a window edge. Treat the plate as having zero thickness.',
    ],
    review:[
      {text:'The force sum is (60, 80, 100) N. The three moments add to (15, 6, 20) N·m. Their dot product with the resultant is 3380 N²·m, so a force alone cannot suffice.'},
      {text:'The squared force magnitude is 20000 N². The residual couple is 0.169 m times the force, or (10.14, 13.52, 16.90) N·m. Its magnitude is about 23.90 N·m, inside the stated capacity.'},
      {text:'The cross product of the resultant with the original moment is (1000, 300, −840) in N²·m. Divide by 20000 N² to get the closest offset (50, 15, −42) mm. Its dot product with the force is zero, as required. Following the force direction by a 42 mm rise adds 25.2 and 33.6 mm to x and y. The crossing is (75.2, 48.6, 0) mm. The smallest edge clearance is only 1.4 mm.'},
      {text:'The force through the crossing supplies (4.86, −7.52, 3.10) N·m about the origin. Adding the couple recovers the original moment. Clearance of the actual actuator body would require its external geometry and mounting tolerances.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 4.4, 3D Moments',url:'https://engineeringstatics.org/Chapter_04-moments-in-three-dimensions.html',lookFor:'Follow the order of the cross product and the projection onto a specified axis.'},
    {title:'Engineering Statics, 4.5, Couples',url:'https://engineeringstatics.org/Chapter_04-couples.html',lookFor:'Relate the free moment of a couple to the separation of its force lines.'},
    {title:'Engineering Statics, 4.7, Statically Equivalent Systems',url:'https://engineeringstatics.org/statically-equivalent-systems.html',lookFor:'Check what quantities must agree for two systems to be statically equivalent.'},
  ],
} satisfies Week
