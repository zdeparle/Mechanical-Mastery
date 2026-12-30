import {discrete,reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Measurements and experimentation · Final A', minutes:160,
  description:'Reduce strain, temperature, pressure and motion records. Separate uncontrolled variation from repeatability and test a hydraulic performance claim.',
  questions:[
    {week:'08',task:reported({
      kind:'number',
      prompt:'A quarter bridge is excited at 5.000 V between its top rail and ground. The top left arm has resistance R(1 + 2ε) and the other three arms have resistance R. With no loading or offset, the right midpoint minus the left midpoint is +2.000 mV. Recover signed strain ε in microstrain using the exact divider equations. Keep both midpoint voltages unrounded until you invert the divider.',
      label:'Gauge strain', unit:'με', value:1e6*.0008/(1-.0008), abs:0.05,
      slips:[
        {value:-1e6*.0008/(1-.0008),feedback:'An increase in the upper-left resistance lowers the left midpoint. Check the right-minus-left polarity.'},
        {value:800,feedback:'The small-strain approximation drops a term that matters at this requested precision. Invert the exact divider.'},
      ],
      hint:'Express each midpoint voltage as a fraction of excitation. Use the unstrained lower resistance in the left numerator.',
      solution:[
        {text:'The right midpoint is fixed at half the excitation. The left midpoint is the voltage across the lower resistor.',math:String.raw`e=V_o/V_s=\frac12-\frac{1}{2+2\epsilon}=0.0004`},
        {text:'For positive strain the upper left resistance increases, pulling its midpoint down. The measured right-minus-left output must then be positive. Cross-multiply the divider equation before approximating any denominator.',math:String.raw`e=\frac{\epsilon}{2(1+\epsilon)}\quad\Longrightarrow\quad 2e=(1-2e)\epsilon`},
        {text:'Rearrange before rounding.',math:'\\epsilon=\\frac{2e}{1-2e}\\approx0.0008006405\\approx800.6\\ \\mathrm{\\mu\\varepsilon}'},
      ],
      check:'The exact strain is slightly larger than the linearized reading because the changed resistance also changes bridge current.',
    },'length ratio')},
    {week:'09',task:{
      kind:'choice',
      prompt:'A four-wire thermometer in a stable bath reads 100.20 Ω at 1.00 mA and 101.80 Ω at 3.00 mA after settling. Model the resistance as R₀ + bI² throughout this range and down to zero current. Ideal voltage leads contact the element directly. What is the zero-current limit R₀, and which voltage drop is excluded from the resistance reading?',
      correct:1,
      options:[
        {text:'99.40 Ω, excluding the current-lead drop',feedback:'This extrapolates linearly in current. The specified linear variable is current squared.'},
        {text:'100.00 Ω, excluding the current-lead drop',feedback:'Extrapolation in squared current removes the heating effect. The voltage contacts sense the element alone.'},
        {text:'100.20 Ω, excluding the current-lead drop',feedback:'The lowest current still warms the element. Use the two points to infer a zero-current limit.'},
        {text:'100.00 Ω, excluding the drop across the element',feedback:'The extrapolation is correct. Ideal sense leads measure the element drop itself and bypass the drops along the current leads.'},
      ],
      hint:'Use squared current as the horizontal coordinate. Identify the two points along the circuit where the voltage is actually sensed.',
      solution:[
        {text:'Measure current in mA. The squared-current interval is 8 mA², which fixes the heating coefficient.',math:String.raw`b=\frac{101.80-100.20}{3^2-1^2}=0.20\ \Omega/\mathrm{mA}^2`},
        {text:'Extrapolate to zero excitation. The potential contacts lie inside the current leads, so the current-lead drop is outside the sensed voltage.',math:String.raw`R_0=100.20-0.20(1)^2=100.00\ \Omega`},
      ],
      check:'At 3 mA the fitted rise is 1.80 Ω, nine times the rise at 1 mA. This is a model extrapolation, since zero current supplies no direct voltage-to-current reading.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A collection vessel gains 24.96 kg of liquid over 20.00 s. Liquid density is 998.4 kg/m³. A flowmeter indicates 78.0 L/min throughout. Neglect leakage, evaporation and instrument uncertainty for this comparison. Find the signed relative indication error in percent, using the collection-derived rate as the reference.',
      label:'Indication error', unit:'%', value:4, abs:0.01,
      slips:[
        {value:-4,feedback:'Use indicated minus reference. A high indication has positive error.'},
        {value:3/78*100,feedback:'Use the independently collected flow as the denominator.'},
      ],
      hint:'Convert the collected mass to the same volume-flow units as the indicated value.',
      solution:[
        {text:'The collection rate is 1.248 kg/s. Density converts mass to volume.',math:String.raw`Q_{\rm ref}=\frac{24.96}{998.4(20.00)}60000=75.0\ \mathrm{L/min}`},
        {text:'Divide the signed excess by that reference.',math:'e=\\frac{78.0-75.0}{75.0}=+0.040=+4.0\\%'},
      ],
      check:'Dividing this steady indication by 1.04 returns the collection result. One point does not establish a correction at every flow.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An encoder gives 360 electrical cycles per motor revolution. The counter uses every edge on both quadrature channels. A 5:1 reduction gives one screw revolution per five motor revolutions. Screw lead is 8.0 mm/rev. During a 0.12 s gate there are 990 positive edge events and 180 negative events. Assume ideal transmission with no lost motion. Find signed mean carriage velocity, positive for net positive count.',
      label:'Mean velocity', unit:'mm/s', value:7.5, abs:0.01,
      slips:[
        {value:30,feedback:'Counting all four quadrature edges gives four times the cycles per revolution.'},
        {value:1170*8/(4*360*5*.12),feedback:'That gives mean travel speed. For signed velocity a reversal subtracts from displacement.'},
      ],
      hint:'Use net count for displacement and total elapsed time for the average.',
      solution:[
        {text:'A screw revolution requires 5(4)(360) = 7200 counted edges.',math:String.raw`\Delta x=(990-180)\frac{8.0}{7200}=0.90\ \mathrm{mm}`},
        {text:'Divide net travel by the full gate interval.',math:String.raw`\bar v=0.90/0.12=7.50\ \mathrm{mm/s}`},
      ],
      check:'The total path is longer than the net displacement because both edge directions occurred.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'An acceptance report specifies horizontal radial vibration velocity RMS over 10–500 Hz at the outboard bearing. All candidate readings come from the same warmed-up machine at the same fixed speed. Which record can be compared directly?',
      correct:3,
      options:[
        {text:'Horizontal radial peak velocity at the outboard bearing over 10–500 Hz, crest factor unknown.',feedback:'A conversion from peak to RMS requires waveform information.'},
        {text:'Horizontal radial velocity RMS at the inboard housing over 10–500 Hz.',feedback:'Changing the measurement point can change the modal response.'},
        {text:'Horizontal radial acceleration RMS at the outboard bearing without filtering.',feedback:'Velocity requires frequency-dependent integration and restriction to the specified band.'},
        {text:'Horizontal radial velocity RMS at the outboard bearing over 10–500 Hz.',feedback:'The point, direction, measured quantity and reduction all match.'},
      ],
      hint:'Check point, direction, operating condition and signal processing against the stated measurand.',
      solution:[
        {text:'The specification identifies a particular motion component under a particular machine condition. A different location or orientation changes the quantity.'},
        {text:'Apply the stated band selection before the energy average over the test duration T.',math:String.raw`v_{\rm rms}=\sqrt{T^{-1}\int_0^T v_{10\text{–}500}^2(t)\,dt}`},
      ],
      check:'With two different spectral distributions the same broadband acceleration RMS can correspond to different in-band velocity RMS.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A crossed study has 6 parts, 3 operators and 2 independent repetitions in each part–operator cell. Use the supplied balanced random-effects model with all variance components nonnegative. The operator mean square is 26 μm², the interaction mean square is 8 μm² and the residual mean square is 2 μm². Estimate the standard deviation attributable to the operator main effect alone.',
      math:String.raw`E[MS_O]=\sigma_e^2+r\sigma_{PO}^2+pr\sigma_O^2,\qquad E[MS_{PO}]=\sigma_e^2+r\sigma_{PO}^2`,
      label:'Operator standard deviation', unit:'μm', value:Math.sqrt(1.5), abs:0.002,
      slips:[
        {value:1.5,feedback:'That is the variance component in square micrometers. Report its square root.'},
        {value:Math.sqrt(2),feedback:'Subtract the interaction mean square, which already contains repeat variation.'},
      ],
      hint:'Find the mean-square difference that isolates the operator term.',
      solution:[
        {text:'The residual and interaction contributions occur with identical coefficients in both expected mean squares. Subtract the interaction mean square so those contributions cancel. Subtracting the residual alone would leave interaction in the estimate.',math:String.raw`E[MS_O-MS_{PO}]=pr\sigma_O^2`},
        {text:'With p = 6 parts and r = 2 repetitions, the difference estimates 12 times the operator variance.',math:String.raw`\widehat\sigma_O^2=(26-8)/(6\cdot2)=1.50\ \mathrm{\mu m^2}`},
        {text:'Report the component in length units.',math:String.raw`\widehat\sigma_O=1.225\ \mathrm{\mu m}`},
      ],
      check:'Reconstructing the operator mean square gives 8 + 12(1.50) = 26 μm². The estimated operator effect excludes interaction and repeat scatter.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A pressure transmitter originally followed I = 4 + 0.080p, with current in mA and gauge pressure in kPa. An independent reference check now gives 4.20 mA at zero gauge and 19.80 mA at 200 kPa gauge. Assume the new calibration is affine over the range. Find corrected gauge pressure when the measured current is 15.90 mA.',
      label:'Gauge pressure', unit:'kPa', value:150, abs:0.03,
      slips:[
        {value:148.75,feedback:'That uses the old calibration. Both the observed zero and span changed.'},
        {value:146.25,feedback:'Subtracting the new zero alone still leaves the old sensitivity.'},
      ],
      hint:'Update both calibration coefficients before inverting the latest reading.',
      solution:[
        {text:'Take the change across the two reference points to remove the new offset.',math:String.raw`m=(19.80-4.20)/200=0.0780\ \mathrm{mA/kPa}`},
        {text:'Subtract the updated zero and divide by the updated slope.',math:String.raw`p=(15.90-4.20)/0.0780=150\ \mathrm{kPa}`},
      ],
      check:'The observed current is three quarters of the way from the new lower endpoint to the upper endpoint.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'Five independently built gearboxes are tested in randomized oil order with temperature restored between runs. Stabilized losses for oil A on boxes 1 through 5 are 14, 18, 22, 26 and 30 W. For oil B they are 13, 20, 20 and 23 W on boxes 1 through 4. The last B run is missing. Each reported loss averages 6000 samples. For complete pairs only, what is the mean B minus A and how many independent differences support it?',
      correct:0,
      options:[
        {text:'−1.00 W from four differences',feedback:'The four matched boxes contribute changes totaling −4 W. The unmatched A run cannot supply a fifth change.'},
        {text:'−3.00 W from four differences',feedback:'Subtracting the mean of all five A runs includes the unmatched 30 W. The two means must describe the same boxes.'},
        {text:'−0.80 W from five differences',feedback:'Dividing the observed sum by five effectively inserts an unobserved zero change for box 5.'},
        {text:'−1.00 W from 24 000 differences',feedback:'The mean is right. Samples within each run refine its average, but they do not produce independently built gearboxes.'},
      ],
      hint:'Keep gearbox identity when subtracting. A complete difference needs a measured loss under each oil on the same hardware.',
      solution:[
        {text:'Boxes 1 through 4 have both readings. Compute one signed change per independent box.',math:String.raw`d=(-1,\ 2,\ -2,\ -3)\ \mathrm W`},
        {text:'The specified target weights those four observations equally.',math:String.raw`\bar d=\frac{-1+2-2-3}{4}=-1.00\ \mathrm W`},
      ],
      check:'On the matched boxes, A averages 20 W and B averages 19 W. A claim about all five boxes would need more evidence about the missing B run.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A torque measurement is the product of tangential force and arm length. Their relative standard uncertainties are 1.5% and 0.50%, with correlation −0.60 between the signed input errors. At 80 N·m indicated torque, estimate absolute standard uncertainty by first-order propagation. No other terms apply.',
      label:'Torque standard uncertainty', unit:'N·m', value:80*Math.sqrt(.015**2+.005**2-2*.6*.015*.005), abs:0.002,
      slips:[
        {value:80*Math.hypot(.015,.005),feedback:'The input errors have nonzero covariance. Retain its sign.'},
        {value:1.6,feedback:'That adds both magnitudes as if perfectly positively correlated. The measured correlation is negative.'},
      ],
      hint:'Write the fractional perturbation of a product and take its variance.',
      solution:[
        {text:'The product has unit relative sensitivities to both factors.',math:String.raw`(u_T/T)^2=0.015^2+0.005^2+2(-0.60)(0.015)(0.005)=0.00016`},
        {text:'Multiply the relative standard uncertainty by the measured torque.',math:String.raw`u_T=80\sqrt{0.00016}=1.012\ \mathrm{N\,m}`},
      ],
      check:'The result lies between the perfectly anticorrelated limit of 0.80 N·m and the independent-input value of 1.265 N·m.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'Three independent reference sets A, B and C cover a pump’s flow range under the intended operating conditions. A team fits several calibration curves on A, selects the polynomial degree with the smallest error on B and freezes that fitted curve. C is still sealed. Which records can now give an independent test of the selected curve’s prediction error?',
      correct:2,
      options:[
        {text:'B alone, because its data never entered the coefficient fit',feedback:'Choosing the degree is part of building the predictor. B influenced the selection even though it supplied no coefficients.'},
        {text:'B and C pooled, because both are separate from A',feedback:'Pooling would mix observations used to select the curve with fresh evidence. Only one set was withheld from every design decision.'},
        {text:'C alone, provided the curve stays frozen for this test',feedback:'C influenced neither the coefficients nor the degree. Test the selected curve there before making further changes.'},
        {text:'A and C pooled, because the degree was selected on B',feedback:'The retained coefficients were fitted on A. Evaluating them again on A is a fit check, even after selection on B.'},
      ],
      hint:'Trace both coefficient fitting and model selection. Which set could have changed neither one?',
      solution:[
        {text:'A determines coefficients for every candidate. B determines which candidate survives. Both sets therefore influence the final prediction rule.'},
        {text:'Evaluate that fixed rule against the unseen references in C. If the team retunes after seeing C, a subsequent test of the revised rule needs another independent set.'},
      ],
      check:'Imagine replacing B with new measurements. The winning degree might change. Replacing sealed C cannot change the winner, only the evidence about its performance.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A first-order sensor with time constant 0.15 s follows a linear temperature ramp of +4.0 K/s starting from equilibrium at t = 0. Its model is given below. At t = 0.30 s find the signed indication error y − T. Assume no transport delay or static bias.',
      math:String.raw`0.15\dot y+y=T(t),\quad T(t)=T_0+4t`,
      label:'Temperature error', unit:'ΔK', value:-.6*(1-Math.exp(-2)), abs:0.0006,
      slips:[
        {value:-0.6,feedback:'That is the long-ramp limit. The transient still contributes at two time constants.'},
        {value:.6*(1-Math.exp(-2)),feedback:'The output lags a rising input, so indication minus actual is negative.'},
      ],
      hint:'Derive a first-order equation for the error by substituting y = T + e.',
      solution:[
        {text:'Define e = y − T. Then y = T + e and the indication slope is the true ramp slope plus the error slope. Insert both into the sensor law. The ramp terms in T cancel but its slope leaves a forcing term.',math:String.raw`\tau(\dot T+\dot e)+T+e=T,\qquad \dot T=4\ \mathrm{K/s}`},
        {text:'The ramp derivative is constant, so the error sees a constant forcing and starts at zero.',math:String.raw`\tau\dot e+e=-4\tau,\qquad e(0)=0`},
        {text:'Evaluate the step response of the error at two time constants.',math:String.raw`e=-4(0.15)(1-e^{-2})=-0.5188\ \mathrm K`},
      ],
      check:'The error starts at zero and approaches −0.60 K monotonically for an indefinitely continuing ramp.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Two strain grids at +45° and −45° to a shaft axis share a common strain e. A positive engineering shear γ extends the +45° grid. With zero offsets, the +45° readout gives +600 μV at +2 μV per microstrain and the −45° readout gives −240 μV at −4 μV per microstrain. What signed engineering shear follows?',
      math:'\\varepsilon_{+45}=e+\\gamma/2,\\qquad\\varepsilon_{-45}=e-\\gamma/2',
      options:[
        {text:'+120 με.', feedback:'Half the difference is the shear contribution to one grid. The requested engineering shear is twice that contribution.'},
        {text:'+180 με.', feedback:'Averaging the calibrated grids extracts the common normal strain. The shear terms cancel in this average.'},
        {text:'+360 με.', feedback:'The negative channel voltage is divided by a negative sensitivity. Its grid strain is positive, so subtracting that strain reduces the result.'},
        {text:'+240 με.', feedback:'The two calibrated strains are +300 and +60 microstrain. Subtraction cancels the shared term and retains the full signed shear.'},
      ],
      correct:3,
      hint:'Apply each channel’s signed calibration separately. Then select the combination of strains that removes e.',
      solution:[
        {text:'Invert each voltage response. The second channel has negative gain, so both grids are extended.', math:'\\varepsilon_{+45}=600/2=300\\ \\mathrm{\\mu\\varepsilon},\\qquad\\varepsilon_{-45}=(-240)/(-4)=60\\ \\mathrm{\\mu\\varepsilon}'},
        {text:'The two common terms cancel on subtraction. The opposite half-shear terms add.', math:'\\gamma=\\varepsilon_{+45}-\\varepsilon_{-45}=+240\\ \\mathrm{\\mu\\varepsilon}'},
      ],
      check:'The common strain is 180 με. Adding and subtracting 120 με and restoring the signed gains reproduces both voltage readings.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A passive sensor is modeled as an ideal source in series with 4.0 kΩ. The acquisition input is a parallel combination of 16 kΩ and cable capacitance C. Take the source resistance as frequency independent. A sweep finds a pole frequency of 2.00 kHz measured relative to the loaded DC gain. Find C in nanofarads.',
      label:'Cable capacitance', unit:'nF', value:1e9/(2*Math.PI*2000*3200), abs:0.015,
      slips:[
        {value:1e9/(2*Math.PI*2000*4000),feedback:'The meter input resistance acts in parallel with the sensor resistance when the source is set to zero.'},
        {value:1e9/(2*Math.PI*2000*20000),feedback:'The two resistors connect to ground from the capacitor node after the ideal source is set to zero.'},
      ],
      hint:'Determine the resistance seen by the capacitance with the ideal voltage source shorted.',
      solution:[
        {text:'To find the time constant, hold the ideal voltage source at zero and look back from the capacitor terminals. The source resistor now leads to ground, as does the acquisition resistor. Their conductances add.',math:String.raw`\tau=R_{\rm th}C,\qquad R_{\rm th}^{-1}=R_s^{-1}+R_{\rm in}^{-1}`},
        {text:'Both resistors terminate at the reference node for the natural response.',math:String.raw`R_{\rm th}=4000\parallel16000=3200\ \Omega`},
        {text:'Use the measured pole relative to loaded DC gain.',math:String.raw`C=1/(2\pi f_c R_{\rm th})=24.868\ \mathrm{nF}`},
      ],
      check:'The loaded DC gain is 0.8. At the pole the absolute voltage gain is 0.8/√2, below the unloaded source level.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A thermocouple obeys the supplied calibration relative to a zero-degree reference. A voltmeter reads +3.750 mV between the hot and reference junctions. The reference junction is independently measured at 20.0 °C. Find hot junction temperature on the interval 0 to 200 °C. Assume homogeneous wires and negligible loading.',
      math:String.raw`E(T)=0.040T+0.00010T^2\quad(\mathrm{mV}),\qquad V=E(T_h)-E(T_r)`,
      label:'Hot junction temperature', unit:'°C', value:(-.04+Math.sqrt(.04**2+.0004*4.59))/.0002, abs:0.01,
      slips:[
        {value:(-.04+Math.sqrt(.04**2+.0004*3.75))/.0002,feedback:'That assumes a zero-degree reference. Include E(20).'},
        {value:20+(-.04+Math.sqrt(.04**2+.0004*3.75))/.0002,feedback:'Add the reference contribution in voltage first. Nonlinearity prevents direct addition of temperatures.'},
      ],
      hint:'Compensate the reference junction in the electrical domain before using the inverse calibration.',
      solution:[
        {text:'At 20 °C the reference produces 0.840 mV. Add that to the differential reading.',math:String.raw`E(T_h)=3.750+0.840=4.590\ \mathrm{mV}`},
        {text:'The reference correction belongs in millivolts. Converting 3.750 mV to a temperature and then adding 20 °C would require constant sensitivity. Here the sensitivity increases with temperature.',math:String.raw`\frac{dE}{dT}=0.040+0.00020T\quad\text{in mV per }{}^\circ\mathrm C`},
        {text:'Take the positive root of the calibration quadratic. The slope stays positive over the stated interval.',math:String.raw`T_h=\frac{-0.040+\sqrt{0.040^2+4(0.00010)(4.590)}}{0.00020}=93.087^\circ\mathrm C`},
      ],
      check:'At 93.087 °C the calibration gives about 4.590 mV relative to zero. Subtracting 0.840 mV for the reference junction recovers the observed 3.750 mV.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'An ideal 16-bit digitizer samples a 1.0 kHz analog tone at exactly 1.0 kHz on a clock locked to the tone. No analog filter is present. What does the finite digital sequence establish about tone amplitude if start phase and any DC offset are unknown?',
      correct:1,
      options:[
        {text:'More samples on the same clock reveal the peak amplitude.',feedback:'Every sample has the same phase. Waiting longer under this lock leaves the phase coverage unchanged.'},
        {text:'The constant readings are compatible with different amplitudes.',feedback:'A constant sequence can arise from many tone amplitudes, phases and offsets.'},
        {text:'The constant reading gives the RMS of the alternating tone.',feedback:'The value depends on phase and offset. RMS requires waveform information.'},
        {text:'A finer converter resolves the missing phase of the tone.',feedback:'Improved vertical resolution supplies no additional sample phases.'},
      ],
      hint:'Substitute t = n/f into a sinusoid of frequency f plus an unknown offset.',
      solution:[
        {text:'At each sample, phase advances by an integer number of turns.',math:String.raw`x[n]=B+A\cos(2\pi n+\phi)=B+A\cos\phi`},
        {text:'All samples constrain the same scalar combination. Distinct choices of amplitude and phase can satisfy that single equation.',math:String.raw`x[n+1]-x[n]=0`},
      ],
      check:'A phase sweep or a suitably faster acquisition with anti-alias protection can supply the missing waveform information.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'An incompressible liquid of density 800 kg/m³ passes a horizontal differential flow element. Its larger and smaller sections have diameters 40 and 24 mm. The pressure difference is 18 kPa. Use the stated discharge coefficient 0.96 and relation. Find volume flow in L/s.',
      math:String.raw`Q=C_d\frac{\pi d^2}{4}\sqrt{\frac{2\Delta p}{\rho(1-\beta^4)}},\quad \beta=d/D`,
      label:'Volume flow', unit:'L/s', value:.96*Math.PI*.024**2/4*Math.sqrt(45/(1-.6**4))*1000, abs:0.002,
      slips:[
        {value:.96*Math.PI*.024**2/4*Math.sqrt(45)*1000,feedback:'Upstream speed is nonzero. Keep the finite inlet correction.'},
        {value:Math.PI*.024**2/4*Math.sqrt(45/(1-.6**4))*1000,feedback:'That is the ideal estimate. The supplied flow coefficient reduces it.'},
      ],
      hint:'Use the small diameter to calculate area and the diameter ratio to correct for inlet speed.',
      solution:[
        {text:'The area ratio is 0.36 and its square is 0.1296. Convert the differential pressure to pascals.',math:String.raw`A_t=\pi(0.024)^2/4,\quad 2\Delta p/\rho=45\ \mathrm{m^2/s^2}`},
        {text:'Apply the coefficient to the ideal flow and express volume in liters.',math:String.raw`Q=1000(0.96)A_t\sqrt{45/(1-0.1296)}=3.123\ \mathrm{L/s}`},
      ],
      check:'The corrected rate is 96% of the ideal prediction at this pressure difference.',
    }},
    {week:'07',task:discrete({
      kind:'number',
      prompt:'A steady vibration spectrum is computed from an acceleration signal sampled at 2500 Hz. A particular window has a supplied first-null to first-null main-lobe width of 4fs/N. A prespecified requirement calls for this width to be no more than 2.5 Hz. Find the minimum number of original acquired samples. Appended zeros do not count.',
      label:'Samples', unit:'', value:4000, abs:0.01,
      slips:[
        {value:1000,feedback:'That number gives a bin spacing of 2.5 Hz. The stated lobe occupies four such spacings.'},
        {value:2000,feedback:'That would meet a one-sided half-width criterion. The specified limit covers both first nulls.'},
      ],
      hint:'Solve the width inequality using the number of actual observations.',
      solution:[
        {text:'The lobe width decreases monotonically with record length at fixed sample rate.',math:String.raw`4(2500)/N\le 2.5`},
        {text:'The lower limit is already an integer.',math:String.raw`N_{\min}=\left\lceil4(2500)/2.5\right\rceil=4000`},
      ],
      check:'The effective record duration is 1.6 s and the grid spacing is 0.625 Hz. Four bins span exactly 2.5 Hz.',
    },{count:['sample','samples']})},
    {week:'11',task:{
      kind:'choice',
      prompt:'A housing sensor measures displacement at the same point and along the same positive axis as an accelerometer. Both have calibrated flat responses at a dominant frequency f. After removing DC and synchronizing clocks, which relationship applies to this harmonic?',
      correct:0,
      options:[
        {text:'Acceleration has (2πf)² times the displacement amplitude and opposite phase.',feedback:'Two time derivatives introduce the negative square of angular frequency.'},
        {text:'Acceleration has 2πf times the displacement amplitude and a quarter-cycle shift.',feedback:'That compares velocity to displacement.'},
        {text:'The shared rigid surface gives equal displacement and acceleration amplitudes.',feedback:'The common point has related but dimensionally distinct displacement and acceleration.'},
        {text:'Acceleration has f² times the displacement amplitude and matching phase.',feedback:'The second derivative contributes a minus sign and angular frequency includes 2π.'},
      ],
      hint:'Differentiate a sinusoidal displacement twice using the same positive axis.',
      solution:[
        {text:'Let x denote displacement of the shared point.',math:String.raw`x=A\cos(2\pi f t+\phi)`},
        {text:'The corresponding acceleration follows directly.',math:String.raw`a=-(2\pi f)^2 A\cos(2\pi f t+\phi)`},
      ],
      check:'The same amplitude ratio applies to RMS values if both channels use RMS for the same harmonic.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'An experiment pairs an existing seal and a modified seal on each independent test stand. Loss reductions in watts, defined as existing minus modified, are 8, 11, 13, 9 and 14. Treat differences as independent normal observations. The specified lower bound is the sample mean minus 2.132 sample standard errors. Find the lower bound.',
      label:'Lower bound', unit:'W', value:11-2.132*Math.sqrt(26/20), abs:0.006,
      slips:[
        {value:11-2.132*Math.sqrt(26/4),feedback:'Use the standard error of the mean rather than the spread of single differences.'},
        {value:11-2.132*Math.sqrt(26/25),feedback:'Estimate sample variance using four degrees of freedom.'},
      ],
      hint:'Keep the test stand as the independent unit. Find the sample variance of the five differences.',
      solution:[
        {text:'The differences average 11 W. Squared deviations sum to 26 W².',math:String.raw`s_d^2=26/(5-1)=6.50\ \mathrm{W^2}`},
        {text:'The independent units are test stands. Each stand gives one paired difference, so five differences contribute to the estimate. Divide their standard deviation by the square root of five to obtain the uncertainty of the sample mean.',math:String.raw`\mathrm{SE}(\bar d)=\sqrt{\frac{6.50}{5}}\ \mathrm W\approx1.140\ \mathrm W`},
        {text:'Use the supplied multiplier on the standard error.',math:String.raw`L=11-2.132\sqrt{6.50/5}=8.569\ \mathrm W`},
      ],
      check:'This lower bound supports a reduction above 8 W under the stated model. It would fall short of a 9 W lower-bound requirement.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'At a steady pump test point the hydraulic power estimate is 1.80 kW and the independently measured shaft input is 2.40 kW. Their relative standard uncertainties are 1.2% and 1.6% with zero correlation. The review uses hydraulic power divided by shaft input and the lower guard η − 2uη. With first-order propagation find that guard in percent.',
      label:'Guarded efficiency', unit:'%', value:72, abs:0, context:'specified limit',
      limitFeedback:{
        below:"This guard deducts too much from the estimated efficiency. Combine the relative uncertainties in quadrature and scale by efficiency before doubling.",
        above:"This guard leaves too little margin. The two variance contributions add even in a ratio. Subtract twice the absolute uncertainty from the estimated efficiency."
      },
      slips:[
        {value:75,feedback:'That is the central efficiency before the review guard.'},
        {value:71,feedback:'The 2% combined relative uncertainty acts on 75% efficiency. Convert it to percentage points first.'},
      ],
      hint:'Propagate relative uncertainties through the quotient and recover absolute efficiency uncertainty before applying the guard.',
      solution:[
        {text:'The ratio rises with hydraulic power and falls with shaft power. In the first-order variance calculation their sensitivities enter squared. Zero correlation removes the cross term, leaving a sum of relative variances.',math:String.raw`\frac{d\eta}{\eta}=\frac{dP_h}{P_h}-\frac{dP_s}{P_s},\qquad \frac{u_\eta^2}{\eta^2}=u_r(P_h)^2+u_r(P_s)^2`},
        {text:'The central efficiency is 0.75 and the relative standard uncertainty is 0.020.',math:String.raw`u_\eta=0.75\sqrt{0.012^2+0.016^2}=0.015`},
        {text:'The rule subtracts two absolute standard uncertainties from the central ratio.',math:'\\eta-2u_\\eta=0.75-2(0.015)=0.720=72.0\\%'},
      ],
      check:'The guard lies three percentage points below the central estimate. It describes the stated review rule, without assigning an exact coverage probability.',
    }},
  ],
} satisfies Assessment
