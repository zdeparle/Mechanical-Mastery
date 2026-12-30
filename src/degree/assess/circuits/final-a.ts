import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Circuits and electronics · Final A', minutes:160,
  description:'Follow signals from source to measurement. Use the stated RMS or peak convention, check the assumed conduction state and keep amplifier limits separate from conversion range. Treat the circuits as analysis models.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A series network has a 12 Ω resistor, an ideal inductor with reactance +j5 Ω and an ideal capacitor with reactance −j14 Ω at the test frequency. The source voltage is sinusoidal with peak 30 V and no DC component. Find the mean power absorbed by the complete network in steady state.',
      label:'Mean power', unit:'W', value:24, abs:0.03,
      slips:[
        {value:48,feedback:'This uses the peak current in an RMS power formula. Average the squared sinusoidal current over a full period.'},
        {value:30,feedback:'This is the apparent power magnitude in volt-amperes. Only the resistive part contributes to mean power here.'},
      ],
      hint:'Sum the signed reactances, then use the magnitude of the series impedance to obtain the RMS current.',
      solution:[
        {text:'The impedance is 12 − j9 Ω, with magnitude 15 Ω. Convert the source peak to RMS.',math:String.raw`I_{\rm rms}=\frac{30/\sqrt2}{15}=\sqrt2\ \mathrm A`},
        {text:'Ideal inductance and capacitance exchange but do not dissipate energy over a cycle.',math:String.raw`P=I_{\rm rms}^2R=2(12)=24\ \mathrm W`},
      ],
      check:'The power factor is 12/15 = 0.8. The apparent power magnitude of 30 VA times that factor gives 24 W.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'An ideal capacitor is in periodic steady state. Its signed current averages to zero across a cycle. A colleague argues that zero average current implies zero average power for any two-terminal load. Which explanation is sound?',
      correct:2,
      options:[
        {text:'Periodic operation makes mean power vanish in a two-terminal load.',feedback:'A resistor with sinusoidal voltage has positive mean square voltage and dissipates energy every cycle.'},
        {text:'Mean load power equals the product of mean voltage and mean current.',feedback:'Instantaneous voltage and current can be correlated. Their product must be averaged over time.'},
        {text:'Capacitor energy repeats each cycle and a resistor can dissipate energy.',feedback:'The capacitor conclusion comes from energy storage. A resistor dissipates according to the mean squared current.'},
        {text:'Capacitor energy grows from cycle to cycle at periodic terminal voltage.',feedback:'With fixed capacitance its stored energy is determined by voltage squared and repeats with voltage.'},
      ],
      hint:'Compare the integral of instantaneous power in an ideal storage element with that of a positive resistor under a zero-mean sinusoidal current.',
      solution:[
        {text:'Capacitor energy depends only on its terminal voltage. Periodicity gives zero net energy change.',math:String.raw`\int_0^T v_C i_C\,dt=\tfrac12 C[v_C^2(T)-v_C^2(0)]=0`},
        {text:'A resistor carrying a sinusoidal current of peak I₀ dissipates mean power even though its mean current is zero.',math:String.raw`\bar P_R=R I_0^2/2>0\quad(I_0\ne0)`},
      ],
      check:'The same average current can accompany different net energy transfers. Simultaneous voltage and current, or a valid element model, are needed.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'One ideal sinusoidal voltage source feeds a measurement node through a 3.0 kΩ resistor. Two identical recorders connect to that same node. Each presents 6.0 kΩ in parallel with 0.20 μF to ground. With both recorders attached, find the positive frequency at which the node voltage gain magnitude falls to 1/√2 of its own DC value.',
      label:'Loaded corner frequency', unit:'Hz', value:1/(2*Math.PI*1500*.40e-6), abs:0.2,
      slips:[
        {value:1/(2*Math.PI*3000*.40e-6),feedback:'Using only the source resistor with both capacitors misses both resistive input paths. Suppress the ideal source and look into the node.'},
        {value:1/(2*Math.PI*2000*.20e-6),feedback:'That corner belongs to one attached recorder. The second adds both conductance and capacitance.'},
      ],
      hint:'For the natural decay, replace the ideal voltage source by a short. Find the total resistance and capacitance seen by that node.',
      solution:[
        {text:'Both recorder capacitors share the same node voltage. Add them in parallel. All three resistors also reach ground when the ideal source is suppressed.',math:String.raw`C=0.40\ \mu\mathrm F,\qquad R=\left(\frac1{3000}+\frac2{6000}\right)^{-1}=1500\ \Omega`},
        {text:'The DC divider gives a gain of 1/2. Relative to that level, the response is a single pole with time constant 0.600 ms.',math:String.raw`\frac{|H(f)|}{|H(0)|}=\frac{1}{\sqrt{1+(2\pi fRC)^2}}`},
        {text:'The specified ratio requires the squared frequency term to be one.',math:String.raw`f_c=\frac{1}{2\pi(1500)(0.40\times10^{-6})}\approx265.26\ \mathrm{Hz}`},
      ],
      check:'At that frequency the combined capacitive susceptance equals the total conductance. The absolute gain is about 0.354, consistent with a DC gain of 0.5.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A current-output sensor injects a constant 12 mA into a node. The node has a 250 Ω measurement shunt to ground and a 2.0 kΩ monitor input to ground. Assume the current source maintains the stated current at the resulting voltage. A reader divides the node voltage by 250 Ω and ignores its own input path. What current does it report?',
      label:'Reported current', unit:'mA', value:12*2000/2250, abs:0.012,
      slips:[
        {value:12,feedback:'This assumes the monitor has infinite resistance. Part of the sensor current flows through the monitor.'},
        {value:12*250/2250,feedback:'This is the current carried by the monitor input itself. The displayed value is based on current in the shunt.'},
      ],
      hint:'Use current division between the two parallel resistances. The displayed current is the shunt current.',
      solution:[
        {text:'The same voltage appears across both paths. The voltage is set by total injected current times parallel resistance.',math:String.raw`V=0.012\frac{250(2000)}{250+2000}=2.6667\ \mathrm V`},
        {text:'The reader uses the shunt value alone.',math:String.raw`I_{\rm display}=2.6667/250=0.010667\ \mathrm A=10.667\ \mathrm{mA}`},
      ],
      check:'The 1.333 mA monitor current and the 10.667 mA shunt current sum to the original 12 mA.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'Node d is supplied from +5 V through 1 kΩ and connected to ground through another 1 kΩ. A diode has its anode at d and cathode at an ideal +2.0 V reference. Use zero reverse current and a fixed 0.65 V forward drop when conducting. What consistent operating state follows?',
      correct:0,
      options:[
        {text:'Off, with node d at 2.50 V.',feedback:'The unloaded divider places the anode 0.50 V above the cathode, below the assumed conduction drop.'},
        {text:'On, with node d at 2.65 V.',feedback:'At that node voltage the upper resistor supplies 2.35 mA and the lower draws 2.65 mA. The implied diode current would be negative.'},
        {text:'On, with node d at 1.35 V.',feedback:'The anode must be higher than the cathode by the forward drop in this model.'},
        {text:'Off, with node d at 5.00 V.',feedback:'The lower resistor still draws current when the diode is off. It forms a divider with the upper resistor.'},
      ],
      hint:'Solve the resistive network with the diode removed. Compare its anode-to-cathode voltage with the forward model.',
      solution:[
        {text:'With zero diode current, the two equal resistors give half the supply at d.',math:String.raw`V_d=5(1/2)=2.50\ \mathrm V`},
        {text:'Subtract the reference at the cathode to test the assumed off state.',math:String.raw`V_A-V_K=2.50-2.00=0.50\ \mathrm V<0.65\ \mathrm V`},
      ],
      check:'The on-state trial would require −0.30 mA from anode to cathode. That current is forbidden by the model, confirming the off solution.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An ideal op amp operates linearly with its noninverting input fixed at 1.20 V. A sensor has open-circuit voltage 1.35 V and series resistance 2.0 kΩ. It feeds the inverting input through an additional 8.0 kΩ. The feedback resistance from output to that input is 40 kΩ. Assume input and output levels stay within range. Find output voltage relative to ground.',
      label:'Output voltage', unit:'V', value:0.6, abs:0.0008,
      slips:[
        {value:0.45,feedback:'This ignores the sensor’s 2 kΩ series resistance in the path to the summing node.'},
        {value:1.8,feedback:'The sensor current flows into the summing node. The output must fall below the reference to draw that current through feedback.'},
      ],
      hint:'Under negative feedback the inverting input is at 1.20 V. Combine all series resistance between the ideal sensor voltage and this node.',
      solution:[
        {text:'The sensor delivers 0.15 V across 10 kΩ. The corresponding current has to pass through feedback.',math:String.raw`I=(1.35-1.20)/(2+8)=0.015\ \mathrm{mA}`},
        {text:'The output lies below the summing node by I times the feedback resistance.',math:String.raw`V_o=1.20-0.015(40)=0.600\ \mathrm V`},
      ],
      check:'The feedback current computed independently is (1.20 − 0.600)/40 kΩ = 15 μA. No input current is required by the ideal op amp.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An ideal 4 V source holds node a above node b by 4 V. Node a connects to +12 V through 2 kΩ. Node b connects to ground through 6 kΩ and to +3 V through 3 kΩ. These are the only branches. Find the signed current in the 4 V source from a to b.',
      label:'Source current', unit:'mA', value:1.5, abs:0.002,
      slips:[
        {value:2.5,feedback:'This is the current a 5 V potential would send through 2 kΩ. The +12 V branch drops 12 − Va, not Vb.'},
        {value:-1.5,feedback:'The calculated voltage at a is below 12 V. Supply current therefore enters a and continues toward b.'},
      ],
      hint:'Combine the nodes into a supernode to determine their voltages. Return to node a alone to recover the internal source current.',
      solution:[
        {text:'Set the current through the 2 kΩ leg equal to the two currents leaving b, using Va = Vb + 4.',math:String.raw`\frac{12-(V_b+4)}{2}=\frac{V_b}{6}+\frac{V_b-3}{3}`},
        {text:'This gives Vb = 5 V and Va = 9 V. All current in the 2 kΩ branch continues through the source.',math:String.raw`I_{a\to b}=(12-9)/2=1.50\ \mathrm{mA}`},
      ],
      check:'The b branches carry 5/6 and 2/3 mA. They sum to 1.50 mA, matching the result from node a.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A bridge consists of two series resistor pairs in parallel between fixed excitation and ground. Both midpoints are read by an ideal differential input. All four arms change by the same nonzero fractional amount due to uniform temperature. Lead resistances are negligible. What happens to the bridge midpoint voltages?',
      correct:1,
      options:[
        {text:'Both midpoint voltages scale with the arm resistances.',feedback:'The applied voltage is fixed. The current through each pair changes as their resistances change.'},
        {text:'Each midpoint voltage keeps its original value.',feedback:'The shared multiplicative factor cancels from numerator and denominator in each divider.'},
        {text:'Even unequal dividers settle at half the excitation.',feedback:'Common scaling preserves the old ratios. It cannot balance unequal arms.'},
        {text:'The higher-resistance pair shows a shift and the other does not.',feedback:'The same multiplicative cancellation applies to each series pair, independent of its absolute resistance.'},
      ],
      hint:'Replace each arm by a positive common scale factor times its original value. Write each midpoint as a divider from the fixed excitation.',
      solution:[
        {text:'For any upper and lower pair and positive factor k the midpoint voltage is invariant.',math:String.raw`V_m=E\frac{kR_b}{kR_t+kR_b}=E\frac{R_b}{R_t+R_b}`},
        {text:'The result applies independently to both sides. Their difference therefore remains unchanged, including any original imbalance.'},
      ],
      check:'A finite resistance across the midpoints or unequal fractional drifts would require a new analysis. The excitation current generally changes even when the voltages do not.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An ideal current source supplies 3.0 mA from ground into node o, in parallel with 4.0 kΩ from o to ground. An external 8.0 kΩ load is now attached between o and ground. Find the power absorbed by this load.',
      label:'Load power', unit:'mW', value:8, abs:0.012,
      slips:[
        {value:72,feedback:'This assumes the entire source current flows through the load. The parallel resistance draws current too.'},
        {value:18,feedback:'This applies the open-circuit voltage directly to the load. Loading changes the node voltage.'},
      ],
      hint:'Use a Norton-to-Thévenin conversion or current division. The final power must use voltage under load.',
      solution:[
        {text:'The Norton source is equivalent to 12 V in series with 4 kΩ.',math:String.raw`V_{\rm th}=(3\ \mathrm{mA})(4\ \mathrm{k\Omega})=12\ \mathrm V`},
        {text:'Under the 8 kΩ load the voltage is 8 V. Square this voltage and divide by load resistance.',math:String.raw`V_L=12(8/12)=8\ \mathrm V,\quad P_L=8^2/8=8\ \mathrm{mW}`},
      ],
      check:'The source sends 2 mA through the parallel source resistance and 1 mA into the load. Eight volts times 1 mA confirms the power.',
    }},
    {week:'13',task:discrete({
      kind:'number',
      prompt:'An ideal 12-bit unipolar converter divides 0 to 4.096 V into 4096 equal intervals. The returned code is the zero-based index of the interval containing the input, with intervals closed on the lower side. A sample at 2.7316 V lies within range. Give the decimal output code.',
      label:'Output code', unit:'count', value:2731, abs:0.001,
      slips:[
        {value:2732,feedback:'This rounds to the nearest whole millivolt. The specified converter returns the containing interval index.'},
        {value:2730,feedback:'Check the interval width. This model divides the full span by the number of codes, 4096.'},
      ],
      hint:'Calculate the width of one interval, then locate the two adjacent thresholds that enclose the input.',
      solution:[
        {text:'The number of intervals is 2¹², giving 1 mV per interval.',math:String.raw`\Delta V=4.096/4096=0.001\ \mathrm V`},
        {text:'Take the integer floor for a sample below the upper limit.',math:String.raw`k=\left\lfloor2.7316/0.001\right\rfloor=2731`},
      ],
      check:'Code 2731 spans 2.731 V up to but excluding 2.732 V. The reading is inside this interval and away from the converter limits.',
    },{count:['code','ADC code']})},
    {week:'14',task:{
      kind:'choice',
      prompt:'A bridge transducer gives a differential signal within ±4 mV. At one operating condition its leads both sit near 4.5 V above instrument ground. A candidate amplifier has adequate differential gain and a predicted output in range, but its guaranteed input common-mode interval at the chosen supply is 0.40 to 3.60 V. What conclusion is warranted?',
      correct:3,
      options:[
        {text:'The small differential input keeps the amplifier within specification.',feedback:'Small differential voltage does not put either input within the allowed common-mode interval.'},
        {text:'Lower differential gain brings the input within specification.',feedback:'The common-mode level is set by the source and references. Lowering output gain does not establish a valid input operating point.'},
        {text:'Digital subtraction of the mean brings the input within specification.',feedback:'Processing after the amplifier cannot repair loss of operation at its input.'},
        {text:'The mean lead voltage lies outside the specified input interval.',feedback:'The mean input exceeds 3.60 V. Shift the input levels or choose a compatible front end before relying on the linear gain prediction.'},
      ],
      hint:'Check the average lead voltage at the amplifier pins separately from the small difference that carries the signal.',
      solution:[
        {text:'The common-mode input is the arithmetic mean of the lead voltages.',math:String.raw`v_{\rm cm}=(v_++v_-)/2\simeq4.5\ \mathrm V>3.60\ \mathrm V`},
        {text:'The stated linear model is outside its guaranteed conditions. Resolve the input range and repeat the output swing and accuracy checks for the selected remedy.'},
      ],
      check:'The data establish an unsupported operating point. They do not determine an exact clipped output voltage or prove that a particular sample will fail in one specific way.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two ideal capacitors of 4.0 and 6.0 μF have a common grounded lower terminal. Their upper terminals initially sit at +8.0 and −2.0 V respectively. A positive resistor joins only those upper terminals. After the transient has settled, find their common voltage. Assume no other connections or leakage.',
      label:'Final voltage', unit:'V', value:2, abs:0.003,
      slips:[
        {value:3,feedback:'The arithmetic mean of the initial voltages would apply to equal capacitances. Weight by capacitance here.'},
        {value:4.4,feedback:'The second upper plate initially has negative charge. Keep its voltage sign when adding the two charges.'},
      ],
      hint:'The resistor transfers charge between the two upper plates while conserving their combined free charge. Their final voltages must agree.',
      solution:[
        {text:'The initial charge on the two upper plates includes opposite signs.',math:String.raw`Q_{\rm top}=4(8)+6(-2)=20\ \mathrm{\mu C}`},
        {text:'At equilibrium the resistor has zero drop. Both capacitors share that final voltage.',math:String.raw`V_f=20/(4+6)=2.00\ \mathrm V`},
      ],
      check:'Initial stored energy is 140 μJ and final energy is 20 μJ. The resistor dissipates the difference while the upper-plate charge is conserved.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A sinusoidal source drives parallel branches in steady state. Under passive RMS phasor conventions, one branch absorbs 40 + j30 VA and another absorbs 10 − j30 VA. There are no other loads. What does the source deliver in total?',
      correct:1,
      options:[
        {text:'50 W at a lagging power factor of 0.80.',feedback:'The first branch alone has that power factor. The second cancels its reactive demand.'},
        {text:'50 W at unity power factor (0 var net).',feedback:'Complex powers add. The opposite reactive components cancel while the real components remain.'},
        {text:'80 W by adding one 30 var magnitude to the real total.',feedback:'Reactive power represents energy exchange. It does not add to the period-average real power.'},
        {text:'0 W after the two reactive components cancel.',feedback:'Both real components are positive and sum independently of the reactive contributions.'},
      ],
      hint:'Use the common branch voltage and the sum of branch currents. Conjugation distributes over this current sum.',
      solution:[
        {text:'The complex powers of the two passive branches add.',math:String.raw`S_{\rm load}=(40+j30)+(10-j30)=50+j0\ \mathrm{VA}`},
        {text:'The net real part is 50 W and the apparent magnitude is 50 VA.',math:String.raw`\mathrm{PF}=P/|S|=50/50=1`},
      ],
      check:'The total source current is in phase with voltage. Individual branch currents can still contain appreciable reactive components.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'An ideal 1.0 μF capacitor is initially discharged. For 2.0 ms it is connected through 2.0 kΩ to +10 V. It is then disconnected from that supply and connected only through 1.0 kΩ to ground for another 1.0 ms. Its other terminal is grounded throughout. Find the voltage after both intervals.',
      label:'Final voltage', unit:'V', value:10*(1-Math.exp(-1))*Math.exp(-1), abs:0.003,
      slips:[
        {value:10*(1-Math.exp(-1)),feedback:'That is the voltage at the end of the charging interval. The second topology then discharges the capacitor.'},
        {value:10*Math.exp(-1),feedback:'This assumes the capacitor reached 10 V before discharge. The first interval lasts only one time constant.'},
      ],
      hint:'Find the state at the instant of reconnection. It becomes the initial voltage for a new first-order response.',
      solution:[
        {text:'The first time constant is 2 ms. After one time constant the capacitor is at 10(1 − e⁻¹) volts.',math:String.raw`V_1=10(1-e^{-2/2})=6.3212\ \mathrm V`},
        {text:'The second time constant is 1 ms, and the new final value is zero.',math:String.raw`V_2=V_1e^{-1/1}=2.32544\ \mathrm V`},
      ],
      check:'The capacitor stays positive and decreases during the second interval. A single exponential for the full three milliseconds would miss the change of source and resistance.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'Two identical RC low-pass stages are connected in series. Each consists of a series resistor R followed by a shunt capacitor C to ground. An ideal unity-gain buffer separates the stages, the source has zero resistance and the output is unloaded. At the single-stage corner ω = 1/(RC), what are the overall voltage magnitude ratio and principal phase?',
      correct:3,
      options:[
        {text:'Magnitude 0.707 and phase −45°.',feedback:'This describes one stage. The output of the first drives the second through the buffer.'},
        {text:'Magnitude 0.250 and phase −90°.',feedback:'The voltage ratio is the product of two stage voltage magnitudes. Squaring the resulting voltage ratio again would describe a power ratio for equal real impedances.'},
        {text:'Magnitude 0.500 and phase 0°.',feedback:'The buffer preserves the signal phase. Both low-pass stages contribute lag in the same direction.'},
        {text:'Magnitude 0.500 and phase −90°.',feedback:'The buffer prevents interaction between stage impedances. The complex gains multiply, so magnitudes multiply and phases add.'},
      ],
      hint:'Find the complex transfer through one stage at its corner, then account for the buffer between the two identical stages.',
      solution:[
        {text:'Each stage has gain 1/(1 + j) at the named frequency. The buffer presents infinite input resistance and zero output resistance.',math:String.raw`H_{\rm total}=\left(\frac1{1+j}\right)^2=\frac1{2j}`},
        {text:'The resulting complex gain lies on the negative imaginary axis.',math:String.raw`H_{\rm total}=-j/2,\qquad |H|=0.50,\quad \angle H=-90^\circ`},
      ],
      check:'The combined gain at the individual-stage corner is below 1/√2. The overall half-power frequency for the buffered pair is therefore lower than the individual corner.',
    }},
    {week:'07',task:{
      kind:'number',unitWords:'v1',
      prompt:'A series RLC free response is underdamped, with measured damped frequency 600 Hz and damping ratio 0.50. Determine the frequency in hertz where the same linear circuit draws maximum current under a fixed-amplitude sinusoidal voltage sweep. Assume constant total resistance.',
      label:'Peak-current frequency', unit:'Hz', value:600/Math.sqrt(.75), abs:0.8,
      slips:[
        {value:600,feedback:'That is the free damped frequency. A steady current sweep peaks when the two reactances cancel.'},
        {value:600/Math.sqrt(.5),feedback:'The factor 1 − 2ζ² concerns a driven capacitor-voltage maximum. The 600 Hz value comes from free motion.'},
      ],
      hint:'Recover the undamped frequency from the ring-down. At the current peak the impedance magnitude equals the resistance.',
      solution:[
        {text:'Free oscillation is slower than the undamped natural frequency.',math:String.raw`f_d=f_n\sqrt{1-\zeta^2}`},
        {text:'In a fixed-amplitude sweep, current peaks at zero net reactance. That occurs at the undamped frequency.',math:String.raw`f_{I,\max}=f_n=600/\sqrt{1-0.50^2}=692.82\ \mathrm{Hz}`},
      ],
      check:'The inferred natural frequency exceeds 600 Hz. A voltage measurement across just the capacitor could peak at a different frequency.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'During 40% of each cycle, current through a model switch ramps linearly from 1.0 to 3.0 A. Current through that switch is zero for the rest of the cycle. On-state resistance is 0.060 Ω. Additional switching energy is 18 μJ per complete cycle at 5.0 kHz. Estimate the sum of mean conduction and switching losses.',
      label:'Mean loss', unit:'mW', value:194, abs:0.2,
      slips:[
        {value:186,feedback:'This uses the square of the mean ramp current. Average its square over the ramp before multiplying by duty.'},
        {value:104,feedback:'This includes conduction loss only. Add the specified transition energy per cycle times frequency.'},
      ],
      hint:'For a linear ramp use the mean of current squared over its on interval. Weight by duty and add transition energy per second.',
      solution:[
        {text:'With normalized on-time u, current is 1 + 2u in amperes. Its mean square while conducting is 13/3 A².',math:String.raw`P_{\rm cond}=0.40(0.060)\int_0^1(1+2u)^2\,du=0.104\ \mathrm W`},
        {text:'Expand the square before averaging over on-time. The 40% multiplier then accounts for the rest of the period, during which the current contributes no resistive loss.',math:String.raw`\int_0^1(1+4u+4u^2)\,du=1+2+\tfrac43=\tfrac{13}3`},
        {text:'The extra energy is given per full cycle. Count it once at the switching frequency.',math:String.raw`P_{\rm total}=0.104+18\times10^{-6}(5000)=0.194\ \mathrm W=194\ \mathrm{mW}`},
      ],
      check:'The switching part is 90 mW. Using 3 A throughout the on interval would overstate conduction loss. Losses in other devices lie outside this calculation.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'An amplifier must produce a sinusoid of peak amplitude 2.0 V centered at 2.5 V at 4.0 kHz. Its allowed output range is 0.2 to 4.8 V and its slew limit is 0.040 V/μs. Input range and small-signal bandwidth are adequate. Which limitation follows?',
      correct:0,
      options:[
        {text:'The peaks fit the range and the slope exceeds the slew limit.',feedback:'The waveform spans 0.5 to 4.5 V. Its peak slope is about 0.0503 V/μs.'},
        {text:'The voltage peaks fit and a slope of 0.008 V/μs meets the limit.',feedback:'Multiplying frequency in cycles per second by peak amplitude omits the 2π conversion to angular frequency.'},
        {text:'Both voltage peaks extend beyond the available output range.',feedback:'The lowest and highest requested voltages fit within the specified linear swing.'},
        {text:'Including the 2.5 V bias in the slope calculation clears both limits.',feedback:'A constant bias has zero derivative. It affects headroom but leaves the sinusoidal slope unchanged.'},
      ],
      hint:'Evaluate the two extrema for headroom. Separately differentiate the sinusoid and compare its maximum slope in volts per microsecond.',
      solution:[
        {text:'The offset places both peaks inside the permitted range.',math:String.raw`V_{\min}=2.5-2.0=0.5,\qquad V_{\max}=2.5+2.0=4.5\quad(\mathrm V)`},
        {text:'The change is fastest at the midpoint crossings. Its magnitude exceeds the specified rate.',math:String.raw`|\dot V|_{\max}=2\pi(4000)(2.0)/10^6=0.05027\ \mathrm{V/\mu s}`},
      ],
      check:'At this frequency the largest sinusoidal amplitude meeting the slew limit is about 1.59 V peak. Static headroom alone would allow more.',
    }},
    {week:'13',task:{
      kind:'number',unitWords:'v1',
      prompt:'A 3.65 kHz cosine interference tone reaches a real-valued ideal sampler running at 1.60 kHz. Assume no analog attenuation and uniform sample timing. Find the nonnegative baseband frequency of its alias in hertz.',
      label:'Alias frequency', unit:'Hz', value:450, abs:0.5,
      slips:[
        {value:2050,feedback:'Removing one sampling-frequency multiple leaves a frequency outside the first Nyquist band. Continue folding.'},
        {value:1150,feedback:'This mirror lies above the 800 Hz Nyquist limit. Choose the baseband representative.'},
      ],
      hint:'Find the closest integer multiple of the sample rate, then take the absolute frequency difference.',
      solution:[
        {text:'Only phase advances modulo whole turns are visible at sample times. Express the analog phase advance per sample in cycles, then remove whole turns until the remainder is within half a cycle.',math:String.raw`\frac{3650}{1600}=2+0.28125\quad\text{cycles per sample}`},
        {text:'The nearest sample-rate multiple is 2 × 1600 = 3200 Hz.',math:String.raw`|3650-3200|=450\ \mathrm{Hz}`},
        {text:'This is below 800 Hz. At integer sample indices the added two cycles per sample leave the cosine unchanged.',math:String.raw`\cos(2\pi\,3650n/1600)=\cos(2\pi\,450n/1600)`},
      ],
      check:'A physical 450 Hz tone would produce the same samples. Digitally suppressing that alias would also suppress genuine content at 450 Hz.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A bipolar load transducer is calibrated at +1.50 mV/V for +800 N with a linear response through zero. It is excited at 4.00 V. A differential stage of gain 200 adds a fixed output reference of 1.80 V. An independent tare at zero load measures 1.860 V, including a stable additive offset. The loaded reading is 1.260 V. Assume high input impedance, linear operation, steady excitation and the same offset. Estimate the signed load.',
      label:'Applied load', unit:'N', value:-400, abs:0.3,
      slips:[
        {value:-360,feedback:'This uses the nominal reference as zero. Subtract the observed tare to remove the actual stable offset.'},
        {value:400,feedback:'The measured output fell below the tare. The stated calibration and gain are positive.'},
      ],
      hint:'Use the measured change from the tare, then undo the gain and excitation scaling. A positive calibration preserves the sign of the change.',
      solution:[
        {text:'The transducer produces 6.00 mV at +800 N. The corresponding amplified change is 1.20 V.',math:String.raw`\Delta V_{800}=200(0.00150)(4.00)=1.20\ \mathrm V`},
        {text:'The tared output change is −0.600 V, half the calibrated span in the negative direction.',math:String.raw`F=800\frac{1.260-1.860}{1.20}=-400\ \mathrm N`},
      ],
      check:'At this load the raw differential change is −3.00 mV. Adding its amplified value to the observed tare reconstructs 1.260 V. A drifting offset would need another check.',
    }},
  ],
} satisfies Assessment
