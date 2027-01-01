import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Measurements and experimentation · Final B', minutes:160,
  description:'Check a bridge, a temperature probe and a pump against independent evidence. Account for sampling, systematic effects, uncertainty and the experimental unit.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A reaction torque meter measures tangential force at a lever. Its force channel follows V = 0.200 + 0.0040F with volts and newtons. The indication is 1.640 V. A survey shows that the actual perpendicular distance from the axis to the force line is 245 mm, while the nominal arm is 250 mm long. Find torque magnitude about the axis. Neglect all other loads.',
      label:'Torque magnitude', unit:'N·m', value:88.2, abs:0.02,
      slips:[
        {value:90,feedback:'That uses nominal arm length. The surveyed perpendicular distance sets the moment.'},
        {value:100.45,feedback:'Remove the voltage offset before converting indication to force.'},
      ],
      hint:'Invert force calibration and use the measured line of action.',
      solution:[
        {text:'The signal above the zero-force voltage is 1.440 V.',math:String.raw`F=(1.640-0.200)/0.0040=360\ \mathrm N`},
        {text:'The distance normal to the force line sets the effective arm.',math:String.raw`T=360(0.245)=88.2\ \mathrm{N\,m}`},
      ],
      check:'The effective arm is 2% shorter than nominal. The corrected torque is 2% below 90 N·m.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A resistance thermometer in a steady bath reports 41.80 °C at 2.0 mA and 42.70 °C at 4.0 mA. Assume the only bias is self-heating proportional to current squared, with a fixed coefficient and unchanged bath temperature. Estimate bath temperature by extrapolating to zero current.',
      label:'Bath temperature', unit:'°C', value:41.5, abs:0.005,
      slips:[
        {value:40.9,feedback:'That extrapolates linearly in current. Use squared current as the regression coordinate.'},
        {value:41.8,feedback:'The low-current reading still includes a self-heating contribution.'},
      ],
      hint:'Call the low-current bias b. How much bias does the doubled current create?',
      solution:[
        {text:'Doubling current multiplies the stipulated bias by four.',math:String.raw`T+ b=41.80,\quad T+4b=42.70`},
        {text:'Subtract the equations to isolate b, then correct either reading.',math:String.raw`b=0.90/3=0.30\ \mathrm K,\qquad T=41.50^\circ\mathrm C`},
      ],
      check:'The high-current measurement should be 1.20 K above the inferred bath value. A third current could test the assumed square law.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A micrometer certificate gives a reference correction at 20 °C and an expanded uncertainty with coverage factor 2. A team measures a warm aluminum bar at unknown temperature. The target is the length the bar would have at 20 °C with no applied load. Which claim is supported?',
      correct:0,
      options:[
        {text:'The bar’s thermal expansion needs a separate allowance.',feedback:'The instrument comparison does not determine the thermal state of this bar.'},
        {text:'The instrument correction gives the bar’s 20 °C length.',feedback:'A correction to the instrument cannot undo unknown expansion of the workpiece.'},
        {text:'Twice as many readings halve the bar’s thermal correction.',feedback:'Repeated measurements at the same temperature preserve the systematic expansion.'},
        {text:'The stated certificate uncertainty covers this warm-bar result.',feedback:'The certificate applies to its specified calibration conditions. The reported measurand has an additional reference-temperature requirement.'},
      ],
      hint:'Separate the instrument indication from the reference state requested for the workpiece.',
      solution:[
        {text:'For uniform small thermal strain a model of the warm, corrected reading still contains bar temperature.',math:String.raw`L_{\rm warm}\simeq L_{20}[1+\alpha(T-20^\circ\mathrm C)]`},
        {text:'The inverse estimate needs the thermal term. Its uncertainty and any contact deformation enter the use-case budget.',math:String.raw`L_{20}\simeq L_{\rm warm}/[1+\alpha(T-20^\circ\mathrm C)]`},
      ],
      check:'Equilibrating the bar near the reference state and recording temperature reduces dependence on a large thermal correction.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'Two identical pressure channels measure upstream and downstream static pressure. Both share the same unknown additive reference offset b and the same small fractional gain error k. The indications below use true pressures p₁ and p₂. What remains in their difference?',
      math:String.raw`y_j=(1+k)p_j+b`,
      correct:3,
      options:[
        {text:'The offset cancels and the gain error cancels.',feedback:'A common multiplier factors out of a difference and remains on the pressure difference.'},
        {text:'The offset doubles and the gain error doubles.',feedback:'Subtraction eliminates an identical additive contribution.'},
        {text:'The offset remains and the gain error cancels.',feedback:'The common offset enters with opposite algebraic signs.'},
        {text:'The offset cancels and the gain error remains.',feedback:'The multiplier acts on the entire pressure difference.'},
      ],
      hint:'Subtract the two actual measurement equations before assigning uncertainty components.',
      solution:[
        {text:'Form the difference using the same b and k in both terms.',math:String.raw`y_1-y_2=(1+k)p_1+b-(1+k)p_2-b`},
        {text:'Collect terms proportional to the true difference.',math:String.raw`\Delta y=(1+k)(p_1-p_2)`},
      ],
      check:'A zero-difference check can detect unmatched offsets but cannot establish the shared scale factor.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An encoder has 500 counted transitions per shaft revolution. The recorder saves the first and last timestamps of 26 consecutive positive transitions. Their difference is 0.0200 s. Assume constant speed and no missed events. Estimate shaft speed.',
      label:'Shaft speed', unit:'rpm', value:150, abs:0.02,
      slips:[
        {value:156,feedback:'There are 25 intervals between the first and the 26th event.'},
        {value:2.5,feedback:'That is the rate in revolutions per second. Convert to revolutions per minute.'},
      ],
      hint:'Count complete transition intervals rather than timestamps.',
      solution:[
        {text:'The endpoints enclose 25 increments of 1/500 revolution.',math:String.raw`\Delta N=25/500=0.050\ \mathrm{rev}`},
        {text:'Convert the elapsed time to minutes before dividing.',math:String.raw`n=0.050(60)/0.0200=150\ \mathrm{rpm}`},
      ],
      check:'At this speed the transition frequency is 1250 Hz. Twenty-five periods occupy 20 ms.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A load sensor has separate calibrations for increasing and decreasing force, as shown in millivolts and kilonewtons. After a sustained unload from 8 kN, it reads 9.80 mV. The force is still decreasing. A recorder used the increasing branch. Find the signed correction to the recorder’s force, defined as the decreasing-branch estimate minus the recorder estimate.',
      math:String.raw`V_{\uparrow}=0.20+2.00F,\qquad V_{\downarrow}=0.44+1.95F`,
      label:'Signed correction', unit:'kN', value:0, abs:0.0002,
      slips:[
        {value:0.12,feedback:'The intercept difference divided by the loading slope has magnitude 0.12 kN. Correcting for that shift alone would give −0.12 kN. The slopes differ too. Invert both curves at 9.80 mV.'},
        {value:4.8,feedback:'This is the force estimate. The requested quantity is the difference between the two estimates.'},
      ],
      hint:'Invert both calibration lines at the same recorded voltage and compare the inferred forces.',
      solution:[
        {text:'Use the unloader’s calibration to recover force from the decreasing sweep.',math:String.raw`F_{\downarrow}=(9.80-0.44)/1.95=4.80\ \mathrm{kN}`},
        {text:'Evaluate the recorder estimate at the same voltage. These calibration lines happen to cross here.',math:String.raw`F_{\uparrow}=(9.80-0.20)/2=4.80\ \mathrm{kN},\qquad C=0\ \mathrm{kN}`},
      ],
      check:'A zero correction at this intersection is compatible with nonzero directional errors at other loads.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A check standard has stable historical mean 20.000 mm and a fixed upper control limit of 20.006 mm. The next check reads 20.008 mm. Production parts have a separate specification of 20.000 ± 0.050 mm. A prespecified rule flags a single check above the historical upper limit. What is the appropriate inference?',
      correct:2,
      options:[
        {text:'Clear the check using the wider production tolerance.',feedback:'The reference series and production parts answer different questions. Use the historical control rule for the standard.'},
        {text:'Reject the lot measured since the previous check.',feedback:'A reference signal warrants investigation. It supplies no exact values for the affected parts.'},
        {text:'Review the product decisions affected by the check result.',feedback:'The observed reference value exceeds its own fixed limit, independent of product limits.'},
        {text:'Recalculate the limit with this reading before testing it.',feedback:'Changing the prespecified limit after seeing the observation invalidates this control decision.'},
      ],
      hint:'Identify what was measured and what population supplied the limit.',
      solution:[
        {text:'Compare the observation with the frozen check limit.',math:String.raw`20.008-20.006=0.002\ \mathrm{mm}>0`},
        {text:'Preserve the result, check the reference and process conditions, and identify product decisions potentially affected by any confirmed change.'},
      ],
      check:'A single signal can occur by chance. The rule triggers investigation without establishing a particular failure mechanism.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Two temperature channels have independent repeat errors with standard uncertainties of 0.20 and 0.15 K. The same additive reference error enters both readings with coefficient +1. It has standard uncertainty 0.60 K and is independent of both repeat errors. Find the expanded uncertainty of the temperature difference for k = 2.',
      label:'Expanded uncertainty', unit:'ΔK', value:0.5, abs:0.001,
      slips:[
        {value:0.25,feedback:'That is standard uncertainty after the shared reference cancels. Apply the specified factor.'},
        {value:2*Math.sqrt(0.20**2+0.15**2+2*0.60**2),feedback:'That treats the two occurrences of the same reference error as independent. Subtract the channel equations first.'},
      ],
      hint:'Give the shared reference a single symbol in both readings.',
      solution:[
        {text:'Write b for the shared reference error. Its 0.60 K standard uncertainty drops out because both channels respond to b in exactly the same way.',math:String.raw`(e_1+b)-(e_2+b)=e_1-e_2`},
        {text:'Independent repeat variances add before applying the expansion factor.',math:String.raw`U=2\sqrt{0.20^2+0.15^2}=0.50\ \mathrm K`},
      ],
      check:'The absolute temperature of either channel is still affected by the reference error even when their difference is protected from it.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A paired comparison of two bearings uses mean loss for each complete housing, with equal weight per housing. Entries below give loss in watts for treatments A and B. The protocol excludes incomplete pairs and records their identifiers for follow-up. Find the mean reduction A − B among complete pairs.',
      math:String.raw`\begin{array}{c|rr} \text{housing}&A&B\\\hline1&41&34\\2&52&48\\3&73&\text{missing}\\4&36&39\\5&58&50\end{array}`,
      label:'Mean paired reduction', unit:'W', value:4, abs:0.01,
      slips:[
        {value:3.2,feedback:'Dividing by five would give the incomplete housing an implicit zero reduction.'},
        {value:5.5,feedback:'Bearing B has 3 W more loss on housing 4, so its signed reduction is negative. Keep the sign.'},
      ],
      hint:'Construct one signed difference for each eligible housing before averaging.',
      solution:[
        {text:'The common identifiers are 1, 2, 4 and 5. Flag housing 3 separately.',math:String.raw`d=(7,\ 4,\ -3,\ 8)\ \mathrm W`},
        {text:'The four complete housings each carry one quarter of the estimate.',math:String.raw`\bar d=(7+4-3+8)/4=4.0\ \mathrm W`},
      ],
      check:'This is the complete-pair estimate. Missingness associated with loss could make it unrepresentative of all housings.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A team checks the efficiency of a pump whose shaft is driven by an electric motor. Hydraulic power and electric input are measured independently. No shaft instrument is present and motor efficiency at this operating point is unknown. Which ratio can the team report directly?',
      correct:1,
      options:[
        {text:'Pump hydraulic power divided by shaft input alone',feedback:'Shaft input is unmeasured. A separate calibrated conversion or shaft measurement would be needed.'},
        {text:'Overall hydraulic power divided by electric input',feedback:'The two available measurements span the complete motor and pump assembly.'},
        {text:'Motor shaft output divided by electric input',feedback:'Electric input is available, but shaft output remains unknown.'},
        {text:'The pump and motor efficiencies separately from their product',feedback:'Many pairs of component efficiencies have the same product.'},
      ],
      hint:'Draw the power path through the motor and pump. Mark the boundaries actually measured.',
      solution:[
        {text:'Shaft power appears once in a numerator and once in a denominator when component efficiencies are multiplied.',math:String.raw`\eta_m\eta_p=\frac{P_s}{P_e}\frac{P_h}{P_s}=\frac{P_h}{P_e}`},
        {text:'Only the product is identified by the two external power measurements. An independent shaft estimate would distinguish component changes.'},
      ],
      check:'For example, a motor and pump can trade losses while the measured overall efficiency stays the same.',
    }},
    {week:'04',task:{
      kind:'number',unitWords:'v1',
      prompt:'A tachometer has a unity-static-gain first-order response. During steady sinusoidal modulation of a positive shaft speed at 5 Hz, its output lags the reference modulation by 30°. There is no transport delay or other filter. Infer the time constant in milliseconds.',
      label:'Time constant', unit:'ms', value:1000*Math.tan(Math.PI/6)/(10*Math.PI), abs:0.015,
      slips:[
        {value:1000*30/(360*5),feedback:'That is the equivalent phase delay at this tone. A first-order pole uses the tangent of the phase angle.'},
        {value:1000*Math.tan(Math.PI/6)/5,feedback:'Convert cycles per second to radians per second in the pole response.'},
      ],
      hint:'Relate the phase to the argument of 1 + iωτ.',
      solution:[
        {text:'For a first-order pole with no pure delay, the output phase is −atan(ωτ).',math:String.raw`\tan30^\circ=2\pi(5)\tau`},
        {text:'Solve in seconds and convert to milliseconds.',math:String.raw`\tau=\frac{\tan30^\circ}{10\pi}=18.38\ \mathrm{ms}`},
      ],
      check:'This pole predicts a gain of cos 30°, about 0.866, which supplies another test of the model.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Two vertical reaction cells 0.60 m apart fully support a platform. After taring, a single downward force acts between the cells. Record the reactions at static equilibrium at each load position. Neglect other loads. Which reduction gives force and distance from the left cell?',
      correct:2,
      options:[
        {text:'Double the higher reading and locate the load over that cell.',feedback:'The more heavily loaded cell can carry less than the full force. Doubling it overestimates an off-center load.'},
        {text:'Use the difference as force and the sum as the moment about the left cell.',feedback:'The difference describes imbalance. A moment requires a distance factor.'},
        {text:'Sum both readings and divide the right reading times 0.60 m by that sum.',feedback:'Vertical equilibrium and moment equilibrium provide independent relations.'},
        {text:'Use the mean reading as force and infer a central load whenever the sum repeats.',feedback:'Equal resultant loads can have different positions and reaction splits.'},
      ],
      hint:'Write two static equilibrium equations, one for force and one for moment.',
      solution:[
        {text:'The two upward reactions balance the applied load.',math:String.raw`F=R_L+R_R`},
        {text:'Take moments about the left cell to recover the location x.',math:String.raw`x=0.60R_R/F`},
      ],
      check:'A centered load gives equal reactions. As the load approaches the right cell, the right reaction approaches the whole force.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A pressure transducer has differential sensitivity 40 μV/kPa. A common-mode tone of 0.60 V RMS couples equally to both leads. At its frequency the measured amplifier CMRR is 90 dB using the amplitude definition. Assume linear operation and no other coupling. What apparent pressure RMS is attributable to the tone?',
      label:'Equivalent pressure RMS', unit:'kPa', value:.6/10**4.5/40e-6, abs:0.0006,
      slips:[
        {value:1.5,feedback:'That uses 80 dB rejection. Convert 90 dB using the voltage ratio definition.'},
        {value:.6/10**9/40e-6,feedback:'The amplitude ratio is ten to the CMRR in dB divided by twenty.'},
      ],
      hint:'Refer the common-mode contribution to a differential input voltage before converting to pressure.',
      solution:[
        {text:'The differential input with the same output has RMS amplitude reduced by the gain ratio.',math:String.raw`V_{\rm eq}=0.60/10^{90/20}=18.974\ \mathrm{\mu V}`},
        {text:'Divide by differential sensitivity expressed in the same voltage unit.',math:String.raw`p_{\rm eq}=18.974/40=0.47434\ \mathrm{kPa}`},
      ],
      check:'A tenfold reduction of common-mode pickup would reduce this apparent pressure tenfold at unchanged frequency.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A differential meter estimates volume flow as Q₁ = C√(Δp/ρ) and a timed mass collection estimates Q₂ = m/(ρt). The same liquid density estimate enters both reductions. If density alone has a relative standard uncertainty of 1.6% and all other inputs are treated as exact, find the relative standard uncertainty in Q₁/Q₂ due to density by first-order propagation.',
      label:'Relative standard uncertainty', unit:'%', value:0.8, abs:0.002,
      slips:[
        {value:0,feedback:'A common parameter cancels only if it enters both estimates with the same exponent.'},
        {value:Math.hypot(.8,1.6),feedback:'That treats the two occurrences of density as independent. Combine their exponents first.'},
      ],
      hint:'Collect powers of the single uncertain density in the ratio.',
      solution:[
        {text:'Let the density estimate move upward by a small fraction. The differential-meter estimate falls by half that fraction and the collection estimate falls by the full fraction. The same error drives both changes, so combine their signed sensitivities first.',math:String.raw`d\ln(Q_1/Q_2)=d\ln Q_1-d\ln Q_2=(-\tfrac12+1)\,d\ln\rho`},
        {text:'The ratio has a positive square-root dependence on the common density.',math:String.raw`\frac{Q_1}{Q_2}=\frac{Ct\sqrt{\Delta p}}{m}\rho^{1/2}`},
        {text:'Its logarithmic sensitivity to density is one half.',math:String.raw`u_r(Q_1/Q_2)=\tfrac12(1.6\%)=0.80\%`},
      ],
      check:'A small density increase lowers both volume estimates, but it lowers the collection estimate faster, so the ratio rises.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A converter takes one uniformly spaced sample at a time, cycling in order through four input channels at 40,000 conversions/s in total. Here a conversion is any one reading on the shared converter. There is no simultaneous hold. Each channel can contain frequencies above its own Nyquist limit. What follows?',
      correct:0,
      options:[
        {text:'The converter advances every 25 μs, revisiting each channel every 100 μs (10 kHz).',feedback:'One conversion occurs every 25 μs, with four conversions per channel revisit.'},
        {text:'The converter revisits each channel every 25 μs (40 kHz) with zero timing skew.',feedback:'The aggregate rate is shared among four channels.'},
        {text:'The converter samples the four channels simultaneously every 100 μs (10 kHz).',feedback:'Sequential conversion without a simultaneous hold assigns distinct times.'},
        {text:'A digital low-pass after sampling recovers the out-of-band tones on each channel.',feedback:'A tone that folds onto a wanted component cannot generally be separated from it by filtering the sampled record.'},
      ],
      hint:'Write the sequence of acquisition times for the first five conversions.',
      solution:[
        {text:'The converter interval follows from the aggregate rate.',math:String.raw`\Delta t=1/40000=25\ \mathrm{\mu s}`},
        {text:'Label the channels A through D. Adjacent conversions are 25 μs apart, while two samples of A are 100 μs apart. The latter interval controls aliasing on A.',math:String.raw`\begin{array}{c|ccccc}\text{channel}&A&B&C&D&A\\t\ (\mu\mathrm s)&0&25&50&75&100\end{array}`},
        {text:'The sequence returns to the first channel after four intervals. The channel Nyquist frequency is 5 kHz.',math:String.raw`f_{s,\rm ch}=1/(4\Delta t)=10000\ \mathrm{Hz}`},
      ],
      check:'An analog anti-alias strategy must account for the slower per-channel rate and the timing offsets between channels.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A repeated comparison yields three independent groups of readings at three different reference lengths. Within-group sample standard deviations are 2, 4 and 3 μm from groups of sizes 4, 6 and 3 respectively. Assume a common within-group variance. Estimate the pooled repeat standard deviation, excluding differences between group means.',
      label:'Pooled standard deviation', unit:'μm', value:Math.sqrt(11), abs:0.003,
      slips:[
        {value:3,feedback:'Averaging standard deviations gives equal weight to different precision estimates and skips the variance calculation.'},
        {value:Math.sqrt(29/3),feedback:'The groups have different degrees of freedom. Weight each sample variance by its own count minus one.'},
      ],
      hint:'Recover residual sums of squares from sample standard deviations.',
      solution:[
        {text:'Each group used one fitted mean. Its residual sum of squares is (n − 1)s².',math:String.raw`SS_e=3(2^2)+5(4^2)+2(3^2)=110\ \mathrm{\mu m^2}`},
        {text:'Divide by the ten residual degrees of freedom and take a square root.',math:String.raw`s_{\rm pool}=\sqrt{110/(3+5+2)}=3.317\ \mathrm{\mu m}`},
      ],
      check:'The pooled estimate lies between 2 and 4 μm and gives the most weight to the largest group.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A real signal consists only of a constant offset and a pure alternating sequence (+A, −A, +A, −A, …), recorded with an even sample count and a rectangular window. In converting its two-sided DFT power to a one-sided representation, how should its two occupied bins be handled?',
      correct:3,
      options:[
        {text:'Double DC power and retain Nyquist power.',feedback:'The DC bin has no distinct negative-frequency partner.'},
        {text:'Retain DC power and double Nyquist power.',feedback:'For even sample count the Nyquist index and its negative identify the same bin.'},
        {text:'Double DC power and double Nyquist power.',feedback:'These two special bins already represent all their own power.'},
        {text:'Retain DC power and retain Nyquist power.',feedback:'Doubling either endpoint would increase the integrated energy above the original mean square.'},
      ],
      hint:'In a DFT of length N, compare each occupied index k to (N − k) modulo N.',
      solution:[
        {text:'The offset occupies k = 0 and the alternating sequence occupies k = N/2.',math:String.raw`(-0)\bmod N=0,\qquad (-N/2)\bmod N=N/2`},
        {text:'Neither endpoint has a second distinct conjugate bin to fold in. For offset B the time-domain mean square checks the normalization.',math:String.raw`\overline{x^2}=B^2+A^2`},
      ],
      check:'Positive-frequency bins strictly between these two endpoints would have separate partners and would be doubled in one-sided power.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A contact sensor reads 76 °C at steady state. Its conductance to the measured surface is 0.15 W/K, and its conductance to surroundings at 22 °C is 0.025 W/K. The sensing element dissipates 0.30 W internally. Assume those are the only heat paths and conductances are constant. Infer the surface temperature.',
      label:'Surface temperature', unit:'°C', value:83, abs:0.02,
      slips:[
        {value:85,feedback:'That ignores internal dissipation. Some heat escaping to the surroundings comes from the sensor itself.'},
        {value:87,feedback:'The internal heat contribution reduces the heat needed from the surface. Check its sign in the element balance.'},
      ],
      hint:'Apply the first law to the element, counting internal electrical heating as an input.',
      solution:[
        {text:'Heat leakage to ambient is 1.35 W. Electrical dissipation supplies 0.30 W of it.',math:String.raw`0.15(T_s-76)+0.30=0.025(76-22)`},
        {text:'The surface supplies the remaining 1.05 W.',math:String.raw`T_s=76+1.05/0.15=83^\circ\mathrm C`},
      ],
      check:'The inferred surface is warmer than the element because ambient losses exceed self-heating in this case.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A displacement probe reports a 0.40 mm peak-to-peak sinusoid at 35 Hz along its sensitive axis. Its sensitivity axis lies 30° from the true straight-line motion. Take the probe to measure only the projection, with flat response. What RMS acceleration should a correctly aligned accelerometer report for this harmonic alone?',
      label:'Aligned RMS acceleration', unit:'m/s²', value:(70*Math.PI)**2*.00020/(Math.SQRT2*Math.cos(Math.PI/6)), abs:0.006,
      slips:[
        {value:(70*Math.PI)**2*.00020/Math.SQRT2,feedback:'That corresponds to the measured projection. The aligned amplitude is larger.'},
        {value:(70*Math.PI)**2*.00040/(Math.SQRT2*Math.cos(Math.PI/6)),feedback:'The reported range is peak-to-peak, twice the peak amplitude.'},
      ],
      hint:'Recover the true peak displacement along motion before converting to an acceleration RMS.',
      solution:[
        {text:'The projected peak is 0.20 mm. Undo the cosine projection and convert millimeters to meters.',math:String.raw`X=0.00020/\cos30^\circ`},
        {text:'For a harmonic x = X sin(ωt), differentiating twice introduces a minus sign and two factors of angular frequency. The sign reverses phase and disappears on squaring for RMS. Use radians per second for ω.',math:String.raw`\ddot x=-\omega^2 X\sin(\omega t),\qquad \omega=2\pi f`},
        {text:'Twice differentiate the sinusoid and divide the peak by √2.',math:String.raw`a_{\rm rms}=(2\pi\cdot35)^2X/\sqrt2=7.897\ \mathrm{m/s^2}`},
      ],
      check:'An aligned sensor sees more acceleration than a sensor along the original displacement probe axis.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A pump duty contains two steady plateaus. For 30 s hydraulic output is 1.20 kW and shaft input is 1.80 kW. For 90 s hydraulic output is 0.45 kW and shaft input is 0.90 kW. Transitions add negligible energy. The specified duty efficiency is total hydraulic energy divided by total shaft energy. Report the result as a percentage.',
      label:'Duty efficiency', unit:'%', value:100*76.5/135, abs:0.006,
      slips:[
        {value:100*(2/3+.5)/2,feedback:'An equally weighted mean of efficiencies ignores different powers and durations.'},
        {value:100*(30*2/3+90*.5)/120,feedback:'Time weighting alone omits the difference in shaft power between plateaus.'},
      ],
      hint:'Integrate the two power records separately before taking their ratio.',
      solution:[
        {text:'The hydraulic energies add, as do the shaft energies.',math:String.raw`E_h=30(1.20)+90(0.45)=76.5\ \mathrm{kJ},\quad E_s=30(1.80)+90(0.90)=135\ \mathrm{kJ}`},
        {text:'The ratio of energies weights each plateau efficiency by its share of shaft energy.',math:'\\eta_{\\rm duty}=\\frac{76.5}{135}\\approx56.667\\%'},
      ],
      check:'The lower-efficiency plateau contributes 60% of the input energy. The duty result is closer to 50% than to 66.7%.',
    }},
  ],
} satisfies Assessment
