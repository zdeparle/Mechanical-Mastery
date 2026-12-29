import figures from '../figures/dynamics/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Planar rigid-body velocities',
  question:'A pin connects two moving links. Which velocity do they share, and which angular speeds can differ?',
  goals:['Determine planar velocities from the rigid-distance constraint.','Locate an instantaneous center and recognize pure translation or an underdetermined construction.','Solve a two-link velocity problem and check it with a second geometric method.'],
  needs:['Right-hand rule for vector products','Rigid link constraints','Two simultaneous linear equations'],
  workshop:'04-02',
  sections:[
    {title:'Build the velocity field from one point',steps:[
        {text:'Take a rigid body moving in the xy plane. A and B are material points on the same body. Their separation vector r from A to B can turn but its length stays fixed. Its derivative must be perpendicular to r with magnitude equal to the absolute angular speed times the length.'},
        {text:'Use positive angular velocity ω counterclockwise about +z. The vector k × r turns r by 90° counterclockwise. Add the velocity of A to get the absolute velocity of B.',math:String.raw`\mathbf v_B=\mathbf v_A+\omega\mathbf k\times\mathbf r_{B/A},\qquad (v_{Bx},v_{By})=(v_{Ax}-\omega\,\Delta y,v_{Ay}+\omega\,\Delta x)`},
        {text:'Taking the dot product with r gives a useful compatibility test. Components of the two endpoint velocities along the link must agree. The transverse components can differ.',math:String.raw`(\mathbf v_B-\mathbf v_A)\cdot\mathbf r_{B/A}=0`},
        {text:'This equation applies to a pair of material points. A block sliding along a slot changes which point of the slotted body it touches. In that case an additional relative velocity is required.'},
      ]},
    {title:'Find a point of zero velocity at one instant',steps:[
        {text:'If ω is nonzero, solve for a point I of the extended rigid plane whose velocity is zero. The vector from A to I is perpendicular to the velocity of A. The center can lie well outside the physical member. To recover its position, set the velocity of I to zero and rotate the resulting vector equation by 90° again. Two such rotations reverse the original in-plane vector.',math:String.raw`\mathbf r_{I/A}=\frac{\mathbf k\times\mathbf v_A}{\omega},\qquad \mathbf v_B=\omega\mathbf k\times\mathbf r_{B/I}`},
        {text:'When two known velocity directions are nonparallel, draw the perpendicular through each corresponding point. Their intersection locates I. Known speed at one point then fixes the angular speed and the velocity at any other point.'},
        {text:'For compatible nonzero velocities, distinct parallel normals require translation. Coincident normals leave the location undetermined by directions alone. Distinct parallel normals and unequal velocity vectors would contradict the rigid-body assumption. The speeds and positions decide. Equal velocities of two distinct material points imply zero angular speed in the plane.'},
        {text:'The instantaneous center describes velocities only. A point at zero velocity can have substantial acceleration. The current center also need not be the same material point at a later time.'},
      ]},
    {title:'Move through a chain one link at a time',steps:[
        {text:'An ideal revolute joint keeps two material points coincident. Each attached link assigns the same absolute velocity to that pin center. Its links can rotate independently. A fixed guide supplies a direction constraint on a slider velocity.'},
        {text:'Start with a link whose input is known. Compute its pin velocity, then write the vector equation for the next body. A planar equation supplies two scalar conditions. Draw directions or choose signed unknowns before solving.'},
        {text:'If the resulting equations lose rank, check the configuration. Some commands fail at a toggle. Others leave an instantaneous motion undetermined by the velocity equations alone. An apparent infinite speed ratio calls for examining the position and acceleration constraints.'},
      ]},
    {title:'Which velocity must a slot share with its pin?',steps:[
      {text:'A pin moves at (0.90, 0.10) m/s in fixed rightward and upward axes. It stays in a straight slot whose unit direction is (0.6, 0.8). The plate carrying the slot can translate only vertically. Find the signed plate speed U.'},
      {text:'At contact, motion along the slot is free. Motion through its wall is impossible. Subtract the velocity of the plate and take the component along a perpendicular unit vector.',
        math:'(-0.8,0.6)\\cdot(0.90,0.10-U)=0'},
      {text:'The plate must descend while the pin rises. Verify that the relative velocity lies along the slot and read the required sliding speed from its multiplier.',
        math:'U=-1.10\\ \\mathrm{m/s},\\qquad (0.90,1.20)=1.50(0.6,0.8)'},
      {text:'If a bearing locked the pin to the plate, both components would have to agree. The prescribed horizontal motion would then be impossible.'}
    ]},
  ],
  worked:[
    {title:'Recover the velocity of a bracket tip',prompt:'A bracket point A has velocity (0.8, −0.3) m/s. A tip B is 0.20 m right and 0.15 m above A. The bracket turns clockwise at 4 rad/s. Find the tip velocity.',
      steps:[
        {text:'The signed angular velocity is −4 rad/s. Rotating the separation vector by 90° gives (−0.15, 0.20) m.'},
        {text:'Multiply by −4 to obtain relative velocity (0.60, −0.80) m/s. Adding the velocity of A gives (1.40, −1.10) m/s.'},
        {text:'The relative speed is 1.00 m/s, equal to 4 times the separation of 0.25 m.'},
      ],check:'The relative velocity dotted with (0.20, 0.15) vanishes. This independently checks the rigid-distance condition.'},
    {title:'Locate a moving link’s center',prompt:'At one instant A = (0, 0.30) m slides horizontally to the right at 0.60 m/s. B = (0.40, 0) m on the same link slides vertically. Find the instantaneous center, angular velocity and signed vertical speed of B.',
      steps:[
        {text:'The normal to the velocity at A is the vertical x = 0. The normal at B is y = 0. Their intersection is the origin.'},
        {text:'At A, a positive angular velocity would carry the point left. The actual speed gives ω = −0.60/0.30 = −2 rad/s.'},
        {text:'At B the same angular velocity gives vᵧ = −2(0.40) = −0.80 m/s.'},
      ],check:'The vector from A to B is (0.40, −0.30). The velocity difference (−0.60, −0.80) is perpendicular to it.'},
    {
      title:"Can two parallel steering wheels roll around this turn?",
      prompt:"A small cart rolls on a level floor. In a fixed frame that points x forward and y left at this instant, the two rear wheel centers lie at (0, ±0.30) m. The left center moves straight ahead at 1.20 m/s and the right at 1.80 m/s. The front wheel centers lie at (0.80, ±0.30) m. All centers are fixed in the chassis. Assume ideal thin wheels with no sideways slip. Find both forward steering angles measured left from x. Can one common angle work?",
      steps:[
        {text:"Take counterclockwise yaw as positive. Across the rear axle the forward velocity varies as V − ωy. The axle midpoint has no lateral velocity because both ends have none.",math:"V-0.30\\omega=1.20,\\quad V+0.30\\omega=1.80,\\quad V=1.50\\ \\mathrm{m/s},\\quad\\omega=1.00\\ \\mathrm{rad/s}"},
        {text:"The front centers sit 0.80 m ahead of their rear partners. Their forward velocities are unchanged. Yaw adds the same leftward velocity to each.",math:"\\mathbf v_L=(1.20,0.80)\\ \\mathrm{m/s},\\qquad\\mathbf v_R=(1.80,0.80)\\ \\mathrm{m/s}"},
        {text:"Each wheel must point along its own center velocity. The inner wheel needs the greater angle. A common angle would introduce lateral scrub.",math:"\\delta_L=\\tan^{-1}(0.80/1.20)\\approx33.69^\\circ,\\qquad \\delta_R=\\tan^{-1}(0.80/1.80)\\approx23.96^\\circ"},
      ],
      check:"The instantaneous center lies on the rear axle line, 1.50 m left of its midpoint. The radius vectors to the front centers are (0.80, −1.20) and (0.80, −1.80) m. Each has zero dot product with its calculated velocity.",
    },
  ],
  practice:[
    {kind:'number',label:'Horizontal velocity',unit:'m/s',value:0.3,abs:0.002,slips:[
        {value:-0.6,feedback:'This is the horizontal velocity relative to A. Include the translation of A.'},
      ],prompt:'Point A of a plate moves at (0.9, 0) m/s. Point B is 0.20 m directly above it. At ω = +3 rad/s find the horizontal component of the absolute velocity of B.',hint:'Turning the upward radius counterclockwise gives a leftward relative velocity.',
      solution:[
        {text:'The relative component is −3(0.20) = −0.60 m/s.'},
        {text:'Adding 0.90 m/s gives +0.30 m/s.'},
      ],check:'The two velocities have equal components along their vertical separation.'},
    {kind:'choice',correct:2,options:[
        {text:'The plate is at rest.',feedback:'Each of the stated velocities is nonzero.'},
        {text:'The angular acceleration is zero.',feedback:'The instantaneous velocities do not constrain the next change in angular speed.'},
        {text:'The plate is in instantaneous translation.',feedback:'The only planar angular velocity producing zero relative speed across a finite separation is zero.'},
      ],prompt:'Two distinct material points of a rigid plate in planar motion have the same instantaneous velocity (0.4, −0.2) m/s. What follows about the plate?',hint:'Consider the difference of the two velocities and the nonzero separation.',
      solution:[
        {text:'The relative speed is the angular speed times the point separation.'},
        {text:'The separation is nonzero. Angular velocity is zero, so all points have the same velocity at this instant.'},
      ],check:'An angular acceleration can begin changing the velocity pattern immediately afterward.'},
    {kind:'number',label:'Link angular velocity',unit:'rad/s',value:-5,abs:0.005,slips:[
        {value:5,feedback:'A clockwise contribution is needed to cancel the upward velocity of A.'},
      ],prompt:'At one instant the separation from A to B is (+0.12, +0.09) m. A has velocity (+0.30, +0.60) m/s. B slides horizontally. Find the signed counterclockwise angular velocity of the link.',hint:'Use the vertical component equation first because the guide imposes zero vertical velocity at B.',
      solution:[
        {text:'Write 0 = 0.60 + ω(0.12).'},
        {text:'The signed angular velocity is −5.0 rad/s.'},
      ],check:'The horizontal speed component of B is 0.30 − (−5)(0.09) = 0.75 m/s. Its velocity difference from A is perpendicular to the link.'},
    {kind:'number',label:'Top speed',unit:'m/s',value:3.6,abs:0.005,slips:[
        {value:1.8,feedback:'This gives the center speed or the speed relative to the center. At the top both contributions point forward.'},
      ],prompt:'A wheel of radius 0.30 m rolls to the right without slip on a stationary level surface. Its center moves at 1.80 m/s. Determine the speed of the material point currently at the top.',hint:'The lower material point is instantaneously at rest. Measure the top radius from that point or add translation to rotation.',
      solution:[
        {text:'The angular speed is 1.8/0.3 = 6 rad/s.'},
        {text:'The distance from the instantaneous center to the top is 0.60 m, so the speed is 3.60 m/s.'},
      ],check:'Subtracting the same two contributions at the bottom gives zero speed there.'},
  ],
  assignment:{title:'Trace a slider-crank velocity field',brief:'A crank pivots at O = (0, 0) m and at this instant reaches A = (0.060, 0.080) m. A rigid coupler connects A to B = (0.360, 0) m on a horizontal guide. A marker C on the coupler is 0.150 m right and 0.050 m above A at this instant. The crank rotates at +8.0 rad/s. Treat all pins as ideal.',
    deliverables:['Compute the velocity of A, the coupler angular velocity and the velocity of B.','Locate the coupler instantaneous center and use it to recover the full marker velocity. Check it independently using A.','A technician assigns the crank angular velocity to the coupler. Demonstrate which guide constraint this breaks and explain why a shared pin permits the actual difference.'],
    review:[
        {text:'The crank gives vₐ = (−0.64, +0.48) m/s. The coupler separation is (0.300, −0.080) m. Setting the vertical component at B to zero gives ω = −0.48/0.300 = −1.60 rad/s.'},
        {text:'The signed velocity at B is −0.64 + 0.080(−1.60) = −0.768 m/s horizontally. The line OA is normal to the velocity at A and has slope 0.080/0.060 = 4/3. The vertical through B is normal to its horizontal velocity. Their intersection at (0.360, 0.480) m gives the coupler center for this instant.'},
        {text:'Marker C is at (0.210, 0.130) m. Rotating its separation from the center and multiplying by −1.60 gives (−0.560, +0.240) m/s. Adding the relative velocity (+0.080, −0.240) to the pin velocity agrees.'},
        {text:'Assigning +8 rad/s to the coupler would produce +2.88 m/s vertically at B. The pin at A enforces shared translation and permits relative rotation.'},
      ]},
  readings:[
    {title:'MIT 2.003SC, velocity, acceleration and rotational motion',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/velocity-acceleration-and-rotational-motion/',lookFor:'Use a moving reference point to separate translation from rotation.'},
    {title:'MIT 16.07, planar rigid-body dynamics',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec21/',lookFor:'Identify the restrictions on velocities of points fixed in the same body.'},
    {title:'MIT 16.07, translating axes',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec07/',lookFor:'Track a velocity difference in axes that translate without rotating.'},
  ],
} satisfies Week
