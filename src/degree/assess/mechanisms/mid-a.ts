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
      prompt:'Two external involute spur gears retain their base circles as the center distance increases slightly. Valid contact continues. The pinion now turns 25% faster at the same positive input power. For steady, frictionless operation, what changes occur in the working pressure angle and the total normal force across all contacting tooth pairs?',
      correct:3,
      options:[
        {text:'The angle falls and normal force falls by 20%.',feedback:'The normal force does fall. Increasing center distance reduces the cosine of the working angle, so the angle itself increases.'},
        {text:'The angle rises and normal force stays fixed.',feedback:'Fixed base radius gives a fixed normal-force lever arm. Fixed power at a higher speed means less torque on that arm.'},
        {text:'The angle rises and normal force falls by 25%.',feedback:'The torque ratio is the reciprocal of the speed ratio. A factor of 1.25 in speed gives 0.80 in force.'},
        {text:'The angle rises and normal force falls by 20%.',feedback:'The line of action remains tangent to the base circles. Its moment arm stays fixed as torque falls to 80% of its former value.'},
      ],
      hint:'Separate geometry from loading. Use the base circles to find the angle trend, then relate power to torque and torque to the total normal load.',
      solution:[
        {text:'The two base radii stay fixed. Larger center distance a therefore requires a larger working pressure angle.',math:String.raw`\cos\alpha_w=\frac{r_{b1}+r_{b2}}{a}`},
        {text:'Every mesh normal acts along the common tangent. Its lever arm about the pinion center is the base radius. At constant power the force scales inversely with speed.',math:String.raw`F_n=\frac{P}{\omega r_{b1}},\qquad \frac{F_{n,2}}{F_{n,1}}=\frac1{1.25}=0.80`},
      ],
      check:'Multiplying the new force ratio by the new speed ratio gives one, as required for unchanged power at the same base radius.',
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
      prompt:'A frictionless slider-crank has slider position x positive to the right and crank angle θ positive counterclockwise. At outer dead center θ = 0, the first derivative of x is zero and its second derivative is −0.150 m/rad². A constant external force of +500 N acts on the slider. At θ = +0.020 rad, what is the first-order estimate of the torque this force contributes to the crank coordinate? Ignore inertia.',
      correct:1,
      options:[
        {text:'+1.50 N·m',feedback:'That would balance the slider force. The question asks for the torque contributed by the force itself.'},
        {text:'−1.50 N·m',feedback:'Just past alignment a positive crank increment moves the slider to the left. The applied force opposes that motion.'},
        {text:'0 N·m',feedback:'The slider derivative vanishes exactly at alignment. Its nonzero slope there gives a first-order torque just away from alignment.'},
        {text:'−75.0 N·m',feedback:'Multiplying force by the second derivative gives the slope of the torque at alignment. Include the small angle increment to estimate the torque.'},
      ],
      hint:'Estimate dx/dθ near zero from the given curvature. Equate work by the slider force to work by its generalized torque for a virtual crank rotation.',
      solution:[
        {text:'The derivative changes from zero with the specified local curvature.',math:String.raw`x'(\theta)\approx x'(0)+x''(0)\theta=-0.150(0.020)=-0.00300\ \mathrm{m/rad}`},
        {text:'The work signs must agree for the same virtual motion. A positive angle change gives negative work here.',math:String.raw`Q_\theta\,\delta\theta=F_x\,\delta x,\qquad Q_\theta\approx500(-0.00300)=-1.50\ \mathrm{N\,m}`},
      ],
      check:'The local approximation changes sign across dead center. On the approach, positive rotation carries the slider to the right and the same applied force helps the crank.',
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
      prompt:'An unloaded spur gear model gives a theoretical contact path of 10.40 mm along the line of action. Tip relief removes the final 0.26 mm of contact for each pair under the specified load. The remaining interval is continuous, with base pitch 6.50 mm. Assume steady rotation, no deflection outside this model and one or two pairs in contact apart from transition instants. What percentage of a mesh period has just one pair in contact?',
      label:'Single-pair share', unit:'%', value:100*(2*650-(1040-26))/650, abs:0.06,
      slips:[
        {value:40,feedback:'This is the single-pair share before the relief shortens the active path.'},
        {value:56,feedback:'The part of the mean count above one measures time with a second pair. The question asks for the rest of the period.'},
      ],
      hint:'Measure active contact length in base pitches. During the one-pair and two-pair intervals the two possible counts have that weighted mean.',
      solution:[
        {text:'The given relief is already a distance along the contact path. Remove it once from each pair’s total travel.',math:String.raw`L=10.40-0.26=10.14\ \mathrm{mm}`},
        {text:'At steady speed a new pair enters every base pitch. The average simultaneous pair count follows from how long each pair remains active.',math:String.raw`\epsilon=\frac{10.14}{6.50}=1.56`},
        {text:'If f is the single-pair fraction, the other fraction carries two pairs. Solve their weighted average.',math:String.raw`f+2(1-f)=1.56\quad\Longrightarrow\quad f=0.44=44\%`},
      ],
      check:'The overlap stretches for 10.14 − 6.50 = 3.64 mm of each 6.50 mm advance. That leaves 2.86 mm, or 44%, with one pair.',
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
