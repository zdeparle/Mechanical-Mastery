import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Mechanical design · Final A', minutes:160,
  description:'Combine service fits, braking energy and speed limits with shaft, fastener and fatigue checks. Test a proposed change against independent acceptance criteria.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A guide support and its mating rail have lateral stiffnesses 0.80 and 1.20 kN/mm. Their unloaded positions differ by 0.30 mm. Assembly closes the entire mismatch through the two elastic deflections, with no external load or residual clearance. Treat each as a linear spring. Find the parasitic force magnitude.',
      label:'Parasitic force', unit:'N', value:144, abs:0.05,
      slips:[
        {value:600,feedback:'Adding stiffnesses would imply equal displacements of both springs. The total closure is shared.'},
        {value:240,feedback:'That assumes only the more compliant part deflects. Include rail compliance as well.'},
      ],
      hint:'The internal forces are equal in magnitude. Add the deflections needed to close the mismatch.',
      solution:[
        {text:'The guide and rail deflect toward one another. In kN and mm the closure equation is linear.',math:String.raw`F(1/0.80+1/1.20)=0.30`},
        {text:'Invert the summed compliance and convert to newtons.',math:String.raw`F=0.144\ \mathrm{kN}=144\ \mathrm N`},
      ],
      check:'The guide deflects 0.18 mm and the rail 0.12 mm. Their sum accounts for the 0.30 mm mismatch.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A passive slipping clutch with negligible inertia couples two coaxial rotors of fixed positive inertia. Initial angular velocities differ. They reach a common angular velocity with no external angular impulse or work and no recoverable energy stored in the clutch. What follows?',
      correct:1,
      options:[
        {text:'Both angular momentum and rotational kinetic energy remain constant.',feedback:'Friction can redistribute angular momentum while converting mechanical energy into thermal energy.'},
        {text:'Angular momentum is conserved and kinetic energy falls.',feedback:'A common angular velocity removes the kinetic energy associated with relative rotation.'},
        {text:'The faster rotor sets the final angular velocity by itself.',feedback:'Both initial angular momenta enter the balance for the final angular velocity.'},
        {text:'The common angular velocity equals the unweighted mean even for unequal inertias.',feedback:'The two inertias weight the initial angular velocities differently.'},
      ],
      hint:'Conserve angular momentum first. Compare the kinetic energy at the resulting speed with the original sum.',
      solution:[
        {text:'The clutch transfers equal and opposite angular impulses to the two inertias.',math:String.raw`\omega_f=(J_1\omega_1+J_2\omega_2)/(J_1+J_2)`},
        {text:'Subtract the final kinetic energy and simplify.',math:String.raw`E_{\rm loss}=\frac12\frac{J_1J_2}{J_1+J_2}(\omega_1-\omega_2)^2>0`},
      ],
      check:'When the speeds already match, the relative-speed term vanishes and ideal engagement loses no energy.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A motor turns an ideal pulley through a rigid reduction i = ωmotor/ωpulley = 4. Pulley radius is 60 mm and pulley inertia is 0.0030 kg·m². A no-slip belt translates a 15 kg sled. Motor rotor inertia is 0.0015 kg·m². Ignore other inertia and losses. Find the total inertia referred to the motor shaft.',
      label:'Referred inertia', unit:'kg·m²', value:0.0050625, abs:0.000004,
      slips:[
        {value:0.0585,feedback:'That adds all inertias on one shaft without adjusting for the speed ratio.'},
        {value:0.01575,feedback:'Use the square of the speed ratio when referring the pulley and sled kinetic energy.'},
      ],
      hint:'Express sled speed in terms of motor speed and write one expression for total kinetic energy.',
      solution:[
        {text:'At the pulley the translation contributes mr² = 0.054 kg·m². Add the pulley inertia at that same speed.',math:String.raw`J_p^*=0.0030+15(0.060)^2=0.0570\ \mathrm{kg\,m^2}`},
        {text:'Refer the rotating output side through a fourfold speed reduction. Add rotor inertia directly at the motor.',math:String.raw`J_{\rm eq}=0.0015+0.0570/4^2=0.0050625\ \mathrm{kg\,m^2}`},
      ],
      check:'At motor speed 40 rad/s the total kinetic energy is 4.05 J. The same energy follows by summing the rotor, pulley and translating sled individually.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An overhung pulley sits 80 mm to the right of bearing B. Bearing A lies 320 mm to the left of B. Two belt spans both pull the pulley downward in parallel, with tensions 650 and 250 N. Ideal radial bearings carry all transverse reaction, and a torque-only coupling balances shaft torque. Ignore weight. Find the signed vertical force of bearing A on the shaft, positive upward.',
      label:'Reaction at A', unit:'N', value:-225, abs:0.05,
      slips:[
        {value:225,feedback:'An overhung load can pull the far support reaction downward. Balance moments about B with signs.'},
        {value:-100,feedback:'The tension difference determines torque. The parallel span forces add for radial load.'},
      ],
      hint:'Take moments about bearing B to isolate the far support. Combine the actual belt force vectors.',
      solution:[
        {text:'Both belt forces point downward. Their net 900 N acts beyond B, producing a clockwise moment about B.',math:String.raw`-(320)R_A-80(650+250)=0`},
        {text:'An upward trial force at A acts left of B and therefore gives a clockwise moment. Choosing counterclockwise as positive makes both trial terms negative. The solution must reverse that trial force.',math:String.raw`M_B=x_A R_A+x_{\rm pulley}(-900)`},
        {text:'The reaction at A must act downward to create the balancing counterclockwise moment.',math:String.raw`R_A=-225\ \mathrm N`},
      ],
      check:'The upward reaction at B must then be 1125 N. The net support force remains 900 N upward.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A test carriage is specified to reverse direction at each end of travel. The initial duty table counts one fatigue cycle for each one-way move. A measured stress trace at the critical shaft fiber goes from +S to −S during the outbound move and returns smoothly from −S to +S during the inbound move. No additional reversals occur. For a repeating symmetric trace with S > 0, what exposure and mean stress describe one complete out-and-back sequence?',
      correct:2,
      options:[
        {text:'Two complete cycles at zero mean stress.',feedback:'Each one-way move supplies a reversal between extrema. A complete cycle returns to the same extreme.'},
        {text:'One complete cycle at mean stress +S.',feedback:'The negative extreme has equal magnitude to the positive extreme. The midpoint is zero.'},
        {text:'One complete cycle at zero mean stress.',feedback:'The full repeat consists of two half cycles and its extrema are symmetric.'},
        {text:'No fatigue cycles for equal start and end stresses.',feedback:'Returning to the starting stress closes the cycle. The intervening range drives cyclic exposure.'},
      ],
      hint:'Track the stress from one positive maximum to the next and distinguish a reversal from a full cycle.',
      solution:[
        {text:'The stress returns to +S after two reversals. This defines one complete constant-amplitude cycle.',math:String.raw`+S\ \longrightarrow\ -S\ \longrightarrow\ +S`},
        {text:'Use the midpoint and half-range of the measured stress extrema.',math:String.raw`\sigma_m=(S-S)/2=0,\qquad\sigma_a=(S+S)/2=S`},
      ],
      check:'This cycle count is tied to the particular fiber and trace. A rotating shaft could experience additional stress reversals within one carriage move.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A slide has gap g = A − 2B − C. A and C measure 50.00 ± 0.05 mm and 25.64 ± 0.03 mm on the drawing. The same dimension B enters twice, with nominal 12.00 mm and symmetric half-tolerance b. All extreme values of A, B and C can occur together. What is the largest b that guarantees 0.25 mm ≤ g ≤ 0.55 mm?',
      label:'Half-tolerance for B', unit:'μm', value:15, abs:0, context:'length limit',
      limitFeedback:{
        below:"Calculate the nominal gap and find the smaller margin to a limit. Subtract the contributions of A and C, then share the remaining budget between the two B terms.",
        above:"The smallest A and largest C can coincide with both B terms at their upper value. Test the lower gap limit with all four contributions included."
      },
      slips:[
        {value:35,feedback:'This allocation assumes the nominal gap is centered in its permitted interval. Compare the actual nominal with each boundary.'},
        {value:30,feedback:'A single change of B appears twice in the stack. The remaining gap allowance must cover both contributions.'},
        {value:55,feedback:'Check the case with A at its minimum and B and C at their maxima. The lower gap bound has less room.'},
      ],
      hint:'Compute the gap at nominal size. Build separate inequalities for the smallest and largest gaps.',
      solution:[
        {text:'The gap is closer to the lower requirement. In millimeters the downward and upward allowances are 0.11 and 0.19.',math:String.raw`g_0=50.00-2(12.00)-25.64=0.36`},
        {text:'Each extreme can use the full 0.08 mm from A and C. Take b in millimeters. The common feature contributes exactly twice its variation.',math:String.raw`0.36-(0.08+2b)\ge0.25,\qquad 0.36+(0.08+2b)\le0.55`},
        {text:'The smaller of the two upper bounds on b governs.',math:String.raw`b_{\max}=\min(0.015,0.055)\ \mathrm{mm}=15\ \mathrm{\mu m}`},
      ],
      check:'At b = 15 μm, the extreme gaps are 0.250 and 0.470 mm. Another 1 μm of half-tolerance would drop the minimum gap to 0.248 mm.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A rectangular tie carries a maximum tensile force in the interval 8.6 to 9.4 kN. Actual width lies between 11.7 and 12.3 mm and thickness between 4.8 and 5.2 mm. The allowed classroom nominal stress is 220 MPa. Treat bounds as simultaneously attainable. Find the minimum ratio of allowable stress to actual stress. Ignore stress concentration.',
      label:'Minimum ratio', unit:'', value:220*11.7*4.8/9400, abs:0.002,
      slips:[
        {value:220*12*5/9000,feedback:'Nominal dimensions and force describe only one central combination. Use the smallest section and largest force.'},
        {value:9400/(220*11.7*4.8),feedback:'That gives utilization. The required ratio has allowable stress in the numerator.'},
      ],
      hint:'Write capacity divided by demand as a function of the three bounded inputs and inspect monotonicity.',
      solution:[
        {text:'The ratio grows with both section dimensions and decreases with tensile force.',math:String.raw`n_{\min}=S_{\rm allow}w_{\min}t_{\min}/F_{\max}`},
        {text:'At the controlling corner the area is 56.16 mm² and the force is 9400 N.',math:String.raw`n_{\min}=220(56.16)/9400=1.314`},
      ],
      check:'Directly computing stress at this corner gives about 167.4 MPa. Dividing 220 MPa by that stress gives the same result.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'Two qualification plans both contain 100 duty cycles. Plan A runs all cycles on a single assembly. Plan B runs one cycle on each of 100 independently assembled units from a representative population. The target is the probability that a randomly assembled unit completes its first duty cycle. What evidence most directly supports this target?',
      correct:0,
      options:[
        {text:'Plan B samples assembly variation at the same age in service.',feedback:'The experimental unit matches the reliability claim.'},
        {text:'Plan A controls assembly variation by keeping one unit in service.',feedback:'The target includes variation across newly assembled units. Eliminating it from the trial misses part of the population.'},
        {text:'Both plans provide the same evidence from 100 recorded cycles.',feedback:'Repeated cycles on one assembly can be correlated and differ in accumulated wear.'},
        {text:'Neither plan can support a probability estimate from a finite set of cycles.',feedback:'Statistical evidence can bound a probability without proving it is exactly one.'},
      ],
      hint:'Identify the unit named in the reliability statement and count how many independent first missions each plan supplies.',
      solution:[
        {text:'Plan A supplies one first-cycle outcome plus 99 later exposures on the same assembly. Plan B supplies 100 first-cycle outcomes.',math:String.raw`n_A=1,\qquad n_B=100`},
        {text:'Repeated exposure is useful for endurance. The first-cycle population question needs independently sampled assemblies and comparable operating conditions.'},
      ],
      check:'A clean run on all 100 units could support a lower confidence bound under a specified sampling model. It would leave long-term wear unresolved.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Two independent close-coiled compression springs share the same moving plate in parallel. Spring A has measured rate 12 N/mm. Spring B uses the same wire diameter, material and active turns as A but its mean coil diameter is 20% larger. Assume linear behavior, negligible end effects and equal compression. Find the combined axial rate.',
      label:'Combined rate', unit:'N/mm', value:12*(1+1/1.2**3), abs:0.008,
      slips:[
        {value:12/1.2**3,feedback:'That is only the larger-diameter spring. Both springs react against the common plate.'},
        {value:22,feedback:'Coil diameter enters rate to the inverse third power, not just inverse first power.'},
      ],
      hint:'Use the rate ratio at fixed wire and turn count, then add the two forces at one displacement.',
      solution:[
        {text:'The helical rate law gives k proportional to D⁻³ for unchanged wire, modulus and active turns.',math:String.raw`k_B=12/(1.20)^3=6.944\ \mathrm{N/mm}`},
        {text:'Parallel springs carry a sum of forces at common compression.',math:String.raw`k_{\rm eq}=12+6.944=18.944\ \mathrm{N/mm}`},
      ],
      check:'The result exceeds the larger individual rate but stays below two copies of spring A.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A carriage redesign decreases the motor pulley radius while holding target belt speed, acceleration and required tangential belt force fixed. Assume no slip, unchanged ratio and negligible pulley inertia. Only steady motor speed and load torque are being compared. What must be checked after the change?',
      correct:3,
      options:[
        {text:'Speed decreases and load torque decreases.',feedback:'At fixed belt speed a smaller radius requires more turns per second.'},
        {text:'Speed increases and load torque stays fixed.',feedback:'Torque includes the pulley radius along with belt force.'},
        {text:'Speed decreases and load torque increases.',feedback:'The radius reduces the moment arm and raises angular speed for the same linear motion.'},
        {text:'Speed increases and load torque decreases.',feedback:'The same transmitted power can occur at lower torque and higher speed.'},
      ],
      hint:'Write the kinematics and torque equation at the belt line.',
      solution:[
        {text:'At unchanged speed and force the radius enters angular speed and torque in opposite directions.',math:String.raw`\omega=v/r,\qquad T=Fr`},
        {text:'For a lossless fixed ratio the same trends propagate to the motor. The product stays fixed.',math:String.raw`T\omega=Fv`},
      ],
      check:'If rotor inertia or acceleration torque matters, the higher angular acceleration requires another dynamic check.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A compression spring has rate 10 N/mm and produces 2.5 MPa of corrected shear per newton of force. It cycles between installed compression x₀ and x₀ + 6 mm. Under the illustrative fatigue inequality below, find the greatest installed compression x₀ allowed by fatigue alone. Mean and amplitude use the two endpoint stresses. Assume linear response and positive compression throughout.',
      math:String.raw`\tau_a/180+\tau_m/540\le1\qquad(\mathrm{MPa})`,
      label:'Installed compression', unit:'mm', value:9.6, abs:0, context:'length limit',
      limitFeedback:{
        below:"The fatigue screen still has room. Keep the stress amplitude fixed by the stroke and increase the mean until the two utilization terms fill the allowance.",
        above:"Both endpoint stresses rise with installed compression. Their average pushes the fatigue sum over its limit. Recheck the mean using the midpoint of the stroke."
      },
      slips:[
        {value:12.6,feedback:'The mean compression includes half the stroke in addition to preload compression.'},
        {value:6.6,feedback:'The mean includes half the stroke, not its full amount. The amplitude also uses a half-range.'},
      ],
      hint:'Convert the fixed stroke into a fixed shear amplitude first. The remaining fatigue budget limits mean stress.',
      solution:[
        {text:'There are 25 MPa of corrected stress per millimeter of compression. Amplitude is 25(3) = 75 MPa.',math:String.raw`\tau_m=25(x_0+3),\qquad\tau_{m,\max}=540(1-75/180)=315\ \mathrm{MPa}`},
        {text:'Remove the half-stroke contribution to the mean compression.',math:String.raw`x_{0,\max}=315/25-3=9.60\ \mathrm{mm}`},
      ],
      check:'The endpoint stresses would be 240 and 390 MPa. This result still needs separate peak stress, solid-height and seating checks.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A rigid plate pivots without play at the origin. Its straight locating slot follows the plate’s local x-axis through that pivot. A second fixed pin, nominally at (200, 0) mm, is actually at (200.20, +0.080) mm. The pin fits across the slot without side play and stays clear of the ends. To first order in both pin errors, what are the plate yaw and the global x shift of a probe at local (0, 50) mm? Positive yaw is counterclockwise.',
      correct:0,
      options:[
        {text:'Yaw +0.40 mrad and probe shift −20 μm.',feedback:'The transverse offset gives positive yaw. A point above the pivot then moves to the left.'},
        {text:'Yaw +0.40 mrad and probe shift +20 μm.',feedback:'The yaw has the right sense. For a point on the positive y-axis, positive yaw gives negative x displacement.'},
        {text:'Yaw +1.00 mrad and probe shift −50 μm.',feedback:'The 0.20 mm offset lies along the slot to first order. The transverse component sets the angle.'},
        {text:'Yaw −0.40 mrad and probe shift +20 μm.',feedback:'A clockwise turn would put the slot below the x-axis at the second pin. The actual pin sits above it.'},
      ],
      hint:'Resolve the pin error along and across the nominal slot. Then rotate the probe about the round locator, keeping the sign of its x movement.',
      solution:[
        {text:'The plate turns to align its slot with the actual pin. The longitudinal error would enter the angle through a product of small errors, beyond first order.',math:String.raw`\theta=\arctan\frac{0.080}{200.20}\approx\frac{0.080}{200}=0.00040\ \mathrm{rad}`},
        {text:'The probe sits above the pivot, so its x-coordinate becomes negative as the plate turns counterclockwise.',math:String.raw`\Delta x=-50\sin\theta\approx-0.020\ \mathrm{mm}=-20\ \mathrm{\mu m}`},
      ],
      check:'Using the exact angle gives a shift of about −19.98 μm. A purely longitudinal pin error would cause no yaw with the slot ends clear.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A stepped bolt in an ideal joint has an effective shank length of 30 mm at area 80 mm² and a threaded tensile length of 20 mm at area 50 mm². Both use E = 200 GPa. Neglect head and nut compliance. The compressed member stiffness is 600 kN/mm. What fraction of a small external separating force is added to the bolt while the interface remains closed?',
      label:'Bolt load fraction', unit:'', value:1/(1+600*(30/80+20/50)/200), abs:0.0005,
      slips:[
        {value:1-1/(1+600*(30/80+20/50)/200),feedback:'That is the fraction unloading the clamped members. The bolt increment is the other share.'},
        {value:320/(320+600),feedback:'That treats both segments as if they had the larger shank area. The threaded section adds more compliance per length.'},
      ],
      hint:'Add axial compliances for the stepped bolt and then compare its stiffness to the member stiffness.',
      solution:[
        {text:'With E = 200 kN/mm², the two segments elongate under the same tension.',math:String.raw`k_b=\frac{200}{30/80+20/50}=258.065\ \mathrm{kN/mm}`},
        {text:'A separating increment increases bolt tension and relieves compression at a common displacement.',math:String.raw`C=k_b/(k_b+600)=0.30075`},
      ],
      check:'The bolt carries about 30% of added separation load. The remaining 70% unloads the interface until contact is lost.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A test drive repeats an 8.0 s cycle. It delivers +4.0 N·m for 2.0 s, brakes at constant negative torque for 1.5 s, holds at +2.0 N·m for 2.5 s and delivers zero torque for 2.0 s. Heating is proportional to torque squared with the same coefficient in every phase. Under a 3.0 N·m whole-cycle RMS limit alone, find the largest permitted braking torque magnitude.',
      label:'Braking torque magnitude', unit:'N·m', value:4.47213595499958, abs:0.003,
      slips:[
        {value:2.8284271247461903, feedback:'A six-second averaging window gives this limit. The two idle seconds remain part of every thermal cycle.'},
        {value:5.163977794943222, feedback:'This assigns the entire allowance after the first drive phase to braking. The nonzero holding torque also uses part of the heating allowance.'},
      ],
      hint:'Express the RMS limit as an allowance for the time integral of torque squared. Which phases have already used part of that allowance?',
      solution:[
        {text:'The whole period sets the allowance. The final two seconds contribute zero torque-squared heating in this model.', math:'\\int_0^8 T^2\\,dt\\le 8(3.0)^2=72\\ \\mathrm{(N\\,m)^2\\,s}'},
        {text:'Motion and hold use 32 and 10 of these units. Write the braking torque as −B with B positive.', math:'2(4)^2+1.5B^2+2.5(2)^2\\le72'},
        {text:'At the limiting duty the brake uses all 30 remaining units.', math:'B_{\\max}=\\sqrt{30/1.5}\\ \\mathrm{N\\,m}\\approx4.472\\ \\mathrm{N\\,m}'},
      ],
      check:'Substitution gives a mean square of 9 (N·m)². A drive could still exceed its peak current or energy absorption limit at this braking torque.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A set of identical preloaded friction joints is assembled with a range of initial preloads. All remain closed under the same external tensile and transverse loads. The stiffening fraction C is fixed and friction coefficient is known. Which initial preload extreme usually controls the simple slip check and which controls maximum bolt tension under these assumptions?',
      correct:2,
      options:[
        {text:'High preload governs slip and high preload governs bolt tension.',feedback:'A larger compressive clamp raises the available friction capacity. It is favorable for slip at fixed demand.'},
        {text:'Low preload governs slip and low preload governs bolt tension.',feedback:'At a fixed separating load maximum bolt tension grows with initial preload.'},
        {text:'Low preload governs slip and high preload governs bolt tension.',feedback:'Clamp reserve increases with preload, and so does peak bolt tension.'},
        {text:'High preload governs slip and low preload governs bolt tension.',feedback:'High preload raises the clamp reserve and the initial bolt tension. The same load increment then acts on different starting forces.'},
      ],
      hint:'Differentiate residual clamp and total bolt force with respect to retained preload.',
      solution:[
        {text:'At fixed P and C the two expressions shift one for one with preload.',math:String.raw`F_c=F_i-(1-C)P,\qquad F_b=F_i+CP`},
        {text:'The slip margin improves as μFc increases. Total tension margin against an upper bolt limit decreases as Fb increases.',math:String.raw`M_{\rm slip}=\mu F_c-V,\quad M_{\rm bolt}=F_{\lim}-F_b`},
      ],
      check:'A joint that can open at the lower end of the interval needs the separate open-interface branch.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A round shaft has a nominal rotating bending moment of constant magnitude 45 N·m in the housing and steady torque 60 N·m. Diameter is 24 mm. Use the supplied peak nominal von Mises expression for a solid circle, without local concentrations, to find the stress at a surface point at its instant of maximum bending. This question asks only for a peak stress comparison.',
      math:String.raw`\sigma_b=\frac{32M}{\pi d^3},\quad \tau=\frac{16T}{\pi d^3},\quad \sigma_v=\sqrt{\sigma_b^2+3\tau^2}`,
      label:'Peak equivalent stress', unit:'MPa', value:Math.hypot(32*45000,Math.sqrt(3)*16*60000)/(Math.PI*24**3), abs:0.008,
      slips:[
        {value:Math.hypot(32*45000,16*60000)/(Math.PI*24**3),feedback:'The equivalent-stress expression weights shear squared by three.'},
        {value:32*45000/(Math.PI*24**3),feedback:'At the bending peak steady torsional shear is also present. Include the simultaneous shear.'},
      ],
      hint:'Convert each moment to N·mm so the stress formulas return N/mm².',
      solution:[
        {text:'Both nominal stresses share the same cubic diameter denominator.',math:String.raw`\sigma_b=33.16\ \mathrm{MPa},\qquad\tau=22.10\ \mathrm{MPa}`},
        {text:'Combine the simultaneous bending and torsional components using the supplied expression.',math:String.raw`\sigma_v=\sqrt{\sigma_b^2+3\tau^2}=50.65\ \mathrm{MPa}`},
      ],
      check:'A rotating material point has reversed bending and steady torsion. Their fatigue roles differ from this instantaneous peak comparison.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A symmetric group of two equal fasteners lies on the y axis at y = ±60 mm. An in-plane horizontal force of 3.6 kN acts to the right, at height e above the centroid. Resolve it into equal direct shares and a horizontal force couple. If the larger fastener load magnitude must not exceed 3.0 kN in this ideal model, find the largest nonnegative e.',
      label:'Maximum offset', unit:'mm', value:40, abs:0, context:'length limit',
      limitFeedback:{
        below:"The more heavily loaded fastener still has capacity. Add its direct share to the couple force and increase the offset until that sum reaches the limit.",
        above:"The upper fastener would carry too much. Subtract its direct share from the limit and use the full spacing between the fasteners to recover the allowable moment."
      },
      slips:[
        {value:100,feedback:'That allocates the entire fastener limit to the couple, leaving no reserve for the direct share.'},
        {value:20,feedback:'The couple arm is the separation between the fasteners, twice the radius to either fastener.'},
      ],
      hint:'At the upper fastener, direct and rotational contributions point in the same direction.',
      solution:[
        {text:'The direct share is 1.8 kN. The eccentric moment is carried by a force pair separated by 120 mm.',math:String.raw`F_{\rm upper}=1.8+3.6e/120`},
        {text:'Solve at the controlling upper limit.',math:String.raw`e_{\max}=(3.0-1.8)120/3.6=40\ \mathrm{mm}`},
      ],
      check:'The lower fastener carries 0.6 kN at the threshold. The two forces add to 3.6 kN and reproduce the applied moment.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'Two annular clutch models have the same normal force and friction coefficient, both positive, and common radii with 0 < rᵢ < rₒ. One assumes uniform pressure and one assumes uniform wear with p(r)r constant. Which predicts the larger torque capacity per face?',
      correct:1,
      options:[
        {text:'The uniform-wear model predicts more torque.',feedback:'Additional weight near the center puts more normal force at shorter moment arms.'},
        {text:'The uniform-pressure model predicts more torque.',feedback:'Under uniform pressure dN is proportional to r dr, while uniform wear gives dN proportional to dr.'},
        {text:'Both models predict the same torque.',feedback:'Torque also depends on the normal-force-weighted radius.'},
        {text:'The higher torque depends on the shaft speed.',feedback:'For these two stated Coulomb friction distributions the capacity integral needs no speed.'},
      ],
      hint:'Compare the radial weight of normal force before integrating friction moment.',
      solution:[
        {text:'Uniform wear produces constant force per radial increment. Its mean radius is the midpoint.',math:String.raw`R_w=(r_o+r_i)/2,\qquad R_p=\frac{2(r_o^3-r_i^3)}{3(r_o^2-r_i^2)}`},
        {text:'Subtract and simplify the effective radii at the same total normal force.',math:String.raw`R_p-R_w=\frac{(r_o-r_i)^2}{6(r_o+r_i)}>0`},
      ],
      check:'The two idealizations approach the same effective radius as the annulus becomes very narrow.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A service policy replaces one filter every 12 operating hours. A representative operation takes 14 min for access, 8 min to replace, 10 min to restore guards and 4 min to verify. Assume these intervals do not overlap, replacement is the only downtime and the next operating interval begins after verification. Find long-run fraction of total clock time spent operating, in percent.',
      label:'Operating availability', unit:'%', value:100*12/12.6, abs:0.003,
      slips:[
        {value:95,feedback:'The 12 hours count only operation. The denominator of clock availability includes the service interval too.'},
        {value:100*12/(12+8/60),feedback:'The actual service outage includes access, restoration and verification as well as replacement.'},
      ],
      hint:'Construct one renewal interval that contains both operation and a complete service outage.',
      solution:[
        {text:'The four service steps total 36 min or 0.60 h. Each recurrence therefore lasts 12.60 clock hours.',math:String.raw`A=\frac{t_{\rm up}}{t_{\rm up}+t_{\rm service}}`},
        {text:'Normalize operating time by the entire interval.',math:'A=\\frac{12}{12.60}\\approx95.2381\\%'},
      ],
      check:'A faster cartridge alone cannot remove the 28 minutes spent on access, restoration and checks.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An inspection sled has moving mass 32 kg, resisting force 48 N and required positive acceleration 2.5 m/s². The no-slip drive pulley has radius 50 mm and its own inertia 0.0060 kg·m². A trial drive offers 7.5 N·m peak at this speed. Assume constant radius, no other inertia and no transmission loss. Find the torque reserve, defined as available torque minus required pulley torque.',
      label:'Peak torque reserve', unit:'N·m', value:0.8, abs:0.002,
      slips:[
        {value:1.1,feedback:'Include the pulley’s own angular acceleration torque as well as the belt force moment.'},
        {value:6.7,feedback:'That is total torque demand. Subtract it from the stated available value to report reserve.'},
      ],
      hint:'Account for translational force at the belt and rotation of the pulley separately.',
      solution:[
        {text:'The belt supplies inertial and resistance forces. Pulley acceleration is a/r.',math:String.raw`F=32(2.5)+48=128\ \mathrm N,\qquad\alpha=2.5/0.050=50\ \mathrm{rad/s^2}`},
        {text:'The belt moment and pulley torque must be met at the same instant.',math:String.raw`T_{\rm reserve}=7.5-[128(0.050)+0.0060(50)]=0.80\ \mathrm{N\,m}`},
      ],
      check:'The positive peak reserve applies to this operating point. It leaves rate, braking and thermal duty to separate checks.',
    }},
  ],
} satisfies Assessment
