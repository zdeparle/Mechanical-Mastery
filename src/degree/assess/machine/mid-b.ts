import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Mechanical design · Midterm B', minutes:100,
  description:'Compare fixed loads with scaled loads, assess dimensional and assembly variation, and determine what happens as interfaces lose contact. Use the given idealizations only.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A metrology fixture must support 50 N with at most 30 μm probe displacement and fit within a 90 mm height envelope. Short assembly time is a weighted preference. A proposal scores highest on the weighted preferences, but predicts 38 μm at 50 N and a height of 82 mm. Treat the supplied predictions as exact for this screen. Which decision respects the brief?',
      correct:0,
      options:[
        {text:'Hold the design. Probe displacement exceeds the limit at 50 N.',feedback:'A preference score ranks only proposals that clear the mandatory gates.'},
        {text:'Accept the design. The 8 mm height reserve offsets excess displacement.',feedback:'The requirements have separate meanings and cannot be offset without an approved change to the brief.'},
        {text:'Accept the design. The assembly time gives the best preference score.',feedback:'A preferred assembly time cannot override a mandatory stiffness condition.'},
        {text:'Hold the design until it passes a displacement test at a lower force.',feedback:'The specified comparison point is 50 N. A test below that load would change the requirement.'},
      ],
      hint:'Classify each item in the brief as a requirement or a preference, then evaluate them in that order.',
      solution:[
        {text:'The height has positive reserve. The displacement has a negative margin at the specified load.',math:String.raw`90-82=8\ \mathrm{mm},\qquad30-38=-8\ \mathrm{\mu m}`},
        {text:'The failed stiffness requirement prevents ranking this unchanged proposal among the feasible concepts. A redesign could use the unused height to increase stiffness.'},
      ],
      check:'A prediction for a redesigned fixture would need its own load and envelope checks.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'The net force is the difference of two indicated loads A − B. Indications are 2.50 and 1.20 kN. The same additive calibration error b, bounded by ±0.08 kN, affects both readings identically. Independent additive errors on A and B are bounded by ±0.03 and ±0.05 kN. Treat the independent bounds as simultaneously attainable. Find the largest possible true value of A − B.',
      label:'Largest net force', unit:'kN', value:1.38, abs:0.001,
      slips:[
        {value:1.54,feedback:'A shared additive error cancels in a difference. It cannot take opposite signs on the two channels.'},
        {value:1.30+Math.hypot(.03,.05),feedback:'These are simultaneous bounds. Quadrature would apply to a different statistical model.'},
      ],
      hint:'Write each true value as indication minus its total error, keeping a single variable b for the common offset.',
      solution:[
        {text:'Define an indication error as displayed minus true load. A low reading on A hides extra force, while a high reading on B hides a smaller opposing force.',math:String.raw`A_{\rm ind}=A_{\rm true}+b+e_A,\qquad B_{\rm ind}=B_{\rm true}+b+e_B`},
        {text:'The same b appears with opposite signs in the difference.',math:String.raw`F=(2.50-b-e_A)-(1.20-b-e_B)=1.30-e_A+e_B`},
        {text:'The largest net force occurs at eA = −0.03 and eB = +0.05 kN.',math:String.raw`F_{\max}=1.30+0.03+0.05=1.38\ \mathrm{kN}`},
      ],
      check:'The minimum by the same reasoning is 1.22 kN. The common calibration shift changes neither endpoint.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A helical compression spring has mean coil diameter 36 mm and wire diameter 4.0 mm. Use the following stipulated corrected shear stress rule with force F in newtons. For an illustrative peak limit of 520 MPa, find the largest axial force allowed by this stress check alone.',
      math:String.raw`\tau=K\frac{8FD}{\pi d^3},\qquad K=1.16`,
      label:'Maximum axial force', unit:'N', value:520*Math.PI*4**3/(1.16*8*36), abs:0.08,
      slips:[
        {value:520*Math.PI*4**3/(8*36),feedback:'The nominal stress misses the supplied correction factor. Include it before solving for force.'},
        {value:520*Math.PI*4**3/(1.16*8*40),feedback:'The expression uses mean diameter. Adding a wire diameter converts to outside diameter.'},
      ],
      hint:'Set corrected stress equal to the specified illustrative limit, retaining wire and coil diameters in their distinct roles.',
      solution:[
        {text:'The stress coefficient is proportional to mean coil diameter and inversely proportional to the cube of wire diameter.',math:String.raw`F_{\max}=\frac{\tau_{\lim}\pi d^3}{8KD}`},
        {text:'Use N/mm² for MPa and millimeters throughout.',math:String.raw`F_{\max}=\frac{520\pi(4.0)^3}{8(1.16)(36)}\approx 312.96\ \mathrm N`},
      ],
      check:'Compare proposed loads with the unrounded limit. At a resolution of 0.01 N, 312.95 N passes this stress check and 312.96 N just exceeds 520 MPa. Fatigue, seating and travel require separate checks.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'The cycle endpoints of a linear compression spring are generated by a fixed positive preload force and an added displacement stroke that begins at zero. The stroke is doubled while preload, rate and geometry stay fixed. Assume the spring remains clear of solid height. What happens to the force amplitude and mean?',
      correct:3,
      options:[
        {text:'The amplitude doubles and the mean doubles.',feedback:'The fixed preload contributes to the mean at either stroke. It is not itself doubled.'},
        {text:'The amplitude stays fixed and the mean increases.',feedback:'Increasing the upper endpoint increases the force range.'},
        {text:'The amplitude doubles and the mean stays fixed.',feedback:'Only the high endpoint moves. The midpoint therefore rises.'},
        {text:'The amplitude doubles and the mean rises by less than a factor of two.',feedback:'Only the upper endpoint rises. The range doubles, so the mean rises by one original amplitude.'},
      ],
      hint:'Let the original force increment over preload be ΔF. Write both sets of endpoints.',
      solution:[
        {text:'The original endpoints are F₀ and F₀ + ΔF. After the change the upper endpoint becomes F₀ + 2ΔF.',math:String.raw`F_a=\Delta F/2,\quad F_a'=\Delta F`},
        {text:'The midpoint rises by ΔF/2.',math:String.raw`F_m'-F_m=(F_0+\Delta F)-(F_0+\Delta F/2)=F_a`},
      ],
      check:'A preload-only change would shift both endpoints. Here the varying stroke changes the range.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A virtual assembly estimates initial preload from T = KFd. Nominal diameter is 10 mm, nut factor ranges from 0.16 to 0.20, and delivered torque can differ from its setpoint by ±5%. Treat both ranges as simultaneously attainable. The design study requires at least 8.0 kN initial preload. What is the smallest torque setpoint meeting the lower bound under this model?',
      label:'Minimum setpoint', unit:'N·m', value:16/.95, abs:0.006,
      slips:[
        {value:16,feedback:'The minimum delivered torque can be 5% below the setpoint. Compensate for this lower extreme.'},
        {value:12.8/.95,feedback:'For a given torque the larger nut factor gives lower preload. Use the upper factor for the lower preload check.'},
      ],
      hint:'Find the smallest delivered torque and largest conversion factor in the preload expression.',
      solution:[
        {text:'The lowest modeled preload at setpoint S uses 0.95S and K = 0.20.',math:String.raw`F_{\min}=0.95S/(0.20\cdot0.010)`},
        {text:'Impose the lower preload requirement and solve for the limiting setpoint.',math:String.raw`S_{\min}=8000(0.20)(0.010)/0.95\approx 16.842\ \mathrm{N\,m}`},
      ],
      check:'Use 16/0.95 N·m for the comparison. A setting of 16.842 N·m gives only 7999.95 N in the limiting case. On a 0.001 N·m grid the first qualifying setting would be 16.843 N·m. A separate upper preload check is still needed.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A single centered tensile joint has retained preload 12 kN and a closed-interface load fraction C = 0.20. Under an external separating force of 18 kN there is no alternate load path once the faces open. Use an elastic model without prying. Which force pair is physically consistent?',
      correct:2,
      options:[
        {text:'Bolt 15.6 kN, clamp −2.4 kN',feedback:'The linear closed-joint continuation predicts tension across a pressure-only interface. Change to the open branch.'},
        {text:'Bolt 30.0 kN, clamp 0.0 kN',feedback:'Once open, the bolt force balances the applied separating force alone in this load path.'},
        {text:'Bolt 18.0 kN, clamp 0.0 kN',feedback:'Separation starts at 15 kN. The extra external load then goes entirely into the bolt.'},
        {text:'Bolt 12.0 kN, clamp 6.0 kN',feedback:'The pair would not balance the applied separating load and ignores the elastic change in bolt length.'},
      ],
      hint:'Find the load at which predicted remaining compression reaches zero before applying the load fraction.',
      solution:[
        {text:'While closed the compression would be 12 − 0.80P in kN.',math:String.raw`P_{\rm sep}=12/0.80=15\ \mathrm{kN}`},
        {text:'The applied 18 kN is beyond this point. No compression remains and the bolt alone carries the load.',math:String.raw`F_c=0,\qquad F_b=P=18\ \mathrm{kN}`},
      ],
      check:'At 15 kN both the open and closed expressions give the same 15 kN bolt force, so this ideal transition is continuous.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two identical vertical line welds of length 120 mm each lie at x = ±40 mm, centered about y = 0. Effective throat thickness is 3.0 mm. Under a pure in-plane moment of 720 N·m about the centroid, use the elastic line model below. Find the peak shear magnitude.',
      math:String.raw`J_t=\int t(x^2+y^2)\,ds,\qquad \tau(r)=|M|r/J_t`,
      label:'Peak throat shear', unit:'MPa', value:720000*Math.hypot(40,60)/(2*3*120*(40**2+120**2/12)), abs:0.02,
      slips:[
        {value:720000*40/(2*3*120*(40**2+120**2/12)),feedback:'The farthest point lies at a weld end, away from the center elevation.'},
        {value:720000*Math.hypot(40,60)/(3*120*(40**2+120**2/12)),feedback:'Both welds contribute to the group moment integral.'},
      ],
      hint:'Integrate x² and y² separately along each line, then locate the greatest radius.',
      solution:[
        {text:'Each line has constant x and runs from −60 to 60 mm in y.',math:String.raw`J_t=2(3)(120)[40^2+120^2/12]=2016000\ \mathrm{mm^4}`},
        {text:'The four endpoints have radius √(40² + 60²) mm. Convert torque to N·mm.',math:String.raw`\tau_{\max}=720000\sqrt{5200}/2016000=25.75\ \mathrm{MPa}`},
      ],
      check:'The stress is smaller at midheight because the radius there is 40 mm. Pure moment implies zero net shear resultant over the symmetric group.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A simulated sorting mechanism makes 18 positioning cycles per minute during active operation. It runs two 7.5-hour shifts on each of 220 days per year. Fraction of scheduled time actively cycling is 0.80. Each positioning cycle produces two full load cycles on the spring. How many load cycles does the spring experience on average over three years at this duty?',
      label:'Load cycles', unit:'load cycles', value:17107200, abs:1,
      slips:[
        {value:8553600,feedback:'That counts positioning cycles. Each has two full load cycles.'},
        {value:21384000,feedback:'Apply the 80% active fraction to scheduled time before accumulating exposure.'},
      ],
      hint:'Convert the entire schedule to active minutes and then apply both cycle conversion factors.',
      solution:[
        {text:'The three-year active duration is the scheduled time times the active fraction.',math:String.raw`t=3(220)(2)(7.5)(60)(0.80)=475200\ \mathrm{min}`},
        {text:'Each active minute contributes 18 positioning cycles and two load cycles per position cycle.',math:String.raw`N=475200(18)(2)=17107200`},
      ],
      check:'The duty estimate describes cycle exposure. Converting it to life also needs a stress history and a validated life model.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Nominal stress is 80 MPa against a 120 MPa limit and scales linearly with load. Define utilization as demand over limit and reserve as unused limit over limit. Which values give utilization, reserve and the multiplier on current load that first reaches the limit?',
      correct:1,
      options:[
        {text:'Utilization 1.50, reserve 0.50, multiplier 2/3.',feedback:'The ratio 1.50 is capacity divided by demand. Utilization uses the inverse.'},
        {text:'Utilization 2/3, reserve 1/3, multiplier 1.50.',feedback:'These ratios have distinct denominators and satisfy the project definitions.'},
        {text:'Utilization 2/3, reserve 0.50, multiplier 1.50.',feedback:'A 50% increase relative to demand differs from unused capacity relative to the limit.'},
        {text:'Utilization 2/3, reserve 1/3, multiplier 1/3.',feedback:'The multiplier scales the full existing demand to the boundary.'},
      ],
      hint:'Keep demand and limit as labeled denominators rather than interchanging percentages.',
      solution:[
        {text:'The unused margin is 40 MPa. Normalizing by the limit gives the reserve.',math:String.raw`u=80/120=2/3,\qquad r=(120-80)/120=1/3`},
        {text:'Normalize the limit by current stress for the proportional load factor.',math:String.raw`\lambda=120/80=1.50`},
      ],
      check:'The identities r + u = 1 and λu = 1 apply under these definitions and the specified proportional scaling.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An actuator compresses a linear helical spring from zero load. It stops at its travel target or 125 N, whichever it reaches first. The original spring reaches the target at 100 N with corrected peak shear of 300 MPa. Wire diameter rises 10% with mean coil diameter, active turns, shear modulus and correction factor fixed. Keep the same actuator limits and assume no coil contact. Find the revised peak shear.',
      math:String.raw`k\propto d^4,\qquad \tau\propto F/d^3`,
      label:'Revised peak shear', unit:'MPa', value:300*1.25/1.10**3, abs:0.05,
      slips:[
        {value:330,feedback:'That stress assumes the actuator reaches its original travel target. Check the new force demand there against 125 N.'},
        {value:300/1.10**3,feedback:'Keeping the load at 100 N ignores the available force increase. Find which of the two actuator limits stops the stroke.'},
        {value:375,feedback:'Scaling by force alone leaves out the larger wire cross section and its torsional resistance.'},
      ],
      hint:'Predict the force for a completed stroke before applying the force ceiling. Use the force the revised spring actually reaches.',
      solution:[
        {text:'A 10% increase in wire diameter raises the rate by a factor of 1.4641. A full stroke now calls for more force than the actuator can deliver.',math:String.raw`F_{\rm target}=100(1.10)^4=146.41\ \mathrm N`},
        {text:'The actuator stops at 125 N. Corrected shear follows the actual force ratio and the inverse cube of the diameter ratio.',math:String.raw`\tau_{\max}=300\frac{125}{100}\frac1{1.10^3}\approx281.74\ \mathrm{MPa}`},
      ],
      check:'The revised travel is only 125/146.41 of the target. The force increases by 25%, less than the 33.1% rise in the cubic diameter term, so shear falls.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A return spring has free length 75 mm, solid height 39 mm and rate 6.0 N/mm. A mechanism compresses it a further 14 mm from its installed rest length. The design requires at least 4 mm of remaining clearance to solid at full stroke and at least 60 N at rest. If the installation length is centered halfway within the feasible interval, what largest symmetric length tolerance preserves both requirements?',
      label:'Symmetric half-tolerance', unit:'mm', value:4, abs:0, context:'length limit',
      limitFeedback:{
        below:"Determine the shortest permitted installation from clearance at full stroke and the longest from preload at rest. Use half the distance between them.",
        above:"A wider tolerance reaches beyond the feasible interval. Check solid clearance at the short end and spring force at the long end."
      },
      slips:[
        {value:8,feedback:'The feasible interval is eight millimeters wide. A symmetric ± tolerance is the half-width.'},
        {value:2,feedback:'The full-stroke clearance is already included in the lower length bound. Use the full remaining feasible interval.'},
      ],
      hint:'Find a lower installed length from travel and an upper installed length from seating force.',
      solution:[
        {text:'At full stroke the compressed length is L − 14. At rest the force is 6(75 − L).',math:String.raw`L-14\ge39+4,\qquad 6(75-L)\ge60`},
        {text:'A short installation risks running out of stroke. A long one loses the required preload. Work from the two different ends of the travel range.',math:String.raw`L_{\min}=39+4+14,\qquad L_{\max}=75-\frac{60}{6}`},
        {text:'These give 57 ≤ L ≤ 65 mm. Center at 61 mm and retain equal reserve to both ends.',math:String.raw`t_{\max}=(65-57)/2=4.0\ \mathrm{mm}`},
      ],
      check:'At 57 mm rest length the full-stroke length is 43 mm. At 65 mm the rest force is exactly 60 N.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A centered preloaded joint stays closed over a separating load cycle from 2 to 14 kN. The bolt load fraction is 0.30 and the retained preload is 15 kN. With tensile stress area 60 mm², find the nominal alternating bolt normal stress. Ignore notch and bending effects.',
      label:'Stress amplitude', unit:'MPa', value:30, abs:0.02,
      slips:[
        {value:60,feedback:'The full stress range is twice the alternating amplitude.'},
        {value:100,feedback:'The bolt carries only the stated fraction of the external load increment while contact is maintained.'},
      ],
      hint:'Subtract the two actual bolt forces before applying the half-range convention.',
      solution:[
        {text:'In the closed state bolt force is 15 + 0.30P in kN. The force range is 3.60 kN.',math:String.raw`F_{b,a}=0.30(14-2)/2=1.80\ \mathrm{kN}`},
        {text:'Convert the force amplitude to newtons before dividing by tensile area.',math:String.raw`\sigma_a=1800/60=30.0\ \mathrm{MPa}`},
      ],
      check:'At maximum separation demand the residual compression is 15 − 0.70(14) = 5.2 kN, so use of the closed model is consistent.',
    }},
  ],
} satisfies Assessment
