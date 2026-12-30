import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Mechanisms and machine elements · Midterm B', minutes:100,
  description:'Check admissible motion before converting it into force or acceleration. Use radians in derivatives. Supplied material limits and tooth factors are illustrative values for these exercises.',
  questions:[
    {week:'01',task:discrete({
      kind:'number',
      prompt:'A planar machine model contains seven links including ground, seven binary pin joints, one binary prismatic joint and one maintained frictionless cam contact with sliding allowed. All constraints are independent at this regular pose. How many independent instantaneous motions does the model permit?',
      label:'Mobility', unit:'count', value:1, abs:0.001,
      slips:[
        {value:2,feedback:'This omits the maintained contact. Even without friction the normal separation is constrained.'},
        {value:0,feedback:'The sliding contact removes one scalar freedom in the plane. Rolling without slip would introduce another constraint.'},
      ],
      hint:'Count three planar coordinates for every moving link. A pin or slide removes two scalar freedoms and the maintained surface contact removes one.',
      solution:[
        {text:'Six moving links have 18 coordinates. The eight pin and slide joints remove sixteen independent freedoms.',math:String.raw`j_1=7+1=8,\quad j_2=1`},
        {text:'Include the single normal constraint at the cam.',math:String.raw`M=3(7-1)-2(8)-1=1`},
      ],
      check:'Loss of contact would change the constraint set. This count applies only to the stated maintained-contact topology.',
    },{count:['motion', 'motions', 'degree of freedom', 'degrees of freedom', 'DOF', 'instantaneous motion', 'instantaneous motions', 'independent motion', 'independent motions']})},
    {week:'02',task:{
      kind:'choice',
      prompt:'In a planar four-bar, the fixed pivots are 82 mm apart. The input link is 38 mm, the coupler 90 mm and the output rocker 40 mm. Ignore link thickness and stops. The input starts perpendicular to the ground line. Can it complete one full turn while the linkage stays assembled?',
      options:[
        {text:'No. At closest approach the closing links cannot fold far enough.', feedback:'Their minimum separation is 50 mm. The proposed full turn would require 44 mm.'},
        {text:'Yes. The input is the shortest of the four links in this chain.', feedback:'The shortest link need not be a crank. The other links must also be able to close at every input angle.'},
        {text:'No. At greatest separation the closing links cannot extend far enough.', feedback:'The maximum required separation is 120 mm, within the 130 mm combined reach. Check the opposite extreme.'},
        {text:'Yes. The combined reach exceeds the maximum required separation.', feedback:'This confirms the outer limit only. The longer closing link also sets a lower bound on their endpoint separation.'},
      ],
      correct:0,
      hint:'Consider the closest and farthest positions of the input tip relative to the rocker pivot. Test both against the possible end separations of the coupler and rocker.',
      solution:[
        {text:'Over a full turn the distance d from input tip to rocker pivot would sweep a continuous interval.', math:'82-38\\le d\\le82+38\\quad\\Rightarrow\\quad44\\le d\\le120\\ \\mathrm{mm}'},
        {text:'The two remaining links can fold only to their length difference. Their longest reach is sufficient, but the input demands a separation 6 mm smaller than the folded limit.', math:'|90-40|\\le d\\le90+40\\quad\\Rightarrow\\quad50\\le d\\le130\\ \\mathrm{mm}'},
      ],
      check:'The starting separation is about 90.4 mm, so the given initial pose exists. At 50 mm the links fold collinearly. Switching assembly branch cannot produce a separation below that limit.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An in-line slider-crank has crank radius 30 mm and connecting rod length 50 mm. Its right-hand slider coordinate is given below. At θ = 90° the crank has angular speed +20 rad/s and angular acceleration +80 rad/s². Find signed horizontal slider acceleration in m/s², with rightward positive.',
      math:String.raw`x=r\cos\theta+\sqrt{\ell^2-r^2\sin^2\theta}`,
      label:'Acceleration', unit:'m/s²', value:6.6, abs:0.009,
      slips:[
        {value:9,feedback:'This includes curvature at the current speed but omits the contribution of angular acceleration.'},
        {value:-2.4,feedback:'This is the rate-change contribution alone. The connecting-rod projection also contributes second-angle curvature.'},
      ],
      hint:'Use the chain rule twice. At 90° the first derivative of the square root vanishes while its second derivative remains positive.',
      solution:[
        {text:'Call the horizontal rod projection h. Differentiate its squared length constraint with respect to angle. At 90° the first derivative of h vanishes. Differentiating once more gives the curvature term.',math:String.raw`hh'=-r^2\sin\theta\cos\theta,\qquad (h')^2+hh''=-r^2\cos(2\theta)`},
        {text:'The rod projection is 40 mm. The derivatives with respect to angle are evaluated with radians.',math:String.raw`x^\prime=-0.030,\quad x^{\prime\prime}=0.030^2/0.040=0.0225\quad(\mathrm m)`},
        {text:'Combine the two terms of the time derivative.',math:String.raw`\ddot x=x^{\prime\prime}\omega^2+x^\prime\alpha=0.0225(20)^2-0.030(80)=6.60\ \mathrm{m/s^2}`},
      ],
      check:'The slider velocity is −0.60 m/s at this instant. Positive acceleration therefore reduces its leftward speed despite increasing crank speed.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'For a translating follower, positive displacement is outward. At a particular cam angle the specified acceleration is −45 m/s². Mass is 0.80 kg. Total return force is 30 N inward. The cam can push only outward through the normal component, with |φ| below 90°. Ignore friction. Which change can restore a strictly positive contact force at this pose without changing the prescribed acceleration?',
      correct:2,
      options:[
        {text:'Reduce the pressure angle to zero and leave the return force unchanged.',feedback:'Changing the projection cannot change the sign of the required axial component, which is currently negative.'},
        {text:'Increase mass to 1.0 kg with the same return force.',feedback:'A larger mass needs even more inward force for this negative acceleration.'},
        {text:'Increase the total inward return force to 40 N.',feedback:'The cam would then need to supply +4 N axially, which is possible with a positive normal reaction.'},
        {text:'Reduce the return force to 10 N and keep all geometry fixed.',feedback:'An even weaker return would increase the unavailable inward contribution demanded from the cam.'},
      ],
      hint:'Calculate the signed axial force required from the cam. The normal projection is positive for a compressive contact at the stated angle.',
      solution:[
        {text:'The follower requires 36 N net inward. With 30 N return the cam would need to pull.',math:String.raw`N\cos\phi=ma+P=0.80(-45)+30=-6\ \mathrm N`},
        {text:'With the stronger 40 N return, the same equation requires a positive axial projection.',math:String.raw`N\cos\phi=-36+40=4\ \mathrm N`},
      ],
      check:'This fixes the local sign test. The rest of the cycle, maximum contact stress and return-device dynamics still require evaluation.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An external involute spur gear mesh has a 24-tooth pinion and a 72-tooth gear at working center distance 124 mm. The working pressure angle is 25°. A steady measurement gives a radial separating force of 420 N at the pinion. Neglect friction and dynamic effects. Infer the magnitude of transmitted pinion torque.',
      label:'Pinion torque', unit:'N·m', value:420*.031/Math.tan(25*Math.PI/180), abs:0.035,
      slips:[
        {value:13.02,feedback:'This treats separating force as tangential force. A force directed radially produces no moment about the pinion axis.'},
        {value:420*.031/Math.sin(25*Math.PI/180),feedback:'This multiplies normal force by the pitch radius. Use tangential force there, or normal force with the base radius.'},
      ],
      hint:'Use tooth counts to split the working center distance. Relate radial and tangential components at the given working angle.',
      solution:[
        {text:'The pinion working radius is one quarter of the center distance.',math:String.raw`r_{w1}=124(24)/(24+72)=31\ \mathrm{mm}`},
        {text:'The pressure angle is measured from the pitch tangent. Project the same normal tooth force onto radial and tangential directions. Only the latter produces pinion torque.',math:String.raw`F_r=F_n\sin\alpha_w,\quad F_t=F_n\cos\alpha_w,\quad\frac{F_r}{F_t}=\tan\alpha_w`},
        {text:'Solve the component relation and take the moment about the pinion axis.',math:String.raw`|T_1|=r_{w1}\frac{F_r}{\tan\alpha_w}=\frac{0.031(420)}{\tan25^\circ}=27.9215\ \mathrm{N\,m}`},
      ],
      check:'The normal line of action has moment arm 31 cos 25° mm. Using the full normal force of 420/sin 25° N with this shorter arm gives the same torque.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A simple planetary gear has a fixed 24-tooth sun and a 72-tooth internal ring turning in the positive direction. The ring receives +9 N·m and the carrier drives a load. Assume steady lossless operation with no other external torques about the axis. What torque does the support exert on the train through the sun, and what mechanical power does it supply?',
      correct:1,
      options:[
        {text:'−3 N·m and zero power',feedback:'This is the torque the sun exerts on its support. Reverse the sign for the action on the train.'},
        {text:'+3 N·m and zero power',feedback:'The slower carrier delivers 12 N·m. Ring and support together balance its resisting load, and the sun is stationary.'},
        {text:'+12 N·m and zero power',feedback:'The magnitude 12 N·m belongs to the loaded carrier. Part of its reaction is balanced by the ring input.'},
        {text:'0 N·m and zero power',feedback:'The fixed support can exert torque without doing work. The input and load torques do not balance by themselves.'},
      ],
      hint:'Find carrier speed from the tooth counts, use power to obtain the signed load torque, then balance the three external torques on the train.',
      solution:[
        {text:'With the sun fixed, carrier speed is three quarters of ring speed.',math:String.raw`\omega_c=\frac{24\omega_s+72\omega_r}{24+72}=\frac34\omega_r`},
        {text:'The sun does no work. Ring input balances the negative power of the load, which fixes the torque on the carrier.',math:String.raw`9\omega_r+T_c\omega_c=0,\qquad T_c=-12\ \mathrm{N\,m}`},
        {text:'Balance external torques in the same sign convention.',math:String.raw`T_s+9-12=0,\qquad T_s=+3\ \mathrm{N\,m},\quad T_s\omega_s=0`},
      ],
      check:'The sun and ring torques have the same sign and their ratio is 3/9 = 24/72. The support carries torque despite zero speed.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A spur pair at standard centers has module 2.50 mm and a 24-tooth pinion. The effective face width is 22 mm. For root bending use the formula shown with a single load factor 1.40. Pinion and wheel have respective form factors 0.30 and 0.38 and illustrative stress limits 150 and 105 MPa. What maximum pinion torque magnitude satisfies both root inequalities? Ignore contact pressure for this calculation.',
      math:String.raw`\sigma_F=\frac{K F_t}{b mY}`,
      label:'Torque limit', unit:'N·m', value:.03*22*2.5*.38*105/1.4, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Both tooth roots are below their bending limits. Compare the force each root permits and use the smaller force at the pinion pitch radius.",
        above:"At least one gear exceeds its root stress limit. Convert pinion torque to mesh force and apply the load factor once when checking each gear."
      },
      slips:[
        {value:.03*22*2.5*.30*150/1.4,feedback:'This checks only the pinion. The other member has a lower product of allowable stress and form factor.'},
        {value:.06*22*2.5*.38*105/1.4,feedback:'Use the pinion radius as the torque arm. The 60 mm value is its diameter.'},
      ],
      hint:'Both members carry the same tangential force. Compare their individual force limits, then apply the pinion working radius.',
      solution:[
        {text:'For each root the allowable tangential load scales with Y times the stress limit. The wheel controls.',math:String.raw`F_{t,\max}=\frac{22(2.5)}{1.40}\min(0.30\cdot150,0.38\cdot105)=1567.5\ \mathrm N`},
        {text:'At standard centers the working radius of the pinion is half its module times tooth count.',math:String.raw`r_1=2.5(24)/2=30\ \mathrm{mm},\quad |T_1|_{\max}=0.030(1567.5)=47.025\ \mathrm{N\,m}`},
      ],
      check:'The wheel reaches 105 MPa while the pinion reaches 133 MPa, below its 150 MPa screen. Contact pressure or a different duty could impose another limit.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A planar pin X must lie 50 mm from fixed point A and 30 mm from fixed point B. At the pose in question the fixed-point spacing is exactly 80 mm. Treat the two distance constraints as exact. What is true about positions and instantaneous constraint rank?',
      correct:3,
      options:[
        {text:'Two isolated positions each have independent constraint gradients.',feedback:'Two positions occur at strict interior spacing between the difference and sum of the radii. The circles touch here.'},
        {text:'The full segment between the two fixed points is feasible.',feedback:'Each individual distance is fixed. Only one point of the segment lies 50 mm from A and 30 mm from B.'},
        {text:'One position exists and the velocity equations block motion in both directions.',feedback:'Both gradients point along the same line at external tangency. They do not constrain the first-order transverse component.'},
        {text:'One position exists and its velocity equations admit a transverse motion.',feedback:'The two circles touch at one point. The constraint gradients there are collinear, so first-order rank alone overstates finite mobility.'},
      ],
      hint:'Check circle intersection first. Then examine the directions of the two radius vectors at the intersection.',
      solution:[
        {text:'Equality in the outer triangle bound forces X onto AB with the stated distances. There is exactly one intersection.',math:String.raw`AB=AX+XB=50+30=80\ \mathrm{mm}`},
        {text:'The velocity constraints each require zero projection onto a radius. At tangency the radii are collinear, so only one independent scalar velocity equation remains.'},
      ],
      check:'A finite transverse displacement at the same axial coordinate increases both distances. The isolated intersection shows why a singular first-order null direction need not be a true mechanism.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A camera shutter uses a rigid planar rocker. Its fixed pivot and a mark at its tip lie in the same plane of motion. The mark must pass through the three surveyed locations below. Coordinates are exact in mm. What distance from the pivot to the mark is required? Ignore link thickness and any drive constraints.',
      math:'P_1=(40,62),\\qquad P_2=(1,49),\\qquad P_3=(32,18)',
      label:'Pivot-to-mark distance', unit:'mm', value:25, abs:0.055,
      slips:[
        {value:22.360679774997894, feedback:'This is half the longest chord. Its midpoint would have to be equidistant from the third point as well to serve as the pivot.'},
        {value:50, feedback:'This is the diameter of the fitted circle. A pivot-to-tip measurement runs from the center to the rim.'},
      ],
      hint:'Square the three distances from the unknown pivot. Subtract pairs to remove the squared pivot coordinates.',
      solution:[
        {text:'Call the pivot (x, y). Equate the squared distances to the first and second points, then to the first and third. Simplify each linear equation.', math:'3x+y=117,\\qquad 2x+11y=512'},
        {text:'Substitute y = 117 − 3x in the second equation. The pivot is at (25, 42) mm.', math:'2x+11(117-3x)=512\\quad\\Rightarrow\\quad x=25'},
        {text:'Compute the distance from that pivot to the first point.', math:'r=\\sqrt{(40-25)^2+(62-42)^2}=25\\ \\mathrm{mm}'},
      ],
      check:'The two remaining position vectors from the pivot are (−24, 7) and (7, −24) mm. Each also has length 25 mm. The circle fixes the pivot and radius. Shutter timing still depends on the drive.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A cam returns a follower through a lift of 18 mm using the displacement law shown. Here u increases from zero to one during the return. The return occupies 90° of constant cam rotation at 24 rad/s. Outward displacement is positive. Compute signed acceleration at u = 0.25.',
      math:String.raw`s=h\left[1-u+\frac{\sin(2\pi u)}{2\pi}\right],\quad u=\theta/\beta`,
      label:'Follower acceleration', unit:'m/s²', value:-.018*(24/(Math.PI/2))**2*2*Math.PI, abs:0.035,
      slips:[
        {value:.018*(24/(Math.PI/2))**2*2*Math.PI,feedback:'This is the sign for a cycloidal rise. Here outward displacement decreases during return.'},
        {value:-.018*24**2*2*Math.PI,feedback:'The angle derivative must include the 90° interval expressed in radians, twice for acceleration.'},
      ],
      hint:'Differentiate the normalized return twice, then multiply by lift and the square of the normalized time rate.',
      solution:[
        {text:'The normalized coordinate rate is constant. The second derivative of the bracket is negative at u = 1/4.',math:String.raw`\dot u=24/(\pi/2),\qquad f^{\prime\prime}(u)=-2\pi\sin(2\pi u)`},
        {text:'Use the full 0.018 m lift and express the return interval in radians.',math:String.raw`a=0.018\left(\frac{24}{\pi/2}\right)^2(-2\pi)=-26.402\ \mathrm{m/s^2}`},
      ],
      check:'At the beginning of the return the follower is at rest. Its inward speed grows during the first half, so a negative acceleration at the quarter point is consistent.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A planet gear in a simple planetary has 20 teeth and runs externally against a 40-tooth sun. The carrier rotates at +120 rpm while the sun turns at +300 rpm. All axes are parallel. Find the planet spin in the stationary frame with the same positive sense. Assume a compatible freely rotating internal ring.',
      label:'Planet spin', unit:'rpm', value:-240, abs:0.25,
      slips:[
        {value:-360,feedback:'This is spin relative to the carrier. Restore the carrier speed for the fixed frame.'},
        {value:-600,feedback:'This applies the external gear ratio to the absolute sun speed. The planet axis is moving.'},
      ],
      hint:'Use a frame turning with the carrier. Apply the external mesh ratio there, then add the frame speed back.',
      solution:[
        {text:'In the carrier frame the sun turns at 180 rpm. The planet counter-rotates twice as fast.',math:String.raw`n_P-n_C=-(40/20)(300-120)=-360\ \mathrm{rpm}`},
        {text:'Restore the frame motion to obtain absolute spin.',math:String.raw`n_P=-360+120=-240\ \mathrm{rpm}`},
      ],
      check:'The compatible ring would have 80 teeth and turn at +30 rpm. Its speed relative to the carrier is −90 rpm, one quarter of the planet’s relative spin in the same sense.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A first line-contact model predicts 520 MPa peak pressure. A revised case raises normal force by 20%, reduces the effective loaded width to 75% of its old value, and doubles the reduced curvature radius. The combined modulus and service multiplier do not change. Under the same elastic assumptions find the revised peak pressure.',
      math:String.raw`p_0=\sqrt{\frac{KF_n E^*}{\pi b R^*}}`,
      label:'Peak pressure', unit:'MPa', value:520*Math.sqrt(.8), abs:0.5,
      slips:[
        {value:416,feedback:'The factor 0.80 multiplies squared pressure. Take its square root for peak pressure.'},
        {value:520*Math.sqrt(1.20/.75),feedback:'This includes the force and width changes but leaves the reduced radius unchanged.'},
      ],
      hint:'Form the ratio of squared pressures to cancel common constants. Include the changed geometry in the denominator.',
      solution:[
        {text:'The increase in line load is a factor 1.20/0.75 = 1.60. The reduced radius doubles.',math:String.raw`p_{\rm new}^2/p_{\rm old}^2=1.20/(0.75\cdot2)=0.80`},
        {text:'Choose the positive magnitude.',math:String.raw`p_{\rm new}=520\sqrt{0.80}=465.10\ \mathrm{MPa}`},
      ],
      check:'The increase in effective radius more than offsets the larger load per unit length. This is a local contact result and does not establish a lower root stress.',
    }},
  ],
} satisfies Assessment
