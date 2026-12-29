import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Mechanical design · Midterm A', minutes:100,
  description:'Translate motion, duty and uncertainty into limits on spring geometry, joint load paths and weld groups. Treat supplied allowables as illustrative classroom criteria.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A simulated indexing move starts and finishes at rest over 0.42 m in 0.70 s. Its trapezoidal velocity profile has a linear increase in speed for 0.20 s, constant speed for 0.35 s and a linear decrease in speed for 0.15 s. Find the larger magnitude of the two constant accelerations.',
      label:'Peak acceleration', unit:'m/s²', value:.42/(.35+.175)/.15, abs:0.005,
      slips:[
        {value:4,feedback:'That is the acceleration magnitude on the longer ramp. Compare with the shorter stopping ramp.'},
        {value:8,feedback:'Allocating all travel to the plateau omits both ramp distances. Include their triangular areas when finding speed.'},
      ],
      hint:'Find plateau speed from the two triangular areas and the rectangular area.',
      solution:[
        {text:'During either ramp the average speed is half the plateau value V. Add the two triangular areas and the rectangular area under the speed trace.',math:String.raw`0.42=\tfrac12(0.20)V+0.35V+\tfrac12(0.15)V`},
        {text:'The displacement is the plateau speed times the effective duration of the three regions.',math:String.raw`V=0.42/[0.35+(0.20+0.15)/2]=0.80\ \mathrm{m/s}`},
        {text:'The same speed change occurs over different times.',math:String.raw`|a|_{\max}=\max(0.80/0.20,0.80/0.15)=5.333\ \mathrm{m/s^2}`},
      ],
      check:'The faster stopping ramp governs acceleration. The mean speed over the move is only 0.60 m/s.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'An instrumented bracket sees two mutually exclusive states. At state A the orthogonal force components are (900, 200) N. At state B they are (400, 800) N. Both measurements are exact and no other states occur. Which scalar resultant should govern a maximum-force check of the actual duty?',
      correct:3,
      options:[
        {text:'1204 N from combining the two component maxima',feedback:'The two maximum components occur in different states. Their combination would be an added hypothetical load case.'},
        {text:'894 N because the sum of components is higher in B',feedback:'Use the vector norm at each state. The sum of magnitudes is not a resultant.'},
        {text:'900 N because the largest measured component is horizontal',feedback:'The vertical component in state A also contributes.'},
        {text:'About 922 N from the two simultaneous readings in A',feedback:'The vector norm for A is slightly larger than the norm for B.'},
      ],
      hint:'Keep each pair of simultaneous measurements together until the force magnitude has been calculated.',
      solution:[
        {text:'Compare the squares of the resultants without rounding.',math:String.raw`R_A^2=900^2+200^2=850000,\quad R_B^2=400^2+800^2=800000`},
        {text:'The larger resultant comes from state A.',math:String.raw`R_{\max}=\sqrt{850000}=921.95\ \mathrm N`},
      ],
      check:'A separate design envelope could deliberately combine extremes, but that would answer a different question from the measured duty maximum.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A close-coiled helical compression spring has wire diameter 3.0 mm and outside diameter 27 mm. Its 10 total turns include two inactive end turns. Take shear modulus 79 GPa and model spring rate as shown, with D the mean diameter. Find the axial rate.',
      math:String.raw`k=\frac{Gd^4}{8D^3 N_a}`,
      label:'Axial rate', unit:'N/mm', value:79000*3**4/(8*24**3*8), abs:0.003,
      slips:[
        {value:79000*3**4/(8*27**3*8),feedback:'The wire centerline diameter is one wire diameter below the outside diameter.'},
        {value:79000*3**4/(8*24**3*10),feedback:'The rate formula counts active turns only. Two end turns are inactive.'},
      ],
      hint:'Locate the radius of the wire centerline in an end view and count only deforming turns.',
      solution:[
        {text:'The mean diameter is 24 mm and there are eight active turns. Write G in N/mm².',math:String.raw`D=27-3=24\ \mathrm{mm},\quad N_a=10-2=8`},
        {text:'Substitute consistent millimeter quantities.',math:String.raw`k=\frac{79000(3)^4}{8(24)^3(8)}=7.233\ \mathrm{N/mm}`},
      ],
      check:'The spring index D/d is eight. For this ideal rate, doubling active turns without changing coil geometry would halve the rate.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A spring cycles between forces of 40 and 160 N. The corrected shear stress is 2.0 MPa per newton at both endpoints. The stated screening line uses intercepts 240 MPa for shear amplitude and 640 MPa for mean shear. With both endpoints scaling proportionally, find the common multiplier at the line.',
      math:String.raw`u=\frac{\tau_a}{240}+\frac{\tau_m}{640},\qquad u\le1`,
      label:'Proportional multiplier', unit:'', value:1/(120/240+200/640), abs:0.002,
      slips:[
        {value:0.8125,feedback:'That is current utilization. The common load multiplier reaches the boundary when its product with utilization equals one.'},
        {value:1/(240/240+200/640),feedback:'The alternating stress is half the peak-to-peak stress range.'},
      ],
      hint:'Reconstruct stress endpoints and separate the half-range from the midpoint before scaling.',
      solution:[
        {text:'The corrected endpoints are 80 and 320 MPa.',math:String.raw`\tau_a=(320-80)/2=120,\qquad\tau_m=(320+80)/2=200\ \mathrm{MPa}`},
        {text:'Both terms scale linearly with the common multiplier.',math:String.raw`\lambda=(120/240+200/640)^{-1}=1.231`},
      ],
      check:'The ratio assumes both endpoints scale. A fixed installation preload with only variable stroke would need a different load path.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A clamped joint is represented by a tensile bolt spring of stiffness kb and a compressive member spring of stiffness km. A fixed nut advance after snug creates preload without any external force. Which equivalent stiffness relates advance to preload in the elastic model?',
      correct:0,
      options:[
        {text:'kbkm/(kb + km) from the common preload',feedback:'The displacement budget is the sum of the two positive spring deformations.'},
        {text:'kb + km from a common tightening displacement',feedback:'Their loaded ends move differently during tightening. The prescribed advance includes both deformations.'},
        {text:'kb²/(kb + km) from applying the load fraction to kb',feedback:'The external load fraction controls an added separating force after assembly. The nut advance instead accommodates both bolt extension and member shortening.'},
        {text:'The larger stiffness since it controls advance',feedback:'The more compliant spring accommodates more of the advance under a common force.'},
      ],
      hint:'Write the advance as the sum of extension and shortening magnitudes at the same preload.',
      solution:[
        {text:'Tightening after snug imposes a relative advance δ.',math:String.raw`\delta=F_i/k_b+F_i/k_m`},
        {text:'Invert this compliance to obtain the preload per unit advance.',math:String.raw`F_i/\delta=\frac{k_b k_m}{k_b+k_m}`},
      ],
      check:'The effective stiffness is below either individual stiffness. As the members become rigid it approaches the bolt stiffness.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A joint has one centered bolt with initial clamp 18 kN and load fraction C = 0.25 while closed. A separating load P in kN also produces a transverse shear demand V = 0.30P. The compressed interface provides friction capacity 0.20 times remaining clamp. Assume no other load path until slip. At what positive P does incipient slip first occur?',
      label:'Separating load at slip', unit:'kN', value:8, abs:0.005,
      slips:[
        {value:12,feedback:'That uses the initial clamp throughout loading. The interface unloads as P rises.'},
        {value:24,feedback:'That is the ideal separation load. Compare the growing shear demand with friction capacity while contact remains.'},
      ],
      hint:'Set shear demand equal to friction capacity using the remaining compression at that same load.',
      solution:[
        {text:'As the separating force rises, the bolt takes a quarter of the increment. The rest unloads the contact. Friction capacity therefore falls even as the required transverse force rises.',math:String.raw`V_{\rm cap}=0.20(18-0.75P),\qquad V_{\rm req}=0.30P`},
        {text:'Prior to separation the clamp falls by (1 − C)P.',math:String.raw`0.30P=0.20[18-0.75P]`},
        {text:'Collect the two load-dependent terms and check the solution lies on the closed branch.',math:String.raw`P=3.6/0.45=8.00\ \mathrm{kN},\qquad F_c=12.0\ \mathrm{kN}`},
      ],
      check:'Both friction capacity and demand are 2.4 kN at this point. Separation at 24 kN would occur later in a no-slip continuation.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Four identical fasteners lie at (±40, ±30) mm about their centroid. A planar force of 4.0 kN acts downward on a vertical line x = +75 mm. For the force transmitted through each fastener use the direct equal share plus the elastic moment term below. Positive moment is counterclockwise. Find the largest fastener force magnitude.',
      math:String.raw`\mathbf f_i=\mathbf F/4+(M_z/\sum r_j^2)(-y_i,x_i)`,
      label:'Maximum fastener force', unit:'kN', value:Math.hypot(.90,2.20), abs:0.003,
      slips:[
        {value:2.5,feedback:'The direct and rotational shear vectors at this point are not parallel. Add components before taking the magnitude.'},
        {value:Math.hypot(.90,.20),feedback:'That is the magnitude in the left-hand pair where the vertical components largely cancel.'},
      ],
      hint:'Find the sign of the moment first. Compare the fasteners on each side of the centroid.',
      solution:[
        {text:'The clockwise moment is −300 kN·mm. The group sum is 4(40² + 30²) = 10,000 mm².',math:String.raw`M_z/\sum r_j^2=-0.030\ \mathrm{kN/mm}`},
        {text:'At either x coordinate the sign of y only reverses the horizontal component. Compare the two vertical components to locate the critical column.',math:String.raw`f_y(+40)=-1-1.20,\qquad f_y(-40)=-1+1.20\quad(\mathrm{kN})`},
        {text:'On the right, the moment adds −1.20 kN vertically to the −1 kN direct share. Horizontal magnitude is 0.90 kN on all four.',math:String.raw`f_{\max}=\sqrt{0.90^2+2.20^2}=2.377\ \mathrm{kN}`},
      ],
      check:'The left pair has upward net vertical component +0.20 kN each. Summing all four vertical components returns −4.0 kN.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two concepts both satisfy all mandatory requirements. On normalized benefit scores from zero to ten, A scores 9 for service access and 5 for low mass. B scores 6 for service access and 8 for low mass. Choose by weighted sum with service-access weight w and remaining weight 1 − w. Stakeholders consider w from 0.40 through 0.70 plausible. What does sensitivity analysis show?',
      correct:2,
      options:[
        {text:'A wins for every plausible weighting.',feedback:'At w = 0.40, B has higher total benefit.'},
        {text:'B wins for every plausible weighting.',feedback:'At w = 0.70, A has higher total benefit.'},
        {text:'The ranking reverses at w = 0.50.',feedback:'A leads for higher service-access weights and B leads for lower weights.'},
        {text:'The mass criterion precludes using a combined score.',feedback:'The specified scores already share a normalized higher-is-better direction.'},
      ],
      hint:'Subtract the two weighted scores before evaluating individual scenarios.',
      solution:[
        {text:'The service score advantage is +3 and the low-mass score disadvantage is −3.',math:String.raw`S_A-S_B=3w-3(1-w)=6w-3`},
        {text:'The difference crosses zero inside the plausible interval.',math:String.raw`w_{\rm tie}=3/6=0.50`},
      ],
      check:'This is a preference sensitivity result after mandatory constraints have already been checked. It cannot override a failed requirement.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A tension member under a common positive service-load multiplier λ has total force 2.0 + 3.0λ kN. The 2.0 kN term is a fixed bias. Allowable force for this classroom comparison is 8.0 kN. Find the largest multiplier on the variable service load.',
      label:'Variable-load multiplier', unit:'', value:2, abs:0.001,
      slips:[
        {value:1.6,feedback:'That multiplies the fixed bias as well as the service increment. Keep the 2.0 kN term unchanged.'},
        {value:8/3,feedback:'Part of the force budget is already consumed by the fixed bias.'},
      ],
      hint:'Subtract the fixed load from capacity before scaling the variable portion.',
      solution:[
        {text:'At the limiting state total force equals the allowable.',math:String.raw`2.0+3.0\lambda=8.0`},
        {text:'Only the variable term scales with λ.',math:String.raw`\lambda_{\max}=(8.0-2.0)/3.0=2.00`},
      ],
      check:'At nominal service the force is 5.0 kN. Doubling only the variable component raises it to 8.0 kN.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A linear spring cycles through a fixed positive deflection range from a preloaded position. Additional installation compression raises both endpoint forces by the same amount. Corrected shear is proportional to force. Which change follows under a straight positive-intercept mean–alternating stress screen?',
      correct:1,
      options:[
        {text:'The alternating stress rises and mean stress stays fixed.',feedback:'Both endpoints move together. Their difference stays fixed.'},
        {text:'Mean stress rises at fixed alternating stress, leaving less margin.',feedback:'Equal shifts of both endpoints move the midpoint without changing the half-range.'},
        {text:'Alternating stress falls because the spring operates at a higher positive preload.',feedback:'The unchanged deflection range and linear rate keep the force range fixed.'},
        {text:'The unchanged force range preserves the original stress margin.',feedback:'The stated screen includes a term for mean stress as well as amplitude.'},
      ],
      hint:'Track the two endpoints and form their sum and difference separately.',
      solution:[
        {text:'An added constant shear Δτ shifts both endpoints equally.',math:String.raw`\tau_a'=\tfrac12[(\tau_h+\Delta\tau)-(\tau_l+\Delta\tau)]=\tau_a`},
        {text:'The midpoint shifts by the full increment.',math:String.raw`\tau_m'=\tau_m+\Delta\tau,\qquad \Delta u=\Delta\tau/B>0`},
      ],
      check:'Extra preload can improve seating force while making this fatigue screen and available travel more restrictive.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A virtual joint has bolt stiffness 180 kN/mm and member stiffness 360 kN/mm. A thread lead of 1.50 mm per full turn relates ideal rotation to nut advance after snug. Later settlement removes 0.025 mm of elastic advance. Assuming no yielding or backlash, what rotation beyond snug gives 15.0 kN retained preload?',
      label:'Required rotation', unit:'°', value:36, abs:0.01,
      slips:[
        {value:30,feedback:'That advance creates the target before settlement. Add the lost elastic advance to the installation displacement.'},
        {value:26,feedback:'The bolt stretches and the members compress. Include both elastic displacements and the settlement allowance.'},
      ],
      hint:'Reconstruct the total installed displacement needed before the settlement loss.',
      solution:[
        {text:'At a common preload the bolt lengthens while the stack shortens. Both motions consume nut advance. Settlement consumes part of that same travel, so allow for it up front.',math:String.raw`\delta_{\rm retained}=F\left(\frac1{k_b}+\frac1{k_m}\right)`},
        {text:'At the retained force the sum of elastic displacements is 0.125 mm.',math:String.raw`\delta_{\rm installed}=15/180+15/360+0.025=0.150\ \mathrm{mm}`},
        {text:'Convert advance to the fraction of one turn using the thread lead.',math:String.raw`\theta=360^\circ(0.150/1.50)=36.0^\circ`},
      ],
      check:'The ideal initial preload is 18 kN and the predicted loss is 3 kN. Actual tightening behavior needs independent calibration.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A closed circular weld group has mean radius 50 mm and uniform effective throat thickness 4 mm. A pure in-plane torsional couple of magnitude 1.50 kN·m acts about the group center normal to its plane. Use an ideal line-throat model with tangential traction and no direct shear. Find the nominal shear stress magnitude.',
      label:'Throat shear stress', unit:'MPa', value:1.50e6/(2*Math.PI*4*50**2), abs:0.01,
      slips:[
        {value:1.5e6/(Math.PI*4*50**2),feedback:'The effective throat length is the full circumference, not half of it.'},
        {value:1.50e6/(2*Math.PI*4*50),feedback:'After finding the throat area include the moment arm that converts tangential force to torque.'},
      ],
      hint:'Every throat element lies at the same radius. Sum all resisting moments for a constant shear magnitude.',
      solution:[
        {text:'The throat area is circumference times effective thickness. Opposite tangential forces cancel in the resultant but add in moment.',math:String.raw`M=\tau(2\pi r t)r`},
        {text:'Use N·mm and millimeters to obtain MPa.',math:String.raw`\tau=\frac{1.50\times10^6}{2\pi(50)^2(4)}=23.873\ \mathrm{MPa}`},
      ],
      check:'The shear stress is uniform in magnitude under this circular line model. Discontinuities, local notch stresses and residual stress are excluded.',
    }},
  ],
} satisfies Assessment
