import figures from '../figures/dynamics/07'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Accelerations and moving frames',
  question:'An encoder sees a point of zero speed on a rotating wheel. Does that make it a valid fixed pivot for an acceleration calculation?',
  goals:['Compute acceleration differences on a planar rigid body.','Apply the transport theorem to a block moving in a translating and rotating slot.','Validate a linkage calculation against the second derivative of its position constraint.'],
  needs:['Planar rigid-body velocities','Time derivative of a rotating unit vector','Vector products and signs'],
  workshop:'02-02',
  sections:[
    {title:'Differentiate a rigid velocity field',steps:[
        {text:'For two fixed material points A and B, differentiate the velocity relation in an inertial frame. The angular velocity changes, and the separation vector also turns. Write r from A to B, with positive angular velocity and angular acceleration counterclockwise.',math:String.raw`\mathbf a_B=\mathbf a_A+\alpha\mathbf k\times\mathbf r-\omega^2\mathbf r`},
        {text:'The angular acceleration term is perpendicular to the line between the points. The second term in relative acceleration points toward A for either sign of angular velocity. The total acceleration of B includes the acceleration of A.'},
        {text:'A fixed pivot has zero velocity and zero acceleration. A point of instantaneous zero velocity has no such guarantee. For a wheel rolling without slip at steady speed along stationary level ground, the bottom rim point has zero velocity but an upward acceleration toward the wheel center.'},
      ]},
    {title:'Change the observer carefully',steps:[
        {text:'A vector written in rotating axes can change because its components change and because its basis rotates. For frame angular velocity Ω, the following transport identity takes a derivative in the inertial frame I from one measured in the rotating frame R.',math:String.raw`\left(\frac{d\mathbf b}{dt}\right)_I=\left(\frac{d\mathbf b}{dt}\right)_R+\boldsymbol\Omega\times\mathbf b`},
        {text:'Choose an origin A attached to the moving frame. For a particle at r from A with velocity vᵣ measured in that frame, its inertial velocity is the sum of origin translation, rotational transport and relative motion.',math:String.raw`\mathbf v=\mathbf v_A+\boldsymbol\Omega\times\mathbf r+\mathbf v_r`},
        {text:'Apply the transport identity to every changing vector again. The relative velocity contributes twice. Once it changes the lever arm of the frame rotation, and once its own direction turns with the frame.',math:String.raw`\begin{aligned}\mathbf a={}&\mathbf a_A+\dot{\boldsymbol\Omega}\times\mathbf r+\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)\\ &+2\boldsymbol\Omega\times\mathbf v_r+\mathbf a_r\end{aligned}`},
        {text:'The term with the factor two is Coriolis acceleration. If the particle is fixed to the frame, both relative derivatives vanish. If the frame translates without rotation, only origin and relative accelerations remain.'},
      ]},
    {title:'Build a calculation that can be checked',steps:[
        {text:'Identify the actual constrained point. An ideal pin common to two bodies has one absolute acceleration. A slider in a slot can have a relative acceleration along the slot and a relative velocity that creates a transverse Coriolis term. A curved slot can also have relative normal acceleration.'},
        {text:'Solve the velocity equations before the acceleration equations. Known angular speeds enter the quadratic centripetal terms. For known geometry the unknown angular accelerations then enter linearly.'},
        {text:'For an independent check, solve the position constraint at times t − h, t and t + h on the same branch. Use a centered second difference. Reduce h to see whether the estimate settles before roundoff dominates.',math:String.raw`a_x(t)\simeq\frac{x(t+h)-2x(t)+x(t-h)}{h^2}`},
      ]},
    {title:'Can two tracked marks reveal the direction of spin?',steps:[
      {text:'Two marks A and B on a rigid plate are tracked in one inertial frame. At one instant the offset from A to B is (0.12, 0.16) m. Subtract A’s acceleration from B’s to get (−2.68, −4.24) m/s². Take counterclockwise as positive.'},
      {text:'Dot the acceleration difference with the offset to remove the tangential term. Take their signed moment to remove the radial term.',
        math:'\\omega^2=-\\frac{\\mathbf r\\cdot\\Delta\\mathbf a}{r^2}=25\\ \\mathrm{s^{-2}},\\qquad \\alpha=\\frac{(\\mathbf r\\times\\Delta\\mathbf a)_z}{r^2}=-2\\ \\mathrm{rad/s^2}'},
      {text:'Either spin direction fits. A relative velocity reading would determine the sign. To test one candidate, rotate the offset through 5t − t² radians near t = 0.'},
      {text:'At h = 0.02 s and 0.01 s the horizontal estimates are −2.67915 and −2.67979 m/s². Halving the step roughly quarters the discrepancy.',
        math:'x(t)=0.12\\cos(5t-t^2)-0.16\\sin(5t-t^2),\\quad \\Delta a_x\\approx\\frac{x(h)-2x(0)+x(-h)}{h^2}'}
    ]},
  ],
  worked:[
    {title:'Check the lowest point of a wheel',prompt:'A wheel of radius 0.25 m rolls without slip at steady center speed 2 m/s to the right along a level track. Find the acceleration of the material point at the contact.',
      steps:[
        {text:'Angular velocity is −8 rad/s. The center acceleration and angular acceleration vanish.'},
        {text:'For r = (0, −0.25) m from the center, the relative acceleration is −64r. The result is (0, +16) m/s².'},
        {text:'The material point momentarily has zero speed. During the next instant a different point contacts the ground as the original point rises.'},
      ],check:'If the contact point were treated as a permanent pivot, the computed center acceleration would be nonzero, contradicting the specified steady translation.'},
    {title:'Track a tool on a rotating slide',prompt:'A straight slot points along +x at this instant. Its origin accelerates at (+1, −2) m/s². The slot turns at +3 rad/s with angular acceleration −2 rad/s². A tool 0.40 m along the slot slides outward at 0.50 m/s and accelerates outward at 0.20 m/s² relative to the slot. Find absolute acceleration.',
      steps:[
        {text:'Along x, add the origin contribution, centripetal term and relative acceleration. The sum is 1 − 3²(0.40) + 0.20 = −2.40 m/s².'},
        {text:'Along y, add the origin term, angular acceleration term and Coriolis term. The sum is −2 − 2(0.40) + 2(3)(0.50) = +0.20 m/s².'},
        {text:'The small positive transverse result comes from cancellation of larger contributions. Omitting the relative-velocity term would reverse its sign.'},
      ],check:'Holding the tool fixed at that instant with zero relative derivatives would remove 0.20 m/s² in x and 3.0 m/s² in y.'},
    {
      title:"A circular guide that turns under its slider",
      prompt:"A level table rotates steadily at 4 rad/s counterclockwise about a fixed point O. A circular channel of radius 0.20 m has its center C fixed on the table 0.30 m from O. A slider circulates clockwise in the channel at a steady 0.80 m/s relative to the table. At this instant C is on the +x axis and the slider is 0.20 m in +y from C. Find the absolute acceleration. Show where the relative normal acceleration enters.",
      steps:[
        {text:"Use rotating axes based at O and aligned now with the fixed axes. Relative to the table the slider moves right. Its constant relative speed still requires acceleration toward C.",math:"\\mathbf r=(0.30,0.20)\\ \\mathrm m,\\quad \\mathbf v_r=(0.80,0)\\ \\mathrm{m/s},\\quad \\mathbf a_r=(0,-3.20)\\ \\mathrm{m/s^2}"},
        {text:"The table contributes a centripetal term about O. The velocity relative to the table gives a Coriolis term pointing along +y. Both expressions below are in m/s².",math:"-\\omega^2\\mathbf r=(-4.80,-3.20),\\qquad 2\\boldsymbol\\omega\\times\\mathbf v_r=(0,6.40)"},
        {text:"There is no angular acceleration or origin acceleration. The three y contributions cancel exactly. Dropping the channel curvature term would leave a spurious +y component.",math:"\\mathbf a=(-4.80,-3.20)+(0,6.40)+(0,-3.20)=(-4.80,0)\\ \\mathrm{m/s^2}"},
      ],
      check:"The angular speed around C relative to the table is −0.80/0.20 = −4 rad/s. In fixed axes the vector from C to the slider keeps the same orientation and length. The slider therefore has the acceleration of C alone, 4²(0.30) = 4.80 m/s² toward O.",
    },
  ],
  practice:[
    {kind:'number',label:'Horizontal acceleration',unit:'m/s²',value:-6.4,abs:0.005,slips:[
        {value:1.2,feedback:'This is the vertical component from angular acceleration. The horizontal term points inward.'},
      ],prompt:'A rod rotates at +4 rad/s about a fixed pin. At this instant a marker lies 0.40 m to the right of the pin. Angular acceleration is +3 rad/s². Find the horizontal component of marker acceleration.',hint:'The angular acceleration term is perpendicular to the current radius.',
      solution:[
        {text:'The radius is horizontal so only −ω²r contributes horizontally.'},
        {text:'The horizontal component is −16(0.40) = −6.4 m/s².'},
      ],check:'Reversing the angular speed alone would leave this component unchanged.'},
    {kind:'number',label:'Coriolis component',unit:'m/s²',value:-3.6,abs:0.005,slips:[
        {value:-1.8,feedback:'Both the changing lever arm and the rotation of the relative velocity contribute.'},
      ],prompt:'At this instant a radial slot points right and turns at +6 rad/s. A block slides inward at relative speed 0.30 m/s. Find the upward component of Coriolis acceleration.',hint:'Cross the positive z rotation vector with the negative x relative velocity, then include the factor two.',
      solution:[
        {text:'Take counterclockwise as positive. The velocity relative to the slot points left. Rotating that vector a quarter turn counterclockwise gives the direction of 2ω × vᵣ, which is down. Its magnitude is 2(6)(0.30) m/s².'},
        {text:'With upward positive the requested component is −3.60 m/s².'},
      ],check:'An outward slide would give the opposite sign.'},
    {kind:'choice',correct:1,options:[
        {text:'The plate has constant angular speed.',feedback:'A point on a rolling wheel can have zero speed and nonzero acceleration at constant angular speed.'},
        {text:'A stationary pin fixes that point.',feedback:'A fixed material point has constant position, so both derivatives vanish.'},
        {text:'The instantaneous center lies inside the plate.',feedback:'The location inside the material says nothing about the acceleration of the current center point.'},
      ],prompt:'At the instant observed, a material point of a rigid plate has zero speed. Which additional fact guarantees its acceleration also vanishes then?',hint:'Look for a constraint that fixes position throughout a time interval.',
      solution:[
        {text:'Zero velocity is a first derivative condition only.'},
        {text:'A stationary pivot prescribes the position as a constant function of time. Its second derivative is also zero.'},
      ],check:'A translating pivot would require its own acceleration in the reference term.'},
    {kind:'number',label:'Angular acceleration',unit:'rad/s²',value:8,abs:0.01,slips:[
        {value:2,feedback:'This cancels the vertical acceleration of A alone. Also include the vertical part of −ω²r.'},
      ],prompt:'A link has r from A to B equal to (0.30, 0.20) m. At this instant ω = −3 rad/s and the acceleration of A is (+2, −0.60) m/s². B moves in a fixed horizontal straight guide. Find signed counterclockwise angular acceleration.',hint:'Set the vertical acceleration at B to zero. Include both angular and centripetal terms.',
      solution:[
        {text:'The vertical condition is 0 = −0.60 + 0.30α − 9(0.20).'},
        {text:'Thus α = 2.40/0.30 = +8.0 rad/s².'},
      ],check:'The guide still permits a nonzero horizontal acceleration of B.'},
  ],
  assignment:{title:'Audit a slider-crank acceleration record',brief:'A crank turning steadily at +8 rad/s about the origin reaches A = (0.060, 0.080) m. The next link connects A to B = (0.360, 0) m in a horizontal guide. The link stays on the branch with B to the right of A. A sensor reports a horizontal acceleration of −4.61 m/s² at B, with rightward positive. Treat the mechanism as rigid and backlash-free.',
    deliverables:['Recover the signed coupler angular velocity, pin acceleration at A and coupler angular acceleration. Take counterclockwise as positive.','Calculate the signed acceleration at B and determine which missing term could explain the report.','Check independently by writing B position as a function of crank angle and taking a centered second difference for two successively smaller time steps.'],
    review:[
        {text:'The velocity at A is (−0.64, 0.48) m/s. The guide fixes the vertical component at B to zero, giving coupler ω = −1.60 rad/s. Acceleration at A is −64 times its radius, or (−3.84, −5.12) m/s².'},
        {text:'The vertical acceleration condition is 0 = −5.12 + 0.300α + 0.080(1.60²). Thus α = +16.384 rad/s². The horizontal acceleration is −3.84 + 0.080α − 0.300(1.60²) = −3.29728 m/s².'},
        {text:'Omitting the angular acceleration contribution gives −4.608 m/s², close to the reported value. This agreement suggests a possible error but cannot establish its cause.'},
        {text:'Use θ = atan2(0.08, 0.06) + 8t. The link length squared is 0.0964 m². At t = 0 the centered difference gives −3.29726775 m/s² with h = 0.001 s and −3.29727694 m/s² with h = 0.0005 s. Halving h reduces the discrepancy from the analytic value by about four, consistent with second-order truncation error.',math:String.raw`x_B=0.10\cos\theta+\sqrt{0.0964-0.0100\sin^2\theta}`},
      ]},
  readings:[
    {title:'MIT 16.07, rotating axes',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec08/',lookFor:'Derive the two appearances of the relative velocity when differentiating in rotating axes.'},
    {title:'MIT 2.003SC, velocity, acceleration and rotational motion',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/velocity-acceleration-and-rotational-motion/',lookFor:'Compare the acceleration of a fixed pivot with the acceleration at a rolling contact.'},
    {title:'MIT 16.07, translating axes',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec07/',lookFor:'Check the limiting form for axes that translate without rotating.'},
  ],
} satisfies Week
