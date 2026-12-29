import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Applied aerodynamics · Final A', minutes:160,
  description:'Reconcile a wake traverse with panel, friction and force measurements. Identify which conclusions remain valid once the supplied uncertainty bounds are included.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A smooth thin plate aligned with the stream has length 0.30 m and width 0.40 m. Both faces see the same laminar zero-pressure-gradient flow, q = 250 Pa and Reynolds number based on length 360 000. Using the supplied local law, find the total skin friction force on the two faces. Ignore edges.',
      math:String.raw`c_f(x)=0.664/\sqrt{Re_x},\qquad Re_x=Re_L x/L`,
      label:'Friction force', unit:'N', value:0.1328, abs:0.0002,
      slips:[
        {value:0.0664,feedback:'That value results from counting one full face or applying the local trailing-edge coefficient to both. Check integration and wetted area.'},
        {value:0.2656,feedback:'The integrated average already includes the factor of two over the local trailing-edge law. Count each face once.'},
      ],
      hint:'Integrate the local coefficient over x/L before multiplying by the total wetted area.',
      solution:[
        {text:'The local inverse-square-root dependence has a finite integral.',math:String.raw`\bar C_f=\frac{0.664}{\sqrt{360000}}\int_0^1s^{-1/2}ds=\frac{1.328}{600}`},
        {text:'Use the two wetted faces.',math:String.raw`D_f=250[2(0.30)(0.40)](1.328/600)=0.1328\ \mathrm N`},
      ],
      check:'Each face contributes 0.0664 N. The model would need revision if transition occurred within the measured length.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'An increasing-incidence sweep measures C_L = 0.91, 0.96 and 0.94 at 10°, 12° and 14°. Each has a hard error bound of ±0.02. No intermediate angles were sampled. A decreasing sweep has a different trace. What can be defended about the lift maximum?',
      correct:2,
      options:[
        {text:'The exact peak occurs at 12° on both sweeps.',feedback:'The observed values do not resolve the neighboring 12° and 14° ordering, the gaps between samples or the different decreasing trace.'},
        {text:'Lift definitely decreases from 12° to 14°.',feedback:'The two measurement intervals overlap, so the difference can change sign.'},
        {text:'The largest central reading on the increasing sweep is at 12°. The exact peak and a unique sweep-independent stall angle remain unresolved.',feedback:'Both the finite angular grid and the error intervals limit the claim. Sweep direction adds a separate dependence.'},
        {text:'The 10° point could be the largest of the three true increasing-sweep values.',feedback:'Its upper bound is 0.93, below the 12° lower bound of 0.94.'},
      ],
      hint:'Construct the interval for each measurement and keep the sweep directions separate.',
      solution:[
        {text:'The increasing-sweep ranges are',math:String.raw`[0.89,0.93],\quad[0.94,0.98],\quad[0.92,0.96]`},
        {text:'The 12° and 14° ranges overlap. More closely spaced, repeated observations in both directions are needed to resolve the peak and any hysteresis.'},
      ],
      check:'A local flow reversal and the maximum of integrated lift need not occur at the same incidence.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'In a two-dimensional wake, the upstream speed is 20 m/s and density is 1.2 kg/m³. A central 0.08 m strip has uniform streamwise speed 15 m/s and static pressure 6 Pa below upstream. A surrounding 0.12 m total strip has speed 18 m/s and fully recovered pressure. Outside these strips the flow is undisturbed. Use matched mass flow and neglect other stresses. Find drag per span.',
      label:'Drag per span', unit:'N/m', value:12.864, abs:0.005,
      slips:[
        {value:12.384,feedback:'This is the velocity-deficit contribution alone. Include the remaining static pressure deficit in the central strip.'},
        {value:11.904,feedback:'A lower downstream static pressure adds to the inferred drag under this control-volume convention.'},
      ],
      hint:'For each strip account for momentum deficit using its local mass rate and add the upstream-minus-downstream pressure term.',
      solution:[
        {text:'Combine the two uniform momentum contributions.',math:String.raw`D'_v=1.2[0.08(15)(20-15)+0.12(18)(20-18)]=12.384\ \mathrm{N/m}`},
        {text:'Add the pressure term on the central strip only.',math:String.raw`D'=12.384+0.08(6)=12.864\ \mathrm{N/m}`},
      ],
      check:'The pressure correction is 0.48 N/m. Keeping the total surrounding width at 0.12 m avoids counting both sides twice.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A simulated tunnel probe reads total pressure 108 kPa absolute and static pressure 100 kPa absolute. Assume reversible adiabatic deceleration of a calorically perfect gas with γ = 1.4. Find the upstream Mach number using the supplied relation. Give at least four decimal places.',
      math:String.raw`p_t/p=(1+0.2 M^2)^{3.5}`,
      label:'Mach number', unit:'', value:Math.sqrt(5*(1.08**(2/7)-1)), abs:0.0001,
      slips:[
        {value:Math.sqrt(.08/.7),feedback:'This treats impact pressure as exactly equal to the kinetic pressure scale. Use the full pressure ratio.'},
        {value:5*(1.08**(2/7)-1),feedback:'This is M squared. Take the nonnegative square root.'},
      ],
      hint:'Use the absolute pressure ratio and undo the outer exponent first.',
      solution:[
        {text:'Invert the stagnation relation.',math:String.raw`M^2=[(108/100)^{1/3.5}-1]/0.2`},
        {text:'Take the nonnegative root.',math:String.raw`M=\sqrt{5(1.08^{2/7}-1)}=0.333410`},
      ],
      check:'At this Mach number 0.7pM² is about 7.78 kPa, slightly below the measured 8 kPa pressure difference.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A two-axis balance measures a nearly horizontal chord. The normal load is +20 N and the axial load is +0.5 N. An incidence zero error of +0.5° is discovered, so the reduction used an angle too large by that amount. For D = A cos α + N sin α at true α = 0, which first-order effect on reported drag is expected?',
      correct:0,
      options:[
        {text:'It is high by roughly 0.175 N because normal load enters the axial projection.',feedback:'The leading derivative of D at zero incidence equals the large normal load per radian.'},
        {text:'It is low by roughly 0.175 N because the large normal reading is subtracted.',feedback:'The specified drag expression adds the normal projection at positive indicated incidence.'},
        {text:'It is high by 10 N because the error is half a degree.',feedback:'The derivative of sine at zero is one when the angle increment is measured in radians.'},
        {text:'It changes only in second order because the axial cosine is stationary.',feedback:'The sine projection has a nonzero first derivative, even though the cosine does not.'},
      ],
      hint:'Differentiate both projections with respect to angle in radians.',
      solution:[
        {text:'At zero angle the sensitivity is set by N.',math:String.raw`dD/d\alpha=-A\sin\alpha+N\cos\alpha,\qquad D'(0)=20\ \mathrm{N/rad}`},
        {text:'Apply the small error in radians.',math:String.raw`\Delta D\approx20(0.5\pi/180)=0.1745\ \mathrm N`},
      ],
      check:'This is about 35% of the true 0.5 N drag, illustrating why angular alignment matters at high lift-to-drag ratio.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A classroom polar model for a clean tunnel wing is C_D = 0.020 + 0.050 C_L² over 0.2 ≤ C_L ≤ 0.9. Find the maximum lift-to-drag ratio predicted in this interval. Assume all terms use the same reference area.',
      label:'Maximum L/D', unit:'', value:1/(2*Math.sqrt(.02*.05)), abs:0.01,
      slips:[
        {value:.9/(.020+.050*.9**2),feedback:'This uses the upper lift limit. The drag term grows faster than lift at the high end.'},
        {value:Math.sqrt(.02/.05),feedback:'This is the optimizing lift coefficient, not the lift-to-drag ratio.'},
      ],
      hint:'Minimize the reciprocal of the ratio for positive lift coefficients.',
      solution:[
        {text:'The two terms in drag divided by lift balance at the minimum.',math:String.raw`C_D/C_L=0.020/C_L+0.050C_L,\qquad C_{L,*}=\sqrt{0.020/0.050}=0.63246`},
        {text:'The optimum lies within the measured interval. Drag coefficient there is 0.040.',math:String.raw`(L/D)_{\max}=0.63246/0.040=15.811`},
      ],
      check:'At smaller lift the constant drag term dominates. At larger lift the quadratic contribution dominates.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A model balance records drag 1.20 N with a hard bound of ±0.04 N. Direct dynamic pressure is 300 ± 6 Pa and the exact area is 0.10 m². Assume all extremes can occur together. What is the largest drag coefficient consistent with the bounds? Give at least four decimal places.',
      label:'Upper coefficient', unit:'', value:1.24/(294*.10), abs:0.00006,
      slips:[
        {value:0.04,feedback:'That is the nominal coefficient. Use the adverse measurement extremes.'},
        {value:1.24/(306*.10),feedback:'A larger pressure in the denominator reduces the coefficient. Use the smallest allowed pressure to maximize the ratio.'},
      ],
      hint:'Determine the direction in which each variable changes the coefficient before choosing its endpoint.',
      solution:[
        {text:'For positive force and pressure, the ratio rises with force and falls with pressure.',math:String.raw`D_{\max}=1.24\ \mathrm N,\qquad q_{\min}=294\ \mathrm{Pa}`},
        {text:'Form the joint bound.',math:String.raw`C_{D,\max}=1.24/(294\cdot0.10)=0.042177`},
      ],
      check:'A nominal result of 0.040 cannot certify a ceiling of 0.041 under these bounds.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'At a measured zero-moment condition a small increase in incidence produces a positive nose-up moment and a small decrease produces a negative nose-down moment. Controls are fixed. Which conclusion follows from these local measurements?',
      correct:3,
      options:[
        {text:'The model is statically restoring because the moment is zero at the starting angle.',feedback:'Zero moment establishes the trim point. The response to a disturbance determines the restoring tendency.'},
        {text:'The model is neutrally stable because the two moment changes are opposite.',feedback:'Opposite changes occur for either nonzero slope. Here the signs give a positive slope.'},
        {text:'The measurements establish a damped return to trim.',feedback:'Damping and dynamic response require additional time-dependent data. The initial moment acts away from trim.'},
        {text:'The point is trimmed but has a destabilizing local static slope.',feedback:'A positive incidence change produces a nose-up moment that initially increases the disturbance.'},
      ],
      hint:'Use the sign of the local moment derivative under the given positive nose-up convention.',
      solution:[
        {text:'The measured responses imply',math:String.raw`C_m(\alpha_t)=0,\qquad C_{m_\alpha}(\alpha_t)>0`},
        {text:'A restoring slope would oppose a positive change with a negative moment. These measured changes instead reinforce the displacement.'},
      ],
      check:'Static evidence alone does not determine the complete dynamic modes of a free body.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Two uniform pressure panels lie over normalized chord intervals 0 to 0.30 and 0.30 to 1.00. Their lower-minus-upper pressure coefficients are 1.20 and 0.40 respectively. Place the loads on the chord, ignoring shear. Find the center of pressure as a fraction of chord measured from the leading edge.',
      label:'Center of pressure x/c', unit:'', value:(.36*.15+.28*.65)/(.36+.28), abs:0.0005,
      slips:[
        {value:0.236,feedback:'This is the first moment coefficient magnitude. Divide by the resultant coefficient.'},
        {value:0.4,feedback:'The panels differ in both width and intensity. Weight the centroids by their integrated loads.'},
      ],
      hint:'For each panel find the area under the coefficient jump and the location of that area’s centroid.',
      solution:[
        {text:'The two integrated coefficients are 0.36 and 0.28, located at 0.15 and 0.65 chord.',math:String.raw`C_N=0.36+0.28=0.64`},
        {text:'Divide total first moment by total load.',math:String.raw`x_{cp}/c=[0.36(0.15)+0.28(0.65)]/0.64=0.36875`},
      ],
      check:'The leading-edge moment coefficient is −0.236 for nose-up positive. Moving the reference to 0.36875 chord gives zero moment.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A simulated sweep reports drag below a specified ceiling at angles 0°, 4° and 8°. The uncertainty intervals at those three samples remain below the ceiling, but no interpolation-error bound or model for intermediate angles is supplied. Which claim can the report support?',
      correct:1,
      options:[
        {text:'Every angle from 0° through 8° passes because the three intervals pass.',feedback:'A narrow feature between measurements can exceed the limit without affecting these points.'},
        {text:'The three tested conditions pass under the stated bounds. A continuous-angle claim needs additional evidence.',feedback:'The observation intervals protect those measured points, without bounding a possible interior maximum.'},
        {text:'No sampled condition can pass because intermediate angles are unknown.',feedback:'The pointwise bounds still support conclusions at those individual conditions.'},
        {text:'Replacing the observations by their average certifies the entire range.',feedback:'An average cannot enforce a maximum criterion at every incidence.'},
      ],
      hint:'Identify whether the acceptance statement concerns discrete points or a continuous interval.',
      solution:[
        {text:'Apply the coefficient ceiling to each measured uncertainty interval. These three comparisons succeed.'},
        {text:'To extend the conclusion, use a justified slope or interpolation bound with adequate spacing, or report a more limited set of verified conditions.'},
      ],
      check:'Repeating only the same three points may reduce measurement noise without resolving what occurs between the points.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An inviscid noncirculating cylinder model has surface pressure coefficient Cₚ = 1 − 4 sin²θ. Along the upper half from θ = 0° to 90°, at what angle does pressure first reach the freestream value?',
      label:'Angle', unit:'°', value:30, abs:0.01,
      slips:[
        {value:45,feedback:'At 45° the squared sine is one half, giving a negative pressure coefficient.'},
        {value:60,feedback:'The supplied relation uses sine rather than cosine. Solve the first-quadrant equation directly.'},
      ],
      hint:'Set the pressure coefficient equal to zero and use the allowed angle interval to select the root.',
      solution:[
        {text:'The freestream pressure has Cₚ = 0.',math:String.raw`1-4\sin^2\theta=0\quad\Rightarrow\quad\sin\theta=1/2`},
        {text:'In the specified quadrant the unique solution is θ = 30°.'},
      ],
      check:'At 30° the ideal tangential surface speed magnitude is 2U sin 30° = U, consistent with equal static pressure.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A smooth plate is tripped at x = 0.3L in one trial and x = 0.7L in another. In a supplied screening model the local turbulent friction coefficient exceeds the laminar one between these two points. Both cases otherwise use the same local laws and dynamic pressure. What change follows in the integrated friction estimate?',
      correct:2,
      options:[
        {text:'No change, since both trailing-edge boundary layers are turbulent.',feedback:'An integrated drag includes the entire upstream distribution, not just the terminal state.'},
        {text:'The earlier trip lowers drag because the laminar section is shorter.',feedback:'The affected section switches from the smaller local coefficient to the larger one.'},
        {text:'The earlier trip increases drag by the integral of the coefficient difference over the changed interval times width and dynamic pressure.',feedback:'The two models coincide outside the interval and differ by a positive amount inside it.'},
        {text:'The drag ratio must equal the ratio of turbulent lengths.',feedback:'Laminar drag remains nonzero and the supplied coefficients can vary with position.'},
      ],
      hint:'Subtract the two piecewise drag integrals. Cancel the segments with identical flow classifications.',
      solution:[
        {text:'The only changed region lies between the two trip positions.',math:String.raw`D_{0.3}-D_{0.7}=qb\int_{0.3L}^{0.7L}(c_{f,t}-c_{f,l})\,dx`},
        {text:'Every term in the specified interval is positive. The earlier trip therefore raises this model’s friction estimate.'},
      ],
      check:'The argument uses a local switching law. A real post-transition layer can retain a history of the upstream state.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A closed circle of radius 0.20 m surrounds an excluded cylinder. The signed tangential speed on the circle is uθ = −1.2 − 8 sin θ + 0.6 cos(2θ) m/s, positive counterclockwise. Determine the circulation around one counterclockwise traversal.',
      label:'Circulation', unit:'m²/s', value:-1.2*.4*Math.PI, abs:0.002,
      slips:[
        {value:-1.2,feedback:'That is the mean tangential velocity. Multiply by the circumference to get circulation.'},
        {value:1.2*.4*Math.PI,feedback:'The mean tangential component is negative relative to the stated integration direction.'},
      ],
      hint:'Use the differential path length r dθ. Test which terms survive integration around a complete turn.',
      solution:[
        {text:'The oscillatory terms integrate to zero over a full period.',math:String.raw`\Gamma=0.20\int_0^{2\pi}[-1.2-8\sin\theta+0.6\cos(2\theta)]\,d\theta`},
        {text:'Only the mean tangential contribution remains.',math:String.raw`\Gamma=-1.2(2\pi)(0.20)=-1.508\ \mathrm{m^2/s}`},
      ],
      check:'At a different loop radius the mean tangential component must change inversely with radius to preserve the same circulation in a vorticity-free annulus.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'Two taps on the outer edge of a steady incompressible boundary layer are separated by 0.08 m downstream. Edge speed drops from 32 to 28 m/s. Use density 1.25 kg/m³, no outer flow losses and negligible height change. Find the mean signed streamwise pressure gradient over the interval, positive for rising pressure downstream.',
      label:'Pressure gradient (Pa/m)', unit:'', value:1875, abs:0.5,
      slips:[
        {value:-1875,feedback:'A slower inviscid edge flow corresponds to a pressure increase along the streamline.'},
        {value:150,feedback:'This is the pressure difference in pascals. Divide by the downstream distance.'},
      ],
      hint:'Apply Bernoulli along the external streamline and form the pressure change per distance.',
      solution:[
        {text:'Compute downstream minus upstream pressure.',math:String.raw`\Delta p=\tfrac12(1.25)(32^2-28^2)=150\ \mathrm{Pa}`},
        {text:'Divide by the interval length.',math:String.raw`\overline{dp/dx}=150/0.08=1875\ \mathrm{Pa/m}`},
      ],
      check:'This is an adverse pressure gradient for the downstream flow. It does not by itself demonstrate separation.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'An attached thin-airfoil fit agrees with a section’s lift slope and zero-lift angle from −3° to +6°. A second record at +11° shows a broad region of reversed surface flow. What is the most defensible use of the original fit?',
      correct:3,
      options:[
        {text:'Use it unchanged at +11° because the chord and Reynolds number are fixed.',feedback:'Fixed geometry and Reynolds number do not preserve an attached flow assumption after separation.'},
        {text:'Set lift at +11° to zero because reversal is visible.',feedback:'Local reversal does not imply cancellation of the complete pressure and shear loading.'},
        {text:'Reject the earlier attached-range comparison because of the later observation.',feedback:'Evidence at a different flow state does not invalidate all measurements within the original range.'},
        {text:'Retain the supported interval and obtain direct loading data for the separated condition.',feedback:'The fitted attached model was checked over the earlier interval and lacks validation in separated flow.'},
      ],
      hint:'Identify the physical condition needed for the fitted law and the measured range of that evidence.',
      solution:[
        {text:'The original agreement supports a local attached-flow relationship. At +11° the observed reversed region conflicts with that assumption.'},
        {text:'Separate the data regimes. Measure or otherwise validate the actual force near and beyond separation before extending the envelope.'},
      ],
      check:'A good fit inside a restricted interval is useful even when a continuation outside it is not justified.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A pressure-recovered two-dimensional wake has chord reference 0.40 m. Over −0.05 ≤ y ≤ 0.05 m the speed ratio is v = u/U = 0.8 + 4|y| with y in m. Outside that interval v = 1. Use the supplied momentum-deficit relation to find the section drag coefficient.',
      math:String.raw`c_d=\frac{2}{c}\int v(1-v)\,dy`,
      label:'Section drag coefficient', unit:'', value:.5*(.10-.04/3), abs:0.0001,
      slips:[
        {value:0.05,feedback:'This integrates the velocity deficit alone. Local mass flux contributes the factor v.'},
        {value:.25*(.10-.04/3),feedback:'The wake is symmetric. Include the contribution on both sides of y = 0.'},
      ],
      hint:'Use symmetry and expand the product, or express it in terms of the triangular deficit 1 − v.',
      solution:[
        {text:'The linear deficit on each half runs from 0.20 to zero. Its mean is 0.10 and mean square is 0.04/3.',math:String.raw`\overline{v(1-v)}=\overline{(1-v)}-\overline{(1-v)^2}=0.10-0.04/3`},
        {text:'Multiply by total wake width and the coefficient scale.',math:String.raw`c_d=2(0.10)(0.10-0.04/3)/0.40=0.04333`},
      ],
      check:'The result is positive and smaller than 0.05 from a velocity-deficit-only integral, which omits the smaller local mass flux.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A rectangular tunnel wing has span 1.80 m and chord 0.30 m. A measured lift coefficient of 0.60 is accompanied by a total drag coefficient of 0.048. A separate matched test assigns 0.024 to all contributions other than induced drag. Using the classical planar model, infer span efficiency e.',
      label:'Span efficiency', unit:'', value:.36/(Math.PI*6*.024), abs:0.001,
      slips:[
        {value:.36/(Math.PI*6*.048),feedback:'The full measured drag contains the independently assigned profile and other terms. Remove them before fitting the induced component.'},
        {value:.36/(Math.PI*.024),feedback:'Include the aspect ratio computed from the reference geometry.'},
      ],
      hint:'Reduce the measured drag to its induced part before solving for e.',
      solution:[
        {text:'The rectangular aspect ratio equals span divided by chord.',math:String.raw`AR=1.8/0.30=6,\qquad C_{D_i}=0.048-0.024=0.024`},
        {text:'Invert the induced-drag relation.',math:String.raw`e=C_L^2/(\pi AR C_{D_i})=0.7958`},
      ],
      check:'The fitted value depends on the independent separation of profile and induced drag. A bias in that subtraction changes the inferred efficiency.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two tunnel channels use q = ½ρU² and the probe pressure difference pₜ − p, respectively. They are compared in a reversible subsonic flow of a perfect gas. The pressure difference is slightly larger than q. What follows?',
      correct:1,
      options:[
        {text:'Both quantities must agree exactly at every subsonic speed.',feedback:'The incompressible approximation is approached as Mach number tends to zero. Finite-speed compression changes the probe pressure.'},
        {text:'The sign is consistent with the compressible relation. Compare the predicted difference with uncertainty and the allowed reduction error.',feedback:'The first correction raises impact pressure relative to q, so its magnitude and uncertainty need checking.'},
        {text:'The speed channel must be biased high.',feedback:'A high indicated speed would raise its computed q and does not follow from this observation.'},
        {text:'A normal shock must be present ahead of the probe.',feedback:'A smooth isentropic subsonic stagnation process already permits a positive difference.'},
      ],
      hint:'Use the leading compressibility correction at small but finite Mach number.',
      solution:[
        {text:'For small Mach number the ratio is',math:String.raw`(p_t-p)/q=1+M^2/4+O(M^4)`},
        {text:'The leading difference is positive. Compare the full isentropic relationship with the data before assigning instrument error or choosing the simpler reduction.'},
      ],
      check:'Both the model discrepancy and the measurement uncertainty must fit the intended reporting tolerance.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'At a moment reference 0.20 chord aft of the leading edge, a fixed-control model has slopes dCₘ/dα = −0.54 per radian and dC_N/dα = +4.50 per radian. Positive moment raises the nose. Find the neutral point as a fraction of chord measured aft from the leading edge.',
      math:String.raw`C_m(h)=C_m(h_r)+(h-h_r)C_N`,
      label:'Neutral point x/c', unit:'', value:0.32, abs:0.0005,
      slips:[
        {value:0.12,feedback:'That is the static margin at the given reference. Add the reference position to locate the neutral point from the leading edge.'},
        {value:0.08,feedback:'Moving aft increases the slope under the specified transfer relation. The zero occurs aft of the reference.'},
      ],
      hint:'Differentiate the transfer equation and set the transferred moment slope to zero.',
      solution:[
        {text:'At the neutral point, the positive normal slope must cancel the given moment slope.',math:String.raw`0=-0.54+4.50(h_n-0.20)`},
        {text:'Solve for the new normalized location.',math:String.raw`h_n=0.20+0.54/4.50=0.32`},
      ],
      check:'At h = 0.20 the margin is +0.12 chord and the moment slope is restoring.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A synthetic drag run lasts 60 s. With no aerodynamic load the balance zero reads +0.08 N at t = 0 and +0.20 N at t = 60 s. Assume linear drift. A raw reading of 1.45 N at t = 20 s is taken at dynamic pressure 350 Pa and reference area 0.10 m². Find the corrected drag coefficient.',
      label:'Corrected coefficient', unit:'', value:0.038, abs:0.0001,
      slips:[
        {value:1.45/35,feedback:'The raw balance value includes a positive instrument zero. Remove it before normalization.'},
        {value:1.31/35,feedback:'The midpoint zero applies at 30 s. Interpolate at the actual measurement time.'},
      ],
      hint:'Interpolate the unloaded offset in time before subtracting it from the force reading.',
      solution:[
        {text:'At one third of the run the offset is',math:String.raw`z(20)=0.08+(20/60)(0.20-0.08)=0.12\ \mathrm N`},
        {text:'Subtract and normalize.',math:String.raw`C_D=(1.45-0.12)/(350\cdot0.10)=0.0380`},
      ],
      check:'The corrected force is 1.33 N. A separate zero check at 20 s could test the assumed linear drift.',
    }},
  ],
} satisfies Assessment
