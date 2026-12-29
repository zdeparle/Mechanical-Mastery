import figures from '../figures/robotics/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Jacobians, rates and singularities',
  question:'Why does a modest horizontal tool speed demand rapidly increasing elbow speed near an extended pose?',
  goals:['Construct a translational Jacobian by geometry and differentiation.','Distinguish a singular pose from a full-rank pose limited by joint speed.','Use singular values and actual actuator bounds to assess directional capability.'],
  needs:['Planar forward kinematics','Matrix rank and determinants','Radians and time derivatives'],
  workshop:'07-01',
  sections:[
    {title:'Interpret one column physically',steps:[
        {text:'For a task point p(q), the Jacobian J contains the derivatives of the task coordinates with respect to each joint variable. Multiplying by joint rates gives instantaneous task velocity. Angles used in these derivatives are in radians.'},
        {text:'Set one joint rate equal to one and the others to zero. A revolute axis with unit direction zᵢ through point oᵢ contributes the tangential velocity zᵢ × (p − oᵢ). A prismatic axis contributes its unit translation direction. Express all columns in the same frame at the same point.'},
        {text:'For the two-revolute planar position task use s₁₂ for sin(q₁ + q₂) and c₁₂ for the corresponding cosine. The first column can also be written (−y,x) because the base joint rotates the entire chain.',math:String.raw`\begin{bmatrix}\dot x\\\dot y\end{bmatrix}=\begin{bmatrix}-a\sin q_1-bs_{12}&-bs_{12}\\a\cos q_1+bc_{12}&bc_{12}\end{bmatrix}\begin{bmatrix}\dot q_1\\\dot q_2\end{bmatrix}`},
        {text:'This matrix maps to the linear velocity of the specified endpoint. A full spatial screw Jacobian uses the spatial twist convention and its lower block can require a point shift to recover endpoint velocity.'},
      ]},
    {title:'Locate the lost direction',steps:[
        {text:'Expand the determinant along the first row. The two b² terms cancel, leaving ab[sin(q₁ + q₂) cos q₁ − cos(q₁ + q₂) sin q₁]. The sine difference reduces this to ab sin q₂. At collinear extension or folding the columns lie in one line. A velocity along the links is then unavailable to first order.',math:String.raw`\det J=ab\sin q_2`},
        {text:'A singularity is a loss of rank relative to the greatest rank achievable for the chosen map. A different task can have different singularities. At a singular pose some requests may have many solutions while others have none.'},
        {text:'Near a singularity a full-rank inverse exists but can amplify small task velocities into excessive joint rates. Verify the signs and magnitudes by multiplying J by the candidate rates. A solution with one exceeded actuator limit is infeasible for the stated timing.'},
      ]},
    {title:'Compare geometric and actuator limits',steps:[
        {text:'A singular value decomposition describes how J stretches orthogonal unit directions. For a full-row-rank task the smallest singular value gives the smallest principal semiaxis of the velocity ellipsoid produced by a unit ball of joint rates. The ratio of largest to smallest is a condition number.'},
        {text:'Choose scales before mixing metres with radians or prismatic and revolute joints. Geometry alone can obscure different actuator limits. Independent bounds on each joint rate define a box, whose image under J generally differs from a velocity ellipsoid.'},
        {text:'In a scaled pose suppose J maps two revolute rates to Cartesian velocity in m/s as shown. The columns are perpendicular with equal length √0.08 m/rad. A unit ball of joint rates maps to a disk of radius √0.08 m/s.',math:String.raw`J=\begin{bmatrix}0.2&0.2\\0.2&-0.2\end{bmatrix}`},
        {text:'Now use independent rate limits of 1 and 2 rad/s. Pure +x motion requires equal rates, so using (1, 1) attains 0.40 m/s. A request of 0.60 m/s would require (1.5, 1.5). Clipping only the first rate gives velocity (0.50, −0.10) m/s and changes the direction. Scaling both by two thirds preserves the line.'},
        {text:'For a square nonsingular map and a desired unit direction d, solve Jr = d. At task speed v ≥ 0 the joint rates are vr. Assuming symmetric rate limits, divide each joint limit by its own |rᵢ| and take the smallest resulting speed. A joint with rᵢ = 0 imposes no restriction here.',math:String.raw`v_{\max}=\min_{i:\,r_i\ne0}\frac{\dot q_{i,\max}}{|r_i|}`},
      ]},
  ],
  worked:[
    {title:'Recover the rates at a bent elbow',prompt:'Take links 0.40 and 0.30 m at q₁ = 0° and q₂ = 90°. Request task velocity (+0.06,+0.08) m/s. Find both joint rates.',
      steps:[
        {text:'The two rows of J are (−0.30,−0.30) and (0.40,0). The y request needs shoulder rate 0.08/0.40 = 0.20 rad/s.'},
        {text:'The x row requires the sum of rates to be −0.06/0.30 = −0.20 rad/s. The elbow rate is −0.40 rad/s.'},
        {text:'The first link turns positively while the absolute second-link heading decreases at 0.20 rad/s.'},
      ],check:'The shoulder contributes (−0.06,+0.08) m/s and the elbow contributes (+0.12,0) m/s. Adding them recovers the request.'},
    {title:'Verify one Jacobian column numerically',prompt:'For a = 0.40 m and b = 0.30 m, keep the shoulder at zero while changing q₂ around 90°. Estimate the endpoint velocity per unit elbow rate by a centered difference.',
      steps:[
        {text:'Holding q₁ fixed keeps the elbow position fixed. The endpoint traces a circle of radius 0.30 m around it.'},
        {text:'At q₂ = 90° the tangent points toward negative x. The analytical column is (−0.30,0) m per radian.'},
        {text:'Predict the printed derivative using the difference of endpoint x coordinates. The step h is in radians.',program:{source:String.raw`from math import cos, pi
def x(q2):
    return 0.4 + 0.3*cos(q2)
h = 0.001
q = pi/2
print(round((x(q+h)-x(q-h))/(2*h), 5))`,output:'-0.3',explain:'A positive elbow rotation near 90° decreases the x coordinate. The local derivative has magnitude 0.30 m per radian.'}},
      ],check:'The centered derivative should approach the analytical value as h decreases until subtractive roundoff starts to dominate.'},
    {
      title:"A velocity that fits for only an instant",
      prompt:"A planar arm starts fully extended along +x with lengths 0.400 and 0.300 m. A path calls for tip velocity (0,0.140) m/s at that instant. Could it continue straight upward at fixed x with smooth, finite joint rates and accelerations? Find the least inward acceleration compatible with the initial velocity. Both angles are relative revolute coordinates.",
      steps:[
        {text:"At full extension the tip can move transversely. Let u be shoulder rate and w be the absolute rate of the second link, the sum of the two joint rates.",math:"v_y=0.400u+0.300w=0.140"},
        {text:"Differentiate the two cosine terms of the x coordinate twice. At this pose the angular acceleration terms multiply zero. Each moving link contributes an inward radial term.",math:"-a_x=0.400u^2+0.300w^2"},
        {text:"For a fixed weighted average rate, the weighted mean square is smallest when both rates equal that average. Thus u = w = 0.200 rad/s gives the least inward acceleration.",math:"-a_x\\ge\\frac{(0.140)^2}{0.700}=0.0280\\ \\mathrm{m/s^2}"},
        {text:"A straight vertical continuation requires zero horizontal acceleration. The instantaneous velocity equation accepts the request, but the second derivative rules out the path."},
      ],
      check:"Holding the elbow straight and rotating the shoulder at 0.200 rad/s gives exactly the limiting centripetal acceleration. Any upward point at x = 0.700 m also lies outside the reach circle.",
    },
  ],
  practice:[
    {kind:'number',label:'Jacobian determinant',unit:'m²/rad²',value:0.06,abs:0.00005,slips:[
        {value:0.12,feedback:'This would be the determinant at a right-angle elbow.'},
      ],prompt:'An ideal planar position task uses lengths 0.40 and 0.30 m at q₁ = 70° and q₂ = 30°. Find the signed determinant in m² per rad².',hint:'A rigid rotation of the entire posture preserves oriented area in the plane.',
      solution:[
        {text:'The determinant depends on the relative angle q₂.'},
        {text:'Its value is 0.40(0.30) sin 30° = 0.060 in the requested units.'},
      ],check:'Changing q₂ to −30° reverses the determinant sign without changing its magnitude.'},
    {kind:'choice',correct:0,options:[
        {text:'A nonzero purely horizontal velocity.',feedback:'Both columns have zero horizontal component at this posture.'},
        {text:'A small vertical velocity.',feedback:'Either revolute joint can generate a tangential vertical contribution.'},
        {text:'Zero velocity with both joints stationary.',feedback:'Stationary joints always give zero velocity for this fixed-base kinematic map.'},
      ],prompt:'A fixed-base planar arm is fully extended horizontally in a vertical plane. Two revolute axes are normal to the plane. What velocity of the second link tip is impossible at first order?',hint:'Each column is perpendicular to a radius from its own joint to the endpoint.',
      solution:[
        {text:'At extension along x, each radius points along x.'},
        {text:'Both columns lie in the y direction, so no finite first-order joint-rate combination produces horizontal motion.'},
      ],check:'A finite elbow bend can change reach at second order and restore horizontal velocity capability away from the singular pose.'},
    {kind:'number',label:'Elbow rate',unit:'rad/s',value:-0.5,abs:0.001,slips:[
        {value:-0.3,feedback:'This is the sum of the two rates. Subtract the shoulder rate to isolate the elbow.'},
      ],prompt:'A planar Jacobian has rows (−0.20,−0.20) and (0.50,0) in metres per radian. Desired velocity is (+0.06,+0.10) m/s. Find the signed second joint rate.',hint:'The vertical equation isolates the first joint. Carry its contribution into the horizontal equation.',
      solution:[
        {text:'The shoulder rate is 0.10/0.50 = +0.20 rad/s.'},
        {text:'The rate sum is −0.06/0.20 = −0.30 rad/s. Subtracting +0.20 gives −0.50 rad/s.'},
      ],check:'The horizontal velocity is −0.20(0.20 − 0.50) = +0.06 m/s.'},
    {kind:'number',label:'Maximum task speed',unit:'m/s',value:0.3,abs:0.001,slips:[
        {value:0.5,feedback:'The first joint permits this speed, but the second would need 2.5 rad/s.'},
      ],prompt:'A desired unit direction requires joint rates (+2,−5) rad/s per m/s of task speed. Independent joint speed limits are 1.0 and 1.5 rad/s. Find maximum allowed speed along that direction for this unique solution.',hint:'Each joint imposes an upper bound on a common scale factor.',
      solution:[
        {text:'The two speed bounds are 1.0/2 = 0.50 and 1.5/5 = 0.30 m/s.'},
        {text:'The smaller bound governs, giving 0.30 m/s.'},
      ],check:'The corresponding joint rates are +0.60 and −1.50 rad/s. Only the second joint saturates.'},
  ],
  assignment:{title:'Quantify the cost of approaching extension',brief:'Use a = 0.40 m and b = 0.30 m. At separate poses with q₁ = 0 and q₂ equal to 90°, 30°, 10° and 5°, demand (+0.060,0) m/s. Both joints are limited to 1.0 rad/s in magnitude. Consider instantaneous rates only.',
    deliverables:['Solve for the rate sum and individual joint rates at each pose. Verify them by forward multiplication.','Find the maximum positive x speed at each pose and identify the limiting actuator.','Take the limit as q₂ approaches zero from above. State whether reducing the requested speed can recover a nonzero horizontal speed at exactly zero.'],
    review:[
        {text:'For a positive elbow angle q, the x equation gives a rate sum of −0.060/(0.30 sin q). The y equation gives shoulder rate 0.060 cot q/0.40. Subtract to find elbow rate.'},
        {text:'The rate pairs in rad/s are approximately (0,−0.200), (0.260,−0.660), (0.851,−2.002) and (1.715,−4.009). At 30°, check ẋ = −0.15(−0.40) = 0.060 m/s and ẏ = 0.40(0.25981) + 0.30 cos 30°(−0.40) ≈ 0. Only the first two poses meet both limits.'},
        {text:'The elbow governs all four. Maximum speeds are about 0.300, 0.09094, 0.02996 and 0.01497 m/s. These follow by scaling the request by the reciprocal of the largest required rate magnitude.'},
        {text:'As q approaches zero in radians, the rates approach +0.15/q and −0.35/q rad/s in leading order. Thus the horizontal speed ceiling shrinks like (0.060/0.35)q m/s. At zero the x row vanishes. A different configuration or path direction is needed for nonzero horizontal motion.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, velocity kinematics and statics',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/velocity-kinematics-and-statics/',lookFor:'Connect a geometric column to the velocity of the endpoint.'},
    {title:'Northwestern, Modern Robotics, singularities',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-3-singularities/',lookFor:'Identify which instantaneous task directions are lost at rank deficiency.'},
    {title:'Northwestern, Modern Robotics, manipulability',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-4-manipulability/',lookFor:'Compare a unit joint-speed ball with directional capability in task space.'},
  ],
} satisfies Week
