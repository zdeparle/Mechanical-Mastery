import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Mechanisms and machine elements · Midterm A', minutes:100,
  description:'Use the specified assembly branch and a consistent angular sign. Distinguish model mobility from actual travel and a tooth-contact estimate from a complete gear rating. Ideal devices in this paper have no losses unless specified.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'At one free pin in a planar linkage three otherwise distinct rigid links meet, with free relative rotation and no other contact at the pin. In a generic mobility count based on binary one-degree-of-freedom joints, how should that single common pin be represented?',
      correct:2,
      options:[
        {text:'One binary joint imposing two independent position constraints.',feedback:'That joins only two of the three attachment points. The third link still needs its point fixed to the common location.'},
        {text:'Three binary joints imposing six independent position constraints.',feedback:'The third pairwise coincidence follows from the first two. Counting all three pairs independently would double-count constraints.'},
        {text:'Two binary joints imposing four independent position constraints.',feedback:'Choose one attachment point as reference. The other two must match it in each of two planar coordinates.'},
        {text:'One rigid connection suppressing relative rotation between the links.',feedback:'The pin leaves independent relative rotations. A welded connection would impose additional angle constraints.'},
      ],
      hint:'Count independent equalities between three separate planar attachment points before counting any angular constraints.',
      solution:[
        {text:'Let their positions be p₁, p₂ and p₃. Two vector equalities bring them to a single location.',math:String.raw`\mathbf p_2-\mathbf p_1=\mathbf0,\qquad \mathbf p_3-\mathbf p_1=\mathbf0`},
        {text:'Each equality has two scalar components. The third pair is then coincident automatically, while all link angles remain free at this pin.'},
      ],
      check:'Three independent planar positions start with six coordinates. A common point retains two coordinates, requiring precisely four equalities.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'At one pose of a four-bar, the crank pin A is at (10, 20) mm and the fixed output pivot D is at (70, 100) mm. Both links AB and DB are 65 mm long. Choose B on the left of the directed line from A to D in a right-handed plane with x right and y up. Find the x coordinate of B.',
      label:'B coordinate x', unit:'mm', value:40-.8*Math.sqrt(65**2-50**2), abs:0.012,
      slips:[
        {value:40+.8*Math.sqrt(65**2-50**2),feedback:'That is the other assembly. Its signed cross product with the directed line is negative.'},
        {value:40,feedback:'This is the midpoint of the line between centers. The open triangle has a nonzero normal offset.'},
      ],
      hint:'Equal radii place B on the perpendicular bisector. Rotate the unit direction from A to D by +90° to select the left normal.',
      solution:[
        {text:'Equal radii put B on the perpendicular bisector of AD. To choose the left assembly, turn the unit vector from A toward D counterclockwise by 90°.',math:String.raw`\frac{D-A}{|D-A|}=(0.6,0.8),\qquad (v_x,v_y)\mapsto(-v_y,v_x)`},
        {text:'The distance between centers is 100 mm, the midpoint is (40, 60) and the left unit normal is (−0.8, 0.6).',math:String.raw`h=\sqrt{65^2-50^2}=\sqrt{1725}\ \mathrm{mm}`},
        {text:'Add the positive normal offset to the midpoint.',math:String.raw`B_x=40-0.8\sqrt{1725}=6.7735\ \mathrm{mm}`},
      ],
      check:'The altitude is perpendicular to the line of centers. Each link length checks as √(50² + 1725) = 65 mm, and the left normal gives the positive branch sign.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A crank pin A = (r cos θ, r sin θ) drives a horizontal slider B = (x, e). The crank radius is 30 mm, the rod length is 100 mm and the guide is 20 mm above the crank center. Use the assembly with B to the right of A. At θ = 0 and positive counterclockwise speed 40 rad/s, find signed slider velocity. Positive x is rightward.',
      label:'Slider velocity', unit:'m/s', value:40*.020*.030/Math.sqrt(.1**2-.020**2), abs:0.0004,
      slips:[
        {value:0,feedback:'The crank projection is momentarily stationary in x, but the offset makes the changing rod projection important.'},
        {value:-40*.020*.030/Math.sqrt(.1**2-.020**2),feedback:'The crank pin is moving toward the higher guide, so the horizontal rod projection increases.'},
      ],
      hint:'Differentiate the fixed rod-length constraint or project the pin velocity onto the rod. At this pose the pin moves straight upward.',
      solution:[
        {text:'At θ = 0 the pin velocity is (0, 1.2) m/s. The vector from pin to slider has components (D, 0.020) m.',math:String.raw`D=\sqrt{0.100^2-0.020^2}`},
        {text:'The relative velocity has zero projection on the rigid rod.',math:String.raw`(v_x,-1.2)\cdot(D,0.020)=0,\qquad v_x=0.024/D=+0.24495\ \mathrm{m/s}`},
      ],
      check:'Setting the guide offset to zero would recover zero speed at this crank angle. The positive result arises entirely from the offset.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A centered translating roller follower has outward lift s = 8 mm, pitch radius at zero lift R = 32 mm and ds/dθ = 14 mm/rad at the instant of interest. The follower mass is 0.40 kg, acceleration is +30 m/s² outward and total return force is 48 N inward. Neglect friction. Find the magnitude of the guide side force at this instant.',
      label:'Side force', unit:'N', value:21, abs:0.03,
      slips:[
        {value:16.8,feedback:'This resolves only the return force. Include the inertia needed for positive acceleration.'},
        {value:26.25,feedback:'Use the instantaneous pitch radius R + s. The zero-lift radius alone overstates the pressure angle here.'},
      ],
      hint:'Resolve the cam force along the guide before using the pressure angle to obtain its transverse component.',
      solution:[
        {text:'The cam must both oppose the return force and accelerate the follower outward.',math:String.raw`F_{\rm axial}=48+0.40(30)=60\ \mathrm N`},
        {text:'Trace a small cam turn in the cam frame. The pitch point moves around the center and outward. The contact normal is perpendicular to this path, so its side-to-axial ratio equals the radial-to-circumferential travel ratio.',math:String.raw`\frac{|F_{\rm side}|}{F_{\rm axial}}=\frac{|ds|}{(R+s)|d\theta|}`},
        {text:'The radial-to-circumferential slope sets the pressure-angle tangent.',math:String.raw`|\tan\phi|=14/(32+8)=0.35,\quad F_{\rm side}=60(0.35)=21\ \mathrm N`},
      ],
      check:'The contact normal magnitude is √(60² + 21²) ≈ 63.57 N. Its axial projection restores the specified net force of 12 N.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Two involute external spur gears with fixed base circles run at slightly increased center distance. The active involute contact remains valid. Ignore friction and dynamic effects. At unchanged pinion torque, which pair of observations follows?',
      correct:3,
      options:[
        {text:'The speed ratio changes and the tooth normal force falls.',feedback:'The tooth counts and base-circle moment arm are unchanged. The operating radii adjust together.'},
        {text:'The working pressure angle falls and tangential force rises.',feedback:'For fixed base radii, increasing center distance reduces the cosine of the operating angle. The larger working radius reduces tangential force at fixed torque.'},
        {text:'A larger center distance raises the normal force in the same ratio.',feedback:'The normal line of action is tangent to the fixed base circle. Its lever arm about the pinion center stays fixed.'},
        {text:'Normal force stays fixed and the working pressure angle rises.',feedback:'The torque fixes force through the base radius. The fixed base-radius sum divided by a larger center distance reduces the angle cosine.'},
      ],
      hint:'Identify the perpendicular lever arm of the normal force, then use the base circles to reconstruct the operating pressure angle.',
      solution:[
        {text:'The line of action is a common tangent to the base circles. Its moment arm on the pinion is the base radius.',math:String.raw`F_n=|T_1|/r_{b1}`},
        {text:'The pressure angle is acute and its cosine decreases with center distance.',math:String.raw`\cos\alpha_w=(r_{b1}+r_{b2})/a`},
      ],
      check:'The tangential component decreases and the separating component increases as the normal rotates. Contact length and interference still require their own checks.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A simple planetary has a 30-tooth sun, 90-tooth internal ring and matching planet. The carrier is required to turn at +240 rpm while the ring turns at +420 rpm. Viewed from the same end, what signed sun speed closes the kinematic relation?',
      label:'Sun speed', unit:'rpm', value:-300, abs:0.4,
      slips:[
        {value:-540,feedback:'This is the signed sun speed relative to the carrier. Add the carrier speed to return to the fixed frame.'},
        {value:-1260,feedback:'This treats the carrier as fixed. Subtract carrier speed before applying the gear ratio.'},
      ],
      hint:'Compare both gear speeds with the moving carrier. The relative sun and ring rotations have opposite signs.',
      solution:[
        {text:'The ring advances by 180 rpm relative to the carrier. Apply the negative tooth-count ratio in that frame.',math:String.raw`n_S-240=-(90/30)(420-240)=-540\ \mathrm{rpm}`},
        {text:'Restore the carrier motion.',math:String.raw`n_S=240-540=-300\ \mathrm{rpm}`},
      ],
      check:'The weighted mean of −300 and +420 rpm with tooth weights 30 and 90 is +240 rpm. The two outputs are referenced to the same fixed frame.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'At one spur-tooth contact, the two convex flank curvature radii are 18 and 9 mm. Normal force is 1500 N distributed uniformly over 20 mm of usable face. The combined elastic modulus is 105 GPa. Use a single load multiplier of 1.20 on the normal force. Under the elastic line-contact approximation, find peak pressure.',
      math:String.raw`p_0=\sqrt{\frac{wE^*}{\pi R^*}},\quad w=KF_n/b`,
      label:'Peak pressure', unit:'MPa', value:Math.sqrt(90*105000/(Math.PI*6)), abs:0.8,
      slips:[
        {value:Math.sqrt(90*105000/(Math.PI*9)),feedback:'Using only the smaller radius omits the curvature of the other convex flank.'},
        {value:1.2*Math.sqrt(75*105000/(Math.PI*6)),feedback:'The load multiplier belongs under the square root. Apply it to line load once.'},
      ],
      hint:'Add the two convex curvatures. Convert the combined modulus to N/mm² before combining it with line load and radius.',
      solution:[
        {text:'Curvature addition gives a reduced radius of 6 mm. The factored line load is 90 N/mm.',math:String.raw`R^*=(1/18+1/9)^{-1}=6,\quad w=1.20(1500)/20=90`},
        {text:'Use the supplied pressure model with consistent millimeter units.',math:String.raw`p_0=\sqrt{\frac{90(105000)}{6\pi}}=708.05\ \mathrm{MPa}`},
      ],
      check:'The corresponding half-width from line-load equilibrium is about 0.081 mm, small relative to both curvature radii. Material elasticity and alignment still need verification.',
    }},
    {week:'01',task:discrete({
      kind:'number',
      prompt:'A planar positioning model has five moving rigid links plus the frame. Seven ordinary one-degree-of-freedom binary joints contribute fourteen scalar constraints. A rank calculation at a regular pose finds exactly one redundant scalar equation among these fourteen. There are no other constraints. How many independent instantaneous motions remain?',
      label:'Independent motions', unit:'count', value:2, abs:0.001,
      slips:[
        {value:1,feedback:'That is the generic count before removing the one redundant scalar constraint.'},
        {value:3,feedback:'Only one scalar equation is redundant. Removing a whole binary joint would remove two generic equations.'},
      ],
      hint:'Count moving planar coordinates, then subtract the rank of the actual constraint equations.',
      solution:[
        {text:'Count two translations and one rotation per moving link. Fixed ground contributes none. Differentiate the fourteen position equations and ask how many independent rows act on the velocities.',math:String.raw`J(q)\dot q=0,\qquad J\in\mathbb R^{14\times15}`},
        {text:'The five moving links contribute fifteen planar coordinates. The stated redundancy makes the constraint rank thirteen.',math:String.raw`n_q=5(3)=15,\qquad r=14-1=13`},
        {text:'The null space of the velocity constraints contains the admissible instantaneous motions.',math:String.raw`M_{\rm inst}=n_q-r=2`},
      ],
      check:'If all fourteen equations became independent at another regular design, the generic count would be one. A single pose does not determine the available travel range.',
    },{count:['motion', 'motions', 'degree of freedom', 'degrees of freedom', 'DOF', 'instantaneous motion', 'instantaneous motions', 'independent motion', 'independent motions']})},
    {week:'03',task:{
      kind:'choice',
      prompt:'An in-line slider-crank has a connecting rod longer than the crank radius. At outer dead center the links are collinear and a finite nonzero axial force acts on the slider. Under ideal frictionless quasistatic conditions, what torque is associated with that force?',
      correct:1,
      options:[
        {text:'It reaches its largest magnitude because the slider is farthest from the pivot.',feedback:'A long radial distance alone supplies no moment. The line of action passes through the pivot.'},
        {text:'It vanishes because the rod force passes through the crank pivot.',feedback:'The slider displacement derivative vanishes. Virtual work gives zero torque contribution for a finite axial force.'},
        {text:'A finite torque there establishes an unlimited output load capacity.',feedback:'The inverse force calculation divides by a vanishing velocity ratio. The singular model cannot establish load capacity.'},
        {text:'Zero torque requires the axial rod force to vanish too.',feedback:'A collinear force can transmit axial load with zero moment about the crank center.'},
      ],
      hint:'Evaluate the slider displacement derivative at the collinear pose before trying to invert the mechanical advantage.',
      solution:[
        {text:'At the outer dead center the slider is at a position extremum.',math:String.raw`dx/d\theta=0`},
        {text:'The quasistatic torque contribution for a finite output force follows from virtual work.',math:String.raw`T=F_x\,dx/d\theta=0`},
      ],
      check:'The inverse expression for force from torque is singular there. Real peak loads depend on compliance, inertia, joint ratings and the motion through the neighborhood.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A cam rise is described by the 3–4–5 polynomial shown for 0 ≤ u ≤ 1. It is preceded and followed by constant-displacement dwells. Cam speed and the positive rise angle are fixed and nonzero. Which derivative of displacement with respect to time is the lowest order that jumps at a dwell transition?',
      math:String.raw`f(u)=10u^3-15u^4+6u^5`,
      correct:0,
      options:[
        {text:'The third time derivative of displacement.',feedback:'The first two derivatives vanish at both ends. The third derivative is 60 in the normalized rise and zero in the neighboring dwell at each join.'},
        {text:'The first time derivative of displacement.',feedback:'The derivative has factors u² and (1 − u)², so its endpoint values match the dwells.'},
        {text:'The second time derivative of displacement.',feedback:'The second derivative vanishes at both endpoints. Its derivative changes abruptly there.'},
        {text:'The fourth time derivative of displacement.',feedback:'The cubic leading term at u = 0 already supplies a nonzero third derivative at the start of the rise.'},
      ],
      hint:'Compare one-sided endpoint values of successive normalized derivatives with the zero derivatives in the dwells.',
      solution:[
        {text:'The first and second derivatives have endpoint zeros.',math:String.raw`f^\prime=30u^2(1-u)^2,\qquad f^{\prime\prime}=60u(1-u)(1-2u)`},
        {text:'The third derivative takes the value 60 at both endpoints. Scaling to time multiplies by the positive lift and a fixed inverse-duration cubed.',math:String.raw`f^{\prime\prime\prime}=60-360u+360u^2`},
      ],
      check:'The polynomial reaches the intended displacement with velocity and acceleration continuous. A requirement for continuous jerk would call for a different rise law.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A spur pair has an active line-of-action contact length of 10.4 mm and base pitch 6.50 mm. Assume ideal continuous motion at constant angular speed, with exactly one or two tooth pairs sharing contact at any instant except transition instants. What percentage of one mesh period has exactly one tooth pair in contact?',
      label:'Single-pair share', unit:'%', value:40, abs:0.06,
      slips:[
        {value:60,feedback:'This is the overlap fraction of the period. The requested share has only one pair engaged.'},
        {value:62.5,feedback:'The reciprocal of average pair count does not give time at one pair. Weight the one-pair and two-pair intervals.'},
      ],
      hint:'First calculate average contact count from the contact length. Express it as the time-weighted mean of one and two.',
      solution:[
        {text:'The transverse contact ratio is 1.60 tooth pairs on average.',math:String.raw`\varepsilon_\alpha=10.4/6.50=1.60`},
        {text:'Let f be the single-pair share. The rest has two pairs in contact.',math:String.raw`f+2(1-f)=1.60\quad\Rightarrow\quad f=0.40=40\%`},
      ],
      check:'The remaining 60% has overlap. Equal sharing of force between the two pairs does not follow from this geometric timing calculation.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A 24-tooth motor pinion meshes externally with a 54-tooth gear. A 20-tooth pinion on the same rigid intermediate shaft as that gear meshes internally with an 80-tooth output ring. All axes are fixed and parallel, and all speeds use the same viewing end. What signed motor speed produces a ring speed of +160 rpm? Assume ideal rolling at the pitch circles.',
      label:'Motor speed', unit:'rpm', value:-1440, abs:0.18,
      slips:[
        {value:1440, feedback:'The speed magnitude fits. Only the external mesh reverses direction when all speeds are viewed from the same end.'},
        {value:-17.77777777777778, feedback:'This applies the motor-to-ring reduction to an already specified ring speed. Reconstruct the faster shaft from the slower one.'},
      ],
      hint:'Start at the ring and reconstruct the intermediate speed. Determine which mesh has its two centers on the same side of the pitch contact.',
      solution:[
        {text:'The pinion inside the ring turns in the same sense as the ring. Matching pitch speeds makes the smaller pinion rotate four times as fast.', math:'n_{20}=+160(80/20)=+640\\ \\mathrm{rpm}'},
        {text:'The intermediate shaft locks the 54-tooth gear to that speed. The external mesh reverses direction at the motor.', math:'n_{24}=-640(54/24)=-1440\\ \\mathrm{rpm}'},
      ],
      check:'Starting at a motor speed of −1440 rpm gives +640 rpm at the intermediate shaft and +160 rpm at the ring. The net speed reduction is nine to one.',
    }},
  ],
} satisfies Assessment
