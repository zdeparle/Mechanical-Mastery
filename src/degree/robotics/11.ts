import figures from '../figures/robotics/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Collision checking and motion planning',
  question:'A path passes every sampled collision check. Could the elbow or payload still strike an obstacle between samples?',
  goals:['Translate geometric clearance into a constraint on configuration space.','Apply an edge validity test with an explicit motion bound.','Compare graph search, sampling and optimization under a common validity rule.'],
  needs:['Joint configurations and angle wrapping','Distance to a segment','Path lengths and basic inequalities'],
  onPaper: {
    after:"Move the obstacle into configuration space",
    title:"A rotating tray beside a shelf",
    ask:"Can a rectangular tray rotate through a quarter turn beside a shelf? The tray is 120 by 50 mm, centered at the origin with its long side initially along x. Its center stays fixed as it turns counterclockwise from 0° to 90°. The shelf begins at x = 68 mm and spans all y. Require at least 4 mm separation in this plane. Ignore all other geometry and uncertainty.",
    steps:[
      {text:"The largest x at the endpoints is 60 mm and 25 mm respectively. In between, the corner initially at (60, −25) mm reaches farthest toward the shelf. Both terms add.",
        math:"x_{\\max}(\\theta)=60\\cos\\theta+25\\sin\\theta"},
      {text:"No point can project beyond its radius. The selected corner attains its full radius when its rotated y coordinate vanishes.",
        math:"\\begin{aligned}60\\sin\\theta-25\\cos\\theta&=0\\\\\\theta&=\\arctan(25/60)\\approx22.62^\\circ\\\\x_{\\max}&=\\sqrt{60^2+25^2}=65\\ \\mathrm{mm}\\end{aligned}"},
      {text:"The minimum gap is 68 − 65 = 3 mm. The tray avoids contact yet misses the specified separation by 1 mm."},
    ],
    verify:"At that angle the cosine and sine are 12/13 and 5/13. Substitution gives 65 mm again. Moving the center 1 mm away from the shelf before the turn would yield exactly the required gap in this model.",
  },
  sections:[
    {title:'Move the obstacle into configuration space',steps:[
        {text:'At configuration q, robot links, the carried object and any fixtures occupy regions in the workspace. Configurations producing intersection form an obstacle set in configuration space. A valid path must avoid that set, joint limits and prohibited self-contact over its full motion.'},
        {text:'For a circular tool translating in a plane, inflate each obstacle by the tool radius and trace the tool center. A required clearance or bounded position uncertainty can be added to this radius when each contribution acts in the worst direction.'},
        {text:'For a rotating link or a carried rectangle, a single fixed inflation may be a conservative approximation or an unsafe underestimate. Include the full pose. A point-to-point wrist path can move a payload corner through a wide arc.'},
      ]},
    {title:'Check the edges of a path',steps:[
        {text:'For a point moving along a line from a to b past a circular obstacle centered at c, project c onto the line and clamp the line parameter to the segment. The resulting distance is the smallest center distance along that segment. Handle a = b as a stationary point.',math:String.raw`u_*=\operatorname{clip}_{[0,1]}\frac{(c-a)^T(b-a)}{\|b-a\|^2},\qquad d_{\min}=\|a+u_*(b-a)-c\|`},
        {text:'A straight interpolation of joint coordinates generally gives a curved workspace path. For one joint interval with monotone linear interpolation, let rᵢ bound the distance from the ith revolute axis to every downstream point. Each joint’s tangential speed contribution is at most rᵢ|q̇ᵢ|. Integrate the sum. Monotonicity makes the integral of each |q̇ᵢ| equal to its absolute angle change. With reversals, use total angular travel, since a joint can return to its starting angle after sweeping a large arc.'},
        {text:'With fixed obstacles, minimum separation can decrease by no more than the largest material point movement. For a positive minimum clearance, an initial surface gap at least as large as the required gap plus that bound certifies the interval. If touching counts as collision and no extra clearance is specified, require a strictly positive lower bound. Otherwise subdivide, evaluate a tighter continuous bound or find a collision. A failed sufficient test alone cannot prove intersection. For a linear joint interpolation, a point at fraction u has traversed at most uB from the start and has at most (1 − u)B left. If both endpoint gaps are known, use the stronger lower bound at each u. In particular the nearer endpoint is at most B/2 of material travel away.',math:String.raw`B=\sum_i r_i|\Delta q_i|,\qquad d_{\rm start}-B\ge d_{\rm required}`},
      ]},
    {title:'Search with one physical definition of a valid edge',steps:[
        {text:'A graph stores valid configurations as vertices and admissible local paths as edges. Dijkstra’s search expands low accumulated cost g on nonnegative edges. A* prioritizes g + h with a lower estimate h of remaining cost. A consistent heuristic and proper bookkeeping permit optimal graph search without reopening closed vertices.'},
        {text:'Set h to zero at the goal. A consistent heuristic satisfies the inequality below on every directed edge with cost c. It makes g + h nondecreasing along a path when g is accumulated along that path.',math:String.raw`h(A)\le c(A,B)+h(B)`},
        {text:'Suppose the available edges are S to A at cost 2, S to B at 4, A to B at 1, A to goal at 5 and B to goal at 2. Use estimates 3, 2, 1 and 0 at S, A, B and the goal. Each edge satisfies the inequality. Expanding S gives priorities 4 for A and 5 for B.'},
        {text:'Expanding A offers a goal cost of 7 and improves B from cost 4 to 3. Replace the predecessor of B with A and its priority with 4. Expanding B then improves the goal cost to 5. Stopping when the goal was first discovered would have lost the cheaper route. With consistent estimates, stop when the goal is removed as the best valid candidate.'},
        {text:'Straight-line distance to goal is a suitable lower estimate for paths costed by Euclidean travel in the same coordinates. On periodic coordinates use a compatible distance that respects winding constraints. A path optimal in a finite graph need not be globally shortest in continuous space.'},
        {text:'Sampling planners propose connections without filling every cell of a high-dimensional grid. A failed finite sampling run need not establish impossibility. Optimization can improve a feasible route, but interpolating or smoothing it changes edges. Recheck every modified motion under the same geometry and uncertainty model.'},
      ]},
  ],
  worked:[
    {title:'Find a hidden collision',prompt:'The center of a disk tool of radius 20 mm moves in a straight line from (0,0) to (200,0) mm. A fixed obstacle disk centered at (90,25) mm has radius 10 mm. Determine minimum signed surface clearance.',
      steps:[
        {text:'The projected parameter is 90/200 = 0.45. The closest point lies inside the segment at (90,0) mm.'},
        {text:'The smallest center distance is 25 mm. Subtract the combined radii 30 mm to obtain −5 mm clearance.'},
        {text:'Both endpoints clear the inflated obstacle. Interior contact occurs where (x − 90)² + 25² = 30², at x ≈ 73.42 and 106.58 mm. A sample at x = 50 followed by one at x = 110 mm would skip the entire overlap. Predict the signed gaps at the endpoints and the projected point.',program:{source:String.raw`from math import hypot
gaps = [hypot(x-90, 25)-30 for x in (0, 90, 200)]
print([round(g, 1) for g in gaps])`,output:'[63.4, -5.0, 82.8]',explain:'Both endpoint gaps are positive. At the projected point the disk radii overlap by five millimetres.'}},
      ],check:'The internal minimum reveals an intersection missed by checking endpoints alone. Slowing the movement cannot change that geometric result.'},
    {title:'Bound a short joint segment',prompt:'A two-link arm moves with each joint angle changing monotonically. The shoulder changes by +0.012 rad and the relative elbow angle by −0.020 rad. During the move, every affected point stays within 0.70 m of the shoulder and, for elbow rotation, within 0.30 m of the elbow. Initial clearance from fixed obstacles is 25 mm. Does the motion guarantee at least 8 mm of clearance?',
      steps:[
        {text:'The shoulder contribution is bounded by 0.70(0.012) = 0.0084 m and the elbow contribution by 0.30(0.020) = 0.0060 m.'},
        {text:'Total travel is bounded by 14.4 mm. A point anywhere on the modeled robot therefore stays at least 25 − 14.4 = 10.6 mm from the fixed obstacles.'},
        {text:'The 8 mm requirement passes under the stated geometry and monotone joint interpolation.'},
      ],check:'With only 20 mm initial clearance the same sufficient bound would give 5.6 mm. That case would require finer checking rather than an automatic collision label.'},
    {
      title:"Two carriers cross the same point at different times",
      prompt:"In a planar simulation disk A travels from (−0.60,0) to (+0.60,0) m. Disk B travels from (0,−0.60) to (0,+0.60) m. Both move at 0.500 m/s along their segments and wait at their endpoints otherwise. A starts at time zero and B starts d seconds later, with 0 ≤ d ≤ 1. Their radii are 80 and 50 mm. Find the smallest delay giving at least 20 mm of surface clearance at all times.",
      steps:[
        {text:"The required center distance is 0.150 m. Any waiting disk stays at least 0.600 m from the other path. During the common moving interval, measure t from the start of A.",math:"D^2(t)=0.500^2\\big[(t-1.2)^2+(t-1.2-d)^2\\big]"},
        {text:"The quadratic reaches its minimum midway between the two crossing times, at t = 1.2 + d/2. That lies between d and 2.4 s for all permitted delays."},
        {text:"At closest approach each disk lies 0.250d m from the crossing. Combine the offsets at right angles.",math:"D_{\\min}=0.500d/\\sqrt2,\\qquad d\\ge0.300\\sqrt2\\ \\mathrm s"},
        {text:"The boundary is approximately 0.42426 s. With whole-millisecond settings the first acceptable delay is 425 ms."},
      ],
      check:"A delay of 0.300 s gives exactly 0.150 m separation when A crosses the origin. The actual minimum is about 0.1061 m, so testing only the two crossing instants would even miss overlap.",
    },
  ],
  practice:[
    {kind:'number',label:'Inflated obstacle radius',unit:'mm',value:52,abs:0,context:'length limit',slips:[
        {value:50,feedback:'This omits the possible 2 mm center error toward the obstacle.'},
      ],prompt:'A circular tool of radius 12 mm must pass a disk of radius 35 mm with 3 mm minimum surface clearance. Tool-center uncertainty is bounded by 2 mm in any direction. Find the required planned center distance.',hint:'Add the physical radii once, then include clearance and the adverse position error.',
      solution:[
        {text:'The physical contact distance is 12 + 35 = 47 mm.'},
        {text:'Adding 3 mm reserve and 2 mm uncertainty gives 52 mm.'},
      ],check:'At a 52 mm planned distance the worst true distance is 50 mm, leaving exactly 3 mm between surfaces.'},
    {kind:'number',label:'Minimum center distance',unit:'mm',value:50,abs:0.05,slips:[
        {value:40,feedback:'That is the distance to the infinite line. The perpendicular foot lies beyond the endpoint.'},
      ],prompt:'A point travels along the segment from (0,0) to (100,0) mm. An obstacle center lies at (130,40) mm. Find the smallest center distance to that segment.',hint:'Check whether the perpendicular projection falls inside the segment.',
      solution:[
        {text:'The projection parameter is 1.3 and clamps to 1.'},
        {text:'The closest point is (100,0) mm. Its distance is √(30² + 40²) = 50 mm.'},
      ],check:'The tool never reaches the x coordinate of the obstacle center.'},
    {kind:'choice',correct:2,options:[
        {text:'No physically feasible passage exists in the scene.',feedback:'A finite collection of samples can fail to capture a narrow connected region.'},
        {text:'The nearest valid vertices give a valid straight path.',feedback:'The local path between valid vertices still needs collision checking.'},
        {text:'Feasibility is still open after this search.',feedback:'Check clearance and sampling coverage before rejecting the passage. A narrow feasible route may be missed within this budget.'},
      ],prompt:'A sampling planner exhausts a fixed computation budget without finding a path through a narrow passage. What conclusion is defensible?',hint:'Separate the outcome of a particular search from proof about the continuous feasible set.',
      solution:[
        {text:'Check that start and goal are themselves feasible and that the modeled geometry includes the intended passage.'},
        {text:'Explore connectivity with a suitable resolution or independent search and retain the same edge validity test.'},
      ],check:'A proof of infeasibility needs stronger geometric or algorithmic evidence than one budget-limited search.'},
    {kind:'number',label:'A* priority',unit:'',value:11,abs:0.01,slips:[
        {value:5,feedback:'This is the lower estimate of remaining travel alone.'},
      ],prompt:'A node has accumulated path cost 6. Its position is (1,1) and the goal is (4,5). Costs are Euclidean distances, and the heuristic is straight-line distance. Find its A* priority g + h.',hint:'Include the cost already paid to reach the node.',
      solution:[
        {text:'The coordinate displacement is (3,4), so h = 5.'},
        {text:'Adding accumulated cost gives 6 + 5 = 11.'},
      ],check:'An obstacle can lengthen the remaining path without invalidating this straight-line lower estimate.'},
  ],
  assignment:{title:'Select a route and challenge its shortcut',brief:'A translating circular carrier of radius 15 mm travels from S = (0,0) to G = (200,0) mm. A circular obstacle of radius 25 mm lies at (100,0). Require 5 mm clearance and allow a bounded 3 mm outward carrier position error toward any obstacle. Candidate waypoints are A = (100,60), B = (100,45), C = (60,55) and D = (140,55) mm. Consider only S–G, S–A–G, S–B–G and S–C–D–G, with straight segments and Euclidean cost.',
    deliverables:['Screen every segment by projection against the inflated disk. List minimum center distance for each complete route.','Choose the shortest feasible listed path. Check a shortcut from S directly to D.','A planner then smooths the accepted route. State what geometric and time-dependent checks must be repeated before using it.'],
    review:[
        {text:'Required planned center distance is 15 + 25 + 5 + 3 = 48 mm. Direct travel passes through the center. Via A the minimum distance is 6000/√13600 ≈ 51.45 mm. Via B it is 4500/√12025 ≈ 41.04 mm.'},
        {text:'The C–D segment passes 55 mm above the center. The closest point on S–C occurs at fraction 6,000/6,625 of the segment. Its distance is 5,500/√6,625 ≈ 67.57 mm. Reflection gives the same for D–G, so the route minimum is 55 mm. Both A and C–D routes are feasible.'},
        {text:'The route via A is about 233.24 mm long. Via C and D it is about 242.79 mm. The S–D shortcut passes at about 36.57 mm and fails. Choose A within the given graph.'},
        {text:'Recheck the continuous smoothed path, tracking errors and the full carried shape. Then evaluate speed, acceleration, torque and any moving-obstacle timing. An instantaneous turn at a waypoint requires stopping or a feasible blend.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, configuration-space obstacles',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/10-2-c-space-obstacles/',lookFor:'Build the set of configurations excluded by a workspace obstacle.'},
    {title:'Northwestern, Modern Robotics, graph search',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/10-2-4-graph-search/',lookFor:'Identify the cost and heuristic used to choose the next search node.'},
    {title:'Northwestern, Modern Robotics, sampling-based motion planning',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/10-5-sampling-methods-for-motion-planning-part-1-of-2/',lookFor:'Examine why sampling coverage and local connection checks matter.'},
    {title:'MIT Robotic Manipulation, motion planning',url:'https://manipulation.csail.mit.edu/trajectories.html',lookFor:'Compare graph-based planning with continuous trajectory optimization.'},
  ],
} satisfies Week
