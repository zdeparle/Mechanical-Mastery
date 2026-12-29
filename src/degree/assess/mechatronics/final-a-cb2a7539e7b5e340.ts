import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Mechatronics · Final A', minutes:160,
  description:'Use measured records from teaching fixtures to test motion, controller updates, contact references and acceptance under uncertainty.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A classroom camera slide of mass 3 kg is pulled by a drum of radius 20 mm through an ideal reduction of 4 motor revolutions per drum revolution. Motor inertia is 0.000060 kg·m². Neglect drum inertia and all losses. Find the motor torque for 2 m/s² forward acceleration on a level guide with no external load.',
      label:'Motor torque', unit:'N·m', value:0.054, abs:0.0002,
      slips:[
        {value:0.03,feedback:'This supplies acceleration of the slide alone. The motor rotor also gains speed.'},
        {value:0.084,feedback:'The slide inertia is already in the reflected inertia if that route was used. Include it exactly once.'},
      ],
      hint:'Find the linear travel per motor radian and use it consistently for both reflected inertia and acceleration.',
      solution:[
        {text:'The slide advances 0.005 m per motor radian.',math:String.raw`J_{\rm eq}=0.000060+3(0.020/4)^2=0.000135\ \mathrm{kg\,m^2}`},
        {text:'Map the commanded acceleration into rotor acceleration.',math:String.raw`\alpha=2/0.005=400\ \mathrm{rad/s^2},\quad \tau=J_{\rm eq}\alpha=0.054\ \mathrm{N\,m}`},
      ],
      check:'The slide contribution is 6 N times 0.005 m, or 0.030 N·m. The rotor adds 0.024 N·m.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A drive is tested at three positive constant speeds. The fitted torque model is a fixed load offset, Coulomb friction and a viscous term. Which additional experiment separates the offset from the Coulomb magnitude under this model?',
      math:String.raw`\tau=b+c\,\operatorname{sgn}\omega+d\omega`,
      correct:2,
      options:[
        {text:'Repeat the three positive runs with higher torque resolution.',feedback:'At each positive speed both constant terms still have the same coefficient.'},
        {text:'Add more distinct positive steady speeds.',feedback:'Extra positive speeds can improve the slope estimate but leave the two constant terms inseparable.'},
        {text:'Measure steady torque at matched negative speeds with the same applied bias.',feedback:'The direction-independent term stays fixed while the two odd terms change sign.'},
        {text:'Take the highest positive speed as the zero-friction point.',feedback:'A high speed does not eliminate either the bias or the Coulomb contribution.'},
      ],
      hint:'Compare columns of the fitting equations for positive speeds alone.',
      solution:[
        {text:'On the initial records only the sum is observed.',math:String.raw`\tau=(b+c)+d\omega,\qquad \omega>0`},
        {text:'Use matched signed speeds to isolate the even contribution.',math:String.raw`[\tau(\omega)+\tau(-\omega)]/2=b`},
      ],
      check:'With several speed magnitudes the odd part can then be separated into its constant and linear components.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A discrete current controller forms a raw current command in A, clips it to ±4 A, then rate limits the result to at most 1 A change from the previous applied command. The prior applied command is +1 A, the current integrator contribution is +2 A and the error is +3 in controller units. Find the next integrator contribution using the actual applied output u.',
      math:String.raw`r=1.5e+I,\qquad I^+=I+0.2e+0.4(u-r)`,
      label:'Next integrator state', unit:'A', value:0.8, abs:0.002,
      slips:[
        {value:1.6,feedback:'This uses the clipped current before applying the rate restriction. The correction needs the command actually sent.'},
        {value:2.6,feedback:'This is the ordinary error update without feedback from the active limits.'},
      ],
      hint:'Write three successive commands on paper before evaluating the state update.',
      solution:[
        {text:'Determine the raw, clipped and applied values in order.',math:String.raw`r=1.5(3)+2=6.5,\quad r_c=4,\quad u=1+1=2\ \mathrm A`},
        {text:'Use the actual applied value in the correction.',math:String.raw`I^+=2+0.2(3)+0.4(2-6.5)=0.8\ \mathrm A`},
      ],
      check:'The positive error would raise the state without correction. The actuator shortfall reverses that change.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A rest-to-rest move spans 280 mm. Assume symmetric constant acceleration and deceleration of magnitude 800 mm/s², a maximum speed of 400 mm/s and no jerk constraint. Find the shortest travel time under this profile family.',
      label:'Move time', unit:'s', value:1.2, abs:0.001,
      slips:[
        {value:0.7,feedback:'That is the distance divided by full speed with no time spent accelerating.'},
        {value:2*Math.sqrt(280/800),feedback:'The unconstrained triangle would exceed the allowed speed. Check the cruise distance.'},
      ],
      hint:'Compute the total distance spent reaching and leaving the speed cap.',
      solution:[
        {text:'With identical acceleration ramps, the combined ramp distance is the cap squared divided by acceleration.',math:String.raw`d_r=400^2/800=200\ \mathrm{mm}`},
        {text:'Add the cruise time for the remaining distance.',math:String.raw`t=2(400/800)+(280-200)/400=1.20\ \mathrm s`},
      ],
      check:'The velocity area is two 100 mm triangles and an 80 mm rectangle.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'An acceptance plan for an optical target requires angular error within ±0.08° at exposure. An independent angle sensor has a hard error bound of 0.02°. The angle can change by at most 0.01° between measurement and exposure. Under worst-case addition, which recorded magnitude is the largest that can certify the requirement from these data?',
      correct:3,
      options:[
        {text:'0.08°',feedback:'This uses the entire limit on the measured error and leaves no allowance for either uncertainty.'},
        {text:'0.07°',feedback:'Accounting only for sample timing ignores the independent sensor error.'},
        {text:'0.06°',feedback:'This removes the sensor bound alone. Timing uncertainty can add another 0.01°.'},
        {text:'0.05°',feedback:'The recorded value and both adverse error contributions then total 0.08°.'},
      ],
      hint:'Write the bound on true error in terms of observed error and each additional uncertainty.',
      solution:[
        {text:'Use simultaneous adverse signs.',math:String.raw`|e_{\rm true}|\le |e_{\rm obs}|+0.02^\circ+0.01^\circ`},
        {text:'Require the upper bound within tolerance.',math:String.raw`|e_{\rm obs}|\le0.08^\circ-0.03^\circ=0.05^\circ`},
      ],
      check:'A larger observed magnitude could still correspond to acceptable true error, but these bounds alone could no longer certify it.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'In a simulated reference search, a detector latches at coordinate −2.00 mm. The carriage moves in the positive direction at 80 mm/s for a further 6 ms, then decelerates uniformly at 2000 mm/s² to rest. No other delays or deformation occur. What coordinate should be reported at rest if the reference was assigned at the latch?',
      label:'Rest coordinate', unit:'mm', value:0.08, abs:0.001,
      slips:[
        {value:2.08,feedback:'This is the displacement since detection. Include the negative coordinate assigned to the latch.'},
        {value:-0.4,feedback:'The braking distance was added but the 6 ms before braking also advances the carriage.'},
      ],
      hint:'Divide the post-latch motion into delay and braking intervals.',
      solution:[
        {text:'Accumulate forward travel.',math:String.raw`d=80(0.006)+80^2/(2\cdot2000)=0.48+1.60=2.08\ \mathrm{mm}`},
        {text:'Retain the assigned coordinate at the detection time.',math:String.raw`x_f=-2.00+2.08=+0.08\ \mathrm{mm}`},
      ],
      check:'The final park position lies just beyond zero. Resetting the display at rest would shift the coordinate reference.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A 32-bit free-running timer advances at 4 MHz. A simulated event starts at count 4 294 967 120 and ends at count 224. Elapsed time is known to be below 1 ms. Find the elapsed time in microseconds.',
      label:'Elapsed time', unit:'μs', value:100, abs:0.01,
      slips:[
        {value:99.75,feedback:'The modulus is 2³², one more than the largest displayed count. Include the wrap interval.'},
        {value:56,feedback:'The count after zero covers only the latter part of the elapsed interval.'},
      ],
      hint:'Count ticks up to the wrap, then add the final reading.',
      solution:[
        {text:'A 32-bit counter has 4 294 967 296 states.',math:String.raw`\Delta c=2^{32}-4\,294\,967\,120+224=400`},
        {text:'Each tick is one quarter of a microsecond.',math:String.raw`\Delta t=400/(4\cdot10^6)=100\ \mu\mathrm s`},
      ],
      check:'The elapsed-time bound is far shorter than one full timer period, so a second wrap is impossible.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A monitor trips after three consecutive valid residual magnitudes strictly above 0.15 mm. Invalid data clear the run and raise a separate data warning. The following samples are listed from index 0. When is the first residual trip?',
      math:String.raw`0.16,\ 0.20,\ \text{invalid},\ 0.18,\ 0.15,\ 0.16,\ 0.19,\ 0.21\quad\mathrm{mm}`,
      correct:1,
      options:[
        {text:'Index 3',feedback:'The invalid observation broke the consecutive sequence at index 2.'},
        {text:'Index 7',feedback:'Indices 5, 6 and 7 are the first complete run after the equality at index 4.'},
        {text:'Index 5',feedback:'The value at index 4 equals the threshold and does not pass the strict comparison.'},
        {text:'Index 2',feedback:'Data warnings and excessive valid residuals are distinct branches of the rule.'},
      ],
      hint:'Track a run counter separately from any invalid-data flag.',
      solution:[
        {text:'Apply the strict comparison and reset branches.',math:String.raw`c=1,\ 2,\ 0,\ 1,\ 0,\ 1,\ 2,\ 3`},
        {text:'The data warning occurs at index 2, and the count first reaches three at index 7.'},
      ],
      check:'The alarm establishes a persistent mismatch under this rule. Additional evidence would be needed to identify its source.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An encoder produces 900 decoded edges per output revolution. Four consecutive positive edges are captured at 5, 8, 12 and 17 ms. Assuming there were no missed edges, find the mean rotational speed from the first edge to the last.',
      label:'Mean speed', unit:'rpm', value:3*60/(900*.012), abs:0.02,
      slips:[
        {value:4*60/(900*.012),feedback:'Four edge timestamps delimit three angular intervals.'},
        {value:60/(900*.005),feedback:'This uses only the slowest final interval. Use all elapsed time and displacement.'},
      ],
      hint:'Measure the angle traveled between edge events, taking the first event as the starting point.',
      solution:[
        {text:'Find the number of complete increments and elapsed seconds.',math:String.raw`\Delta n=3/900\ \mathrm{rev},\qquad \Delta t=0.012\ \mathrm s`},
        {text:'Divide total displacement by total time.',math:String.raw`\bar n=60(3/900)/0.012=16.667\ \mathrm{rpm}`},
      ],
      check:'The time-weighted result lies between the initial and final interval speeds.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'During a simulated qualification move the drive power log and motor encoder pass their limits. A separate camera records a 0.18 mm peak payload deviation, with hard uncertainty ±0.02 mm and a valid synchronized reference. The limit is 0.12 mm throughout the move. What conclusion follows?',
      correct:0,
      options:[
        {text:'The payload criterion fails even at the smallest compatible deviation. Additional tests must locate the cause.',feedback:'Subtracting the uncertainty still leaves 0.16 mm, above the stated limit.'},
        {text:'Approve the move because both internal channels agree with their targets.',feedback:'The physical payload has its own explicit acceptance criterion.'},
        {text:'Attribute the failure specifically to a slipping coupling.',feedback:'A single mismatch is also consistent with flexibility or other unobserved motion.'},
        {text:'Treat the payload result as inconclusive because the camera has nonzero uncertainty.',feedback:'The entire allowed interval lies above the permitted deviation.'},
      ],
      hint:'Compare the complete measurement interval with the requirement before interpreting internal channels.',
      solution:[
        {text:'Form the bounded interval.',math:String.raw`0.18\pm0.02\ \mathrm{mm}\ \Rightarrow\ [0.16,0.20]\ \mathrm{mm}`},
        {text:'No value in the interval meets the limit. Record the violated criterion while preserving the passing internal measurements for diagnosis.'},
      ],
      check:'A criterion failure can be conclusive even when the failure mechanism remains uncertain.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A simulated sensor output is held constant at 1.25 V. A sample capacitor enters the acquisition phase at 3.00 V and has a 0.70 μs time constant. After 2.10 μs what signed sampling error remains, defined as capacitor voltage minus sensor voltage? Ignore all other errors.',
      label:'Sampling error', unit:'mV', value:1750*Math.exp(-3), abs:0.05,
      slips:[
        {value:-1750*Math.exp(-3),feedback:'The capacitor starts above the sensor and relaxes toward it without crossing.'},
        {value:1250*Math.exp(-3),feedback:'Use the initial voltage difference across the charging path, not the final input voltage.'},
      ],
      hint:'Track the difference from the final voltage directly.',
      solution:[
        {text:'Initialize the error.',math:String.raw`e(0)=3.00-1.25=1.75\ \mathrm V`},
        {text:'Decay the residual over three time constants.',math:String.raw`e(2.1)=1750e^{-2.1/0.7}=87.13\ \mathrm{mV}`},
      ],
      check:'The actual held voltage is about 1.337 V. Extending acquisition reduces this history-dependent error.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Two repeating drive cycles have the same period, winding resistance and RMS current but different current histories. One concentrates high current in a single burst and the other spreads it evenly in smaller bursts. Ambient conditions and linear thermal parameters are the same. Which claim is supported in periodic operation?',
      correct:1,
      options:[
        {text:'The highest winding temperature must be identical.',feedback:'Thermal storage responds to when heat is deposited. Same cycle energy can produce different peaks.'},
        {text:'Mean copper loss is equal. The peak winding temperatures require a transient comparison.',feedback:'RMS determines cycle-average resistive heating. The heat-transfer dynamics govern the peaks.'},
        {text:'The average current must be identical because the RMS values match.',feedback:'The mean and the mean square are different statistics, particularly under reversals.'},
        {text:'The concentrated burst must give less total heat because it lasts less time.',feedback:'The matched RMS and period already fix the integral of squared current.'},
      ],
      hint:'Separate an integral of loss over the cycle from the maximum state of a dynamic system.',
      solution:[
        {text:'Use the definition of RMS.',math:String.raw`\bar P_{\rm Cu}=(R/T)\int_0^T i^2\,dt=RI_{\rm rms}^2`},
        {text:'A thermal state weights recent heat more heavily than older heat. Propagate the actual segments to compare periodic maxima.'},
      ],
      check:'If heat extraction were negligible within each very short period, the ripple could be small. Equal mean loss alone does not establish that regime.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A teaching rig samples once per millisecond beginning at 0 ms. A consumer resumes at exactly 7.5 ms after a pause starting before the first sample. Its queue retains the last three samples and drops the oldest on overflow. The consumer takes the oldest retained sample and applies it at 8.2 ms. Find its age at use.',
      label:'Sample age', unit:'ms', value:3.2, abs:0.005,
      slips:[
        {value:1.2,feedback:'This uses the newest retained sample. The consumer takes the oldest surviving sample.'},
        {value:2.5,feedback:'This is the age at dequeue. Include the delay until the sample is applied.'},
      ],
      hint:'List the capture times still in the queue just before the read.',
      solution:[
        {text:'The retained timestamps on resumption are 5, 6 and 7 ms.',math:String.raw`t_{\rm capture}=5.0\ \mathrm{ms}`},
        {text:'Compute age at the physical update.',math:String.raw`a=8.2-5.0=3.2\ \mathrm{ms}`},
      ],
      check:'The new observation at 8 ms does not alter the sample already removed at 7.5 ms.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A rotor is tested at the same positive speed under two accelerations. Total applied motor torque is 0.95 N·m at +82 rad/s² and 0.35 N·m at −38 rad/s². At this speed assume identical load and friction torque for both passes. Estimate the effective inertia.',
      label:'Effective inertia', unit:'kg·m²', value:0.005, abs:0.000005,
      slips:[
        {value:.95/82,feedback:'This includes resistance as if it accelerated the rotor. Subtract the matched records.'},
        {value:.6/44,feedback:'The second acceleration is negative. Its signed subtraction increases the acceleration difference.'},
      ],
      hint:'Write the two torque balances with a common unknown resisting torque.',
      solution:[
        {text:'Remove the shared load and friction term.',math:String.raw`0.95-0.35=J[82-(-38)]`},
        {text:'Divide by the signed acceleration difference.',math:String.raw`J=0.60/120=0.005\ \mathrm{kg\,m^2}`},
      ],
      check:'Both records imply a resisting torque of 0.54 N·m, a consistency check on the model.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A DC motor rotates forward under steady positive torque. Supply voltage and speed remain fixed while winding resistance rises with temperature. Assume fixed magnetic constants and positive voltage headroom above back emf. What occurs without current regulation?',
      correct:3,
      options:[
        {text:'Current rises in proportion to resistance.',feedback:'At fixed voltage headroom current is inversely proportional to resistance.'},
        {text:'Current stays fixed because back emf alone determines it.',feedback:'Resistance divides the available voltage into a current.'},
        {text:'Torque reverses once resistance increases.',feedback:'Positive voltage headroom and positive resistance imply positive current under these assumptions.'},
        {text:'Current and electromagnetic torque both decrease.',feedback:'The resistive voltage headroom remains fixed, and the larger resistance carries less current.'},
      ],
      hint:'Use the steady motor balance and keep the stated fixed quantities visible.',
      solution:[
        {text:'Write current and torque at the prescribed speed.',math:String.raw`i=(V-k_e\omega)/R,\qquad \tau=k_ti`},
        {text:'The numerator remains positive and constant. Increasing the denominator reduces both current and torque.'},
      ],
      check:'A different external drive may have to hold the test speed as the motor torque falls.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A command must transfer smoothly from manual output +1.8 A to an automatic controller. At transfer the measured error is −0.30 mm and the known feedforward term is +0.40 A. The automatic law below uses a gain of 2 A/mm. What integrator contribution should be loaded just before the first automatic calculation, with no active limits?',
      math:String.raw`u=2e+I+u_{\rm ff}`,
      label:'Initial integrator contribution', unit:'A', value:2, abs:0.001,
      slips:[
        {value:2.4,feedback:'This offsets the proportional term but would add the feedforward contribution a second time.'},
        {value:1.8,feedback:'Copying the manual output directly into the integrator ignores the two remaining controller terms.'},
      ],
      hint:'Set the first automatic command equal to the last manual command before solving for the stored state.',
      solution:[
        {text:'Evaluate the known contributions.',math:String.raw`2(-0.30)+0.40=-0.20\ \mathrm A`},
        {text:'Choose the state to close the difference.',math:String.raw`I=1.8-(-0.20)=2.00\ \mathrm A`},
      ],
      check:'The state can exceed the desired initial output because the proportional contribution is negative.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An ideal bridge applies +18 V or 0 V. At one operating point the mean back emf is 9.0 V and mean current is +2 A through a 0.9 Ω winding. Assume a periodic steady current with continuous conduction. Find the fraction of the cycle in the 0 V state as a percentage.',
      label:'Zero-state duty', unit:'%', value:40, abs:0.01,
      slips:[
        {value:50,feedback:'This balances back emf alone. Include the average winding voltage drop.'},
        {value:60,feedback:'This is the fraction at the positive supply. The requested fraction is the rest of the cycle.'},
      ],
      hint:'Integrate the inductive voltage over a full switching cycle.',
      solution:[
        {text:'The mean terminal voltage must support both back emf and resistance.',math:String.raw`\bar V=9.0+0.9(2)=10.8\ \mathrm V`},
        {text:'Solve for the fraction at zero voltage.',math:String.raw`18(1-D_0)=10.8,\qquad D_0=0.40`},
      ],
      check:'The mean voltage above back emf is 1.8 V, which gives the requested current.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A rest-to-rest reference uses a piecewise constant acceleration with an instantaneous jump from zero to a finite positive value. The motor current is proportional to acceleration and the winding has finite inductance and a finite voltage bound. What issue arises if exact continuous tracking is required?',
      correct:2,
      options:[
        {text:'The motor must exceed the speed cap at the jump.',feedback:'The integral of a finite acceleration jump leaves velocity continuous.'},
        {text:'The change is feasible whenever the final current lies below the current cap.',feedback:'The current cap limits magnitude. Inductance and voltage also limit the rate of change.'},
        {text:'An instantaneous current change is unavailable. Smooth the acceleration transition and check voltage headroom.',feedback:'Finite terminal voltage bounds the inductive rate during a current ramp.'},
        {text:'The drive can remove the discontinuity by sampling the same reference faster.',feedback:'Shortening a command interval increases the rate required for the same current change.'},
      ],
      hint:'Write the term in the voltage equation that changes when the requested torque jumps.',
      solution:[
        {text:'For a finite inductance the current derivative follows the remaining voltage.',math:String.raw`\dot i=(V-Ri-k_e\omega)/L`},
        {text:'A step in current requires an unbounded derivative. A finite transition spreads the torque change over time and permits a voltage check.'},
      ],
      check:'A reference can satisfy position, speed and current magnitudes while exceeding current slew capability.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A motor-side estimate mapped to the output coordinate is 45.30 mm at t = 210 ms. An independent payload reading is 45.00 mm at 208 ms. During these 2 ms the payload moves at a known constant +110 mm/s. Compute the synchronized residual at 210 ms, defined as motor estimate minus payload.',
      label:'Synchronized residual', unit:'mm', value:0.08, abs:0.001,
      slips:[
        {value:0.3,feedback:'The raw difference mixes two times. Advance the independent measurement to the comparison time.'},
        {value:0.52,feedback:'Forward motion increases the payload coordinate. It must reduce the difference from the later motor estimate.'},
      ],
      hint:'Align the earlier coordinate to the later timestamp using the observed motion.',
      solution:[
        {text:'Compute the payload position at the shared time.',math:String.raw`x_p(210)=45.00+110(0.002)=45.22\ \mathrm{mm}`},
        {text:'Apply the signed comparison.',math:String.raw`r=45.30-45.22=0.08\ \mathrm{mm}`},
      ],
      check:'The timing correction accounts for 0.22 mm of the raw 0.30 mm mismatch.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A drive review requires at least 1.5 V of positive terminal headroom when all adverse demands occur together. The 24 V source may fall to 22 V, the bridge can lose 1 V and back emf can reach 16 V. Winding resistance is at most 1.5 Ω. At a current demand of 2 A, find the maximum permitted positive current ramp for L = 2 mH.',
      label:'Current ramp (A/s)', unit:'', value:250, abs:0.1,
      slips:[
        {value:1000,feedback:'This uses all electrical headroom for the ramp without reserving 1.5 V.'},
        {value:1250,feedback:'Using nominal supply voltage overlooks the specified low-voltage condition.'},
      ],
      hint:'Start from the minimum delivered voltage. Subtract resistive, speed and reserve demands together.',
      solution:[
        {text:'Identify the voltage available across the inductance.',math:String.raw`V_L=22-1-16-1.5(2)-1.5=0.5\ \mathrm V`},
        {text:'Divide by inductance.',math:String.raw`\dot i_{\max}=0.5/0.002=250\ \mathrm{A/s}`},
      ],
      check:'The winding then requires 19.5 V against a minimum delivered 21 V, leaving exactly the required margin.',
    }},
  ],
} satisfies Assessment
