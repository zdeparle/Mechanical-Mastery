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
        {text:'Approximately 1204 N',feedback:'The two maximum components occur in different states. Their combination would be an added hypothetical load case.'},
        {text:'Approximately 894 N',feedback:'That is the resultant in state B. The simultaneous 900 N and 200 N components in state A give a larger magnitude.'},
        {text:'Approximately 900 N',feedback:'The vertical component in state A also contributes.'},
        {text:'Approximately 922 N',feedback:'The vector norm for A is slightly larger than the norm for B.'},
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
      prompt:'A plunger spring has a measured axial rate of 5.40 N/mm. Its round wire has diameter 2.50 mm and it has 11 total turns. A replacement has 2.80 mm diameter round wire and 10 total turns. Both have a 22.0 mm outside diameter, two inactive end turns and the same shear modulus. Use the ideal close-coiled model shown for both, with wire diameter d, mean coil diameter D and active count N. Find the replacement rate before any further coils touch.',
      math:'k=\\frac{Gd^4}{8D^3N}',
      label:'Replacement rate', unit:'N/mm', value:10.0142521171875, abs:0.003,
      slips:[
        {value:9.559130112, feedback:'Keeping the mean diameter fixed gives this rate. Thicker wire in a fixed outside envelope moves the centerline inward.'},
        {value:8.9015574375, feedback:'This rate fits equal active counts. Check how many turns can twist in each spring.'},
      ],
      hint:'Draw the wire centerline inside each outside envelope. Divide the two rate equations to eliminate the material property.',
      solution:[
        {text:'Subtract one wire diameter from the outside diameter. Each end of the diameter moves inward by one wire radius.', math:'D_1=19.5\\ \\mathrm{mm},\\quad D_2=19.2\\ \\mathrm{mm}'},
        {text:'Nine turns deform in the original and eight in the replacement. Divide the new rate by the measured one.', math:'\\frac{k_2}{k_1}=\\left(\\frac{2.8}{2.5}\\right)^4\\left(\\frac{19.5}{19.2}\\right)^3\\frac{9}{8}'},
        {text:'Apply the ratio to the measurement.', math:'k_2=5.40(1.85449)\\approx10.014\\ \\mathrm{N/mm}'},
      ],
      check:'All three changes increase the rate. Under the same force the replacement should compress about 54% as far as the original within the model’s linear range.',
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
        {text:'kbkm/(kb + km)',feedback:'The displacement budget is the sum of the two positive spring deformations.'},
        {text:'kb + km',feedback:'Their loaded ends move differently during tightening. The prescribed advance includes both deformations.'},
        {text:'kb²/(kb + km)',feedback:'The external load fraction controls an added separating force after assembly. The nut advance instead accommodates both bolt extension and member shortening.'},
        {text:'max(kb, km)',feedback:'The more compliant spring accommodates more of the advance under a common force.'},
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
      label:'Separating load at slip', unit:'kN', value:8, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Shear demand is still below available friction. Find the share of separating load that unloads the joint and apply the friction coefficient to the remaining clamp.",
        above:"The first slip would have occurred earlier. Find where rising shear demand meets the falling friction capacity while the interface is still compressed."
      },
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
      prompt:'Four identical fasteners sit at (±45, 0) and (0, ±30) mm about their centroid. A horizontal force of 2.60 kN points toward +x along y = −45 mm. Use the elastic model below for the force transmitted through each fastener. Take +x right, +y up and positive moment counterclockwise. Find the largest resultant force magnitude on any one fastener.',
      math:'\\mathbf f_i=\\frac{\\mathbf F}{4}+\\frac{M_z}{\\sum r_j^2}(-y_i,x_i)',
      label:'Largest fastener force', unit:'kN', value:1.25, abs:0.003,
      slips:[
        {value:1.1101801655587258, feedback:'This is the resultant on either 45 mm radius. Check the shorter radii where the moment can reinforce the direct share along its own line.'},
        {value:1.55, feedback:'The largest tangential term is 0.90 kN, but it is vertical. Adding that magnitude to a horizontal share overstates their resultant.'},
      ],
      hint:'Compare the effect of the moment on a fastener on the x axis with its effect on one on the y axis. Which components can add directly?',
      solution:[
        {text:'The load below the centroid produces a positive moment. The direct component at every location is +0.65 kN along x.', math:'M_z=117\\ \\mathrm{kN\\,mm},\\quad \\sum r_i^2=2(45^2+30^2)=5850\\ \\mathrm{mm^2}'},
        {text:'The moment adds 0.020 kN per millimeter of radius, tangent to each radius. On the x axis that contribution is vertical.', math:'|\\mathbf f_{(\\pm45,0)}|=\\sqrt{0.65^2+0.90^2}\\ \\mathrm{kN}\\approx1.110\\ \\mathrm{kN}'},
        {text:'On the y axis both contributions are horizontal. At the lower fastener they reinforce one another. The lower fastener governs.', math:'f_x(0,+30)=0.05\\ \\mathrm{kN},\\quad f_x(0,-30)=1.25\\ \\mathrm{kN}'},
      ],
      check:'The horizontal shares sum to 2.60 kN. The two vertical shares cancel as forces and together provide 81 kN·mm of moment. The horizontal shares supply the remaining 36 kN·mm.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two concepts both satisfy all mandatory requirements. On normalized benefit scores from zero to ten, A scores 9 for service access and 5 for low mass. B scores 6 for service access and 8 for low mass. Choose by weighted sum with service-access weight w and remaining weight 1 − w. Stakeholders consider w from 0.40 through 0.70 plausible. What does sensitivity analysis show?',
      correct:2,
      options:[
        {text:'A wins at w = 0.40 and A wins at w = 0.70.',feedback:'At w = 0.40, B has higher total benefit.'},
        {text:'B wins at w = 0.40 and B wins at w = 0.70.',feedback:'At w = 0.70, A has higher total benefit.'},
        {text:'B wins at w = 0.40 and A wins at w = 0.70.',feedback:'A leads for higher service-access weights and B leads for lower weights.'},
        {text:'A wins at w = 0.40 and B wins at w = 0.70.',feedback:'Increasing the service weight favors A because it has better service access. Check which score receives w at each endpoint.'},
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
      label:'Variable-load multiplier', unit:'', value:2, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Total tension stays below the allowance. Subtract the fixed bias from the allowable force and use the entire remainder for the scaled service load.",
        above:"Total tension exceeds the allowance. Multiply just the service component by your factor and add the unchanged bias before checking the force limit."
      },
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
      prompt:'A guided spring cycles between corrected shear stresses of 60 and 180 MPa. A revised cam changes the endpoints to 100 and 190 MPa. Use the linear fatigue index below with stress amplitude and mean in MPa. The separate peak limit is 185 MPa. What happens to the index, and does the revised spring satisfy the peak limit?',
      math:String.raw`U=\tau_a/180+\tau_m/300`,
      correct:1,
      options:[
        {text:'The index falls and the revised peak exceeds the limit.',feedback:'The alternating term falls, but the positive mean term rises. Both changes enter with their own intercepts.'},
        {text:'The index stays fixed while peak shear exceeds the limit.',feedback:'The smaller amplitude offsets the higher mean exactly in this screen. The revised endpoint reaches 190 MPa.'},
        {text:'The index rises and the revised peak exceeds the limit.',feedback:'The mean increases by 25 MPa, but the amplitude falls by 15 MPa against a smaller intercept. Compare the weighted changes.'},
        {text:'The index stays fixed while peak shear meets the limit.',feedback:'The peak check uses the upper endpoint, not the mean or the index. That endpoint exceeds 185 MPa.'},
      ],
      hint:'Compute half the range and half the sum for each cam. Keep the largest stress for the separate peak comparison.',
      solution:[
        {text:'The two endpoint changes reduce the stress amplitude by 15 MPa while raising the mean by 25 MPa.',math:String.raw`(\tau_a,\tau_m)_{\rm old}=(60,120),\qquad(\tau_a,\tau_m)_{\rm new}=(45,145)`},
        {text:'Each weighted change has magnitude 1/12. Their contributions cancel.',math:String.raw`\Delta U=-15/180+25/300=0`},
        {text:'The upper endpoint still rises from 180 to 190 MPa. That puts it 5 MPa above the separate peak limit.'},
      ],
      check:'Computing the two indices directly gives 11/15 in both cases. Passing an index limit of one would leave the peak violation in place.',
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
