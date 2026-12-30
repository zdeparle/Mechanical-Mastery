import figures from '../figures/robotics/01'
import {discrete} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Tasks, configurations and reachable sets',
  question:'A robot can reach both ends of a transfer. Can it move between them while keeping the part level?',
  goals:['Translate a task into independent position and orientation requirements.','Distinguish configuration, task space and reachable workspace.','Screen an entire planar path against geometric reach and joint travel.'],
  needs:['Planar vector geometry','Independent equations and unknowns','Trigonometry of a triangle'],
  workshop:'04-02',
  sections:[
    {title:'Choose the coordinates the mechanism can change',steps:[
        {text:'A configuration specifies the arrangement of every body in a mechanism. A revolute joint contributes an angle and a prismatic joint contributes a translation. For an open serial chain of independent one-degree joints, the collection q of joint coordinates determines its configuration.'},
        {text:'A full-turn joint with no turn counter or winding limit may represent the same configuration at angles differing by 360°. For example, from 160° the orientation −130° is only 70° ahead. With hard stops at ±175° that route crosses a stop. Going the other way would take 290° of travel if no other constraint intervenes.'},
        {text:'A free rigid plate in a plane needs two position coordinates and a heading. A spatial rigid body has three translational and three rotational degrees of freedom. The coordinates used to describe a pose can outnumber its independent degrees of freedom. A rotation matrix has nine entries linked by orthogonality and orientation conditions.'},
        {text:'If a mechanism closes a loop or a tool contacts a guide, independent constraints can reduce the available motion. For smooth position constraints Φ(q) = 0 near a regular configuration, count the rank of the constraint derivative rather than the number of equations written.',math:String.raw`m=n-\operatorname{rank}\left(\frac{\partial\Phi}{\partial q}\right)`},
        {text:'This local count assumes constant rank nearby. At a singular configuration, apparently dependent constraint equations require a separate mobility analysis.'},
      ]},
    {title:'Specify the task at the functional point',steps:[
        {text:'A task may care only about a point, such as the center of a round marker. A keyed insertion may also require orientation. Name the tool point, reference frame and allowable position and orientation errors. Keep requirements on the held object distinct from requirements on the wrist flange.'},
        {text:'The task map x = f(q) sends joint configurations to the chosen outputs. Its reachable set is the image of allowed joint values. Two configurations can deliver the same point with different tool headings and different clearances at the elbow.'},
        {text:'A mechanism with more joint variables than locally independent task constraints can use remaining motion to avoid limits or obstacles. An equal count alone does not establish reach, and some poses lose an available direction even when the joints can still move.'},
      ]},
    {title:'Check reach before planning motion',steps:[
        {text:'For an obstacle-free planar arm with two full-turn revolute joints and link lengths a and b, the distance r from the base to the tip varies between the folded and extended limits. Let u and v be the first and second link vectors, both pointing toward the tool. Their included angle is the relative joint angle q₂. Expand r² = (u + v) · (u + v) and let cos q₂ range from −1 to +1.',math:String.raw`r^2=a^2+b^2+2ab\cos q_2,\qquad |a-b|\le r\le a+b`},
        {text:'The reachable position set is an annulus, or a disk for equal lengths. At the inner and outer boundaries the arm is collinear. The position may be reachable while first-order motion in an important direction is lost.'},
        {text:'A circular trace and a filled disk can lead to different decisions. For a center at distance d from the shoulder and radius R, the farthest point has radius d + R in both cases. The closest points lie along the line of centers, or at the shoulder itself for a disk that covers it.',math:String.raw`r_{\min,\rm trace}=|d-R|,\qquad r_{\min,\rm disk}=\max(0,d-R)`},
        {text:'With links 0.35 and 0.15 m, the reach band is 0.20 to 0.50 m. Take d = 0.10 m and R = 0.35 m. The full trace stays between 0.25 and 0.45 m. The filled disk contains the unreachable shoulder point. This screen concerns positions only.'},
        {text:'Real joint intervals, cables, tool geometry and obstacles reduce this set. A path must admit a continuous, allowed sequence q(t). Independent endpoint checks cannot establish that sequence or its required rates.'},
      ]},
  ],
  worked:[
    {title:'Reject a straight crossing',prompt:'A planar arm has 0.50 and 0.25 m links and full-turn joints. Its tip must move on the straight segment from (−0.40,0.10) to (+0.40,0.10) m. Ignore obstacles.',
      steps:[
        {text:'The inner and outer radii are 0.25 and 0.75 m. Both endpoints have radius √0.17 ≈ 0.412 m.'},
        {text:'Along this horizontal segment the smallest radius occurs at x = 0 and equals 0.10 m. This lies inside the unreachable central region.'},
        {text:'The straight transfer fails the position test. The excluded segment satisfies |x| < √(0.25² − 0.10²) ≈ 0.229 m. If the task permits a detour, an arc centered at the base through the endpoints keeps the entire move at radius √0.17 m.'},
      ],check:'At the midpoint, even the fully folded links leave the tip 0.25 m from the base. Slowing the motion cannot resolve this geometric obstruction.'},
    {title:'Count task constraints at a worktable',prompt:'A mechanism has two independent planar translation axes and a vertical-axis wrist. Compare placing a circular puck at specified x and y with placing a keyed part at the same point and at a specified heading.',
      steps:[
        {text:'The configuration contains three independent coordinates, x, y and wrist angle. Assume the part center lies on the wrist axis.'},
        {text:'For a rotationally symmetric task without a heading requirement, two conditions leave one free wrist coordinate.'},
        {text:'The keyed task adds a third condition. A desired heading outside wrist travel cannot be recovered by moving the translations while holding the center fixed.'},
      ],check:'If the part center were offset from the wrist, changing the heading would move the center. A different task map would be required even with the same joints.'},
    {
      title:"One scan fixture for a family of arms",
      prompt:"Every planar scanner has two freely rotating links. The first length lies in 445–455 mm and the second in 253–267 mm, independently. A straight radial scan goes from 204 to 682 mm from the shoulder. One common fixture shift adds the same distance to both radii. Can every arm keep a 10 mm radial margin from both reach boundaries? If necessary, shorten the scan at its outer end before shifting it.",
      steps:[
        {text:"For each arm the reachable radii run from the length difference to the sum. Find the largest inner boundary and the smallest outer boundary over all builds.",math:"r_{\\rm inner,max}=455-253=202\\ \\mathrm{mm},\\qquad r_{\\rm outer,min}=445+253=698\\ \\mathrm{mm}"},
        {text:"Reserving both margins leaves the common interval 212 to 688 mm. The inner endpoint requires a shift of at least 8 mm. The outer endpoint allows at most 6 mm."},
        {text:"The 478 mm scan cannot fit in 476 mm of common range. Shorten it by 2 mm and shift it outward by 8 mm. The resulting endpoints meet both limits exactly."},
      ],
      check:"The arm with lengths 455 and 253 mm sets the inner limit. A different arm, 445 and 253 mm, sets the outer limit. Each can trace the original length with its own shift. The common setting creates the conflict.",
    },
  ],
  practice:[
    {kind:'number',label:'Inner reachable radius',unit:'mm',value:120,abs:0.05,slips:[
        {value:580,feedback:'Adding lengths gives maximum reach at extension.'},
      ],prompt:'An ideal two-link planar arm has lengths 350 and 230 mm with unlimited rotation. Find the smallest reachable tip distance from its base.',hint:'At full folding the second link points back along the first.',
      solution:[
        {text:'Opposing the links gives the distance |350 − 230|.'},
        {text:'The result is 120 mm.'},
      ],check:'The same answer follows from the cosine law at q₂ = π radians.'},
    {kind:'choice',correct:1,options:[
        {text:'Yes, because the task uses one planar rigid body.',feedback:'A planar body still has three independent pose coordinates.'},
        {text:'No, because two angles cannot span three task directions.',feedback:'Two independent joint rates can generate at most two independent output directions at an instant.'},
        {text:'Yes, if the motors are sufficiently powerful.',feedback:'Torque capability cannot add a missing kinematic direction.'},
      ],prompt:'A two-revolute planar arm has a rigid tool fixed to its second link. A task asks for arbitrary x, y and heading in a neighborhood. Can this arm generally control all three independently?',hint:'Compare the local number of joint directions with the independent output directions.',
      solution:[
        {text:'The map from two joint coordinates to three pose coordinates traces a restricted family of poses.'},
        {text:'The desired heading may happen to match at selected positions. It cannot generally be set independently across an open neighborhood.'},
      ],check:'A wrist rotation about the tool center could add a heading direction if it has adequate travel.'},
    {kind:'number',label:'Positive angular move',unit:'°',value:20,abs:0.02,slips:[
        {value:340,feedback:'This is the magnitude of the long negative move between the written angles.'},
      ],prompt:'An unrestricted revolute coordinate is at +170° and must reach the orientation written as −170°. Find the shortest positive change. Treat turns separated by 360° as equivalent.',hint:'Use an equivalent representation of the target that lies just above the starting angle.',
      solution:[
        {text:'Add 360° to −170° to express the target as +190°.'},
        {text:'The change from +170° to +190° is +20°.'},
      ],check:'A hard stop at +180° could prohibit this path even though the final orientation has an equivalent negative representation.'},
    discrete({kind:'number',label:'Remaining independent coordinates',unit:'count',value:3,abs:0.001,slips:[
        {value:2,feedback:'Subtracting all three equations would count a dependent condition twice.'},
      ],prompt:'A local mechanism model has five scalar coordinates and three smooth position equations. Their derivative has constant rank two near the configuration. How many independent coordinates remain locally?',hint:'Count independent constraints at a regular configuration.',
      solution:[
        {text:'The constraint rank removes two local directions from the original five.'},
        {text:'Near a configuration that satisfies the equations, 5 − 2 = 3 coordinates can vary independently.'},
      ],check:'Another copy of an existing constraint would leave its rank and the local count unchanged.'},{count:['coordinate','coordinates','degree of freedom','degrees of freedom','DOF']}),
  ],
  assignment:{title:'Choose a base location for a line scan',brief:'A two-link planar scanner has lengths 0.45 and 0.25 m with full joint travel. Its tip must trace every point of a horizontal line from (−0.40,0) to (0.40,0) m. Candidate bases are at (0,−0.15), (0,−0.30) and (0,−0.60) m. Initially ignore obstacles, rate limits and scanner heading. Require at least 0.04 m radial clearance from each boundary of reach.',
    deliverables:['Derive the minimum and maximum radius along the line for each candidate. Screen the full path.','Calculate the range of positive relative elbow angles required at the feasible base.','A revised scanner must also remain at a fixed heading. Explain how to test that requirement and propose a mechanism change if needed.'],
    review:[
        {text:'The geometric annulus is 0.20 to 0.70 m. The required working band is 0.24 to 0.66 m. For base offset d the squared radius is x² + d². It is smallest at the midpoint, where r = d, and largest at either end. Maximum radii are approximately 0.4272, 0.5000 and 0.7211 m. Only the middle base satisfies both bounds.'},
        {text:'For the middle base solve cos q₂ = (r² − 0.45² − 0.25²)/(2 × 0.45 × 0.25). As r runs from 0.30 to 0.50 m the positive angle decreases from about 141.06° to 93.82°.'},
        {text:'A fixed scanner heading fixes the second link vector for a rigid mount. Subtract that same vector from every requested tip point. The elbow would have to trace a straight segment while remaining on a circle of radius 0.45 m about the base. A line intersects a circle in at most two points, so neither posture can deliver the full scan.'},
        {text:'An independently driven wrist centered on the scanning point can compensate for orientation change. Its own range and speed, the tool envelope and all clearances still need verification.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, robot degrees of freedom',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-2-degrees-of-freedom-of-a-robot/',lookFor:'Compare joint coordinate counts with the effect of independent constraints.'},
    {title:'Northwestern, Modern Robotics, configuration space topology',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-3-1-configuration-space-topology/',lookFor:'Examine how a full-turn joint and a limited-travel joint have different configuration spaces.'},
    {title:'Northwestern, Modern Robotics, task space and workspace',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-5-task-space-and-workspace/',lookFor:'Distinguish the specified task coordinates from the set of reachable outputs.'},
  ],
} satisfies Week
