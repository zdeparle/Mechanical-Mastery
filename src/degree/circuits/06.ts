import figures from '../figures/circuits/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'First-order transients and switching',
  question:'A displacement reading is consistently low when the controller polls quickly. How long must the signal settle before the next sample?',
  goals:['Obtain a time constant from the network seen by a storage element.','Solve an RC or RL response from its initial and steady values.','Translate a specified error band into a minimum settling time.'],
  needs:['Initial capacitor voltage and inductor current.','First-order differential equations and logarithms.'],workshop:'11-04',
  sections:[
    s('Reduce the network after the switch moves',
      t('Consider a capacitor connected after switching to a constant Thévenin source V∞ through a finite positive resistance Rth. A negative active resistance would produce growth in the same linear model. Solve for that source in the post-switch configuration. Carry the actual capacitor voltage from just before the switch when current is bounded.'),
      t('The resistor current enters the capacitor. Equating the two laws yields a differential equation whose departure from equilibrium decays at a rate proportional to the departure itself.',String.raw`C\frac{dv}{dt}=\frac{V_\infty-v}{R_{\rm th}},\qquad \tau_C=R_{\rm th}C`),
      t('For a series RL circuit, Kirchhoff’s voltage balance gives L di/dt = Vs − Ri. The final current is Vs/R and the time constant is L/R. More resistance speeds a free RL decay while slowing an RC charge for the respective single-element models.')),
    s('Reuse the same response in different physical systems',
      t('Let x denote capacitor voltage or inductor current. Subtract the constant final value x∞. Integrating the resulting homogeneous equation gives the response from a known initial condition.',String.raw`x(t)=x_\infty+[x(0^+)-x_\infty]e^{-t/\tau}`),
      t('At one time constant, 36.8% of the original difference remains. For a rising step from zero the output has reached 63.2% of its final value. With a nonzero initial state apply these percentages to the change.'),
      t('Check the initial derivative (x∞ − x₀)/τ. The tangent at the start intersects the final-value line one time constant later. This provides a quick graphical check on both the sign and the timescale.')),
    s('Write the measurement error in the requested units',
      t('For a nonzero initial step, positive τ and 0 < f < 1, a monotonic single-pole transient reaches a residual fraction f after a finite wait. If the initial error is already inside the band, no settling time is needed. An exact zero residual for a nonzero step would take indefinitely long. Smaller tolerances cost time logarithmically.',String.raw`\frac{|x(t)-x_\infty|}{|x(0^+)-x_\infty|}=e^{-t/\tau}\le f,\qquad t\ge-\tau\ln f`),
      t('For an absolute error requirement, divide the allowed error by the largest possible initial step to find f. If a multiplexer switches between sensors, that largest step depends on the previous channel as well as the next one.'),
      t('A measured trace with a slow second tail, overshoot or a clipped slope may need another state or a nonlinear model. A time constant fitted at one point cannot validate the full settling interval.')),
    {title:'Does the first switching cycle predict the later peaks?',steps:[
      {text:'A simulated capacitor starts discharged. It approaches 8 V for τ ln 2, then 2 V for τ ln 4, repeating forever. Assume the same positive time constant τ in each interval and no switching impulse. Does a 5 V threshold remain untriggered?'},
      {text:'The first high interval ends at 4 V. In later cycles call the starting voltage x and the high endpoint y. Pass the actual endpoint into the low interval.',
        math:'y=8+\\tfrac12(x-8),\\qquad x_{\\rm next}=2+\\tfrac14(y-2)'},
      {text:'In periodic operation the starting value repeats. Substitution gives a fixed point. The coefficient 1/8 shrinks the remaining difference each cycle.',
        math:'x=2.5+x/8\\ \\Rightarrow\\ x=20/7\\ \\mathrm V,\\qquad y=38/7\\ \\mathrm V'},
      {text:'The eventual peak is about 5.43 V. Already the first low interval ends at 2.5 V, so the second peak reaches 5.25 V. A check confined to startup would miss the threshold crossing.'}
    ]}
  ],
  worked:[
    ex('Include both divider legs','A 12 V source connects through 6 kΩ to a node with 3 kΩ and 1 μF in parallel to ground. The capacitor starts discharged. Find the response at 4 ms.',[
      t('The final divider voltage is 4 V. Suppressing the source leaves 6 kΩ in parallel with 3 kΩ, giving 2 kΩ and τ = 2 ms.'),
      t('After two time constants v = 4(1 − exp(−2)) = 3.459 V.')],
      'The initial slope is 4 V/2 ms = 2000 V/s, consistent with 2 mA into 1 μF.'),
    ex('Recover a winding current','A 30 mH winding and 6 Ω resistance form a closed source-free loop after switching. Initial current is 2 A. When does it fall to 0.20 A?',[
      t('The time constant is 0.030/6 = 5 ms. The remaining current fraction is 0.10.'),
      t('The crossing occurs at −5 ln(0.10) = 11.51 ms.')],
      'At that instant only 1% of the initial magnetic energy remains.'),
    ex('Use an absolute error budget','A circuit has τ = 0.40 ms. Switching channels can change the final reading by 4 V. Find the minimum time to reduce the residual below or equal to 2 mV.',[
      t('The permitted fraction is 0.002/4 = 0.0005.'),
      t('The minimum is 0.40 ln(2000) ≈ 3.04036 ms. With a timing increment of 0.01 ms choose 3.05 ms. The 3.04 ms setting leaves about 2.002 mV and just misses the requirement.')],
      'The common five-time-constant estimate leaves about 27 mV on a 4 V step.')
  ],
  practice:[
    num('A 2 μF capacitor sees a post-switch Thévenin resistance of 2.2 kΩ. Find the RC time constant.','Time constant','ms',4.4,.002,'Multiply resistance by capacitance in SI, then convert time.',[
      t('The product 2200 × 2 × 10⁻⁶ = 0.0044 s is 4.40 ms.')],
      'One kilohm times one microfarad equals one millisecond.'),
    num('A signal starts at 1 V and approaches 5 V with one positive time constant. Find its value at t = τ.','Voltage','V',5-4/Math.E,.001,'Scale the remaining gap from the final value by exp(−1).',[
      t('The gap starts at 4 V. One time constant later the signal is 5 − 4/e = 3.5285 V.')],
      'The initial voltage was already 1 V.',[[5*(1-1/Math.E),'That expression assumes a zero initial voltage.']]),
    decide('In a source-free series RL loop with positive initial current and positive resistance, the resistance doubles at fixed inductance. How does the time to reach 10% of the initial current change?',[
      ['It doubles.','The relation RC applies to a different storage element.'],['It stays the same.','The initial stored energy alone cannot determine how fast it is dissipated.'],['It halves.','The time is (L/R) ln 10.']],2,'Derive the coefficient of current in the free-response equation.',[
      t('The decay rate R/L doubles. The same fractional current remains after half the original interval.')],
      'At the same initial current the resistor also dissipates twice the initial power.'),
    num('A first-order sensor has τ = 10 ms. How long must it settle to leave 1.00% of its initial step as error?','Settling time','ms',10*Math.log(100),.005,'Solve exp(−t/τ) = 0.0100.',[
      t('The time is 10 ln(100) = 46.052 ms.')],
      'At five time constants the residual is about 0.674%.')
  ],
  assignment:assignment('Audit a channel scan','A logger connects a sampling capacitor of 50 nF to each sensor through 1.0 kΩ switch resistance. Sensor A has 1.0 kΩ source resistance and sensor B has 9.0 kΩ. The switch dwell is 1.0 ms per channel. The largest initial change is 3.0 V. Require a residual no larger than 3 mV. Neglect charge injection, leakage and other capacitance.',
    ['Predict the residual at the existing dwell for both sources.','Find a common dwell that satisfies both and the maximum two-channel scan rate if overhead vanishes.','Suggest a circuit change if retaining the original scan rate matters more than component count.'],
    [t('A sees 2.0 kΩ and τ = 0.10 ms, leaving 3 exp(−10) V = 0.136 mV. B sees 10 kΩ and τ = 0.50 ms, leaving 3 exp(−2) V = 406 mV.'),
     t('The limiting dwell is 0.50 ln(1000) = 3.454 ms for B. With equal dwell the fastest complete two-channel scans occur at about 144.76 per second before overhead.'),
     t('A buffer on B could reduce its effective source resistance. For 1 ms dwell the total must be at most 0.001/(50 × 10⁻⁹ ln 1000) ≈ 2895.30 Ω. Subtract 1000 Ω for the switch. An integer-ohm source specification must stay at or below 1895 Ω. Rounding the source limit up to 1.90 kΩ would leave about 3.03 mV. Verify the buffer’s own settling and capacitive-load behavior.')]),
  readings:[reading("MIT 6.002 · Capacitors and first-order systems","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l12/",'Derive the first-order equation from the branch current.'),reading("MIT 6.002 · State and memory","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l14/",'Keep the initial condition when changing the circuit at a switching event.')]
} satisfies Week
