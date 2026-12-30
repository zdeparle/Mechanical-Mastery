import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Measurements and experimentation · Midterm B', minutes:100,
  description:'Track directional calibration, error budgets, loading and spectral evidence through a sensor chain. Identify which proposed corrections require further information.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A load cell under test reads 502.4 N when the comparison reference indicates 501.0 N. The reference certificate gives a signed correction of −0.60 N to be added to the reference indication. Assume negligible change between readings. What correction should be added to the test cell indication at this point?',
      label:'Signed correction', unit:'N', value:-2, abs:0.01,
      slips:[
        {value:2,feedback:'That is indicated minus corrected reference. A correction has the opposite sign.'},
        {value:-1.4,feedback:'Apply the certificate correction to the reference first.'},
      ],
      hint:'Calculate the best available reference value. What must be added to 502.4 N to reproduce it?',
      solution:[
        {text:'The corrected reference is the local comparison value.',math:String.raw`F_{\rm ref}=501.0-0.60=500.40\ \mathrm N`},
        {text:'Subtract the indication from the reference to obtain an additive correction.',math:String.raw`C=500.40-502.4=-2.00\ \mathrm N`},
      ],
      check:'Adding this correction returns 500.40 N at the test load. A single comparison does not specify the whole calibration curve.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'During a return visit the output of an otherwise linear displacement channel differs from its original calibration by +0.020 V at 0 mm, +0.050 V at 10 mm and +0.080 V at 20 mm. Assume exact reference positions. Which simple calibration change accounts for these three deviations?',
      correct:3,
      options:[
        {text:'Offset change +0.050 V and slope change 0.000 V/mm.',feedback:'A common offset cannot explain the difference between the end deviations.'},
        {text:'Offset change 0.000 V and slope change +0.004 V/mm.',feedback:'A slope change alone has zero effect at 0 mm.'},
        {text:'Offset change +0.020 V and slope change −0.003 V/mm.',feedback:'The changes increase with travel, so the slope change must be positive.'},
        {text:'Offset change +0.020 V and slope change +0.003 V/mm.',feedback:'The intercept and slope of the observed change match all three points.'},
      ],
      hint:'Treat the difference between visits as its own linear function of input.',
      solution:[
        {text:'The change at zero determines the intercept. Compare the two end deviations to isolate the change in slope.',math:String.raw`\Delta b=0.020,\qquad \Delta m=(0.080-0.020)/20=0.003\ \mathrm{V/mm}`},
        {text:'Predict the change at the intermediate position.',math:String.raw`\Delta y(10)=0.020+10(0.003)=0.050\ \mathrm V`},
      ],
      check:'Re-zeroing alone leaves a residual input-dependent error that grows to 0.060 V at 20 mm.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A displacement result has a known independent standard contribution of 3 μm. Its digital scale rounds once to the nearest increment d. Treat the rounding error as uniform over one complete bin centered on zero. Find the largest allowable scale increment if expanded uncertainty must be no more than 8 μm at k = 2.',
      label:'Maximum increment', unit:'μm', value:Math.sqrt(84), abs:0.005,
      slips:[
        {value:Math.sqrt(7),feedback:'That is the allowable standard contribution from rounding. Convert it to the full bin width.'},
        {value:Math.sqrt(21),feedback:'That is the allowed half-width of the rectangular distribution. Report the full increment.'},
      ],
      hint:'Work backward from expanded uncertainty to the remaining variance budget.',
      solution:[
        {text:'The combined standard uncertainty ceiling is 4 μm. Independent variances add.',math:String.raw`u_{\rm round}^2\le 4^2-3^2=7\ \mathrm{\mu m^2}`},
        {text:'Uniform rounding in ±d/2 has variance d²/12.',math:String.raw`d_{\max}=\sqrt{12(7)}=9.165\ \mathrm{\mu m}`},
      ],
      check:'A 10 μm increment would exceed the uncertainty budget even after rounding just once.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A sensor initially reads 20 °C. A step to 80 °C occurs at t = 0. There is a known transport delay of 0.20 s before a unity-gain first-order response begins. The reading reaches 65 °C at t = 1.40 s. Estimate the time constant of the first-order element.',
      label:'Time constant', unit:'s', value:1.20/Math.log(4), abs:0.001,
      slips:[
        {value:1.40/Math.log(4),feedback:'Subtract transport delay before applying the exponential response.'},
        {value:-1.2/Math.log(.75),feedback:'The remaining error is 25% of the step. The 75% completed change is its complement.'},
      ],
      hint:'Track the fraction of the initial error remaining after the delayed response begins.',
      solution:[
        {text:'The exponential starts at 0.20 s, with initial error 60 K.',math:String.raw`\frac{80-65}{80-20}=e^{-(1.40-0.20)/\tau}=0.25`},
        {text:'Solve for the time constant using the natural logarithm.',math:String.raw`\tau=1.20/\ln4=0.866\ \mathrm s`},
      ],
      check:'Two successive half-error intervals take 1.20 s together. Each equals τ ln 2.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A linear amplifier has a differential gain of 40 V/V. A 0.400 V RMS interference tone appears equally on both inputs. It may contribute at most 0.800 mV RMS at the output. At this frequency, what is the smallest whole-number common-mode rejection ratio in dB that guarantees the limit?',
      options:[
        {text:'43 dB.', feedback:'Ten times the logarithm of the required amplitude ratio gives about 43 dB. Rejection compares voltage gains, so its decibel scale uses twenty.'},
        {text:'87 dB.', feedback:'The lower bound is just above 86 dB. The next whole decibel gives sufficient rejection, including at the guaranteed minimum.'},
        {text:'54 dB.', feedback:'This compares the common input with the output allowance directly. The differential gain of 40 also enters the rejection ratio.'},
        {text:'86 dB.', feedback:'Rounding to the nearest whole decibel leaves about 0.802 mV RMS at the guaranteed minimum. The specified ceiling is slightly lower.'},
      ],
      correct:1,
      hint:'First bound the common-mode voltage gain. Divide the differential gain by that bound before converting to decibels.',
      solution:[
        {text:'Keep both amplitudes in volts RMS. The allowed common-mode gain follows from the output limit.', math:'|A_c|\\le\\frac{0.000800}{0.400}=0.00200'},
        {text:'A smaller common-mode gain means higher rejection. At the threshold the required voltage-gain ratio is twenty thousand.', math:'\\mathrm{CMRR}\\ge\\frac{40}{0.00200}=20000'},
        {text:'Convert the amplitude ratio and take the smallest integer meeting the inequality.', math:'20\\log_{10}(20000)\\approx86.0206\\ \\mathrm{dB}\\ \\Rightarrow\\ 87\\ \\mathrm{dB}'},
      ],
      check:'At 87 dB the rejection ratio is about 22,387. Dividing 40 × 0.400 V by that ratio gives 0.715 mV RMS. A one-decibel reduction puts it just over the limit.',
    }},
    {week:'06',task:{
      kind:'number',unitWords:'v1',
      prompt:'A bipolar 12-bit converter maps −2.048 V to code 0 and covers [−2.048, +2.048) V with equal half-open bins. Each bin includes its lower limit. Codes increase with voltage. A steady sample returns code 1638. Report the midpoint estimate in millivolts.',
      label:'Bin midpoint', unit:'mV', value:-409.5, abs:0.01,
      slips:[
        {value:-410,feedback:'That is the lower endpoint. The midpoint lies half a bin higher.'},
        {value:1638.5,feedback:'Include the negative full-scale offset. Code zero starts at −2048 mV.'},
      ],
      hint:'Find the number of bins, the width of each, and the lower endpoint of the observed bin.',
      solution:[
        {text:'The 4096 mV total range contains 4096 bins of width 1 mV.',math:String.raw`V_{\rm low}=-2048+1638=-410\ \mathrm{mV}`},
        {text:'Add half a bin to the lower edge.',math:String.raw`\widehat V=-410+0.50=-409.50\ \mathrm{mV}`},
      ],
      check:'An input of zero would belong to code 2048. Code 1638 must lie on the negative half of the scale.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A real sinusoid completes an integer number of cycles in a rectangular record of N = 1600 samples. Its bin is strictly between DC and Nyquist. The unnormalized complex DFT coefficient at the positive tone bin is 480 − 640i in the instrument’s voltage units. No other tone contributes to this bin. Find the time-domain RMS voltage of this tone alone.',
      label:'Tone RMS', unit:'V', value:1/Math.sqrt(2), abs:0.0006,
      slips:[
        {value:1,feedback:'That is the sinusoidal peak. Convert peak to RMS.'},
        {value:0.5,feedback:'That is the magnitude of one complex exponential coefficient after division by N. Include its conjugate.'},
      ],
      hint:'Reconstruct the peak from the magnitudes at both frequency signs before converting to RMS.',
      solution:[
        {text:'Write the real sinusoid as two complex exponentials, each with half the peak amplitude. Over an integer number of cycles the positive-frequency term contributes N coherent samples to its own bin. The negative-frequency term belongs in the opposite bin.',math:String.raw`|X[k]|=N\,V_{\rm pk}/2,\qquad X[N-k]=X[k]^*`},
        {text:'The complex coefficient has magnitude 800. A real sinusoid splits equally between conjugate bins.',math:String.raw`V_{\rm pk}=2\sqrt{480^2+640^2}/1600=1\ \mathrm V`},
        {text:'For a pure sinusoid the crest factor is √2.',math:String.raw`V_{\rm rms}=1/\sqrt2=0.7071\ \mathrm V`},
      ],
      check:'Parseval gives the same mean square from the two bin energies, 2(800/1600)² = 0.50 V².',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A report claims a chain of calibration to a stated reference. It includes a certificate for the laboratory standard but lists neither the procedure nor the uncertainty for transferring the value from that standard to the working instrument. What evidence is most directly missing?',
      correct:2,
      options:[
        {text:'A display record showing extra digits on the working instrument.',feedback:'Display digits give no evidence for the undocumented transfer.'},
        {text:'A supplier record linking both instruments to the same manufacturer.',feedback:'A common supplier does not document the comparison or its uncertainty.'},
        {text:'A comparison record covering conditions, corrections and uncertainty.',feedback:'This closes the missing link between the identified standard and the result.'},
        {text:'A repeatability record from multiple trials on the working instrument.',feedback:'Repeated indications cannot establish agreement with an external reference.'},
      ],
      hint:'Trace how a value moves from the named reference to the instrument producing the report.',
      solution:[
        {text:'Identify the last instrument with a documented reference and applicable uncertainty. Here that is the laboratory standard.'},
        {text:'The next transfer needs a record connecting the two instruments under the stated conditions, including the comparison uncertainty and corrections.'},
      ],
      check:'An unbroken comparison chain and fitness for a given uncertainty budget are separate questions.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A bidirectional load transducer has an indication slope of 0.040 mV/N on both branches. At a fixed load the ascending and descending means are 11.75 and 11.51 mV. A reduction uses the midpoint curve because approach direction was not logged. Assuming the two curves remain parallel, find the maximum absolute force bias due to this directional ambiguity alone.',
      label:'Maximum directional bias', unit:'N', value:3, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Either direction can give a larger absolute bias. Find the distance from one branch to the midpoint in millivolts and divide by the slope.",
        above:"The midpoint curve shares the discrepancy between the branches. Use just one branch’s distance from that curve before converting millivolts to newtons."
      },
      slips:[
        {value:6,feedback:'That is the branch-to-branch separation. The midpoint is halfway between the two curves.'},
        {value:0.12,feedback:'That is the voltage offset of either branch. Convert using sensitivity in mV/N.'},
      ],
      hint:'Determine which voltage difference is left after using the midpoint as the calibration curve.',
      solution:[
        {text:'At the fixed force the midpoint curve predicts 11.63 mV. Either branch could have produced the measurement. The midpoint estimate can err by half the separation in either direction because the two slopes match.',math:String.raw`V_{\rm mid}=\frac{11.75+11.51}{2}=11.63\ \mathrm{mV}`},
        {text:'The branch separation is 0.24 mV, so the midpoint differs from either branch by 0.12 mV.',math:String.raw`|e_y|=(11.75-11.51)/2=0.12\ \mathrm{mV}`},
        {text:'Invert the local slope to report the force bias magnitude.',math:String.raw`|e_F|=0.12/0.040=3.0\ \mathrm N`},
      ],
      check:'The two possible force biases have opposite signs and differ by 6 N.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'An accelerometer is modeled as a unity-static-gain second-order low-pass system with damping ratio 0.10. A sinusoidal input is exactly at its undamped natural frequency. In steady operation which inference about the measured amplitude is justified by the given model?',
      math:String.raw`|H|=\frac{1}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\qquad r=f/f_n`,
      correct:0,
      options:[
        {text:'The measured amplitude is five times input amplitude.',feedback:'At r = 1 the magnitude denominator is twice the damping ratio.'},
        {text:'A static gain of one preserves this input amplitude.',feedback:'Static sensitivity applies at the zero-frequency limit.'},
        {text:'The measured amplitude diverges at the natural frequency.',feedback:'Damping is positive, so the denominator remains finite.'},
        {text:'The measured amplitude is one fifth of the input.',feedback:'One fifth is the correction factor applied to the indicated amplitude to recover the input.'},
      ],
      hint:'Evaluate the terms surviving at the specified frequency ratio.',
      solution:[
        {text:'At r = 1 the stiffness and inertia terms cancel.',math:String.raw`(1-r^2)^2=0,\qquad (2\zeta r)^2=0.04`},
        {text:'The amplitude ratio is the reciprocal square root.',math:String.raw`|H(1)|=1/0.20=5`},
      ],
      check:'This value is at the undamped natural frequency. The actual peak for finite damping can occur at a slightly different frequency.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A force channel and velocity channel must agree in their relative timing to keep phase error below or equal to 3.0° at 125 Hz. Both are otherwise ideal and relative skew is a constant delay smaller than a quarter cycle. Find the largest allowed magnitude of that delay.',
      label:'Maximum skew', unit:'μs', value:1e6*3/(360*125), abs:0.04,
      slips:[
        {value:8000,feedback:'That is a complete cycle, which represents 360°.'},
        {value:1e6*3/(2*Math.PI*125),feedback:'The 3.0° allowance needs conversion to radians before division by angular frequency.'},
      ],
      hint:'Express the permitted angle as a fraction of one signal period.',
      solution:[
        {text:'A delay translates into phase in proportion to frequency.',math:String.raw`|\Delta\phi|=360^\circ f|\Delta t|`},
        {text:'Use the specified angular bound.',math:String.raw`|\Delta t|_{\max}=\frac{3}{360(125)}\ \mathrm s=\frac{200}{3}\ \mathrm{\mu s}\approx66.6667\ \mathrm{\mu s}`},
      ],
      check:'Doubling the vibration frequency halves the permissible delay. At 125 Hz a delay of 66.67 μs gives 3.00015°. In steps of 0.01 μs the largest allowed delay is 66.66 μs.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A 1.5 V peak interference tone at 1800 Hz reaches an analog first-order low-pass filter before a sampler running at 2000 Hz. Its aliased peak must be at most 0.030 V. Assume unity DC gain and an ideal sampler. Find the highest permitted analog corner frequency under this interference condition alone.',
      math:String.raw`|H(f)|=[1+(f/f_c)^2]^{-1/2}`,
      label:'Maximum corner frequency', unit:'Hz', value:1800/Math.sqrt(2499), abs:0.001,
      slips:[
        {value:200/Math.sqrt(2499),feedback:'The physical filter sees the original 1800 Hz before the sampler creates a 200 Hz alias.'},
        {value:1800/Math.sqrt(49),feedback:'The requirement is on amplitude. Square the amplitude ratio when solving the magnitude equation.'},
      ],
      hint:'Evaluate the analog transfer function at the true interfering frequency.',
      solution:[
        {text:'The permitted gain is 0.030/1.5 = 0.020. Increasing corner frequency increases the gain at this tone.',math:String.raw`1+(1800/f_c)^2\ge 50^2`},
        {text:'Solve the limiting equality.',math:String.raw`f_{c,\max}=1800/\sqrt{2499}=36.0072\ \mathrm{Hz}`},
      ],
      check:'A compatible passband still needs a separate check. A filter this narrow may attenuate useful signals.',
    }},
  ],
} satisfies Assessment
