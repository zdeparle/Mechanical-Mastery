import figures from '../figures/circuits/11'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Operational amplifiers and sensor gain',
  question:'A strain signal needs a hundredfold increase. Why can a circuit with the correct resistor ratio report a perfectly flat trace?',
  goals:['Derive closed-loop gain using current balance at the input.','Check input range, output swing and speed before trusting the result.','Refer common-mode response and offset to an equivalent input error.'],
  needs:['Kirchhoff’s current law and resistor dividers.','Distinguishing a voltage difference from a potential relative to ground.'],
  sections:[
    s('Test the conditions for a virtual short',
      t('An operational amplifier senses the difference between its noninverting and inverting inputs. In a simple low-frequency model the open-loop gain A is large and positive. A positive difference commands a positive output A(v₊ − v₋) in this model. The output clips if that command exceeds the available swing. Feedback can reduce the difference before clipping occurs.'),
      t('Suppose a fraction β of the output returns to the inverting input. A small positive output disturbance now reduces the input difference. Solving the linear loop shows why the input voltages approach one another.',String.raw`v_o=A(v_i-\beta v_o),\qquad \frac{v_o}{v_i}=\frac{A}{1+A\beta}`),
      t('With stable negative feedback, adequate loop gain and a feasible output, use v₊ ≈ v₋. High input impedance gives a separate approximation of negligible input current. The input pins have no conducting short between them. Positive feedback, saturation or excessive frequency can defeat the voltage approximation.')),
    s('Use the input node as a current balance',
      t('In the noninverting connection, put Rg from the minus input to the reference and Rf from output to minus input. The plus input senses the signal. Equate the resistor currents to get a gain about that reference.',String.raw`\frac{v_i-v_{\rm ref}}{R_g}=\frac{v_o-v_i}{R_f},\qquad v_o-v_{\rm ref}=\left(1+\frac{R_f}{R_g}\right)(v_i-v_{\rm ref})`),
      t('In the inverting connection the plus input is at the reference. The source drives the minus node through Rin. Its entire signal current flows into the feedback resistor in the ideal model.',String.raw`v_o-v_{\rm ref}=-\frac{R_f}{R_{\rm in}}(v_i-v_{\rm ref})`),
      t('The inverting circuit draws current through Rin even with an ideal amplifier. Include source resistance there. A noninverting buffer ideally draws no signal current and can isolate a high-resistance sensor from a load.')),
    {title:'Where does the inverting input go after clipping?',steps:[
      {text:'In a low-frequency inverting stage the plus input is fixed at 0.80 V. A 1.40 V ideal input drives the minus node through 2 kΩ. Feedback is 4 kΩ. Take negligible input currents, very high positive gain and a hard output range of 0.20 to 3.00 V. Assume both inputs stay within their working range.'},
      {text:'First try the linear solution. It demands a voltage outside the available swing, making the lower limit a candidate.',
        math:'v_{o,\\rm trial}=0.80-2(1.40-0.80)=-0.40\\ \\mathrm V'},
      {text:'Fix the output at 0.20 V and solve for the unknown minus node from its resistor currents. The voltage-equality assumption has been removed.',
        math:'\\frac{v_--1.40}{2}+\\frac{v_--0.20}{4}=0\\ \\Rightarrow\\ v_-=1.00\\ \\mathrm V'},
      {text:'The differential input is now −0.20 V. Its sign drives the amplifier toward the lower limit, confirming this branch. A measured minus node near 1.00 V would support the clipping explanation.'}
    ]},
    s('Translate the data sheet into a measurement error',
      t('For a differential front end let vd = v₊ − v₋ and vcm = (v₊ + v₋)/2. Differential gain Ad amplifies the desired signal. Residual common-mode gain Acm can turn a change shared by both leads into an output error.',String.raw`\Delta v_o=A_d\Delta v_d+A_{cm}\Delta v_{cm},\qquad {\rm CMRR}=\left|\frac{A_d}{A_{cm}}\right|`),
      t('A ratio stated in decibels equals 20 log₁₀(CMRR). Divide a common-mode change by the linear ratio to estimate its input-referred error. Input offset can add another small differential voltage even at zero load.'),
      t('Check the allowable input common-mode interval, then compare your required output against the specified swing at the intended load. For output v = V₀ + Vp sin(2πft), the peak slope is 2πfVp at a crossing of its mean V₀. A faithful response needs at least this slew rate and adequate closed-loop bandwidth. Clipping, rounded peaks and constant-slope ramps give different diagnostic clues.'))
  ],
  worked:[
    ex('Pick the feedback resistor','A noninverting stage has a grounded reference and Rg = 1 kΩ. Map 60 mV to 2.40 V. Ignore loading.',[
      t('The required gain is 2.40/0.060 = 40. The feedback ratio is one less than the gain.'),
      t('Choose Rf = 39 kΩ. At full input the lower leg carries 60 μA and the feedback drop is 2.34 V.')],
      'Each resistor current is 60 μA. The amplifier still needs to sense inputs near ground.'),
    ex('Locate the first clipped input','An inverting stage has a 2.0 V reference, Rin = 10 kΩ and Rf = 40 kΩ. The output can span 0.2 to 3.8 V. Find the input interval with an unclipped output under the ideal linear model.',[
      t('The permissible output departure from reference is ±1.8 V. The gain about reference is −4.'),
      t('The input can depart by at most 0.45 V. From 1.55 V to 2.45 V input, the output falls from 3.8 V to 0.2 V.')],
      'At 2.0 V input the output returns to 2.0 V.'),
    ex('Refer interference back to the bridge','An instrumentation stage has Ad = 200 and CMRR = 80 dB at the interference frequency. Both bridge leads move by 0.20 V together. Estimate the output error magnitude.',[
      t('The linear ratio is 10⁴. A 0.20 V common change looks like 20 μV of differential input.'),
      t('The output error magnitude is 200 × 20 μV = 4 mV.')],
      'The error can be appreciable even when both wires see the same disturbance.')
  ],
  practice:[
    num('The plus input senses 0.20 V. A 10 kΩ feedback resistor and a 1 kΩ resistor to ground meet at the minus input. Assume ideal linear operation. Find the output.','Output','V',2.2,.001,'Find the fraction of output reaching the inverting node.',[
      t('The lower leg sees 1/11 of the output. Requiring 0.20 V there gives 2.20 V.')],
      'The two input voltages are equal in this idealized state.',[[2,'The noninverting gain includes a unity term.']]),
    num('An inverting stage uses a grounded reference, ±5 V supplies, Rin = 4 kΩ and Rf = 20 kΩ. A stiff source applies 0.30 V. Assume linear operation. Find the signed output.','Output','V',-1.5,.001,'The input current must leave the summing node through the feedback path.',[
      t('The current is 75 μA. Its feedback drop is 1.50 V from the zero-volt node toward the output. The output is −1.50 V.')],
      'A positive input causes a negative output shift.',[[1.5,'Mark which end of the feedback resistor is at the higher potential.']]),
    decide('A negative-feedback op-amp circuit is predicted to give 4.40 V in linear operation. Under this load the amplifier can deliver at most 3.90 V. Which assumption must be revisited?',[
      ['The input voltages are nearly equal.','The feedback loop cannot produce the predicted output. The input difference can grow.'],['Kirchhoff’s current law holds.','The current balance still applies in saturation.'],['The feedback resistor has positive resistance.','The limiting behavior arises in the amplifier.']],0,'Ask what would have to change to reduce the input difference.',[
      t('Once the output reaches its upper limit it cannot push the feedback node any higher. Solve with the output constraint in place.')],
      'An input that keeps rising during an output plateau is evidence of clipping.'),
    num('An amplifier has differential gain 100 and a linear CMRR of 20,000. Both sensor leads rise by 0.40 V with unchanged differential voltage. Estimate the magnitude of the output change.','Output error','mV',2,.002,'Divide by common-mode rejection to get input-referred error, then apply differential gain.',[
      t('The apparent differential input change is 20 μV. Multiplying by 100 gives 2 mV.')],
      'The common-mode gain magnitude is 0.005.')
  ],
  assignment:assignment('Find the missing peak','A differential sensor produces ±12 mV about a 2.0 V common-mode level. A front end adds a 1.65 V output reference after multiplying the differential signal by a positive gain. Its valid input common-mode range is 1 to 3 V for this operating case. Its usable output is 0.15 to 3.15 V. Available gains are 100 and 150. A sinusoidal measurement can reach 2 kHz. The amplifier slew limit is 0.020 V/μs.',
    ['Compare both requested output intervals with the output limits.','Compute the peak slope for the feasible choice.','Predict the output change for a 50 μV differential input offset and describe a test for a false plateau.'],
    [t('With gain 100 the output spans 0.45 to 2.85 V. Gain 150 demands −0.15 to 3.45 V and clips at both ends. The common-mode input is inside its stated interval.'),
     t('The 1.2 V peak at 2 kHz requires 2π × 2000 × 1.2 = 15,080 V/s, or 0.0151 V/μs. This passes the peak-slope check. Frequency response and settling remain separate checks.'),
     t('A +50 μV differential offset adds +5 mV at gain 100. The shifted interval is 0.455 to 2.855 V. This offset changes the mean and the headroom while leaving the sinusoidal slope unchanged. Compare the two gains with the same slow input sweep in a model or recorded test. A plateau at the specified output limits that disappears when gain is reduced implicates headroom.')]),
  readings:[reading("MIT 6.002 · The operational amplifier abstraction","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l19/",'Check which conditions justify treating both inputs as having equal voltage.'),reading("MIT 6.002 · Operational amplifier circuits","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l20/",'Reconstruct the sign and resistor ratio of each feedback configuration.'),reading("MIT 6.002 · Op-amps positive feedback","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l21/",'Contrast linear negative feedback with a regenerative comparator.')]
} satisfies Week
