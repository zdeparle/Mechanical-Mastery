import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Mechanisms and machine elements · Final A', minutes:160,
  description:'Work from the load path to local stresses, motion and bearing exposure. Count each applied torque once. Apply the given screening relationships within their stated assumptions and keep nominal predictions separate from verification.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'The two straight spans of a flat belt pull a pulley in parallel in the same transverse direction. Pulley radius is 80 mm. The allowed resultant shaft force from the belt is 720 N. The friction and wrap model gives T₁/T₂ ≤ 2.60 for tight and slack tensions. Neglect centrifugal effects. What maximum torque magnitude can this model transmit without exceeding either limit?',
      label:'Torque limit', unit:'N·m', value:25.6, abs:0, context:'specified limit',
      limitFeedback:{
        below:"At the limiting tension ratio, this torque still leaves room under the shaft load cap. Increase both tensions in proportion until the cap binds.",
        above:"This torque needs too much shaft load or too large a tension ratio. Use the tension sum for shaft load and the difference for torque."
      },
      slips:[
        {value:57.6,feedback:'That uses the sum of the tensions as the torque-producing force. The belt torques oppose each other.'},
        {value:.08*720*(1-1/2.6),feedback:'This assigns the entire shaft force allowance to the tight side. The slack side also pulls the shaft.'},
      ],
      hint:'Write the shaft load as a sum and the torque in terms of a difference. For a fixed sum the difference grows with tension ratio.',
      solution:[
        {text:'At the upper force bound, using the largest allowed ratio maximizes the tension difference.',math:String.raw`T_1+T_2=720,\quad T_1=2.60T_2\quad\Rightarrow\quad T_2=200,\quad T_1=520\ \mathrm N`},
        {text:'The working tension difference acts at the pulley radius.',math:String.raw`M_{\max}=(520-200)(0.080)=25.6\ \mathrm{N\,m}`},
      ],
      check:'Any higher difference at this total load would violate the ratio limit. This is a limiting model estimate with no reserve against friction variation.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A transverse shaft analysis gives perpendicular bending components in N·m at three critical cuts. Between cuts each component varies linearly, and moments outside the interval vanish or decline linearly to zero at adjacent simple supports. Which comparison identifies the largest resultant bending moment?',
      math:String.raw`\begin{array}{c|rrr}\text{cut}&A&B&C\\\hline M_y&90&70&0\\M_z&0&80&100\end{array}`,
      correct:2,
      options:[
        {text:'Use the 100 N·m component at C as the shaft maximum.',feedback:'At B two perpendicular components act together. Their resultant exceeds either component alone.'},
        {text:'Combine the peaks at A and C to get √(90² + 100²) N·m.',feedback:'Those values belong to different cuts and cannot be combined into one local moment.'},
        {text:'Combine the components at B to get √(70² + 80²) N·m.',feedback:'The local norm at B is about 106.3 N·m, above the two neighboring norms. Linear interpolation of the vector cannot exceed both endpoint norms.'},
        {text:'Add the magnitudes at B to get 150 N·m.',feedback:'The two contributions are perpendicular. Their scalar magnitudes cannot be added as collinear moments.'},
      ],
      hint:'Combine components at a common location. Test whether an intermediate vector on a straight segment can exceed both of its endpoints in magnitude.',
      solution:[
        {text:'The local magnitudes at A, B and C are 90, about 106.3 and 100 N·m.',math:String.raw`M_B=\sqrt{70^2+80^2}=106.30\ \mathrm{N\,m}`},
        {text:'On any interval the moment vector is a convex combination of its endpoints. The triangle inequality bounds its magnitude by the larger endpoint magnitude.',math:String.raw`\|(1-t)u+tv\|\le(1-t)\|u\|+t\|v\|,\quad0\le t\le1`},
      ],
      check:'If distributed loads made either component nonlinear between the cuts, interior extrema would need another search.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A shaft carries fully reversed nominal bending amplitude B and constant nominal shear S = 28 MPa from a separately regulated drive. Use Kf = 1.50, Kts = 1.25, SN = 180 MPa and Su = 600 MPa. For this illustrative criterion require utilization u no greater than 0.60. How large can B be while the steady torque is held fixed?',
      math:String.raw`u=\frac{K_f B}{S_N}+\frac{\sqrt3K_{ts}S}{S_u}`,
      label:'Bending amplitude limit', unit:'MPa', value:120*(.60-Math.sqrt(3)*35/600), abs:0.08,
      slips:[
        {value:72,feedback:'That gives the entire utilization budget to bending. The steady torque already consumes part of it.'},
        {value:120*(.60-35/600),feedback:'The mean shear term uses its tensile equivalent. Include the stated square root of three.'},
      ],
      hint:'Evaluate the part of u that stays constant as bending amplitude changes. Only the remaining budget is available to bending.',
      solution:[
        {text:'The steady term is independent of B.',math:String.raw`u_m=\sqrt3(1.25)(28)/600\approx0.10104`},
        {text:'At the maximum B the inequality is active.',math:String.raw`B_{\max}=\frac{180}{1.50}(0.60-u_m)\approx59.87564\ \mathrm{MPa}`},
      ],
      check:'Only bending changes here. At 59.876 MPa the utilization slightly exceeds 0.60. If bending amplitude is specified to 0.001 MPa, the highest admissible value is 59.875 MPa.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A cylindrical fit transfers a fixed torque of 60 N·m on diameter 40 mm. The interface has 30 mm of effective engagement, uniform pressure 12 MPa and a stipulated friction coefficient 0.10. Assume uniform axial and circumferential shear tractions sharing a circular friction limit. Find the largest additional axial force magnitude at impending slip.',
      math:String.raw`\sqrt{(2T/d)^2+F_a^2}\le\mu p\pi dL`,
      label:'Axial force limit', unit:'kN', value:Math.sqrt((.1*12*Math.PI*40*30)**2-3000**2)/1000, abs:0.005,
      slips:[
        {value:.1*12*Math.PI*40*30/1000,feedback:'This allocates the whole friction budget to axial force. Torque already needs circumferential traction.'},
        {value:.1*12*Math.PI*40*30/1000-3,feedback:'The two traction components are perpendicular. Subtract their squares at the limit.'},
      ],
      hint:'Convert torque to equivalent tangential force at the interface radius. The remaining axial capacity is the other leg of a right triangle.',
      solution:[
        {text:'The total friction limit in the supplied model is proportional to contact area. The torque consumes 3000 N circumferentially.',math:String.raw`F_\mu=0.10(12)\pi(40)(30)=4523.89\ \mathrm N,\quad F_t=60/0.020=3000\ \mathrm N`},
        {text:'Unwrap a small patch of the cylinder. The axial and circumferential tractions lie at right angles. Uniform traction allows the same vector comparison after multiplying by area.',math:String.raw`F_t^2+F_a^2=F_\mu^2\quad\text{at incipient slip}`},
        {text:'Set the resultant demand equal to the limit and take the positive square root.',math:String.raw`F_{a,\max}=\sqrt{4523.89^2-3000^2}=3386\ \mathrm N\approx3.386\ \mathrm{kN}`},
      ],
      check:'The allowable axial force is less than the zero-torque capacity. The result assumes the given uniform pressure and friction without edge or assembly effects.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'At a prescribed input value a linkage has two distinct assemblies. At each one the unlocked constraint Jacobian has a one-dimensional null space. Locking the input leaves full column rank in the remaining coordinates. What follows locally?',
      correct:0,
      options:[
        {text:'Both locked solutions are locally isolated from other assemblies.',feedback:'Full rank after locking leaves no local infinitesimal motion. Multiple positions alone do not add a continuous degree of freedom.'},
        {text:'The unlocked mechanism has two independent inputs because it has two output positions.',feedback:'The null space has dimension one. The number of isolated solutions is a different count.'},
        {text:'The locked mechanism can move freely between the positions without changing the input.',feedback:'A continuous path leaving a regular isolated solution would conflict with the local rank condition.'},
        {text:'The two positions make both configurations singular.',feedback:'A nonlinear closure can have multiple regular roots. The stated locked ranks explicitly indicate regularity.'},
      ],
      hint:'Separate the dimension of the velocity space at one solution from the number of distinct roots of the position equations.',
      solution:[
        {text:'The unlocked mechanism has one infinitesimal motion at the stated generic pose. After the lock the remaining nullity is zero.',math:String.raw`\dim\ker J_{\rm unlocked}=1,\qquad\dim\ker J_{\rm locked}=0`},
        {text:'Two regular roots can have the same input coordinate. The rank analysis concerns the motion near each root.'},
      ],
      check:'A pair of intersecting circles can have two distinct intersections. At either intersection transverse circle tangents can still eliminate all local motion.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A bearing has transverse reaction components +1.20 and −1.60 kN and carries axial force magnitude 1.80 kN. Its static rating in this exercise is 5.40 kN. Calculate the static factor using exactly the supplied static equivalent load rule.',
      math:String.raw`F_r=\sqrt{R_y^2+R_z^2},\quad P_0=\max(F_r,\,0.60F_r+0.75F_a),\quad s_0=C_0/P_0`,
      label:'Static factor', unit:'', value:5.4/2.55, abs:0.003,
      slips:[
        {value:2.7,feedback:'This uses the radial floor only. The weighted radial-plus-axial branch is larger.'},
        {value:5.4/Math.hypot(2,1.8),feedback:'The prescribed equivalent static load uses a specific load rule. A vector norm of axial and radial loads serves another purpose.'},
      ],
      hint:'Resolve the radial magnitude before applying both branches of the static rule.',
      solution:[
        {text:'Perpendicular reaction components give a radial magnitude of 2 kN.',math:String.raw`F_r=\sqrt{1.20^2+1.60^2}=2.00\ \mathrm{kN}`},
        {text:'The weighted branch gives 2.55 kN and exceeds the radial floor.',math:String.raw`P_0=\max(2.00,1.20+1.35)=2.55,\qquad s_0=5.40/2.55=2.11765`},
      ],
      check:'The factor compares a static rating with the stated static demand. It supplies no service life in hours.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'At a measured four-bar pose the output rocker DB is 80 mm long and the coupler AB is 60 mm. The measured distance AD is 100 mm. A load applies a resisting moment of 18 N·m about D to the rocker. Ignore link weights. In a frictionless quasistatic model with a massless two-force coupler, find the magnitude of axial coupler force.',
      label:'Coupler force', unit:'N', value:225, abs:0.25,
      slips:[
        {value:300,feedback:'This divides by the coupler length. The force acts at B on the rocker, whose moment arm is measured from D.'},
        {value:180,feedback:'This uses the line-of-centers distance. The perpendicular lever arm comes from the rocker and transmission angle.'},
      ],
      hint:'Check the angle at B using the triangle of known lengths. The coupler force acts along BA through point B.',
      solution:[
        {text:'The squared link lengths satisfy the right-triangle relation at B.',math:String.raw`\cos\mu=(60^2+80^2-100^2)/(2\cdot60\cdot80)=0`},
        {text:'The force is perpendicular to the rocker, giving the full 80 mm lever arm.',math:String.raw`F=18/[0.080\sin90^\circ]=225\ \mathrm N`},
      ],
      check:'For this rocker and torque the perpendicular pose minimizes the required force magnitude. Other angles reduce leverage.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A bearing runs 30 min at 200 rpm with equivalent load P, then 10 min at 1200 rpm with equivalent load 2P. Use basic ball-bearing life proportional to load to the power −3 in revolutions and a linear sum of usage fractions. Which phase contributes more usage, and by what factor?',
      correct:1,
      options:[
        {text:'The faster phase contributes eight times as much.',feedback:'Doubling load multiplies usage per revolution by eight. The faster phase also accumulates twice as many revolutions.'},
        {text:'The faster phase contributes sixteen times as much.',feedback:'The fast phase has twice the revolution count and eight times the usage per revolution.'},
        {text:'The slower phase contributes three times as much.',feedback:'Clock time alone would give this ratio. Exposure is measured in revolutions and weighted by force.'},
        {text:'The faster phase contributes forty-eight times as much.',feedback:'This uses the speed ratio and cubic load ratio without accounting for the shorter duration.'},
      ],
      hint:'Count revolutions in each phase and weight each count by the cube of its own load.',
      solution:[
        {text:'The slower phase accumulates 6000 revolutions, and the faster one accumulates 12000.',math:String.raw`N_2/N_1=1200(10)/[200(30)]=2`},
        {text:'For a common rating the basic usage ratio scales with count times load cubed.',math:String.raw`D_2/D_1=2(2P/P)^3=16`},
      ],
      check:'The faster phase occupies only one quarter of running time but contributes 16/17 of the modeled usage. A stopped period would need a separate static assessment.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An offset horizontal slider lies 12 mm below the crank center. At one instant the crank pin lies 18 mm above the center. The rod is 50 mm long and runs down to a slider on its right. The horizontal component of the rod force on the slider is 480 N to the right. With a massless two-force rod, no gravity and no guide friction, find the signed vertical guide reaction on the slider. Take upward positive.',
      label:'Guide reaction', unit:'N', value:360, abs:0.45,
      slips:[
        {value:-360,feedback:'This is the vertical component from the rod on the slider. The guide must oppose it.'},
        {value:288,feedback:'This multiplies the horizontal force by the sine of the rod angle. Use the ratio of vertical to horizontal projections for this given component.'},
      ],
      hint:'The rigid rod’s force lies along it. Compare the relative vertical and horizontal offsets, then balance the slider vertically.',
      solution:[
        {text:'The vertical offset is 30 mm and the horizontal projection is 40 mm.',math:String.raw`D=\sqrt{50^2-(18+12)^2}=40\ \mathrm{mm}`},
        {text:'A two-force rod pushes or pulls along its own axis. Here each 40 mm to the right corresponds to 30 mm downward, so its force components have the same signed ratio.',math:String.raw`\frac{F_y}{F_x}=\frac{\Delta y}{\Delta x}=-\frac{30}{40}`},
        {text:'A positive horizontal component along a down-right rod produces a negative vertical component. The guide balances it.',math:String.raw`F_y=-480(30/40)=-360\ \mathrm N,\qquad R_y=+360\ \mathrm N`},
      ],
      check:'The rod resultant is 600 N. Its components are in the same 3 to 4 ratio as the projected geometry, and net vertical force is zero.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'At a nominal positive torque, a reducer model predicts root stress 80 MPa, contact pressure 540 MPa and output displacement 0.16 mm. The corresponding limits are 100 MPa, 600 MPa and 0.21 mm. A common positive torque multiplier λ scales forces without changing geometry or contact pattern. Root stress and displacement scale with λ, while pressure scales with √λ. What is the largest continuous multiplier satisfying all three limits?',
      label:'Torque multiplier', unit:'', value:(600/540)**2, abs:0.0014,
      slips:[
        {value:600/540,feedback:'That is the pressure ratio. Pressure rises with the square root of load.'},
        {value:1.25,feedback:'This uses the root limit. At that torque the contact pressure slightly exceeds its own ceiling.'},
      ],
      hint:'Convert each measured margin into a limit on the same torque multiplier. The most restrictive one controls.',
      solution:[
        {text:'The linear screens permit the stress and displacement ratios respectively.',math:String.raw`\lambda_F\le100/80=1.25,\qquad\lambda_\delta\le0.21/0.16=1.3125`},
        {text:'Square the pressure ratio when converting it to a torque multiplier.',math:String.raw`\lambda_H\le(600/540)^2=\frac{100}{81},\quad\lambda_{\max}=\frac{100}{81}\approx1.234568`},
      ],
      check:'At 100/81 the contact pressure reaches 600 MPa, while root stress and displacement stay below their limits. On a scale with six decimal places use at most 1.234567.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A cam imposes a follower displacement s(θ). At one instant ds/dθ is positive, d²s/dθ² is zero, angular speed is positive and angular acceleration is negative. Contact is maintained. What is the sign of the follower acceleration in the positive s direction?',
      correct:3,
      options:[
        {text:'Positive because the cam still rotates in the forward direction.',feedback:'A positive speed and positive profile slope imply positive follower velocity. Its time derivative can be negative.'},
        {text:'Zero because the second derivative with respect to angle vanishes.',feedback:'The angular speed is changing. The first profile derivative multiplies angular acceleration in the time derivative.'},
        {text:'Undetermined because the follower mass has not been specified.',feedback:'A prescribed displacement and angular history determine the acceleration while contact holds. Mass enters the contact-force calculation.'},
        {text:'Negative because the cam slows where the displacement slope is positive.',feedback:'At this point the profile-curvature term vanishes. The changing cam speed still changes follower velocity.'},
      ],
      hint:'Differentiate the product of profile slope and angular speed with respect to time. Keep both terms until applying the stated conditions.',
      solution:[
        {text:'The velocity is the local profile derivative times angular speed.',math:String.raw`\dot s=s^\prime(\theta)\omega`},
        {text:'The second derivative contains a geometric and a speed-change term.',math:String.raw`\ddot s=s^{\prime\prime}(\theta)\omega^2+s^\prime(\theta)\alpha=0+s^\prime(\theta)\alpha<0`},
      ],
      check:'With zero angular acceleration the answer at this point would be zero. A constant-speed cam formula would omit the mechanism responsible for the present sign.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A two-start square-thread screw has 4.0 mm axial pitch and mean radius 10 mm. A 1500 N axial load moves down steadily. Use sliding friction coefficient 0.10 and neglect collar friction and inertia. Define a positive external torque as helping descent. Find the signed torque required to maintain steady lowering.',
      math:String.raw`T_\downarrow=W r_m\tan(\phi-\lambda),\qquad \tan\phi=\mu,\quad \tan\lambda=\ell/(2\pi r_m)`,
      label:'Lowering torque', unit:'N·m', value:15*(.1-.008/(2*Math.PI*.010))/(1+.1*.008/(2*Math.PI*.010)), abs:0.0007,
      slips:[
        {value:15*(.1-.004/(2*Math.PI*.010))/(1+.1*.004/(2*Math.PI*.010)),feedback:'This uses single-start lead. The two starts double the axial advance per revolution.'},
        {value:15*(.008/(2*Math.PI*.010)-.1)/(1+.1*.008/(2*Math.PI*.010)),feedback:'That is the braking magnitude. In the stipulated reference a brake acts against descent.'},
      ],
      hint:'Convert pitch to lead before comparing friction and lead angles. Their difference determines whether the required action drives or resists descent.',
      solution:[
        {text:'The two starts advance 8 mm per turn. The lead tangent exceeds the friction coefficient.',math:String.raw`\tan\lambda=8/(2\pi\cdot10)=0.127324>\tan\phi=0.10`},
        {text:'With the lead angle larger than the friction angle, the axial load tends to drive the screw. The external torque must oppose descent. Predict a negative sign before computing its magnitude.',math:String.raw`\phi-\lambda<0\quad\Rightarrow\quad T_\downarrow<0`},
        {text:'Use the tangent difference identity and the radius in meters for torque.',math:String.raw`T_\downarrow=15\frac{0.10-0.127324}{1+0.10(0.127324)}=-0.40471\ \mathrm{N\,m}`},
      ],
      check:'The negative sign calls for braking in the stated running model. This steady sliding calculation cannot establish static holding performance.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A freely rotating idler gear lies between equal external spur gears on a line of centers. The idler axis is fixed in the housing. It runs at constant speed with negligible losses and inertia change. Both meshes transmit nonzero steady power. What can be concluded about the idler support?',
      correct:1,
      options:[
        {text:'No radial support load is possible because the two mesh torques cancel.',feedback:'Net torque zero does not imply vector force balance without a support reaction. Opposite moment arms matter.'},
        {text:'The two tangential forces add at the support despite balancing in torque.',feedback:'At opposite pitch points the same transverse force direction gives opposite moments. Bearing load remains even when net torque is zero.'},
        {text:'The idler shaft supplies both mesh powers added as positive magnitudes.',feedback:'One mesh supplies power to the idler and the other takes it. Summing magnitudes counts the transmitted power twice.'},
        {text:'Each tangential force is zero because the idler has no output coupling.',feedback:'The idler transfers torque between its two mesh contacts through the gear body. A coupling is unnecessary for nonzero tooth load.'},
      ],
      hint:'Draw the two pitch points on opposite sides of the idler center. Ask which directions give opposite torques at those two points.',
      solution:[
        {text:'Let the pitch points lie at signed x coordinates −r and +r. Equal positive y forces give opposite moments.',math:String.raw`M_z=(-r)F_t+(+r)F_t=0`},
        {text:'The transverse components instead add to 2Ft. The idler bearing must provide the opposite transverse reaction.'},
      ],
      check:'Equal separating components at symmetric pressure angles can cancel along the line of centers. This does not cancel the perpendicular tangential contribution.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A uniform shaft has torsional rigidity GJ = 1600 N·m². Signed internal torque in a fixed section convention is +64 N·m from x = 0 to 0.30 m and −24 N·m from x = 0.30 to 0.80 m. The rotation derivative is T/(GJ). Find the signed rotation at x = 0.80 m relative to x = 0, in degrees.',
      label:'Relative rotation', unit:'°', value:(64*.3-24*.5)/1600*180/Math.PI, abs:0.00035,
      slips:[
        {value:(64*.3+24*.5)/1600*180/Math.PI,feedback:'This sums twist magnitudes. The second segment partly unwinds the first under the given signs.'},
        {value:64*.3/1600*180/Math.PI,feedback:'This is the rotation at the intermediate torque station. Include the second segment.'},
      ],
      hint:'Integrate the signed torque diagram over length. Convert the resulting radians into degrees only at the end.',
      solution:[
        {text:'The first interval contributes +0.012 rad and the second −0.0075 rad.',math:String.raw`\Delta\theta=\frac{64(0.30)-24(0.50)}{1600}=0.00450\ \mathrm{rad}`},
        {text:'Convert from radians to the requested degree measure.',math:String.raw`\Delta\theta=0.00450(180/\pi)=+0.25783^\circ`},
      ],
      check:'The maximum rotation relative to the left end occurs at the interior station, where the derivative changes sign. End-to-end rotation is smaller.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A lossless simple planetary operates steadily with a 36-tooth sun at +500 rpm and a 72-tooth ring at +200 rpm. The external torque on the sun is +9 N·m. There are no other moment reactions besides the three ports. Find the signed power applied to the train by the carrier. Use positive power for input to the train.',
      label:'Carrier power', unit:'W', value:-27*300*2*Math.PI/60, abs:1,
      slips:[
        {value:27*300*2*Math.PI/60,feedback:'This is the output received by the load. The torque applied to the train by the carrier load has the opposite sign.'},
        {value:-9*500*2*Math.PI/60,feedback:'This assumes only the sun supplies power. Here the ring is also moving and transmits input power.'},
      ],
      hint:'Use carrier-relative speeds to obtain the carrier speed. The steady ideal torque proportions correspond to sun, ring and negative tooth-count sum.',
      solution:[
        {text:'Close the geometry in the carrier frame. The sun and ring speeds relative to the carrier have opposite signs.',math:String.raw`36(500-n_C)+72(200-n_C)=0\quad\Rightarrow\quad n_C=300\ \mathrm{rpm}`},
        {text:'Steady torque and power each sum to zero. Subtract carrier speed times the torque balance from the power balance. The common factor converting rpm to radians per second cancels.',math:String.raw`9(500-300)+T_R(200-300)=0\quad\Rightarrow\quad T_R=18\ \mathrm{N\,m}`},
        {text:'The carrier supplies the opposing torque. Its positive speed makes its signed power negative.',math:String.raw`T_C=-9-18=-27\ \mathrm{N\,m}`},
        {text:'Multiply by signed angular speed.',math:String.raw`P_C=-27(300)(2\pi/60)=-848.23\ \mathrm W`},
      ],
      check:'Sun and ring powers are +471.24 and +376.99 W. They sum to the carrier’s delivered power magnitude, confirming both signs.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'A round shaft rotates steadily under a stationary transverse force. Its bending moment direction is fixed in the housing. A constant torque is transmitted in one direction. In an ideal smooth-shaft model, what stress history does one material point on the outer surface experience at a fixed axial station with nonzero bending and torque?',
      correct:2,
      options:[
        {text:'Bending stress and local torsional shear both stay constant.',feedback:'The material point travels from one side of the neutral axis to the other each revolution.'},
        {text:'Bending stress and local torsional shear both reverse fully.',feedback:'The torsional traction direction rotates with the material basis. A constant transmitted torque produces steady torsional shear in that basis.'},
        {text:'Bending stress reverses fully and local torsional shear stays steady.',feedback:'A rotating point samples both sides of the stationary bending field, while its local torque-induced shear retains its sign and magnitude.'},
        {text:'Bending cycles twice per turn and shear vanishes on the neutral axis.',feedback:'A signed bending cycle spans one full turn. The neutral axis refers to bending normal stress and does not remove torsional surface shear.'},
      ],
      hint:'Follow a mark on the shaft through half a revolution. Distinguish its position in the housing from the local directions attached to the mark.',
      solution:[
        {text:'At a material point the signed distance from the fixed bending neutral plane changes sinusoidally.',math:String.raw`\sigma_b(t)=B\cos(\omega t+\psi)`},
        {text:'The shear magnitude from a constant torque at the same radius remains constant in the material basis.',math:String.raw`\tau=\frac{16T}{\pi d^3}`},
      ],
      check:'After half a turn the bending sign has reversed but the local shear has not. This distinction sets the mean and alternating components of a fatigue model.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'One pair of frictionless spur gear teeth carries the load at a working pressure angle of 22°. The contact strip is 18 mm long, with half-width 0.080 mm and peak pressure 640 MPa. Pressure is uniform along the strip and varies across it as shown. The readings include the full operating load. Find the magnitude of the tooth force along the pitch tangent.',
      math:String.raw`p(x)=p_0\sqrt{1-(x/a)^2}\quad (|x|\le a)`,
      label:'Tangential force', unit:'N', value:640*.080*Math.PI/2*18*Math.cos(22*Math.PI/180), abs:1.3,
      slips:[
        {value:640*.080*Math.PI/2*18,feedback:'This gives the full normal tooth force from the pressure patch. Resolve its pitch-tangent component.'},
        {value:640*.16*18*Math.cos(22*Math.PI/180),feedback:'This applies the peak pressure uniformly across the full strip. The given pressure falls to zero at both edges.'},
      ],
      hint:'Integrate pressure across the footprint to get normal load per unit length. A unit semicircle has area π/2.',
      solution:[
        {text:'Scale the transverse coordinate by the contact half-width. The normalized pressure is the upper semicircle of unit radius, whose area supplies the factor π/2.',math:String.raw`x=au,\qquad \int_{-1}^{1}\sqrt{1-u^2}\,du=\pi/2`},
        {text:'Substitute u = x/a in the pressure integral. Pressure in N/mm² times transverse width gives normal force per millimeter.',math:String.raw`w=\int_{-a}^{a}p(x)\,dx=\frac{\pi}{2}p_0 a=\frac{\pi}{2}(640)(0.080)=80.425\ \mathrm{N/mm}`},
        {text:'Multiply by the loaded face length to recover normal force, then project onto the working pitch tangent.',math:String.raw`F_t=w(18)\cos22^\circ=1342.23\ \mathrm N`},
      ],
      check:'The average pressure over the 0.160 mm strip is π/4 of the peak, about 503 MPa. Using that average over the projected patch returns the same normal force.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A shaft is intended to expand axially relative to its housing as it warms. Bearing A locates the shaft axially in both directions. Bearing B supports radial load and is intended to float. A proposed shoulder stack traps B axially between fixed seats and the selected bearing has no internal axial sliding freedom. What is the main consequence?',
      correct:0,
      options:[
        {text:'Trapping B can create axial reactions at both bearings during heating.',feedback:'With both stations locked, the free differential expansion is incompatible with the assembly. Stiffness and clearance determine the resulting load.'},
        {text:'The floating designation keeps the reaction at B radial after assembly.',feedback:'Axial behavior follows actual constraints. A name on a drawing cannot supply a missing degree of freedom.'},
        {text:'The bearings each carry half of a common axial thermal thrust.',feedback:'With no other axial load, the support reactions on the shaft are equal and opposite. The same internal thrust passes through both stations. Its magnitude depends on stiffness, clearance and restrained growth.'},
        {text:'Free shaft rotation relieves the axial stress from thermal growth.',feedback:'Rotation does not accommodate relative axial length change between the supports.'},
      ],
      hint:'Identify a physical path for the required axial displacement. Ask where the difference in free thermal growth can be accommodated.',
      solution:[
        {text:'The unconstrained difference over a span L is set by the shaft and housing expansion histories.',math:String.raw`\Delta_{\rm free}=L(\alpha_s\Delta T_s-\alpha_h\Delta T_h)`},
        {text:'At B there is no remaining travel in the proposed model. A nonzero incompatibility must be accommodated by deformation and corresponding axial reactions.'},
      ],
      check:'An arrangement with sufficient verified internal or seat travel at B would restore the intended axial freedom. Radial support is a separate function.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A ball bearing sees a repeated 60 min pattern. For 45 min the shaft turns at 400 rpm with equivalent load 2.0 kN. For 15 min it turns at 1200 rpm with equivalent load 5.0 kN. Use a basic life exponent of three and linear accumulation by revolutions. Find the constant load giving the same usage over the same total revolutions.',
      label:'Equivalent load', unit:'kN', value:Math.cbrt(66.5), abs:0.005,
      slips:[
        {value:3.5,feedback:'This averages the loads over equal revolutions. Usage is proportional to the cube of each load.'},
        {value:Math.cbrt(.75*8+.25*125),feedback:'This weights by time alone. The two phases run at different speeds.'},
      ],
      hint:'Count revolutions in the two intervals before applying the power mean.',
      solution:[
        {text:'Each phase contributes 18,000 revolutions, despite its different duration.',math:String.raw`N_1=45(400),\qquad N_2=15(1200)=N_1`},
        {text:'A segment consumes its number of revolutions divided by life at that load. Equate the sum to the usage at a single equivalent load for all revolutions.',math:String.raw`N_1(P_1/C)^3+N_2(P_2/C)^3=(N_1+N_2)(P_{\rm eq}/C)^3`},
        {text:'The common rating cancels when equating accumulated usage.',math:String.raw`P_{\rm eq}^3=(2.0^3+5.0^3)/2=66.5,\qquad P_{\rm eq}=4.0514\ \mathrm{kN}`},
      ],
      check:'The higher-load interval accounts for 125/133 of the damage sum. The equivalent load lies above the simple mean and below 5 kN.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A gear reducer drives an output wheel of 180 mm working diameter. The wheel supplies 135 N·m to a torque-only coupling through the shaft. Its spur pressure angle is 20°. The wheel center is 80 mm from support A on a 300 mm span with ideal radial supports A and B. Ignore weight, other loads, friction and dynamic effects. Find the magnitude of the resultant bending moment at the wheel.',
      label:'Bending moment', unit:'N·m', value:135/.09/Math.cos(20*Math.PI/180)*.08*.22/.30, abs:0.12,
      slips:[
        {value:88,feedback:'This uses only the tangential force. The separating component produces bending in the perpendicular plane.'},
        {value:135/.09/Math.cos(20*Math.PI/180)*.30/4,feedback:'This places the wheel midway between supports. Use its specified eccentric span position.'},
      ],
      hint:'Use working radius to find tangential force and pressure angle to find the total transverse mesh force. Then take moments for the offset point load.',
      solution:[
        {text:'The mesh transmits the shaft torque at a radius of 0.090 m. The spur normal lies in the plane transverse to the shaft.',math:String.raw`F_t=135/0.090=1500\ \mathrm N,\quad F_n=1500/\cos20^\circ=1596.27\ \mathrm N`},
        {text:'The reaction at A has magnitude Fn times 0.220/0.300. Multiply by the 0.080 m distance to the wheel.',math:String.raw`M_b=1596.27(0.220)(0.080)/0.300=93.65\ \mathrm{N\,m}`},
      ],
      check:'The B reaction times its 0.220 m lever arm gives the same moment. The 135 N·m shaft torque is a torsional load and is not added as a transverse bending couple.',
    }},
  ],
} satisfies Assessment
