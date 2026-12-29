import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Mechanisms and machine elements · Final B', minutes:160,
  description:'Use only the supplied duty records, limits and component models for these comparisons. Check both extrema and accumulated use. For gear speed signs, view all parallel shafts from the same end.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'Two smooth cylindrical friction wheels of radii 30 and 75 mm roll externally without slip on fixed parallel axes. A steady 3.0 N·m input torque acts on the smaller wheel. Neglect losses and other torques except an output load on the larger wheel. The available friction coefficient is 0.25. Which statement gives the driven speed relation and the minimum normal force at the traction limit?',
      correct:1,
      options:[
        {text:'The driven speed is +0.40 times input speed, and normal force is 400 N.',feedback:'The rolling-point velocities agree, but the opposite contact radii require opposite rotation signs.'},
        {text:'The driven speed is −0.40 times input speed, and normal force is 400 N.',feedback:'The external rolling pair reverses direction. The smaller wheel needs 100 N tangential traction and hence at least 400 N of normal force.'},
        {text:'The driven speed is −2.50 times input speed, and normal force is 160 N.',feedback:'The larger radius reduces angular speed at common surface speed. Torque was supplied at the smaller radius.'},
        {text:'The driven speed is −0.40 times input speed, and normal force is 100 N.',feedback:'That is the tangential contact force. The smaller friction coefficient requires a larger normal load.'},
      ],
      hint:'Use signed rolling velocities first. Then compare the tangential force needed by the input torque with the static traction limit.',
      solution:[
        {text:'Contact velocities are equal along the common tangent. The radii point oppositely.',math:String.raw`\omega_2/\omega_1=-30/75=-0.40`},
        {text:'The tangential force follows from the input radius. The minimum normal force puts the friction inequality at equality.',math:String.raw`F_t=3.0/0.030=100\ \mathrm N,\qquad N_{\min}=100/0.25=400\ \mathrm N`},
      ],
      check:'The output torque magnitude is 7.5 N·m. Multiplying it by 0.40 times the input speed returns the same ideal power. The limiting force leaves no traction reserve.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A uniform shaft is modeled as a simply supported Euler–Bernoulli beam between bearings 400 mm apart. A single point force acts at x = 100 mm from the left bearing. The shaft deflection measured at that point is 0.240 mm in magnitude relative to the support line. Infer the magnitude of local slope there in degrees using the stated small-slope model. Use b = L − a.',
      math:String.raw`\delta_a=\frac{Pa^2b^2}{3EIL},\qquad |\theta_a|=\frac{Pab|a-b|}{3EIL}`,
      label:'Local slope', unit:'°', value:.240*200/(100*300)*180/Math.PI, abs:0.00012,
      slips:[
        {value:.240/100*180/Math.PI,feedback:'This is the average chord tilt between the left bearing and the load. The local tangent is different.'},
        {value:0.0016,feedback:'This is the slope in radians. Express the requested result in degrees or enter radians with the unit.'},
      ],
      hint:'Divide the local slope expression by the deflection expression. This eliminates force and section stiffness.',
      solution:[
        {text:'With a = 100 mm and b = 300 mm, the slope-to-displacement ratio is |a − b|/(ab).',math:String.raw`|\theta_a|=0.240\frac{200}{100(300)}=0.00160\ \mathrm{rad}`},
        {text:'Convert the small rotation to degrees.',math:String.raw`|\theta_a|=0.00160(180/\pi)=0.09167^\circ`},
      ],
      check:'At midspan the slope would vanish despite finite deflection. The nonzero tilt here follows from the off-center force under the supplied support model.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A pin Q sits at the intersection of two ideal links from fixed anchors A = (0, 0) and B = (60, 0) mm. Link lengths AQ and BQ are both 50 mm. With both lengths fixed and no thickness constraints, what is the distance between the two distinct assembly positions of Q?',
      label:'Branch separation', unit:'mm', value:80, abs:0.09,
      slips:[
        {value:40,feedback:'This is the altitude of either assembly above or below the anchor line. The two positions lie on opposite sides.'},
        {value:100,feedback:'This is the circle diameter. The intersections lie on a chord offset from the circle center.'},
      ],
      hint:'By equal lengths both intersections lie on the perpendicular bisector. Compute the altitude and include both signs.',
      solution:[
        {text:'The common horizontal coordinate is 30 mm. The fixed link length then fixes the magnitude of the vertical coordinate.',math:String.raw`Q_y=\pm\sqrt{50^2-30^2}=\pm40\ \mathrm{mm}`},
        {text:'Subtract the two coordinates at common x.',math:String.raw`|Q_+-Q_-|=40-(-40)=80\ \mathrm{mm}`},
      ],
      check:'Each position is isolated with the anchors fixed. The distance between solutions is not an available continuous stroke.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A shoulder is modeled with elastic normal concentration Kt = 1.80 and torsional concentration Kts = 1.40. Nominal bending stress amplitude is 75 MPa and steady torsional shear is 40 MPa. The illustrative yield strength is 350 MPa. Find the common load multiplier for first yield under the stated elastic von Mises model. Both loads scale together.',
      math:String.raw`\sigma_{v,\max}=\sqrt{(K_t B)^2+3(K_{ts}S)^2}`,
      label:'Yield multiplier', unit:'', value:350/Math.hypot(135,56*Math.sqrt(3)), abs:0.003,
      slips:[
        {value:350/135,feedback:'This includes the bending stress alone. Steady torsion contributes to the instantaneous peak equivalent stress.'},
        {value:350/Math.hypot(135,56),feedback:'The supplied equivalent stress weights the squared shear by three.'},
      ],
      hint:'Evaluate both simultaneous local stresses at the bending peak, then compare the resulting equivalent stress to the yield strength.',
      solution:[
        {text:'The concentrated normal and shear magnitudes are 135 and 56 MPa.',math:String.raw`\sigma_{v,\max}=\sqrt{135^2+3(56)^2}=166.23\ \mathrm{MPa}`},
        {text:'With proportional loading the equivalent stress scales linearly.',math:String.raw`\lambda_y=350/\sigma_{v,\max}=2.1055`},
      ],
      check:'The same equivalent stress occurs at the compressive bending peak because the normal term is squared. This elastic screen does not address repeated-load fatigue.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A removable hub transmits steady torque through a straight parallel key. The key meets nominal shear and flank-bearing limits. The hub must also resist a reversing axial load. There is no specified interference fit, end restraint or friction guarantee. Which conclusion is defensible?',
      correct:3,
      options:[
        {text:'Passing the key shear check proves the hub cannot move axially.',feedback:'The tangential force used in the key check is a torque path. It does not establish an axial restraint.'},
        {text:'The axial capacity equals the torque capacity divided by shaft radius.',feedback:'That quotient is a tangential force. An axial force needs bearing faces or verified friction acting along the axis.'},
        {text:'Doubling the key length guarantees axial retention even with zero friction.',feedback:'A longer straight sliding interface can reduce nominal shear and bearing stress but can still slide along its axis.'},
        {text:'The design needs an explicit axial retention path for both load directions.',feedback:'A parallel key can carry torque while permitting axial slip. The reversing axial demand requires suitable verified restraint.'},
      ],
      hint:'Imagine the hub translating a small distance along a perfectly lubricated straight key. Which modeled surface would develop an axial reaction?',
      solution:[
        {text:'The nominal key force follows from the torque at the shaft radius.',math:String.raw`F_t=2|T|/d`},
        {text:'The stated checks use a transverse flank and shear plane under Ft. They provide no axial reaction when longitudinal sliding is free. Define and check retention in both directions.'},
      ],
      check:'A shoulder that reacts in one direction may need a complementary retainer for reversal. Any friction path would need a credible lower bound on traction.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'The rocker length of a four-bar is 75 mm. A pin-ended coupler can sustain an axial force magnitude of at most 640 N in the stated quasi-static model. The output must resist 30 N·m. What is the smallest permitted acute transmission angle between the rocker line and coupler line? Assume ideal pins and negligible link weight.',
      label:'Minimum acute angle', unit:'°', value:Math.asin(30/(.075*640))*180/Math.PI, abs:0.05,
      slips:[
        {value:Math.acos(.625)*180/Math.PI,feedback:'That is the angle measured from the perpendicular to the rocker. The question asks for the angle between the lines.'},
        {value:Math.asin(.625),feedback:'The inverse sine gives radians in this computation. Convert to degrees or supply an explicit radian unit.'},
      ],
      hint:'Use the perpendicular moment arm of the coupler force. For an acute angle the available torque rises with angle.',
      solution:[
        {text:'The largest torque at angle μ is 640 times the perpendicular arm.',math:String.raw`30\le640(0.075)\sin\mu\quad\Rightarrow\quad\sin\mu\ge0.625`},
        {text:'Take the lower acute solution.',math:String.raw`\mu_{\min}=\sin^{-1}(0.625)=38.682^\circ`},
      ],
      check:'The perpendicular configuration could provide 48 N·m in this idealization. The required moment is below that maximum, so the inverse sine is feasible.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'The distance from a locating station to a floating bearing is 500 mm. Relative to the locating station, uniform shaft growth tends to move the floating end outward, and housing growth moves its seat outward. The shaft warms 35 K at 12 μm/(m·K), while the housing warms 25 K at 22 μm/(m·K). Initial shaft position relative to the seat is +0.020 mm. Find final signed position relative to the seat in micrometers, positive outward. Assume free travel.',
      label:'Final position', unit:'μm', value:-45, abs:0.06,
      slips:[
        {value:-65,feedback:'This is the thermal change alone. Include the initial +20 μm position.'},
        {value:85,feedback:'Housing growth moves the reference seat outward. Subtract it from shaft growth.'},
      ],
      hint:'Measure both expansions from the same locating station. The required quantity is a signed difference relative to the moving seat.',
      solution:[
        {text:'The shaft and housing grow by different amounts over the 0.500 m span.',math:String.raw`\Delta_s=12(0.500)(35)=210\ \mathrm{\mu m},\qquad\Delta_h=22(0.500)(25)=275\ \mathrm{\mu m}`},
        {text:'The seat moves farther outward. Add the relative thermal shift to the initial position.',math:String.raw`x_f=20+210-275=-45\ \mathrm{\mu m}`},
      ],
      check:'Even though the shaft grows, it ends inward relative to the seat. The assumed free-travel model would need revision if a stop engaged.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'At a certain slider-crank pose dx/dθ = −0.035 m/rad and the crank rotates at +20 rad/s. A massless rod applies a +200 N horizontal force to the slider. Joints are ideal. Crank and rod inertia changes are negligible. Which statement gives the signed drive power for the crank–rod transmission?',
      correct:0,
      options:[
        {text:'−140 W, so the transmission returns power to the drive at this pose.',feedback:'The slider velocity is negative. The force exerted by the transmission on the slider therefore does negative work.'},
        {text:'+140 W because crank speed is positive.',feedback:'The required drive torque is negative with this signed displacement derivative. Speed alone does not determine power direction.'},
        {text:'−7 W because force times displacement derivative is −7.',feedback:'That product is torque in N·m. Multiply by angular speed to obtain power.'},
        {text:'Zero because an ideal transmission has no dissipation.',feedback:'Zero loss equates signed input and output power. It does not require either to vanish.'},
      ],
      hint:'Use the stated force as the force applied to the slider. Form its power using the signed slider speed.',
      solution:[
        {text:'The slider moves toward decreasing x even though the crank angle increases.',math:String.raw`v_x=x^\prime\omega=-0.035(20)=-0.70\ \mathrm{m/s}`},
        {text:'An ideal transmission without changing stored energy has equal drive input and delivered slider power.',math:String.raw`P_{\rm drive}=F_xv_x=200(-0.70)=-140\ \mathrm W`},
      ],
      check:'The corresponding drive torque is −7 N·m. This is an instantaneous power reversal and does not determine net cycle energy.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A roller bearing carries constant equivalent load 4.0 kN and has basic dynamic rating 20 kN. Shaft speed is 750 rpm when running, with run time equal to 60% of elapsed clock time. Use p = 10/3 for basic life in millions of revolutions and count zero rolling-fatigue exposure while stopped. Estimate elapsed hours to the basic L₁₀ revolution count.',
      label:'Elapsed hours', unit:'h', value:1e6*5**(10/3)/(60*750*.60), abs:8,
      slips:[
        {value:1e6*5**(10/3)/(60*750),feedback:'This gives running hours. Convert to clock hours using the running fraction.'},
        {value:1e6*5**3/(60*750*.60),feedback:'This uses the ball-bearing exponent. The specified roller exponent is 10/3.'},
      ],
      hint:'Convert the rating-to-load ratio to a basic revolution count, then compute revolutions per elapsed hour including stopped intervals.',
      solution:[
        {text:'Use the roller exponent for the nominal basic life.',math:String.raw`N_{10}=10^6(20/4)^{10/3}=2.13747\times10^8\ \mathrm{rev}`},
        {text:'The running fraction reduces the average revolutions per clock hour.',math:String.raw`t_{10}=N_{10}/[60(750)(0.60)]=7916.6\ \mathrm h`},
      ],
      check:'The running hours are only 60% of this value. Basic L₁₀ is a population fatigue measure under the supplied conditions. Standstill wear and calendar effects require separate evidence.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'Two reducer proposals meet the same ratio and nominal torque requirement. The calculated output deflections are 0.094 and 0.083 mm against a 0.100 mm limit. A separate analysis bounds a missing housing compliance contribution between 0.004 and 0.012 mm in the same direction for either proposal. All other terms are exact for this comparison. What does the corrected screen establish?',
      correct:2,
      options:[
        {text:'Both proposals are certified because both nominal numbers are below the limit.',feedback:'The omitted contribution is positive. The first proposal can exceed the limit after including it.'},
        {text:'The first definitely fails and the second definitely passes.',feedback:'The first could be as low as 0.098 mm. Its interval crosses the limit rather than lying wholly above it.'},
        {text:'Only the second is guaranteed to meet this deflection screen over the given range.',feedback:'The first interval spans 0.098 to 0.106 mm. The second spans 0.087 to 0.095 mm.'},
        {text:'Neither can be assessed until the exact housing value is measured.',feedback:'A hard upper bound can already establish a conditional pass when the entire interval remains below the limit.'},
      ],
      hint:'Form complete displacement intervals before applying the limit. Distinguish a guaranteed pass from an unresolved case.',
      solution:[
        {text:'The omitted motion adds in the same direction. Add the endpoint values to each nominal result.',math:String.raw`D_1=[0.098,0.106],\qquad D_2=[0.087,0.095]\quad(\mathrm{mm})`},
        {text:'The upper endpoint of D₂ stays below 0.100 mm. The first interval crosses that value, so a tighter housing estimate could affect its disposition.'},
      ],
      check:'The second proposal still needs separate checks for life, stress and other requirements. This conclusion covers only the stated displacement limit.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A centered follower rises 12 mm in 80 ms at constant cam angular speed. Its normalized displacement is given below with u equal to elapsed time divided by 80 ms. Find the largest outward velocity during this rise.',
      math:String.raw`f(u)=10u^3-15u^4+6u^5,\quad0\le u\le1`,
      label:'Peak velocity', unit:'m/s', value:0.28125, abs:0.00035,
      slips:[
        {value:0.15,feedback:'This is the mean rise speed. The polynomial starts and ends at zero velocity.'},
        {value:0.3,feedback:'This uses the peak normalized slope of a cycloidal rise. Differentiate the given polynomial.'},
      ],
      hint:'Factor the first derivative into a constant times the square of u(1 − u). Locate the maximum on the unit interval.',
      solution:[
        {text:'The derivative peaks where the product u(1 − u) is largest, at u = 1/2.',math:String.raw`f^\prime(u)=30u^2(1-u)^2,\qquad f^\prime(1/2)=30/16=1.875`},
        {text:'Convert normalized slope to speed by dividing the lift by the rise duration.',math:String.raw`v_{\max}=(0.012/0.080)(1.875)=0.28125\ \mathrm{m/s}`},
      ],
      check:'The velocity integrates to 12 mm over the 80 ms rise. The maximum above the mean is consistent with smooth starts and stops.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A flat belt transmits 2.40 kW at 8.0 m/s with tight-side tension 500 N. The friction coefficient used for this steady model is 0.35. Ignore belt mass and losses. Find the minimum wrap angle in degrees needed to transmit this power at the given tension.',
      math:String.raw`T_1/T_2\le\exp(\mu\beta),\qquad\beta\text{ in radians}`,
      label:'Minimum wrap', unit:'°', value:Math.log(2.5)/.35*180/Math.PI, abs:0.18,
      slips:[
        {value:Math.log(2.5)/.35,feedback:'This is the wrap in radians. Convert to degrees or type the explicit radian unit.'},
        {value:Math.log(500/300)/.35*180/Math.PI,feedback:'The transmitted tension difference is 300 N. The slack-side tension in the ratio is 500 minus that difference.'},
      ],
      hint:'Use the belt speed and power to find tight minus slack tension. Solve the traction inequality at equality.',
      solution:[
        {text:'The power transfer requires a 300 N tension difference.',math:String.raw`T_1-T_2=2400/8=300\ \mathrm N,\qquad T_2=200\ \mathrm N`},
        {text:'Take the natural logarithm of the tension ratio and divide by friction coefficient.',math:String.raw`\beta_{\min}=\ln(500/200)/0.35=2.61797\ \mathrm{rad}=149.999^\circ`},
      ],
      check:'The result is very near 150°. Larger wrap increases the allowable ratio in this model. The calculation leaves friction uncertainty outside its scope.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two external involute gears have base radii 27 and 63 mm. They operate at center distance 96 mm. Find the acute working pressure angle in degrees, assuming the active profiles make valid contact without interference.',
      label:'Working pressure angle', unit:'°', value:Math.acos(90/96)*180/Math.PI, abs:0.025,
      slips:[
        {value:Math.asin(90/96)*180/Math.PI,feedback:'This gives the complement of the pressure angle. The base-radius sum sets the cosine.'},
        {value:Math.acos((63-27)/96)*180/Math.PI,feedback:'For external gears the two working radii sum to the center distance. Use the sum of the base radii too.'},
      ],
      hint:'For both members the base radius equals the working pitch radius times the cosine of the operating angle. Sum those relations.',
      solution:[
        {text:'The two operating pitch radii sum to 96 mm.',math:String.raw`27+63=(r_{w1}+r_{w2})\cos\alpha_w=96\cos\alpha_w`},
        {text:'Invert on the acute branch.',math:String.raw`\alpha_w=\cos^{-1}(90/96)=20.3641^\circ`},
      ],
      check:'The working pitch radii are 28.8 and 67.2 mm. Both exceed their own base radii, sum to 96 mm and reproduce the same cosine.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A uniform round shaft is made 10% larger in diameter everywhere without changing material, span, support geometry or specified external bending and torsional loads. Under the same small-deflection elastic model, which scaling is correct for nominal bending stress and torsional twist?',
      correct:1,
      options:[
        {text:'Both are divided by 1.10².',feedback:'Area scaling alone is insufficient. Bending stress and rotational stiffness depend on section moments.'},
        {text:'Bending stress is divided by 1.10³ and twist by 1.10⁴.',feedback:'Nominal bending uses the section modulus. Twist per length uses the polar area moment.'},
        {text:'Both are divided by 1.10⁴.',feedback:'The area moment scales with the fourth power, but the outer fiber moves outward with the diameter.'},
        {text:'Bending stress is divided by 1.10⁴ and twist by 1.10³.',feedback:'This reverses the stiffness and stress exponents. The outer radius enters the extreme-fiber bending stress.'},
      ],
      hint:'Start with bending stress Mc/I and twist TL/(GJ). Identify which numerator includes a distance that changes with diameter.',
      solution:[
        {text:'For a solid circular shaft, both I and J scale with diameter to the fourth power. The outer radius scales linearly.',math:String.raw`\sigma_b=32M/(\pi d^3),\qquad\phi=32TL/(G\pi d^4)`},
        {text:'Holding moment, torque, length and material fixed gives the two distinct ratios.',math:String.raw`\sigma_{b,2}/\sigma_{b,1}=1.10^{-3},\qquad\phi_2/\phi_1=1.10^{-4}`},
      ],
      check:'The predicted stress falls to about 75.1% and twist to about 68.3%. A change in load sharing or shoulder shape would require another analysis.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A lossless simple planetary has 30 sun teeth and 70 ring teeth. A report gives simultaneous steady signed speeds of +900 rpm for the sun, +100 rpm for the internal ring and +300 rpm for the carrier. No slipping or compliant motion is included. Which conclusion follows?',
      correct:3,
      options:[
        {text:'All three speeds are compatible because the carrier lies between the two gear speeds.',feedback:'The carrier must be the specific tooth-weighted average. Lying between the two speeds is insufficient.'},
        {text:'The ring has to rotate in the opposite direction from the sun in the stationary frame.',feedback:'The relative speeds in the moving carrier frame have opposite signs. Absolute gear speeds can both be positive.'},
        {text:'The report can be reconciled by changing input torque without changing any speed.',feedback:'The constraint arises from rolling geometry and tooth counts. Torque does not change it in this ideal rigid model.'},
        {text:'The two gear speeds require +340 rpm at the carrier, so at least one stated condition is inconsistent.',feedback:'The weighted sum is 30(900) + 70(100) = 34,000. Dividing by 100 gives 340 rpm.'},
      ],
      hint:'Subtract the measured carrier speed from each gear speed. A tooth-weighted sum of the two relative speeds should vanish.',
      solution:[
        {text:'The proposed speeds give a nonzero kinematic residual.',math:String.raw`30(900-300)+70(100-300)=4000\ne0`},
        {text:'Solving with the sun and ring readings held fixed gives the compatible carrier speed.',math:String.raw`n_C=[30(900)+70(100)]/100=340\ \mathrm{rpm}`},
      ],
      check:'The residual identifies a disagreement with the assumed model. It cannot determine which sensor, sign convention or mechanical assumption is responsible.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A rotating shaft has nominal fully reversed bending amplitude 90 MPa and steady torsional shear 32 MPa. For the illustrative life model below take Kt = 1.80, Kts = 1.30, SN = 190 MPa and Su = 570 MPa. Let notch sensitivity q range from 0 to 1. What is the largest q for which the proportional load multiplier 1/u is at least 1.25?',
      math:String.raw`K_f=1+q(K_t-1),\qquad u=K_f B/S_N+\sqrt3 K_{ts}S/S_u`,
      label:'Limiting sensitivity', unit:'', value:((.8-Math.sqrt(3)*1.30*32/570)*190/90-1)/.8, abs:0.0009,
      slips:[
        {value:(.8*190/90-1)/.8,feedback:'This ignores the mean torsion contribution. It reduces the utilization available for alternating bending.'},
        {value:(.8-Math.sqrt(3)*1.30*32/570)*190/90,feedback:'This is the largest permissible Kf. Convert the factor back to notch sensitivity.'},
      ],
      hint:'A required multiplier sets an upper bound on u. Remove the steady torsion term before solving the linear relation in q.',
      solution:[
        {text:'The utilization ceiling is 0.80. Torsion accounts for about 0.1264.',math:String.raw`K_f\le\left(0.80-\sqrt3\frac{1.30(32)}{570}\right)\frac{190}{90}=1.42202`},
        {text:'Invert the notch relation and retain the solution in the physical sensitivity interval.',math:String.raw`q_{\max}=(K_{f,\max}-1)/0.80=0.52753`},
      ],
      check:'The result lies between zero and one. Increasing q above it raises the alternating term and drops the multiplier below 1.25. A separate elastic first-yield check is still required.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A nominal tooth contact carries fixed normal force. Actual alignment leaves only one quarter of the original face length in effective contact. Assume the same reduced curvature and modulus, and approximate the active portion by a uniform elastic line contact away from the ends. How do its contact half-width and peak pressure change?',
      correct:0,
      options:[
        {text:'Both double.',feedback:'Line load quadruples. Both half-width and central pressure scale with its square root.'},
        {text:'Half-width stays fixed and peak pressure quadruples.',feedback:'The elastic footprint widens as line load rises. Its width is not fixed by the original profile alone.'},
        {text:'Half-width halves and peak pressure doubles.',feedback:'The lost dimension is length along the tooth face. The transverse contact width grows under the higher line load.'},
        {text:'Both quadruple.',feedback:'A linear change of each quantity would make their product rise sixteenfold. The supported line load rises only fourfold.'},
      ],
      hint:'Distinguish loaded face length from contact width across the contact. Rewrite both Hertz line-contact expressions in terms of load per unit length.',
      solution:[
        {text:'At fixed total normal load a reduction of usable length by four multiplies line load w by four.',math:String.raw`a=\sqrt{\frac{4wR^*}{\pi E^*}},\qquad p_0=\sqrt{\frac{wE^*}{\pi R^*}}`},
        {text:'Each ratio is the square root of four, so each transverse width and peak pressure doubles.'},
      ],
      check:'The line-load identity w = πap₀/2 then gives a factor of four. End effects and edge loading could invalidate this uniform-contact approximation.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A rectangular key on a 32 mm shaft carries 80 N·m through one loaded flank. Key width is 8 mm and usable bearing height is 3.0 mm. The two unloaded end regions total 6.0 mm. Use nominal limits of 35 MPa in shear and 70 MPa in bearing, with uniform load along the remaining effective length. What is the smallest total key length available in whole millimeters meeting both limits?',
      label:'Total length', unit:'mm', value:30, abs:0.001,
      slips:[
        {value:24,feedback:'This rounds up the bearing-based effective length and omits the two inactive ends.'},
        {value:29,feedback:'Rounding the continuous total bound down removes needed effective area. Test the resulting bearing pressure.'},
      ],
      hint:'Compute tangential force at the shaft radius. Find each minimum effective length, then restore the inactive end length before rounding up.',
      solution:[
        {text:'The shaft torque corresponds to 5000 N of tangential force. Each stress rule sets an independent length limit.',math:String.raw`L_\tau=5000/(8\cdot35)=17.857,\quad L_p=5000/(3\cdot70)=23.810\quad(\mathrm{mm})`},
        {text:'Bearing controls. The total length includes the 6 mm unavailable to carry force.',math:String.raw`L_{\rm total}\ge23.810+6=29.810\ \mathrm{mm}\quad\Rightarrow\quad30\ \mathrm{mm}`},
      ],
      check:'At 30 mm total, the available 24 mm gives about 69.44 MPa in bearing. A 29 mm key gives about 72.46 MPa and misses the limit.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A ball bearing with dynamic rating 24 kN has already accumulated usage index 0.35 in a specified linear damage model. Future running is at a constant 600 rpm and equivalent load 6.0 kN. The review caps total model usage at 0.80. Find the additional running hours available to that marker. Use the basic life relation below, with N in revolutions.',
      math:String.raw`N_{10}=10^6(C/P)^3,\qquad D_{\rm additional}=N_{\rm run}/N_{10}`,
      label:'Additional hours', unit:'h', value:800, abs:0.9,
      slips:[
        {value:.65*64e6/(600*60),feedback:'This runs to a total usage of one. The specified marker is 0.80.'},
        {value:.80*64e6/(600*60),feedback:'This assumes no previous usage. Deduct the 0.35 already accumulated.'},
      ],
      hint:'Subtract the prior usage from the allowed total. Convert that fraction of the current-load revolution rating to hours.',
      solution:[
        {text:'The remaining permitted index increment is 0.45. Current basic life is 64 million revolutions.',math:String.raw`N_{\rm add}=(0.80-0.35)10^6(24/6)^3=28.8\times10^6`},
        {text:'Each operating hour contributes 36,000 revolutions.',math:String.raw`t_{\rm add}=28.8\times10^6/[60(600)]=800\ \mathrm h`},
      ],
      check:'A further 800 h adds exactly 0.45 in this model. A usage index is not a probability of failure or a measurement of remaining physical life.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An ideal external spur reducer has a 24-tooth pinion and a 72-tooth wheel of module 2.50 mm at standard centers. It transmits a constant pinion torque of 27 N·m at 1500 rpm. The pressure angle is 20°. The wheel is centered between two identical radial bearings, with no other transverse forces. Take bearing equivalent load equal to each resultant reaction. Under basic ball-bearing life, find the minimum dynamic rating per output bearing for 10,000 running hours.',
      math:String.raw`L_{10h}=\frac{10^6}{60n}(C/P)^3`,
      label:'Dynamic rating per bearing', unit:'kN', value:(.9/(2*Math.cos(Math.PI/9)))*Math.cbrt(300), abs:0.004,
      slips:[
        {value:(.9/(2*Math.cos(Math.PI/9)))*Math.cbrt(900),feedback:'This uses pinion speed in the bearing life equation. The output bearings turn with the wheel.'},
        {value:.45*Math.cbrt(300),feedback:'The tangential load alone omits the radial component from the tooth pressure angle.'},
      ],
      hint:'Find speed on the bearing shaft and total mesh force at the transmitting pitch circle. Convert the service duration into output revolutions.',
      solution:[
        {text:'The pinion radius is 30 mm. The resulting tangential load is 900 N, and the wheel speed magnitude is one third of the input.',math:String.raw`P=\frac{0.900}{2\cos20^\circ}=0.47888\ \mathrm{kN},\qquad n_2=500\ \mathrm{rpm}`},
        {text:'Ten thousand hours at this speed correspond to 300 million revolutions. Invert the cubic life relationship.',math:String.raw`C=P(60\cdot500\cdot10000/10^6)^{1/3}=3.206\ \mathrm{kN}`},
      ],
      check:'The ideal output torque is 81 N·m. Dividing by the wheel radius of 0.090 m gives the same 900 N tangential force. An actual selection also requires static load and application checks.',
    }},
  ],
} satisfies Assessment
