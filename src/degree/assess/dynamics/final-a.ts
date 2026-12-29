import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Dynamics · Final A', minutes:160,
  description:'State the body and the moment point for each balance. Treat links as rigid and ignore bearing losses unless specified. For candidate rolling motion, check the direction of friction as well as its size.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A slender instrument arm 1.20 m long has a linear mass density that increases toward its tip. The pivot lies 0.30 m from the light end, perpendicular to the arm. Compute its mass moment of inertia about that pivot. Treat the arm as a line distribution.',
      math:String.raw`\lambda(x)=(2+5x)\ \mathrm{kg/m},\quad 0\le x\le1.20\ \mathrm m\quad (x\ \text{in m})`,
      label:'Pivot inertia', unit:'kg·m²', value:1.692, abs:0.003,
      slips:[
        {value:1.26,feedback:'This treats the 6 kg arm as uniform. The higher density near the far tip changes the moment integral.'},
        {value:3.744,feedback:'This uses the light end as pivot. The required squared distance is measured from x = 0.30 m.'},
      ],
      hint:'Use the perpendicular distance from each mass slice to the actual pivot. Keep the density tied to the original coordinate.',
      solution:[
        {text:'The zeroth, first and second mass integrals about the light end give the inputs to the shifted integral.',math:String.raw`m=\int_0^{1.2}\lambda\,dx=6,\quad\int_0^{1.2}x\lambda\,dx=4.32,\quad\int_0^{1.2}x^2\lambda\,dx=3.744`},
        {text:'Expand the squared distance from the pivot in meters.',math:String.raw`I_P=\int_0^{1.2}(x-0.30)^2\lambda\,dx=3.744-0.60(4.32)+0.09(6)=1.692\ \mathrm{kg\,m^2}`},
      ],
      check:'The mass center is 0.72 m from the light end. Its own inertia 0.6336 kg·m² plus 6(0.42)² recovers the pivot result.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'An accelerating planar link is pinned at A to a moving actuator. The pin acceleration is nonzero and is not parallel to r, the vector from A to the mass center G. Let IA and IG denote inertias about A and G, and aG the inertial acceleration of G. Which expression always gives the external moment about A? Use the out-of-plane component of each cross product.',
      correct:2,
      options:[
        {text:'IA α',feedback:'The material pin accelerates. Its acceleration has a nonzero moment contribution about A for the stated geometry.'},
        {text:'IG α',feedback:'The moments here are taken about A. The mass-center force resultant has a moment arm from A to G.'},
        {text:'IG α + r × (m aG)',feedback:'Moving the point of moment summation from G to A adds the moment of the net actual force about A.'},
        {text:'IA α + r × (m aG)',feedback:'The term involving aG already includes the relative tangential acceleration. Using IA as well would count that part twice.'},
      ],
      hint:'Start at the mass center and transfer the moment of the resultant force to A.',
      solution:[
        {text:'The mass-center balance and the force equation hold in the inertial frame.',math:String.raw`\sum M_G=I_G\alpha,\qquad\sum\mathbf F=m\mathbf a_G`},
        {text:'Translate the external moments by the vector from A to G.',math:String.raw`\sum M_A=I_G\alpha+(\mathbf r_{G/A}\times m\mathbf a_G)_z`},
      ],
      check:'An equivalent form uses IA with the acceleration of A itself. The familiar fixed-pin formula follows when that acceleration vanishes.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A uniform solid cylinder of mass 6 kg and radius 0.20 m rests on a level surface. A horizontal 18 N force acts to the right through its axle. A clockwise motor couple of 1.20 N·m acts simultaneously. Assume rolling without slip is possible. Find the required signed friction force on the cylinder, positive right.',
      label:'Static friction', unit:'N', value:-2, abs:0.005,
      slips:[
        {value:-6,feedback:'That is the friction needed for the center pull alone. The clockwise motor couple also contributes to rolling.'},
        {value:2,feedback:'Rightward friction adds a counterclockwise moment at the bottom. Verify the required direction against the rolling condition.'},
      ],
      hint:'Write translation to the right and moments about the center with counterclockwise positive. Eliminate angular acceleration using the no-slip relation.',
      solution:[
        {text:'A rightward contact force f produces a positive moment. Rolling toward the right requires negative angular acceleration for positive center acceleration.',math:String.raw`6a=18+f,\quad(0.12)\alpha=0.20f-1.20,\quad\alpha=-a/0.20`},
        {text:'Substitute a into the moment equation and solve for f.',math:String.raw`-0.10(18+f)=0.20f-1.20\quad\Rightarrow\quad f=-2.00\ \mathrm N`},
      ],
      check:'The resulting acceleration is 2.667 m/s² to the right. Rolling requires available static friction of at least 2 N under these loads.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A horizontal flywheel turns at +8 rad/s on a fixed axis with axial inertia 0.60 kg·m². During the next 0.40 s a brake applies a negative torque with triangular time history, zero at both ends and a −12 N·m peak midway. A constant +1.5 N·m drive remains active. Neglect other torques. Find the signed final angular velocity.',
      label:'Final angular velocity', unit:'rad/s', value:5, abs:0.008,
      slips:[
        {value:4,feedback:'This accounts for the brake alone. The drive continues to add angular impulse.'},
        {value:1,feedback:'Treating peak brake torque as constant doubles its actual impulse.'},
      ],
      hint:'Find the signed areas of the two torque traces. Add them to the initial angular momentum.',
      solution:[
        {text:'The brake triangle has half the area of its bounding rectangle. The drive torque contributes a positive rectangular area.',math:String.raw`\int M\,dt=-\tfrac12(12)(0.40)+1.50(0.40)=-1.80\ \mathrm{N\,m\,s}`},
        {text:'The fixed-axis inertia stays constant.',math:String.raw`\omega_f=8+\frac{-1.80}{0.60}=+5.00\ \mathrm{rad/s}`},
      ],
      check:'The initial angular momentum is 4.80 kg·m²/s. Losing 1.80 leaves 3.00 kg·m²/s, so no reversal occurs.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A cable winds around a drum whose effective take-up radius changes with rotation. The drum axis is fixed, and positive θ winds cable in. The free straight segment shortens at the same rate that cable is taken up. At θ = 2 rad with θ̇ = 4 rad/s and θ̈ = −1.5 rad/s², find the signed acceleration of the free segment length. A positive answer means its length rate is increasing.',
      math:String.raw`\frac{ds_{\rm wound}}{d\theta}=r(\theta)=0.080+0.010\theta\quad(\mathrm m)`,
      label:'Free-length acceleration', unit:'m/s²', value:-0.01, abs:0.00003,
      slips:[
        {value:0.15,feedback:'The effective radius changes as the drum turns. Differentiate the radius factor in the take-up speed.'},
        {value:0.01,feedback:'The cable being wound and the free segment have opposite length changes.'},
      ],
      hint:'The free length plus the wound length is constant. Differentiate the product of effective radius and angular speed.',
      solution:[
        {text:'At this instant the effective radius is 0.100 m. The free length ℓ obeys the negative of the winding speed.',math:String.raw`\dot\ell=-r(\theta)\dot\theta,\qquad\ddot\ell=-r\ddot\theta-r'(\theta)\dot\theta^2`},
        {text:'The increasing radius slightly outweighs the angular deceleration.',math:String.raw`\ddot\ell=-0.100(-1.5)-0.010(4)^2=-0.0100\ \mathrm{m/s^2}`},
      ],
      check:'The free segment is already shrinking at 0.400 m/s. Its rate becomes slightly more negative at this instant.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'An axisymmetric rotor spins steadily about its horizontal symmetry axis through its fixed mass center. The axis precesses at constant positive rate about fixed +z. At this instant spin angular momentum points along +x. What direction and instantaneous power describe the net external torque on the rotor?',
      correct:0,
      options:[
        {text:'Along +y with zero instantaneous mechanical power',feedback:'The spin momentum turns toward +y. The torque is perpendicular to the spin and precession angular velocities.'},
        {text:'Along −y with zero instantaneous mechanical power',feedback:'That direction corresponds to the rotor’s opposite reaction on its support. The question asks for torque on the rotor.'},
        {text:'Along +x with positive mechanical power',feedback:'Axial torque would change spin magnitude. The spin speed is specified as constant.'},
        {text:'Along +z with positive mechanical power',feedback:'The transverse momentum along the fixed precession axis is constant. It has no changing component along z.'},
      ],
      hint:'Differentiate the spin momentum vector using the precession angular velocity. Test power by taking a dot product with total angular velocity.',
      solution:[
        {text:'The transverse angular momentum is constant for this steady, perpendicular geometry. Only the spin contribution changes direction.',math:String.raw`\mathbf M=\boldsymbol\Omega\times\mathbf H_s,\qquad\hat{\mathbf z}\times\hat{\mathbf x}=\hat{\mathbf y}`},
        {text:'The rotor angular velocity lies in the xz plane. Its dot product with a y-directed torque is zero.',math:String.raw`P=\mathbf M\cdot\boldsymbol\omega=0`},
      ],
      check:'Reversing the spin direction reverses the steering torque, even with the precession rate unchanged.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'On a level circular track of radius 50 m, a vehicle at 15 m/s requests a simultaneous deceleration of 6 m/s². The contact model allows any resultant horizontal force up to 0.70 times the weight, with no other horizontal forces. Take g = 10 m/s². Which conclusion follows?',
      correct:3,
      options:[
        {text:'The command is feasible because 6 m/s² is below 7 m/s².',feedback:'The same contact force must also turn the velocity vector. The braking requirement is only one component.'},
        {text:'The command is feasible because the inward acceleration is only 4.5 m/s².',feedback:'The deceleration perpendicular to the inward direction also consumes available horizontal force.'},
        {text:'It exceeds the bound because the required acceleration is 10.5 m/s².',feedback:'The two components act perpendicular to one another. Adding their magnitudes overstates the requirement.'},
        {text:'It exceeds the bound because the required acceleration is 7.5 m/s².',feedback:'Combining 6 m/s² tangentially and 4.5 m/s² inward gives 7.5, exceeding the available 7.0.'},
      ],
      hint:'Treat the friction bound as a limit on the vector magnitude. Compute normal acceleration from speed and curvature.',
      solution:[
        {text:'The required normal acceleration and tangential deceleration are orthogonal.',math:String.raw`a_n=v^2/\rho=4.50\ \mathrm{m/s^2},\qquad |a_t|=6.00\ \mathrm{m/s^2}`},
        {text:'Their vector sum exceeds the stated force capacity per unit mass.',math:String.raw`\sqrt{a_n^2+a_t^2}=7.50>0.70g=7.00\quad(\mathrm{m/s^2})`},
      ],
      check:'At the same speed and radius the largest attainable braking magnitude under this bound is √(7² − 4.5²) ≈ 5.36 m/s².',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A small-motion mechanism uses an input rotation q in radians. At equilibrium its inertia at the input is 0.060 kg·m² before adding a moving carriage of mass 4 kg. Locally the carriage coordinate changes as x = 0.20q m and a spring extends by 0.10q m. The unstressed spring has stiffness 2000 N/m. A parallel input torsion spring adds 2.0 N·m/rad. Ignore damping and gravity. Find the small-oscillation angular frequency.',
      label:'Angular frequency', unit:'rad/s', value:10, abs:0.009,
      slips:[
        {value:Math.sqrt(22/.06),feedback:'The carriage contributes kinetic energy even though its motion is translational. Reflect its mass through the speed ratio.'},
        {value:Math.sqrt(82/.22),feedback:'The spring motion ratio is 0.10 m per radian. The carriage uses a different ratio.'},
      ],
      hint:'Write the kinetic and potential energies in terms of q and its time derivative. Each motion ratio appears squared in the equivalent coefficient.',
      solution:[
        {text:'The input inertia includes translational kinetic energy, and the effective stiffness combines both springs.',math:String.raw`J_{\rm eff}=0.060+4(0.20)^2=0.220,\qquad k_{\rm eff}=2+2000(0.10)^2=22.0`},
        {text:'The undamped linear equation is 0.220 times angular acceleration plus 22q equal to zero.',math:String.raw`\omega_n=\sqrt{22.0/0.220}=10.0\ \mathrm{rad/s}`},
      ],
      check:'The cyclic frequency is about 1.59 Hz. A frequency in rad/s uses the square root directly.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A particle of mass 0.80 kg follows a planar path about fixed O. Its measured polar data are given below, with positive θ counterclockwise. Compute the signed net moment of all forces about O.',
      math:String.raw`r=0.50\ \mathrm m,\quad\dot r=-0.20\ \mathrm{m/s},\qquad\dot\theta=6\ \mathrm{rad/s},\quad\ddot\theta=2\ \mathrm{rad/s^2}`,
      label:'Moment about O', unit:'N·m', value:-0.56, abs:0.0009,
      slips:[
        {value:0.4,feedback:'The instantaneous polar inertia mr² changes because the particle is moving inward. Differentiate the entire angular momentum.'},
        {value:1.36,feedback:'The radial speed is negative for inward motion. Its contribution to angular momentum change is negative.'},
      ],
      hint:'Use the time derivative of angular momentum about the fixed pole. Only the transverse force contributes to the applied moment.',
      solution:[
        {text:'The product of angular velocity and changing polar inertia has two rate contributions.',math:String.raw`M_O=\frac{d}{dt}(mr^2\dot\theta)=m(r^2\ddot\theta+2r\dot r\dot\theta)`},
        {text:'The negative inertia-rate contribution exceeds the positive angular-acceleration term.',math:String.raw`M_O=0.80[0.25(2)+2(0.50)(-0.20)(6)]=-0.560\ \mathrm{N\,m}`},
      ],
      check:'Transverse acceleration is −1.40 m/s². Its force times the 0.50 m radius gives the same moment.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A reciprocating mechanism repeats its position, speed and stored spring energy every shaft revolution. The input rotates forward with nonuniform speed. The only net energy sink is a viscous damper. Instantaneous drive torque changes sign. Which statement about one full revolution is valid?',
      correct:1,
      options:[
        {text:'A negative drive torque at any instant implies negative net work over the cycle.',feedback:'A negative interval can return energy while the net angular integral remains positive.'},
        {text:'The angle integral of drive torque equals the damping energy dissipated during the cycle.',feedback:'All stored energies recover their starting values. The drive supplies precisely the cycle loss in the stated model.'},
        {text:'A positive time average of torque alone determines net work without any speed information.',feedback:'Work integrates torque against angle. A time average alone misses its correlation with shaft speed.'},
        {text:'The root-mean-square torque multiplied by 2π equals the cycle work.',feedback:'Squaring removes the torque sign, and a time RMS weights the nonuniform rotation differently.'},
      ],
      hint:'Integrate the instantaneous power balance over one cycle. Decide which terms are total derivatives of periodic quantities.',
      solution:[
        {text:'The kinetic and spring energy changes integrate to zero. The damper absorbs nonnegative energy.',math:String.raw`\int_0^{\mathcal T}T\omega\,dt=\int_0^{\mathcal T}c\dot x^2\,dt`},
        {text:'With positive forward rotation, dθ = ω dt gives the drive work directly.',math:String.raw`W_{\rm drive}=\int_{\theta_0}^{\theta_0+2\pi}T\,d\theta`},
      ],
      check:'If the damper were removed and no other losses replaced it, a periodic cycle would require zero net work even with large positive and negative torques.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A drive pulls a slider horizontally along x from 0 to 3 m. The drive force is F = (12 + 4x) N and the slider speed is v = (2 + x) m/s with x in meters. Other loads enforce the prescribed speed profile. Find the time-averaged mechanical power supplied by this drive over the move.',
      label:'Mean drive power', unit:'W', value:54/Math.log(2.5), abs:0.065,
      slips:[
        {value:63,feedback:'The product of endpoint-average force and endpoint-average speed uses an incorrect transit time.'},
        {value:72,feedback:'A simple average of the endpoint powers does not account for the speed profile and time spent along the path.'},
      ],
      hint:'Integrate the force over position for work. Find travel time from the reciprocal speed, then divide.',
      solution:[
        {text:'The force is linear in position, so the trapezoidal work is exact.',math:String.raw`W=\int_0^3(12+4x)\,dx=54.0\ \mathrm J`},
        {text:'The speed changes with position. Integrate dt = dx/v before taking the time average.',math:String.raw`\Delta t=\int_0^3\frac{dx}{2+x}=\ln(5/2)\ \mathrm s,\qquad \bar P=\frac{54}{\ln(5/2)}=58.93\ \mathrm W`},
      ],
      check:'The instantaneous drive power rises from 24 to 120 W. It spends more time near the low-speed end of the path.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A flat rotor is statically balanced about its shaft. Two equal small masses are then added at diametrically opposite points, each at radius r, in the same plane. Treat them as particles of mass m. What happens to the mass center and axial mass moment of inertia?',
      correct:2,
      options:[
        {text:'The mass center stays on the shaft and axial inertia is unchanged.',feedback:'Opposite position vectors cancel in the first moment. The squared radii in axial inertia are both positive.'},
        {text:'The center shifts by r and axial inertia increases by mr².',feedback:'Both equal masses must be included. Their vector first moments cancel.'},
        {text:'The center stays on the shaft and axial inertia increases by 2mr².',feedback:'The additions cancel in static imbalance but add equally to the second moment about the shaft.'},
        {text:'The center stays on the shaft and axial inertia decreases by 2mr².',feedback:'Every added positive mass away from the shaft contributes positive axial inertia.'},
      ],
      hint:'Evaluate the first vector moment and the second scalar moment of the added pair independently.',
      solution:[
        {text:'Opposite position vectors of equal mass contribute zero net first moment in the rotor plane.',math:String.raw`m\mathbf r+m(-\mathbf r)=\mathbf0`},
        {text:'Each added particle has the same squared distance from the shaft.',math:String.raw`\Delta I_z=mr^2+mr^2=2mr^2`},
      ],
      check:'At a given angular speed the assembly stores more rotational energy. Static balance cannot measure that increase.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two smooth particles of masses 2 and 3 kg collide in a plane without significant external impulse. The unit normal from the first to the second is (0.6, 0.8) at contact. The incoming velocities are (5, 4) and (1, 2) m/s. With normal restitution e = 0.50, find the kinetic energy lost by the pair.',
      label:'Energy loss', unit:'J', value:7.2, abs:0.009,
      slips:[
        {value:9,feedback:'This uses the full relative speed. Smooth contact changes only the normal part of relative motion.'},
        {value:4.8,feedback:'Energy depends on speed squared. The lost fraction of normal relative energy is 1 − e².'},
      ],
      hint:'Project the closing velocity on the contact normal. Remove the center-of-mass motion with the reduced mass.',
      solution:[
        {text:'The closing speed is 4 m/s along the normal and the reduced mass is 1.20 kg.',math:String.raw`u_n=(4,2)\cdot(0.6,0.8)=4,\qquad \mu=2(3)/(2+3)=1.2`},
        {text:'The outgoing separation speed is 2 m/s. Subtract the remaining normal relative kinetic energy.',math:String.raw`\Delta K_{\rm lost}=\tfrac12(1.2)(4^2-2^2)=7.20\ \mathrm J`},
      ],
      check:'The tangential velocity difference remains unchanged. Even a perfectly inelastic normal collision would leave energy in that component.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A rotor of mass 4 kg turns about fixed shaft O in a vertical xy plane. At one instant its mass center is displaced (0.20, 0.10) m from O. It has counterclockwise angular velocity 5 rad/s and angular acceleration −6 rad/s². Gravity acts downward, and the drive supplies a pure couple. The only other force is the shaft reaction. Find the horizontal component of the force on the rotor from the shaft.',
      label:'Horizontal reaction', unit:'N', value:-17.6, abs:0.03,
      slips:[
        {value:-20,feedback:'This is only the centripetal contribution. Angular acceleration also has a horizontal component because the center is above O.'},
        {value:17.6,feedback:'This sign gives the equal and opposite force the rotor exerts on the shaft.'},
      ],
      hint:'Find the mass-center acceleration from the fixed-axis kinematics. A pure couple contributes no net horizontal force.',
      solution:[
        {text:'Use horizontal right and vertical up. The tangential horizontal term is −αy and the inward term is −ω²x.',math:String.raw`a_{Gx}=-(-6)(0.10)-5^2(0.20)=-4.40\ \mathrm{m/s^2}`},
        {text:'The shaft reaction is the only horizontal force on the body.',math:String.raw`R_x=ma_{Gx}=4(-4.40)=-17.60\ \mathrm N`},
      ],
      check:'With no angular acceleration the reaction would be 20 N to the left. Clockwise angular acceleration reduces that demand by 2.4 N.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'Two tracked points on the same rigid planar link have displacement from A to B of (0.3, 0.4) m. A’s measured velocity is (1, 2) m/s. Which proposed velocity of B could belong to that link at this instant?',
      correct:0,
      options:[
        {text:'(−0.6, 3.2) m/s',feedback:'Its difference from A’s velocity is (−1.6, 1.2), perpendicular to the displacement and consistent with +4 rad/s.'},
        {text:'(1.3, 2.4) m/s',feedback:'The velocity difference is parallel to the link and would increase its length.'},
        {text:'(−1.6, 1.2) m/s',feedback:'This vector alone is perpendicular to the link. Subtract A’s velocity before testing rigid compatibility.'},
        {text:'(2.6, 3.2) m/s',feedback:'Both components of the relative velocity point along positive components of the separation. Their dot product cannot vanish.'},
      ],
      hint:'Differentiate the squared distance between A and B. Test velocity differences rather than individual velocities.',
      solution:[
        {text:'Rigidity requires a perpendicular relative velocity.',math:String.raw`\frac{d}{dt}|\mathbf r_{B/A}|^2=2\mathbf r_{B/A}\cdot(\mathbf v_B-\mathbf v_A)=0`},
        {text:'With B at (−0.6, 3.2) m/s, the velocity difference has zero axial projection.',math:String.raw`0.3(-1.6)+0.4(1.2)=0`},
      ],
      check:'This condition is sufficient for two distinct points in a planar rigid velocity field. The rotation rate also follows from either nonzero component.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A 3 kg plate moving freely on a smooth horizontal table has mass-center velocity (2, 0) m/s and counterclockwise angular speed 3 rad/s. The inertia about its mass center is 0.40 kg·m². A short horizontal impulse (0, 4) N·s acts at a point 0.20 m to the left of the center. Ignore any change of orientation during impact. Find the change in total kinetic energy, final minus initial.',
      label:'Energy change', unit:'J', value:8/3-1.6, abs:0.002,
      slips:[
        {value:8/3,feedback:'Translational kinetic energy rises by this amount. The impulse also changes spin about the center.'},
        {value:-1.6,feedback:'This is the rotational energy change alone. The mass center also gains a transverse velocity.'},
      ],
      hint:'Apply linear impulse to the center and angular impulse about the center. Use the new translational and angular speeds in separate energy terms.',
      solution:[
        {text:'The impulse adds 4/3 m/s in y and delivers a clockwise angular impulse of −0.80 N·m·s.',math:String.raw`\mathbf v'_G=(2,4/3),\qquad\omega'=3-\frac{0.20(4)}{0.40}=1\ \mathrm{rad/s}`},
        {text:'The unchanged x speed drops out of the energy difference.',math:String.raw`\Delta K=\tfrac12(3)(4/3)^2+\tfrac12(0.40)(1^2-3^2)=1.067\ \mathrm J`},
      ],
      check:'The original rotational energy falls by 1.60 J. The translational gain of 2.667 J is larger, giving a positive total change.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A rigid bar in the xy plane has instantaneous offset rB/A = (0.50, 0.25) m. The angular velocity is −4 rad/s and A accelerates at (−2, 3) m/s². End B slides in a fixed straight horizontal guide. Determine the signed angular acceleration, taking counterclockwise as positive.',
      label:'Angular acceleration', unit:'rad/s²', value:2, abs:0.005,
      slips:[
        {value:-6,feedback:'The vertical component of centripetal acceleration is nonzero. Include −ω²y in the guide constraint.'},
        {value:8,feedback:'The guide constrains the absolute vertical acceleration of B. Include the vertical acceleration of A before solving.'},
      ],
      hint:'Use only the vertical component of the rigid acceleration relation. The fixed straight guide gives a zero on that side.',
      solution:[
        {text:'For a planar bar the y component of the angular-acceleration term is α times the x offset.',math:String.raw`a_{By}=a_{Ay}+\alpha x_{B/A}-\omega^2y_{B/A}=0`},
        {text:'Insert the measured values and solve the vertical constraint.',math:String.raw`0=3+0.50\alpha-16(0.25)\quad\Rightarrow\quad\alpha=+2.00\ \mathrm{rad/s^2}`},
      ],
      check:'The horizontal acceleration is free to take the resulting value of −10.5 m/s². A straight guide does not require a constant sliding speed.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'A wheel moves right on a stationary horizontal surface and spins clockwise fast enough for its lowest point to slide left. The normal force and kinetic friction coefficient are positive. What does the friction force do to the wheel at that instant?',
      correct:1,
      options:[
        {text:'It acts left and increases the clockwise spin.',feedback:'Kinetic friction opposes the contact point’s slip relative to the ground. That slip is leftward.'},
        {text:'It acts right and gives a counterclockwise moment about the center.',feedback:'The bottom point slides left. Rightward friction there accelerates the center forward and opposes the excessive clockwise spin.'},
        {text:'It acts right and supplies a clockwise moment about the center.',feedback:'The lever arm points down from the center. Its cross product with a rightward force is counterclockwise.'},
        {text:'It vanishes at this combination of translation and spin.',feedback:'The given contact point has a nonzero slip speed. A kinetic friction law uses the relative contact velocity.'},
      ],
      hint:'Sketch the velocity of the piece of tread touching the ground, then take the moment of the opposing force about the axle.',
      solution:[
        {text:'The stated slip is toward negative x. A positive kinetic friction force F acts on the wheel.',math:String.raw`v_{\rm slip}<0,\qquad F_x>0`},
        {text:'The contact radius points downward, so the force has positive out-of-plane moment.',math:String.raw`(-R\hat{\mathbf j})\times(F_x\hat{\mathbf i})=RF_x\hat{\mathbf k}`},
      ],
      check:'The total kinetic power from friction is F times the negative slip speed. Friction can speed up translation while removing rotational energy and dissipating energy overall.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A rigid body under an unknown applied moment about its mass center has principal moments (2, 3, 4) kg·m² in a right-handed body frame. At one instant its angular velocity components are (1, −2, 5) rad/s. The derivatives of these body components are (3, 0, −1) rad/s². Compute the first component of the applied moment about the mass center in the body frame.',
      label:'First moment component', unit:'N·m', value:-4, abs:0.009,
      slips:[
        {value:6,feedback:'This differentiates the components without accounting for rotation of their basis. Include ω × H.'},
        {value:16,feedback:'The transport term has the order ω crossed with H. Reversing the order reverses its sign.'},
      ],
      hint:'Compute the principal-axis angular momentum components. The inertial derivative adds a cross product to the derivative of body components.',
      solution:[
        {text:'Body components change both because angular momentum changes and because the axes turn. The applied moment equals the inertial derivative. Express that derivative in the rotating principal basis.',math:String.raw`\mathbf M_G=\left(\frac{d\mathbf H_G}{dt}\right)_{\rm body}+\boldsymbol\omega\times\mathbf H_G`},
        {text:'The first component of the angular momentum derivative in the moving basis is 6 N·m. The angular momentum vector is (2, −6, 20) in SI units.',math:String.raw`(\boldsymbol\omega\times\mathbf H)_1=(-2)(20)-5(-6)=-10\ \mathrm{N\,m}`},
        {text:'Add the two contributions in the same component order.',math:String.raw`M_1=I_1\dot\omega_1+(I_3-I_2)\omega_2\omega_3=6-10=-4.00\ \mathrm{N\,m}`},
      ],
      check:'The transport contribution can have opposite sign to the angular acceleration. It would vanish in this component if the other two principal inertias matched.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An ideal reciprocating drive moves a slider with x = 0.040 cos θ m at uniform positive shaft speed ω = 30 rad/s. A viscous damper of coefficient 80 N·s/m acts along x. All other moving or elastic elements return to their starting states each revolution, and no other energy is lost. What is the mean drive torque over a revolution?',
      label:'Mean torque', unit:'N·m', value:1.92, abs:0.004,
      slips:[
        {value:3.84,feedback:'This uses the peak squared speed. The mean of sine squared over a full turn is one half.'},
        {value:57.6,feedback:'This is the mean dissipated power in watts. Divide by the uniform angular speed to find torque.'},
      ],
      hint:'Over a full turn only damping consumes net work. Compute the cycle mean of the squared slider velocity.',
      solution:[
        {text:'The velocity is sinusoidal with amplitude 1.20 m/s. The damper dissipates power c times the squared speed.',math:String.raw`\overline P=80(1.20)^2\langle\sin^2\theta\rangle=57.6\ \mathrm W`},
        {text:'The shaft speed is constant, so mean drive power equals mean torque times angular speed.',math:String.raw`\overline T=57.6/30=1.920\ \mathrm{N\,m}`},
      ],
      check:'The net work per turn is 2π times this torque, about 12.06 J. No peak torque can be inferred without the inertia and spring forces.',
    }},
  ],
} satisfies Assessment
