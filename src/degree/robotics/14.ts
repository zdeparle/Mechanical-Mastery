import figures from '../figures/robotics/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Motion review for a transfer arm',
  question:'Two joint branches trace the same tool arc. Which one can carry the payload around a post without passing a singularity or exceeding a joint torque?',
  goals:['Connect an end-effector curve to continuous configuration branches.','Bound collision clearance and singularity margin between waypoints.','Verify dynamic torque over a timed motion and distinguish a failed bound from an actual violation.'],
  needs:['Planar inverse kinematics and singularities','Rotating coordinate frames','Point-mass dynamics and quintic timing'],
  workshop:'07-01',
  sections:[
    {title:'Start with one auditable transfer',steps:[
        {text:'Specify the path in a base frame, the required orientation freedom and the full geometry of moving bodies. A round part with no heading constraint gives a two-coordinate planar task. A keyed part or a protruding tool would change the admissible configurations and collision model.'},
        {text:'For a two-link arm, a constant distance from shoulder to tip fixes the cosine of the relative elbow angle. An interior radius generally permits two signed elbow angles. Along a continuous circular arc away from singularity, the chosen elbow angle can stay constant while the shoulder follows the change in tip bearing.'},
        {text:'For the constant-angle path, the absolute determinant of the planar position Jacobian stays fixed. Check actual joint rates too. A determinant threshold has units and depends on coordinate scaling. It cannot be transferred uncritically to a different robot or a different task map.'},
      ]},
    {title:'Test the unobserved parts of the motion',steps:[
        {text:'A fixed obstacle can be transformed into a frame rotating with the first link. For a constant elbow angle the entire bent arm then has stationary geometry. Project the transformed obstacle center onto each link segment and examine the smallest separation over the permitted shoulder angle interval.'},
        {text:'If the elbow is +90°, the first segment lies along local x and the second along local y at x = a. A lower bound on the obstacle’s local y can protect the first link. An upper bound on its local x below a can protect the second. Inflating the obstacle by link thickness and reserve gives a simple continuous check.'},
        {text:'Try a right-angled arm with elbow −90°, first length 0.34 m and shoulder θ between 0° and 45°. A post center at (0.18, −0.22) m in the base has these coordinates in the first-link frame.',math:String.raw`x'=0.18\cos\theta-0.22\sin\theta,\qquad y'=-0.18\sin\theta-0.22\cos\theta`},
        {text:'Throughout the interval x′ ≤ 0.18 m and y′ ≤ −0.22/√2 m. The first centerline is on y′ = 0 and the second on x′ = 0.34 m. Thus the closest centerline distance is at least the lesser of 0.22/√2 and 0.16 m. A combined post radius, link radius and reserve of 0.12 m fits without sampling the turn.'},
        {text:'Checking a tool arc alone would miss collisions involving the arm. If a bound is too loose, find the exact closest approach or subdivide and tighten the estimate. A wide conservative interval that includes zero is an unresolved test. It does not establish contact.'},
      ]},
    {title:'Bound effort at both joints',steps:[
        {text:'For the horizontal two-point-mass model, take q₁ = θ(t) and fix q₂ = +π/2. Neglect friction, rotor inertia and in-plane gravity. With point masses m₁ at the elbow and m₂ at the tool, inverse dynamics reduces to the following terms.',math:String.raw`\tau_1=[(m_1+m_2)a^2+m_2b^2]\ddot\theta,\qquad \tau_2=m_2b^2\ddot\theta+m_2ab\dot\theta^2`},
        {text:'A stationary elbow coordinate can require a holding torque because the payload is moving. Ideal elbow mechanical power is zero at zero elbow rate, but an actuator may still draw current and heat. Shoulder torque times shoulder rate should equal the derivative of kinetic energy for this lossless unloaded motion.'},
        {text:'Combining separate maxima gives a convenient sufficient bound on the second torque magnitude. Its terms generally peak at different instants. If the bound clears the rating, the nominal model passes. If it exceeds the rating, evaluate the actual time dependence before declaring failure. For a different path in a vertical plane, include gravity and any viscous drag. Under uniform time stretching by a factor k, inertia and quadratic velocity terms divide by k², linear viscous torque divides by k and gravity at the same pose stays fixed. Preserve each sign. A demand of 3 − 1.4 − 0.8 N·m from gravity, viscous torque and inertia becomes 3 − 0.7 − 0.2 = 2.1 N·m when duration doubles. Slowing down can raise the total.',math:String.raw`|\tau_2|\le m_2 b^2\max|\ddot\theta|+m_2ab\max|\dot\theta|^2`},
      ]},
  ],
  worked:[
    {title:'Check a constant-elbow arc',prompt:'A horizontal arm has a = 0.30 m and b = 0.40 m. Its elbow is +90° while the shoulder moves from 0° to +45°. Find the tip radius, endpoint and signed determinant.',
      steps:[
        {text:'At shoulder zero the tool lies at (0.30,0.40) m and has radius 0.50 m. The entire bent arm rotates rigidly through the shoulder angle.'},
        {text:'Rotating the vector by 45° gives terminal point (−0.10/√2,0.70/√2) m, approximately (−0.07071,0.49497) m.'},
        {text:'The determinant remains 0.30(0.40) sin 90° = 0.12 m² per rad². The arc does not intersect a position singularity.'},
      ],check:'The radius calculated from the terminal point is still 0.50 m. A straight chord joining endpoints would instead change the tip radius.'},
    {title:'Separate the elbow contributions',prompt:'Use the horizontal two-point-mass arm model with a = 0.30 m, b = 0.40 m and m₂ = 2 kg. The shoulder speed is +1.5 rad/s and its acceleration is −2 rad/s². Hold the relative elbow angle at +90°. Ignoring friction and motor inertia, find the signed torque needed at the elbow.',
      steps:[
        {text:'The angular acceleration term at the elbow is 2(0.40²)(−2) = −0.64 N·m.'},
        {text:'The speed term is 2(0.30)(0.40)(1.5²) = +0.54 N·m. Total elbow torque is −0.10 N·m.'},
        {text:'Predict how the torque changes with acceleration sign at the same positive speed.',program:{source:String.raw`def elbow(alpha):
    return 2*0.4**2*alpha + 2*0.3*0.4*1.5**2
print(round(elbow(-2), 2), round(elbow(2), 2))`,output:'-0.1 1.18',explain:'The acceleration term reverses, and the velocity term retains its positive sign.'}},
      ],check:'The sum of magnitudes, 1.18 N·m, bounds both cases and is exact for only the positive acceleration in this pair.'},
    {
      title:"A torque bound that rejects a feasible transfer",
      prompt:"A horizontal two-link arm has lengths 0.300 and 0.200 m and point masses of 1.00 kg at the elbow and 2.00 kg at the tip. Hold the elbow at +90° and command shoulder angle θ = 1 − cos(2t) rad for 0 ≤ t ≤ π/2 s. Torque magnitude limits are 1.50 and 0.550 N·m respectively. Ignore link masses, friction, rotors and other loads. Can both joints track this transfer under the torque limits?",
      steps:[
        {text:"The shoulder inertia is 0.350 kg·m². Its peak acceleration is 4 rad/s², so the shoulder needs at most 1.40 N·m. At a right-angle elbow the holding torque has both acceleration and speed terms.",math:"\\tau_2=m_2b^2\\ddot\\theta+m_2ab\\dot\\theta^2=0.320\\cos(2t)+0.480\\sin^2(2t)\\quad(\\mathrm{N\\,m})"},
        {text:"Adding the separate peak magnitudes gives 0.800 N·m. That estimate loses the timing of the two peaks. Set u = cos(2t), which sweeps from +1 to −1.",math:"\\tau_2=0.480+0.320u-0.480u^2"},
        {text:"The quadratic peaks at u = 1/3 with about 0.5333 N·m. The endpoint torques are +0.320 and −0.320 N·m. The largest magnitude fits the elbow limit, so both torque checks pass."},
      ],
      check:"At maximum shoulder speed the elbow torque is 0.480 N·m. At maximum acceleration the speed is zero. Testing only those events would underestimate the true peak, while adding their separate magnitudes would overestimate it.",
    },
  ],
  practice:[
    {kind:'number',label:'Constant endpoint radius',unit:'m',value:0.65,abs:0.001,slips:[
        {value:0.85,feedback:'Adding lengths assumes the links are collinear in extension.'},
      ],prompt:'A horizontal arm of lengths 0.60 and 0.25 m holds the elbow at 90° and rotates its shoulder. Find the fixed tip radius about the shoulder.',hint:'The two link vectors are perpendicular throughout the move.',
      solution:[
        {text:'The squared tip distance is 0.60² + 0.25² because the cosine term vanishes.'},
        {text:'The radius is √0.4225 = 0.650 m.'},
      ],check:'The radius lies strictly between the folded and extended limits of 0.35 and 0.85 m.'},
    {kind:'choice',correct:1,options:[
        {text:'The 1.8 N·m bound establishes a violation.',feedback:'The separate maxima may never occur together and may oppose one another.'},
        {text:'The available bounds leave the peak unresolved.',feedback:'The bound permits a pass or a failure between samples. Tighten it or locate extrema of the combined torque.'},
        {text:'The 1.5 N·m sample ceiling establishes compliance.',feedback:'Values between samples can exceed a limit unless a variation bound controls them.'},
      ],prompt:'A conservative sum of separate torque-term maxima is 1.8 N·m, while the limit is 1.6 N·m. No time sample has exceeded 1.5 N·m. What conclusion is supported?',hint:'Separate an upper bound from a verified maximum of the signed torque.',
      solution:[
        {text:'Find stationary points and endpoints of the actual combined torque, or bound the variation over time intervals.'},
        {text:'Check both positive and negative extrema and compare with ratings at the simultaneous speed.'},
      ],check:'An observed violation is definitive for that model. A failed sufficient bound is a reason to investigate.'},
    {kind:'number',label:'Elbow torque at constant speed',unit:'N·m',value:0.48,abs:0.002,slips:[
        {value:0,feedback:'The elbow has zero velocity, yet its reaction torque can be nonzero.'},
      ],prompt:'An arm moves in a horizontal plane with a = 0.4 m, b = 0.3 m, m₂ = 1 kg and fixed q₂ = +90°. Shoulder speed is 2 rad/s and shoulder acceleration is zero. Find signed elbow torque in the stated model.',hint:'The centripetal acceleration of the offset mass still requires an elbow moment.',
      solution:[
        {text:'The acceleration term is zero. The remaining contribution is m₂ab times squared shoulder speed.'},
        {text:'The torque is 1(0.4)(0.3)(2²) = 0.48 N·m.'},
      ],check:'Its instantaneous mechanical power is zero because the relative elbow speed is zero.'},
    {kind:'number',label:'New peak dynamic torque',unit:'N·m',value:1.6,abs:0.002,slips:[
        {value:2.4,feedback:'This uses inverse-time scaling for a rate. The torque contains acceleration and squared speed.'},
      ],prompt:'The duration of a fixed geometric motion is increased from 1.0 to 1.5 s with the same normalized time law. The previous peak dynamic torque was 3.6 N·m, consisting only of inertia and squared-speed terms. Find the new peak.',hint:'Both types of terms scale with the inverse square of duration.',
      solution:[
        {text:'The time scale increases by a factor of 1.5.'},
        {text:'The new peak is 3.6/1.5² = 1.60 N·m.'},
      ],check:'A gravitational hold term would remain unchanged and would have to be included separately.'},
  ],
  assignment:{title:'Review a transfer between two stations',brief:'A planar arm with links a = 0.40 and b = 0.30 m operates horizontally. The tool target is the vector (0.40,0.30) m rotated through θ from −30° to +30° about the base. Tool heading is free. Model each link as its centerline segment with a 0.015 m radius capsule around it. The elbow center lies on both links. The tool and payload fit inside the end capsule. A fixed post of radius 0.040 m is centered at (0.112,0.384) m. Require 0.020 m extra clearance. Shoulder travel is ±120° and elbow travel ±140°. Require |det J| ≥ 0.050 m² per rad². Use m₁ = 1 kg and m₂ = 2 kg, with the simplified dynamics above. Move θ with a rest-to-rest quintic law. Joint speed limits are 1.5 rad/s each and torque magnitude limits are 2.0 and 0.95 N·m. Candidate times are 1.2, 1.5 and 1.9 s.',
    deliverables:['Derive both elbow branches and test joint travel and determinant throughout. Check the elbow position of the negative branch at θ = 0.','For the positive branch, transform the post by rotation −θ. Prove continuous clearance of both links using bounds on the transformed coordinates.','Choose the shortest listed time established feasible by the model. Repeat at m₂ = 3 kg and give an independent verification plan before any hardware transfer.'],
    review:[
        {text:'Radius is 0.50 m. The branches have q₂ = +90° with q₁ = θ or q₂ = −90° with q₁ ≈ θ + 73.7398°. Both obey travel limits and |det J| = 0.12. At θ = 0 the second branch places its elbow exactly at (0.112,0.384) m, so it collides.'},
        {text:'On the positive branch the post rotates into link coordinates x′ = 0.112 cos θ + 0.384 sin θ and y′ = −0.112 sin θ + 0.384 cos θ. Its maximum x′ is about 0.2890 m and minimum y′ about 0.2766 m, both at +30°. Throughout the arc, cos θ ≥ √3/2 and sin θ ≤ 1/2. These give y′ ≥ 0.384√3/2 − 0.112/2, with equality at +30°. Since dx′/dθ = y′ is positive everywhere, x′ also attains its maximum at that endpoint. The first link lies on y′ = 0 and the second on x′ = 0.40. The respective distance bounds 0.2766 and 0.1110 m exceed the required 0.075 m centerline gap.'},
        {text:'The shoulder moves π/3 rad. Its peak speed is 5π/(8T) and peak acceleration magnitude is 10π/(3√3 T²). The inertia coefficient for shoulder torque is 0.66 kg·m² at 2 kg tip mass and 0.91 kg·m² at 3 kg. At 1.2 s peak speed is 1.636 rad/s and peak shoulder torque about 2.771 N·m. Both exceed their limits. At 1.5 s peak speed and acceleration are 1.309 rad/s and 2.687 rad/s². Peak shoulder torque is 1.7735 N·m and the elbow torque bound is 0.895 N·m. Select 1.5 s for the original load.'},
        {text:'At 3 kg the 1.5 s shoulder peak reaches 2.445 N·m and fails. At 1.9 s speed is 1.033 rad/s, shoulder peak 1.524 N·m and elbow bound 0.837 N·m. Select 1.9 s for 3 kg. For an independent check, reconstruct both point accelerations in base coordinates, take moments of the inertia forces about the joints with a consistent sign convention and compare the resulting drive torques over time. Recheck mass distribution, gearing, control error, physical envelopes, calibration and interruption response in the simulated study. Any physical use requires a separate qualified review.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, inverse kinematics of open chains',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/inverse-kinematics-of-open-chains/',lookFor:'Compare different joint configurations reaching one tool pose.'},
    {title:'Northwestern, Modern Robotics, configuration-space obstacles',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/10-2-c-space-obstacles/',lookFor:'Check how a collision involving a link restricts admissible configurations.'},
    {title:'Northwestern, Modern Robotics, Newton–Euler inverse dynamics',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/8-3-newton-euler-inverse-dynamics/',lookFor:'Follow the transmission of inertial demands back to both joints.'},
    {title:'Northwestern, Modern Robotics, time-optimal time scaling',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/9-4-time-optimal-time-scaling-part-1-of-3/',lookFor:'Compare path-dependent actuator limits with a chosen timing rule.'},
  ],
} satisfies Week
