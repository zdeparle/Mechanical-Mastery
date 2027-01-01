import figures from '../figures/circuits/07'
import {withWords} from '../unitWords'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Second-order circuits and resonance',
  question:'An angle sensor shows a short train of oscillations after a mechanical stop. Could the electrical circuit alone produce the ringing?',
  goals:['Derive the series RLC differential equation and its mechanical analog.','Calculate natural frequency, damping ratio and damped frequency.','Separate a free ring-down from a frequency-response peak.'],
  needs:['Linear second-order differential equations.','Stored field energy and switching conditions.'],workshop:'07-03',
  sections:[
    s('Use charge as a mechanical coordinate',
      t('Consider a resistor R, inductor L and capacitor C in series with a voltage source. Reference the common current into the positive capacitor terminal. Use the plate charge q as the coordinate, so current is its first time derivative.'),
      t('Sum the three passive voltage drops around the loop. The inductor supplies the second derivative, the resistor the velocity-like term and the capacitor a restoring term.',String.raw`L\ddot q+R\dot q+\frac{q}{C}=v_s(t)`),
      t('Compare with m ẍ + c ẋ + kx = F. The correspondences are L with mass, R with damping and 1/C with stiffness. The initial charge and initial current set the two independent initial conditions.')),
    s('Find the poles before interpreting a trace',
      t('Divide the equation by L and compare coefficients with the normalized oscillator. The undamped natural angular frequency and damping ratio for this series topology are',String.raw`\omega_n=\frac{1}{\sqrt{LC}},\qquad \zeta=\frac{R}{2}\sqrt{\frac{C}{L}},\qquad R_{\rm crit}=2\sqrt{\frac{L}{C}}`),
      t('For 0 < ζ < 1, the free response rings under an exponentially decaying envelope. The frequency within that envelope is lower than the undamped natural frequency.',String.raw`\omega_d=\omega_n\sqrt{1-\zeta^2},\qquad A_{\rm env}(t)=A_0 e^{-Rt/(2L)}`),
      t('The characteristic roots are −ζωₙ ± ωₙ√(ζ² − 1). For 0 < ζ < 1 their imaginary parts set the ringing frequency and their common real part sets the decay. Critical damping gives a repeated root at −ωₙ, with response (A + Bt)exp(−ωₙt). Greater positive resistance gives two negative real roots. The resistance here includes series source and winding resistances. A parallel resistor connected across the capacitor would require a fresh equation.')),
    s('Choose the observation as carefully as the excitation',
      t('During free oscillation energy trades between the electric field and the magnetic field. With the source set to zero the total stored energy decreases at rate Ri² for a positive resistor. This gives a direct check on a simulated trace.'),
      t('Under fixed-amplitude sinusoidal voltage, series current peaks where the inductive and capacitive reactances cancel, at ωn for constant positive R. The capacitor voltage has another response because its magnitude also depends on frequency.'),
      t('For capacitor voltage divided by source voltage, the squared denominator is (1 − r²)² + (2ζr)² with r = ω/ωn. Differentiate the squared denominator to obtain 4r(r² + 2ζ² − 1). For 0 < ζ < 1/√2 it has a minimum at positive r = √(1 − 2ζ²). At larger damping the minimum is at zero frequency. At ζ = 0 the ideal undamped circuit driven at resonance has no bounded sinusoidal steady state. A free ring-down is possible even without a distinct capacitor-voltage peak.')),
    {title:'Can a second ring-down disprove the model?',steps:[
      {text:'An unforced series RLC trace has envelope decay rate 1400 per second and damped frequency 4800 rad/s. Adding 64 Ω in series gives a decay rate of 3000 per second and a reported frequency of 4400 rad/s. Treat the fitted quantities as exact. Could only the resistance have changed?'},
      {text:'Under that hypothesis subtract the decay rates to eliminate the unknown original resistance. Then recover it from the first trace.',
        math:'3000-1400=\\frac{64}{2L}\\ \\Rightarrow\\ L=20\\ \\mathrm{mH},\\quad R=2L(1400)=56\\ \\Omega'},
      {text:'For a pole pair −α ± jωd, the squared distance from the origin is 1/(LC). Use the first trace to determine this common quantity.',
        math:'\\omega_n^2=1400^2+4800^2=5000^2\\ \\mathrm{s^{-2}},\\qquad C=2.00\\ \\mathrm{\\mu F}'},
      {text:'The second trace should ring at √(5000² − 3000²) = 4000 rad/s. The 4400 rad/s report contradicts the unchanged LC model. Check the second connection and whether both fits follow the same mode.'}
    ]}
  ],
  worked:[
    ex('Read the three frequencies','A series network has L = 10 mH, C = 1 μF and R = 100 Ω. Find ωn, ζ and ωd. Compare with the capacitor-voltage peak.',[
      t('The product LC is 10⁻⁸ s², so ωn = 10,000 rad/s. Critical resistance is 200 Ω and ζ = 0.50.'),
      t('The free oscillation frequency is 8660 rad/s. The capacitor-voltage peak is 10,000√(1 − 2 × 0.5²) = 7071 rad/s. The series current peak is at 10,000 rad/s.')],
      'The three frequencies answer three distinct measurement questions.'),
    ex('Fit a decay rate','Two successive positive maxima of an unforced capacitor voltage about equilibrium are 4.0 V and 2.0 V, 2.00 ms apart. With L = 30 mH, estimate total series resistance.',[
      t('The two positive maxima occur at the same phase one damped period apart. The oscillating factor cancels in the ratio, leaving the envelope ratio 2/4 = 0.50. Solve exp(−α × 0.002) = 0.50 to obtain α = 346.57 per second.'),
      t('Use R = 2Lα = 20.79 Ω.')],
      'Comparing peaks with opposite signs would require a half-period time interval and magnitudes.'),
    ex('Bound the current with energy','An ideal lossless series LC loop starts with 50 V across 1 μF and zero current in 10 mH. Find the largest current magnitude.',[
      t('Initial electric energy is ½ × 10⁻⁶ × 50² = 1.25 mJ. At maximum current the capacitor voltage is zero.'),
      t('Equate that energy to ½ × 0.010 I². The current magnitude is 0.50 A.')],
      'A passive series resistance reduces the first current maximum.')
  ],
  practice:[
    withWords(num('A series RLC circuit has L = 10 mH and C = 1 μF. Find the undamped natural frequency in cycles per second.','Natural frequency','Hz',10000/(2*Math.PI),.1,'Convert angular frequency by dividing by 2π.',[
      t('The inverse square root of LC gives 10,000 rad/s. The cyclic frequency is 1591.55 Hz.')],
      'The period is about 0.628 ms.',[[10000,'This is the angular frequency in rad/s.']])),
    num('What total series resistance gives critical damping for L = 50 mH and C = 20 μF?','Critical resistance','Ω',100,.05,'Set the damping ratio to one.',[
      t('Compute 2√(0.050/0.000020) = 100 Ω.')],
      'Count the winding and source resistance toward this total.'),
    num('A second series circuit has total R = 80 Ω, L = 6.4 mH and C = 1 μF. Find the damping ratio.','Damping ratio','',.5,.001,'Divide actual series resistance by the critical resistance.',[
      t('The critical resistance is 2√(0.0064/0.000001) = 160 Ω. The ratio is 80/160 = 0.50.')],
      'The two poles are complex with negative real parts.'),
    decide('A series RLC circuit has damping ratio 0.80. Compare its free response with its steady capacitor voltage during a fixed-amplitude source-voltage sweep. What is possible?',[
      ['Free oscillation with no positive-frequency gain peak.','The free response can oscillate below ζ = 1, while the voltage peak disappears above 1/√2.'],['No free oscillation at this damping ratio.','That threshold refers to one forced response.'],['A capacitor voltage peak at the free frequency.','The transfer function numerator depends on the observed quantity.']],0,'Compare the discriminant of the characteristic equation with the peak condition for voltage gain.',[
      t('The free response can oscillate because ζ = 0.80 is below one. For a capacitor voltage peak at positive frequency the squared frequency ratio would have to be 1 − 2ζ². Here that is −0.28, so the largest gain occurs at zero frequency.')],
      'Name the output and whether the source is still driving.')
  ],
  assignment:assignment('Separate two possible resonances','An instrument rings at 800 Hz after a stop. The electrical path can be modeled as a series RLC with L = 40 mH, C = 1 μF and total R = 40 Ω. A second recording with the mechanical input held fixed and an electrical step applied is possible. Assume an ideal voltage source and unchanged loading.',
    ['Find the predicted undamped and free damped frequencies and the envelope time constant.','Predict the change if a series resistor raises total R to 400 Ω.','Propose a comparison that could distinguish an electrical transient from a mechanical mode.'],
    [t('The undamped frequency is 5000/(2π) = 795.77 Hz. Critical resistance is 400 Ω, giving ζ = 0.10. The damped frequency is 791.79 Hz and the envelope time constant 2L/R is 2.00 ms.'),
     t('At 400 Ω the series model is critically damped. It predicts no free sinusoidal ringing, although the initial conditions determine the shape of the aperiodic transient.'),
     t('Compare a simulated or instrumented electrical step at fixed mechanical position with an independent mechanical displacement record. A feature that follows the electrical damping change but is absent in displacement supports the circuit explanation. A nearby frequency by itself cannot identify the cause.')]),
  readings:[reading("MIT 6.002 · Second-order systems","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l15/",'Compare the homogeneous solution with an oscillator driven by a step.'),reading("MIT 6.002 · The impedance model","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l17/",'Identify the frequency where the two series reactances cancel.')]
} satisfies Week
