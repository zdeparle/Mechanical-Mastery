import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Dynamics · Final B', minutes:160,
  description:'Trace forces, moment arms and velocity constraints before applying energy methods. In the plane take x right and y up with counterclockwise positive unless a problem defines another convention.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A uniform planar annulus is cut from a single material. An analyst proposes finding the inertia about a parallel off-center axis by adding the full product of total mass and distance squared to the catalog inertia. The catalog axis is perpendicular to the annulus plane and passes through a point on the outer rim. What additional condition or step is essential?',
      correct:3,
      options:[
        {text:'The proposed shift is valid for any pair of parallel axes as long as the distance is perpendicular to both.',feedback:'The simple positive shift begins at a mass-center axis. The catalog value already contains an offset.'},
        {text:'The proposed shift is always valid because an annulus has radial symmetry.',feedback:'Radial symmetry places the mass center at the geometric center. It does not move that center onto a rim axis.'},
        {text:'Subtract mass times the squared distance between the two axes for every shift toward the center.',feedback:'The difference of squared distances to the mass center is generally different from the squared distance between the axes.'},
        {text:'Recover the mass-center inertia, then add the shift from that axis to the target.',feedback:'Removing the old center offset and adding the new one preserves the correct reference for the parallel-axis theorem.'},
      ],
      hint:'Write both inertias separately in terms of the same central inertia. Compare the two offset terms.',
      solution:[
        {text:'Let d₁ and d₂ be perpendicular distances from the mass-center axis to the two axes in question.',math:String.raw`I_1=I_G+md_1^2,\qquad I_2=I_G+md_2^2`},
        {text:'Subtract the old shift and add the new one.',math:String.raw`I_2=I_1+m(d_2^2-d_1^2)`},
      ],
      check:'Two diametrically opposite rim axes perpendicular to the plane have equal inertia although the axes are separated by a full diameter.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A uniform 0.90 m rod of mass 6 kg turns about a fixed frictionless pin at its left end in a vertical plane. It is horizontal and points right at the instant of interest, with angular velocity +4 rad/s and angular acceleration +5 rad/s². Only gravity, a motor couple and the pin reaction act. Use g = 9.80 m/s². Find the vertical reaction of the pin on the rod, upward positive.',
      label:'Pin reaction', unit:'N', value:72.3, abs:0.09,
      slips:[
        {value:58.8,feedback:'The rod’s mass center has upward tangential acceleration. Pin force must exceed its static value.'},
        {value:85.8,feedback:'The resultant force accelerates the midpoint of this uniform rod. Use half the rod length as the lever arm in the acceleration.'},
      ],
      hint:'Find the acceleration of the mass center, which is halfway along the horizontal rod. The drive couple supplies no resultant force.',
      solution:[
        {text:'At the stated angle the centripetal term is horizontal. The angular acceleration gives the vertical component.',math:String.raw`a_{Gy}=0.45(5)=2.25\ \mathrm{m/s^2}`},
        {text:'The pin reaction minus weight provides the net vertical force.',math:String.raw`R_y=6(9.80+2.25)=72.30\ \mathrm N`},
      ],
      check:'The angular speed enters the horizontal pin reaction at this instant. Reversing that speed without changing angular acceleration leaves the vertical reaction unchanged.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A rigid bar of length L connects two independently actuated tool tips A and B in a plane. The instantaneous offset of B relative to A has signed horizontal and vertical components x and y, with x² + y² = L². At x = 0.60 m, y = 0.80 m, ẋ = −1.20 m/s and ÿ = −2.0 m/s², what horizontal gap acceleration is required?',
      label:'Gap acceleration', unit:'m/s²', value:-13/12, abs:0.002,
      slips:[
        {value:8/3,feedback:'Keeping only position times acceleration omits both squared-rate terms from the rigid constraint.'},
        {value:4/15,feedback:'One speed is supplied. The other speed also enters the acceleration constraint and follows from the first derivative.'},
      ],
      hint:'Determine the second coordinate’s velocity from the constant length. Then use the second derivative of the same equation.',
      solution:[
        {text:'The squared-length derivative is zero and fixes the vertical rate.',math:String.raw`\dot y=-x\dot x/y=0.90\ \mathrm{m/s}`},
        {text:'The second derivative involves the sum of both squared rates.',math:String.raw`\ddot x=-\frac{\dot x^2+\dot y^2+y\ddot y}{x}=-\frac{1.44+0.81-1.60}{0.60}=-1.0833\ \mathrm{m/s^2}`},
      ],
      check:'The separation vector dotted with the acceleration difference gives −2.25 m²/s², the negative squared relative speed required for a fixed length.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A uniform disk of mass 3 kg and radius 0.15 m rests on a horizontal belt. The belt accelerates rightward at 1.8 m/s². The disk is free to translate and rotate, with no applied horizontal force except friction. What minimum coefficient of static friction permits no slip at the onset? Use g = 10 m/s².',
      label:'Minimum coefficient', unit:'', value:0.06, abs:0.00012,
      slips:[
        {value:0.18,feedback:'That accelerates the center with the belt as though rotation were blocked. Spin also supplies contact acceleration.'},
        {value:0.12,feedback:'Use the translation equation to obtain the friction force. The rotational contribution to tangential acceleration is twice the translation here.'},
      ],
      hint:'The acceleration of the disk’s lowest material point along the belt equals the belt acceleration. Resolve that acceleration into translation and rotation.',
      solution:[
        {text:'Friction to the right accelerates the center and gives positive angular acceleration. For a uniform disk the inertia is mR²/2.',math:String.raw`a_G=f/m,\qquad R\alpha=2f/m,\qquad a_G+R\alpha=1.80`},
        {text:'The required force is 1.80 N and normal force is 30 N.',math:String.raw`\mu_{s,\min}=\frac{f}{mg}=\frac{1.80}{3(10)}=0.0600`},
      ],
      check:'The center accelerates at 0.60 m/s². The rotational contribution at the contact is 1.20 m/s², for a combined 1.80 m/s².',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A planar rigid link is struck while attached to a frictionless pin fixed to ground. During the brief impact the unknown pin impulse can be substantial and gravity impulse is negligible. A particle delivers a known contact impulse. Which balance most directly finds the link’s angular velocity change without first solving for the pin impulse?',
      correct:0,
      options:[
        {text:'Angular impulse about the fixed pin for the link alone',feedback:'The pin impulse has zero moment about that same fixed point. The contact impulse still has its actual moment arm.'},
        {text:'Linear impulse for the particle and link together, omitting the pin',feedback:'The ground pin supplies an external impulse to that combined system.'},
        {text:'Angular impulse about the link’s mass center, omitting the pin',feedback:'The pin force need not pass through the mass center. Its impulse generally has a moment there.'},
        {text:'Conservation of kinetic energy of the link alone',feedback:'The contact impulse can transfer energy to or from the link. The pin’s lack of displacement does not prevent that transfer.'},
      ],
      hint:'Look for a fixed moment center through which the support impulse acts. Separate the support from the impact point.',
      solution:[
        {text:'At the ground pin O, the pin impulse has zero lever arm. The contact impulse J at P contributes its full moment.',math:String.raw`I_O(\omega^+-\omega^-)=(\mathbf r_{P/O}\times\mathbf J)_z`},
        {text:'This equation fixes the change in spin. A subsequent linear impulse balance would recover the support impulse if required.'},
      ],
      check:'If the contact impulse also passed through O, it would impart no angular impulse to the link despite its possible large magnitude.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A vehicle follows the planar path y = x³/48, with x and y in meters, at constant path speed 4.5 m/s. At x = 4.0 m, find the normal acceleration magnitude. Use the geometric curvature relation below.',
      math:String.raw`\kappa=\frac{|y''(x)|}{[1+y'(x)^2]^{3/2}}`,
      label:'Normal acceleration', unit:'m/s²', value:10.125/Math.sqrt(8), abs:0.004,
      slips:[
        {value:10.125,feedback:'The second derivative alone equals curvature only at a horizontal tangent. The slope here is nonzero.'},
        {value:0,feedback:'Constant speed eliminates tangential acceleration. Its direction still turns along this path.'},
      ],
      hint:'Use the spatial derivatives of y with respect to x to compute curvature. Then use the speed along the entire path.',
      solution:[
        {text:'In the given meter coordinates the first derivative is x²/16 and the second is x/8. At 4 m the slope is one.',math:String.raw`\kappa=0.50/(1+1^2)^{3/2}=0.17678\ \mathrm{m^{-1}}`},
        {text:'Normal acceleration is path speed squared times curvature.',math:String.raw`a_n=4.5^2\kappa=3.580\ \mathrm{m/s^2}`},
      ],
      check:'The radius of curvature is about 5.657 m. Using v² divided by that radius gives the same acceleration.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'An axisymmetric rotor has fixed center G and weight 120 N. Its spin momentum is 18 kg·m²/s along +y at this instant. The horizontal shaft precesses steadily at +1.20 rad/s about upward +z. Two bearings at y = ±0.25 m from G provide the only vertical forces besides the weight. They supply the full steering couple through these vertical forces. Find the upward force on the rotor at the positive-y bearing.',
      label:'Positive-y bearing force', unit:'N', value:16.8, abs:0.025,
      slips:[
        {value:103.2,feedback:'That is the force at the negative-y bearing. Check the direction of +z crossed with +y.'},
        {value:60,feedback:'Equal bearing forces support the weight but leave no net moment to turn the angular momentum.'},
      ],
      hint:'Find the required torque direction from the rotating spin momentum. Combine a vertical force balance and a moment balance about G.',
      solution:[
        {text:'The spin momentum turns toward negative x. The steady transverse angular momentum is constant.',math:String.raw`\mathbf M_G=1.20\hat{\mathbf z}\times18\hat{\mathbf y}=-21.6\hat{\mathbf x}\ \mathrm{N\,m}`},
        {text:'Upward force at positive y gives positive x moment. Solve both signed bearing equations.',math:String.raw`F_++F_-=120,\quad 0.25(F_+-F_-)=-21.6\quad\Rightarrow\quad F_+=16.8\ \mathrm N`},
      ],
      check:'The other bearing carries 103.2 N. Reversing precession would exchange these two reactions while preserving their sum.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A particle moves under a time-independent central potential U(r) with nonzero conserved angular momentum H. At radius r₀ the derivative of U alone vanishes. What can be concluded about a proposed circular orbit at r₀? Assume finite positive mass and radius.',
      correct:2,
      options:[
        {text:'It is a circular orbit because tangential acceleration is zero.',feedback:'Tangential acceleration vanishes on a circular orbit but the required inward acceleration remains nonzero.'},
        {text:'It is a circular orbit if U has a local minimum there.',feedback:'The centrifugal term enters the effective radial potential when angular momentum is nonzero. A minimum of U alone cannot supply the needed force.'},
        {text:'It is not a circular orbit because radial force vanishes while an inward force is required.',feedback:'For a nonzero transverse speed the centripetal acceleration cannot come from a vanishing radial potential gradient.'},
        {text:'The answer depends on the choice of zero for potential energy.',feedback:'An additive energy constant has no effect on force or the derivative of the effective potential.'},
      ],
      hint:'Require zero radial coordinate acceleration and constant nonzero transverse speed. Compare the inward force needed with the derivative of U.',
      solution:[
        {text:'For angular momentum H the effective potential includes a radius-dependent kinetic term.',math:String.raw`U_{\rm eff}=U(r)+H^2/(2mr^2),\qquad U_{\rm eff}'(r_0)=-H^2/(mr_0^3)<0`},
        {text:'A circular orbit would require a stationary effective potential. A particle released with zero radial speed there initially increases its radial coordinate.'},
      ],
      check:'If angular momentum vanished, a stationary point of U could instead describe rest. The problem excludes that case.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'An ideal variable-ratio mechanism is described by a single displacement q in meters. Its kinetic and potential energies are given below with SI coefficients. At q = 0.50 m it moves at q̇ = +2 m/s. A generalized force of +10 N acts in addition to the potential force. Find q̈.',
      math:String.raw`K=\tfrac12(3+4q^2)\dot q^2,\qquad V=6q^2\qquad(\mathrm J)`,
      label:'Generalized acceleration', unit:'m/s²', value:-1, abs:0.003,
      slips:[
        {value:1,feedback:'The effective mass varies with q. Differentiating only the speed term omits the inertia gradient.'},
        {value:-3,feedback:'The generalized momentum derivative includes the full mass derivative. Subtracting ∂K/∂q cancels half of its speed-squared term.'},
      ],
      hint:'Use the one-coordinate Lagrange equation. Compute both the time derivative of generalized momentum and the coordinate derivative of kinetic energy.',
      solution:[
        {text:'For effective mass M = 3 + 4q², the inertia gradient is M′ = 8q. The potential derivative is 12q.',math:String.raw`M\ddot q+\tfrac12 M'\dot q^2+12q=10`},
        {text:'At the specified state the effective mass is 4 kg and the velocity-dependent term is 8 N.',math:String.raw`4\ddot q+8+6=10\quad\Rightarrow\quad\ddot q=-1.00\ \mathrm{m/s^2}`},
      ],
      check:'The drive supplies 20 W. Potential energy rises at 12 W and kinetic energy at 8 W despite the decreasing speed, because the effective mass increases.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A balanced crank drives a translating slotted yoke through a frictionless pin in a straight vertical slot. At one dead center the pin lies on the horizontal line through the shaft and the yoke speed is zero. The pin still transmits a nonzero horizontal force. The crank rotates at constant speed, the shaft is fixed and no other in-plane force or torque acts except the motor and shaft reaction. Which result follows?',
      correct:1,
      options:[
        {text:'Shaft reaction and motor torque both vanish at dead center.',feedback:'The horizontal pin force remains nonzero. A balanced rotor needs a reaction to oppose it.'},
        {text:'Motor torque is zero at that instant, but the shaft reaction is nonzero.',feedback:'The pin force line crosses the shaft and contributes no moment. Translational equilibrium of the balanced crank still requires a shaft force.'},
        {text:'Motor torque equals pin force times full crank radius and the bearing reaction is zero.',feedback:'The full radius is not the perpendicular lever arm at dead center. The rotor center is stationary.'},
        {text:'The finite pin force requires finite drive power even with zero yoke speed.',feedback:'The pin velocity is perpendicular to its horizontal contact force at dead center. Instantaneous power from that contact vanishes.'},
      ],
      hint:'Take moments about the shaft separately from the force balance of the balanced rotating assembly.',
      solution:[
        {text:'The force from the slot acts along a line through the shaft. The rotor angular acceleration is zero, so the motor has no moment to balance.',math:String.raw`T+(\mathbf r\times\mathbf F)_z=0,\qquad\mathbf r\parallel\mathbf F\quad\Rightarrow\quad T=0`},
        {text:'The rotor mass center remains at rest at the shaft. Its reaction must cancel the nonzero contact force.',math:String.raw`\mathbf R=-\mathbf F`},
      ],
      check:'A shaft torque measurement alone cannot identify the instantaneous bearing load at this position.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A machine drives a horizontal 10 kg slider from x = 0 to x = 2.0 m against a 20 N constant resistance and a spring initially stretched 0.10 m. The spring stretches one additional meter per meter of slider travel and has stiffness 50 N/m. The slider starts at 1 m/s and finishes at 3 m/s. Find the positive work delivered by the drive.',
      label:'Drive work', unit:'J', value:190, abs:0.2,
      slips:[
        {value:180,feedback:'The spring starts with a preload. Its energy change includes a cross term between the original extension and the travel.'},
        {value:150,feedback:'The energy increase of slider plus spring excludes the work spent overcoming the constant resistance.'},
      ],
      hint:'Calculate kinetic change, spring energy change and resisting work separately. The initial spring extension is measured relative to the natural length.',
      solution:[
        {text:'The speed increase costs 40 J. Spring extension rises from 0.10 to 2.10 m.',math:String.raw`\Delta K=10(3^2-1^2)/2=40,\qquad\Delta V=25(2.10^2-0.10^2)=110\quad(\mathrm J)`},
        {text:'The resistance absorbs another 40 J over the two-meter move.',math:String.raw`W_{\rm drive}=40+110+20(2.0)=190\ \mathrm J`},
      ],
      check:'The spring force rises from 5 N to 105 N. Its average over 2 m gives the same stored-energy increase of 110 J.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A uniform thin triangular lamina has vertices (0,0), (0.60,0) and (0,0.40) m and total mass 9 kg. Find its mass moment of inertia about an axis perpendicular to its plane through the right-angle vertex.',
      label:'Vertex inertia', unit:'kg·m²', value:0.78, abs:0.001,
      slips:[
        {value:1.56,feedback:'The area is triangular. A uniform rectangular distribution would place more mass at large distances from the right-angle vertex.'},
        {value:0.54,feedback:'The contribution from the horizontal coordinate alone omits the y² part of the squared radial distance.'},
      ],
      hint:'Use the areal density. Integrate the contributions of x² and y² over the triangular domain, then add them for the perpendicular axis.',
      solution:[
        {text:'A vertical strip at x has height b(1 − x/a). With total mass m this gives the inertia about the y axis.',math:String.raw`I_y=\frac{2m}{ab}\int_0^a x^2 b(1-x/a)\,dx=\frac{ma^2}{6}`},
        {text:'An analogous horizontal strip gives mb²/6. Add the two orthogonal contributions.',math:String.raw`I_z=\frac{9}{6}(0.60^2+0.40^2)=0.780\ \mathrm{kg\,m^2}`},
      ],
      check:'The result corresponds to a radius of gyration of about 0.294 m, inside the largest vertex radius of 0.60 m.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A 12 kg cart moves right at 4 m/s. At one instant it receives material at 2 kg/s moving right at 7 m/s in the ground frame, and releases material at 2 kg/s moving left at 1 m/s in the same frame. There are no other external horizontal forces. Which instantaneous momentum statement is correct?',
      correct:0,
      options:[
        {text:'Net momentum flux into the cart is +16 N, so acceleration is +4/3 m/s².',feedback:'Equal mass rates make cart mass constant, but the two stream velocities differ. Their signed momentum fluxes give 2(7) − 2(−1).'},
        {text:'Net momentum flux is zero because the incoming and outgoing mass rates agree.',feedback:'Mass conservation alone cannot cancel fluxes carrying different velocities.'},
        {text:'Net momentum flux is +12 N because the two speed magnitudes differ by 6 m/s.',feedback:'The departing velocity is negative. Keep that sign when subtracting outward momentum flux.'},
        {text:'Acceleration is zero because both streams are internal to the cart.',feedback:'The given velocities describe material crossing the cart boundary. Transfers therefore enter the cart momentum balance.'},
      ],
      hint:'Use one common inertial axis for both stream velocities and include the sign of the outgoing velocity.',
      solution:[
        {text:'The retained mass is constant because the two mass rates agree. Momentum still crosses the boundary.',math:String.raw`m\dot v=2(7)-2(-1)=16\ \mathrm N`},
        {text:'Divide by the current mass to obtain the positive instantaneous acceleration.',math:String.raw`\dot v=16/12=4/3\ \mathrm{m/s^2}`},
      ],
      check:'The relative-velocity form gives 2(7 − 4) − 2(−1 − 4) = 16 N as well.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A sliding solid disk of mass 4 kg and radius 0.30 m on a fixed level track initially has center velocity +3.0 m/s and spin +2.0 rad/s. A constant counterclockwise couple of 0.60 N·m acts. Use kinetic friction coefficient 0.20, g = 10 m/s² and I = mR²/2. Find the time until the bottom point’s horizontal slip speed first reaches zero.',
      label:'First zero-slip time', unit:'s', value:0.72, abs:0.0009,
      slips:[
        {value:0.6,feedback:'The continuing applied couple changes angular acceleration during sliding. Omitting it makes slip fall too quickly.'},
        {value:1.5,feedback:'This is the time for the center to stop if sliding friction persists. Rolling compatibility compares contact velocity with the track.'},
      ],
      hint:'Compute slip as center speed plus R times signed angular velocity. Use its initial sign to choose kinetic friction and differentiate until the first zero.',
      solution:[
        {text:'The contact initially slides right at 3.60 m/s. Friction is 8 N left, so translation and spin have the following accelerations.',math:String.raw`a=-8/4=-2.0,\qquad\alpha=\frac{0.60-8(0.30)}{0.18}=-10.0\ \mathrm{rad/s^2}`},
        {text:'The horizontal slip rate is constant during this initial sliding phase.',math:String.raw`\dot v_{\rm slip}=a+R\alpha=-5.00\ \mathrm{m/s^2},\qquad t=3.60/5.00=0.720\ \mathrm s`},
      ],
      check:'At that instant v = 1.56 m/s and ω = −5.2 rad/s, so v + Rω = 0. Sustained rolling would require a separate check of static friction.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A pin P is rigidly attached to a bar rotating about fixed O at +5 rad/s. At this instant OP is (0.20, 0.40) m. P slides through a frictionless straight slot angled 45° counterclockwise from x in a plate constrained to translate horizontally without rotating. Find the signed horizontal velocity of the plate.',
      label:'Plate velocity', unit:'m/s', value:-3, abs:0.004,
      slips:[
        {value:-2,feedback:'The pin may also slide along the slot. Its horizontal component need not equal the plate speed.'},
        {value:-1,feedback:'The relative pin velocity must point along the positive-slope slot, so its x and y components are equal.'},
      ],
      hint:'Compute the pin velocity from the bar rotation. Subtract the plate translation and require the difference to lie in the slot.',
      solution:[
        {text:'The pin velocity is perpendicular to OP in the positive rotation direction.',math:String.raw`\mathbf v_P=5(-0.40,0.20)=(-2,1)\ \mathrm{m/s}`},
        {text:'With horizontal plate speed u, relative velocity is (−2 − u, 1). Its two components agree for a 45° slot.',math:String.raw`-2-u=1\quad\Rightarrow\quad u=-3.00\ \mathrm{m/s}`},
      ],
      check:'The pin slides at √2 m/s along the slot. Adding the plate translation to (1, 1) m/s gives the original pin velocity.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A rigid body rotates freely about its mass center with zero applied moment. Its principal inertias are unequal and its instantaneous angular velocity has components along more than one principal axis. Which conclusion is generally valid?',
      correct:3,
      options:[
        {text:'Every angular velocity component remains constant in body axes.',feedback:'Euler’s transport term can be nonzero for a spin that mixes distinct principal directions.'},
        {text:'The angular momentum vector turns in inertial space because the principal axes turn.',feedback:'The time derivative of angular momentum in inertial space equals the applied moment, which is zero.'},
        {text:'Rotational kinetic energy decreases as the body seeks a principal axis.',feedback:'Without external moment or internal dissipation in this rigid model there is no mechanism to remove rotational energy.'},
        {text:'Angular momentum stays fixed in inertial space while its body components may change.',feedback:'The body basis rotates. A vector fixed in inertial space can therefore have changing components along the body axes.'},
      ],
      hint:'Compare the inertial derivative of angular momentum with the derivative of its components seen in rotating axes.',
      solution:[
        {text:'The net moment vanishes, so the inertial derivative of H is zero.',math:String.raw`\left(\frac{d\mathbf H}{dt}\right)_{\rm inertial}=\mathbf0`},
        {text:'The body-component derivative can balance the rotation of the basis.',math:String.raw`\left(\frac{d\mathbf H}{dt}\right)_{\rm body}=-\boldsymbol\omega\times\mathbf H`},
      ],
      check:'The transport term vanishes if ω and H are parallel. That special case includes spin about one principal axis.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two marked points A and B on a planar link have offset B relative to A equal to (0.24, −0.32) m. Their inertial accelerations are aA = (1, 3) and aB = (−2.44, 5.92) m/s². Find the link’s signed angular acceleration.',
      label:'Angular acceleration', unit:'rad/s²', value:-2.5, abs:0.005,
      slips:[
        {value:2.5,feedback:'The relative moment is taken as r crossed with Δa. Exchanging the vectors reverses the sign.'},
        {value:-3.44/.32,feedback:'The x acceleration difference includes an inward term as well as the angular acceleration term.'},
      ],
      hint:'Project the acceleration difference onto the 90° counterclockwise turn of the offset vector. The centripetal contribution then disappears.',
      solution:[
        {text:'The perpendicular direction vector is (0.32, 0.24) m. The dot product with relative acceleration isolates α times the squared length.',math:String.raw`\alpha=\frac{(-3.44)(0.32)+(2.92)(0.24)}{0.24^2+0.32^2}`},
        {text:'The numerator is −0.40 m²/s² and the denominator 0.16 m².',math:String.raw`\alpha=-0.40/0.16=-2.50\ \mathrm{rad/s^2}`},
      ],
      check:'The inward component gives ω² = 11 s⁻². Recombining it with the angular acceleration term recovers both measured components.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A planar rigid body translates and spins freely on a smooth horizontal table. A motor applies a pure couple of constant positive moment, with no net force in the plane. The body initially has clockwise spin and nonzero center speed. What occurs before its spin first reaches zero?',
      correct:2,
      options:[
        {text:'The center slows and the spin rate remains fixed.',feedback:'A pure couple contributes no net force but changes angular momentum about the mass center.'},
        {text:'Total kinetic energy increases because applied moment is positive.',feedback:'Mechanical power from a couple is moment times signed angular velocity. Here the product is negative initially.'},
        {text:'Center velocity stays fixed and rotational kinetic energy decreases.',feedback:'The moment gives positive angular acceleration against clockwise spin, reducing its magnitude while translation is unchanged.'},
        {text:'The center follows a curved path because angular momentum changes.',feedback:'The acceleration of the mass center follows the resultant force. A pure couple changes rotation independently.'},
      ],
      hint:'Use separate mass-center and moment balances. Take the sign of angular velocity into account when evaluating power.',
      solution:[
        {text:'The resultant force vanishes while the moment produces positive angular acceleration.',math:String.raw`m\mathbf a_G=0,\qquad I_G\alpha=M>0`},
        {text:'Before reversal the angular velocity is negative. The motor absorbs power and translational kinetic energy stays fixed.',math:String.raw`\dot K=M\omega<0`},
      ],
      check:'At the instant of zero spin, power passes through zero even though the moment remains nonzero.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A particle of mass 2 kg traveling at +6 m/s along x strikes a free plate on a smooth horizontal table. The plate starts at rest, has mass 4 kg and polar mass inertia 0.25 kg·m² about its center. The contact point lies 0.25 m above the center in the table’s positive y direction. The smooth contact normal is horizontal along x and restitution is 0.50. Find the magnitude of the impulse transmitted to the plate.',
      label:'Contact impulse', unit:'N·s', value:9, abs:0.012,
      slips:[
        {value:12,feedback:'Treating the plate as a translating particle omits the contact speed contributed by its angular impulse.'},
        {value:6,feedback:'This makes the final contact velocities equal. A positive restitution requires a separation speed.'},
      ],
      hint:'Write the particle’s outgoing speed, the plate’s center speed and the plate’s angular speed in terms of the same impulse. Apply restitution at the contact point.',
      solution:[
        {text:'A positive impulse J drives the plate to the right and produces clockwise rotation. The struck point therefore moves right faster than the center.',math:String.raw`v_p=6-J/2,\quad v_G=J/4,\quad\omega=-0.25J/0.25=-J,\quad v_C=J/4-0.25\omega=J/2`},
        {text:'The outgoing contact separation speed is half the incoming closing speed.',math:String.raw`v_C-v_p=0.50(6)\quad\Rightarrow\quad J-6=3,\qquad J=9.00\ \mathrm{N\,s}`},
      ],
      check:'The particle exits at 1.5 m/s and the struck point at 4.5 m/s. Their 3.0 m/s separation speed is consistent with the stated restitution.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A crank rotates in a horizontal plane and drives a translating yoke by a pin at radius 0.10 m in a frictionless slot parallel to y. The yoke displacement is x = 0.10 cos θ m. At θ = 90° the crank has ω = +8 rad/s and α = +12 rad/s². Its balanced rotating assembly has inertia 0.080 kg·m². The 5 kg yoke experiences only a 30 N·s/m viscous damper and the pin force along x. Find the signed motor torque.',
      label:'Motor torque', unit:'N·m', value:3.96, abs:0.006,
      slips:[
        {value:3,feedback:'This balances the pin moment but omits the angular acceleration of the rotating assembly.'},
        {value:-2.04,feedback:'Use the force on the crank, opposite to the force on the yoke, before taking the pin moment.'},
      ],
      hint:'Differentiate x for a changing input speed. Find the required horizontal force on the yoke, reverse it for the crank and take moments about the shaft.',
      solution:[
        {text:'At the stated angle, yoke speed is −0.80 m/s and acceleration is −1.20 m/s². The pin must accelerate the yoke and overcome damping.',math:String.raw`F=ma+c\dot x=5(-1.20)+30(-0.80)=-30.0\ \mathrm N`},
        {text:'The yoke pushes right on the pin above the shaft, giving a clockwise 3 N·m moment. The motor supplies that difference and rotor acceleration.',math:String.raw`T-3=0.080(12)\quad\Rightarrow\quad T=3.96\ \mathrm{N\,m}`},
      ],
      check:'Drive power is 31.68 W. The rotor gains 7.68 W, the yoke gains 4.8 W and damping absorbs 19.2 W.',
    }},
  ],
} satisfies Assessment
