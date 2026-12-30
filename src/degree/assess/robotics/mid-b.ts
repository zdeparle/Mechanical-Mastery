import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Robotics and motion planning · Midterm B', minutes:100,
  description:'Analyze a virtual drawing mechanism with additional tool offsets and joint constraints. Check the difference between reachability, tracking and numerical convergence.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A two-revolute planar arm has unrestricted joints and link lengths 0.60 and 0.20 m. The point-tip path is a complete circle of radius 0.15 m whose center is 0.55 m from the shoulder. Ignore obstacles, heading and rate limits. Which statement follows from the reach geometry alone?',
      correct:2,
      options:[
        {text:'The path crosses the inner boundary into the central hole.',feedback:'The smallest shoulder radius is 0.40 m, equal to the folded boundary. It does not fall below that boundary.'},
        {text:'The path leaves a positive gap to both reach boundaries.',feedback:'The nearest point is exactly at folded reach. A strict margin would require a larger minimum radius.'},
        {text:'The path touches the inner boundary and stays within reach.',feedback:'The radial interval is 0.40 to 0.70 m, inside the closed interval from 0.40 to 0.80 m.'},
        {text:'The path crosses the outer boundary beyond straight reach.',feedback:'The greatest radius is 0.70 m, which is smaller than the 0.80 m link sum.'},
      ],
      hint:'Compare the two extreme radii of the offset circle with the sum and absolute difference of link lengths.',
      solution:[
        {text:'The path radius from the shoulder varies between the center distance minus and plus the circle radius.',math:String.raw`r\in[0.55-0.15,0.55+0.15]=[0.40,0.70]`},
        {text:'The arm spans 0.40 to 0.80 m. Equality at the lower boundary is reachable but singular for the two-coordinate position task.'},
      ],
      check:'Geometric reach does not establish a bounded-rate tracking solution at the touching point.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A planar sensor frame has origin (120,−50) mm in base coordinates. Its unit axes expressed in the base are xₛ = (0.6,0.8) and yₛ = (−0.8,0.6). A fixed base point lies at (160,20) mm. Find its signed x coordinate in the sensor frame.',
      label:'Sensor x', unit:'mm', value:80, abs:0.01,
      slips:[
        {value:112,feedback:'This projects the base point without removing the sensor origin. Coordinates are relative to the sensor.'},
        {value:-32,feedback:'The forward rotation is not the inverse. Project the translated base vector onto the specified sensor x axis.'},
      ],
      hint:'Translate the point relative to the sensor origin and project onto the appropriate basis vector.',
      solution:[
        {text:'The base-relative vector from sensor to target is (40,70) mm.',math:String.raw`p_s=R^T[p_b-(120,-50)^T]`},
        {text:'Take its component along the first sensor axis.',math:String.raw`x_s=0.6(40)+0.8(70)=80\ \mathrm{mm}`},
      ],
      check:'The other component is 10 mm. The vector length √6500 mm is unchanged by the rotation.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A virtual screw joint has fixed axis direction +z, passing through (0.20,0.10,0) m. Its pitch is +0.012 m per radian. At +4 rad/s a tracked point lies at (0.20,0.35,0.50) m. Find its total speed including axial motion. Give at least four decimal places in m/s.',
      label:'Point speed', unit:'m/s', value:Math.hypot(1,.048), abs:0.00005,
      slips:[
        {value:1,feedback:'This is tangential speed only. The screw has a nonzero advance along its axis.'},
        {value:1.048,feedback:'Axial and tangential velocities are perpendicular. Add them as vector components.'},
      ],
      hint:'Compute the perpendicular distance to the axis, then combine rotation and translation.',
      solution:[
        {text:'The point sits 0.25 m from the axis. The tangential velocity points in −x.',math:String.raw`v_t=4(0.25)=1.0,\qquad v_z=4(0.012)=0.048\ \mathrm{m/s}`},
        {text:'Use the vector norm.',math:String.raw`|v|=\sqrt{1^2+0.048^2}=1.001151\ \mathrm{m/s}`},
      ],
      check:'The axial position 0.50 m does not affect the radius. Keep at least four decimal places to distinguish the added axial motion.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A planar link rotates at joint angle q about the base origin. A slider on the rotating link advances d along its local +x axis after a fixed initial length a. A pen offset b is fixed along local +y. What forward map gives the pen point in the base?',
      correct:0,
      options:[
        {text:'R(q)(a + d, b)ᵀ',feedback:'The extension and transverse offset both belong to the rotating frame.'},
        {text:'R(q)(a, b)ᵀ + (d, 0)ᵀ',feedback:'This would place the slider on a rail fixed to the base x direction.'},
        {text:'R(q)(a + d, 0)ᵀ + (0, b)ᵀ',feedback:'The transverse pen offset rotates with the link.'},
        {text:'R(q)(a, b + d)ᵀ',feedback:'That expression extends the slider transverse to the local link direction.'},
      ],
      hint:'Test the mechanism at a quarter turn and note the direction in which changing d moves the point.',
      solution:[
        {text:'The local position vector is the sum of the two axial lengths and one transverse offset.',math:String.raw`p=R(q)\begin{bmatrix}a+d\\b\end{bmatrix}`},
        {text:'The components are x = (a + d) cos q − b sin q and y = (a + d) sin q + b cos q.'},
      ],
      check:'At q = 90° the slider raises y and the pen offset contributes −b to x.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A planar arm has its shoulder at the origin. Links of 0.50 m and 0.30 m connect the shoulder to the elbow and the elbow to the wrist. A 0.10 m holder points from wrist to tip along the base-frame unit vector (0.60,0.80). The tip must reach (0.26,0.48) m. Find the counterclockwise rotation from the forward direction of the first link to that of the second on the 0° to 180° branch. Shoulder and wrist rotations are unrestricted.',
      label:'Elbow angle', unit:'°', value:117.81813928465394, abs:0.01,
      slips:[
        {value:98.04784624731153, feedback:'This places the wrist at the tip. Subtract the holder displacement first.'},
        {value:62.181860715346076, feedback:'This is the triangle’s interior angle at the elbow. The specified joint angle starts from the forward extension of the first link.'},
        {value:90, feedback:'A right angle would require the squared wrist radius to equal the sum of the squared link lengths. Check the tip offset in both coordinates.'},
      ],
      hint:'Remove the known tool vector before projecting the two remaining links onto one another.',
      solution:[
        {text:'The wrist is inside the reachable annulus of radii 0.20 and 0.80 m.', math:'w=(0.26,0.48)-0.10(0.60,0.80)=(0.20,0.40)\\ \\mathrm m'},
        {text:'The squared radius includes the dot product of the two forward link vectors.', math:'\\cos q_2=\\frac{0.20-0.50^2-0.30^2}{2(0.50)(0.30)}=-\\frac7{15},\\qquad q_2\\simeq117.82^\\circ'},
      ],
      check:'At 90° the squared wrist reach would be 0.34 m². Reaching 0.20 m² requires a negative dot product between the forward link vectors, hence a rotation greater than 90°.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A point-tip Jacobian in m/rad is given at a fixed pose. Each actuator is limited by |q̇₁| ≤ 0.6 rad/s and |q̇₂| ≤ 1.5 rad/s. Find the maximum positive x speed with exactly zero y speed.',
      math:String.raw`J=\begin{bmatrix}0.2&0.1\\0.3&-0.1\end{bmatrix}`,
      label:'Maximum x speed', unit:'m/s', value:0.25, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Both joints could turn faster without moving the tip vertically. Use the vertical row to fix their rate ratio and scale until one joint reaches its limit.",
        above:"Holding vertical speed at zero would force the second joint past its speed limit. Express both joint rates in terms of your horizontal speed and check each cap."
      },
      slips:[
        {value:0.27,feedback:'Using both positive rate limits simultaneously leaves nonzero y motion. Enforce the directional constraint.'},
        {value:0.3,feedback:'This uses the full first rate and a second rate of 1.8 rad/s, outside its limit.'},
      ],
      hint:'Eliminate one rate using the zero-y condition before maximizing the x component.',
      solution:[
        {text:'The second row gives a fixed rate ratio.',math:String.raw`0.3\dot q_1-0.1\dot q_2=0\quad\Rightarrow\quad \dot q_2=3\dot q_1`},
        {text:'Moving exactly horizontally leaves only one rate to choose. Express both absolute speed limits in terms of that rate. The x speed is now a positive multiple of the first rate, so maximize its feasible positive value.',math:String.raw`|\dot q_1|\le\min(0.6,1.5/3),\qquad v_x=(0.2+3\cdot0.1)\dot q_1`},
        {text:'The second cap restricts the first rate to 0.5 rad/s.',math:String.raw`v_{x,\max}=0.2(0.5)+0.1(1.5)=0.25\ \mathrm{m/s}`},
      ],
      check:'The selected rates give y speed 0.15 − 0.15 = 0. The first actuator still has 0.1 rad/s in reserve.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A numerical inverse solver stops after its joint update falls below 10⁻⁸ rad. Its verified tip error remains 4 mm against a 0.10 mm tolerance. No global reachability analysis has been performed. What can be concluded?',
      correct:3,
      options:[
        {text:'The final joint step establishes tip accuracy within tolerance.',feedback:'The stopping measure has different units and does not certify the task error.'},
        {text:'The solver result places the requested point outside global reach.',feedback:'A local method can stall from a singular starting pose, damping, or a binding limit.'},
        {text:'A larger damping penalty would eliminate the remaining tip error.',feedback:'Stronger motion penalties often further reduce steps along weak directions.'},
        {text:'This solution misses tolerance and leaves global reach unresolved.',feedback:'The residual is too large and a local stop supplies no global infeasibility proof.'},
      ],
      hint:'Separate what is measured by the update size from what is demanded at the tip.',
      solution:[
        {text:'The tip error exceeds the limit by a large factor.',math:String.raw`4/0.10=40`},
        {text:'Inspect the local Jacobian, active bounds and change in verified task error. A different admissible starting branch or a geometric check can distinguish some failure modes.'},
      ],
      check:'An acceptance record needs the actual task residual and joint feasibility even when a solver returns a small-step status.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A planar teaching platform has base heading −30° in the room. A camera is mounted +75° from the platform and sees a direction vector of length 200 mm along its own +x. Transform this free displacement vector into room coordinates. Find its room y component. The camera origin is displaced 80 mm from the platform origin along room +y.',
      label:'Room y displacement', unit:'mm', value:200*Math.sin(Math.PI/4), abs:0.05,
      slips:[
        {value:80+200*Math.sin(Math.PI/4),feedback:'A free displacement is the difference of positions. The common origin offset cancels.'},
        {value:200*Math.sin(75*Math.PI/180),feedback:'The mounting angle is relative to the platform. Apply its heading in the room as well.'},
      ],
      hint:'Determine the camera’s absolute orientation, then ask whether a translation contributes to a free vector.',
      solution:[
        {text:'The room heading is the sum of the two oriented angles.',math:String.raw`\psi=-30^\circ+75^\circ=45^\circ`},
        {text:'Resolve the rotated displacement.',math:String.raw`\Delta y=200\sin45^\circ=141.421\ \mathrm{mm}`},
      ],
      check:'The horizontal displacement has equal magnitude. The two components recover the given 200 mm length.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A drawing tool rotates at ω = −2 rad/s about a fixed z-directed axis through (0.15, 0) m in a right-handed base frame. Its pen is at (0.40, 0) m at this instant. A second fixed frame has parallel axes and its origin at (0.25, 0) m in the base. In the second frame, what are the y components of the spatial linear term vₛ and the pen velocity, respectively? Use positions measured from the reporting origin.',
      math:String.raw`v(p)=\boldsymbol\omega\times p+v_s`,
      correct:1,
      options:[
        {text:'+0.30 m/s and −0.50 m/s.',feedback:'The pen speed is consistent with the pivot, but +0.30 m/s is the linear term at the original reporting origin.'},
        {text:'−0.20 m/s and −0.50 m/s.',feedback:'The second origin lies 0.10 m to the right of the pivot and the pen lies 0.25 m to its right. Clockwise rotation gives a negative y component at each.'},
        {text:'−0.20 m/s and −0.30 m/s.',feedback:'The second value accounts for rotation about the reporting origin alone. The linear term must also enter the pen velocity.'},
        {text:'+0.20 m/s and +0.50 m/s.',feedback:'Those signs correspond to counterclockwise rotation about the physical pivot. The given angular velocity is negative.'},
      ],
      hint:'Use the fact that the pivot has zero velocity. First express its coordinates relative to the second origin, then recover the pen velocity in that same frame.',
      solution:[
        {text:'The pivot has x-coordinate −0.10 m in the second frame. The linear term cancels the rotational contribution there.',math:String.raw`v_{s,y}=-\omega(-0.10)=-0.20\ \mathrm{m/s}`},
        {text:'The pen has x-coordinate 0.15 m in the second frame. Add both contributions.',math:String.raw`v_{P,y}=(-2)(0.15)-0.20=-0.50\ \mathrm{m/s}`},
      ],
      check:'Computing directly from the pivot gives −2(0.40 − 0.15) = −0.50 m/s. A translation of fixed reporting axes changes the constant term but leaves the material velocity unchanged.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A planar elbow has first link length 300 mm and second length 180 mm. The revolute encoder readings are +40° and −70°. Physical relative angles equal the readings plus calibration offsets −10° and +10° respectively. Positive angles are counterclockwise from the preceding x axis, with base +x the zero heading. Find the base y coordinate of the second link tip.',
      label:'Tip y', unit:'mm', value:60, abs:0.01,
      slips:[
        {value:150-180*Math.sin(Math.PI/3),feedback:'This uses the calibrated relative elbow angle as its absolute heading. Add the first joint angle.'},
        {value:300*Math.sin(40*Math.PI/180)-90,feedback:'The combined heading offsets cancel here, but the first link still needs its own calibration.'},
      ],
      hint:'Apply each offset to its own relative angle before forming absolute link headings.',
      solution:[
        {text:'Calibrated relative angles are 30° and −60°, so the final heading is −30°.',math:String.raw`q_1=40^\circ-10^\circ,\quad q_2=-70^\circ+10^\circ`},
        {text:'Add the two vertical components.',math:String.raw`y=300\sin30^\circ+180\sin(-30^\circ)=60\ \mathrm{mm}`},
      ],
      check:'The shorter second link removes 90 mm from the first link’s 150 mm rise.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A virtual pen axis has an allowed continuous angular interval from 150° to 230°. It starts at 175°. A target is specified by its orientation −155° modulo full turns. Find the signed change to reach the equivalent orientation that stays in the allowed interval, with no extra revolution.',
      label:'Allowed change', unit:'°', value:30, abs:0.01,
      slips:[
        {value:-330,feedback:'This subtracts the wrapped display values without choosing an allowed representation of the target.'},
        {value:205,feedback:'This is the admissible absolute target angle. Subtract the starting joint position.'},
      ],
      hint:'List orientations differing from the display value by full turns. Identify which lies inside the physical joint interval.',
      solution:[
        {text:'Add one turn to the target to obtain an allowed coordinate.',math:String.raw`q_f=-155^\circ+360^\circ=205^\circ`},
        {text:'Both endpoints and the positive interval between them are allowed.',math:String.raw`\Delta q=205^\circ-175^\circ=+30^\circ`},
      ],
      check:'The display crosses ±180° during this short move, but the continuous physical joint coordinate stays inside its limits.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A local task model has two joint increments in radians with output sum d₁ + d₂. An initial exact solution is (0.05,0.05) rad. Add α(1,−1) so that the second increment becomes 0.02 rad. What first increment preserves the same linearized task change?',
      label:'First increment', unit:'rad', value:0.08, abs:0.0001,
      slips:[
        {value:0.03,feedback:'This is the null-space coefficient. Add it to the original first increment.'},
        {value:0.02,feedback:'Reducing both components would reduce the task sum. The change must lie in the null direction.'},
      ],
      hint:'Enforce the requested second component and then verify the task sum.',
      solution:[
        {text:'The target for joint two sets the null-space coefficient.',math:String.raw`0.05-\alpha=0.02\quad\Rightarrow\quad\alpha=0.03`},
        {text:'Apply the opposite contribution to the first component.',math:String.raw`d_1=0.05+0.03=0.08\ \mathrm{rad}`},
      ],
      check:'Both solutions sum to 0.10 rad. A nonlinear arm would still require a forward check after a finite update.',
    }},
  ],
} satisfies Assessment
