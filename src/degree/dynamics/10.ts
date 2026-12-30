import figures from '../figures/dynamics/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Rolling and impending slip',
  question:'A horizontal pull acts on a spool. Can the ground friction reverse even though the pulling direction stays fixed?',
  goals:['Distinguish rolling velocity compatibility from the friction inequality.','Compute the friction required by an assumed no-slip motion.','Switch to sliding dynamics when a surface cannot supply that friction.'],
  needs:['Planar force and moment equations','Static and kinetic friction models','Rigid-body contact velocity'],
  workshop:'04-04',
  onPaper: {
    after:"Test the assumed contact state",
    title:"Where does the belt drive’s work go during slip?",
    ask:"A horizontal belt runs steadily right at 3 m/s. A uniform disk of mass 3 kg and radius 0.20 m starts at rest in contact with it, with no vertical impact. The disk is free to translate and spin. Use I = mR²/2, g = 10 m/s² and kinetic friction coefficient 0.20. Ignore rolling losses. Find when rolling begins and divide the extra work supplied by the belt drive between disk kinetic energy and contact heating. Use the laboratory frame.",
    steps:[
      {text:"The belt initially runs ahead of the bottom point. Kinetic friction on the disk is 6 N rightward and its moment is counterclockwise. Both effects increase the bottom point’s horizontal velocity.",
        math:"a=f/m=2\\ \\mathrm{m/s^2},\\qquad \\alpha=fR/I=20\\ \\mathrm{rad/s^2}"},
      {text:"The velocity of the point currently in contact catches the belt after 0.50 s. At that instant the center moves right at 1 m/s and the spin is 10 rad/s. Zero friction then sustains rolling.",
        math:"v+R\\omega=(a+R\\alpha)t=6t\\quad\\text{in m/s}"},
      {text:"The drive replaces work at the belt speed for the full slip interval. The disk gains both translation and spin energy.",
        math:"W=6(3)(0.50)=9\\ \\mathrm J,\\quad K=\\tfrac12(3)(1)^2+\\tfrac12(0.060)(10)^2=4.5\\ \\mathrm J"},
      {text:"The remaining 4.5 J becomes heat. Using just the motion of the center to calculate friction work on the disk would omit 3 J of rotational energy."},
    ],
    verify:"Relative slip speed falls linearly from 3 m/s to zero in 0.50 s. Its area is 0.75 m of slip. Multiplying by 6 N recovers 4.5 J of heating without subtracting the kinetic energy.",
  },
  sections:[
    {title:'Write a signed contact velocity',steps:[
        {text:'Take a circular wheel of radius R on a flat horizontal surface. Its mass center lies at the geometric center and contact is maintained. Use rightward center motion as positive and counterclockwise rotation as positive. The material point currently at the bottom has horizontal velocity v + Rω. On stationary ground rolling without slip requires zero horizontal velocity there.',math:String.raw`v+R\omega=0,\qquad a+R\alpha=0`},
        {text:'The differentiated relation applies while rolling persists along the straight surface. It is the tangential acceleration condition. The material point at the bottom can still have an upward normal acceleration of Rω². At the next instant a different point is at the bottom.'},
        {text:'For a moving belt with speed u, replace the first zero by u and the second by its time derivative. Rolling on a moving belt can involve power transfer through static friction because the surface contact point moves in the laboratory frame.'},
      ]},
    {title:'Let equilibrium of motion decide friction direction',steps:[
        {text:'A horizontal force F pulls right at a signed height h above the wheel center. Let f be the signed friction force on the wheel, positive rightward. With no other horizontal forces or applied couples and I about the center, the equations are',math:String.raw`ma=F+f,\qquad I\alpha=Rf-hF`},
        {text:'Set β = I/(mR²) and impose α = −a/R. The moment equation then gives f = hF/R − βma. Substitute this into the horizontal force balance. Solving for acceleration and the required friction gives the following relations.',math:String.raw`a=\frac{F(1+h/R)}{m(1+\beta)},\qquad f=\frac{F(h/R-\beta)}{1+\beta}`},
        {text:'A center pull requires backward friction to start clockwise rotation. A sufficiently high pull supplies so much clockwise torque that forward friction is needed. A pull at h = βR requires no friction under this ideal model.'},
      ]},
    {title:'Test the assumed contact state',steps:[
        {text:'For a one-sided surface check N ≥ 0 first. For an ideal Coulomb static model the rolling result is admissible only when the required friction magnitude stays within μₛN. Equality corresponds to limiting traction. Static friction anywhere below that limit adjusts to the motion.'},
        {text:'If rolling requires too much traction, remove the acceleration constraint. During sliding, friction acts opposite relative slip at contact. For a nonzero slip velocity on a stationary floor use the expression below.',math:String.raw`f=-\mu_k N\,\operatorname{sgn}(v+R\omega)`},
        {text:'At the onset of slip, the relative velocity may still be zero. Test a candidate kinetic friction direction and check the resulting relative acceleration. If slip later reaches zero, test the rolling condition again before continuing.'},
      ]},
    {title:'Which way will a wheel slip from rest?',steps:[
      {text:'A stationary 5 kg wheel on a level floor receives a 4 N·m counterclockwise couple. Radius is 0.20 m and center inertia is 0.10 kg·m². Use g = 10 m/s², static coefficient 0.20 and kinetic coefficient 0.16. Take friction f positive right and angles positive counterclockwise.'},
      {text:'Zero slip speed leaves the direction open. First ask what force would keep the contact from starting to slide.',
        math:'5a=f,\\quad0.10\\alpha=4+0.20f,\\quad a+0.20\\alpha=0'},
      {text:'Sticking needs 13.33 N left, beyond the 10 N limit. Without friction the bottom of the rim starts to move right. Try kinetic friction of 8 N left.',
        math:'a=-1.6\\ \\mathrm{m/s^2},\\qquad \\alpha=24\\ \\mathrm{rad/s^2}'},
      {text:'The rim still starts sliding right relative to the floor. That confirms the assumed friction direction even though the center accelerates left.',
        math:'\\dot v_{\\rm slip}=a+0.20\\alpha=3.2\\ \\mathrm{m/s^2}'}
    ]},
  ],
  worked:[
    {title:'Roll down a slope',prompt:'A solid cylinder with I = mR²/2 rolls without slipping down a 15° ramp. Use positive translation downhill and take g = 9.81 m/s². Find acceleration and the minimum static coefficient.',
      steps:[
        {text:'Gravity acts through the center. Tangential friction must point uphill to supply the rotation. With fᵤ its uphill magnitude, ma = mg sin 15° − fᵤ and fᵤR = I a/R.'},
        {text:'Substitution gives a = (2/3)g sin 15° = 1.693 m/s². The uphill force is mg sin 15°/3.'},
        {text:'Divide by the normal force mg cos 15°. The minimum static coefficient is tan 15°/3 = 0.0893.'},
      ],check:'The acceleration is independent of radius for similar solid cylinders. A thin hoop would devote a larger fraction of the gravitational input to spin.'},
    {title:'Let a spinning wheel settle into rolling',prompt:'A uniform solid wheel has R = 0.30 m, initial center velocity +3 m/s and angular velocity −4 rad/s. On level ground μₖ = 0.20 and g = 9.81 m/s². Assume no other resistances. How long does the sliding phase last?',
      steps:[
        {text:'Initial contact slip is 3 + 0.30(−4) = +1.80 m/s. Kinetic friction points left. Center acceleration is −1.962 m/s².'},
        {text:'The angular acceleration is −μₖg/(0.5R) = −13.08 rad/s². Slip velocity decreases at 1.962 + 0.30(13.08) = 5.886 m/s².'},
        {text:'Slip reaches zero in 0.3058 s. At that instant the center speed is 2.40 m/s and ω = −8 rad/s.'},
      ],check:'The final contact velocity vanishes. With no other resistance, steady rolling requires zero additional friction.'},
    {
      title:"Perfect rolling at the edge of a slippery patch",
      prompt:"A uniform 5 kg solid disk of radius 0.20 m enters a smooth-finished strip on a straight fixed incline. At entry it rolls downhill without slip at 2 m/s. The strip has static and kinetic friction coefficients 0.15 and 0.12. It extends beyond the next 0.50 s of travel. Use sin θ = 0.60, cos θ = 0.80 and g = 10 m/s². Ignore rolling resistance and assume no step or impulse at the transition. Find the contact slip velocity after 0.50 s and the energy dissipated by sliding.",
      steps:[
        {text:"Take downhill translation and rotation in the rolling direction as positive. Let f act uphill. With I = 0.10 kg·m², pure rolling needs 10 N of friction. The static limit is only 0.15(40) = 6 N.",math:"5a=30-f,\\qquad 0.10\\alpha=0.20 f,\\qquad a=0.20\\alpha\\ \\text{if rolling}"},
        {text:"Without traction, gravity speeds up the center without spinning up the disk. Slip therefore starts downhill. Kinetic friction acts uphill with magnitude 4.8 N.",math:"a=(30-4.8)/5=5.04\\ \\mathrm{m/s^2},\\qquad \\alpha=0.20(4.8)/0.10=9.60\\ \\mathrm{rad/s^2}"},
        {text:"At entry the contact slip speed is zero. Its rate of change is positive, confirming the assumed slip direction. After half a second the slip is 1.56 m/s downhill.",math:"u=v-R\\omega,\\qquad \\dot u=a-R\\alpha=3.12\\ \\mathrm{m/s^2}"},
        {text:"Integrate slip speed to obtain relative travel of 0.390 m. Sliding dissipates 4.8(0.390) = 1.872 J. The center travels farther, but some of the work friction takes from translation goes into spin."},
      ],
      check:"The center travels 1.63 m and ends at 4.52 m/s. Spin rises from 10 to 14.8 rad/s. Gravity supplies 48.9 J, while translation and spin together gain 47.028 J. The difference is exactly 1.872 J.",
    },
  ],
  practice:[
    {kind:'number',label:'Required friction',unit:'N',value:-10,abs:0.02,slips:[
        {value:10,feedback:'A rightward force at the bottom creates a counterclockwise torque. Clockwise spin is needed here.'},
      ],prompt:'A solid disk on a level floor is pulled rightward through its center by 30 N. Assume rolling is possible and I = mR²/2. Find signed floor friction on the disk with rightward positive.',hint:'Set h to zero. The friction must provide the entire clockwise torque.',
      solution:[
        {text:'With β = 0.5, f = −0.5F/1.5.'},
        {text:'The disk requires 10 N to the left, so f = −10 N.'},
      ],check:'The remaining 20 N accelerates the center to the right.'},
    {kind:'number',label:'Minimum coefficient',unit:'',value:0.125,abs:0,context:'specified limit',
      limitFeedback:{
        below:"Multiply your coefficient by the normal force. The largest friction force it permits falls short of the traction the rolling solution needs.",
        above:"That surface can supply the traction. How far could you lower the coefficient before the available friction just equals the required force?"
      },slips:[
        {value:8,feedback:'That ratio divides normal by traction. The coefficient multiplies the normal force.'},
      ],prompt:'A rolling solution requires 24 N of traction at a contact with 192 N normal force. Find the smallest Coulomb static coefficient compatible with this solution.',hint:'Use the inequality on friction magnitude and solve for the limiting coefficient.',
      solution:[
        {text:'The condition is 24 ≤ μₛ(192).'},
        {text:'At equality μₛ = 24/192 = 0.125.'},
      ],check:'A larger coefficient permits this same required friction. It does not automatically increase it.'},
    {kind:'choice',correct:1,options:[
        {text:'Its full acceleration is zero.',feedback:'The point is changing its velocity direction relative to the center.'},
        {text:'It has zero velocity and upward acceleration.',feedback:'Translation cancels the instantaneous rotational velocity. The centripetal acceleration points toward the center.'},
        {text:'Both its velocity and acceleration point forward.',feedback:'No slip fixes the point velocity to that of the stationary track.'},
      ],prompt:'A circular wheel rolls without slip at constant nonzero speed on a straight level track. In the track frame, what is true of the material point touching the track at that instant?',hint:'Consider the tangential compatibility separately from the centripetal term.',
      solution:[
        {text:'At contact v + Rω vanishes and the center height is fixed.'},
        {text:'The contact point acceleration has no tangential part at steady speed but has a normal component Rω² upward.'},
      ],check:'A permanently fixed pin would have zero acceleration as well as zero velocity.'},
    {kind:'number',label:'Contact slip speed',unit:'m/s',value:-1,abs:0.005,slips:[
        {value:0,feedback:'The bottom point is instantaneously still relative to the ground. The belt is moving beneath it.'},
      ],prompt:'A wheel of radius 0.20 m has center velocity +2.0 m/s and angular velocity −10 rad/s. The belt beneath it moves right at +1.0 m/s. Find signed slip velocity of the wheel relative to the belt.',hint:'Calculate the bottom point velocity in the ground frame, then subtract the belt velocity.',
      solution:[
        {text:'The wheel point has horizontal speed component 2 + 0.20(−10) = 0 m/s.'},
        {text:'Relative to the belt this is 0 − 1 = −1 m/s.'},
      ],check:'Kinetic friction on the wheel would point rightward under this relative slip.'},
  ],
  assignment:{title:'Route a cord around a spool',brief:'A 10 kg spool rests on a horizontal floor. Outer rolling radius is 0.20 m and central inertia is 0.16 kg·m². A cord pulls horizontally to the right along either the top or bottom tangent of a 0.080 m radius hub. Use μₛ = 0.20, μₖ = 0.15 and g = 9.81 m/s². Ignore other losses and assume the cord does not lift the spool.',
    deliverables:['For a 30 N pull compute acceleration and friction for each routing and verify rolling feasibility.','Increase the pull to 40 N and determine which routing first loses rolling. Calculate its threshold pull.','For any slipping case at 40 N, find separate translational and angular accelerations from rest. Check the assumed friction direction against the resulting contact acceleration.'],
    review:[
        {text:'The inertia ratio is 0.40. At h = +0.080 m the required friction is zero and a = 3.0 m/s². At h = −0.080 m the rolling solution is a = 1.286 m/s² and f = −17.14 N. Both satisfy the 19.62 N static bound.'},
        {text:'The lower routing needs |f| = 4F/7. It reaches the static bound at 34.335 N. At 40 N its rolling demand of 22.86 N exceeds the bound. The upper routing has h/R = β. At 40 N it can roll with a = 4.0 m/s² and f = 0 because the applied torque alone supplies the required clockwise acceleration.'},
        {text:'With lower routing and backward kinetic friction f = −14.715 N, the center acceleration is +2.5285 m/s². Net torque is −2.943 + 3.200 = +0.257 N·m. Angular acceleration is +1.606 rad/s², counterclockwise.'},
        {text:'At the start, the horizontal contact acceleration relative to the floor is a + Rα = 2.5285 + 0.20(1.60625) = 2.84975 m/s², about +2.850 m/s². That positive slip tendency is consistent with the backward kinetic force.'},
      ]},
  readings:[
    {title:'MIT 2.003SC, angular momentum and motion of rotating rigid bodies',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/angular-momentum-and-motion-of-rotating-rigid-bodies/',lookFor:'Compare rotation and translation at the material point in contact.'},
    {title:'MIT 16.07, planar rigid-body dynamics',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec21/',lookFor:'Trace the sign of friction in both force and moment balances.'},
  ],
} satisfies Week
