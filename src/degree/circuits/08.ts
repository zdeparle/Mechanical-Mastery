import figures from '../figures/circuits/08'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Sinusoids, phasors and AC power',
  question:'A coil draws 2 A from a 24 V sinusoidal source. Why can the meter report less than 48 W of heating?',
  goals:['Convert a sinusoid to an RMS phasor with a declared phase reference.','Use complex impedance to solve a steady series circuit.','Separate average power from apparent and reactive power.'],
  needs:['Complex arithmetic, trigonometric averages and derivatives.','Capacitor and inductor laws.'],workshop:'02-03',
  onPaper: {
    after: 'Can a wattmeter distinguish a leading current from a lagging one?',
    title: 'Identify a sealed series load',
    ask: 'Can voltage, current and real power identify the reactive element? A sealed load contains a resistor in series with either an ideal capacitor or an ideal inductor. At 600 rad/s it draws 2 A RMS from 26 V RMS and absorbs 20 W. Decide what is identifiable before using a further observation that current lags voltage.',
    steps: [
      {
        text: 'The resistor absorbs all of the real power. The voltage and current magnitudes give the length of the impedance phasor.',
        math: 'R=\\frac{20}{2^2}=5\\ \\Omega,\\qquad |Z|=\\frac{26}{2}=13\\ \\Omega',
      },
      {
        text: 'Both possible signs of the reactance fit those readings. Current lag selects the positive sign and therefore the inductive model.',
        math: '\\begin{aligned}X&=\\pm\\sqrt{13^2-5^2}=\\pm12\\ \\Omega\\\\L&=\\frac{12}{600}\\ \\mathrm H=20\\ \\mathrm{mH}\\end{aligned}',
      },
    ],
    verify:
      'A capacitor of 1/(600 × 12) F, about 139 μF, would give the opposite phase sign at the same current and power. A change in frequency could distinguish the two models independently.',
  },
  sections:[
    s('Separate the oscillation from the amplitude',
      t('In sinusoidal steady state, a linear time-invariant circuit driven at one angular frequency responds at that same frequency once natural transients have decayed. Use cosine as the reference and let j² = −1. The real part of a rotating complex quantity reconstructs the physical signal.'),
      t('Here phasor magnitudes are root-mean-square values. For a sinusoid with zero DC offset, the RMS magnitude is peak amplitude divided by √2. The factor comes from averaging cos² over a period.',String.raw`v(t)=\sqrt{2}\,\Re\{\tilde V e^{j\omega t}\},\qquad \tilde V=V_{\rm rms}e^{j\phi}`),
      t('Phasors at a common frequency can be added as complex numbers. Convert to rectangular components before adding quantities at different phases. Signals at different frequencies require separate solutions followed by reconstruction in time.')),
    s('Turn the derivative into multiplication',
      t('Differentiating the common exponential multiplies it by jω. Applying this rule to v = L di/dt and i = C dv/dt gives the impedance of each element. Define impedance as phasor voltage divided by phasor current under passive references.',String.raw`Z_R=R,\qquad Z_L=j\omega L,\qquad Z_C=\frac{1}{j\omega C}=-\frac{j}{\omega C}`),
      t('Series impedances add. Parallel admittances, the reciprocals of impedances, add. In a positive series reactance the current lags voltage. A net capacitive reactance gives a leading current.'),
      t('The magnitude of R + jX is √(R² + X²). Use the signs of both components when finding its angle. A series inductor and capacitor can have large individual voltage magnitudes that nearly cancel as phasors.')),
    s('Average the product rather than the signals',
      t('Two zero-mean sinusoids can have positive average power. Multiplying their time signals produces a constant term and a term oscillating at twice the frequency. The latter averages to zero over a full period. In detail, 2cos A cos B = cos(A − B) + cos(A + B). With both signals at frequency ω, the difference term holds the phase offset and the sum term oscillates at 2ω. The factor of two comes from multiplying two peak values expressed via RMS.'),
      t('For RMS phasors define complex power using the conjugate current. With φ equal to the voltage phase minus the current phase, its real part P is average power and the imaginary part Q is reactive power.',String.raw`S=\tilde V\tilde I^{*}=P+jQ,\qquad P=V_{\rm rms}I_{\rm rms}\cos\phi,\qquad Q=V_{\rm rms}I_{\rm rms}\sin\phi`),
      t('The magnitude |S| is apparent power in volt-amperes. For sinusoidal voltage and current the power factor is P/|S|. An ideal inductor exchanges field energy each cycle while its average absorbed power is zero. A resistive winding still dissipates I²R.')),
    {title:'Can a wattmeter distinguish a leading current from a lagging one?',steps:[
      {text:'An unknown linear load draws 1.00 A RMS and absorbs 9.00 W at 15 V RMS and 1000 rad/s. Take the voltage as the phase reference. In a second simulation an ideal 20 μF capacitor lies across the load. The source maintains the same voltage.'},
      {text:'The wattmeter identifies the in-phase current. Its perpendicular component has two possible signs.',
        math:'\\Re I=9/15=0.60\\ \\mathrm A,\\qquad\\Im I=\\pm\\sqrt{1^2-0.60^2}=\\pm0.80\\ \\mathrm A'},
      {text:'The capacitor adds a leading current. Add phasors before taking the new magnitude.',
        math:'I_C=j\\omega C V=j0.30\\ \\mathrm A,\\qquad |I+I_C|=\\sqrt{0.60^2+(\\pm0.80+0.30)^2}'},
      {text:'A second reading of 0.781 A selects the negative sign. The original load current lagged. The leading alternative predicts 1.253 A. In either case the ideal capacitor leaves the average power at 9 W.'}
    ]}
  ],
  worked:[
    ex('Reconcile peak and RMS readings','A sensor output is 4 cos(200t + π/6) V. Find the RMS voltage, frequency and phase relative to cos(200t).',[
      t('The peak voltage is 4 V, giving RMS 4/√2 = 2.828 V. Angular frequency is 200 rad/s, or 31.83 Hz.'),
      t('The phase is +π/6 rad, or +30°. With the stated convention the phasor has magnitude 2.828 at +30°.')],
      'The peak-to-peak voltage is 8 V, a third way an instrument might report amplitude.'),
    ex('Solve a series winding','At a chosen frequency a winding has impedance 6 + j8 Ω. An applied 20 V RMS is the phase reference. Find current and heating.',[
      t('The magnitude is 10 Ω and the angle is +53.13°. Dividing voltage by impedance gives 2 A RMS at −53.13°, or 1.2 − j1.6 A.'),
      t('With the 6 Ω term representing winding loss, heating is 2² × 6 = 24 W. Complex power is 20(1.2 + j1.6) = 24 + j32 VA.')],
      'The magnitude 40 VA is also 20 V × 2 A. Power factor is 0.60 lagging.'),
    ex('Subtract series reactances','A 1000 rad/s source drives R = 12 Ω, L = 20 mH and C = 100 μF in series. Find the complex impedance.',[
      t('The inductor contributes j20 Ω. The capacitor contributes −j10 Ω.'),
      t('The total is 12 + j10 Ω, magnitude 15.62 Ω with angle 39.81°.')],
      'The net positive reactance makes current lag the applied voltage.')
  ],
  practice:[
    num('A zero-offset sinusoidal voltage reaches 10 V peak. Find RMS voltage.','RMS voltage','V',Math.sqrt(50),.002,'Use the square root of the average of the square.',[
      t('Mean square is 100/2 V². Its square root is 7.071 V.')],
      'An average of the unsquared signal would give zero.',[[5,'Divide peak by √2 for a sine wave.']]),
    num('Find the positive reactance of an ideal 40 mH inductor at 50 Hz.','Inductive reactance','Ω',2*Math.PI*50*.04,.002,'First form angular frequency in rad/s.',[
      t('Compute 2π × 50 × 0.040 = 12.566 Ω.')],
      'An inductive reactance grows in proportion to frequency.',[[2,'Convert cycles per second to radians per second before multiplying by L.']]),
    num('A single-phase sinusoidal load operates at 24 V RMS. Its current is 2 A RMS entering the positive terminal at power factor 0.80 lagging. Find the real power absorbed by the load.','Average power','W',38.4,.01,'Multiply apparent power by power factor.',[
      t('The apparent power is 48 VA. Its real component is 0.80 × 48 = 38.4 W.')],
      'For the stated lag, reactive power is positive under passive references.',[[48,'The voltage and current are out of phase. Account for their displacement.']]),
    decide('An ideal capacitor is driven by a nonzero sinusoidal voltage in steady state. Which statement describes its current and average power?',[
      ['Current lags by 90° and heat is generated continuously.','For a capacitor the current is proportional to the voltage derivative.'],['Current leads by 90° and average absorbed power is zero.','Energy is alternately stored and released over each period.'],['Current is zero and the average power vanishes.','Zero average power does not imply zero instantaneous current.']],1,'Differentiate a cosine voltage and compare phases.',[
      t('The derivative of cosine is a cosine advanced by 90°. The average power contains the factor cos 90° = 0.')],
      'Real devices can also have resistive losses.')
  ],
  assignment:assignment('Identify a coil from three readings','A stationary actuator is approximated by an ideal series R and L with no mechanical output. The sine test gives 12.0 V RMS, 0.60 A RMS and 4.32 W average input at 100 Hz. Assume negligible core loss and constant component values.',
    ['Infer resistance, impedance magnitude and inductance.','Predict RMS current and average input at 200 Hz under the same RMS voltage.','Explain why this result would need a new model if the armature started moving.'],
    [t('R = 4.32/0.60² = 12 Ω and |Z| = 12/0.60 = 20 Ω. The magnitude of reactance is √(400 − 144) = 16 Ω. The stated inductive model selects the positive sign. The three readings alone would also fit a series capacitor with reactance −16 Ω at 100 Hz. Thus L = 16/(200π) = 25.46 mH.'),
     t('At twice the frequency X = 32 Ω and |Z| = √1168 = 34.18 Ω. The predicted current is 0.351 A and power is 12 × 144/1168 = 1.48 W.'),
     t('Motion can change inductance and exchange mechanical work through the field. Real power at the terminals could then include mechanical output. Check current phase, motion and temperature independently before inferring resistance from watts.')]),
  readings:[reading("MIT 6.002 · Sinusoidal steady state","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l16/",'Reconstruct the real sinusoid from the phasor convention used in the notes.'),reading("MIT 6.002 · The impedance model","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l17/",'Check why inductive and capacitive reactance have opposite signs.'),reading("MIT 6.002 · Energy and power","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l22/",'Verify the average power formula using a cycle integral.')]
} satisfies Week
