import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Mechanical design · Final B', minutes:160,
  description:'Audit a drive design under simultaneous loads and uncertain tolerances. Distinguish component calculations, assembly behavior and the evidence needed for a release decision.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A long guide and its supporting frame share a fixed reference at the left end. Under a uniform temperature rise, the guide would grow farther to the right than the frame. A second rigid axial locator is now proposed at the right end. The design must still locate the guide laterally at both ends. Which arrangement best avoids an additional axial thermal reaction in the ideal model?',
      correct:1,
      options:[
        {text:'Keep the left datum and stiffen both axial seats at the ends of the guide.',feedback:'Greater restraint can raise compatibility forces when free growth differs.'},
        {text:'Keep the left datum and let the right lateral support slide axially.',feedback:'The guide can then realize its differential growth while preserving the lateral function.'},
        {text:'Replace each lateral support with a rigid axial stop at that end.',feedback:'This removes the required lateral location and does not address the differential growth demand.'},
        {text:'Place the two rigid axial locators as far apart as the supports allow.',feedback:'Differential expansion grows with the length between fixed points under a uniform temperature change.'},
      ],
      hint:'Compare the free change in the distance between locator planes for the two members.',
      solution:[
        {text:'For a common temperature rise the axial mismatch grows with the supported length.',math:String.raw`\Delta L_{\rm rel}=(\alpha_g-\alpha_f)L\Delta T`},
        {text:'A sliding right support can accommodate that displacement while still carrying lateral reaction. A rigid axial seat would impose compatibility and generate internal load.'},
      ],
      check:'Available travel must cover both thermal mismatch and the initial assembly offsets. Sliding friction is neglected by the idealization.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'An annular friction clutch has three equally loaded active interfaces. Each carries the same axial normal force. At uniform wear the inner and outer radii are 45 and 85 mm. Use a constant friction coefficient 0.24. Ignoring other contributions, what minimum axial force transmits 63 N·m at the model torque limit?',
      label:'Axial normal force', unit:'N', value:63/(3*.24*.065), abs:0.3,
      slips:[
        {value:63/(.24*.065),feedback:'The three active interfaces contribute torque in parallel while carrying the same stack load.'},
        {value:63/(3*.24*.085),feedback:'The contact does not concentrate at the outer edge. Use the uniform-wear effective radius.'},
      ],
      hint:'Write dN under the specified wear law, then find the torque per interface.',
      solution:[
        {text:'A thin ring has area 2πr dr. The inverse-radius pressure cancels the circumference factor. Averaging the lever arm then gives the midpoint of the radial interval.',math:String.raw`dF=2\pi r p(r)\,dr,\qquad R_m=\frac{\int r\,dF}{\int dF}`},
        {text:'Under uniform wear p(r)r is constant. Equal radial increments carry equal normal force, giving the midpoint radius.',math:String.raw`R_m=(45+85)/2=65\ \mathrm{mm}`},
        {text:'All three faces contribute friction torque.',math:String.raw`F=63/[3(0.24)(0.065)]\approx 1346.15\ \mathrm N`},
      ],
      check:'Each interface must contribute 21 N·m. The force threshold lies just above 1346.15 N. A whole-newton specification would need at least 1347 N before allowing for friction variation or thermal effects.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A scanning axis travels 0.30 m from rest to rest using symmetric constant-magnitude acceleration and deceleration with no speed plateau. The acceleration magnitude is limited to 4.8 m/s². Assume the profile can reverse acceleration instantaneously and there is no active speed limit. What is the minimum motion time in this model?',
      label:'Motion time', unit:'s', value:0.5, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The axis falls short even at its acceleration limit. Find the speed at half your proposed time and check the area under the full speed triangle.",
        above:"This duration allows a gentler move. For the shortest one, use the acceleration limit for half the time and the same braking magnitude for the other half."
      },
      slips:[
        {value:0.25,feedback:'That is the duration of either half. Include the equal deceleration interval.'},
        {value:Math.sqrt(.60/4.8),feedback:'That covers the entire travel under positive acceleration alone and ends at nonzero speed.'},
      ],
      hint:'Allocate half the distance to each acceleration segment.',
      solution:[
        {text:'The peak speed is reached at midtravel. The first half begins at rest.',math:String.raw`0.15=\tfrac12(4.8)(T/2)^2`},
        {text:'Use maximum acceleration to minimize the positive duration.',math:String.raw`T=2\sqrt{0.30/4.8}=0.50\ \mathrm s`},
      ],
      check:'The peak speed is 1.2 m/s. The triangle area ½(0.50)(1.2) recovers 0.30 m.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A direct-drive test rotor of inertia 0.080 kg·m² decelerates from 90 to 30 rad/s. During this interval bearing drag dissipates 24 J. No other mechanical loads act. A regenerative drive returns 75% of the mechanical energy it absorbs to the electrical link. Find the energy returned to the link.',
      label:'Returned energy', unit:'J', value:198, abs:0.03,
      slips:[
        {value:216,feedback:'Bearing drag already consumes some kinetic energy before the remainder reaches the regenerative drive.'},
        {value:264,feedback:'That is mechanical energy absorbed by the drive. Apply the stated conversion efficiency.'},
      ],
      hint:'Start from the decrease in rotor kinetic energy. Subtract loss terms in the order energy reaches them.',
      solution:[
        {text:'The kinetic energy decrease is 288 J. The drive receives that amount less the drag work.',math:String.raw`E_d=\tfrac12(0.080)(90^2-30^2)-24=264\ \mathrm J`},
        {text:'Only the stated fraction reaches the electrical link.',math:String.raw`E_{\rm link}=0.75(264)=198\ \mathrm J`},
      ],
      check:'The 198 J returned, 66 J conversion loss and 24 J drag loss sum to the 288 J decrease in rotor energy.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two opposed axial bearing seats have 10 μm of total free play at assembly. Differential expansion would close their spacing by 25 μm if unconstrained. External thrust is zero. Radial duty has been checked separately and does not couple into this axial model. After contact the two axial paths have linear stiffnesses of 40 and 120 N/μm. All other parts are rigid. What axial force magnitudes develop at the two seats?',
      correct:3,
      options:[
        {text:'Zero at each seat because the external thrust vanishes.',feedback:'Opposed reactions can cancel in the external force balance while carrying internal compression.'},
        {text:'600 N at each seat from the more compliant path.',feedback:'The softer path would need all 15 μm to reach 600 N. The other seat also deforms under the common force.'},
        {text:'750 N at each seat from the full thermal closure.',feedback:'The first 10 μm consumes free play without elastic load. Only the remaining closure produces preload.'},
        {text:'450 N at each seat from the shared elastic closure.',feedback:'Equal opposing forces produce displacements of 11.25 and 3.75 μm, together accommodating the excess closure.'},
      ],
      hint:'Subtract free play before invoking stiffness. Find the relation between the seat forces from axial equilibrium.',
      solution:[
        {text:'Thermal closure exceeds the free play by 15 μm. Zero external thrust requires equal and opposite seat reactions. Let their common magnitude be F.',math:String.raw`\delta_1+\delta_2=25-10=15\ \mathrm{\mu m}`},
        {text:'The two deflections add. Divide the common force by each stiffness and solve.',math:String.raw`F\left(\frac1{40}+\frac1{120}\right)=15\quad\Rightarrow\quad F=450\ \mathrm N`},
      ],
      check:'At 450 N, the softer path moves three times as far as the stiffer one. If the free play instead exceeded the entire thermal closure, the model would predict no axial preload.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A candidate spindle sees a steady axial stress of 45 MPa from a fixed preload. A transverse service load produces a nominal bending stress component of ±80λ MPa at one outer material point, where λ scales only that transverse load. For the illustrative limit |σ| ≤ 165 MPa at both extrema, find the maximum nonnegative λ. Assume simple normal stress superposition.',
      label:'Maximum service multiplier', unit:'', value:1.5, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Both stress extremes have room to spare. Increase only the bending amplitude and check which end of the cycle first reaches the absolute limit.",
        above:"Bending adds to preload at the tensile peak, so the total stress exceeds the limit. Keep the preload fixed when calculating the available bending stress."
      },
      slips:[
        {value:2.625,feedback:'That reaches the negative extreme limit. The positive preload makes the tensile extreme govern sooner.'},
        {value:1.32,feedback:'This scales both the preload and bending. The preload remains fixed as λ changes.'},
      ],
      hint:'Write the two inequalities for the stress endpoints and compare their upper bounds.',
      solution:[
        {text:'Positive stress reaches its limit at 45 + 80λ = 165. The most compressive point has 45 − 80λ ≥ −165.',math:String.raw`\lambda\le120/80,\qquad\lambda\le210/80`},
        {text:'Both endpoints must pass, so the smaller limit controls.',math:String.raw`\lambda_{\max}=\min(1.50,2.625)=1.50`},
      ],
      check:'The endpoint stresses at the chosen multiplier are +165 and −75 MPa. The positive extreme alone touches the boundary.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A signed stack for a guide offset is g = a − b + c. The standard deviations of a, b and c are 6, 6 and 4 μm respectively. Only a and b are correlated, with correlation coefficient +0.75. Assume a linear model. Find the standard deviation of g.',
      label:'Stack standard deviation', unit:'μm', value:Math.sqrt(34), abs:0.004,
      slips:[
        {value:Math.sqrt(88),feedback:'An independent stack ignores the covariance of a and b. Positive correlation reduces variation of their difference.'},
        {value:Math.sqrt(142),feedback:'The coefficients of a and b have opposite signs, so their covariance term must be subtracted.'},
      ],
      hint:'Start with the variance of a − b and then add the independent variance of c.',
      solution:[
        {text:'Square the deviation of the signed stack from its mean, then average. The product of the two correlated dimension errors carries the signs of their coefficients in the stack.',math:String.raw`(\delta a-\delta b)^2=\delta a^2+\delta b^2-2\delta a\,\delta b`},
        {text:'The covariance between the first two dimensions is 0.75(6)(6) = 27 μm².',math:String.raw`\sigma_g^2=6^2+6^2-2(27)+4^2=34\ \mathrm{\mu m^2}`},
        {text:'Convert the variance to a standard deviation in micrometers.',math:String.raw`\sigma_g=\sqrt{34}=5.831\ \mathrm{\mu m}`},
      ],
      check:'If a and b moved together perfectly at these equal standard deviations, only the 4 μm contribution from c would remain.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'Add 50% more active coils to a compression spring at fixed material, wire diameter, mean diameter and correction factor. Both designs stay clear of solid height. At the same positive force, what happens to nominal deflection and corrected shear stress?',
      correct:2,
      options:[
        {text:'Deflection rises 50% and stress rises 50%.',feedback:'More active turns add flexibility. At a given force the local torsional moment on the wire remains the same.'},
        {text:'Deflection falls to two thirds and stress stays fixed.',feedback:'Rate falls to two thirds. Deflection at fixed force is the inverse of rate.'},
        {text:'Deflection rises 50% and stress stays fixed.',feedback:'The rate varies inversely with active count, while local force-to-stress conversion depends on geometry and force.'},
        {text:'Deflection falls to two thirds and stress falls to two thirds.',feedback:'The unchanged wire and coil diameters give unchanged local stress for the prescribed load.'},
      ],
      hint:'Compare the force-controlled response using both the rate equation and the local stress equation.',
      solution:[
        {text:'At fixed wire geometry, the new spring rate is the old rate divided by 1.5.',math:String.raw`k_2/k_1=N_{a1}/N_{a2}=2/3,\qquad \delta_2/\delta_1=1.5`},
        {text:'Active turn count is absent from the stated force-to-shear relation.',math:String.raw`\tau=K\,8FD/(\pi d^3)`},
      ],
      check:'At a prescribed displacement instead, the softer spring would develop a smaller force. The control variable is essential.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A sample of 36 independently selected latches completes a prescribed three-stroke sequence on each latch. No stroke jams. Strokes on one latch may be dependent. Treat the complete sequences as independent Bernoulli trials with the same unknown probability q of at least one jam per sequence. Find the exact one-sided 90% upper confidence bound on q as a percentage. Use the zero-event equation with n independent trials.',
      math:'(1-q_U)^n=1-\\text{confidence level}',
      label:'Upper jam bound', unit:'%', value:6.195813336018574, abs:0.005,
      slips:[
        {value:2.109456280993871, feedback:'Counting 108 strokes as independent trials would give this number for a different target. The measured event is a jam anywhere in one latch’s sequence.'},
        {value:7.984650951989436, feedback:'The tail probability 0.05 gives a one-sided 95% upper bound. Use the confidence level assigned to this record.'},
      ],
      hint:'What object was sampled independently? Count one success or failure for each completed sequence.',
      solution:[
        {text:'Each latch contributes a single observation of the entire duty. A clean duty has probability 1 − q regardless of the dependence among its three strokes.', math:'P(\\text{no jams in sample})=(1-q)^{36}'},
        {text:'Set this probability to the upper-bound tail size of 0.10. Larger jam probabilities would make a perfect sample even less likely.', math:'q_U=1-\\exp\\left(\\frac{\\ln 0.10}{36}\\right)'},
        {text:'Convert the duty-level probability to percent.', math:'q_U\\approx0.061958=6.1958\\%'},
      ],
      check:'A 10% jam probability per duty would give only about a 2.25% chance of this clean record. It lies above the upper bound. The data alone do not resolve a per-stroke probability.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'An indexing carriage passes a calculated motor-torque check and measured speed requirement. Its brake temperature limit is on the hottest lining immediately after repeated stops at the specified maximum duty. The only thermal evidence is an average outer-housing temperature during a single stop. What does that support?',
      correct:0,
      options:[
        {text:'Retain the mechanical results and leave peak lining temperature unresolved.',feedback:'The observed location, averaging and duty all differ from the thermal requirement.'},
        {text:'Compare that housing average directly with the peak lining limit.',feedback:'A spatial and temporal average can miss a short local peak.'},
        {text:'Use agreement between two isolated housing readings to qualify the brake.',feedback:'Repeatability of isolated housing measurements does not establish accumulated heat at the lining.'},
        {text:'Use the measured carriage speed to establish the peak lining temperature.',feedback:'Speed alone leaves brake energy, cooling between stops and heat partition into the lining unresolved.'},
      ],
      hint:'Compare the location, statistic and operating history in the requirement with those in the record.',
      solution:[
        {text:'Immediately after a stop the local lining and outer housing can be at different temperatures. A housing average cannot directly establish the requested peak.'},
        {text:'Use an appropriate transient measurement or a validated thermal relation at the required duty until successive peaks are representative. Include uncertainty and the specified limit.'},
      ],
      check:'A short isolated stop can inform a model but cannot on its own establish repeated-stop accumulation.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A spring cycles between corrected shear stresses of 90 and 270 MPa. A straight fatigue screen uses alternating intercept A and mean intercept 540 MPa. The specified utilization limit is 0.70. Find the minimum positive alternating intercept A required for this stress cycle.',
      math:String.raw`u=\tau_a/A+\tau_m/540`,
      label:'Required intercept', unit:'MPa', value:90/(.70-180/540), abs:0.03,
      slips:[
        {value:90/.7,feedback:'That leaves no share of utilization for the nonzero mean stress.'},
        {value:180/(.70-180/540),feedback:'Use stress amplitude equal to half the range. The full range is 180 MPa.'},
      ],
      hint:'Reserve the actual mean-stress term first. Then determine the amplitude intercept needed for the remaining utilization.',
      solution:[
        {text:'The stress amplitude is 90 MPa, with mean 180 MPa.',math:String.raw`90/A\le0.70-180/540=11/30`},
        {text:'Invert the positive bound on the reciprocal.',math:String.raw`A\ge90(30/11)=245.455\ \mathrm{MPa}`},
      ],
      check:'At equality the alternating component uses about 0.3667 and the mean uses one third of the available line scale.',
    }},
    {week:'08',task:{
      kind:'number',unitWords:'v1',
      prompt:'At 20 °C a polymer strip is 39.94 mm wide inside an aluminum groove 40.00 mm wide. Linear expansion coefficients are 80 and 23 μm/(m·K) respectively. Both parts warm uniformly by 35 K. Using independent free-expansion dimensions, compute the signed hot width clearance in micrometers as groove minus strip. Ignore constraint before contact.',
      label:'Signed clearance', unit:'μm', value:60+35*(40*.023-39.94*.080), abs:0.04,
      slips:[
        {value:-60-35*(40*.023-39.94*.080),feedback:'Check the required sign. A negative groove-minus-strip value indicates free interference.'},
        {value:60,feedback:'The strip grows faster than the groove. Compare the two hot dimensions, not their common reference state.'},
      ],
      hint:'Apply each expansion coefficient to its own reference width. Keep the initial positive gap.',
      solution:[
        {text:'A length of 40 mm is 0.040 m. Use lengths in meters with coefficients in micrometers per meter per kelvin. Growth of the strip consumes clearance.',math:String.raw`g(T)=g_0+\Delta w_{\rm groove}-\Delta w_{\rm strip}`},
        {text:'The groove grows 32.20 μm, while the strip’s unconstrained growth is 111.832 μm.',math:String.raw`\Delta g=35[40.00(0.023)-39.94(0.080)]\ \mathrm{\mu m}`},
        {text:'Add the reference clearance of 60 μm.',math:String.raw`g_{\rm hot}=60+32.20-111.832=-19.632\ \mathrm{\mu m}`},
      ],
      check:'The negative free clearance indicates interference. Predicting pressure or assembled deformation would require an elastic contact model.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A bolt and compressed stack have the same initial preload in two virtual designs. The second bolt is axially more compliant, the member stiffness is unchanged, and the same positive external separating load is applied below both opening thresholds. Under the centered linear model, which pair of changes follows?',
      correct:1,
      options:[
        {text:'Bolt tension rises less and member compression falls less.',feedback:'Their sum must equal the applied separating force. They cannot both decrease at fixed P.'},
        {text:'Bolt tension rises less and member compression falls more.',feedback:'The smaller bolt stiffness reduces C. The complementary fraction increases.'},
        {text:'Bolt tension rises more and member compression falls more.',feedback:'The two changes add to the same applied load. Larger changes in both forces would require more separating load.'},
        {text:'Bolt tension rises more and member compression falls less.',feedback:'The increase of tension for a given separation displacement depends on the smaller bolt stiffness.'},
      ],
      hint:'Follow the fraction C and its complement under a decrease of kb.',
      solution:[
        {text:'For fixed member stiffness the bolt load fraction decreases when bolt stiffness decreases.',math:String.raw`C=\frac{k_b}{k_b+k_m},\qquad\frac{\partial C}{\partial k_b}=\frac{k_m}{(k_b+k_m)^2}>0`},
        {text:'The force balance partitions the same P into two contributions.',math:String.raw`\Delta F_b=CP,\qquad -\Delta F_c=(1-C)P`},
      ],
      check:'This can reduce bolt stress amplitude but leave less residual clamp at high separating load. Both functions need a check.',
    }},
    {week:'10',task:discrete({
      kind:'number',
      prompt:'A simulated drive uses fixed reduction i = ωmotor/ωload. On the required duty the maximum load speed is 160 rpm and the motor may reach 1800 rpm. At steady resisting load torque 36 N·m, transmission efficiency from motor to load is 0.90 and the motor continuous torque limit is 4.5 N·m. With ideal rigid kinematics and negligible acceleration torque in this screen, find the smallest positive integer ratio satisfying both constraints.',
      label:'Minimum integer ratio', unit:'', value:9, abs:0.01,
      slips:[
        {value:8,feedback:'That would transfer the load torque at perfect efficiency. The stated losses raise motor torque.'},
        {value:11,feedback:'This is the largest speed-compatible integer. The question asks for the smallest integer satisfying torque and speed.'},
      ],
      hint:'Use continuous torque to bound the ratio from below and maximum speed to bound it from above.',
      solution:[
        {text:'Start with output power equal to efficiency times input power. A larger ratio relieves the motor torque demand but raises its speed at the same load speed.',math:String.raw`T_L\omega_L=\eta T_m\omega_m,\qquad T_m=\frac{T_L}{\eta i}`},
        {text:'For forward transmission, the motor supplies 36/(0.90i) N·m at the specified steady load.',math:String.raw`i\ge36/[0.90(4.5)]=8.889`},
        {text:'The speed constraint gives i ≤ 1800/160 = 11.25. The feasible integers are 9, 10 and 11.',math:String.raw`i_{\min}=9`},
      ],
      check:'At i = 9 the peak speed is 1440 rpm and steady motor torque is 4.444 N·m. Dynamic peaks and repeated heating would require the full duty record.',
    },'ratio')},
    {week:'06',task:{
      kind:'choice',
      prompt:'A centered joint with preload Fi and closed-joint load fraction C cycles from zero external separating force P to a peak above opening. Bolt and members stay elastic. Contact carries compression only and no alternate load path exists. How should peak bolt force be found?',
      correct:3,
      options:[
        {text:'Use Fi + CP before opening and Fi + CP after opening.',feedback:'That extension would require tensile traction from a contact that can carry compression only.'},
        {text:'Use Fi + CP before opening and the force at separation after opening.',feedback:'Once the interface has opened the bolt alone carries subsequent increases in external force.'},
        {text:'Use Fi + CP before opening and Fi + P after opening.',feedback:'With no clamped interface there is no compressive reaction balancing an additional preload force.'},
        {text:'Use Fi + CP before opening and P after opening.',feedback:'The closed solution meets the open branch at Fi/(1 − C). Above it the bolt balances P alone.'},
      ],
      hint:'Impose both force balance and nonnegative compression. At which load would continuing the closed expression violate contact?',
      solution:[
        {text:'The predicted clamp first vanishes at P₀ = Fi/(1 − C).',math:String.raw`F_i+CP_0=P_0`},
        {text:'Above that load, zero clamp and static force balance give the transmitted bolt tension.',math:String.raw`F_b(P)=\begin{cases}F_i+CP,&P\le P_0\\P,&P>P_0\end{cases}`},
      ],
      check:'A fatigue calculation across opening must use the actual piecewise extrema. Scaling the entire range by C would understate the bolt amplitude.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A housing clearance is g = D − d − 2t. With nominal dimensions centered in the required interval, the functional gap can vary by at most ±0.10 mm. Initially each of D, d and t is specified with half-tolerance 0.030 mm. Only the half-tolerance of t may be changed. Under a worst-case interval stack, find the smallest reduction in its half-tolerance that restores compliance.',
      label:'Required reduction', unit:'μm', value:10, abs:0, context:'length limit',
      limitFeedback:{
        below:"The total spread still exceeds the allowance. Recalculate the stack after applying the proposed reduction to both occurrences of the wall thickness.",
        above:"The required reduction is smaller. Each increment removed from the wall half-tolerance removes twice that increment from the clearance half-range."
      },
      slips:[
        {value:20,feedback:'That is the required final half-tolerance of t. Report the reduction from its original value.'},
        {value:5,feedback:'The initial functional half-width exceeds the limit by 20 μm and responds twice as much as the t tolerance.'},
      ],
      hint:'Write the original gap half-width. Change one tolerance while holding both other ones fixed.',
      solution:[
        {text:'Initially the worst-case width on either side is 0.030 + 0.030 + 2(0.030) = 0.120 mm.',math:String.raw`0.060+2t_{\rm tol}\le0.100\quad\Rightarrow\quad t_{\rm tol}\le0.020\ \mathrm{mm}`},
        {text:'The smallest change uses the largest permissible new half-tolerance.',math:String.raw`\Delta t_{\rm tol}=0.030-0.020=0.010\ \mathrm{mm}=10\ \mathrm{\mu m}`},
      ],
      check:'Both appearances of t change together. A 10 μm tightening reduces the gap half-width by 20 μm.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A centered group of three equal fasteners has coordinates (−40, −20), (+40, −20) and (0, +40) mm. A 3.0 kN downward load acts at x = +60 mm. Use the stated elastic distribution of load transmitted through each fastener, with positive moment counterclockwise. Find the signed vertical load transmitted at the right-hand fastener, positive upward.',
      math:String.raw`\mathbf f_i=\mathbf F/3+\frac{M_z}{\sum_j r_j^2}(-y_i,x_i)`,
      label:'Vertical load at right fastener', unit:'kN', value:-1-180*40/5600, abs:0.002,
      slips:[
        {value:-180*40/5600,feedback:'That is the rotational contribution. Include one third of the direct vertical force.'},
        {value:-1+180*40/5600,feedback:'A downward force at positive x gives a clockwise, negative moment in this convention.'},
      ],
      hint:'Verify the stated origin is the group centroid, then use the x coordinate for the vertical moment contribution.',
      solution:[
        {text:'The moment is −180 kN·mm. The radial squares sum to 2000 + 2000 + 1600 = 5600 mm².',math:String.raw`f_{y,i}=-3.0/3+(-180/5600)x_i`},
        {text:'Insert x = +40 mm.',math:String.raw`f_{y,\rm right}=-1-180(40)/5600=-2.286\ \mathrm{kN}`},
      ],
      check:'The other vertical loads are about +0.286 kN and −1 kN, so the three sum to −3 kN.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'Identical instantaneous pulses add fixed positive heat to a lumped rotor. Exponential cooling acts between pulses, with positive finite heat capacity and conductance and constant ambient. What happens to the steady periodic peak rise above ambient if pulse spacing is halved?',
      correct:2,
      options:[
        {text:'The new peak equals the old peak.',feedback:'Less time between stops leaves more residual energy when the next pulse begins.'},
        {text:'The new peak exceeds twice the old peak.',feedback:'Average heat input doubles. Compare the periodic peak ratio with one plus the fraction of the previous rise retained over the new interval.'},
        {text:'The new peak lies strictly between the old peak and twice that value.',feedback:'The exact ratio is one plus the exponential decay factor over the shorter interval.'},
        {text:'The new peak equals twice the old peak.',feedback:'The instantaneous peak includes a discrete jump above the average. Its ratio also depends on interval compared with time constant.'},
      ],
      hint:'Let the post-stop temperature rise equal the previous residual rise plus the new pulse increment.',
      solution:[
        {text:'For temperature jump Δ and thermal time constant τ, the repeating peak satisfies a scalar recurrence.',math:String.raw`\theta(T)=\Delta/[1-e^{-T/\tau}]`},
        {text:'Factor the difference of squares after halving the period.',math:String.raw`\theta(T/2)/\theta(T)=1+e^{-T/(2\tau)}\in(1,2)`},
      ],
      check:'With long cooling intervals both peaks approach the single-stop rise. Very short intervals approach the factor of two.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A ball bearing carries steady equivalent dynamic load 2.8 kN for 30 minutes of every clock hour at 900 rpm. It remains stationary for the remainder. The design study asks for a basic rating life of at least 12,000 elapsed hours. Ignore damage during stops and take the supplied exponent of three. Find the minimum dynamic rating.',
      math:String.raw`L_{10}=(C/P)^3\quad\text{in millions of revolutions}`,
      label:'Dynamic rating', unit:'kN', value:2.8*Math.cbrt(324), abs:0.01,
      slips:[
        {value:2.8*Math.cbrt(648),feedback:'Only half the elapsed hours accumulate the specified running revolutions.'},
        {value:2.8*Math.cbrt(5.4),feedback:'Convert the running hours to minutes before using revolutions per minute.'},
      ],
      hint:'Find total running revolutions over the elapsed service interval before applying the life law.',
      solution:[
        {text:'The bearing runs 6000 hours, producing 324 million revolutions.',math:String.raw`N=12000(0.50)(60)(900)=324\times10^6`},
        {text:'Use the inverse cubic relation for constant equivalent load.',math:String.raw`C_{\min}=2.8\sqrt[3]{324}\approx 19.23\ \mathrm{kN}`},
      ],
      check:'Select a rating at or above the unrounded threshold. Exactly 19.23 kN predicts about 11,998 elapsed hours under the stated duty, just short of the target. Assembly reliability and static loading require separate checks.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A belt-driven translating scanner has constant sum of tight and slack span tensions of 520 N in its specified model. The no-slip traction screen is Ttight/Tslack ≤ 2.25, and both tensions must stay positive. The sled mass is 25 kg, and it experiences 50 N of constant opposing drag during a positive acceleration. Neglect pulley inertia and other resistance. What maximum acceleration passes the traction screen?',
      label:'Maximum acceleration', unit:'m/s²', value:6, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The belt could still provide more traction. With total tension fixed, increase the tension difference until the ratio reaches its limit, then allow for drag.",
        above:"The drive needs more force than the belt can transmit. Find the largest allowed tension difference and compare it with mass times acceleration plus drag."
      },
      slips:[
        {value:8,feedback:'That uses the full allowable tension difference to accelerate the mass. The belt also overcomes drag.'},
        {value:12.4,feedback:'The tight span force alone is not the useful belt drive. The slack span acts oppositely.'},
      ],
      hint:'Solve for the limiting two tensions using both their sum and ratio. Then write the net force on the sled.',
      solution:[
        {text:'At fixed total tension, moving one newton from slack to tight adds two newtons of drive. The limiting ratio therefore gives the largest available force difference.',math:String.raw`F=T_t-T_s=520-2T_s,\qquad 520-T_s\le2.25T_s`},
        {text:'At limiting traction the slack span carries 520/(1 + 2.25) = 160 N and the tight span carries 360 N.',math:String.raw`F_{\rm belt}=360-160=200\ \mathrm N`},
        {text:'Subtract resistance before dividing by mass.',math:String.raw`a_{\max}=(200-50)/25=6.00\ \mathrm{m/s^2}`},
      ],
      check:'Both span tensions remain positive. The pulley radial loading also depends on the span geometry and cannot be inferred from the 200 N drive force alone.',
    }},
  ],
} satisfies Assessment
