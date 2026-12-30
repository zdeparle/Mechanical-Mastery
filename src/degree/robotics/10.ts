import figures from '../figures/robotics/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Path timing under speed and torque limits',
  question:'Which part of a joint motion can be repaired by giving it more time, and which limit remains even as the robot slows down?',
  goals:['Differentiate a path with respect to physical time through a common progress coordinate.','Choose duration from exact extrema of a rest-to-rest polynomial.','Translate joint effort bounds into admissible path accelerations at a known state.'],
  needs:['Chain rule and extrema of a polynomial','Inverse dynamics','Positive and negative torque limits'],
  workshop:'02-03',
  onPaper: {
    after: 'Intersect torque inequalities along a path',
    title: 'Torque at a joint reversal',
    ask: 'Can you make a path speed of 1.2 s⁻¹ feasible at s = 0.5 by changing the path acceleration there? A single joint follows q(s) = 2(s − 0.5)² rad with dimensionless progress s. Its inertia is 0.5 kg·m² and its required bias torque is +0.5 N·m at this point. The permitted torque range is −3 to +3 N·m. Ignore other loads.',
    steps: [
      {
        text: 'The joint reaches a turning point. Its path derivative vanishes while its second derivative remains 4 rad. The chain rule removes the term containing the adjustable path acceleration.',
        math: "\\ddot q=q'(s)\\ddot s+q''(s)\\dot s^2=4\\dot s^2",
      },
      {
        text: 'Using numerical SI values, the required torque exceeds the upper limit. Changing path acceleration at the same progress speed cannot fix it.',
        math: '\\tau=0.5+0.5(4)(1.2)^2=3.38\\ \\mathrm{N\\,m}',
      },
      {
        text: 'Limit the incoming progress speed before reaching this point.',
        math: '|\\dot s|\\le\\sqrt{\\frac{3-0.5}{2}}\\ \\mathrm{s^{-1}}\\approx1.118\\ \\mathrm{s^{-1}}',
      },
    ],
    verify:
      'Near the turn, constant progress speed gives q = 2(1.2t)² with t measured from the turn in seconds. Its initial velocity is zero and its acceleration is 5.76 rad/s². That acceleration explains the torque demand.',
  },
  sections:[
    {title:'Separate geometry from timing',steps:[
        {text:'A path q(s) specifies a configuration for each progress value s between 0 and 1. A time law s(t) says when the robot reaches each configuration. Choosing the same progress variable for every joint preserves the geometric coordination of the planned path.'},
        {text:'Primes below denote derivatives with respect to progress and dots denote derivatives with respect to time. The second derivative contains a curvature term even at constant progress speed.',math:String.raw`\dot q=q'(s)\dot s,\qquad \ddot q=q'(s)\ddot s+q''(s)\dot s^2`},
        {text:'An obstacle intersecting q(s) stays in the path under retiming if the scene is stationary. A gravity demand at a given pose is also independent of speed. Dynamic torque and velocity are different. Stretching all times by a factor k reduces rates by k and accelerations by k².'},
      ]},
    {title:'Choose endpoint conditions',steps:[
        {text:'For duration T define u = t/T on the move. A common cubic law with zero endpoint velocity has nonzero acceleration at its ends. A quintic can set endpoint acceleration to zero as well. A dwell joined to the quintic therefore avoids an acceleration jump.',math:String.raw`s_3=3u^2-2u^3,\qquad s_5=10u^3-15u^4+6u^5`},
        {text:'For the cubic, differentiate with respect to physical time. Speed peaks at the midpoint. The acceleration is linear and its greatest magnitude occurs just inside either endpoint.',math:String.raw`\dot s_3=\frac{6u(1-u)}{T},\quad \ddot s_3=\frac{6(1-2u)}{T^2},\quad \max\dot s_3=\frac{3}{2T},\quad \max|\ddot s_3|=\frac6{T^2}`},
        {text:'Joining this motion to a hold changes the acceleration abruptly even when both one-sided accelerations satisfy their limits. A separate bound on jerk can rule out such a join.'},
        {text:'Differentiating the quintic gives 30u²(1 − u)²/T for speed and 60u(1 − u)(1 − 2u)/T² for acceleration. The product u(1 − u) peaks at one half of the duration. At that point speed is largest and acceleration is zero. Acceleration extrema occur at u = (3 ± √3)/6 where the third derivative vanishes. These bounds apply to a straight interpolation in joint coordinates when multiplied by each absolute joint displacement.',math:String.raw`\max\dot s_5=\frac{15}{8T},\qquad \max|\ddot s_5|=\frac{10}{\sqrt3 T^2}`},
        {text:'The quintic has nonzero endpoint jerk, the time derivative of acceleration. A jerk-limited requirement needs its own check. A polynomial passing through waypoints may also overshoot a joint interval unless interior extrema are verified.'},
      ]},
    {title:'Intersect torque inequalities along a path',steps:[
        {text:'Substituting the path derivatives into inverse dynamics often produces an expression affine in path acceleration at a specified progress and speed. The coefficient vector a = Mq′ multiplies the unknown progress acceleration. The term b includes Mq″ ṡ² plus velocity, gravity and any known applied load demand at that state.',math:String.raw`\tau_i=a_i(s)\ddot s+b_i(s,\dot s),\qquad \tau_i^-\le a_i\ddot s+b_i\le\tau_i^+`},
        {text:'For a positive coefficient divide the two residual limits by aᵢ. For a negative coefficient reverse their order. When aᵢ is zero, the known term must already lie within bounds. Intersect the intervals from every joint and any other restrictions. For a constant load offset, check both signs of acceleration. If τ = 0.4q̈ − 1.2 N·m and the limit is ±2 N·m, then −2 ≤ q̈ ≤ 8 rad/s². A profile reaching equal positive and negative acceleration peaks must therefore stay at or below 2 rad/s² in magnitude. The upper limit alone would allow four times as much.'},
        {text:'An empty interval rules out that combination of position and progress speed. A nonempty interval at one point is a local result. A complete timing law must also reach later speeds, brake to the final condition and respect speed-dependent motor limits.'},
      ]},
  ],
  worked:[
    {title:'Choose a duration for one axis',prompt:'A joint moves through 1.2 rad by a straight joint interpolation and a quintic time law. Joint rate and acceleration magnitude limits are 1.5 rad/s and 3 rad/s². What duration bounds arise?',
      steps:[
        {text:'The velocity requirement is T ≥ 1.875(1.2)/1.5 = 1.50 s.'},
        {text:'The acceleration requirement is T ≥ √[(10/√3)(1.2)/3] ≈ 1.520 s.'},
        {text:'Choose at least the larger bound and account for controller timing resolution. Predict the peak rate and acceleration for a 1.60 s move.',program:{source:String.raw`from math import sqrt
angle, T = 1.2, 1.6
v = 15*angle/(8*T)
a = 10*angle/(sqrt(3)*T*T)
print(round(v, 5), round(a, 4))`,output:'1.40625 2.7063',explain:'Speed scales inversely with time and acceleration with time squared. Both demands fit this duration.'}},
      ],check:'At 1.60 s both peaks should be under the limits. A check only at the midpoint would report zero acceleration and miss its governing locations.'},
    {title:'Find a local acceleration window',prompt:'Two joint torques in N·m at a known path state are τ₁ = 2s̈ + 4 and τ₂ = −s̈ + 1. Torque limits are ±8 and ±3 N·m respectively. Find the interval for s̈ in inverse seconds squared.',
      steps:[
        {text:'The first inequality gives −8 ≤ 2s̈ + 4 ≤ 8, or −6 ≤ s̈ ≤ 2.'},
        {text:'The second gives −3 ≤ −s̈ + 1 ≤ 3. Reversing signs when dividing yields −2 ≤ s̈ ≤ 4.'},
        {text:'The intersection is −2 through +2. The two ends are controlled by different joints.'},
      ],check:'Substituting +2 gives torques (8,−1) N·m. Substituting −2 gives (0,3) N·m, checking both boundaries.'},
    {
      title:"Can the arm still stop at its waypoint?",
      prompt:"A simulated rotary arm is moving at +0.800 rad/s with 0.250 rad of positive travel left to a required stop. Inertia is 0.800 kg·m². A cable applies a constant +0.600 N·m and the actuator can supply any torque from −1.40 to +1.40 N·m. With instantaneous torque changes and no other loads, can the arm stop without passing the waypoint? Find the greatest admissible approach speed here.",
      steps:[
        {text:"Take torques positive in the direction of approach. At maximum braking the cable still assists the motion. The net torque is −0.800 N·m and the angular acceleration is −1.00 rad/s²."},
        {text:"For an approach without reversal, full braking gives the smallest stopping angle. Compare it with the remaining path.",math:"\\Delta q_{\\rm stop}=\\frac{\\omega^2}{2|\\alpha_{\\min}|}=\\frac{0.800^2}{2}=0.320\\ \\mathrm{rad}"},
        {text:"The current state is already 0.070 rad short of braking room. Work backward from zero terminal speed to get the local upper speed boundary.",math:"\\omega_{\\rm entry}\\le\\sqrt{2(1.00)(0.250)}=\\sqrt{0.500}\\ \\mathrm{rad/s}"},
        {text:"This boundary is about 0.7071 rad/s. The path timing must reduce speed before the stated approach point. At rest a holding torque of −0.600 N·m is available."},
      ],
      check:"Initial kinetic energy is 0.256 J. Even maximum braking can remove only 0.200 J net before the waypoint. The missing 0.056 J explains why a feasible holding torque alone cannot establish a feasible arrival.",
    },
  ],
  practice:[
    {kind:'number',label:'Peak angular speed',unit:'rad/s',value:0.9375,abs:0.0005,slips:[
        {value:0.5,feedback:'This is the average speed. The endpoints have zero rate, so the middle must be faster.'},
      ],prompt:'A joint moves through 1.0 rad in 2 s using the quintic time law and straight joint interpolation. Find peak speed.',hint:'The peak is a fixed multiple of average angular speed for this law.',
      solution:[
        {text:'The peak progress speed is 15/(8 × 2) per second.'},
        {text:'Multiplying by 1 rad gives 0.9375 rad/s.'},
      ],check:'A cubic law would give a different peak and nonzero endpoint acceleration.'},
    {kind:'number',label:'Actual joint acceleration',unit:'rad/s²',value:0.64,abs:0.002,slips:[
        {value:0,feedback:'A constant progress rate gives zero joint acceleration only for a straight joint path or a special local cancellation.'},
      ],prompt:'A joint path is q(s) = 2s² rad. At s = 0.50 the progress speed is 0.40 per second and progress acceleration is zero. Find joint acceleration.',hint:'The path curvature term survives at constant progress rate.',
      solution:[
        {text:'The second progress derivative is 4 rad.'},
        {text:'Acceleration is 4(0.40²) = 0.64 rad/s².'},
      ],check:'At twice the progress speed this term would grow by a factor of four.'},
    {kind:'choice',correct:2,options:[
        {text:'Double the travel duration and keep the hold pose.',feedback:'This lowers motion-related demand but leaves the stationary moment unchanged.'},
        {text:'Use a smoother endpoint polynomial only.',feedback:'Smoothness cannot supply static support torque.'},
        {text:'Reduce the required holding torque by counterbalancing.',feedback:'A counterbalance can reduce the required holding torque. Check its effect throughout the motion.'},
      ],prompt:'At a mandatory stationary hold, gravity torque alone is 14 N·m while the sustained joint rating is 10 N·m. Which proposed change addresses the deficit in this model?',hint:'At a stationary hold both velocity and acceleration vanish.',
      solution:[
        {text:'The stationary demand is the gravity and any other sustained load contribution.'},
        {text:'The stated rating is exceeded by 4 N·m. A viable remedy changes that demand or the available sustained capacity.'},
      ],check:'After introducing a counterbalance, check the opposite poses and braking states for changed demands.'},
    {kind:'number',label:'Largest admissible path acceleration',unit:'s⁻²',value:3,abs:0.005,slips:[
        {value:-2,feedback:'This is the smallest admissible acceleration, attained at the upper torque bound.'},
      ],prompt:'At one fixed path state joint torque in N·m equals −2s̈ + 4. Allowed torque lies between −2 and +8 N·m. Find the largest permitted s̈ in inverse seconds squared.',hint:'As path acceleration increases the torque decreases. The lower torque bound sets the maximum acceleration.',
      solution:[
        {text:'Set −2s̈ + 4 = −2 at the largest acceleration.'},
        {text:'Solving gives s̈ = +3 s⁻². Any larger value would put torque below its lower limit.'},
      ],check:'The other endpoint is −2. Every intermediate value maps into the permitted torque range.'},
  ],
  assignment:{title:'Time a synchronized two-axis transfer',brief:'Two independent axes move along a straight joint path with changes (+1.0,−0.80) rad. Their speed magnitude limits are 1.50 and 1.0 rad/s. Under an illustrative constant-coefficient model, torques in N·m are τ₁ = 0.50q̈₁ + 2 and τ₂ = 0.30q̈₂ − 0.50. Magnitude limits are 3.5 and 1.1 N·m. Use one quintic progress law with no other loads.',
    deliverables:['Convert the torque screens to the tightest symmetric acceleration magnitudes relevant to this profile.','Determine the shortest allowable duration for this specific law. Round upward to a 0.01 s scheduling increment.','Compute peak speeds and torque ranges at the scheduled time. Explain whether this proves the global time optimum among all possible profiles.'],
    review:[
        {text:'The first torque inequality permits joint acceleration from −11 to +3 rad/s². The second permits −2 to about +5.333 rad/s². Since each profile reaches equal positive and negative acceleration magnitudes, the usable symmetric bounds are 3 and 2 rad/s².'},
        {text:'Speed requires at least 1.25 and 1.50 s. Acceleration requires at least about 1.387 and 1.520 s. The scheduled duration is 1.52 s because the unrounded governing bound is approximately 1.51967 s.'},
        {text:'At that duration peak speeds are about 1.234 and 0.987 rad/s. Peak acceleration magnitudes are about 2.499 and 1.999 rad/s². Torque ranges are approximately 0.751 to 3.249 and −1.100 to +0.100 N·m. At 1.52 s the minimum second-joint torque is about −1.0997406 N·m, leaving 0.0002594 N·m. At 1.51 s it would be about −1.10771 N·m, below the permitted minimum.'},
        {text:'The selected value minimizes duration among the specified scheduled quintic commands. A different time law could use asymmetric torque limits more fully. Check load uncertainty because the nominal torque reserve is very small.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, point-to-point trajectories',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/9-1-and-9-2-point-to-point-trajectories-part-1-of-2/',lookFor:'Distinguish a geometric path from a time-parameterized trajectory.'},
    {title:'Northwestern, Modern Robotics, time scaling of point-to-point motion',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/9-1-and-9-2-point-to-point-trajectories-part-2-of-2/',lookFor:'Compare endpoint constraints for alternative time scalings.'},
    {title:'Northwestern, Modern Robotics, time-optimal time scaling',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/9-4-time-optimal-time-scaling-part-1-of-3/',lookFor:'Translate state-dependent actuator bounds into limits on path acceleration.'},
  ],
} satisfies Week
