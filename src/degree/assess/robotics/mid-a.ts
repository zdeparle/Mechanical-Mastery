import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Robotics and motion planning · Midterm A', minutes:100,
  description:'Trace a teaching arm through planar targets and frame changes. Resolve competing inverse branches and audit a damped joint correction.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'An unrestricted planar two-link teaching arm has lengths 0.55 m and 0.25 m. Its point tip must follow a straight segment from (−0.50, 0.24) to (+0.40, 0.24) m with the shoulder at the origin. Ignore collisions. Find the smallest signed margin to the inner reach boundary, defined as path radius minus the inner radius.',
      label:'Inner margin', unit:'mm', value:-60, abs:0.05,
      slips:[
        {value:60,feedback:'The path passes inside the inner workspace boundary. Report the signed path radius minus the inner radius.'},
        {value:240,feedback:'This is the smallest path radius. Subtract the distance to the inner reach boundary.'},
      ],
      hint:'Find the closest point on the actual segment to the shoulder and compare it with folded-arm reach.',
      solution:[
        {text:'The segment includes x = 0. Distance to the shoulder is smallest there.',math:String.raw`r_{\min}=0.24\ \mathrm m,\qquad r_{\rm inner}=|0.55-0.25|=0.30\ \mathrm m`},
        {text:'Subtract the inner reach limit.',math:String.raw`m=0.24-0.30=-0.06\ \mathrm m`},
        {text:'Convert the signed distance to the requested unit. At the nearest point the arm would need to fold 60 mm farther inward than its geometry permits. Checking only the endpoints would miss this obstruction.',math:String.raw`m=(-0.060\ \mathrm m)(1000\ \mathrm{mm/m})=-60\ \mathrm{mm}`},
      ],
      check:'The radii at the endpoints are about 0.555 m and 0.466 m, both between the folded reach of 0.30 m and the extended reach of 0.80 m.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A camera’s coordinate axes are rotated +90° counterclockwise from the base axes. Its origin in base coordinates is (0.60, −0.15) m. It reports a target at (0.18, 0.32) m in camera coordinates. A marker tip is offset from its wrist by +0.05 m along the base x axis at the commanded pose. What base x coordinate should the wrist occupy for the tip to meet the target?',
      label:'Wrist x', unit:'m', value:0.23, abs:0.0002,
      slips:[
        {value:0.28,feedback:'That is the target point in the base. Shift back from tip to wrist by the given offset.'},
        {value:0.33,feedback:'The tip is ahead of the wrist in base x. Subtract the offset from the target.'},
      ],
      hint:'Transform the measured point to the base before accounting for the wrist-to-tip vector.',
      solution:[
        {text:'The camera x axis points along base +y, and the camera y axis points along base −x. Use those two basis vectors as the columns of a rotation. The camera origin then translates a point expressed in those axes.',math:String.raw`R_{BC}=\begin{bmatrix}0&-1\\1&0\end{bmatrix},\qquad p_B=o_B+R_{BC}p_C`},
        {text:'A quarter turn maps the camera vector to (−0.32, 0.18) m.',math:String.raw`p_t=(0.60,-0.15)+(-0.32,0.18)=(0.28,0.03)\ \mathrm m`},
        {text:'Subtract the known tip offset.',math:String.raw`x_w=0.28-0.05=0.23\ \mathrm m`},
      ],
      check:'Placing the wrist at (0.23, 0.03) m puts the tip exactly at the camera-derived target.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A counterclockwise planar rotation of 90° about the fixed point q = (2,1) m is written p′ = R p + t in the original base frame. Which translation keeps the pivot fixed?',
      correct:1,
      options:[
        {text:'(0,0) m',feedback:'This rotates about the origin and moves the off-axis pivot to (−1,2).'},
        {text:'(3,−1) m',feedback:'The rotated pivot is (−1,2). Adding (3,−1) restores (2,1).'},
        {text:'(−3,1) m',feedback:'This is the displacement of the pivot under an origin rotation, opposite to the required correction.'},
        {text:'(2,1) m',feedback:'Adding the pivot alone omits the translation needed before rotation.'},
      ],
      hint:'Apply the proposed rigid transform to q itself and require the same point back.',
      solution:[
        {text:'The fixed-point condition gives a translation directly.',math:String.raw`q=Rq+t\quad\Rightarrow\quad t=q-Rq`},
        {text:'Rotate the pivot and subtract.',math:String.raw`t=(2,1)-(-1,2)=(3,-1)\ \mathrm m`},
      ],
      check:'The point (3,1) is one meter right of the pivot. The result (2,2) is one meter above it.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Two planar revolute links of lengths 0.40 and 0.30 m have relative joint angles +30° and +60°. A pen is displaced 0.08 m from the second link tip along the positive local y direction, 90° counterclockwise from the link axis. Take base +x as zero heading and counterclockwise positive. Find the pen’s base x coordinate.',
      label:'Pen x', unit:'m', value:.4*Math.cos(Math.PI/6)-.08, abs:0.0002,
      slips:[
        {value:.4*Math.cos(Math.PI/6),feedback:'This is the second link tip before the transverse pen offset.'},
        {value:.4*Math.cos(Math.PI/6)+.08,feedback:'The local y axis points toward negative base x when the link points upward.'},
      ],
      hint:'Add joint angles to determine the second link’s absolute heading and then rotate the tool vector.',
      solution:[
        {text:'The second link points straight up and contributes zero horizontal distance.',math:String.raw`\theta_2=30^\circ+60^\circ=90^\circ`},
        {text:'The pen offset is attached to the moving second link. Rotating that link’s unit vector a further quarter turn gives its positive local y axis. An upward-pointing link therefore puts this offset to the left.',math:String.raw`\mathbf e_{y,2}=(-\sin\theta_2,\cos\theta_2)=(-1,0)`},
        {text:'The transverse offset points at 180°.',math:String.raw`x=0.40\cos30^\circ+0.30\cos90^\circ+0.08\cos180^\circ=0.26641\ \mathrm m`},
      ],
      check:'The first link end is at x ≈ 0.3464 m. The pen lies 80 mm to its left.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Both links of a planar arm are 0.40 m long. Measure angles counterclockwise, the shoulder from +x and the elbow from the first link. The target is (0.40,0.40) m from the shoulder. Limits are 10° to 120° at the shoulder and −120° to +120° at the elbow. Which branch reaches the target within those limits?',
      correct:3,
      options:[
        {text:'Shoulder 0°, elbow +90°',feedback:'This reaches the point but violates the shoulder lower bound of 10°.'},
        {text:'Shoulder +45°, elbow 0°',feedback:'A straight arm would reach radius 0.8 m, beyond the specified point.'},
        {text:'Shoulder +90°, elbow +90°',feedback:'This places the second link to the left, producing negative x.'},
        {text:'Shoulder +90°, elbow −90°',feedback:'The first link goes up and the second goes right. Both joint angles are allowed.'},
      ],
      hint:'Find both signs of the elbow angle using the squared target radius. Filter the resulting shoulders separately.',
      solution:[
        {text:'The cosine law gives a right angle at the relative elbow.',math:String.raw`\cos q_2=\frac{0.4^2+0.4^2-2(0.4^2)}{2(0.4^2)}=0`},
        {text:'The configurations are (0°, 90°) and (90°, −90°). Only the latter passes the shoulder limit.'},
      ],
      check:'The selected absolute link headings are 90° and 0°, whose endpoint sum is (0.40, 0.40) m.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A two-joint marker arm at one pose has the position Jacobian shown in meters per radian. It must move at (−0.12,+0.06) m/s. Find the signed second joint rate required for exact instantaneous tracking.',
      math:String.raw`J=\begin{bmatrix}-0.30&-0.20\\0.30&0\end{bmatrix}`,
      label:'Second rate', unit:'rad/s', value:0.3, abs:0.001,
      slips:[
        {value:0.6,feedback:'The first joint also contributes horizontal motion. Reserve its contribution before solving for joint two.'},
        {value:-0.3,feedback:'The remaining horizontal command is negative. The second column has a negative horizontal coefficient.'},
      ],
      hint:'Start with the row containing only one nonzero coefficient.',
      solution:[
        {text:'Vertical motion fixes the first rate.',math:String.raw`\dot q_1=0.06/0.30=0.20\ \mathrm{rad/s}`},
        {text:'Substitute in the horizontal row.',math:String.raw`-0.30(0.20)-0.20\dot q_2=-0.12\quad\Rightarrow\quad\dot q_2=0.30`},
      ],
      check:'The two horizontal contributions are −0.06 and −0.06 m/s. The determinant is nonzero.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Along one singular direction, local task displacement equals 0.04 m/rad times the joint increment. The desired correction is +0.012 m. Use the supplied regularized least-squares objective with damping coefficient 0.03 m/rad. Find the minimizing joint increment.',
      math:String.raw`\Phi(d)=(0.04d-0.012)^2+(0.03d)^2`,
      label:'Joint increment', unit:'rad', value:0.192, abs:0.0002,
      slips:[
        {value:0.3,feedback:'This removes the entire linearized error but ignores the motion penalty.'},
        {value:.012/.07,feedback:'Add the squared contributions in the normal equation. The singular gain and damping coefficient are not directly additive.'},
      ],
      hint:'Differentiate the complete objective and solve the resulting scalar normal equation.',
      solution:[
        {text:'Both squared terms have units of square metres. A positive update reduces the tracking error but increases the penalty on joint travel. The optimum is where those two marginal changes cancel.',math:String.raw`\frac12\Phi'(d)=0.04(0.04d-0.012)+0.03^2d`},
        {text:'Set the derivative to zero.',math:String.raw`(0.04^2+0.03^2)d=0.04(0.012)`},
        {text:'The positive quadratic coefficient gives a unique minimum.',math:String.raw`d=0.00048/0.0025=0.192\ \mathrm{rad}`},
      ],
      check:'The predicted displacement is 7.68 mm, leaving 4.32 mm residual. Damping has traded exact linear tracking for a shorter update.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two distinct ink tips are fixed at the ends of a rigid planar bar. Both tips must stay on the same infinite horizontal guide line. The bar is near its rightward horizontal pose, with no requirement on travel along the guide. How many independent scalar pose constraints apply locally, and what motion remains?',
      options:[
        {text:'Two constraints. Horizontal translation remains.', feedback:'Equal tip heights fix the nearby heading. Their common height fixes the transverse location.'},
        {text:'One constraint. Horizontal translation and yaw remain.', feedback:'A small yaw changes the two tip heights in opposite directions. Their line conditions are independent here.'},
        {text:'Two constraints. Rotation about the midpoint remains.', feedback:'Rotation moves the tips off the guide even if the midpoint stays on it.'},
        {text:'Three constraints. The bar has a fixed pose.', feedback:'Neither tip is assigned an along-guide coordinate. Translating the entire bar horizontally still satisfies both contacts.'},
      ],
      correct:0,
      hint:'Write the two tip heights in terms of midpoint height, half-length and heading.',
      solution:[
        {text:'Take the line as y = 0. A bar of half-length a has two height conditions.', math:'y+a\\sin\\theta=0,\\qquad y-a\\sin\\theta=0'},
        {text:'Their sum fixes midpoint height. Their difference fixes the local heading since a is positive and the bar is near θ = 0. The horizontal coordinate is free.'},
      ],
      check:'Slide the bar any small horizontal distance. Both heights stay fixed, providing one admissible motion out of three planar pose coordinates.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A two-point planar calibration assumes a proper rigid transformation with no scale change. Sensor points (0,0) and (40,0) mm correspond to base points (100,70) and (100,110) mm. A third sensor point (15,20) mm has an independently measured base position (83,89) mm. Find the Euclidean validation residual magnitude.',
      label:'Validation residual', unit:'mm', value:5, abs:0.005,
      slips:[
        {value:7,feedback:'That adds absolute coordinate discrepancies. Use Euclidean distance in the plane.'},
        {value:0,feedback:'An exact fit at the two calibration points does not imply zero error at an independent point.'},
      ],
      hint:'Use the first pair to identify translation and the vector between the two pairs to identify rotation.',
      solution:[
        {text:'The sensor x-axis maps to base +y, giving a positive quarter turn.',math:String.raw`p_{\rm pred}=(100,70)+(-20,15)=(80,85)\ \mathrm{mm}`},
        {text:'Compare against the independent measurement.',math:String.raw`e=\sqrt{(83-80)^2+(89-85)^2}=5\ \mathrm{mm}`},
      ],
      check:'A 3 mm discrepancy in x and a 4 mm discrepancy in y provide a direct right-triangle check.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A rigid body rotates at ω = (0,0,3) rad/s. A marked point A at (0.4,−0.2,0) m has base velocity (0.8,0.5,0) m/s. Define the spatial twist by v(p) = ω × p + vₛ. Find the y component of the constant term vₛ.',
      label:'Spatial linear y', unit:'m/s', value:-0.7, abs:0.001,
      slips:[
        {value:0.5,feedback:'This is the measured y velocity at A, which is away from the base origin.'},
        {value:1.7,feedback:'To isolate the constant term subtract the angular contribution at A.'},
      ],
      hint:'Evaluate the y component of the cross product using the point position in the stated frame.',
      solution:[
        {text:'The given point velocity includes a contribution from rotation about the base origin. The constant term is the velocity that this rigid-body field assigns to the base origin, even when no material point lies there.',math:String.raw`\boldsymbol\omega\times(x,y,0)=(-\omega_z y,\omega_z x,0)`},
        {text:'The rotational contribution at A is positive along y.',math:String.raw`(\omega\times p_A)_y=3(0.4)=1.2\ \mathrm{m/s}`},
        {text:'Remove it from the observed velocity.',math:String.raw`v_{s,y}=0.5-1.2=-0.7\ \mathrm{m/s}`},
      ],
      check:'The same field at x = 0 has y velocity −0.7 m/s. A point 0.4 m farther along x gains 1.2 m/s in y.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A planar two-link arm has revolute axes along +z. Shoulder, elbow and nominal tip lie at (0,0), (0.40,0) and (0.70,0) m. A marker rigidly fixed to the second link is at (0.70,0.10) m. With unrestricted finite joint rates and no heading constraint, which instantaneous marker velocities are attainable?',
      options:[
        {text:'A line along the vertical velocity axis.', feedback:'This holds for the nominal tip on the joint line. Both rotations now have a horizontal contribution at the marker.'},
        {text:'A line normal to the shoulder-to-marker radius.', feedback:'That is the shoulder contribution alone. The elbow acts about a different center.'},
        {text:'The full plane of marker velocities.', feedback:'The marker has two nonparallel radius vectors from the joints. Their perpendiculars span the plane.'},
        {text:'A line along the horizontal velocity axis.', feedback:'A shoulder motion gives a vertical component proportional to 0.70 m. A horizontal offset from the elbow gives another such term.'},
      ],
      correct:2,
      hint:'Build a column of the point Jacobian by rotating the radius from each joint through +90°.',
      solution:[
        {text:'Use the marker coordinates relative to the two joint axes, taking the elbow rate relative to the first link.', math:'J=\\begin{bmatrix}-0.10&-0.10\\\\0.70&0.30\\end{bmatrix}\\ \\mathrm m'},
        {text:'The determinant is +0.040 m². The invertible matrix maps a finite rate pair to each specified finite planar velocity.'},
      ],
      check:'Equal opposite joint rates cancel horizontal motion but leave 0.40 times the shoulder rate vertically. Choosing the elbow rate as −7/3 of the shoulder rate instead cancels vertical motion.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two sliders must produce a pen move satisfying 2d₁ − d₂ = 15 mm. Both displacements are signed. The first slider has |d₁| ≤ 4 mm. The second has no separate stop. Estimate d₂ at the minimum of d₁² + d₂² subject to the move and the stop.',
      label:'Second displacement at the minimum', unit:'mm', value:-7, abs:0.002,
      slips:[
        {value:-3, feedback:'This gives the unbounded minimum together with d₁ = 6 mm, beyond the first slider’s limit.'},
        {value:7, feedback:'A positive second increment subtracts from the requested output. Substitute it into the constraint to check the implied first displacement.'},
        {value:-15, feedback:'Freezing the first slider is feasible. A positive first displacement can reduce the squared effort.'},
      ],
      hint:'Eliminate d₂ and locate the unconstrained minimum relative to the allowed interval for d₁.',
      solution:[
        {text:'Substitute the exact constraint into the cost. Its unique stationary point lies beyond the positive stop.', math:'f(d_1)=d_1^2+(2d_1-15)^2,\\quad f\'=10d_1-60=0\\ \\Rightarrow\\ d_1=6'},
        {text:'The cost decreases on the full feasible interval. Take the right endpoint, then enforce the move.', math:'d_1=4\\ \\mathrm{mm},\\qquad d_2=2(4)-15=-7\\ \\mathrm{mm}'},
      ],
      check:'The exact move requires d₁ = (15 + d₂)/2 in mm. The stop therefore permits −23 ≤ d₂ ≤ −7 mm. Even a slightly less negative value than −7 mm would require more than 4 mm from the first slider.',
    }},
  ],
} satisfies Assessment
