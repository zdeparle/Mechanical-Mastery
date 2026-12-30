import {reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Circuits and electronics · Final B', minutes:160,
  description:'Calculate each transfer at the indicated terminals. Use steady sinusoidal response only where specified. State changes, sensor loading, quantization and output swing are separate checks.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A branch is driven at a single frequency. With passive references its RMS voltage phasor has angle +20° and its current phasor has angle +65°. Both magnitudes are positive. Which description of the absorbed complex power is correct?',
      correct:3,
      options:[
        {text:'Negative average power and positive reactive power',feedback:'The passive power angle is within 90° of zero, so its real part is positive.'},
        {text:'Positive average power and positive reactive power',feedback:'This sign of reactive power would correspond to current lagging voltage under the stated passive convention.'},
        {text:'Zero average power and negative reactive power',feedback:'A reactive-only branch would require a 90° separation. Here the separation is 45°.'},
        {text:'Positive average power and negative reactive power',feedback:'The power angle is voltage angle minus current angle. At −45° its real part is positive and imaginary part negative.'},
      ],
      hint:'Use the complex conjugate of the current phasor in the absorbed-power expression.',
      solution:[
        {text:'Conjugation reverses the current angle.',math:String.raw`\angle S=\angle\tilde V-\angle\tilde I=20^\circ-65^\circ=-45^\circ`},
        {text:'The cosine of −45° is positive and its sine is negative. The current leads the voltage, giving the capacitive sign for absorbed reactive power.'},
      ],
      check:'Adding the same phase offset to both phasors changes neither the power angle nor the signs. Only their relative phase enters.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A unity-DC-gain RC low-pass has negligible loading. A 40 Hz sinusoidal output lags the input by 30° on the principal phase branch. The series resistor is 2.20 kΩ. Find the shunt capacitance.',
      label:'Capacitance', unit:'μF', value:1e6*Math.tan(Math.PI/6)/(2*Math.PI*40*2200), abs:0.004,
      slips:[
        {value:1e6*Math.tan(Math.PI/6)/(40*2200),feedback:'Convert cycles per second to angular frequency before using the RC product.'},
        {value:1e6/(2*Math.PI*40*2200),feedback:'That would place the corner at 40 Hz, with 45° lag. The measured phase has a smaller magnitude.'},
      ],
      hint:'Use the tangent of the lag magnitude to recover the dimensionless product of angular frequency, resistance and capacitance.',
      solution:[
        {text:'For a first-order low-pass the transfer angle is minus the arctangent of ωRC.',math:String.raw`\tan30^\circ=2\pi(40)(2200)C`},
        {text:'Solve for C in farads, then convert to microfarads.',math:String.raw`C=\frac{1/\sqrt3}{2\pi(40)(2200)}=1.0442\ \mathrm{\mu F}`},
      ],
      check:'The corresponding corner is about 69.3 Hz, above the test frequency. The amplitude ratio there at 40 Hz is cos 30° ≈ 0.866.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'In a source-free coil model a constant opposing clamp voltage Vc is active until current first reaches zero. The series winding has L = 24 mH, R = 6.0 Ω and initial current 1.2 A. Determine Vc for a zero crossing exactly 4.0 ms after opening. Use the stated equation while current is positive, with no other terms.',
      math:String.raw`L\frac{di}{dt}=-Ri-V_c`,
      label:'Opposing voltage', unit:'V', value:7.2/(Math.E-1), abs:0.006,
      slips:[
        {value:7.2,feedback:'This assumes the full slope comes from the constant opposing voltage. The winding resistance also contributes to decay.'},
        {value:7.2/Math.E,feedback:'The exact zero condition involves the shifted steady level −Vc/R. Subtract one from the exponential denominator.'},
      ],
      hint:'Shift current by Vc/R to get an ordinary homogeneous exponential before imposing the zero-current endpoint.',
      solution:[
        {text:'A constant voltage term prevents direct exponential decay to zero. Shift current by a constant that absorbs that voltage into the resistance term. Use this equation only until the first zero.',math:String.raw`j=i+V_c/R,\qquad L\dot j=-Rj`},
        {text:'The shifted current decays with time constant L/R = 4.0 ms.',math:String.raw`i(t)+V_c/R=(I_0+V_c/R)e^{-Rt/L}`},
        {text:'At the specified time the current is zero. Isolate the clamp magnitude.',math:String.raw`V_c=\frac{RI_0}{e^{Rt/L}-1}=\frac{7.2}{e-1}=4.1902\ \mathrm V`},
      ],
      check:'A purely resistive loop would approach zero asymptotically. The positive opposing drop produces a finite first zero. The stated model ends there.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A 9 V source sends charge through a load on a 0.20 s test interval. Charge referenced as leaving its positive terminal is given in coulombs, with time in seconds. Find the average electrical power delivered by the source over the interval from 0 to 0.20 s. Assume constant terminal voltage.',
      math:String.raw`q(t)=0.010+0.60t-2.0t^2`,
      label:'Average power delivered', unit:'W', value:1.8, abs:0.003,
      slips:[
        {value:2.25,feedback:'The initial charge offset does not cross the terminal during the interval. Use the change of charge.'},
        {value:-1.8,feedback:'That is the instantaneous terminal power at the end, when the current has reversed. The requested value is an interval average.'},
      ],
      hint:'Subtract the two charge readings and divide by elapsed time. The arrow leaving the positive terminal is a delivery reference.',
      solution:[
        {text:'The net charge crossing in the stated direction excludes the initial offset.',math:String.raw`\Delta q=0.60(0.20)-2.0(0.20)^2=0.040\ \mathrm C`},
        {text:'The mean current is positive, so the source delivers positive energy overall.',math:String.raw`\bar P_{\rm delivered}=9(0.040/0.20)=1.80\ \mathrm W`},
      ],
      check:'The current i = 0.60 − 4t passes through zero at 0.15 s. A short interval of absorption is compatible with positive net delivery.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An amplifier with real open-loop gain 4000 operates at low frequency in its linear range. A voltage divider returns 2.00% of its output to the inverting input. The noninverting input is held at +30.0 mV with respect to ground. Neglect input current. Find output voltage allowing for finite open-loop gain.',
      label:'Output voltage', unit:'V', value:120/81, abs:0.0015,
      slips:[
        {value:1.5,feedback:'This is the infinite-gain result, obtained by setting the input difference exactly to zero. Include the finite gain.'},
        {value:120,feedback:'This ignores the feedback voltage. Use the difference between the signal and the returned fraction.'},
      ],
      hint:'Write the output as the open-loop gain times the difference between the input and the fed-back signal.',
      solution:[
        {text:'A positive finite output requires a small positive difference between the amplifier inputs. Setting them exactly equal would discard the very error the question asks you to retain.',math:String.raw`V_+-V_-=\frac{V_o}{4000}`},
        {text:'The returned voltage is 0.0200 times the output.',math:String.raw`V_o=4000(0.0300-0.0200 V_o)`},
        {text:'Collect the output terms before dividing.',math:String.raw`81V_o=120\quad\Rightarrow\quad V_o=1.48148\ \mathrm V`},
      ],
      check:'The residual differential input is Vo/4000 ≈ 0.370 mV. It explains why the result lies slightly below the ideal 1.50 V.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'An unloaded divider uses two equal resistors across an ideal 10 V supply. Both resistances are doubled and a new input is added. Model its current as zero. What happens to midpoint voltage and total divider dissipation?',
      correct:0,
      options:[
        {text:'The midpoint stays at 5 V and the dissipation halves.',feedback:'The ratio of the two resistances is unchanged. The total supply resistance doubles at fixed voltage.'},
        {text:'The midpoint stays at 5 V and dissipation doubles.',feedback:'Supply current falls with increased total resistance. The product of voltage and current falls with it.'},
        {text:'The midpoint falls to 2.5 V and dissipation halves.',feedback:'The current halves but each resistor doubles. The voltage drop across each stays fixed.'},
        {text:'Both voltage and dissipation stay unchanged.',feedback:'The divider ratio remains the same, but the source delivers less current.'},
      ],
      hint:'Treat the tap voltage as a resistance ratio and the total power as supply voltage squared divided by the total series resistance.',
      solution:[
        {text:'Doubling each arm leaves its fraction of the sum unchanged.',math:String.raw`V_{\rm mid}=10\frac{2R}{2R+2R}=5\ \mathrm V`},
        {text:'The source sees a change from 2R to 4R at fixed voltage.',math:String.raw`P_2/P_1=\frac{100/(4R)}{100/(2R)}=\tfrac12`},
      ],
      check:'The equivalent resistance looking back from the tap doubles. A finite input or cable capacitance could therefore change the loaded response.',
    }},
    {week:'12',task:reported({
      kind:'number',
      prompt:'A quarter bridge has three equal arms R and an upper-left arm R(1 + x). Excitation is +4.00 V from top to bottom. A high-impedance reader measures right midpoint minus left midpoint as +8.00 mV. With gauge factor 2.00 and x = 2ε, determine strain in microstrain using the exact relation supplied.',
      math:String.raw`\frac{v_d}{E}=\frac{x}{2(2+x)}`,
      label:'Strain', unit:'με', value:4000/.996, abs:1,
      slips:[
        {value:4000,feedback:'This is the first-order approximation. Retain x in the denominator for the exact inversion.'},
        {value:8000/.996,feedback:'This is the fractional resistance change in parts per million. Divide by gauge factor to get strain.'},
      ],
      hint:'Set y equal to the measured bridge ratio. Solve for x with all x terms on one side, then apply the gauge factor.',
      solution:[
        {text:'The measured ratio is 0.008/4 = 0.002. The equation gives x(1 − 2y) = 4y.',math:String.raw`x=\frac{4(0.002)}{1-2(0.002)}=\frac{0.008}{0.996}`},
        {text:'Convert resistance ratio to strain and then to microstrain.',math:String.raw`10^6\varepsilon=10^6 x/2=4016.06`},
      ],
      check:'The exact result exceeds the linear estimate by about 16 microstrain. A positive upper-left change lowers the left midpoint, consistent with a positive right-minus-left signal.',
    },'length ratio')},
    {week:'03',task:{
      kind:'number',
      prompt:'Two clockwise mesh currents I₁ and I₂ traverse a shared 3 Ω resistor in opposite directions. Mesh 1 also has 5 Ω and a signed +14 V source rise. Mesh 2 also has 9 Ω and an adjustable signed rise V₂. At what V₂ is the shared-resistor current exactly zero? Use a positive sign for a clockwise source rise.',
      label:'Second source rise', unit:'V', value:25.2, abs:0.03,
      slips:[
        {value:14,feedback:'Equal source rises give unequal currents in the two different outer resistances. The common branch would carry the difference.'},
        {value:21,feedback:'This compares total mesh resistances including the shared resistor. At balance its drop vanishes.'},
      ],
      hint:'Zero current in the shared branch fixes a relation between the two mesh currents. Compute the outer path drops at that point.',
      solution:[
        {text:'The common-branch current is I₁ − I₂. Setting it to zero removes that voltage drop from both loops.',math:String.raw`I_1=I_2,\qquad5I_1=14\quad\Rightarrow\quad I_1=2.8\ \mathrm A`},
        {text:'The second source must sustain the same mesh current through 9 Ω.',math:String.raw`V_2=9(2.8)=25.2\ \mathrm V`},
      ],
      check:'Substitution into the full second loop gives 12(2.8) − 3(2.8) = 25.2 V. The balanced setting is independent of the shared resistance for this connection.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A digital source guarantees a high output of at least 2.70 V and a low output no higher than 0.40 V. A receiver guarantees high at 2.10 V or above and low at 0.80 V or below. A ground shift can add any voltage from −0.45 to +0.45 V to the received signal. Assume no other disturbances and ignore input overvoltage limits for this logic-level calculation. What follows?',
      correct:1,
      options:[
        {text:'A 0.60 V high-state margin guarantees both levels.',feedback:'The low-state margin must be checked separately and is only 0.40 V.'},
        {text:'High remains guaranteed, but a low can enter the undefined interval.',feedback:'The worst high is 2.25 V. The worst low is 0.85 V, above the guaranteed low threshold.'},
        {text:'Low remains guaranteed, but high can enter the undefined interval.',feedback:'The high margin exceeds the adverse negative shift. The low margin is smaller than the possible positive shift.'},
        {text:'A worst-case low is guaranteed to be interpreted as high.',feedback:'Above the low guarantee and below the high guarantee, the actual state is unspecified. It need not be high.'},
      ],
      hint:'For a high bit use the lowest source voltage and the most negative shift. For a low bit use the opposite extremes.',
      solution:[
        {text:'The smallest received high stays above the high threshold.',math:String.raw`V_{H,\min}=2.70-0.45=2.25>2.10\ \mathrm V`},
        {text:'The largest received low exceeds its threshold.',math:String.raw`V_{L,\max}=0.40+0.45=0.85>0.80\ \mathrm V`},
      ],
      check:'The high path retains 0.15 V of margin, while the low path has a deficit of 0.05 V. This check concerns logic recognition alone.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A linear active one-port contains independent sources and a voltage-controlled current source driven by the port voltage. A zero-input resistance measurement is proposed to identify its Thévenin resistance. Which procedure keeps the one-port’s linear response intact?',
      correct:2,
      options:[
        {text:'Short the voltage sources and open the current sources, including controlled ones.',feedback:'Suppressing the dependent source changes the network response to an external test signal.'},
        {text:'Measure the open-circuit voltage and divide by an assumed load current.',feedback:'One operating point alone generally cannot fix both the source intercept and the output slope.'},
        {text:'Suppress independent sources and test the port with the controlled source active.',feedback:'The test signal excites the dependent source. The voltage-to-inward-current ratio gives the equivalent resistance when finite.'},
        {text:'Disconnect the controlled source for the test if its initial control voltage was zero.',feedback:'Its control voltage can change when the test source is applied. A zero original value does not make the relation irrelevant.'},
      ],
      hint:'Distinguish a source set by an external independent value from a source determined by the very port being perturbed.',
      solution:[
        {text:'Setting independent sources to zero removes the constant term of the port relation. Controlled sources still respond to their controlling variables.',math:String.raw`V_{\rm test}=R_{\rm th}I_{\rm test}\quad\text{with inward test current}`},
        {text:'A suitable test voltage or current identifies the slope. Retain the controlled source while evaluating the other port quantity.'},
      ],
      check:'An active one-port may even present a negative resistance. Deleting a controlled source could conceal this behavior.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'At calibration a force bridge gives 1.00 mV/V at 200 N, with zero strain response at zero force. A linear, zero-bias differential stage amplifies the bridge by 300. Its output also includes a constant +12.0 mV offset added after amplification. A converter uses exactly the bridge excitation as its voltage reference. The sensor is tared at zero force and 5.00 V excitation. The excitation then falls to 4.00 V while the actual force stays zero. A processor continues to use that original tare in normalized output-to-reference units. Ignore digitization and other errors. Find the signed apparent force change.',
      label:'Apparent force', unit:'N', value:0.4, abs:0.0006,
      slips:[
        {value:0,feedback:'Proportional bridge response cancels the reference change. The fixed voltage offset divided by that reference does not cancel.'},
        {value:2,feedback:'This divides the entire new offset fraction by the normalized force slope. Subtract the original tare fraction before converting to force.'},
      ],
      hint:'Compute the offset fraction of converter span at both excitations. The slope in span fraction per newton is independent of excitation.',
      solution:[
        {text:'Divide the whole amplifier output by excitation E. The bridge contribution scales with E before this division. The fixed offset stays in volts and therefore leaves an inverse dependence on E.',math:String.raw`y=\frac{300(0.001)(F/200)E+0.012}{E}`},
        {text:'At zero force the fixed voltage contributes different fractions of converter full scale.',math:String.raw`\Delta y=0.0120/4.00-0.0120/5.00=0.000600`},
        {text:'Each newton changes the normalized output by gain times rated ratio divided by rated force.',math:String.raw`K=300(0.00100)/200=0.00150\ \mathrm{N^{-1}},\quad\Delta\hat F=0.000600/0.00150=+0.400\ \mathrm N`},
      ],
      check:'A lower reference makes the fixed positive offset occupy a larger fraction of the span. Repeating the zero measurement at the new excitation would remove this particular error.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An ideal 40 mH inductor carries +0.60 A in its passive reference. A voltage of −8 V is applied for 2.0 ms and then +3 V for 4.0 ms. The reference polarity is unchanged. Find the signed final current.',
      label:'Final current', unit:'A', value:0.5, abs:0.0007,
      slips:[
        {value:-0.1,feedback:'The integrated voltage gives a current change. Add the starting 0.60 A.'},
        {value:1.3,feedback:'The first pulse has negative polarity. It reduces the current before the positive second pulse.'},
      ],
      hint:'Sum the signed voltage-time areas. Divide by inductance for the current change.',
      solution:[
        {text:'The net volt-second area is negative.',math:String.raw`\int v\,dt=(-8)(0.002)+3(0.004)=-0.004\ \mathrm{V\,s}`},
        {text:'Add the change to the original current.',math:String.raw`i_f=0.60+(-0.004)/0.040=+0.50\ \mathrm A`},
      ],
      check:'The first pulse leaves 0.20 A. The second adds 0.30 A. Stored magnetic energy is lower at the end than at the start.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A sinusoidal current of 0.50 A RMS lags the voltage of a series R–L model by 30°. The applied voltage is 10.0 V RMS at 200 Hz. The resistance and inductance are constant and there are no other elements. Estimate the inductance.',
      label:'Inductance', unit:'mH', value:1000*10/(400*Math.PI), abs:0.01,
      slips:[
        {value:1000*20/(400*Math.PI),feedback:'Only the imaginary part of the impedance is inductive. Project the magnitude using the phase angle.'},
        {value:50,feedback:'This ignores the factor of 2π converting frequency to angular frequency.'},
      ],
      hint:'Current lag means the impedance angle is positive. Extract its imaginary part before using the inductor law.',
      solution:[
        {text:'Choose current as the angle reference. Resistor voltage is in phase and inductor voltage is in quadrature. The imaginary part of their vector sum belongs to the inductor.',math:String.raw`Z=\frac{V}{I}=20(\cos30^\circ+j\sin30^\circ)\ \Omega`},
        {text:'The impedance magnitude is 20 Ω. The reactive component is positive because current lags.',math:String.raw`X_L=(10.0/0.50)\sin30^\circ=10.0\ \Omega`},
        {text:'Divide reactance by angular frequency.',math:String.raw`L=X_L/(2\pi f)=10/(400\pi)=7.95775\ \mathrm{mH}`},
      ],
      check:'The inferred resistance is 20 cos 30° ≈ 17.32 Ω. Combining this with 10 Ω of reactance restores both the measured impedance magnitude and phase.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'Connect an uncharged capacitor through a resistor to a constant positive voltage source. A second design doubles the resistance and halves the capacitance with the same source and initial conditions. How do capacitor voltage response and initial source current change?',
      correct:3,
      options:[
        {text:'The response becomes twice as fast and initial current halves.',feedback:'The smaller capacitance alone would speed up the response, but the larger resistance compensates for it.'},
        {text:'The response remains unchanged and so does initial current.',feedback:'Initial current depends on the resistor and initial voltage difference. Doubling resistance halves that current.'},
        {text:'The response slows by a factor of two and the initial current doubles.',feedback:'The RC product stays fixed. Under the same initial voltage, increasing resistance reduces current.'},
        {text:'The voltage follows the same curve with half the initial current.',feedback:'The time constant, initial voltage and final voltage match, but the current scale is inversely proportional to resistance.'},
      ],
      hint:'Compare the time constants and endpoints first. Then calculate current from the voltage across the resistor at the switching instant.',
      solution:[
        {text:'The capacitor voltage depends on the unchanged product RC and the source voltage.',math:String.raw`(2R)(C/2)=RC,\qquad v_C(t)=V_s(1-e^{-t/(RC)})`},
        {text:'The source current at zero depends on R directly.',math:String.raw`i_{\rm new}(0^+)=V_s/(2R)=i_{\rm old}(0^+)/2`},
      ],
      check:'The same voltage history at half the capacitance requires half the charge transfer. The reduced current is consistent with the unchanged rise time.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'An unloaded RC low-pass with unity DC gain receives a sinusoidal disturbance at 900 Hz. The maximum allowed output-to-input voltage ratio is −20.0 dB, meaning gain must be at or below this level. What is the highest allowable corner frequency?',
      label:'Corner frequency limit', unit:'Hz', value:900/Math.sqrt(99), abs:0.1,
      slips:[
        {value:900/Math.sqrt(9999),feedback:'This uses a voltage ratio of 0.01. Voltage decibels use 20 times the logarithm of magnitude.'},
        {value:90,feedback:'This uses the high-frequency asymptote. The exact transfer still contains the constant term in the denominator.'},
      ],
      hint:'Convert the decibel requirement into a voltage magnitude ratio. At the largest permissible corner the attenuation requirement is exactly active.',
      solution:[
        {text:'The permitted magnitude is 10 raised to −20/20.',math:String.raw`|H|=10^{-20/20}=0.10,\qquad 1+(900/f_c)^2=100`},
        {text:'Increasing the corner raises gain at fixed frequency. The equality fixes the maximum.',math:String.raw`f_{c,\max}=900/\sqrt{99}=90.4534\ \mathrm{Hz}`},
      ],
      check:'At 90 Hz the gain is 1/√101 ≈ 0.0995, which passes but leaves some unused margin. The requested upper limit is slightly higher.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'Two source-free series RLC models have the same positive capacitance and identical total series resistance. In model B the inductance is four times the value in A. Model A is underdamped with damping ratio 0.60. How do the undamped natural frequency and the damping ratio of B compare with A?',
      correct:0,
      options:[
        {text:'Natural frequency halves and the damping ratio halves.',feedback:'The natural frequency and the series damping ratio both depend on the inverse square root of inductance when the resistance and capacitance stay fixed.'},
        {text:'Natural frequency halves and the damping ratio stays unchanged.',feedback:'The decay rate R/(2L) falls faster than natural frequency. Their ratio therefore changes too.'},
        {text:'Natural frequency halves and the damping ratio doubles.',feedback:'That would make the damping ratio proportional to the square root of inductance. This series topology has the inverse relation.'},
        {text:'Both fall to one quarter of their values in A.',feedback:'The envelope decay rate falls by a factor of four. The natural frequency and the damping ratio each change by a square-root factor.'},
      ],
      hint:'Identify which quantity is a decay rate and which is that rate divided by natural frequency. Use the series charge equation.',
      solution:[
        {text:'The undamped frequency uses the product LC. Increasing L by four halves the frequency.',math:String.raw`\omega_n=(LC)^{-1/2},\quad \omega_{n,B}=\omega_{n,A}/2`},
        {text:'The decay rate is reduced by four, so its ratio to natural frequency halves.',math:String.raw`\zeta=\frac{R/(2L)}{\omega_n},\qquad\zeta_B=(1/4)/(1/2)\cdot0.60=0.30`},
      ],
      check:'The envelope now decays over four times the original time scale. A smaller damping ratio and a lower natural frequency coexist here.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A 6.0 V ideal source feeds a node through 470 Ω. A 1.0 kΩ resistor connects the node to ground. A diode also connects the node as anode to a fixed +2.0 V cathode reference. Use a constant 0.70 V forward drop when on and zero current when off. Find the forward diode current.',
      label:'Diode current', unit:'mA', value:3300/470-2.7, abs:0.006,
      slips:[
        {value:3300/470,feedback:'This is the total source current when clamped. Some current goes through the grounded resistor.'},
        {value:0,feedback:'The open-diode divider puts the node above the cathode by more than 0.70 V. The assumed off state is inconsistent.'},
      ],
      hint:'Test the open-diode node voltage first. If it exceeds the forward threshold, impose the clamp voltage and use node current balance.',
      solution:[
        {text:'With the diode open, the node would rise to 6(1000/1470) ≈ 4.082 V. The conducting model instead fixes it at 2.70 V.',math:String.raw`V_d=2.0+0.70=2.70\ \mathrm V`},
        {text:'Subtract the resistor current to ground from the current supplied through 470 Ω.',math:String.raw`I_D=(6-2.70)/470-2.70/1000=4.3213\ \mathrm{mA}`},
      ],
      check:'The calculated positive diode current validates the chosen conducting state. Both outgoing branches together draw about 7.02 mA.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A bridge uses a fixed excitation with its bottom node grounded. The upper and lower resistances on the left are 300 and 300 Ω. The corresponding right resistances are 600 and 600 Ω. For small changes about this balanced point, take the output resistance at nominal values. A resistance change produces an open-circuit differential voltage of 1.80 mV. A reader presents 4.05 kΩ directly between the midpoints. What magnitude does it read?',
      label:'Loaded signal', unit:'mV', value:1.62, abs:0.002,
      slips:[
        {value:1.8,feedback:'The input resistance is finite. With a nonzero open signal the reader draws current through the bridge output resistance.'},
        {value:1.80*4050/(4050+150),feedback:'This includes the left midpoint’s resistance only. The path between midpoints also includes the right-side equivalent.'},
      ],
      hint:'Suppress the ideal excitation for the output-resistance calculation. Each midpoint sees its two arms in parallel to the common rail.',
      solution:[
        {text:'Set the ideal excitation to zero for the output resistance test. The top and bottom nodes now coincide. A test current entering the left midpoint must return through the right pair.',math:String.raw`V_{\rm test}=I_{\rm test}(R_{\rm left}+R_{\rm right})`},
        {text:'The left midpoint sees 150 Ω and the right midpoint 300 Ω. Between midpoints these contributions are in series.',math:String.raw`R_{\rm th}=(300\parallel300)+(600\parallel600)=150+300=450\ \Omega`},
        {text:'The differential input loads the open-circuit signal through this resistance.',math:String.raw`V_{\rm read}=1.80\frac{4050}{4050+450}=1.620\ \mathrm{mV}`},
      ],
      check:'The reader resistance is nine times the bridge resistance, yielding 90% of open signal. The nominal-resistance approximation neglects higher-order changes in output resistance.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A channel samples a real voltage uniformly at 2.00 kHz. A wanted 300 Hz tone and an unwanted 1.70 kHz tone of unknown phases reach the sampler together. The team wants to estimate the original 300 Hz amplitude from this one record, with no other prior information. Which statement is correct?',
      correct:1,
      options:[
        {text:'Extending the record at 2.00 kHz resolves the two amplitudes.',feedback:'Their sampled sinusoids occupy the same frequency subspace at this rate. More samples on the same grid preserve that overlap.'},
        {text:'The sampled tones overlap, hiding their separate amplitudes.',feedback:'The unwanted tone folds to 300 Hz. Suppress it before sampling or change the acquisition so the two sampled frequencies differ.'},
        {text:'A digital 500 Hz low-pass recovers the original 300 Hz amplitude.',feedback:'The folded interference is also at 300 Hz after sampling, so both terms remain.'},
        {text:'The interference appears at 700 Hz after folding at 1.00 kHz.',feedback:'Folding reflects across the Nyquist frequency. The alias is 2.00 − 1.70 = 0.30 kHz.'},
      ],
      hint:'Write the two sampled phase sequences at integer n. Subtract an integer number of cycles from the high-frequency sequence.',
      solution:[
        {text:'Sampling maps the higher angular increment onto the negative of the lower one modulo a full turn.',math:String.raw`2\pi(1700/2000)n=2\pi n-2\pi(300/2000)n`},
        {text:'Real cosine and sine samples at equal and opposite frequency span the same two-dimensional signal space. Unknown component amplitudes and phases cannot be separated from their sum on this grid.'},
      ],
      check:'A second acquisition at a chosen different sample rate could move the interference away from 300 Hz. That requires stable source conditions and adequate analog bandwidth.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A linear gauge channel is calibrated at −200 N and +600 N with measured outputs 0.70 V and 2.70 V. At an independently applied +100 N, measurements are 1.465 V on loading and 1.435 V on unloading. Use the same two-point calibration for both directions. Determine the indicated force on loading minus the indicated force on unloading.',
      label:'Directional difference', unit:'N', value:12, abs:0.015,
      slips:[
        {value:6,feedback:'This is the signed residual of the loading reading relative to 100 N. The requested difference also includes the unloading deviation.'},
        {value:0,feedback:'Averaging the two readings would reproduce the reference. The direction-dependent difference would then be hidden.'},
      ],
      hint:'Calculate the slope in newtons per volt from the two calibration points. The intercept cancels when subtracting the two indicated forces.',
      solution:[
        {text:'The calibration span is 800 N over 2.00 V.',math:String.raw`d\hat F/dV=[600-(-200)]/(2.70-0.70)=400\ \mathrm{N/V}`},
        {text:'Both measurements share the same reference load. Preserve the specified direction in the subtraction.',math:String.raw`\hat F_{\rm load}-\hat F_{\rm unload}=400(1.465-1.435)=+12.0\ \mathrm N`},
      ],
      check:'The indicated forces are 106 N and 94 N. Their mean agrees with the reference, but each direction has a 6 N deviation. A repeated reversal study would test whether this separation persists.',
    }},
  ],
} satisfies Assessment
