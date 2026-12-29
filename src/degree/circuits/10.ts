import figures from '../figures/circuits/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Diodes, switches and inductive loads',
  question:'Why does a coil need a current path after the switch opens, and why can the choice of path change the release time of a mechanism?',
  goals:['Check a proposed diode state against its terminal conditions.','Estimate conduction losses from the on-state current.','Use the winding voltage to bound current decay after a switch opens.'],
  needs:['Passive voltage and current signs.','Stored magnetic energy and first-order decay.'],
  sections:[
    s('Assume a state, then test it',
      t('Mark diode voltage from anode to cathode and current into the anode. A constant-drop model has two branches. On the conducting branch the voltage is fixed at Vf and the current is nonnegative. On the blocking branch current is zero and voltage must stay below the forward threshold.'),
      t('Replace the rest of a resistive circuit by a positive resistance and a Thévenin voltage measured with the diode removed. For that model the two candidate solutions reduce to one expression.',String.raw`i_D=\max\left(0,\frac{V_{\rm th}-V_f}{R_{\rm th}}\right)`),
      t('The knee in this approximation is a modeling choice. A real diode has a continuous current curve, reverse leakage, temperature dependence and a reverse-voltage limit. Check which behavior matters before using a fixed drop.')),
    s('Separate an on-state estimate from a switching loss',
      t('A low-side n-channel MOSFET connects a load to the return. With enough gate-to-source drive, model the conducting channel by a resistance specified for that drive and temperature. The gate threshold only describes the onset of a small current.'),
      t('During a flat on interval, power is current squared times channel resistance. At duty fraction D with zero off current, average conduction loss follows by integrating over a full period.',String.raw`P_{\rm cond}=\frac{1}{T}\int_0^T i^2(t)R_{\rm on}\,dt=D I_{\rm on}^2R_{\rm on}`),
      t('If current ramps, use its mean square over the cycle. Transitions also cost energy when voltage and current overlap. A measured switching energy per cycle contributes that energy times the repetition frequency. Keep it separate from the conduction estimate.')),
    s('Follow the current into the clamp',
      t('For a stationary, linear coil, finite voltage implies continuous current. For a winding between the positive supply and a low-side switch, put the model diode’s cathode at the supply node and its anode at the switch node. It is reverse biased during energization and can conduct after opening. The switch node then rises above the positive supply. The original current direction through the winding persists as it decays.'),
      t('Let Vc be the positive opposing clamp drop in a source-free loop. The winding resistance R also opposes current. For R > 0 and Vc > 0 the shifted variable i + Vc/R decays exponentially. Thus i(t) = (I₀ + Vc/R)exp(−Rt/L) − Vc/R until its first zero. At that instant switch to the blocking branch to exclude an artificial current reversal.',String.raw`L\frac{di}{dt}=-Ri-V_c,\qquad t_0=\frac{L}{R}\ln\left(1+\frac{RI_0}{V_c}\right)`),
      t('As R approaches zero the decay time tends to LI₀/Vc. A larger opposing voltage accelerates release but raises the voltage across the open switch in this circuit. Check the peak and where the initial energy ½LI₀² goes. Armature motion and magnetic hysteresis can separate the electrical decay from the mechanical release.')),
    {title:'How much of the field energy reaches the clamp?',steps:[
      {text:'A simulated source-free loop has a 12 mH inductance, a 3 Ω resistance and a constant 3 V opposing clamp. Initial current is 1 A. The clamp blocks when that current first reaches zero. Ignore motion and other losses.'},
      {text:'At the first zero the inductor has delivered its initial 6 mJ. To find the clamp share, integrate the loop equation over the entire conducting interval. Let Q be the charge crossing the clamp.',
        math:'t_0=4\\ln 2\\ \\mathrm{ms}\\approx2.773\\ \\mathrm{ms},\\qquad LI_0=RQ+V_ct_0'},
      {text:'The resistor drop contributes resistance times charge. Subtract the clamp volt-seconds before dividing by resistance.',
        math:'Q=\\frac{LI_0-V_ct_0}{R}\\approx1.227\\ \\mathrm{mC},\\qquad E_c=V_cQ\\approx3.682\\ \\mathrm{mJ}'},
      {text:'The winding dissipates the remaining 2.318 mJ. Assigning the entire 6 mJ to the clamp gives a conservative upper bound for this model.'}
    ]}
  ],
  worked:[
    ex('Reject an inconsistent branch','A 0.40 V source feeds a diode anode through 200 Ω. Its cathode is grounded. Use a 0.65 V forward drop.',[
      t('Conduction would require (0.40 − 0.65)/200 = −1.25 mA, outside the forward branch.'),
      t('With current zero the resistor has no voltage drop. The resulting 0.40 V across the diode is below the threshold.')],
      'The model predicts zero current. Close to the knee, test sensitivity to the chosen forward drop.'),
    ex('Estimate the price of faster switching','A switch carries 3 A for 40% of every period through 0.05 Ω, with negligible off current. Transitions dissipate 15 μJ per full cycle. Find the losses at 8 kHz.',[
      t('Conduction loss is 0.40 × 9 × 0.05 = 0.18 W. Switching adds 15 × 10⁻⁶ × 8000 = 0.12 W.'),
      t('Together these account for 0.30 W. At 16 kHz with unchanged current, duty and transition energies, the estimate rises to 0.42 W.')],
      'The on-state term stays the same in this comparison.'),
    ex('Predict the first zero','A 30 mH coil carries 1.5 A. Its 4 Ω winding discharges into a constant 2 V opposing clamp. Find the first current zero.',[
      t('The initial slope is −(4 × 1.5 + 2)/0.030 = −266.7 A/s. The falling current reduces the resistive drop.'),
      t('The zero occurs after (0.030/4) ln(1 + 6/2) = 10.40 ms.')],
      'Extrapolating the initial slope would give 5.63 ms, an underestimate.')
  ],
  practice:[
    num('A source holds 3.6 V above ground. A 500 Ω resistor connects that source to the anode of a diode with grounded cathode. Use a constant 0.60 V drop. Find the current.','Forward current','mA',6,.002,'Find the voltage remaining across the resistor.',[
      t('With the diode on, the resistor carries (3.6 − 0.60)/500 = 0.006 A. This is positive, as required.')],
      'The two voltage drops add to 3.6 V.',[[7.2,'The diode takes a share of the supply voltage.']]),
    num('A fully enhanced switch carries a rectangular 3 A pulse for one quarter of each cycle and zero otherwise. Its channel resistance is 80 mΩ. Find the average conduction loss.','Loss','mW',180,.1,'Apply the duty fraction to instantaneous power.',[
      t('During each pulse the loss is 9 × 0.080 = 0.72 W. The cycle average is 0.18 W.')],
      'The rms current is 1.5 A.',[[45,'Squaring the average current loses the contribution from pulsing.'],[720,'That is the power while conducting.']]),
    decide('A coil carries steady current from a DC source. A reverse-biased diode lies across the winding. When the switch on the return side opens, what allows current to flow through the diode?',[
      ['The winding current reverses immediately.','An instantaneous current change would require a voltage impulse.'],['The winding voltage reverses at the original current.','The diode conducts on the return path and the winding delivers stored energy.'],['The source maintains the original winding voltage.','That polarity would keep the diode reverse biased.']],1,'Label the leads of the winding before and after opening.',[
      t('The winding changes from absorbing electrical energy to delivering it. The negative inductive voltage drives the current down.')],
      'A current trace begins the decay at the preswitch value.'),
    num('A 12 mH ideal inductor carries 0.8 A. A constant opposing voltage of 12 V appears at turnoff until the current reaches zero. Neglect all resistance. Find the decay time.','Time','ms',.8,.001,'Use the constant slope of current under constant voltage.',[
      t('The magnitude of the slope is 12/0.012 = 1000 A/s. Losing 0.8 A takes 0.0008 s.')],
      'The average current during the triangular pulse is 0.4 A.')
  ],
  assignment:assignment('Compare two release paths','In a simulated low-side drive, a 12 V supply feeds a 20 mH winding with 3 Ω resistance. The current at opening is 2 A. Two ideal clamps across the coil oppose the circulating current with constant drops of 1 V and 8 V. The electrical requirement is zero current within 5 ms. Limit the modeled switch voltage to 22 V. Ignore parasitic inductance and armature motion.',
    ['Compute both decay times and peak switch voltages.','Find the initial stored energy and an upper bound on average clamp dissipation at 10 identical releases per second.','Recommend a candidate for further testing and identify a measurement that could invalidate the choice.'],
    [t('The times are (20/3) ln 7 = 12.97 ms and (20/3) ln 1.75 = 3.73 ms. The switch sees supply plus clamp, 13 V and 20 V respectively. Only the second meets both modeled limits.'),
     t('Each event begins with 0.5 × 0.020 × 4 = 0.040 J. With a source-free loop and all winding energy lost before the next event, the clamp receives at most 0.40 W on average. The winding resistance absorbs part of that energy. Multiply the decay equation by i to get d(½Li²)/dt = −Ri² − Vci. Only the second loss term reaches the clamp. The assumed circulating path excludes the supply from this balance.'),
     t('The 8 V case has only 2 V of nominal voltage margin. Include parasitic voltage spikes and clamp tolerance in a waveform review. A mechanical release record is needed if the actual deadline concerns motion.')]),
  readings:[reading("MIT 6.002 · Nonlinear analysis","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l6/",'Compare a nonlinear device curve with the load line of a resistive source.'),reading("MIT 6.002 · Inside the digital gate","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l5/",'Identify the gate drive and the conducting channel in a switch model.'),reading("Texas Instruments · Faster switching of large inductive loads","https://www.ti.com/document-viewer/lit/html/SNVAA45",'Trace the demagnetization path and examine the voltage versus discharge-time tradeoff.')]
} satisfies Week
