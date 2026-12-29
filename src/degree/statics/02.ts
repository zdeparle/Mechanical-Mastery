import figures from '../figures/statics/02'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Particle equilibrium and cable networks',
  question:'A pair of suspended instrument boxes share one horizontal tie. Can both stay at their marked positions after a payload change?',
  goals:[
    'Decide when a joint can be treated as a particle and choose one free body at a time.',
    'Solve planar and spatial force balances and recognize dependent equations.',
    'Use a shared cable tension to test an entire network for compatibility.',
  ],
  needs:['Unit directions from endpoint coordinates','Simultaneous linear equations','Free-body diagrams and tension-only contacts'],
  workshop:'04-02',
  onPaper: {
    after:"What can a smooth guide actually hold?",
    title:"Which face of a locating groove unloads first?",
    ask:"In a vertical plane a smooth circular roller weighing 180 N sits in a V groove. The left and right faces push along the inward unit normals (3, 4)/5 and (−4, 3)/5. Take x right and y up. A signed horizontal force P acts through the roller center. Find all P allowing static balance with nonnegative reactions. If either direction of P is possible, what symmetric force range fits inside those limits?",
    steps:[
      {text:"Both normals pass through the center. All four forces are concurrent, so the force balance suffices. Name the left and right normal magnitudes L and R in newtons.",
        math:"3L-4R=-5P,\\qquad4L+3R=900"},
      {text:"The two unit normals happen to be perpendicular. Project the required support force (−P, 180) onto each one to isolate both reactions.",
        math:"L=144-0.6P,\\qquad R=108+0.8P"},
      {text:"At P = −135 N the right face unloads. At +240 N the left face unloads. Both contacts can push strictly inside the interval. At either endpoint one contact carries the whole reaction."},
      {text:"For a symmetric command the smaller magnitude governs. Every force in the range −135 to +135 N admits equilibrium. A larger negative command would require a pull from the right face."},
    ],
    verify:"At +240 N the remaining normal is 300 N along (−4, 3)/5. Its components are (−240, 180) N. At zero side force the reactions are unequal, as expected for faces at different slopes.",
  },
  sections:[
    {title:'Shrink a joint only when its size is irrelevant',steps:[
      {text:'At a compact ring, the lines of the applied cable tensions can be idealized as passing through a common point. Isolate the ring and replace every removed cable by a force pulling along that cable. Include the ring’s own weight if it matters. All moments about the joint vanish automatically.'},
      {text:'A particle at rest requires each component of its resultant to vanish. In a plane two independent component equations are available. In space there can be three.',math:String.raw`\sum_i T_i\hat{\mathbf u}_i+\mathbf P=\mathbf 0`},
      {text:'Here P collects the known forces. A finite bracket with separated attachments requires a moment balance as well. Shrinking that bracket into one point could conceal a turning effect even if the forces close perfectly.'},
      {text:'A negative answer for a tension means the assumed taut arrangement cannot carry that load at that geometry. If the cable slackens, remove it from the force balance and reconsider which additional restraints or changed position would be needed.'},
    ]},
    {title:'Check the geometry before solving',steps:[
      {text:'Two equal slings hold a load W symmetrically. Let θ be each sling angle above horizontal. Horizontal components cancel by symmetry. Each vertical component is only T sin θ.',math:String.raw`T=\frac{W}{2\sin\theta}`},
      {text:'As θ approaches zero the required tension grows without bound. At zero angle the horizontal balance still has solutions, but no finite tensions provide upward support. Count the independent directions as well as the unknowns.'},
      {text:'In space, three taut cables whose directions lie in one plane cannot balance an applied component normal to it. Even when the directions are independent, the solution can demand a negative tension. Both direction and sign tests matter.'},
    ]},
    {title:'Carry one interaction into the next free body',steps:[
      {text:'In a light, straight tie between two rings, one tension magnitude acts at both ends. Use opposite directions on the two joint diagrams. A light cord routed over an ideal frictionless pulley also transmits equal tension, but its direction can change.'},
      {text:'Separate cables attached to the same ring do not automatically share a tension. Solve for each unless a connection enforces equality. A movable pulley carried by two spans receives their vector sum. If the outgoing spans enclose angle φ, their equal pulls have opposite transverse components about the bisector. The resultant has magnitude 2T cos(φ/2). It reaches 2T only for spans pointing the same way.'},
      {text:'For a network, begin at a joint with enough independent force directions to solve the unknowns. Transfer the shared forces to the next joint and check the whole assembly. Internal ties vanish from the external sum. That cancellation is why an overall balance alone can miss a local mismatch.'},
    ]},
    {title:'What can a smooth guide actually hold?',steps:[
      {text:'A compact 120 N slider is captured on a smooth straight rail rising 12 units for every 5 to the right. A vertical spring runs from the slider to an anchor above it. What horizontal actuator force holds it here? Treat the slider as a particle.'},
      {text:'The linear spring has stiffness 600 N/m and zero tension at 0.23 m. Its current length is 0.38 m. Only the extension contributes to the upward force, leaving a net 30 N downward from spring and weight.',
        math:'T=(600)(0.38-0.23)=90\\,\\mathrm N'},
      {text:'The rail permits sliding in the direction (5, 12)/13. With no friction its reaction has zero component along that direction. Project the balance onto the rail with actuator force P positive to the right.',
        math:'\\frac{5P-12(30)}{13}=0\\quad\\Longrightarrow\\quad P=72\\,\\mathrm N'},
      {text:'Now close the force balance. The rail exerts (−72, 30) N, perpendicular to (5, 12) as required. The actuator force exceeds the unbalanced vertical load because so little of a horizontal force points up this steep rail.'},
      {text:'A captured slider can bear on either side of the rail. A block resting against one smooth face can receive a push only. For that model also check which way the calculated reaction points.'}
    ]},
  ],
  worked:[
    {title:'Balance a ring under side pull',prompt:'One cable leads from a ring toward (−4, 3) and another toward (3, 4), using relative coordinates in meters. A tool pulls the ring 500 N down and a hose pulls it 100 N right. Find the two cable tensions.',steps:[
      {text:'Each direction has length 5 before normalization. Use x right and y up. Denote the cable tensions in newtons by A and B.',math:String.raw`-0.8A+0.6B=-100,\qquad 0.6A+0.8B=500`},
      {text:'Multiply the first equation by −0.8 and the second by 0.6 and add. The B terms cancel, giving A = 380 N. Substitution gives B = 340 N.'},
      {text:'Both cables pull. The leftward component of A exceeds the rightward component of B by exactly the hose pull.'},
    ],check:'The upward contributions are 228 and 272 N. Replacing the two cable tensions by their arithmetic mean would lose the horizontal balance.'},
    {title:'Use one spatial direction to start the solution',prompt:'A small sensor node at the origin connects to anchors at (−3, 0, 4), (3, 0, 4) and (0, 3, 4) m. A measured external force (120, −180, −900) N also acts on it. Find tensions A, B and C in that order.',steps:[
      {text:'Only C has a y component. Its direction cosine there is 3/5, so C = 300 N. It also supplies 240 N in z.'},
      {text:'The other two cables must provide 660 N vertically and 120 N in the negative x direction.',math:String.raw`0.8(A+B)=660,\qquad 0.6(A-B)=120`},
      {text:'The sum is 825 N and the difference is 200 N. The tensions are A = 512.5 N and B = 312.5 N.'},
    ],check:'All three anchors have positive z direction. Reversing the entire external load would require negative tension in every cable.'},
    {
      title:"Where a sliding eye settles between unequal anchors",
      prompt:"A continuous 10 m cord passes through a small smooth eye carrying a 640 N vertical load. Its ends are fixed at (0, 0) and (6, 2) m, with y up. Treat the cord as weightless and inextensible and the eye as a particle below both anchors. Determine its equilibrium coordinates and the cord tension. Can it hang directly below the midpoint of the anchors?",
      steps:[
        {text:"Both straight spans have the same tension. With no horizontal load on the eye, their horizontal direction cosines have equal magnitude and opposite signs. Both spans rise, so they also have the same upward direction cosine."},
        {text:"The horizontal projections span 6 m in total. Divide by the total length to find the common cosine. The two vertical force components carry the entire weight.",math:"\\cos\\theta=6/10,\\qquad\\sin\\theta=0.8,\\qquad T=640/(2\\sin\\theta)=400\\ \\mathrm N"},
        {text:"Let a and b be the left and right span lengths. The higher right anchor requires 2 m more vertical rise.",math:"a+b=10,\\qquad 0.8(b-a)=2\\quad\\Rightarrow\\quad a=3.75,\\ b=6.25\\quad(\\mathrm m)"},
        {text:"From the left anchor move 0.6a right and 0.8a down. The eye settles at (2.25, −3.00) m, 0.75 m left of the midpoint in plan."},
      ],
      check:"From the eye to the higher anchor the vector is (3.75, 5.00) m. Multiplying its unit vector by 400 N gives (240, 320) N. The left span supplies (−240, 320) N, closing both force balances.",
    },
  ],
  practice:[
    {kind:'number',label:'Tension in one sling',unit:'N',value:300/Math.sin(20*Math.PI/180),abs:0.5,
      prompt:'A 600 N light fixture hangs at rest from two identical cables, each 20° above horizontal and arranged symmetrically. Find the tension magnitude in either cable.',
      hint:'Each cable supplies half the weight vertically. The stated angle starts at the horizontal.',
      slips:[{value:300,feedback:'This is the vertical component of each tension. The sloping cable also carries a horizontal component.'},{value:300/Math.cos(20*Math.PI/180),feedback:'Cosine would give the vertical fraction for an angle measured from vertical.'}],
      solution:[
        {text:'Resolve one tension. Its upward contribution is T sin 20°. Two such contributions balance 600 N.'},
        {text:'Divide the required 300 N component by sin 20° to obtain about 877.14 N.'},
      ],check:'The shallow cable can carry more tension than the full weight while supplying only half of it vertically.'},
    {kind:'number',label:'Horizontal tie tension',unit:'N',value:360,abs:0.1,
      prompt:'A small ring supports a 480 N downward load. One cable runs up and left in the direction (−3, 4) and a horizontal tie runs right. Find the tie tension.',
      hint:'Solve vertically for the diagonal cable, then resolve that tension horizontally.',
      slips:[{value:600,feedback:'That is the diagonal tension. Only its horizontal component is opposed by the tie.'}],
      solution:[
        {text:'The diagonal’s vertical fraction is 4/5. A total of 600 N supplies 480 N upward.'},
        {text:'The leftward component is 3/5 of 600 N. The horizontal tie must supply 360 N rightward.'},
      ],check:'The ratio of the two known components is 360/480 = 3/4, matching the diagonal geometry.'},
    {kind:'choice',prompt:'Three separate cables leave a point along different directions, all lying in the horizontal plane. The point also carries a downward load. No other support acts. Which conclusion follows?',
      options:[
        {text:'There is a unique balancing set of three tensions.',feedback:'Count the independent force directions. Each vertical direction cosine is zero.'},
        {text:'Two tensions balance the load with one cable slack.',feedback:'Eliminating a horizontal cable cannot create the missing vertical component.'},
        {text:'No set of cable tensions balances the load.',feedback:'Even unlimited horizontal tension has no vertical component. The vertical equation cannot close.'},
      ],correct:2,hint:'The cables have separate tensions. Their directions may still be linearly dependent. Examine the vertical equilibrium equation first.',
      solution:[
        {text:'Every tension contributes zero in the vertical equation. The equation would require the downward load itself to vanish.'},
        {text:'The point might settle lower and develop inclined cable directions. That would change the specified geometry.'},
      ],check:'Even replacing the cables by horizontal rods that can push would leave the vertical equation unsatisfied.'},
    {kind:'number',label:'Resultant cord force on the pulley',unit:'N',value:150*Math.sqrt(3),abs:0.1,
      prompt:'A light cord passes over a fixed ideal pulley. Tension is 150 N and the two outgoing spans make a 60° angle with each other. Find the magnitude of their combined force on the pulley.',
      hint:'Resolve both pulls along the angle bisector. The transverse components oppose each other.',
      slips:[{value:300,feedback:'This would require parallel outgoing spans in the same direction.'},{value:150,feedback:'Check the half-angle between each pull and the bisector. It is 30°.'}],
      solution:[
        {text:'Each pull contributes 150 cos 30° N along the bisector. The perpendicular contributions cancel.'},
        {text:'The combined force magnitude is 300 cos 30° N, about 259.81 N.'},
      ],check:'Opposite spans at 180° would give zero resultant. A 60° separation gives a substantial fraction of the maximum.'},
  ],
  assignment:{
    title:'Keep both suspended rings on their marks',
    brief:'Two massless rings A and B lie at (0, 0) and (4, 0) m. A horizontal light tie joins them. A cable leads from A to the fixed left anchor at (−3, 4) m. Another leads from B to the right anchor at (8, 3) m. Ring A carries 800 N downward. Ring B initially carries 450 N downward and later 500 N. Treat the tie and cables as straight, taut and inextensible, with negligible weight. Include only the stated loads and any restraint explicitly added. The right cable tension limit for this exercise is 800 N.',
    deliverables:[
      'Solve both initial joint balances independently. Verify that the two inferred tie tensions agree.',
      'At the new load, find the extra horizontal restraint needed at B to keep the original positions. Check whether a restraint rated at 80 N would satisfy all stated limits.',
      'Remove that extra restraint. Keep the right anchor’s x coordinate fixed and choose a new anchor height and corresponding cable length so both rings can remain on their marks. Check the right tension.',
    ],
    review:[
      {text:'The left cable needs 1000 N to lift 800 N, leaving a 600 N tie tension. With a 450 N downward load the right cable carries 750 N and also requires 600 N horizontally.'},
      {text:'The load at A is unchanged, so the tie still carries 600 N. With 500 N at B the right cable needs T = 500/(3/5) ≈ 833.33 N. Its horizontal component is (4/5)T ≈ 666.67 N to the right. Subtract the 600 N from the tie to get the required 66.67 N restraint to the left. The restraint fits its rating but the right cable exceeds 800 N.'},
      {text:'Without restraint the right cable must supply (600, 500) N. Rise over run must be 5/6. The 4 m run requires a rise of 10/3 m and a cable length of about 5.207 m.',math:String.raw`T_R=\sqrt{600^2+500^2}\,\mathrm N\approx781.02\,\mathrm N`},
      {text:'The revised geometry meets the right-cable criterion. If the original cable length were fixed at 5 m, moving the anchor upward alone could not preserve the two marked positions.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 3.4, 2D Particle Equilibrium',url:'https://engineeringstatics.org/CH03-2d-particles.html',lookFor:'Compare the number of unknown cable magnitudes with the independent directions at a planar joint.'},
    {title:'Engineering Statics, 3.5, 3D Particle Equilibrium',url:'https://engineeringstatics.org/ch3-3d-particles.html',lookFor:'Look for a coordinate component that isolates one of the unknown tensions.'},
  ],
} satisfies Week
