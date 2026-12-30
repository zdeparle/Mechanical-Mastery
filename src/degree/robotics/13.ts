import figures from '../figures/robotics/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Mobile bases, odometry and alignment',
  question:'The base has stopped within its position tolerance. Is a wrist reaching half a metre from it aligned closely enough to engage a fixture?',
  goals:['Recover chassis speed and yaw rate from two wheel measurements.','Integrate straight and curved motion with an explicit no-slip assumption.','Propagate base orientation error to the tool and compare it with a measured reference.'],
  needs:['Planar rigid transformations','Angular speed and wheel radius','Trigonometric integration'],
  workshop:'07-01',
  sections:[
    {title:'Distinguish allowed motion from reachable pose',steps:[
        {text:'A differential-drive base has two coaxial drive wheels separated by track width b. Use a body frame at the axle midpoint, with +x forward and +y left. Positive yaw is counterclockwise. Define positive wheel travel as forward on each side.'},
        {text:'With pure rolling and no lateral slip, the midpoint moves along its heading. With the right wheel at body y = −b/2, its rotation contribution to forward speed is +ωb/2. The left wheel gets −ωb/2. Thus the right wheel travels faster in the signed forward direction on a positive turn. Taking their average and difference gives the body velocity and yaw rate.',math:String.raw`v=\frac{v_R+v_L}{2},\qquad \omega=\frac{v_R-v_L}{b},\qquad \dot x=v\cos\psi,\quad\dot y=v\sin\psi`},
        {text:'A point fixed to the body at forward and left offsets (a, c) also receives the velocity from yaw. In body axes its ground-relative velocity components are',math:String.raw`v_P=(v-\omega c,\,\omega a).`},
        {text:'With v = 0.30 m/s and ω = −0.50 rad/s, a marker 0.20 m forward and 0.10 m left has velocity (0.35, −0.10) m/s. The sideways component comes from rotation and is compatible with zero lateral slip at the axle.'},
        {text:'The instantaneous sideways body velocity is constrained to zero. A sequence of turns and forward or backward travel can still achieve a lateral change in a sufficiently open workspace. A collision-free path for a freely translating disk can violate this velocity constraint.'},
      ]},
    {title:'Integrate a measured wheel interval',steps:[
        {text:'Let the measured rolling distances over one interval be sᵣ and sₗ. Correct wheel radius and sign must already be applied to encoder angles. The center travel and heading change follow by integrating the two kinematic equations.',math:String.raw`s=(s_R+s_L)/2,\qquad \Delta\psi=(s_R-s_L)/b`},
        {text:'Assume constant curvature through the interval. In the frame attached at its start, integrate the rotating forward direction. For a nonzero heading change the signed radius is s/Δψ. Integrate (cos φ, sin φ) times that radius from φ = 0 to Δψ to obtain the chord.',math:String.raw`\Delta p_b=\frac{s}{\Delta\psi}\begin{bmatrix}\sin\Delta\psi\\1-\cos\Delta\psi\end{bmatrix},\qquad p^+=p+R(\psi)\Delta p_b`},
        {text:'For straight motion the limit is (s,0). Near zero angle use a stable small-angle expression, such as s times sinc of half the heading change multiplied by the unit direction at the mid-heading. Here sinc(z) means sin(z)/z with value one at zero.'},
        {text:'Wheel totals alone do not determine the endpoint if curvature changes arbitrarily inside the interval. Smaller time steps can resolve the sequence. For example, start facing +x, turn in place by +90° and then drive 0.20 m straight. The displacement is (0, 0.20) m. Exchange the order and it becomes (0.20, 0) m. Each wheel has the same signed total in the two trials, and so does the yaw. Pure odometry also accumulates errors from unequal wheel diameters, slip and imperfect track calibration.'},
      ]},
    {title:'Carry the alignment error into the arm',steps:[
        {text:'For base position pᵦ and yaw ψ, a body-fixed tool offset r maps to pᵦ + R(ψ)r. A small yaw error δψ displaces the tool approximately perpendicular to the offset. The magnitude is approximately the extension times the absolute yaw error.'},
        {text:'An independent fixture measurement can correct a robot’s relative position even if global odometry has drifted. Keep the sensor and tool transforms distinct, and test calibration at the actual working reach. If the arm moves during approach, include its moving joints in the combined motion model.'},
        {text:'Predict the displacement of a tool 0.50 m ahead of a base that rotates +0.10 rad in place. The code prints the changes in millimetres.',program:{source:String.raw`from math import cos, sin
p = 0.10
dx = 500*(cos(p)-1)
dy = 500*sin(p)
print(round(dx, 2), round(dy, 2))`,output:'-2.5 49.92',explain:'Lateral displacement is first order in the small angle. The forward shortening is second order.'}},
      ]},
  ],
  worked:[
    {title:'Integrate a turn',prompt:'Wheel paths during a constant-curvature interval are +0.25 m left and +0.35 m right. Track width is 0.50 m and the initial pose is at the origin facing +x. Calculate the new pose.',
      steps:[
        {text:'Center travel is (0.25 + 0.35)/2 = 0.30 m. Yaw change is (0.35 − 0.25)/0.50 = 0.20 rad.'},
        {text:'The instantaneous turn radius is 0.30/0.20 = 1.50 m to the left of the midpoint.'},
        {text:'The new coordinates are x = 1.50 sin 0.20 ≈ 0.29800 m and y = 1.50(1 − cos 0.20) ≈ 0.02990 m. Heading is +0.20 rad.'},
      ],check:'The chord length is slightly shorter than the 0.30 m traveled along the arc. A straight update along the initial heading would miss the sideways displacement.'},
    {title:'Expose yaw drift during a straight command',prompt:'A differential-drive base commanded 2 m straight rolls without slip. Wheel travel is 2.000 m on the left and 2.010 m on the right. The track is 0.50 m wide. A tool lies on the centerline 0.60 m ahead of the axle midpoint. Assume constant curvature. Find the lateral endpoint errors at the axle midpoint and tool, positive to the left.',
      steps:[
        {text:'The heading error is 0.010/0.50 = 0.020 rad. Center arc length is 2.005 m.'},
        {text:'The midpoint lateral displacement is about 2.005(1 − cos 0.020)/0.020 = 0.02005 m.'},
        {text:'A tool centered 0.60 m forward adds 0.60 sin 0.020 ≈ 0.0120 m of lateral shift. Combined lateral error is about 32.05 mm.'},
      ],check:'With a pure translation and no yaw drift both the base and tool would share the same lateral error. The difference here is a direct orientation effect.'},
    {
      title:"The slowest a camera can move during a turn",
      prompt:"A differential-drive base turns counterclockwise at 0.800 rad/s with no slip. Track width is 0.400 m. Each wheel’s signed ground speed is limited to ±0.420 m/s. A camera is fixed 0.150 m forward and 0.350 m left of the axle midpoint. Choose midpoint forward speed to minimize the camera’s instantaneous ground speed. Can the camera stay at or below 0.121 m/s? Also check yaw rate 0.750 rad/s.",
      steps:[
        {text:"Take +x forward and +y left. The camera’s rotation about the midpoint gives a backward component and a leftward component. Only the former can be canceled by forward travel.",math:"v_C=(v-0.350\\omega,\\ 0.150\\omega)"},
        {text:"With ω = 0.800, ideal cancellation needs v = 0.280 m/s. The right wheel would travel at 0.440 m/s. Intersect the two wheel limits to get the actual range.",math:"|v\\pm0.200\\omega|\\le0.420\\quad\\Rightarrow\\quad-0.260\\le v\\le0.260\\ \\mathrm{m/s}"},
        {text:"Choose the closest feasible speed, 0.260 m/s. The camera velocity is (−0.020,0.120) m/s. Its magnitude is about 0.12166 m/s, just above the limit."},
        {text:"At 0.750 rad/s, v = 0.2625 m/s cancels the backward component. The wheel speeds are 0.4125 and 0.1125 m/s. Camera speed falls to 0.1125 m/s."},
      ],
      check:"At the first optimum the midpoint turns about a point 0.325 m to its left. The camera’s distance to this point is √(0.150² + 0.025²) m. Multiplying by yaw rate recovers the same minimum speed.",
    },
  ],
  practice:[
    {kind:'number',label:'Yaw rate',unit:'rad/s',value:0.5,abs:0.001,slips:[
        {value:-0.5,feedback:'The faster right wheel produces a positive counterclockwise turn with the stated axes.'},
      ],prompt:'A differential drive has right and left forward wheel speeds 0.70 and 0.50 m/s. Track width is 0.40 m. Find signed yaw rate.',hint:'Positive yaw turns the base toward its slower left wheel.',
      solution:[
        {text:'Speed difference is 0.20 m/s.'},
        {text:'Division by 0.40 m gives +0.50 rad/s.'},
      ],check:'The center speed is 0.60 m/s and the instantaneous turning radius is 1.20 m.'},
    {kind:'choice',correct:1,options:[
        {text:'It just requires equal positive wheel speeds.',feedback:'Equal forward wheel speeds translate the base along its forward axis.'},
        {text:'The instantaneous request violates the no-side-slip constraint.',feedback:'A sequence of allowable maneuvers may achieve a sideways displacement over time.'},
        {text:'Opposite wheel speeds will produce the requested translation.',feedback:'Equal and opposite speeds give rotation about the axle center.'},
      ],prompt:'A path planner requests a nonzero lateral body velocity with zero forward speed and zero yaw rate from an ideal differential-drive base. What is wrong with this request?',hint:'Inspect the direction allowed by pure rolling at the drive wheels.',
      solution:[
        {text:'The body velocity at the axle center is constrained to the forward direction.'},
        {text:'A prescribed lateral velocity alone is outside the set of admissible instantaneous motions.'},
      ],check:'A mobile arm might still move its tool sideways using its own joints while the base remains stationary.'},
    {kind:'number',label:'Yaw change',unit:'rad',value:0.6,abs:0.001,slips:[
        {value:0,feedback:'The center has zero travel, yet the opposite wheel paths cause rotation.'},
      ],prompt:'The right wheel travels +0.15 m and the left wheel −0.15 m. Track width is 0.50 m. What is the signed heading change?',hint:'Subtract signed distances before dividing by the track width.',
      solution:[
        {text:'The distance difference is 0.15 − (−0.15) = 0.30 m.'},
        {text:'The heading increases by 0.30/0.50 = 0.60 rad.'},
      ],check:'The equal and opposite travels yield zero center motion under the constant-command idealization.'},
    {kind:'number',label:'First-order endpoint error',unit:'mm',value:4,abs:0.005,slips:[
        {value:0.004,feedback:'This is the magnitude in metres. Express it in millimetres.'},
      ],prompt:'The axle midpoint is correctly located. A 0.005 rad yaw error affects a tool 0.80 m directly ahead of it. Estimate the lateral error magnitude to first order.',hint:'Use the radius from the yaw center to the tool.',
      solution:[
        {text:'Multiply 0.80 m by 0.005 rad to obtain 0.004 m.'},
        {text:'This corresponds to 4 mm.'},
      ],check:'A yaw measurement at the axle can matter more than its translation tolerance for a long tool.'},
  ],
  assignment:{title:'Reconstruct a docking discrepancy',brief:'A mobile base starts at (0,0) facing +x. Wheel distances are 0.25 m left and 0.35 m right in a constant-curvature interval, followed by 0.50 m straight on both sides. Track width is 0.50 m. A held tool lies 0.40 m forward along the base axis. A fixture reports the actual tool 3 mm farther left in the final body frame than predicted. Treat all data as illustrative.',
    deliverables:['Calculate the predicted final base and tool positions in world coordinates.','Compare with a single constant-curvature step using the summed wheel distances. Explain the discrepancy.','Estimate a yaw error that could account for the 3 mm residual if base translation were exact. Propose data that can separate yaw from translation.'],
    review:[
        {text:'The first interval ends at about (0.29800,0.02990) m and yaw 0.20 rad. Add 0.50(cos 0.20,sin 0.20) to get the final base near (0.78804,0.12923) m. The tool is near (1.18006,0.20870) m.'},
        {text:'The combined distances imply s = 0.80 m and the same net yaw. One constant-curvature step gives (0.79468,0.07973) m at the base. The yaw was accumulated earlier than this approximation assumes. The two updates disagree by approximately (−6.64,+49.50) mm, staged minus combined. Equal final headings leave exactly this same discrepancy at the tool.'},
        {text:'An isolated yaw error near 0.003/0.40 = 0.0075 rad would give the lateral tool shift to first order. A 3 mm lateral base translation could give the same observation.'},
        {text:'Measure two separated tool or base references at the same docking state. For example, compare lateral residuals at the axle and at 0.40 m reach. A pure yaw about the axle predicts 0 and 3 mm. A common left shift predicts 3 mm at both locations. Verify the sensor transform and look for slip before assigning the error to wheel size.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, nonholonomic wheeled mobile robots',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-3-1-modeling-of-nonholonomic-wheeled-mobile-robots/',lookFor:'Derive the allowed chassis velocity from wheel rolling constraints.'},
    {title:'Northwestern, Modern Robotics, odometry',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/',lookFor:'Follow the integration of encoder changes into chassis pose.'},
    {title:'MIT Robotic Manipulation, mobile manipulation',url:'https://manipulation.csail.mit.edu/mobile.html',lookFor:'Examine how a mobile base and arm share a manipulation task.'},
  ],
} satisfies Week
