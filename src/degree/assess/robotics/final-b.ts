import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Robotics and motion planning · Final B', minutes:160,
  description:'Use independent simulated motion records to verify grasp, actuator demands, frame calibration and tracking. State which constraints a different time law can change.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'An analyst shifts a planar wrench from the tip of a tool to its wrist. The desired force is along the straight line passing through both points. The wrench also includes a nonzero free couple. What must happen to the moment about the wrist?',
      correct:1,
      options:[
        {text:'The wrist moment vanishes with the moment of the force.',feedback:'The force has no moment arm here, but the free couple persists.'},
        {text:'It equals the original free couple because the added force moment is zero.',feedback:'The displacement vector is parallel to the force, so its cross product with that force vanishes.'},
        {text:'It increases by the force magnitude times the wrist-to-tip distance.',feedback:'That expression assumes perpendicular directions. The stated force has zero perpendicular arm.'},
        {text:'Its sign changes because the reference point moved from distal to proximal.',feedback:'Shifting a free couple does not change its sign. A reversal would require a change in convention or in the acting body.'},
      ],
      hint:'Write the moment transformation and identify which term depends on the reference point.',
      solution:[
        {text:'The wrist moment combines a couple with the shifted force.',math:String.raw`M_W=M_T+(p_T-p_W)\times F`},
        {text:'The cross product is zero for collinear vectors, leaving the original couple at the wrist.'},
      ],
      check:'The force vector itself is unchanged when both descriptions use the same base axes.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A point payload of 2.5 kg has the translational velocity Jacobian shown at one pose of a two-revolute drawing arm. Ignore all other masses. Find its signed contribution to the off-diagonal joint inertia entry M₁₂.',
      math:String.raw`J=\begin{bmatrix}0.4&-0.2\\0.3&0.1\end{bmatrix}\ \mathrm{m/rad}`,
      label:'Coupling inertia', unit:'kg·m²', value:-0.125, abs:0.0002,
      slips:[
        {value:0.125,feedback:'The column dot product is negative at this pose. A coupling entry may have either sign.'},
        {value:-0.05,feedback:'This is the column dot product before multiplying by mass.'},
      ],
      hint:'Expand kinetic energy using the sum of the two Jacobian columns times their joint rates.',
      solution:[
        {text:'Substitute the payload velocity into the kinetic energy and compare it with the joint-space quadratic form. The dot product of the columns sets the mixed term. Negative coupling can occur when the two joint motions partly oppose each other.',math:String.raw`T=\tfrac12m\|J\dot q\|^2=\tfrac12\dot q^\mathsf T(mJ^\mathsf T J)\dot q`},
        {text:'For a point mass the matrix is m times the Gram matrix of the columns.',math:String.raw`M_{12}=m\,\mathbf j_1^T\mathbf j_2`},
        {text:'Keep the signed contributions from both rows.',math:String.raw`M_{12}=2.5[0.4(-0.2)+0.3(0.1)]=-0.125\ \mathrm{kg\,m^2}`},
      ],
      check:'The diagonal entries are 0.625 and 0.125 kg·m². Together with this coupling they give a positive determinant.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A virtual elbow arm has unrestricted planar links of 0.45 and 0.35 m with the shoulder at the origin. A circular drawing guide has fixed center (0.50,0) m. Find the largest radius of a complete guide circle a point tip can reach everywhere. Ignore joint rates, collisions and heading. Boundary points are allowed.',
      label:'Guide radius', unit:'m', value:0.3, abs:0.0005,
      slips:[
        {value:0.4,feedback:'The folded boundary would permit that radius near the shoulder, but the farthest point then exceeds total reach.'},
        {value:0.8,feedback:'This is the outer workspace radius measured from the shoulder. The drawing circle has an offset center.'},
      ],
      hint:'The farthest guide point lies on the line through shoulder and guide center. Also check the nearest point.',
      solution:[
        {text:'Outer reach limits the radius.',math:String.raw`0.50+R\le0.45+0.35=0.80\ \mathrm m`},
        {text:'At R = 0.30 m, minimum radius is 0.20 m, above the folded limit 0.10 m. The full circle is reachable.'},
      ],
      check:'The farthest point touches a singular extended pose. Geometric reach alone does not guarantee a margin for tracking error.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'At one point on a parameterized trajectory two required actuator torques are given as functions of progress acceleration a, in s⁻². The torque magnitudes must stay at or below 6 and 4 N·m respectively. Find the largest feasible nonnegative progress acceleration at this state.',
      math:String.raw`\tau_1=2a+1,\qquad \tau_2=-3a+2\qquad [\tau]=\mathrm{N\,m}`,
      label:'Progress acceleration', unit:'s⁻²', value:2, abs:0.001,
      slips:[
        {value:2.5,feedback:'This uses only the first actuator. At this acceleration the second torque is −5.5 N·m.'},
        {value:2/3,feedback:'This value makes the second torque vanish. The allowed interval extends into negative torque.'},
      ],
      hint:'Treat each absolute torque limit as a pair of inequalities and keep the common feasible interval.',
      solution:[
        {text:'The first actuator permits 0 through 2.5. Apply both signs to the second.',math:String.raw`-4\le -3a+2\le4\quad\Longrightarrow\quad-2/3\le a\le2`},
        {text:'Intersect with nonnegative acceleration and the first interval.',math:String.raw`a\in[0,2]\ \mathrm{s}^{-2}`},
      ],
      check:'At the upper bound the torques are +5 and −4 N·m. The second actuator reaches its negative limit.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'An exhaustive search finds no route in a sampled configuration graph between two valid poses. Edges were checked continuously, but the graph includes a finite subset of the allowed configurations. What can be concluded without a completeness argument for the sampling method?',
      correct:2,
      options:[
        {text:'The endpoint is unreachable in continuous configuration space.',feedback:'Graph connectivity may miss a narrow passage or a continuous path between unsampled configurations.'},
        {text:'Relaxing the clearance requirement is necessary for a path to exist.',feedback:'The failure may come from sparse sampling or missing connections. The current evidence cannot establish necessity.'},
        {text:'The graph is disconnected between the poses, leaving other paths open to study.',feedback:'Feasible edges in the graph certify returned paths, while sparse coverage limits what an unsuccessful search proves.'},
        {text:'A route would exist if the arm followed the same graph slowly enough.',feedback:'Retiming changes speed and acceleration. It does not create a missing geometric edge.'},
      ],
      hint:'Identify the domain searched by the algorithm and compare it with the set in the claim.',
      solution:[
        {text:'Exhausting the reachable graph component eliminates a route through its listed vertices and edges.'},
        {text:'It leaves unsampled configurations untested. Refinement or an independent geometric exclusion argument is needed to extend the claim.'},
      ],
      check:'A checked graph path provides constructive evidence of one route. The reverse implication requires more than an empty search result.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'In a virtual arm calibration, base axes are fixed and the camera x and y axes in the base are (0,−1) and (1,0). A fiducial is observed at camera coordinates (−0.08,+0.12) m and its known base coordinates are (0.32,0.50) m. Find the y component of the camera origin in the base.',
      label:'Camera origin y', unit:'m', value:0.42, abs:0.0002,
      slips:[
        {value:0.58,feedback:'The camera x axis points toward negative base y. A negative x coordinate therefore contributes positive base y.'},
        {value:0.38,feedback:'The camera y coordinate contributes to base x here. Use the rotated displacement.'},
      ],
      hint:'Use the fiducial point equation to isolate the unknown translation.',
      solution:[
        {text:'Multiply the signed sensor coordinates by the two supplied base directions.',math:String.raw`Rp_c=(-0.08)(0,-1)+(0.12)(1,0)=(0.12,0.08)`},
        {text:'Subtract the rotated displacement from the base point.',math:String.raw`t=(0.32,0.50)-(0.12,0.08)=(0.20,0.42)\ \mathrm m`},
      ],
      check:'With rotation fixed, this point determines both translation components. A second point can test calibration consistency.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A simulated pen follows an ideal velocity-input law with actual velocity equal to commanded velocity. The reference moves at a constant 12 mm/s. Initial error e = desired minus actual is +6 mm. With k = 4 per second, find the signed error after 0.50 s assuming no saturation.',
      math:String.raw`\dot x_{\rm cmd}=\dot x_d+k e`,
      label:'Remaining error', unit:'mm', value:6*Math.exp(-2), abs:0.002,
      slips:[
        {value:-6,feedback:'A single large explicit Euler step can overshoot. The specified continuous first-order law decays exponentially.'},
        {value:3,feedback:'The speed feedforward cancels the moving reference in the error derivative. There is no steady 12/4 offset.'},
      ],
      hint:'Differentiate the defined tracking error and substitute the exact actuator response.',
      solution:[
        {text:'The reference velocity appears in both derivatives and cancels.',math:String.raw`\dot e=\dot x_d-(\dot x_d+4e)=-4e`},
        {text:'Use the initial error in the exponential solution.',math:String.raw`e(0.5)=6e^{-4(0.5)}=0.812\ \mathrm{mm}`},
      ],
      check:'The positive error decays without changing sign. Delays or actuator bounds would require a different model.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A screw axis with unit direction s passes through q and misses the base origin. A colleague substitutes q + 0.4s for q, keeping pitch h and direction fixed. How does the normalized spatial screw vector change?',
      math:String.raw`S=(s,\,-s\times q+h s)`,
      correct:0,
      options:[
        {text:'It is unchanged, since the substitution moves only along the same axis.',feedback:'The additional term is a scalar multiple of the cross product of s with itself.'},
        {text:'The linear part gains 0.4s of additional pitch.',feedback:'The point locating the axis and the pitch are independent quantities in the formula.'},
        {text:'The angular part changes to −s because the axis point has moved.',feedback:'A translation along the axis preserves its chosen unit direction.'},
        {text:'The linear term vanishes because shifting q removes its offset.',feedback:'Adding an axial component leaves q’s perpendicular offset unchanged.'},
      ],
      hint:'Expand the cross product linearly and simplify the extra term.',
      solution:[
        {text:'Substitute the second point.',math:String.raw`-s\times(q+0.4s)+h s=-s\times q-0.4(s\times s)+h s`},
        {text:'A vector crossed with itself is zero. Both the angular and linear parts of S are unchanged.'},
      ],
      check:'Changing q perpendicular to the axis would normally specify a physically different axis.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A differential-drive base rolls on a plane without slip. Track width is 0.40 m. Measured forward wheel speeds are 0.50 m/s right and 0.30 m/s left. A marker lies 0.24 m ahead of the axle midpoint on the centerline. Find its instantaneous velocity relative to the ground resolved along the body’s lateral axis, positive to the left.',
      label:'Marker lateral velocity', unit:'m/s', value:0.12, abs:0.0002,
      slips:[
        {value:0,feedback:'No lateral slip constrains the axle midpoint. The forward marker has a rotational velocity contribution.'},
        {value:-0.12,feedback:'The faster right wheel gives positive counterclockwise yaw under the stated axes. The forward marker moves left.'},
      ],
      hint:'Use the wheel difference to calculate yaw and then apply rigid point-velocity transfer.',
      solution:[
        {text:'The axle rotates counterclockwise.',math:String.raw`\omega=(0.50-0.30)/0.40=0.50\ \mathrm{rad/s}`},
        {text:'The displacement to the marker is along body +x.',math:String.raw`v_{P,y}=0+\omega(0.24)=0.12\ \mathrm{m/s}`},
      ],
      check:'The same marker has a 0.40 m/s forward component. Its ground velocity can include a lateral component while the wheels roll without slip.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'An arm follows one fixed geometric path under a time law that may be uniformly stretched. The proposed trajectory has a collision at one intermediate pose in a static scene and exceeds an acceleration bound elsewhere. Gravity and obstacles are unchanged. Which response directly addresses both findings?',
      correct:3,
      options:[
        {text:'Stretch time until the acceleration passes and certify the route.',feedback:'A confirmed collision is unchanged by any reparameterization of the same geometric path.'},
        {text:'Check the endpoints at the slower speed instead of revisiting the interior.',feedback:'The reported problems occur away from the endpoints. Endpoint checks cannot replace the interior constraints.'},
        {text:'Increase speed through the collision point to reduce time spent there.',feedback:'A shorter duration of geometric overlap is still a collision and can worsen the acceleration demand.'},
        {text:'Reroute to clear the obstacle and recheck the new motion limits.',feedback:'Geometry determines static-scene overlap. The revised derivatives and loads determine feasible timing.'},
      ],
      hint:'List which quantities depend on the path alone and which depend on traversal time.',
      solution:[
        {text:'Uniform stretching by k leaves every pose intact but changes accelerations.',math:String.raw`q_{\rm new}(t)=q(t/k),\qquad\ddot q_{\rm new}(t)=\ddot q(t/k)/k^2`},
        {text:'Avoiding a known overlap requires a different path or physical geometry. Revalidate clearance, effort and tracking for any revised plan.'},
      ],
      check:'The acceleration screen on the original path cannot be carried over unchanged after altering its shape.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'At home a marker tip lies at (0.30,0.20) m. The first joint rotates the entire assembly by +90° about the base origin. A downstream prismatic joint also advances 0.15 m along the rotated image of its home +y axis. Find final base x coordinate. Positive rotation is counterclockwise.',
      label:'Final x', unit:'m', value:-0.35, abs:0.0005,
      slips:[
        {value:-0.2,feedback:'The original tip did rotate to x = −0.20 m, but the subsequent extension runs along the rotated slider axis.'},
        {value:-0.05,feedback:'The rotated image of home +y points in the negative x direction.'},
      ],
      hint:'Rotate the point and the slider direction separately or express both motions in the original arm frame before the base rotation.',
      solution:[
        {text:'Rotating the home point and unit direction gives',math:String.raw`R(0.30,0.20)^T=(-0.20,0.30)^T,\qquad R(0,1)^T=(-1,0)^T`},
        {text:'Advance along the rotated direction.',math:String.raw`x_f=-0.20+0.15(-1)=-0.35\ \mathrm m`},
      ],
      check:'Equivalently, rotate the local point (0.30,0.35) m by a quarter turn about the base origin.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A two-pad grasp in a classroom simulation must apply an upward resultant of 24 N and a counterclockwise contact moment of 0.24 N·m about the block center. Contacts are at x = −0.04 m and +0.04 m at center height. Horizontal normal forces are equal and opposite. Both contacts have friction coefficient 0.5 and vertical friction supplies all lift and moment. Find the minimum common normal force per pad.',
      label:'Normal force per pad', unit:'N', value:30, abs:0.01,
      slips:[
        {value:24,feedback:'This splits the lift equally and leaves no contact moment. The right pad must supply a larger vertical contribution.'},
        {value:15,feedback:'That is the required upward tangential force at the more heavily loaded pad. Divide by the friction coefficient.'},
      ],
      hint:'Balance vertical forces and moments separately. Size the common normal force from the larger tangential demand.',
      solution:[
        {text:'Let L and R be upward friction at the left and right pads.',math:String.raw`L+R=24,\qquad0.04(R-L)=0.24`},
        {text:'The solution is L = 9 and R = 15 N. Use both friction inequalities.',math:String.raw`N_{\min}=\max(|9|,|15|)/0.5=30\ \mathrm N`},
      ],
      check:'At this normal force the right pad is at its ideal friction limit. This mathematical minimum contains no robustness margin.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Each point on a planar tip path has two nonsingular inverse solutions for a two-link arm. They differ in the sign of sin q₂, where q₂ is the elbow angle. The arm starts on the positive branch. A joint limit permits just the negative branch at the end. Can a continuous motion switch branches while following this path exactly?',
      correct:2,
      options:[
        {text:'Yes. Numerical inversion can select the other branch halfway through the path.',feedback:'Changing the chosen solution in a table does not connect the two distinct physical configurations.'},
        {text:'Yes. Add 360° to the negative elbow representation at the last point.',feedback:'Adding a full turn preserves the physical elbow and the sign of its sine. It cannot join distinct branches.'},
        {text:'No. The sine would have to vanish at a straight or folded pose.',feedback:'Continuity would force the sine to pass through zero, which the nonsingular path excludes.'},
        {text:'No. Two-link arms cannot switch branches even through a straight pose.',feedback:'Paths through a branch-merging configuration can permit a change. The obstruction here is the specified nonsingular path.'},
      ],
      hint:'Find a continuous quantity with opposite signs on the two inverse branches.',
      solution:[
        {text:'For nonzero link lengths the planar position determinant is proportional to the elbow sine.',math:String.raw`\det J=ab\sin q_2`},
        {text:'The two solutions have opposite signs of this determinant. Along a continuous change its sign cannot reverse without a zero, excluded here.'},
      ],
      check:'A different initial branch, revised tip path or relaxed terminal requirement would need a fresh feasibility analysis.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A pair of joints must follow a common path with quintic rest-to-rest progress s(u) = 10u³ − 15u⁴ + 6u⁵, u = t/T. Joint displacements are +0.80 and −1.50 rad, with speed bounds 1.00 and 2.50 rad/s. Assume only speed limits apply and each joint interpolates linearly in s. Find the shortest common duration.',
      label:'Duration', unit:'s', value:1.5, abs:0.001,
      slips:[
        {value:1.125,feedback:'This time satisfies the second joint alone. Both joints must share the same clock.'},
        {value:0.8,feedback:'This uses average progress speed. Differentiate the quintic to account for the interior maximum.'},
      ],
      hint:'Find maximum progress rate in normalized time and use it for each absolute displacement.',
      solution:[
        {text:'The derivative peaks at the midpoint.',math:String.raw`ds/du=30u^2(1-u)^2,\qquad \max(ds/du)=30/16=1.875`},
        {text:'Use the larger duration demanded by the two joints.',math:String.raw`T_{\min}=1.875\max(0.80/1.00,1.50/2.50)=1.50\ \mathrm s`},
      ],
      check:'At this time the two peak speed magnitudes are 1 and 1.875 rad/s. Only the first reaches its cap.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'At a bent pose of a planar two-revolute arm, the shoulder is at (0,0), elbow at (0.30,0.10) m and point tip at (0.25,0.45) m. Both axes point out of the plane along +z. At joint rates (+0.6,−0.8) rad/s, find the signed base x velocity of the tip. The second rate is relative to the first link.',
      label:'Tip x velocity', unit:'m/s', value:0.01, abs:0.0001,
      slips:[
        {value:-0.55,feedback:'The negative elbow rate reverses its horizontal velocity contribution. Use the signed rates.'},
        {value:-0.27,feedback:'That is the first-joint contribution. The moving elbow produces a second relative-rotation contribution.'},
      ],
      hint:'Form the horizontal velocity component from each rotation axis using its own vertical distance to the tip.',
      solution:[
        {text:'For a positive rotation about +z, the x component of a unit-rate column is minus the relative y coordinate.',math:String.raw`J_{x,:}=(-0.45,-(0.45-0.10))=(-0.45,-0.35)`},
        {text:'Combine the signed column contributions.',math:String.raw`v_x=-0.45(0.6)-0.35(-0.8)=+0.010\ \mathrm{m/s}`},
      ],
      check:'The terms nearly cancel. The result is still positive because the second contribution exceeds the first by 0.01 m/s.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A simulated brush must glide along an ideal flat surface while holding a prescribed normal force. The surface height is uncertain and contact is maintained. Which task allocation avoids directly commanding two incompatible quantities along the same normal direction?',
      correct:0,
      options:[
        {text:'Track tangential position and regulate normal force while allowing normal position to adjust.',feedback:'The motion and contact objectives act in complementary directions.'},
        {text:'Impose a fixed absolute normal position and an independent fixed normal force simultaneously.',feedback:'Unknown surface height and compliance can make that position incompatible with the desired force.'},
        {text:'Command normal and tangential positions rigidly and infer exact force from path geometry.',feedback:'Without the actual surface and contact law, position alone cannot determine the transmitted force.'},
        {text:'Remove the normal feedback channel and use tangential speed error to estimate force directly.',feedback:'Tangential speed error alone does not determine normal force.'},
      ],
      hint:'Resolve the task into its surface tangent and normal components.',
      solution:[
        {text:'The surface constrains normal motion. A force loop or compliant controller can adjust that coordinate to meet the normal load.'},
        {text:'Use the independent tangent direction for the commanded sweep. Monitor actual contact and force limits during the simulated pass.'},
      ],
      check:'A lost contact or changing surface normal requires reconsidering the assumed directions and available feedback.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An orthonormal pair of planar task directions has singular gains 0.50 and 0.020 m/rad. The error is entirely along the weaker direction and has magnitude 0.006 m. Assume an exact linearized correction with no damping, no other directions and no joint constraints. Find the Euclidean norm of the minimum joint update.',
      label:'Joint update norm', unit:'rad', value:0.3, abs:0.0005,
      slips:[
        {value:0.012,feedback:'This divides by the strong gain. The given error lies along the weaker direction.'},
        {value:0.00012,feedback:'Multiplying by the gain is a forward mapping. The inverse must supply enough joint motion to produce the task correction.'},
      ],
      hint:'Express the residual in the two orthonormal singular directions. Only one coefficient is nonzero.',
      solution:[
        {text:'The strong component requires no correction. In the weak direction the output gain is 0.020 m/rad.',math:String.raw`0.020|d_2|=0.006`},
        {text:'An orthonormal change of joint basis preserves the Euclidean norm.',math:String.raw`\|d\|_2=0.006/0.020=0.30\ \mathrm{rad}`},
      ],
      check:'A small task error can produce a substantial joint step near a weak direction. Verify the nonlinear pose before accepting it.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A student includes all kinetic-energy terms for a rigid link and its payload in a joint-space mass matrix. The same payload acceleration force is then added again as an external load at the tip. No other interaction acts at the tip. What correction preserves a consistent model?',
      correct:3,
      options:[
        {text:'Keep separate terms for transmitted force and payload inertia.',feedback:'They represent the same payload acceleration and would double its contribution.'},
        {text:'Drop the payload from both force and inertia calculations.',feedback:'The payload is moving and requires kinetic energy and corresponding joint effort.'},
        {text:'Keep both terms and halve every joint torque after solving.',feedback:'That would incorrectly halve the reactions from other links, gravity and independent loads.'},
        {text:'Keep payload inertia and drop the external acceleration load.',feedback:'A single system boundary can include the payload or treat its complete action as external, but must count its inertia once.'},
      ],
      hint:'Choose a boundary including the payload and identify interactions that actually cross it.',
      solution:[
        {text:'The payload’s translational kinetic energy already supplies its inertia term.',math:String.raw`T_p=\tfrac12m\dot q^T J_p^T J_p\dot q`},
        {text:'With the payload included, the tool-to-payload contact is internal. Keep any genuine environmental contact separate and account for payload gravity once.'},
      ],
      check:'Checking the energy required for a simple acceleration can expose a duplicate inertia term.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A simulated arm moves by linear interpolation of two revolute coordinates. The total angle changes are 0.06 and −0.08 rad. Every downstream point remains within 0.60 m of joint one and 0.25 m of joint two. The minimum separation from a fixed obstacle is 46 mm at each endpoint. Using only the sum-of-arcs bound and the nearer endpoint in parameter space, find the guaranteed lower bound on clearance anywhere along this edge. Ignore self-collision.',
      label:'Clearance bound', unit:'mm', value:18, abs:0.01,
      slips:[
        {value:-10,feedback:'A full-edge travel bound is valid from one endpoint. Use the nearer endpoint and linear interpolation to sharpen it.'},
        {value:28,feedback:'This includes only the first joint’s half-arc. The second rotation can move a point toward the same obstacle.'},
      ],
      hint:'Bound travel for the full edge, then determine the largest parameter distance to the closer sampled endpoint.',
      solution:[
        {text:'Sum the two maximum arc lengths using absolute joint changes.',math:String.raw`D\le600(0.06)+250(0.08)=56\ \mathrm{mm}`},
        {text:'The path is linear in its parameter, so every joint has completed the same fraction of its angle change. At any location use the closer endpoint in parameter space. A point cannot lose more clearance than the distance it travels.',math:String.raw`c(s)\ge46-56\min(s,1-s)\quad\text{in mm},\qquad 0\le s\le1`},
        {text:'Each point on the interpolation lies within half the parameter interval of one endpoint.',math:String.raw`c\ge46-56/2=18\ \mathrm{mm}`},
      ],
      check:'A requirement of 19 mm would remain unresolved by this bound. The estimate does not claim the path actually reaches 18 mm.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'At a reviewed pose of a simulated arm, gravity requires +2.0 N·m, viscous friction +0.8 N·m and inertia plus velocity-product terms +4.0 N·m on one joint at the original timing. The same path is traversed with every time interval stretched uniformly by a factor of 1.6. Assume linear viscous friction, no other effects and the same pose and direction. Find revised signed torque.',
      label:'Revised torque', unit:'N·m', value:4.0625, abs:0.002,
      slips:[
        {value:6.8/1.6**2,feedback:'Gravity does not change on a fixed path and viscous friction scales with speed, not acceleration.'},
        {value:2+4.8/1.6**2,feedback:'The viscous term scales with inverse time rather than its square.'},
      ],
      hint:'Classify each load by the power of speed or acceleration on which it depends.',
      solution:[
        {text:'Let k multiply every time interval. The new motion is q(t/k), so joint speed is divided by k and acceleration by k². Products of two joint rates acquire the same factor as acceleration. The gravitational term depends only on pose.',math:String.raw`\frac{d}{dt}q(t/k)=\frac1k\dot q(t/k),\qquad\frac{d^2}{dt^2}q(t/k)=\frac1{k^2}\ddot q(t/k)`},
        {text:'Gravity is unchanged, viscous friction scales with 1/k and the dynamic terms with 1/k².',math:String.raw`\tau(k)=2.0+0.8/k+4.0/k^2`},
        {text:'Evaluate at the new duration multiplier.',math:String.raw`\tau(1.6)=2+0.5+1.5625=4.0625\ \mathrm{N\,m}`},
      ],
      check:'As the path is slowed indefinitely the demand tends to the +2 N·m gravity term. This one-pose calculation does not certify the full trajectory.',
    }},
  ],
} satisfies Assessment
