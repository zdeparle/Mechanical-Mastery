import figures from '../figures/statics/01'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Force vectors and lines of action',
  question:'A puller must deliver 900 N along a guide. Which anchor will keep the side load within the guide’s limit?',
  goals:[
    'Convert two surveyed endpoints into a force vector with the correct direction and units.',
    'Separate a force into signed axial and transverse parts and distinguish projection from an oblique decomposition.',
    'Decide which features of a load can change without affecting the external equilibrium of a rigid body.',
  ],
  needs:['Signed coordinates in a right-handed frame','Direction cosines and the dot product','Force units and the difference between mass and weight'],
  workshop:'03-01',
  sections:[
    {title:'Specify the body before the vector',steps:[
      {text:'A cable joins a lug A on a machine to an anchor B. To describe the force on the machine, start at A and look toward B. Assume a straight cable with negligible weight and no load between its ends. It pulls the lug toward B and the anchor toward A. A sagging cable instead pulls each end along the local tangent. Reversing the endpoints silently changes which body receives the load.'},
      {text:'Subtract coordinates in one frame and one unit of length. Divide the difference vector by its length to obtain a dimensionless unit vector. Multiplying by a positive tension T restores force units.',math:String.raw`\mathbf d=\mathbf r_B-\mathbf r_A,\quad \hat{\mathbf u}_{AB}=\frac{\mathbf d}{\|\mathbf d\|},\quad \mathbf F_A=T\hat{\mathbf u}_{AB}`},
      {text:'Distance cancels from the direction. A drawing in millimeters and a survey in meters give the same direction after consistent conversion. Coincident endpoints give no direction and require additional geometry.'},
      {text:'The components of a unit vector are its cosines with the positive axes. A negative component indicates an obtuse angle to that axis. Add their squares as a check. A value far from one often signals an omitted coordinate.'},
    ]},
    {title:'Identify the useful pull',steps:[
      {text:'A linear guide can carry a large load along its axis but tolerate much less across it. Define a positive guide direction with a unit vector e. The dot product gives the signed force along it. The vector contribution is that number times e.',math:String.raw`F_\parallel=\mathbf F\cdot\hat{\mathbf e},\qquad \mathbf F_\perp=\mathbf F-F_\parallel\hat{\mathbf e}`},
      {text:'The remaining force must have zero projection along the guide. A second way to calculate its magnitude follows from the right triangle formed by the two components.',math:String.raw`\|\mathbf F_\perp\|=\sqrt{\|\mathbf F\|^2-F_\parallel^2}`},
      {text:'For two nonperpendicular members the question changes. Seek two unknown coefficients multiplying their two unit directions so the sum equals the desired force. Projecting the desired force onto either member also picks up part of the other member’s contribution.'},
      {text:'Nearly parallel directions can require large opposing coefficients to produce a small transverse resultant. Always substitute the coefficients back into the original vector sum. If a coefficient is negative, ask whether the corresponding member could act in reverse.'},
    ]},
    {title:'Where the load acts',steps:[
      {text:'Specify the magnitude, direction, sense and line of action of a force. Sliding the force along its own line preserves its turning effect about any point. A parallel shift generally changes the turning effect even though all force components remain identical.'},
      {text:'This sliding rule concerns an ideal rigid body as a whole. Pulling opposite ends of a bar can produce different stresses between the load and a restraint. Preserve the true application point when examining internal forces, fasteners or deformation.'},
      {text:'Before combining cable forces at one point, test whether their lines actually intersect. In space, two lines that cross in a side view can lie at different depths. Adding their vectors still gives the total force, but more information is needed to reproduce the moments.'},
    ]},
  ],
  worked:[
    {title:'Resolve a diagonal cable onto a guide',prompt:'In meters, a lug lies at (1, 5, 2) and the anchor at (4, 1, 14). The tension is 1.30 kN. Resolve the lug force along and across a guide pointing in the direction (0, 3, 4).',steps:[
      {text:'The endpoint difference is (3, −4, 12) m, of length 13 m. Multiply its unit vector by 1300 N.',math:String.raw`\mathbf F=(300,-400,1200)\,\mathrm N`},
      {text:'Normalize the guide to (0, 0.6, 0.8). The signed projection is −240 + 960 = 720 N. The axial vector is (0, 432, 576) N.'},
      {text:'Subtract the axial vector. The transverse force is (300, −832, 624) N with magnitude about 1082.4 N.'},
    ],check:'The transverse vector dotted with the guide gives −499.2 + 499.2 = 0. The useful pull is only part of the cable tension.'},
    {title:'Can two cables supply the specified resultant?',prompt:'Two cables pull at a common eye. One points right and the other points along (3, 4) in x and y. Can they jointly provide the force (150, 400) N?',steps:[
      {text:'Let H be the rightward cable tension and T the diagonal one. Only the diagonal cable can supply the vertical component.',math:String.raw`0.8T=400\,\mathrm N,\qquad H+0.6T=150\,\mathrm N`},
      {text:'The diagonal requires 500 N and already supplies 300 N horizontally. The solution H = −150 N would require the horizontal cable to push. This arrangement is infeasible.'},
      {text:'A leftward horizontal cable with 150 N tension would supply the missing component. A suitable compression member on the right could also exert that leftward force.'},
    ],check:'The requested force projects to 150(0.6) + 400(0.8) = 410 N along the diagonal. The proposed replacement cable pulls left, contributing −150(0.6) = −90 N along that same line. Adding this to 500 N explains the 410 N projection.'},
    {
      title:"Two pulls that meet only in plan",
      prompt:"A rigid casting has a cable from A = (0, 0, 0) to B = (4, 4, 2) and a second from C = (0, 4, 1) to D = (4, 0, 3), in meters. The cables pull the casting at A and C with tensions 900 and 450 N. Find the total force. In a plan view both cables cross at (2, 2). Can the analyst slide the two forces along their own lines to a common point there?",
      steps:[
        {text:"Each cable spans 6 m. Start each difference at the casting and divide by that length before applying the tension.",math:"\\mathbf F_A=(600,600,300)\\ \\mathrm N,\\quad \\mathbf F_C=(300,-300,150)\\ \\mathrm N"},
        {text:"Adding components gives the force that must be balanced. The pull in y is smaller because the two cables pull against one another in that direction.",math:"\\mathbf R=(900,300,450)\\ \\mathrm N,\\qquad |\\mathbf R|=1050\\ \\mathrm N"},
        {text:"Both cables reach x = 2 m halfway along their lengths. The first passes through (2, 2, 1) m and the second through (2, 2, 2) m. Sliding each force along its own line still leaves their application points 1 m apart at the crossing."},
        {text:"Keep the two locations when checking turning effects. The total force alone has lost the depth information."},
      ],
      check:"A side view along y gives parallel traces z = x/2 and z = 1 + x/2. Even extending the cables indefinitely cannot produce the common point seen from above.",
    },
  ],
  practice:[
    {kind:'number',label:'Signed y component',unit:'N',value:-480,abs:0.2,
      prompt:'A straight cable of negligible weight runs from A = (100, 350, 40) mm to B = (250, 150, 640) mm. Its tension is 1560 N. What is the signed y component of its force on A?',
      hint:'Subtract A from B before normalizing. Include the depth coordinate in the length.',
      slips:[{value:480,feedback:'This sign would describe the cable acting on B. Look from A toward the anchor.'},{value:-1248,feedback:'That direction uses only the projection onto the x–y plane. Include the 600 mm depth change.'}],
      solution:[
        {text:'The direction vector is (150, −200, 600) mm. Its length is 650 mm, so the y direction cosine is −200/650.'},
        {text:'Multiply by 1560 N to get −480 N. The negative sign agrees with the smaller y coordinate at B.'},
      ],check:'The other components are +360 N and +1440 N. The magnitude of all three together is 1560 N.'},
    {kind:'number',label:'Signed projection',unit:'N',value:-80,abs:0.05,
      prompt:'A force (50, −100, 20) N acts on a slider. Positive travel follows (−2, 1, −2). What is the signed force along positive travel?',
      hint:'A projection requires a unit direction. Its length here is the square root of a sum of three squares.',
      slips:[{value:-240,feedback:'That is the dot product with the unscaled direction. Divide by its length.'}],
      solution:[
        {text:'The direction vector has length 3. The three numerator contributions are −100, −100 and −40 N.'},
        {text:'Divide the sum by 3. The projection is −80 N, opposing positive travel.'},
      ],check:'The projection magnitude must be less than the full force magnitude of about 113.6 N.'},
    {kind:'choice',prompt:'A single force acts on a rigid casting. Which proposed replacement always preserves the force and its moment about every point without adding any other load?',
      options:[
        {text:'Move the same force 20 mm along its line of action.',feedback:'The shift has no perpendicular component, so it adds no moment.'},
        {text:'Apply the same vector at the casting’s mass center.',feedback:'The original force line may miss that center. A parallel shift then changes the moment.'},
        {text:'Move the force to a parallel line at the same distance from one selected point.',feedback:'Matching one distance does not preserve the signed moment about every point. The line could lie on the opposite side.'},
      ],correct:0,hint:'Consider the perpendicular distance from a trial moment center to the line of action.',
      solution:[
        {text:'Sliding the force along its own line leaves the perpendicular arm from every reference point unchanged. Its components are also unchanged.'},
        {text:'Equivalent external loading says nothing about how the casting would carry local stresses after an actual change in the attachment.'},
      ],check:'A sideways shift needs a compensating moment if the external effect is to stay the same.'},
    {kind:'number',label:'Required tension',unit:'N',value:1000,abs:0.5,
      prompt:'A cable must supply a 600 N axial pull while its transverse component has magnitude 800 N. The guide and transverse directions are perpendicular. Find the cable tension.',
      hint:'The cable force is the vector sum of the two perpendicular contributions.',
      slips:[{value:1400,feedback:'That arithmetic sum would fit contributions along the same line in the same sense.'}],
      solution:[
        {text:'The squared magnitude equals the sum of the component squares.',math:String.raw`T=\sqrt{600^2+800^2}\,\mathrm N=1000\,\mathrm N`},
        {text:'The cable makes an angle of about 53.13° with the positive guide direction.'},
      ],check:'The full force exceeds either component but is less than their arithmetic sum.'},
  ],
  assignment:{
    title:'Choose a puller anchor',
    brief:'A machine lug is at the origin. A cable can lead to A = (2, −1, 2), B = (−1, 2, 2) or C = (0, 0, 3), in meters. The positive guide direction is (3, 0, 4). Adjust tension to obtain exactly +900 N along the guide. Limit tension to 1200 N, transverse force magnitude to 700 N and the absolute y component to 300 N. These are independent limits for this static comparison.',
    deliverables:[
      'For each anchor, give the signed axial projection per newton of tension, required tension, transverse magnitude and signed y component. Identify feasible routings.',
      'A slot allows the y coordinate of A to move toward zero while x and z stay fixed. Find the least movement that meets the y limit and check the other two limits there.',
      'For the final choice, compare only C and A moved exactly 0.200 m toward zero in y. Recommend the one with the smaller transverse magnitude. State what else would be needed to assess moments on the machine.',
    ],
    review:[
      {text:'The guide unit vector is (0.6, 0, 0.8). Projection factors for A, B and C are 14/15, 1/3 and 0.8. Divide 900 N by each. Tensions are 964.29, 2700 and 1125 N.'},
      {text:'Transverse magnitudes are about 346.19, 2545.58 and 675 N. The y components are −321.43, +1800 and zero N. Only C satisfies every limit in the original set.'},
      {text:'For A the unscaled direction (2, y, 2) has projection 2(0.6) + 2(0.8) = 2.8 along the guide for every y, with coordinates in meters. To give a 900 N projection, multiply that direction by 900/2.8. Thus |Fᵧ| = 900|y|/2.8 in newtons, so |y| ≤ 14/15 m, about 0.93333 m. Move at least 1/15 m toward zero. At equality the tension is about 957.36 N and the transverse force about 326.39 N.'},
      {text:'A 0.200 m move gives about 944.80 N tension, 287.49 N transverse magnitude and −257.14 N along y. Prefer the moved A under the stated priority. To assess machine moments, locate the reference point and other attachment or support points relative to the lug.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 1.3, Forces',url:'https://engineeringstatics.org/Chapter_01-forces.html',lookFor:'Identify which features of a force can be moved in a rigid-body analysis.'},
    {title:'Engineering Statics, 2.5, Unit Vectors',url:'https://engineeringstatics.org/Chapter_02-unit-vectors.html',lookFor:'Follow the order of endpoint subtraction and check the resulting unit length.'},
    {title:'Engineering Statics, 2.7, Dot Products',url:'https://engineeringstatics.org/dot_products_2D.html',lookFor:'Separate the scalar projection from the vector component along a chosen line.'},
  ],
} satisfies Week
