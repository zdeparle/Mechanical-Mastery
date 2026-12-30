import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Robotics and motion planning · Final A', minutes:160,
  description:'Evaluate a classroom transfer and drawing task under effort, timing and clearance limits. Keep geometric guarantees distinct from checks at isolated poses.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A simulated planar arm must apply a force (12,−20) N to a board through a tip at (0.35,0.10) m relative to the shoulder. It also applies a +1.2 N·m counterclockwise couple to the board. Assuming ideal joints, no gravity, no acceleration and no other applied loads, find the signed actuator torque needed at the shoulder to produce this wrench. Take counterclockwise positive.',
      label:'Shoulder torque', unit:'N·m', value:-7, abs:0.005,
      slips:[
        {value:-8.2,feedback:'That is the moment from force alone. The applied couple acts independently of the force location.'},
        {value:7,feedback:'The board reacts on the arm with opposite wrench. The actuator must balance that reaction to exert the requested action.'},
      ],
      hint:'Shift the desired wrench on the board to the shoulder and distinguish it from the reaction on the arm.',
      solution:[
        {text:'The specified wrench acts on the board. The board exerts the opposite force and couple on the arm. For equilibrium the shoulder actuator must balance that reaction, so its torque equals the signed moment of the specified wrench about the shoulder.',math:String.raw`\tau_1+[-(\mathbf r\times\mathbf F)_z-M]=0`},
        {text:'Find the force moment about the shoulder.',math:String.raw`M_F=xF_y-yF_x=0.35(-20)-0.10(12)=-8.2\ \mathrm{N\,m}`},
        {text:'Add the specified free couple.',math:String.raw`\tau_1=M_F+1.2=-7.0\ \mathrm{N\,m}`},
      ],
      check:'A small positive shoulder rotation moves the point upward and left. The force does negative work through both components, partly canceled by the positive couple.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A translating point mass m is attached to a planar two-joint mechanism. Its velocity Jacobian has two nonzero columns that are orthogonal in Cartesian space at the current pose. What follows about that mass’s contribution to the joint-space inertia at this pose?',
      correct:0,
      options:[
        {text:'Both diagonal terms are positive and the coupling vanishes.',feedback:'Each diagonal is mass times the squared norm of a column. The coupling term is their dot product times mass.'},
        {text:'Both diagonal terms are positive and the coupling is negative.',feedback:'Perpendicular columns have zero dot product. Negative coupling needs an obtuse angle between columns.'},
        {text:'The diagonal terms both equal m despite different column lengths.',feedback:'The column magnitudes determine speed per unit joint rate and enter the kinetic energy squared.'},
        {text:'The coupling vanishes and the mechanism loses rank.',feedback:'Two nonzero orthogonal velocity columns are linearly independent.'},
      ],
      hint:'Express the kinetic energy as the square of a weighted sum of the two columns.',
      solution:[
        {text:'The point-mass contribution follows from the translational speed.',math:String.raw`M_p=mJ^TJ,\qquad (M_p)_{12}=m\mathbf j_1^T\mathbf j_2`},
        {text:'Orthogonality cancels only the cross term. Positive mass and nonzero columns leave positive diagonal entries.'},
      ],
      check:'Other moving links or rotors can still introduce coupling in the full joint inertia matrix.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A joint displacement in radians follows q(s) = 0.2 + 0.6s². At s = 0.5 the progress speed is 0.8 per second and progress acceleration is −0.4 per second squared. Find the signed joint acceleration.',
      label:'Joint acceleration', unit:'rad/s²', value:0.528, abs:0.001,
      slips:[
        {value:-0.24,feedback:'This includes progress deceleration but drops the curvature of the joint path.'},
        {value:0.768,feedback:'This is the path-curvature contribution alone. Progress speed is decreasing.'},
      ],
      hint:'Differentiate the path once with respect to time and apply the product rule on the next derivative.',
      solution:[
        {text:'At the given progress the first and second path derivatives are 0.6 and 1.2.',math:String.raw`\ddot q=q'(s)\ddot s+q''(s)\dot s^2`},
        {text:'Combine the two signed terms.',math:String.raw`\ddot q=0.6(-0.4)+1.2(0.8)^2=0.528\ \mathrm{rad/s^2}`},
      ],
      check:'The joint accelerates in the positive direction despite slowing progress because the path slope is increasing.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A circular gauge of radius 13 mm follows a straight center path from (30,40) to (150,130) mm and stops there. A fixed disk of radius 18 mm is centered at (180,170) mm in the same plane. Find the minimum signed edge-to-edge clearance during the move. Use positive clearance for separation.',
      label:'Minimum clearance', unit:'mm', value:19, abs:0.05,
      slips:[
        {value:-17, feedback:'This is the clearance to the infinite line. Check whether the closest line point occurs before the path ends.'},
        {value:50, feedback:'This is a center distance. Remove both radii to measure the gap between edges.'},
        {value:32, feedback:'The closest approach of the moving center to the fixed disk edge is 32 mm. The gauge extends another 13 mm toward that edge.'},
      ],
      hint:'Project onto the path direction and compare the projected distance with the finite travel length.',
      solution:[
        {text:'Write the segment as A + t(B − A), with 0 ≤ t ≤ 1. The unconstrained projection lies ahead of the stop.', math:'t_*=\\frac{(150,130)\\cdot(120,90)}{120^2+90^2}=1.32'},
        {text:'The nearest reachable point is B. Subtract both radii from its distance to the disk center.', math:'c_{\\min}=\\sqrt{30^2+40^2}-13-18=19\\ \\mathrm{mm}'},
      ],
      check:'At the endpoint the vector to the obstacle still has positive dot product with the travel direction. Distance is decreasing all the way to the stop.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A two-joint drawing arm is asked to hold both planar coordinates fixed while following an independent heading command. Its 2 × 2 position Jacobian at this pose is invertible and there is no wrist joint. What instantaneous freedom remains for changing heading without moving the tip?',
      correct:3,
      options:[
        {text:'One free rate remains under the zero tip speed command.',feedback:'Zero task speed imposes two homogeneous equations. Their null space can be trivial.'},
        {text:'Two free rates remain, one for each revolute joint.',feedback:'Both joint rates are needed to satisfy the two independent position constraints.'},
        {text:'Equal and opposite rates permit arbitrary changes of heading.',feedback:'That pattern holds the sum of joint angles fixed, and in this full-rank pose it generally moves the tip.'},
        {text:'No free rate remains under the fixed tip constraint.',feedback:'An invertible position map has no nonzero null direction.'},
      ],
      hint:'Find the null space of the two-coordinate position map before considering the heading.',
      solution:[
        {text:'To hold the point fixed the joint rates must obey',math:String.raw`J_p\dot q=0\quad\Longrightarrow\quad\dot q=0`},
        {text:'Any heading computed from those same joint coordinates also has zero instantaneous change. Another independent axis or a relaxed task would be needed.'},
      ],
      check:'At a singular pose a first-order null direction may exist, but that alone does not guarantee finite motion at fixed tip position.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A simulated pen’s normal position servo behaves as a linear spring of stiffness 600 N/m. A drawing pad behaves as a second spring of stiffness 1500 N/m. The commanded advance is 7 mm beyond first contact. Ignore preload, friction and inertia, and assume steady contact. What normal force is established?',
      label:'Normal force', unit:'N', value:3, abs:0.005,
      slips:[
        {value:4.2,feedback:'This treats the pad as rigid. The commanded displacement is shared with the pad.'},
        {value:10.5,feedback:'This treats the pen servo as perfectly rigid. Both components deform under the same force.'},
      ],
      hint:'The command is partitioned between servo deflection and pad compression in series.',
      solution:[
        {text:'The command is measured from first contact. Some of that advance compresses the pad, and the rest appears as servo tracking error. With no inertia or preload each spring carries the same normal force.',math:String.raw`d_{\rm servo}=F/600,\qquad d_{\rm pad}=F/1500,\qquad d_{\rm servo}+d_{\rm pad}=0.007\ \mathrm m`},
        {text:'The same force acts through both compliant motions.',math:String.raw`0.007=F(1/600+1/1500)`},
        {text:'Solve for the common force.',math:String.raw`F=3.0\ \mathrm N`},
      ],
      check:'The servo deflects 5 mm and the pad compresses 2 mm. Their sum is the full commanded advance.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A simulated mobile drawing base has heading +90° in a room and origin at (0.5,−0.1) m. A fixed arm mount sits at (0.1,0.2) m in the base frame and its axes are rotated −90° relative to the base. The arm reports its tip at (0.3,0.05) m in the mount frame. Find tip x in the room.',
      label:'Room x', unit:'m', value:0.6, abs:0.0005,
      slips:[
        {value:0.9,feedback:'The mount translation is specified in the rotated base frame. Rotate that offset before adding to room coordinates.'},
        {value:0.25,feedback:'This rotates the tip coordinates by the base heading and misses the opposing mount rotation.'},
      ],
      hint:'Transform the mount origin and its absolute heading separately.',
      solution:[
        {text:'The base quarter turn maps (0.1,0.2) to (−0.2,0.1) m.',math:String.raw`p_{\rm mount}=(0.5,-0.1)+(-0.2,0.1)=(0.3,0)`},
        {text:'The two frame rotations cancel for the tip offset.',math:String.raw`x_{\rm room}=0.3+0.3=0.6\ \mathrm m`},
      ],
      check:'The tip room y coordinate is 0.05 m because the mount origin lies at y = 0 and its axes align with the room.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'An ideal differential drive begins at the origin facing +x. It can pivot about its axle midpoint without slip and roll straight forward or backward. In an empty plane, which sequence places the axle midpoint at (0,+0.40) m facing +x again? Angles are signed changes of heading, positive counterclockwise.',
      options:[
        {text:'Pivot +90°, roll backward 0.40 m, pivot −90°.', feedback:'The first pivot points the chassis toward +y. Backward travel then gives negative y displacement.'},
        {text:'Pivot −90°, roll forward 0.40 m, pivot +90°.', feedback:'The heading returns to +x but the straight segment travels toward −y.'},
        {text:'Pivot −90°, roll backward 0.40 m, pivot +90°.', feedback:'The chassis points toward −y during the reverse motion. Both pivots leave the midpoint in place.'},
        {text:'Pivot +90°, roll forward 0.40 m, pivot +90°.', feedback:'The straight segment reaches the requested point. The two positive turns leave the chassis facing −x.'},
      ],
      correct:2,
      hint:'Resolve the signed straight travel along the heading between the two pivots, then add the heading changes.',
      solution:[
        {text:'Pivots contribute no midpoint translation. A signed straight length of −0.40 m at heading −90° gives the target displacement.', math:'\\Delta p=-0.40(\\cos(-90^\\circ),\\sin(-90^\\circ))=(0,0.40)\\ \\mathrm m'},
        {text:'Adding the final +90° pivot restores the initial direction. Every moving segment has zero body-frame lateral speed.'},
      ],
      check:'The net displacement is sideways in the initial frame even though the axle never slides sideways in its own frame.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A pen is initially at (0.40,0.10) m in the base. A rigid body turns +90° around a fixed z axis through (0.15,−0.05) m. Find the signed change in the pen’s base x coordinate. Positive rotation is counterclockwise viewed from +z.',
      label:'Change in x', unit:'m', value:-0.4, abs:0.0005,
      slips:[
        {value:0,feedback:'This is the final x coordinate. Subtract the original x to report the change.'},
        {value:-0.5,feedback:'This would rotate about the base origin. Translate to and from the specified pivot.'},
      ],
      hint:'Measure the initial radius from the physical pivot, rotate it, then restore the pivot position.',
      solution:[
        {text:'The radius vector (0.25,0.15) rotates to (−0.15,0.25) m.',math:String.raw`p_f=(0.15,-0.05)+(-0.15,0.25)=(0,0.20)`},
        {text:'Report the signed x change.',math:String.raw`\Delta x=0-0.40=-0.40\ \mathrm m`},
      ],
      check:'The initial and final radii have equal length and zero dot product, as required for a quarter turn.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A simulated transfer plan has a required clearance of at least 8 mm throughout each segment. The minimum sampled value is 11 mm. A proved motion bound only guarantees that unsampled clearance is no more than 5 mm below the nearest sample. What is the appropriate decision from these data?',
      correct:1,
      options:[
        {text:'Approve on the measured minimum of 11 mm.',feedback:'There is still a possible reduction between samples.'},
        {text:'Withhold clearance approval until the check is tighter.',feedback:'The guaranteed lower bound of 6 mm lies below the requirement, while no actual violation has been demonstrated.'},
        {text:'Reject as a confirmed 6 mm near miss.',feedback:'The lower bound need not be attained. It does not identify an observed 6 mm position.'},
        {text:'Certify the geometry by stretching the same path to twice its duration.',feedback:'The static clearance along a geometric path remains the same under retiming.'},
      ],
      hint:'Separate a worst-case lower bound from a measured minimum.',
      solution:[
        {text:'Apply the interval bound.',math:String.raw`c_{\min}\ge11-5=6\ \mathrm{mm}`},
        {text:'This cannot guarantee 8 mm everywhere. It also permits a true minimum of 11 mm. Obtain more geometric information before deciding.'},
      ],
      check:'A revised bound of 3 mm with the same minimum sample would be sufficient for the inclusive criterion.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A planar three-revolute teaching arm has link lengths 0.20, 0.25 and 0.10 m and relative angles +90°, −90° and −90° respectively. A felt tip extends 0.03 m along the last link. Find the base y coordinate of the tip. Start from base +x with positive rotation counterclockwise.',
      label:'Tip y', unit:'m', value:0.07, abs:0.0005,
      slips:[
        {value:0.1,feedback:'The felt tip extends the downward final link by 30 mm.'},
        {value:-0.18,feedback:'The second joint turns relative to the first link. The second link lies horizontally here.'},
      ],
      hint:'Accumulate relative angles before resolving each vertical link contribution.',
      solution:[
        {text:'Absolute headings are +90°, 0° and −90°.',math:String.raw`y=0.20\sin90^\circ+0.25\sin0^\circ+(0.10+0.03)\sin(-90^\circ)`},
        {text:'The final downward segment cancels part of the first upward segment.',math:String.raw`y=0.20-0.13=0.07\ \mathrm m`},
      ],
      check:'Only the middle link adds to the base x coordinate, which is 0.25 m.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Two pads must support a vertical 30 N teaching block. Each horizontal normal force is limited to 40 N. Both contacts have a friction coefficient of 0.30. Contact heights match, gravity acts centrally and there is no other support. What follows for quasistatic vertical equilibrium?',
      correct:3,
      options:[
        {text:'A normal force of 15 N per pad provides vertical balance.',feedback:'Each 15 N normal would permit only 4.5 N of vertical friction.'},
        {text:'The combined 80 N normal capacity can support the 30 N vertically.',feedback:'The normals act horizontally and cancel each other. Their friction limits set the vertical support.'},
        {text:'One pad can carry the 30 N weight through its tangential force.',feedback:'One contact can supply at most 12 N upward and asymmetric support would also affect moment balance.'},
        {text:'The two pads can carry at most 24 N vertically.',feedback:'Even both contacts at their normal limits fall 6 N short of the weight.'},
      ],
      hint:'Bound the sum of upward tangential forces before attempting a detailed moment balance.',
      solution:[
        {text:'Each contact can provide at most coefficient times normal force.',math:String.raw`f_1+f_2\le0.30(40+40)=24\ \mathrm N`},
        {text:'Vertical equilibrium needs 30 N. No distribution of the available contact forces can supply that amount.'},
      ],
      check:'At equal sharing, 15 N friction per contact would require a normal force of at least 50 N each under this idealized model.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two planar links each 0.30 m long must reach the point (0.30,0) m from the shoulder. The elbow is relative, positive counterclockwise, and must be strictly between 0° and 180°. Find the shoulder angle in the range −180° to +180° measured from base +x.',
      label:'Shoulder angle', unit:'°', value:-60, abs:0.005,
      slips:[
        {value:60,feedback:'This positive shoulder reaches the target on the negative elbow branch. Check the required sign of the bend.'},
        {value:120,feedback:'This is the relative elbow angle, not the first link orientation.'},
      ],
      hint:'Use symmetry of equal links. The tip direction lies on the bisector of the link headings in the selected range.',
      solution:[
        {text:'The cosine law selects a positive 120° elbow.',math:String.raw`\cos q_2=(0.30^2-2(0.30)^2)/(2(0.30)^2)=-1/2`},
        {text:'The two link headings are equally spaced about the zero target bearing.',math:String.raw`q_1=0^\circ-q_2/2=-60^\circ`},
      ],
      check:'The link headings of −60° and +60° give equal 0.15 m horizontal components and opposite vertical components.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'The supplied joint-space model of a two-axis display arm includes inertia M, velocity term h and gravity term g. Units are coherent SI. With no external wrench, find the signed first actuator torque required at this instant.',
      math:String.raw`M=\begin{bmatrix}0.8&0.15\\0.15&0.2\end{bmatrix},\quad\ddot q=\begin{bmatrix}-2\\4\end{bmatrix},\quad h=\begin{bmatrix}0.3\\-0.1\end{bmatrix},\quad g=\begin{bmatrix}2.8\\0.6\end{bmatrix},\qquad\tau=M\ddot q+h+g`,
      label:'First torque', unit:'N·m', value:2.1, abs:0.002,
      slips:[
        {value:1.5,feedback:'The first inertia row contains a contribution from acceleration of joint two.'},
        {value:-1,feedback:'This is the inertial term alone. Add velocity and gravitational demand at this pose.'},
      ],
      hint:'Multiply the complete first inertia row by the acceleration column.',
      solution:[
        {text:'Combine the coupled inertia terms.',math:String.raw`(M\ddot q)_1=0.8(-2)+0.15(4)=-1.0\ \mathrm{N\,m}`},
        {text:'Restore the other required terms.',math:String.raw`\tau_1=-1.0+0.3+2.8=2.1\ \mathrm{N\,m}`},
      ],
      check:'Negative acceleration reduces the first joint demand below the sum of gravity and velocity terms, while the second acceleration offsets part of that reduction.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A two-link position Jacobian has determinant 0.03 m²/rad² at the requested configuration. Solving for the desired task velocity requires rates (0.4,2.8) rad/s, and each actuator is limited to 2.0 rad/s in magnitude. Which interpretation follows?',
      correct:1,
      options:[
        {text:'The second rate exceeds its cap, indicating a singular Jacobian.',feedback:'Mathematical rank is determined by the mapping, while actuator limits restrict which rates can be used.'},
        {text:'Scaling task velocity to 70% brings both rates within limits.',feedback:'The scaled rates are 0.28 and 1.96 rad/s and preserve the requested direction.'},
        {text:'A null-space rate can lower the second rate without changing tip velocity.',feedback:'The square invertible Jacobian has a trivial null space.'},
        {text:'Clipping the second rate at 2.0 rad/s preserves the requested tip velocity.',feedback:'With an invertible Jacobian a different rate vector maps to a different task velocity.'},
      ],
      hint:'First test rank. Then check the actual inverse against every individual bound.',
      solution:[
        {text:'A nonzero determinant gives a unique rate solution. Its second component exceeds 2.0.',math:String.raw`0.70(0.4,2.8)=(0.28,1.96)\ \mathrm{rad/s}`},
        {text:'The Jacobian maps a scaled solution to the same scale of the original task command at this pose. The smaller command fits both limits.'},
      ],
      check:'The rate check concerns the current pose. Remaining path segments may have different Jacobians and tighter bounds.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A single display axis follows a cubic progress law from rest to rest through +1.20 rad in duration T, with u = t/T. The speed magnitude may not exceed 1.5 rad/s and acceleration magnitude may not exceed 3.2 rad/s². Find the shortest T allowed by both limits.',
      math:String.raw`q(t)=q_0+1.20(3u^2-2u^3)`,
      label:'Minimum time', unit:'s', value:1.5, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The cubic move would demand too much acceleration at the ends. Differentiate twice in physical time, including the duration factor on each derivative.",
        above:"Both peak rates would stay below their limits. Compare the time required by midstroke speed with the time required by endpoint acceleration and use the longer one."
      },
      slips:[
        {value:1.2,feedback:'The speed condition alone gives this value. Check acceleration at both endpoints.'},
        {value:0.8,feedback:'This uses average angular speed, below the peak of the cubic.'},
      ],
      hint:'Differentiate the path with respect to time. Identify where each derivative has its largest magnitude.',
      solution:[
        {text:'Each time derivative introduces a factor of 1/T because the path uses normalized time. The velocity is a parabola with its vertex at one half. The acceleration is linear, so its greatest magnitude occurs at an endpoint.',math:String.raw`\dot q=\frac{7.2}{T}u(1-u),\qquad\ddot q=\frac{7.2}{T^2}(1-2u)`},
        {text:'The speed peaks at u = 0.5 and acceleration magnitude peaks at the endpoints.',math:String.raw`|\dot q|_{\max}=1.8/T,\qquad|\ddot q|_{\max}=7.2/T^2`},
        {text:'Take the larger lower bound on duration.',math:String.raw`T_{\min}=\max(1.8/1.5,\sqrt{7.2/3.2})=1.50\ \mathrm s`},
      ],
      check:'At this duration peak speed is 1.20 rad/s and acceleration reaches 3.2 rad/s². The latter is binding.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A linearized task direction has singular gain 0.030 m/rad. A damped step uses λ = 0.040 m/rad on an initial residual of +10 mm. Using the supplied law, find the signed residual remaining after the predicted step, measured as desired minus achieved motion.',
      math:String.raw`d=\frac{\sigma e}{\sigma^2+\lambda^2},\qquad e^+=e-\sigma d`,
      label:'Remaining error', unit:'mm', value:6.4, abs:0.005,
      slips:[
        {value:3.6,feedback:'That is the amount corrected. The question asks for the part still missing.'},
        {value:0,feedback:'Nonzero damping trades some task accuracy for a smaller step.'},
      ],
      hint:'Compute the fraction of the original residual that the local model will remove.',
      solution:[
        {text:'The predicted reduction fraction is set by the squared gain.',math:String.raw`\sigma d/e=\sigma^2/(\sigma^2+\lambda^2)=0.0009/0.0025=0.36`},
        {text:'Subtract that fraction of the requested motion.',math:String.raw`e^+=10(1-0.36)=6.4\ \mathrm{mm}`},
      ],
      check:'The predicted reduction and remaining residual sum to 10 mm. Actual nonlinear progress must be checked after updating.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'An arm planner finds a low-cost graph route. Each vertex is collision free, but the graph was built without checking the straight joint-space interpolation between vertices. Which step directly addresses the remaining geometric risk?',
      correct:0,
      options:[
        {text:'Check the swept geometry of links and payload along each connecting motion.',feedback:'An intermediate configuration can intersect an obstacle even when both endpoint postures are clear.'},
        {text:'Reduce the number of vertices by selecting the route with fewest waypoints.',feedback:'A longer connecting edge can cross an obstacle that shorter edges avoid.'},
        {text:'Stretch segment times to keep average joint speeds below their limits.',feedback:'Retiming does not move a static obstacle out of the geometric path.'},
        {text:'Repeat endpoint tip checks and compare each result with the original record.',feedback:'A repeated vertex check still misses connecting geometry, including intermediate link and payload positions.'},
      ],
      hint:'Identify what the route represents between the available sampled configurations.',
      solution:[
        {text:'Each graph edge defines a continuous joint interpolation. Its material points generally sweep curved paths in workspace.'},
        {text:'Use a proved clearance bound or a continuous collision test for every candidate edge. Subdivide or discard any edge whose validity cannot be established.'},
      ],
      check:'A shortest-path solution is optimal only within the submitted graph and validity rules.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A virtual differential-drive base has a 0.50 m wheel separation. During one constant-curvature, no-slip interval both wheels roll forward. The right wheel travels 0.60 m and the left 0.30 m. The starting body x axis points forward and y points left. Find the axle midpoint’s lateral displacement along the initial +y axis.',
      label:'Lateral displacement', unit:'m', value:.75*(1-Math.cos(.6)), abs:0.0002,
      slips:[
        {value:0,feedback:'The body has no instantaneous lateral velocity, but the body heading rotates throughout the interval.'},
        {value:.45*Math.sin(.6),feedback:'Using the final heading for the entire arc exaggerates lateral travel.'},
      ],
      hint:'Calculate signed heading change and signed midpoint radius, then integrate the rotating forward direction.',
      solution:[
        {text:'The wheels trace concentric arcs. The difference in their arc lengths equals track width times the heading change. Averaging the two traveled lengths gives the midpoint arc length, which is longer than its projection onto the starting axes.',math:String.raw`\Delta\psi=\frac{s_R-s_L}{b},\qquad s_{\rm mid}=\frac{s_R+s_L}{2}=R\Delta\psi`},
        {text:'Midpoint travel is 0.45 m and heading change is 0.60 rad.',math:String.raw`R=\frac{(0.60+0.30)/2}{(0.60-0.30)/0.50}=0.75\ \mathrm m`},
        {text:'Use the arc projection in the initial frame.',math:String.raw`\Delta y=R(1-\cos0.60)=0.1310\ \mathrm m`},
      ],
      check:'The right wheel travels farther, so the base turns left and its lateral displacement is positive.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'At one verified pose of a simulated display trajectory the required torque is +4.8 N·m from gravity and +6.0 N·m from inertia and velocity coupling at the original duration. Both dynamic contributions scale with inverse duration squared. Friction is negligible and duration may only increase. What minimum multiplier of duration brings this pose to or below the +7.2 N·m limit?',
      label:'Duration multiplier', unit:'', value:Math.sqrt(6/2.4), abs:0.002,
      slips:[
        {value:Math.sqrt(10.8/7.2),feedback:'Only the dynamic component shrinks with retiming. Gravity stays at the same pose.'},
        {value:2.5,feedback:'This is the squared duration ratio. Take its positive square root.'},
      ],
      hint:'Find the effort left for dynamic terms after reserving the gravitational contribution.',
      solution:[
        {text:'Let k be the duration multiplier.',math:String.raw`4.8+6.0/k^2\le7.2\quad\Rightarrow\quad k^2\ge6/2.4`},
        {text:'Use the smallest positive solution.',math:String.raw`k_{\min}=\sqrt{2.5}\approx 1.5811`},
      ],
      check:'Use the unrounded factor when checking torque. On a four-decimal grid, 1.5811 asks for slightly more than 7.2 N·m. The first passing factor is 1.5812. Other poses and rate-dependent losses need their own checks.',
    }},
  ],
} satisfies Assessment
