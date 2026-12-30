import figures from '../figures/statics/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Wedges, screws and belt drives',
  question:'Will a loaded wedge stay in place when the operator lets go, or must a drive hold it?',
  goals:[
    'Resolve the two impending directions of motion in a wedge and explain self-locking.',
    'Relate screw lead and mean radius to the torque required in either direction.',
    'Derive and use the limiting tension ratio of a flexible belt without assuming every contact is at slip.',
  ],
  needs:['Static friction angles and two-force balances','Trigonometric addition formulas','Natural logarithms and integration of 1/x'],
  workshop:'09-02',
  onPaper: {
    after:"Unwrap a square thread",
    title:"Can a thrust collar change the direction of the holding torque?",
    ask:"A square-thread lifting screw supports 2000 N. The mean thread radius is 10 mm, the tangent of the lead angle is 0.14 and the thread friction coefficient is 0.10. A flat thrust collar carries the full axial load with uniform pressure from radius 10 to 20 mm. Its static friction coefficient is 0.030. At impending rotation assume sliding begins over the whole collar. Find the required applied torque for impending descent, positive in the lowering direction, and the collar coefficient that makes this torque zero.",
    steps:[
      {text:"The lead angle exceeds the thread friction angle. Treating the thread alone, the negative result would require a braking torque.",
        math:"T_{\\rm thread}=2000(0.010)\\frac{0.10-0.14}{1+0.10(0.14)}\\ \\mathrm{N\\,m}\\approx-0.789\\ \\mathrm{N\\,m}"},
      {text:"An annulus of radius r carries normal force proportional to its area 2πr dr. Friction acts with another factor r for its moment. Divide the two integrals to obtain the effective radius.",
        math:"r_e=\\frac{\\int_a^b r^2\\,dr}{\\int_a^b r\\,dr}=\\frac{2(b^3-a^3)}{3(b^2-a^2)}\\approx15.56\\ \\mathrm{mm}"},
      {text:"Collar friction opposes the impending descent, so add its magnitude to the signed drive torque. The collar contributes about 0.933 N·m. The model now requires an active lowering torque.",
        math:"T_{\\rm down}=T_{\\rm thread}+\\mu_c W r_e\\approx+0.144\\ \\mathrm{N\\,m}"},
      {text:"Set the sum to zero. The transition occurs at a collar coefficient of about 0.0254.",
        math:"\\mu_{c,*}=-T_{\\rm thread}/(W r_e)"},
    ],
    verify:"Uniform pressure puts more load on the outer radial half, so the effective radius should lie between 15 and 20 mm. With zero collar friction the signed requirement returns to −0.789 N·m.",
  },
  sections:[
    {title:'Follow the relative motion at each interface',steps:[
      {text:'A wedge moves horizontally beneath a block constrained by a smooth vertical guide. Its top slopes downward to the right at angle α. Moving the wedge right raises the block. Let W be the block weight and w the wedge weight.'},
      {text:'On the block, the upward normal points right of vertical by α. During impending lift the block tends to slide up and left relative to the wedge. Friction on the block points down and right. It tilts the resultant a further friction angle φ away from vertical, where tan φ is the upper friction coefficient.'},
      {text:'The guide supplies horizontal force only, so the vertical component of the wedge reaction is W. Its horizontal component on the block is W tan(α + φ). On the wedge this acts left. At the floor, the normal force is W + w. With floor coefficient μᵦ, the rightward force to initiate lift is',math:String.raw`P_{\rm lift}=W\tan(\alpha+\phi)+\mu_b(W+w)`},
      {text:'At impending lowering, both friction directions reverse. Continue to report the applied drive force positive to the right.',math:String.raw`P_{\rm lower}=W\tan(\alpha-\phi)-\mu_b(W+w)`},
      {text:'The wedge can remain at rest for drives between the lower and upper thresholds, including equality in this ideal model. A positive lower threshold means a rightward holding force is needed to prevent retreat. A negative value means the operator must pull left to initiate lowering. These formulas assume maintained contact, no tipping, no guide friction and α + φ below 90°.'},
    ]},
    {title:'Unwrap a square thread',steps:[
      {text:'One revolution of a screw travels a circumference 2πr at the mean thread radius. Over that revolution the nut advances by the lead l. Unwrapping gives an incline of angle λ. For a multiple-start thread, lead equals pitch times the number of starts.',math:String.raw`\tan\lambda=\frac{l}{2\pi r}`},
      {text:'Assume a square thread, centered axial load W, friction angle φ and negligible collar friction. Call the circumferential force F. In the unwrapped view the thread normal is W cos λ + F sin λ. At impending ascent the uphill balance is F cos λ − W sin λ = tan φ (W cos λ + F sin λ). Solving gives F = W tan(λ + φ) for λ + φ below 90°. Multiply by the mean radius to find torque.',math:String.raw`T_{\rm raise}=Wr\tan(\lambda+\phi)`},
      {text:'Using positive torque in the lowering direction for this next expression, the torque required to initiate descent is',math:String.raw`T_{\rm down}=Wr\tan(\phi-\lambda)`},
      {text:'A positive Tdown means a drive must actively lower the load. A negative value calls for braking action in the opposite sense. At equality of lead and friction angle the ideal model has no reserve against backdriving. Thread flank angle, collars and differences between static and moving friction affect real screws.'},
    ]},
    {title:'Add friction around a curved contact',steps:[
      {text:'For a light flexible belt around a fixed rough cylinder, isolate a short arc dθ in radians. The two end tensions turn slightly relative to each other. Their inward resultant is approximately T dθ. At impending gross slip, the difference in tension equals the limiting tangential friction.'},
      {text:'Measure θ from the low-tension end toward the high-tension end. Integrate with constant coefficient μ over the contact angle β.',math:String.raw`\frac{dT}{T}=\mu\,d\theta\quad\Rightarrow\quad\frac{T_{\rm high}}{T_{\rm low}}=e^{\mu\beta}`},
      {text:'For a static contact below the limit the actual ratio can be smaller. The equation supplies a bound. Another condition determines the individual tensions. In a simple flat belt wrapped on a drum of radius R, the net torque magnitude is (Thigh − Tlow)R.'},
      {text:'The derivation neglects belt stiffness, inertia and centrifugal effects. A grooved belt changes the normal loading and needs a different contact model.'},
    ]},
  ],
  worked:[
    {title:'Check a square-thread positioner',prompt:'A square-thread screw supports 8.00 kN at a 10.0 mm mean radius. Lead is 4.00 mm per revolution and static friction coefficient is 0.150. Find the torques needed to start raising and lowering. Neglect collar friction.',steps:[
      {text:'The length ratio 4/(20π) gives a lead angle of about 3.643°. The friction angle arctan 0.150 is about 8.531°. The larger friction angle predicts self-locking.'},
      {text:'The axial load times mean radius is 80.0 N·m. Use the sum of the angles for raising and friction angle minus lead angle for the required lowering drive.',math:String.raw`T_{\rm raise}\approx17.26\,\mathrm{N\,m},\qquad T_{\rm down}\approx6.84\,\mathrm{N\,m}`},
    ],check:'Both are positive magnitudes in their respective directions. With zero friction the lowering expression would change sign, indicating the need for a brake.'},
    {title:'Test a half-wrap holding line',prompt:'A light line wraps halfway around a stationary post with static coefficient 0.250. An operator maintains 80.0 N on one side. Can the other side hold 160 N without gross slip?',steps:[
      {text:'A half wrap is π radians. The largest supported ratio in this direction is exp(0.25π) ≈ 2.1933.'},
      {text:'The actual ratio is 2.00, within the bound. The limiting load with this holding force is about 175.46 N. The 160 N case requires a minimum coefficient of ln 2/π ≈ 0.2206.'},
    ],check:'Using equality throughout would predict a 175.46 N load even when the actual applied tension is 160 N. Static friction adjusts below its limit.'},
    {
      title:"A tension gauge between two posts",
      prompt:"A weightless flexible line wraps 180° around fixed post A, then 90° around fixed post B. Their static friction coefficients are 0.20 and 0.30. The free ends carry 100 N before A and 240 N beyond B. Straight portions have no distributed load. Find the possible tension range in the straight span between the posts. A gauge there reports 140 N. Can both wraps be stationary under the stated model?",
      steps:[
        {text:"A stationary wrap imposes a bound on the larger tension divided by the smaller. Write both senses of that bound for the unknown middle tension T, using radians."},
        {text:"Post A admits this interval, with forces in newtons.",math:"100e^{-0.20\\pi}\\le T\\le100e^{0.20\\pi}"},
        {text:"At B the known end tension is 240 N. The smaller wrap angle changes the exponent. The same T must satisfy both posts.",math:"240e^{-0.15\\pi}\\le T\\le240e^{0.15\\pi}"},
        {text:"The lower bound comes from B and the upper bound from A. Their exact values are 240 exp(−0.15π) N and 100 exp(0.20π) N, about 149.81 and 187.45 N. Both rounded endpoints lie just outside the interval. At 0.01 N increments, 149.82 through 187.44 N work. A reading of 140 N violates the bound at B."},
      ],
      check:"At 160 N the two actual ratios are 1.60 and 1.50, below the respective limits of about 1.8745 and 1.6020. Saturating both wraps simultaneously would give an overall ratio near 3.003, larger than the actual 2.40.",
    },
  ],
  practice:[
    {kind:'number',label:'Rightward lifting force',unit:'N',value:120,abs:0.1,
      prompt:'A weightless frictionless wedge raises a vertically guided 600 N load. Its top drops 1 mm per 5 mm to the right. Find the horizontal rightward force for quasistatic lifting.',
      hint:'The rise per horizontal travel gives the tangent of the incline angle.',
      slips:[{value:3000,feedback:'That uses the reciprocal travel ratio. The wedge moves five times farther than the lifted load.'}],
      solution:[
        {text:'With no friction the contact resultant is normal to the slope. Its horizontal component equals W tan α.'},
        {text:'Here tan α = 1/5, so the required force is 120 N.'},
      ],check:'Over 5 mm of input motion the work equals 120 × 5 N·mm, matching 600 × 1 N·mm of output.'},
    {kind:'number',label:'Lead angle',unit:'°',value:Math.atan(6/(24*Math.PI))*180/Math.PI,abs:0.01,
      prompt:'A two-start screw has pitch 3.00 mm and mean diameter 24.0 mm. What is its lead angle?',
      hint:'One full turn advances by two pitches. Use circumference at the mean diameter.',
      slips:[{value:Math.atan(3/(24*Math.PI))*180/Math.PI,feedback:'This uses one pitch per turn. Include both thread starts.'}],
      solution:[
        {text:'The lead is 6.00 mm. The mean circumference is 24π mm.'},
        {text:'The inverse tangent of 6/(24π) gives about 4.55°.'},
      ],check:'The diameter belongs inside π times diameter. Using 2π times diameter would halve the tangent.'},
    {kind:'choice',prompt:'A square-thread screw has a lead angle of 7° and a static friction angle of 5°. With no collar friction or external brake, what does the ideal model predict for an axial load tending to lower?',
      options:[
        {text:'The load can backdrive because lead exceeds friction angle.',feedback:'The lead angle exceeds the friction angle, so friction cannot hold the load without an opposing torque.'},
        {text:'The screw self-locks because raising torque is positive.',feedback:'A positive raising torque can occur on either side of the self-locking threshold. Examine the lowering direction.'},
        {text:'The screw is exactly at the self-locking threshold.',feedback:'The threshold requires the same value for both angles.'},
      ],correct:0,hint:'Evaluate the sign of tan(φ − λ) for a positive lowering drive convention.',
      solution:[
        {text:'The difference φ − λ equals −2°. The required lowering drive torque is therefore negative.'},
        {text:'An external torque opposing descent would be needed to hold the load at the stated idealized contact limit.'},
      ],check:'Increasing the static friction angle above 7° would cross the assumed threshold.'},
    {kind:'number',label:'Minimum low-side tension',unit:'N',value:500*Math.exp(-.3*1.5*Math.PI),abs:0.1,
      prompt:'A stationary flat belt wraps 270° around a fixed drum with static coefficient 0.300. The high-side tension is 500 N. Find the least low-side tension at the threshold of gross slip.',
      hint:'Convert the full contact angle to radians and solve the ratio for the smaller tension.',
      slips:[{value:500*Math.exp(-.3*Math.PI/2),feedback:'A 90° uncovered arc leaves a 270° contact arc. Use the angle actually wrapped.'}],
      solution:[
        {text:'The wrap angle is 3π/2 radians. The greatest ratio is exp(0.300 × 3π/2).'},
        {text:'Divide 500 N by this ratio to obtain about 121.62 N.',math:String.raw`T_{\rm low}=500e^{-0.45\pi}\,\mathrm N`},
      ],check:'A larger wrap allows a smaller holding tension for the same high-side force.'},
  ],
  assignment:{
    title:'Specify a bidirectional wedge drive',
    brief:'A wedge weighing 100 N moves on a horizontal floor. Its top slopes downward to the right at 12°. A smooth vertical guide constrains a 2000 N load on that surface. Upper static friction coefficient can vary from 0.100 to 0.200 and floor coefficient from 0.040 to 0.080 independently. Use the translational contact model, with tipping excluded by the geometry. The drive can push right with 1000 N and pull left with 150 N.',
    deliverables:[
      'Describe both limiting friction directions on the wedge for lift and descent. Derive the two signed force thresholds.',
      'Determine whether zero drive force holds the load for every coefficient pair. Give one pair requiring a rightward hold and another requiring a leftward pull to lower.',
      'Test the drive limits for starting upward and downward motion across the range. Give the smallest whole-newton rightward rating meeting the ideal onset calculation. State what remains unknown during motion.',
    ],
    review:[
      {text:'During lift the load’s friction on the wedge points up the slope to the left, and the floor friction points left. During lowering both reverse. The floor normal is 2100 N. With upper coefficient μ and base coefficient b, use the signed thresholds below.',math:String.raw`\begin{aligned}P_U&=2000\tan(12^\circ+\arctan\mu)+2100b\\P_L&=2000\tan(12^\circ-\arctan\mu)-2100b\end{aligned}`},
      {text:'For μ = 0.100 and b = 0.040 the lower threshold is +136.43 N. Releasing the drive here would allow retreat. At μ = 0.200 and b = 0.080 the lower threshold is −143.91 N. The wedge can hold at zero drive and needs an active pull to descend.'},
      {text:'The upper threshold rises with both coefficients. The lower threshold falls with both. Its largest positive value, +136.43 N, is within the 1000 N rightward rating. Its most negative value sets the required leftward rating. The high-friction corner therefore controls both the maximum lifting push and the maximum lowering pull. Lifting requires 1029.75 N and lowering may require 143.91 N leftward.'},
      {text:'The available leftward drive covers onset, while the rightward drive falls short. The least whole-newton rightward value for the model is 1030 N. Motion and stopping require kinetic friction, inertia and control of the load when it tends to drive the wedge back.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 9.3, Wedges',url:'https://engineeringstatics.org/Chapter_09-block-and-wedge-friction.html',lookFor:'Follow the direction of relative slip on both faces of a wedge.'},
    {title:'Engineering Statics, 9.4, Screw Threads',url:'https://engineeringstatics.org/Chapter_09-screw-friction.html',lookFor:'Relate the unwrapped thread to lead angle and the onset of backdriving.'},
    {title:'Engineering Statics, 9.5, Flexible Belts',url:'https://engineeringstatics.org/Chapter_09-flexible-belt-friction.html',lookFor:'Check where impending slip enters the tension-ratio derivation.'},
  ],
} satisfies Week
