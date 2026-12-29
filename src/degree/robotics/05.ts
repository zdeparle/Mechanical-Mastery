import figures from '../figures/robotics/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Inverse kinematics and branch selection',
  question:'Both endpoint solutions obey the joint limits. Can a continuous branch of the arm pass through a forbidden angle in between?',
  goals:['Derive both inverse solutions of a two-link planar arm.','Separate numerical roundoff from a target outside physical reach.','Select a continuous allowed branch and investigate interior angle extrema.'],
  needs:['Forward kinematics of a planar arm','The cosine law and two-argument arctangent','Bounds on an angle interval'],
  workshop:'04-02',
  sections:[
    {title:'Recover the relative elbow angle',steps:[
        {text:'Let a and b be positive link lengths. For the target point (x,y) in the base frame, square and add the two forward equations. The absolute shoulder angle cancels. The remaining equation fixes the cosine of the relative elbow angle.'},
        {text:'Define D as that cosine. If |D| exceeds one by more than numerical rounding, the target is outside the free-joint radial workspace. State this result before applying inverse trigonometric functions.',math:String.raw`D=\frac{x^2+y^2-a^2-b^2}{2ab},\quad s_2=\pm\sqrt{1-D^2},\quad q_2=\operatorname{atan2}(s_2,D)`},
        {text:'For a computed value a few floating-point steps outside the interval, check the original geometry and scale before clamping numerical noise to an endpoint. A physical length or calibration uncertainty calls for a reach interval. Projecting onto the nearest circle would change the request.'},
        {text:'Both signs are important. They describe different elbow postures for an interior target. At a collinear boundary the branches merge modulo full revolutions. For equal links folded back to the base, the target and local tip vectors both vanish. Their bearings are undefined. Every allowed shoulder angle gives the same point, so a numerical value returned by atan2(0,0) would have no physical significance.'},
      ]},
    {title:'Recover the shoulder with quadrant information',steps:[
        {text:'Relative to the direction of the first link, the tip has coordinates (a + b cos q₂, b sin q₂). Its absolute bearing is atan2(y,x). Subtract the local bearing to obtain the shoulder rotation.',math:String.raw`q_1=\operatorname{atan2}(y,x)-\operatorname{atan2}(b\sin q_2,a+b\cos q_2)`},
        {text:'Use the two-argument function to retain quadrants. Generate equivalent angles separated by full turns only where the physical joint permits them. A cable-limited joint can assign different admissibility to orientations that appear equivalent on a trigonometric circle.'},
        {text:'For a three-revolute planar arm with a desired final heading ψ and a final link of length c, first remove that link to obtain the wrist center. Solve the first two joints there, then calculate the third angle.',math:String.raw`p_w=p_{\rm tip}-c[\cos\psi,\sin\psi]^T,\qquad q_3=\psi-q_1-q_2`},
      ]},
    {title:'Keep a branch through the entire task',steps:[
        {text:'Substitute every candidate back into forward kinematics. Reject those outside actual joint limits or in collision. For a sequence of targets, prefer small continuous changes in the physical joint coordinates, including winding state. A nearest candidate at each isolated point can lead to a dead end later.'},
        {text:'A branch cannot generally switch elbow sign without passing through a straight or folded configuration. Verify that such a transition is physically allowed and that required rates remain bounded. A different approach segment can be less demanding. A useful test is continuity of sin q₂. Positive and negative values cannot connect on a continuous path without a zero in between. Adding a full turn to the reported angle does not alter this test.'},
        {text:'Consider a smooth tip path p(t) and elbow position E(t) on a regular two-link branch. The second link has constant length, so differentiating its squared length gives',math:String.raw`(p-E)\cdot(\dot p-\dot E)=0.`},
        {text:'At a shoulder turning point the elbow is momentarily still. If the tip continues moving, its tangent must then be perpendicular to the second link. On a horizontal sweep, for instance, inspect candidates with the second link vertical. Check each candidate against the actual path segment and the chosen elbow branch.'},
        {text:'Check extrema along each segment. Monotone Cartesian coordinates do not imply monotone joint angles. Sampled points are useful tests, while a proof of compliance needs a bound on what happens in between.'},
      ]},
  ],
  worked:[
    {title:'Find both postures',prompt:'A planar arm has a = 0.40 m and b = 0.30 m. Reach (0.40,0.30) m with no heading constraint. Report both principal elbow branches in degrees.',
      steps:[
        {text:'The squared distance is 0.25 m², exactly a² + b². Thus D = 0 and q₂ = +90° or −90°.'},
        {text:'The absolute target bearing is about 36.87°. For the positive elbow branch subtract atan2(0.30,0.40) = 36.87°, obtaining q₁ = 0°.'},
        {text:'For the negative branch subtract −36.87°, obtaining q₁ ≈ 73.74°. Both satisfy the target.'},
      ],check:'The positive branch ends with heading 90°, while the negative branch ends near −16.26°. A heading limit could distinguish them.'},
    {title:'Reach a point with a heading',prompt:'Add a 0.10 m third link to the preceding arm. Require tip (0.40,0.40) m with final heading +90°. The wrist angle q₃ is limited to ±45°. Which candidate fits?',
      steps:[
        {text:'The final link must point straight up. Subtract (0,0.10) m to recover the previous wrist target (0.40,0.30) m.'},
        {text:'The positive elbow branch gives q₃ = 90 − 0 − 90 = 0°.'},
        {text:'The negative branch gives q₃ ≈ 90 − 73.74 + 90 = 106.26°, outside the wrist limit.'},
      ],check:'With the positive branch the two vertical spans sum to 0.40 m. The horizontal shoulder link alone supplies x = 0.40 m.'},
    {
      title:"Passing through a folded pose without resetting a joint",
      prompt:"A planar arm has two 300 mm links. Its point tip must trace the x-axis from −300 to +300 mm through the shoulder at the origin. Require the elbow point to stay strictly above that axis. The shoulder has full travel and the relative elbow angle is measured continuously from straight, positive counterclockwise. Compare physical elbow ranges 110° to 250° and −180° to +180°. Ignore link thickness and collisions.",
      steps:[
        {text:"Equal distances from the shoulder and tip put the elbow on their perpendicular bisector for x ≠ 0. Select the upper intersection. Continuity fixes the limiting elbow position at x = 0.",math:"E=\\left(\\frac{x}{2},\\sqrt{300^2-\\frac{x^2}{4}}\\right)\\ \\mathrm{mm}"},
        {text:"The shoulder angle θ falls from 120° through 90° to 60°. The vector from elbow to tip reflects the first link across the x-axis, so its absolute heading is −θ modulo a full turn."},
        {text:"Subtract the shoulder heading and unwrap continuously. This representation of the relative angle stays inside the first range.",math:"q_2=360^\\circ-2\\theta,\\qquad120^\\circ\\to180^\\circ\\to240^\\circ"},
        {text:"The second range admits each pose separately. Its initial angle must be +120° and its final angle −120°. Switching readings from +180° to −180° would require crossing a physical stop."},
      ],
      check:"At x = 0 every perfectly folded shoulder heading puts the tip at the origin. Even a pause there cannot change the relative angle continuously from +180° to −180° while keeping the tip at the origin.",
    },
  ],
  practice:[
    {kind:'number',label:'Positive elbow angle',unit:'°',value:60,abs:0.02,slips:[
        {value:120,feedback:'This is the internal triangle angle between the backward first-link direction and the second link.'},
      ],prompt:'Two equal links each have length 0.30 m. The target distance from the base is 0.30√3 m. Find the relative elbow angle between 0° and 180°.',hint:'The angle is zero when the arm is straight. Use the relative rotation convention.',
      solution:[
        {text:'The cosine is (3a² − 2a²)/(2a²) = 0.5.'},
        {text:'The principal positive relative angle is 60°.'},
      ],check:'Two equal link vectors separated by 60° sum to a vector of magnitude √3 times either length.'},
    {kind:'choice',correct:2,options:[
        {text:'It is reachable with q₂ = 0°.',feedback:'That projects the target onto the workspace boundary and hides the position error.'},
        {text:'It needs the negative elbow branch.',feedback:'The sine expression is non-real for both signs at the supplied D.'},
        {text:'It lies beyond full extension.',feedback:'A value this far above one indicates a geometric mismatch in the checked data.'},
      ],prompt:'For a fixed-base planar two-link arm the cosine law gives D = cos(q₂) = 1.12 at the requested point, even after checking units and calibration. What should the solver report?',hint:'A real elbow angle must have a cosine inside a bounded interval.',
      solution:[
        {text:'The target radius exceeds a + b under the given geometry.'},
        {text:'A planner could separately propose a new base location or an explicitly relaxed target.'},
      ],check:'An approximate solution must report its residual against the original request.'},
    {kind:'number',label:'Wrist-center x coordinate',unit:'mm',value:300,abs:0.05,slips:[
        {value:500,feedback:'Adding the final link projection moves from the wrist to the tip, opposite the required reconstruction.'},
      ],prompt:'A planar tool must reach (400,250) mm at heading 60°. Its final link is 200 mm along tool x. Find the x coordinate of the wrist center.',hint:'Subtract the final link projection along base x.',
      solution:[
        {text:'The final link contributes 200 cos 60° = 100 mm.'},
        {text:'Subtract from 400 mm to obtain 300 mm.'},
      ],check:'The corresponding y coordinate is 250 − 200 sin 60° ≈ 76.79 mm.'},
    {kind:'number',label:'Required wrist angle',unit:'°',value:-35,abs:0.02,slips:[
        {value:35,feedback:'The current heading already exceeds the target. The last rotation must reverse that excess.'},
      ],prompt:'A three-revolute planar chain has q₁ = +25° and q₂ = +70°. A target calls for heading +60°. Give q₃ in the interval from −180° to +180°.',hint:'Compute the absolute heading before the wrist correction.',
      solution:[
        {text:'The second-link heading is 25 + 70 = 95°.'},
        {text:'The wrist must supply 60 − 95 = −35°.'},
      ],check:'Summing all three signed relative rotations gives the specified heading.'},
  ],
  assignment:{title:'Expose a missed angle limit on a straight move',brief:'Use link lengths 0.40 and 0.30 m. The tip must move along x = 0.40 m from y = 0.10 to 0.40 m. The shoulder range is −20° to +75.50° and the elbow range is −120° to +120°. Ignore collisions. Use the signed elbow angle to label branches.',
    deliverables:['Calculate both inverse solutions at both ends and identify the only branch that passes the endpoint tests.','On that branch, find the intermediate configuration in which the second link points along base +x. Compare its shoulder angle with the limit and verify its y coordinate lies on the segment.','Explain whether changing branches or slowing the trajectory can repair the violation. Propose a geometric revision and a verification method.'],
    review:[
        {text:'At the start the positive and negative elbow solutions in degrees are approximately (−29.28,+109.47) and (+57.35,−109.47). At the end they are (+14.52,+73.04) and (+75.48,−73.04). Only the negative branch passes both endpoint checks.'},
        {text:'When the second link points along +x, the elbow has x = 0.40 − 0.30 = 0.10 m. The upper elbow position gives y = √(0.40² − 0.10²) ≈ 0.38730 m. The shoulder angle is arccos(0.10/0.40) ≈ 75.5225°.'},
        {text:'The elbow angle there is −75.5225°. This point on the negative branch exceeds the shoulder limit by about 0.0225°. It is the maximum on that branch. The second link can supply at most 0.30 m along x, so 0.40 cos q₁ ≥ 0.10 m. Equality holds here. The endpoint checks missed it.'},
        {text:'The path never reaches a collinear position, so a continuous branch switch is unavailable. Time scaling cannot repair the geometry. Moving the base 10 mm left makes the requested line x = 0.41 m. Now cos q₁ ≥ 0.11/0.40, so q₁ ≤ 74.04°. The negative branch keeps q₁ positive since its local bearing is negative. Its largest elbow magnitude occurs at the nearest point, y = 0.10 m, and is below 108°. Check the remaining margin against calibration uncertainty.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, inverse kinematics of open chains',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/inverse-kinematics-of-open-chains/',lookFor:'Compare existence, multiplicity and reachability in inverse kinematics.'},
    {title:'MIT Robotic Manipulation, motion planning',url:'https://manipulation.csail.mit.edu/trajectories.html',lookFor:'Relate pointwise inverse solutions to constraints on an entire path.'},
  ],
} satisfies Week
