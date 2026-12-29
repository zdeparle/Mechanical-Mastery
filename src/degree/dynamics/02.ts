import figures from '../figures/dynamics/02'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Curvature, speed and contact forces',
  question:'A carriage follows a curved track. How much normal force is left for the guide when the motor increases speed?',
  goals:['Resolve acceleration into speed change and direction change along an arbitrary path.','Calculate a normal reaction by projecting actual forces toward the curvature center.','Find the boundary between a valid contact solution and a free trajectory.'],
  needs:['Position constraints and chain rule','Free-body diagrams in an inertial frame','Orthogonal projections'],
  workshop:'03-03',
  sections:[
    {title:'Use distance measured along the path',steps:[
        {text:'Let s increase in the direction of motion through the interval being studied. Write speed as v = ds/dt and the unit tangent as t. A short arc ds on a smooth curve turns the tangent through an angle ds/ρ, where ρ is the local radius of curvature. The unit normal n points toward the local center of curvature.'},
        {text:'Differentiate velocity. The change in speed contributes dv/dt along the unit tangent. The tangent turns by 1/ρ radians per unit distance, or v/ρ radians per second. Multiplying that turning rate by the current speed gives an inward component v²/ρ. On a smooth interval traversed in one direction the chain rule also converts speed change in time to a derivative along the track.',math:String.raw`\mathbf a=\dot v\,\mathbf t+\frac{v^2}{\rho}\mathbf n,\qquad \dot v=v\frac{dv}{ds}=\frac12\frac{d(v^2)}{ds}`},
        {text:'If the particle reverses, define the tangent of motion again on the next interval or use a fixed signed path coordinate. Exactly at rest the normal term vanishes. At an inflection the curvature tends to zero and the inward direction can change sides.'},
      ]},
    {title:'Compute curvature from the available record',steps:[
        {text:'For a graph y = f(x), the tangent angle ψ satisfies tan ψ = f′. Differentiate that relation and divide by the distance factor ds/dx for motion with increasing x. The magnitude of dψ/ds is the curvature.',math:String.raw`\frac{1}{\rho}=\frac{|f''|}{[1+(f')^2]^{3/2}},\qquad v=|\dot x|\sqrt{1+(f')^2}`},
        {text:'The sign of f″ determines which side of the curve contains the local center. At a horizontal crest with negative second derivative the center lies below. At a horizontal valley with positive second derivative it lies above. A flat point with zero curvature has no finite center there. The normal acceleration is inward in either case.'},
        {text:'If an encoder gives v² as a function of distance, its local slope gives twice the tangential acceleration. Curvature still has to come from the geometry or a direction record. Scalar speed alone cannot give the direction change.'},
      ]},
    {title:'Test a contact assumption',steps:[
        {text:'Draw weight, contact, actuator and any other physical forces. Resolve their vector sum into the tangent and inward normal. The required inward resultant comes from these forces.',math:String.raw`\sum F_t=m\dot v,\qquad \sum F_n=m\frac{v^2}{\rho}`},
        {text:'At a crest with a carriage riding on top of a track, weight points inward and the track pushes outward. With no other normal forces, mg − N = mv²/ρ. A negative answer for N means the assumed surface would have to pull.'},
        {text:'A one-sided track permits contact while N is nonnegative. At a limiting zero, inspect what the motion would require next. A captive slot can transfer contact to the opposite face, with different assumptions about clearance and impact.'},
      ]},
    {title:'Can a brake be working while the carriage speeds up?',steps:[
      {text:'A 10 kg carriage descends a smooth trough. Use right and up as positive. The downhill unit tangent is (0.8, −0.6) and the inward normal is (0.6, 0.8). Speed is 4 m/s on a 4 m radius and must increase at 2 m/s². Take g = 9.8 m/s².'},
      {text:'Project the 98 N weight onto each direction before solving for the tangential drive F and the support N. Gravity helps the descent and pulls away from the center.',
        math:'W_t=58.8\\ \\mathrm N,\\qquad W_n=-78.4\\ \\mathrm N'},
      {text:'The track can push inward. The drive must absorb part of the downhill pull to keep the acceleration as small as specified.',
        math:'\\begin{aligned}F&=10(2)-58.8=-38.8\\ \\mathrm N\\\\N&=10(4^2/4)+78.4=118.4\\ \\mathrm N\\end{aligned}'},
      {text:'Recombine the three forces in fixed axes. The net is 40 N right and 20 N up. Its upward component turns the descending carriage toward the bottom of the trough.'}
    ]},
  ],
  worked:[
    {title:'Process a speed profile',prompt:'A 3 kg package travels through a horizontal guide of radius 2 m. Along the path its prescribed speed obeys v² = 4 + 6s in SI units. At s = 2 m find both acceleration components and the horizontal force magnitude.',
      steps:[
        {text:'The speed there is 4 m/s. Half the slope of v² gives a tangential acceleration of 3 m/s².'},
        {text:'Inward acceleration is 16/2 = 8 m/s². A drive and guide must together supply 9 N tangential and 24 N inward.'},
        {text:'The resultant is √(9² + 24²) = 25.63 N. Assume weight is balanced separately by a horizontal bed.'},
      ],check:'The guide force alone could change direction but could not generate the specified increase in speed if it acted exactly normal to the trajectory.'},
    {title:'Pass over a convex crown',prompt:'A 12 kg trolley rides the top of a circular crest of radius 5 m at 6 m/s. With g = 9.81 m/s² and purely tangential drive, find the normal reaction and limiting speed at the crest.',
      steps:[
        {text:'Take downward positive at the top. The inward resultant must be 12(36/5) = 86.4 N.'},
        {text:'Weight is 117.72 N, leaving 31.32 N of upward track force. At zero reaction, v = √(gρ) = 7.004 m/s.'},
        {text:'A command of 8 m/s would call for a negative upward force. The trolley would need a different restraint to follow that curve there.'},
      ],check:'At zero speed the contact formula gives the full weight. Increasing speed reduces the reaction for this orientation.'},
    {
      title:"A guide force that changes sides",
      prompt:"An 8 kg carrier follows a level S bend at constant speed 4 m/s. Along the direction of travel, arc coordinate s runs from −2 to +2 m. The signed curvature is (0.025 m⁻²)s, positive for a left turn. The guide supplies the entire horizontal force, normal to the path. Can one smooth wall on the right maintain contact throughout? For an ideal two-sided guide, find the peak force magnitude and how fast the signed normal force changes as the carrier passes s = 0.",
      steps:[
        {text:"Define the positive normal to point left throughout. It stays well defined at the straight instant. With constant speed the only horizontal acceleration is the rate at which the velocity turns.",math:"a_L=v\\dot\\theta=v^2\\frac{d\\theta}{ds}=v^2\\kappa(s)"},
        {text:"Insert the signed curvature, with s in meters. A right wall pushes left. It cannot supply the entry force of −6.4 N. At the exit it can supply +6.4 N. The peak magnitude is 6.4 N.",math:"F_L=8(4)^2(0.025)s=3.2s\\quad(\\mathrm N)"},
        {text:"The signed force passes through zero while s continues to increase. The rate follows from the spatial gradient times the path speed.",math:"\\dot F_L=(3.2\\ \\mathrm{N/m})(4\\ \\mathrm{m/s})=12.8\\ \\mathrm{N/s}"},
      ],
      check:"Integrating signed curvature over this symmetric interval gives zero heading change. The entry and exit velocities coincide. Any wall that could only turn the path left throughout would contradict the required reversal of curvature.",
    },
  ],
  practice:[
    {kind:'number',label:'Normal acceleration',unit:'m/s²',value:4.5,abs:0.002,slips:[
        {value:2,feedback:'This is the magnitude of the tangential deceleration. Direction change requires a separate term.'},
      ],prompt:'At one point on a curve of radius 8.0 m the speed is 6.0 m/s and falling at 2.0 m/s². Find the inward normal component of acceleration.',hint:'The inward component depends on the instantaneous speed and curvature.',
      solution:[
        {text:'Compute v²/ρ using the local radius.'},
        {text:'The result is 36/8 = 4.50 m/s² inward.'},
      ],check:'The full acceleration magnitude would exceed 4.50 m/s² because a tangential component also exists.'},
    {kind:'number',label:'Tangential acceleration',unit:'m/s²',value:-3,abs:0.002,slips:[
        {value:-6,feedback:'The slope of v² with respect to s equals twice the tangential acceleration.'},
      ],prompt:'A speed profile in SI units is v² = 100 − 6s for 0 ≤ s ≤ 10 m. Find signed tangential acceleration at s = 4 m along the direction of increasing s.',hint:'Differentiate the squared speed with respect to distance along the track.',
      solution:[
        {text:'Differentiate to get d(v²)/ds = −6 m/s².'},
        {text:'Half gives −3.00 m/s² throughout this interval.'},
      ],check:'The velocity magnitude remains positive across the stated interval, so no reversal needs to be handled.'},
    {kind:'choice',correct:2,options:[
        {text:'Multiply speed by 2.',feedback:'This multiplies the required force by four before the larger radius cuts it in half.'},
        {text:'Keep the original speed.',feedback:'The direction turns more slowly on the larger curve at the same speed.'},
        {text:'Multiply speed by √2.',feedback:'The squared speed and radius then grow by the same factor.'},
      ],prompt:'A package travels at constant speed around a horizontal bend. Which change lets it follow twice the radius with exactly the same normal force from a smooth vertical sidewall? The sidewall provides the entire horizontal normal force.',hint:'Hold the ratio of speed squared to radius constant at fixed mass.',
      solution:[
        {text:'Equate mv₁²/ρ₁ and mv₂²/ρ₂.'},
        {text:'With ρ₂ = 2ρ₁ the positive speed is v₂ = √2 v₁.'},
      ],check:'The result presumes the wall remains in contact and no other force contributes inward.'},
    {kind:'number',label:'Upward reaction',unit:'N',value:138.1,abs:0.1,slips:[
        {value:58.1,feedback:'That sign describes a crest. Here the reaction and inward acceleration point upward.'},
      ],prompt:'At the bottom of a smooth valley of radius 4 m, a 10 kg sled travels at 4 m/s. With g = 9.81 m/s² and no other vertical forces, find the upward reaction.',hint:'At the valley bottom the inward direction is upward. The reaction must first balance weight.',
      solution:[
        {text:'Use N − mg = mv²/ρ.'},
        {text:'Adding 40.0 N to the weight of 98.1 N gives 138.1 N.'},
      ],check:'An upward acceleration requires more support force than the static value.'},
  ],
  assignment:{title:'Program a parabolic transfer track',brief:'A 5.0 kg point carriage rides above a smooth track y = 1 − 0.10x² with x and y in meters and y upward. A reversible drive acts tangentially. It commands constant horizontal velocity +6 m/s through −2 ≤ x ≤ 2 m. Use g = 9.81 m/s². A single surface supports the carriage from below.',
    deliverables:['Differentiate the path to find velocity and acceleration in fixed axes. Verify the inward component using curvature.','Calculate the normal reaction and signed drive force along increasing x at x = 0 and x = 2 m. Explain any braking.','Identify the highest horizontal speed consistent with nonnegative reaction throughout. A designer proposes 7.5 m/s. Explain the consequence.'],
    review:[
        {text:'The velocity is (6, −1.2x) m/s. Acceleration is (0, −7.2) m/s². With h = √(1 + 0.04x²), speed is 6h and curvature is 0.20/h³, so the inward component is 7.2/h.'},
        {text:'Subtracting gravity from required total force leaves an upward vector of magnitude 5(9.81 − 7.2) = 13.05 N. Project this vector along the upward track normal (0.2x, 1)/h and the forward tangent (1, −0.2x)/h. The upward contact normal points opposite the principal normal of this downward-curving path.',math:String.raw`N=\frac{13.05}{h},\qquad F_t=\frac{-0.2x(13.05)}{h}`},
        {text:'At x = 0 the reaction is 13.05 N and drive force vanishes. At x = 2 m they are about 12.12 N and −4.85 N. Gravity alone would add more tangential speed than the command allows on this descent.'},
        {text:'For horizontal speed u the reaction is 5(9.81 − 0.2u²)/h. The limiting speed is 7.004 m/s. At that speed the trajectory matches free flight throughout. With no vertical reaction or tangential drive, horizontal velocity stays constant and the required vertical acceleration is exactly −g. At 7.5 m/s the prescribed curve would require an additional downward restraint.'},
      ]},
  readings:[
    {title:'MIT 16.07, intrinsic coordinates',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec06/',lookFor:'Use the rotating tangent to account for the acceleration normal to a path.'},
    {title:'MIT 16.07, curvilinear motion in Cartesian coordinates',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec04/',lookFor:'Compare Cartesian acceleration with the result obtained from local curvature.'},
    {title:'MIT 2.003SC, free bodies and fictitious forces',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/free-body-diagrams-and-fictitious-forces/',lookFor:'Check how contact forces enter the inertial free body.'},
  ],
} satisfies Week
