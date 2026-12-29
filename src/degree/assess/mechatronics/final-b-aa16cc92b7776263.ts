import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Mechatronics · Final B', minutes:160,
  description:'Check a motorized indexing table and independent drive records. Reconcile identification, motion profiles, temperature limits and fault evidence.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A motor drives a table through a fixed reduction of G motor turns per table turn. At constant speed in motoring operation the reducer efficiency is η. The table resists with torque magnitude T and must turn at speed Ω. What motor torque magnitude and speed are required?',
      correct:3,
      options:[
        {text:'Motor torque GT/η and speed Ω/G',feedback:'This interchanges the slow and fast shafts for the given definition of reduction.'},
        {text:'Motor torque ηT/G and speed GΩ',feedback:'This assigns smaller input power than useful output when efficiency is below one.'},
        {text:'Motor torque T/G and speed GΩ/η',feedback:'Gear geometry fixes the velocity ratio. Losses affect required power and torque.'},
        {text:'Motor torque T/(ηG) and speed GΩ',feedback:'The shaft speed follows gearing and the motor must supply the output power divided by efficiency.'},
      ],
      hint:'Use both the stated turn ratio and the direction of power flow.',
      solution:[
        {text:'Map table speed through the reduction.',math:String.raw`\omega_m=G\Omega`},
        {text:'Write the motoring power balance.',math:String.raw`\eta \tau_m G\Omega=T\Omega,\quad \tau_m=T/(\eta G)`},
      ],
      check:'At unity efficiency, increasing the ratio lowers required motor torque in the same proportion that speed increases.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'Two steady runs of a teaching drive give shaft torque +0.56 N·m at +30 rad/s and −0.28 N·m at −30 rad/s. Assume the displayed friction model and a separately measured viscous coefficient of 0.006 N·m·s/rad. Find the positive Coulomb friction magnitude c.',
      math:String.raw`\tau=b+c\,\operatorname{sgn}\omega+0.006\omega`,
      label:'Coulomb friction', unit:'N·m', value:0.24, abs:0.0005,
      slips:[
        {value:0.42,feedback:'The half difference contains the viscous term in addition to Coulomb friction.'},
        {value:0.14,feedback:'This is the direction-independent offset from the average of the two signed torques.'},
      ],
      hint:'Form the odd part of the two measurements, then account for viscous torque.',
      solution:[
        {text:'Remove the common offset.',math:String.raw`\tfrac12[0.56-(-0.28)]=c+0.006(30)=0.42`},
        {text:'Subtract the speed-dependent component.',math:String.raw`c=0.42-0.18=0.24\ \mathrm{N\,m}`},
      ],
      check:'With b = 0.14 N·m both positive and negative records are recovered exactly.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'An indexing table has 4096 decoded counts per motor turn. A reduction of 8 motor revolutions per table turn has no slip. A fiducial is at a radius of 120 mm. If angle is rounded to the nearest available count, find the largest absolute arc-length error at the fiducial from quantization alone.',
      label:'Maximum arc error', unit:'μm', value:Math.PI*120000/(4096*8), abs:0.01,
      slips:[
        {value:2*Math.PI*120000/(4096*8),feedback:'A full count is the spacing between values. Nearest rounding limits the error to half that spacing.'},
        {value:Math.PI*120000/4096,feedback:'The output takes eight motor revolutions per turn. Include the resulting count multiplication.'},
      ],
      hint:'Calculate the number of decoded counts in one table circumference.',
      solution:[
        {text:'Use the arc length corresponding to a single count.',math:String.raw`\Delta s=\frac{2\pi(120)}{4096(8)}\ \mathrm{mm}`},
        {text:'Take one half and convert to micrometers.',math:String.raw`e_{\max}=\frac{\pi(120\,000)}{32768}=11.505\ \mu\mathrm m`},
      ],
      check:'This is a bound on the quantized arc coordinate. Runout or loss of mechanical reference would add different errors.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A digital speed controller uses the law below. The output is clipped to the interval [−3,3] A. Freeze the integrator whenever r is above +3 with positive error or below −3 with negative error. In all other cases update I after applying the command. Starting at I = 1 A, errors at samples 0, 1 and 2 are +2, +0.5 and −1. Find the applied command at sample 2, in A.',
      math:String.raw`r_k=2e_k+I_k,\qquad I_{k+1}=I_k+0.5e_k\quad\text{when enabled}`,
      label:'Third applied command', unit:'A', value:-0.75, abs:0.001,
      slips:[
        {value:0.25,feedback:'Updating the state during the first outward saturation causes an extra ampere of stored action.'},
        {value:-1.25,feedback:'This uses the third error in the integrator before forming the third output. The update comes after applying the command.'},
      ],
      hint:'Track the integrator at the start of each sample separately from the applied current.',
      solution:[
        {text:'At sample 0 the raw command is 5 A and outward saturation freezes the state. Sample 1 is unsaturated.',math:String.raw`I_1=1,\quad r_1=2(0.5)+1=2,\quad I_2=1.25`},
        {text:'Form the third output before the next state update.',math:String.raw`r_2=2(-1)+1.25=-0.75\ \mathrm A`},
      ],
      check:'The third command is within the limits. The new integrator value after that sample would be 0.75 A.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A trajectory table specifies position only at 10 ms intervals. Every sampled reference value respects the travel limits. The command generator uses a smooth cubic between successive points and no velocity bounds are supplied. What additional check directly tests travel between samples?',
      correct:1,
      options:[
        {text:'Verify that consecutive sampled positions differ by less than the full travel range.',feedback:'The stated samples already lie inside the range. A cubic can overshoot between them.'},
        {text:'Evaluate each cubic at its endpoints and every real stationary point inside its interval.',feedback:'These candidates contain all minima and maxima of a continuous differentiable polynomial on a closed interval.'},
        {text:'Compute the mean sampled position and compare it with mid-travel.',feedback:'A mean cannot bound the maximum excursion.'},
        {text:'Double the number of displayed samples and require each value to pass.',feedback:'Finite extra samples can still miss an interior extremum without a known bound on intervening change.'},
      ],
      hint:'Locate every place where the position could reach an extremum on one interval.',
      solution:[
        {text:'Write the derivative of an interpolated span.',math:String.raw`p(t)=a+bt+ct^2+dt^3,\qquad p'(t)=b+2ct+3dt^2`},
        {text:'Find the roots in the time interval and compare their positions together with both endpoints against the travel limits.'},
      ],
      check:'Passing this test establishes the interpolated command envelope. Actual payload tracking needs independent evidence.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A sampled input monitor requires four consecutive high readings spaced by exactly 500 μs. The edge can occur at any phase after a low sample and remains high. The final accepted sample triggers a task that may take up to 140 μs more to publish. Find the tight upper bound on edge-to-publication delay including phase uncertainty.',
      label:'Delay bound', unit:'ms', value:2.14, abs:0.0005,
      slips:[
        {value:1.64,feedback:'Three intervals separate four high samples, but the first sample may itself be almost one period after the edge.'},
        {value:2,feedback:'This omits the task delay after the last required sample.'},
      ],
      hint:'Place a rising edge immediately after the monitor has sampled low.',
      solution:[
        {text:'Wait nearly one interval for the first high and three more intervals to confirm it.',math:String.raw`t_{\rm detect}\le(1+3)0.5=2.0\ \mathrm{ms}`},
        {text:'Add the last independent task delay.',math:String.raw`t_{\rm pub}\le2.0+0.14=2.14\ \mathrm{ms}`},
      ],
      check:'An edge just before the first high sample has a shorter delay. The upper bound must cover the adverse phase.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'At a repeatable mechanical index the encoder latch reads 4090 on a modulo-4096 register. Assign the table coordinate there to +12°. At rest the register reads 18. Positive counts rotate the table positively at 0.03° per count. Total movement after latching is known to be under 100 counts. Find the final coordinate.',
      label:'Final table angle', unit:'°', value:12.72, abs:0.001,
      slips:[
        {value:12.54,feedback:'The 18 counts after wrap omit the six counts taken before wrap.'},
        {value:0.72,feedback:'The angular change must be added to the assigned index coordinate.'},
      ],
      hint:'Resolve the count increment at the index event before adding it to the assigned angle.',
      solution:[
        {text:'Only the short forward increment satisfies the bound.',math:String.raw`\Delta c=18-4090+4096=24`},
        {text:'Apply the angular scale and reference.',math:String.raw`\theta_f=12^\circ+24(0.03^\circ)=12.72^\circ`},
      ],
      check:'Moving the reference assignment to the rest position instead would introduce a systematic 0.72° offset.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A slow drive emits approximately one decoded edge per 300 ms. A 10 ms fixed-window count estimate is usually zero and occasionally very large. Which modification gives useful steady-speed estimates under smooth motion while avoiding a false continued reading at a stop?',
      correct:0,
      options:[
        {text:'Use elapsed time between valid edges and flag stale readings at a set timeout.',feedback:'Event timing retains subwindow motion information, and explicit aging handles prolonged absence of an edge.'},
        {text:'Use a still shorter count window and retain every zero as evidence of rest.',feedback:'Shortening the window makes empty intervals more frequent. A quiet window does not imply no motion.'},
        {text:'Hold the last nonzero fixed-window value until a reversal arrives.',feedback:'That value can persist at rest indefinitely and retains the coarse window quantization.'},
        {text:'Multiply the displayed edge count by four after decoding all edges.',feedback:'Scaling an existing count cannot recover new event timing or independent resolution.'},
      ],
      hint:'Compare the observation interval with the expected time between adjacent edges.',
      solution:[
        {text:'For a known angular increment, time-stamped edges give a local mean.',math:String.raw`\bar\omega=\Delta\theta/(t_j-t_{j-1})`},
        {text:'Require valid order and direction and track the age of the latest estimate. A long silence should enter an explicitly defined stale state.'},
      ],
      check:'An interval estimate also averages changing speed. Its effective time and latency matter in feedback.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A simulated axis reports the motor-based coordinate at time t and an independent scale at a nominally matching time. The maximum residual due to their hard measurement bounds is 20 μm plus 12 μm in the adverse direction. Sample skew may be as large as 0.40 ms and speed magnitude is bounded by 75 mm/s. Find the smallest inclusive residual envelope covering all these effects, with no actual mechanical mismatch.',
      label:'Residual envelope', unit:'μm', value:62, abs:0.05,
      slips:[
        {value:32,feedback:'The two measurement errors are only part of the bound. Include travel during clock skew.'},
        {value:30,feedback:'That is the skew contribution alone. The two coordinate uncertainties can enlarge it.'},
      ],
      hint:'Convert timing uncertainty to distance using the speed bound before adding hard limits.',
      solution:[
        {text:'Skew alone can account for this travel.',math:String.raw`e_t=75(0.00040)=0.030\ \mathrm{mm}=30\ \mu\mathrm m`},
        {text:'Use simultaneous adverse signs.',math:String.raw`r_{\max}=20+12+30=62\ \mu\mathrm m`},
      ],
      check:'A residual at this bound is compatible with the stated uncertainties. A smaller envelope would flag a legitimate adverse case.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'An indexing test accepts a run only if the reference is valid throughout, update age never exceeds 6 ms, and absolute payload error stays at or below 0.12°. At ordered samples A through D, reference flags are valid, valid, invalid, valid. Ages are 4, 6, 7, 5 ms and errors are 0.07°, 0.13°, 0.09°, 0.05°. Which event is the first failure?',
      correct:2,
      options:[
        {text:'A, because the age consumes most of the budget.',feedback:'The criterion permits ages up to and including 6 ms. A satisfies all three checks.'},
        {text:'B, because the age equals its limit.',feedback:'At equality the age criterion is still satisfied. Inspect the error value at that same sample.'},
        {text:'B, because the payload error exceeds its limit.',feedback:'The angle error of 0.13° is above the 0.12° limit despite valid reference and permissible age.'},
        {text:'C, because the reference first becomes invalid there.',feedback:'That violation matters, but the preceding sample already breaches the payload requirement.'},
      ],
      hint:'Apply every acceptance condition at each sample before advancing to the next sample.',
      solution:[
        {text:'At A, all three conditions pass. At B the time limit is inclusive, but the angular limit is exceeded by 0.01°.'},
        {text:'At C there are additional age and reference failures. They cannot change the earliest violation.'},
      ],
      check:'The final sample passes all conditions. A final reading alone would miss the failed run.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An amplifier maps winding current to converter voltage with constant gain and a fixed offset. Calibrated outputs are 0.60 V at −4 A and 2.60 V at +6 A. An ideal 12-bit converter has a 4.096 V span and assigns code n to the bin from n to n + 1 mV. A code of 1875 is observed. Using the center of that bin, report the current in amperes to four decimal places.',
      label:'Estimated current', unit:'A', value:2.3775, abs:0.0003,
      slips:[
        {value:2.375,feedback:'That value corresponds to the lower edge of the bin. The question calls for its center.'},
        {value:(1.8755-1.6)/.2,feedback:'The midpoint of the calibration voltages corresponds to +1 A. Find the actual zero-current offset.'},
      ],
      hint:'Fit a straight line through the two calibration points before inverting the measured bin.',
      solution:[
        {text:'Determine the gain and zero.',math:String.raw`G=(2.60-0.60)/(6+4)=0.20\ \mathrm{V/A},\quad V_0=0.60+4G=1.40\ \mathrm V`},
        {text:'Code 1875 covers 1875 to 1876 mV. Select its midpoint in volts before removing the zero-current offset. Dividing by the positive gain then gives the signed current.',math:String.raw`V_c=(1875+0.5)\ \mathrm{mV}=1.8755\ \mathrm V,\qquad i=(V_c-V_0)/G`},
        {text:'Use the center of the measured interval.',math:String.raw`i=(1.8755-1.40)/0.20=2.3775\ \mathrm A`},
      ],
      check:'The inferred current bin extends from 2.375 to 2.380 A. The extra digits describe the bin center rather than physical accuracy.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'For a cycling motor, let x denote winding temperature rise above ambient in kelvins. The simulated heating segment maps x to y = 0.6x + 24. The cooling segment maps y to the next x by x⁺ = 0.5y. Rise increases during heating and decreases during cooling. Find peak rise once the cycle repeats.',
      label:'Periodic peak rise', unit:'ΔK', value:24/.7, abs:0.01,
      slips:[
        {value:24,feedback:'That is the first heating peak from ambient. Residual temperature carries into subsequent cycles.'},
        {value:12/.7,feedback:'The periodic state just before heating is the minimum, not the maximum.'},
      ],
      hint:'At the periodic condition the next starting rise equals the previous starting rise.',
      solution:[
        {text:'A repeatable cycle has equal starting and ending rises, yet its temperature varies within each cycle. Heating raises the temperature, so y is the peak. Cooling carries that peak into the next start.',math:String.raw`x_{\rm next}=0.5y=x,\qquad y=0.6x+24`},
        {text:'Eliminate the initial value using the cool-down map.',math:String.raw`y=0.6(0.5y)+24`},
        {text:'Solve the periodic peak equation.',math:String.raw`y=24/(1-0.30)=34.286\ \mathrm K`},
      ],
      check:'The following cool-down returns the rise to 17.143 K, which reproduces the same peak when reheated.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A consumer must use the freshest complete position frame available at each update. During an overload the source produces multiple independent absolute position records per update. Older positions have no value once a newer valid one exists. Which strategy best matches that requirement?',
      correct:2,
      options:[
        {text:'Use the deepest first-in, first-out queue that memory permits.',feedback:'A deep queue can preserve history while increasing the age of the sample actually used.'},
        {text:'Use the most recently started frame even if its final bytes are pending.',feedback:'An incomplete update can mix an old field with a new one.'},
        {text:'Publish the freshest complete capture atomically with its timestamp.',feedback:'The latest complete record remains coherent and age is explicitly checked.'},
        {text:'Time-stamp the oldest frame only when the consumer removes it.',feedback:'The dequeue time conceals prior waiting and cannot establish measurement freshness.'},
      ],
      hint:'Decide whether the consumer needs the history, an increment, or just one coherent current state.',
      solution:[
        {text:'An independent absolute position can supersede a pending older position. A complete-frame handoff prevents partial records.'},
        {text:'Keep the capture time and validity flag, inspect age when applying the command and report dropped frames separately.'},
      ],
      check:'A stream of relative increments would require different loss handling because discarding an increment changes the reconstructed position.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A controller converts desired position to integer encoder counts by rounding to nearest, with no integral action and no tie cases. At this instant target is 12.487 mm and measured count is 311. One count represents 0.040 mm. Find the command when gain is 0.12 A per count of rounded target minus measured count.',
      label:'Current command', unit:'A', value:0.12, abs:0.0001,
      slips:[
        {value:0.141,feedback:'That uses the unrounded fractional target. The controller rounds before subtracting measured counts.'},
        {value:0.24,feedback:'Rounding every fractional target upward gives a different result from rounding to nearest.'},
      ],
      hint:'Reproduce the specified order of unit conversion, rounding and subtraction.',
      solution:[
        {text:'Calculate the stored target count.',math:String.raw`c_r=\operatorname{round}(12.487/0.040)=\operatorname{round}(312.175)=312`},
        {text:'Multiply the integer error by the gain.',math:String.raw`u=0.12(312-311)=0.12\ \mathrm A`},
      ],
      check:'The represented target is 12.480 mm. Its 0.007 mm difference from the requested target is under half a count.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A DC machine runs at +90 rad/s with kₑ = 0.12 V·s/rad and R = 0.80 Ω. The terminal voltage is held at +7.6 V and current is steady. Neglect other electrical losses. Calculate signed power entering the machine at its terminals.',
      label:'Terminal input power', unit:'W', value:-30.4, abs:0.02,
      slips:[
        {value:30.4,feedback:'The back emf exceeds the terminal voltage. The current leaves the positive terminal.'},
        {value:-43.2,feedback:'This is electromagnetic conversion power. Account for the positive copper heat loss before reporting terminal input.'},
      ],
      hint:'Use a signed current into the positive terminal and apply the steady loop equation.',
      solution:[
        {text:'Find the current from the voltage difference.',math:String.raw`i=(7.6-0.12(90))/0.8=-4.0\ \mathrm A`},
        {text:'Use terminal voltage to compute electrical input.',math:String.raw`P_{\rm in}=7.6(-4)=-30.4\ \mathrm W`},
      ],
      check:'The machine converts 43.2 W from the shaft, loses 12.8 W in the winding and exports 30.4 W.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A simulated index-search supervisor has explicit priority. If a timeout and index edge are received in the same update, timeout takes priority, the reference is invalidated and a fault is latched. Clearing requires a separate reset update followed by a new search. A simultaneous record is followed by one valid index edge with no reset. What state should the second update leave?',
      correct:1,
      options:[
        {text:'Referenced after the later valid edge.',feedback:'A latched fault requires a reset before another reference attempt.'},
        {text:'Fault latched, with reference still invalid.',feedback:'The first simultaneous event takes the timeout branch. No reset has occurred before the next edge.'},
        {text:'Search active with the previous reference preserved.',feedback:'The timeout explicitly invalidates the existing reference and leaves search mode.'},
        {text:'Referenced at the earlier edge but with a warning.',feedback:'This processes the lower-priority edge despite the timeout branch.'},
      ],
      hint:'Apply the transition priority to the first record and then inspect the enabled transitions of the resulting state.',
      solution:[
        {text:'Timeout wins the first update and sends the simulated machine to the latched fault state with invalid reference.'},
        {text:'The later edge lacks the required reset and new search. It cannot alter reference validity in that state.'},
      ],
      check:'A test should also cover a separate reset, a fresh search and an edge without any simultaneous timeout.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A continuous-current drive switches between +16 V and −16 V at 25 kHz. The positive duty is 0.75. Assume that back emf plus resistive drop stays at its cycle mean, 8 V, and that the inductance is 2 mH. Mean current is 1.60 A. Under the straight-ramp approximation, find the peak current.',
      label:'Peak current', unit:'A', value:1.66, abs:0.0005,
      slips:[
        {value:1.72,feedback:'The 0.12 A change is peak to peak. Add half that excursion to the mean.'},
        {value:1.54,feedback:'This is the minimum current during the cycle. The peak is above the mean.'},
      ],
      hint:'First determine the rising-current excursion. Then relate its midpoint to the cycle mean.',
      solution:[
        {text:'Find the positive-state duration and current rise.',math:String.raw`\Delta i=(16-8)(0.75/25\,000)/0.002=0.12\ \mathrm A`},
        {text:'Both linear intervals have the same average of their endpoint currents.',math:String.raw`i_{\max}=1.60+0.12/2=1.66\ \mathrm A`},
      ],
      check:'The negative interval is 10 microseconds with −24 V across the inductance. It exactly reverses the rise.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'At a reversal, an encoder upstream of a reducer reports movement while the output scale appears stationary. Both instruments have finite resolution. Which next experiment can distinguish geometric play from reversible elastic deflection more directly?',
      correct:0,
      options:[
        {text:'Track torque and relative angle over several slow reversals.',feedback:'The slope under load and the reversal interval at low transmitted torque separate the candidate contributions.'},
        {text:'Log only the maximum upstream motor angle on each repetition.',feedback:'A motor-only angle cannot separate deflection under load from motion across a gap.'},
        {text:'Increase input resolution and retain the unsynchronized output record.',feedback:'Improved input resolution alone does not align the two records or measure torque.'},
        {text:'Repeat at several speeds and assign all apparent delay to backlash.',feedback:'Elastic loading, measurement thresholds and timing can all contribute to an apparent delay.'},
      ],
      hint:'Identify a variable that changes the elastic part of relative displacement in a predictable way.',
      solution:[
        {text:'With a known elastic stiffness the loaded relative motion includes a torque-dependent term.',math:String.raw`\Delta\theta_e=\tau/k`},
        {text:'Measure both angles and torque together through several slow reversals. Look for a near-zero-torque interval followed by a reproducible loaded slope, allowing for friction and resolution.'},
      ],
      check:'A reversal trace is evidence about the combined transmission. It does not identify one defective component by itself.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A rotary teaching table follows a symmetric rest-to-rest triangular velocity profile through 0.72 rad in 0.60 s. Ignore friction. Total reflected inertia is 0.045 kg·m² and motor torque constant is 0.09 N·m/A with direct drive. Find the required current magnitude on either constant-acceleration segment, ignoring switching transients.',
      label:'Current magnitude', unit:'A', value:4, abs:0.005,
      slips:[
        {value:2,feedback:'The move includes both acceleration and deceleration. The acceleration ramp lasts only half the total time.'},
        {value:0.36,feedback:'This is required torque in N·m. Divide by the torque constant for current.'},
      ],
      hint:'Use the triangle area to recover peak speed and divide by the half-duration to obtain acceleration.',
      solution:[
        {text:'Find the kinematic demand.',math:String.raw`\omega_p=2(0.72)/0.60=2.4\ \mathrm{rad/s},\quad |\alpha|=2.4/0.30=8\ \mathrm{rad/s^2}`},
        {text:'Map torque to current.',math:String.raw`|i|=J|\alpha|/k_t=0.045(8)/0.09=4\ \mathrm A`},
      ],
      check:'Current changes sign at the midpoint. A real inductive drive would need a finite transition around that reversal.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An indexed teaching fixture must hold position for every frame in a five-frame exposure. Hard position uncertainty is ±0.012 mm per frame and the allowable true magnitude is 0.08 mm. Observed signed errors are +0.040, −0.050, +0.067, −0.062 and +0.055 mm. All reference and timing checks pass. Find the smallest signed margin in micrometers, defined as limit minus worst compatible magnitude.',
      label:'Minimum margin', unit:'μm', value:1, abs:0.01,
      slips:[
        {value:13,feedback:'This is the available margin before including measurement uncertainty.'},
        {value:25,feedback:'Subtracting uncertainty from the observed peak would give a favorable estimate. The criterion requires the adverse direction.'},
      ],
      hint:'Form an upper bound on absolute error in each frame before calculating the minimum margin.',
      solution:[
        {text:'For each frame choose the endpoint of its uncertainty interval farthest from zero. An uncertainty can worsen either sign. A requirement on every frame uses the smallest slack, even if the average error is near zero.',math:String.raw`m_i=80-\big(|e_i|+12\big)\quad\text{with all distances in }\mu\mathrm m`},
        {text:'The largest magnitude occurs in frame three.',math:String.raw`e_{\max}=0.067+0.012=0.079\ \mathrm{mm}`},
        {text:'Compute the remaining margin.',math:String.raw`m=1000(0.080-0.079)=+1\ \mu\mathrm m`},
      ],
      check:'The stated criterion passes by one micrometer on this record. The small clearance would not cover an additional unbudgeted error source.',
    }},
  ],
} satisfies Assessment
