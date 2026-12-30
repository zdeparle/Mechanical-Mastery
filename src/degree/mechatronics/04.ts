import figures from '../figures/mechatronics/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Analog interfaces and converter settling',
  question:'A current reading changes when the previous ADC channel changes. Could the stage current be unchanged?',
  goals:['Budget amplifier gain, offset and converter headroom for a signed current sensor.','Estimate a sample capacitor’s settling error after a multiplexer change.','Distinguish analog memory, clipping, aliasing and code quantization in supplied records.'],
  needs:['Ohm’s law and amplifier gain','First-order RC response','Binary code intervals'],
  workshop:'03-02',
  sections:[
    {title:'Keep both current directions on scale',steps:[
        {text:'A shunt resistor converts motor current into a small signed voltage. An ideal differential amplifier of gain G adds a reference offset V₀ before a unipolar converter. Positive current raises the reading under the sign convention used here.',math:String.raw`V_s=V_0+G R_s i,\qquad P_{\rm shunt}=i_{\rm rms}^2 R_s`},
        {text:'Reserve space for sensor offset, amplifier swing, reference tolerance and transient peaks. A bigger resistor improves voltage sensitivity at the cost of extra voltage drop and dissipation. Increasing gain also enlarges an input offset and can bring an output rail into play.'},
        {text:'Define the exact converter model. In these examples an ideal N-bit unipolar converter partitions a span into equal bins, rounds down and clips code indices at the endpoints. A reconstructed bin center has at most half a bin of error for a known in-range input.',math:String.raw`q=V_{\rm ref}/2^N,\quad k=\min(2^N-1,\max(0,\lfloor V_s/q\rfloor)),\quad \hat V=(k+1/2)q`},
      ]},
    {title:'Follow the charge left by the last channel',steps:[
        {text:'After switching the input multiplexer, a sample capacitor may start close to the previous channel’s voltage. Approximate the new source, switch resistance and charging path by a single resistance R. For constant input the residual voltage decays exponentially during acquisition.'},
        {text:'The worst residual has the sign of the old voltage minus the new one. To reach a chosen positive error E for a step larger than E, solve the exponential for time. For a full-span step, half a bin is 1/2ⁿ⁺¹ of the step for an n-bit converter. A 12-bit converter therefore needs ln(8192) ≈ 9.011 time constants.',math:String.raw`|e(t)|=|\Delta V|e^{-t/(RC)},\qquad t\ge RC\ln\frac{|\Delta V|}{E}`},
        {text:'Acquisition ends when the capacitor is isolated. A long conversion afterward does not charge it from the new channel. Check separate acquisition, conversion and amplifier-settling specifications before assigning the whole sampling period to charging.'},
      ]},
    {title:'Choose a test that changes the suspected cause',steps:[
        {text:'Hold the target signal steady. Alternate a high and low preceding channel and repeat at increasing acquisition times. A signed residual that follows the previous channel and shrinks exponentially suggests charge memory. A fixed calibration error would not follow that reversal.'},
        {text:'An endpoint code repeated under increasing input suggests clipping. A spur that changes apparent frequency when sampling rate changes may be an alias. In a motor drive, synchronized sampling can make switching ripple look like a constant offset.'},
        {text:'Log channel order, capture instant relative to the switching cycle and any validity flags. Change one at a time. Filtering after sampling cannot restore a waveform already lost to clipping or aliasing.'},
      ]},
    {title:'Can the previous channel reveal an unknown target voltage?',steps:[
      {text:'A constant channel is sampled after either 3.20 V or 0.20 V. The sampling capacitor begins exactly at that preceding voltage. After 0.80 μs of acquisition the respective indications are 1.700 and 0.950 V. Treat these as exact analog levels. Assume the same single time constant and settled target in both histories.'},
      {text:'Call the unknown target u and the remaining fraction r. Subtract the two readings at the same time. The common target contribution disappears.',
        math:'y=(1-r)u+rv_{\\rm old},\\qquad r=\\frac{1.700-0.950}{3.20-0.20}=0.25'},
      {text:'Recover the target from either history and obtain the time constant independently of any static calibration for that target.',
        math:'u=\\frac{1.700-0.25(3.20)}{0.75}=1.200\\ \\mathrm V,\\qquad \\tau=\\frac{0.80}{\\ln4}\\approx0.577\\ \\mathrm{\\mu s}'},
      {text:'At 1.60 μs the residual fraction should be 1/16. The predicted pair is 1.325 and 1.1375 V. Check both before extending the model to a shorter acquisition.'}
    ]},
  ],
  worked:[
    {title:'Allocate a signed measurement range',prompt:'A simulated stage measures ±4 A with a 0.020 Ω shunt and a 1.65 V offset. Acceptable amplifier output is 0.25 through 3.05 V. Find the highest positive gain under ideal conditions and the shunt loss at 3 A RMS.',
      steps:[
        {text:'The shunt develops ±0.080 V at the two limits. The available output excursion is 1.40 V in either direction.'},
        {text:'Gain cannot exceed 1.40 divided by 0.080, or 17.5. This uses the full stated excursion with no allowance for additional errors.'},
        {text:'At 3 A RMS the shunt dissipates 9 times 0.020 W, or 0.18 W. Thermal drift could change the inferred current even for a constant commanded torque.'},
      ],check:'Gain 17.5 maps negative 4 A to 0.25 V and positive 4 A to 3.05 V, confirming both endpoint conditions.'},
    {title:'The converter remembers the bus monitor',prompt:'A 12-bit, 3.3 V converter switches from 3.2 V to 0.2 V. Suppose the charging time constant is 0.40 μs. Is a 2.0 μs acquisition long enough for settling within half a bin?',
      steps:[
        {text:'One bin spans about 805.7 μV. Half a bin is 402.8 μV.'},
        {text:'The acquisition lasts five time constants. The 3 V initial difference leaves a positive residual of about 20.21 mV, roughly 25 bins.'},
        {text:'Solving for the half-bin criterion gives about 3.57 μs. At 3.60 μs this 3.0 V step leaves 3 exp(−9) V, about 370 μV. For the same time a 3.3 V step would leave about 407 μV.'},
      ],check:'A full 3.3 V step would require about 3.604 μs. The 3.60 μs test passes the smaller step but misses the full-span bound.'},
    {
      title:"Can two converter readings certify a narrow current band?",
      prompt:"An ideal 10-bit converter spans 0 to 2.048 V with code k for voltages from k bin widths up to, but excluding, the next boundary. A steady current I in amperes produces 0.500 I volts plus an adjustable offset. Fully settled readings are 571 at 1.024 V offset and 572 at 1.025 V offset. With exact offsets and gain, can you establish 238 mA ≤ I < 240 mA?",
      steps:[
        {text:"Each voltage bin is 2 mV wide. Divide the voltage left after subtracting the first offset by the gain, keeping the open upper endpoint.",math:"1.142\\le1.024+0.500I<1.144\\quad\\Rightarrow\\quad236\\le I_{\\rm mA}<240"},
        {text:"Raising the offset by half a bin moves the current boundaries by 2 mA. Translate the new code back into the same current coordinate.",math:"1.144\\le1.025+0.500I<1.146\\quad\\Rightarrow\\quad238\\le I_{\\rm mA}<242"},
        {text:"The same current must satisfy both inequalities. Their intersection is exactly the required band, even though neither reading suffices alone."},
      ],
      check:"At 238 mA the second channel lands exactly on code 572. At 240 mA the first channel would also read 572, ruling that endpoint out. Offset drift or a changing current would require a wider model.",
    },
  ],
  practice:[
    {kind:'number',label:'Shunt current',unit:'A',value:-1.5,abs:0.002,slips:[
        {value:1.5,feedback:'The reading is below the zero-current reference.'},
        {value:2.5,feedback:'This ignores the output offset.'},
      ],prompt:'A shunt has 0.020 Ω resistance. Its voltage is multiplied by 20 and added to 1.60 V. A settled unclipped measurement gives 1.00 V. Determine signed current.',hint:'Subtract the zero-current offset before dividing by sensitivity.',
      solution:[
        {text:'The voltage change is negative 0.60 V at a sensitivity of 0.40 V per ampere.'},
        {text:'The signed current is (1.00 − 1.60)/0.40 = −1.5 A.'},
      ],check:'Reinserting the current gives a negative 30 mV shunt voltage and the specified amplifier output.'},
    {kind:'number',label:'Width of one code bin',unit:'mV',value:0.5,abs:0.0001,slips:[
        {value:2,feedback:'That width corresponds to only 1,024 levels.'},
      ],prompt:'An ideal 12-bit converter divides a 2.048 V span into equal bins. What is one bin width?',hint:'Count the intervals in this specified partition, including the zero code.',
      solution:[
        {text:'Twelve bits provide 4,096 distinct code bins.'},
        {text:'One bin spans 2048/4096 = 0.500 mV.'},
      ],check:'The in-range midpoint reconstruction error is bounded by 0.250 mV before other contributions.'},
    {kind:'choice',correct:1,options:[
        {text:'A single constant amplifier offset.',feedback:'A constant offset would produce the same sign for the same target voltage.'},
        {text:'Incomplete capacitor settling.',feedback:'The capacitor starts on opposite sides of 1 V in the two cases and approaches the new value over time.'},
        {text:'An incorrect code-bin scale alone.',feedback:'A fixed scale error cannot distinguish the two preceding channels.'},
      ],prompt:'A constant 1 V input reads high after a 3 V channel and low after a 0 V channel. Both errors shrink when the acquisition interval is doubled. Which model best fits these tests?',hint:'Ask what carries a signed dependence on the previous measurement.',
      solution:[
        {text:'The target is fixed while the preceding value and acquisition time are varied. This isolates dependence on input history.'},
        {text:'A first-order charging test predicts a common time constant when residuals are normalized by their initial step magnitudes.'},
      ],check:'Repeating with a lower source impedance should reduce this effect if the simple charging model dominates.'},
    {kind:'number',label:'Minimum acquisition time',unit:'μs',value:1.906155,abs:0.002,slips:[
        {value:1.73287,feedback:'The residual would still be one full bin, twice the allowed amount.'},
      ],prompt:'A 10-bit converter must settle to half a bin after a full-span step. Its only dynamic error is a single RC charging path with time constant 0.25 μs. Find the minimum acquisition time.',hint:'Express the allowed residual as a fraction of the full step before taking a logarithm.',
      solution:[
        {text:'The target residual fraction is one divided by 2,048.'},
        {text:'The threshold occurs at 0.25 ln(2048) ≈ 1.906155 μs. For a timer set in steps of 0.001 μs, round up to 1.907 μs to meet the bound.'},
      ],check:'At two microseconds the remaining fraction is about 0.000335, less than the allowed 0.000488.'},
  ],
  assignment:{title:'Diagnose channel history in a current trace',brief:'A steady test source should produce 1.500 V at a 12-bit ADC with a 4.096 V span. A preceding 3.500 V channel gives averaged readings of 1.771 V at 1 μs acquisition and 1.537 V at 2 μs. A preceding 0.500 V channel instead gives 1.365 and 1.482 V. Treat these as rounded voltage estimates of the acquisition response. The remaining schedule permits at most 4.30 μs acquisition. Ignore other settling contributions for this model.',
    deliverables:['Fit a charging time constant independently from the two signed histories.','Check whether 4.30 μs covers half a bin for the worst measured step and for a full-span step.','Propose a discriminating follow-up test and list the delays that still belong outside the acquisition budget.'],
    review:[
        {text:'The high-channel residual changes from 271 to 37 mV. The low-channel residual changes from negative 135 to negative 18 mV. For times one microsecond apart, divide the first residual magnitude by the second to obtain exp(1 μs/τ). Thus 1/ln(271/37) ≈ 0.502 μs and 1/ln(135/18) ≈ 0.496 μs. Use 0.50 μs as a provisional model.'},
        {text:'One bin is 1 mV. The measured 2 V step needs about 4.147 μs for a 0.5 mV residual. At 4.30 μs the model gives 2 exp(−4.30/0.50) V, about 0.368 mV. A full 4.096 V step needs about 4.505 μs, beyond the available time.'},
        {text:'Hold the target fixed and change source resistance while repeating a matched sequence. Check whether the inferred constant changes in the predicted direction.'},
        {text:'Keep switching overhead, conversion time, interrupt delay and data movement distinct. The fit is a diagnostic estimate and supplies no worst-case hardware guarantee.'},
      ]},
  readings:[
    {title:'Microchip, ADC acquisition requirements',url:'https://onlinedocs.microchip.com/oxy/GUID-5800605D-40A5-4F09-9868-B54CCA74285F-en-US-7/GUID-2D8386F2-0676-4750-8152-FD0CC648562B.html',lookFor:'Identify the source resistance, sampling capacitor and accuracy criterion in a device acquisition budget.'},
    {title:'Analog Devices, ADCs for signal conditioning',url:'https://www.analog.com/media/en/training-seminars/design-handbooks/ADCs_for_Signal_Conditioning_chapter8.pdf',lookFor:'Compare converter architectures and determine when switching inputs introduces settling time.'},
    {title:'MIT 2.737, electronic scale',url:'https://ocw.mit.edu/courses/2-737-mechatronics-fall-2014/resources/mit2_737f14_lab3/',lookFor:'Inspect how a small differential signal is conditioned before it becomes a measured quantity.'},
  ],
} satisfies Week
