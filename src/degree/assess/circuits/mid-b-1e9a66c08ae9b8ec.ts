import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Circuits and electronics · Midterm B', minutes:100,
  description:'Specify voltage and current references before simplifying each network. Switching times refer to the stated before and after topologies. Component values include only the losses named in each model.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'At one instant the measured voltage is vₐᵦ = −8 V. The current reference is from b through the device to a, and the signed current reading is +0.25 A. Which interpretation of the terminal power is correct?',
      correct:3,
      options:[
        {text:'The device delivers 2 W because the displayed voltage is negative.',feedback:'The current reference enters b. Use the voltage of b relative to a with that current.'},
        {text:'The device absorbs 32 W because power is voltage divided by current.',feedback:'Voltage divided by current has resistance units. Power is a voltage-current product with matched passive references.'},
        {text:'No power direction can be known until the device type is specified.',feedback:'The terminal voltage and current measured at the same instant are sufficient to establish terminal power.'},
        {text:'The device absorbs 2 W because current enters the higher-potential terminal.',feedback:'Terminal b is 8 V above a and positive current enters b. The passive-reference product is positive.'},
      ],
      hint:'Rewrite voltage using the terminal where the positive current reference enters as the first subscript.',
      solution:[
        {text:'Reverse the voltage subscript to align it with the current arrow.',math:String.raw`v_{ba}=-v_{ab}=+8\ \mathrm V`},
        {text:'Positive current enters b. Multiply its value by the aligned voltage.',math:String.raw`p_{\rm abs}=v_{ba}i_{b\to a}=8(0.25)=+2\ \mathrm W`},
      ],
      check:'Reversing both reference directions leaves the product unchanged. The result is instantaneous and gives no cycle energy without further time information.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A ladder has an ideal 15 V node connected through 2 kΩ to node a. From a there is a 6 kΩ path directly to ground and a separate 1 kΩ resistor to node b. Node b has a 2 kΩ resistor to ground. No other current leaves a or b. Find the voltage of b relative to ground.',
      label:'Node b voltage', unit:'V', value:5, abs:0.006,
      slips:[
        {value:7.5,feedback:'This is the voltage at a. The 1 kΩ resistor drops part of it before b.'},
        {value:6,feedback:'This ignores current in the direct 6 kΩ path. Include it in the resistance seen from node a.'},
      ],
      hint:'First replace the series path from a through b to ground by its combined resistance. Restore the individual elements to find the desired tap.',
      solution:[
        {text:'The path through b has 3 kΩ. In parallel with 6 kΩ it gives 2 kΩ from a to ground.',math:String.raw`V_a=15\frac{2}{2+2}=7.50\ \mathrm V`},
        {text:'The lower two resistors on the b path form a local divider.',math:String.raw`V_b=7.50\frac{2}{1+2}=5.00\ \mathrm V`},
      ],
      check:'The 2 kΩ supply branch carries 3.75 mA. Currents of 1.25 mA in the direct branch and 2.50 mA through b match that total.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Node a connects to +10 V through 5 kΩ, to ground through 10 kΩ and to node b through 2 kΩ. Node b connects to ground through 4 kΩ. An ideal current source draws 1.0 mA from b toward ground. These are all connections at a and b. Find the signed voltage of node b.',
      label:'Node b voltage', unit:'V', value:4/7, abs:0.001,
      slips:[
        {value:2.857142857142857,feedback:'This is node a. The current sink and the branch to ground give a lower voltage at b.'},
        {value:36/7,feedback:'That reverses the current source and treats it as an injection into node b.'},
      ],
      hint:'Use currents in milliamperes by pairing volts with kilohms. A source drawing current is a negative injection.',
      solution:[
        {text:'Write a balance of resistor currents against the known injection at each node.',math:String.raw`0.8V_a-0.5V_b=2,\qquad -0.5V_a+0.75V_b=-1`},
        {text:'The determinant is 0.35. Eliminate a to obtain b.',math:String.raw`V_b=\frac{-0.80+1.00}{0.35}=\frac47=0.57143\ \mathrm V`},
      ],
      check:'The solved node a is 20/7 V. The link supplies 8/7 mA to b, which splits into 1/7 mA through the resistor and 1 mA through the sink.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'In a linear resistive network two independent sources contribute +3 mA and −2 mA in the same reference direction through a 2 kΩ resistor when analyzed separately. Which result for the resistor with both sources active follows from superposition?',
      correct:0,
      options:[
        {text:'Current +1 mA and dissipation 2 mW',feedback:'Signed currents add before the power is calculated. Opposing contributions reduce the net current.'},
        {text:'Current +1 mA and dissipation 26 mW',feedback:'The separate powers omit the cross term in the square of the signed current sum.'},
        {text:'Current +5 mA and dissipation 50 mW',feedback:'Summing current magnitudes discards the fact that the sources drive opposing currents here.'},
        {text:'Current +1 mA and dissipation 10 mW',feedback:'Subtracting individual dissipations is not a linear superposition rule for power.'},
      ],
      hint:'Only the signed linear responses superpose. Apply the resistor power law after combining them.',
      solution:[
        {text:'The current through the resistor is the signed sum.',math:String.raw`i=(3-2)\ \mathrm{mA}=1\ \mathrm{mA}`},
        {text:'Square the total and multiply by resistance.',math:String.raw`P=(0.001)^2(2000)=0.002\ \mathrm W=2\ \mathrm{mW}`},
      ],
      check:'The omitted cross term would be 2(3)(−2)(2) = −24 mW when mA and kΩ are used together. Adding that to the separate powers recovers 2 mW.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An ideal capacitor initially has marked-plate voltage −1.5 V. A current entering that plate is +3.0 mA for 4.0 ms and then −1.0 mA for 2.0 ms. At the end its voltage is +2.5 V. Find the capacitance.',
      label:'Capacitance', unit:'μF', value:2.5, abs:0.004,
      slips:[
        {value:3.5,feedback:'This adds both pulse magnitudes. The second removes some of the charge supplied by the first.'},
        {value:4,feedback:'This divides net charge by the final voltage alone. Use the change from the negative initial voltage.'},
      ],
      hint:'Find the signed charge transfer over both intervals, then divide by the signed change of voltage.',
      solution:[
        {text:'Use the marked plate throughout. Positive current adds charge to it. The later negative current removes some charge even though the voltage ends above its initial value.',math:String.raw`C(v_f-v_i)=\int_0^{6\ \mathrm{ms}}i(t)\,dt`},
        {text:'Milliamperes times milliseconds give microcoulombs.',math:String.raw`\Delta q=3.0(4.0)-1.0(2.0)=10.0\ \mathrm{\mu C}`},
        {text:'The voltage rises by four volts.',math:String.raw`C=\Delta q/\Delta v=10/[2.5-(-1.5)]=2.50\ \mathrm{\mu F}`},
      ],
      check:'The first pulse raises the voltage by 4.8 V to 3.3 V. The second lowers it by 0.8 V, ending at 2.5 V.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A linear 60 mH inductor initially carries +0.80 A. A switch connects it into a new series loop containing a total resistance of 12 Ω and a source with signed rise −6.0 V in the positive current direction. Assume finite voltage across the switch transition. At what time after switching does the current first pass through zero?',
      label:'Crossing time', unit:'ms', value:5*Math.log(2.6), abs:0.006,
      slips:[
        {value:5*Math.log(1.6),feedback:'The initial difference from the new final current is 0.80 − (−0.50) = 1.30 A. Use this difference in the exponential.'},
        {value:5,feedback:'One time constant defines a fixed fraction of the initial change. The zero crossing depends on both endpoint currents.'},
      ],
      hint:'Use the polarity of the new source to find the signed final current. Interpolate exponentially between the pre-switch and final values.',
      solution:[
        {text:'The new steady current is −0.50 A and the loop time constant is 5 ms.',math:String.raw`i(t)=-0.50+1.30 e^{-t/(5\,\mathrm{ms})}`},
        {text:'Set the current to zero and solve for the positive time.',math:String.raw`t=5\ln(1.30/0.50)=4.77756\ \mathrm{ms}`},
      ],
      check:'At the crossing the resistor drop is zero and the current derivative is −6/0.060 = −100 A/s. The sign confirms passage from positive to negative current.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A measured free response of a series RLC circuit has envelope exp(−300t) and oscillates at 400 rad/s, with t in seconds. The total series resistance is 12 Ω. Determine the capacitance. Assume a single underdamped lumped mode.',
      label:'Capacitance', unit:'μF', value:200, abs:0.25,
      slips:[
        {value:312.5,feedback:'This treats the damped frequency as the undamped one. The decay rate must also enter the pole magnitude.'},
        {value:100,feedback:'The series RLC decay rate is R/(2L). Omitting the two doubles the inferred inductance.'},
      ],
      hint:'Read the pole pair from the envelope and oscillation frequency. Its magnitude gives the undamped natural frequency.',
      solution:[
        {text:'The poles are −300 ± 400j per second. The series inductance follows from the real part.',math:String.raw`\omega_n=\sqrt{300^2+400^2}=500\ \mathrm{rad/s},\quad L=12/(2\cdot300)=0.020\ \mathrm H`},
        {text:'The natural frequency fixes the product LC.',math:String.raw`C=1/(L\omega_n^2)=1/[0.020(500)^2]=200\ \mathrm{\mu F}`},
      ],
      check:'The inferred damping ratio is 0.60, giving a damped angular frequency of 500√(1 − 0.60²) = 400 rad/s.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'Current through a 30 Ω resistor rises linearly from zero to 0.60 A over 20 ms and then immediately returns to zero. Neglect energy storage in the resistor. Find the energy dissipated during the ramp.',
      label:'Ramp energy', unit:'mJ', value:72, abs:0.1,
      slips:[
        {value:54,feedback:'This uses the square of the mean current. Resistive heating requires the mean of the square.'},
        {value:108,feedback:'This averages the endpoint powers as if power varied linearly. Current is linear, so power is quadratic.'},
      ],
      hint:'Write the current as peak current times normalized time. Integrate the squared waveform over one ramp.',
      solution:[
        {text:'Resistor heating follows the square of instantaneous current. By the halfway point the power is only a quarter of its final value. The area under the power curve is therefore not a triangle.',math:String.raw`i(T/2)=0.30\ \mathrm A,\qquad p(T/2)=30(0.30)^2=2.70\ \mathrm W`},
        {text:'With T = 0.020 s, the current is 0.60t/T in amperes.',math:String.raw`E=30(0.60)^2\int_0^T(t/T)^2\,dt=30(0.60)^2T/3`},
        {text:'Multiply by the ramp duration.',math:String.raw`E=10.8(0.020)/3=0.072\ \mathrm J=72\ \mathrm{mJ}`},
      ],
      check:'The mean power is one third of the 10.8 W peak. The triangular current waveform produces a curved power trace.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A resistor network with internal independent sources is electrically isolated from the laboratory ground. Its equations specify branch currents, and the branch solution is unique. The analyst writes one current balance for every node but chooses no voltage reference. What explains a singular node-voltage system?',
      correct:1,
      options:[
        {text:'The resistors must all have identical values.',feedback:'The same missing-reference freedom exists even with completely different resistances.'},
        {text:'A common shift of all node potentials leaves every branch voltage unchanged.',feedback:'One reference potential is needed to remove that degree of freedom. The branch solution can still be unique.'},
        {text:'Every branch current must be zero in an isolated network.',feedback:'Internal sources can circulate current in a closed path without a connection to laboratory ground.'},
        {text:'Adding one more copy of an existing current equation will fix the singularity.',feedback:'A repeated equation adds no independent constraint. A reference value is needed.'},
      ],
      hint:'Apply the same voltage offset to every node in the connected network and inspect an arbitrary branch difference.',
      solution:[
        {text:'The difference defining the branch voltage does not change under a common offset.',math:String.raw`(V_i+c)-(V_j+c)=V_i-V_j`},
        {text:'Choose a reference node and write other potentials relative to it. The reference removes the indeterminacy of the absolute levels without changing the branch currents.'},
      ],
      check:'A mathematical zero reference does not require physically wiring that node to the building ground. Doing so could create a new current path.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'An ideal voltage source of 5 V is connected through a finite resistor to a capacitor initially at 2 V to ground. The capacitor’s second terminal remains at ground. Which statement about the instant immediately after connection is valid for all positive finite resistance and capacitance?',
      correct:2,
      options:[
        {text:'The capacitor voltage jumps directly to 5 V.',feedback:'The series resistor limits current. An instantaneous finite voltage change would require an impulse of charge.'},
        {text:'Existing charge makes the initial capacitor current zero.',feedback:'Its initial voltage differs from the source voltage, so the resistor has a nonzero initial drop.'},
        {text:'Capacitor voltage starts rising because the resistor initially drops 3 V.',feedback:'The capacitor retains 2 V at the switching instant. The source therefore drives positive current through the resistor.'},
        {text:'The capacitor acts as a short circuit for the first instant regardless of initial charge.',feedback:'A zero-voltage representation at the first instant applies only when the initial capacitor voltage is zero.'},
      ],
      hint:'Use the initial voltage as a state constraint before calculating the new branch current.',
      solution:[
        {text:'The finite resistor bounds the current and gives voltage continuity at the switch.',math:String.raw`v_C(0^+)=2\ \mathrm V,\qquad i(0^+)=(5-2)/R`},
        {text:'With current entering the terminal at positive potential relative to ground, the starting slope is positive.',math:String.raw`\dot v_C(0^+)=3/(RC)>0`},
      ],
      check:'At long times the capacitor reaches 5 V and the resistor drop approaches zero. That final state cannot replace the initial condition.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A capacitor of 10 μF relaxes toward a constant final voltage of 1.0 V through an unknown linear resistive network. Voltage readings 8.0 ms apart are 5.0 V and then 2.0 V. No extra storage elements or loading are present. Estimate the resistance seen by the capacitor.',
      label:'Equivalent resistance', unit:'Ω', value:800/Math.log(4), abs:0.7,
      slips:[
        {value:800/Math.log(2.5),feedback:'This uses the ratio of the readings to ground. Subtract the nonzero final level first.'},
        {value:800,feedback:'This assumes the observation interval equals one time constant. The observed decay ratio is one quarter.'},
      ],
      hint:'The ratio of voltage differences from equilibrium depends on elapsed time, even when the original switching time is unknown.',
      solution:[
        {text:'The two excess voltages are 4 and 1 V. Their ratio fixes the time constant.',math:String.raw`\frac{2-1}{5-1}=\exp[-0.008/(R_{\rm th} C)]=1/4`},
        {text:'Use capacitance in farads.',math:String.raw`R_{\rm th}=\frac{0.008}{10^{-5}\ln4}=577.08\ \Omega`},
      ],
      check:'The time constant is 5.77 ms. The 8 ms record spans two equal voltage-difference half-lives of 4 ms each.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An ideal voltage source drives a series RLC through a frequency sweep at fixed amplitude. The series current peaks at 1000 Hz. A separate free test identifies damping ratio 0.30. Find the nonzero frequency at which capacitor voltage amplitude peaks in the driven sweep. Use the supplied squared denominator with r equal to frequency over the undamped natural frequency.',
      math:String.raw`D(r)=(1-r^2)^2+(2\zeta r)^2`,
      label:'Capacitor peak frequency', unit:'Hz', value:1000*Math.sqrt(.82), abs:1,
      slips:[
        {value:1000*Math.sqrt(.91),feedback:'This is the free damped oscillation frequency. The driven capacitor transfer has a different maximum.'},
        {value:1000,feedback:'That is the current peak. The capacitor voltage includes a frequency-dependent reactance.'},
      ],
      hint:'The series current maximum gives the undamped natural frequency. A capacitor-voltage peak minimizes the supplied denominator.',
      solution:[
        {text:'Current peaks where the two reactances cancel. That identifies the natural frequency. Capacitor voltage also depends on capacitive reactance, so maximize its own gain by minimizing the given denominator.',math:String.raw`\omega_0L=\frac{1}{\omega_0 C},\qquad f_0=1000\ \mathrm{Hz},\qquad |V_C/V_s|^2=1/D(r)`},
        {text:'Differentiate D at positive r. The nonzero stationary point exists because 2ζ² is below one.',math:String.raw`D^\prime(r)=4r(r^2-1+2\zeta^2)=0,\qquad r=\sqrt{1-2\zeta^2}`},
        {text:'The derivative changes from negative to positive there, so this is a denominator minimum.',math:String.raw`f_{\rm peak}=1000\sqrt{1-2(0.30)^2}=905.54\ \mathrm{Hz}`},
      ],
      check:'The capacitor peak is below both the free oscillation frequency of 953.94 Hz and the 1000 Hz current peak. The choice of observation matters.',
    }},
  ],
} satisfies Assessment
