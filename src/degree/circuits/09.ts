import figures from '../figures/circuits/09'
import {withWords} from '../unitWords'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Frequency response and filters',
  question:'A filter smooths a displacement signal but shifts the instant when the machine appears to reverse. How much smoothing is worth the delay?',
  goals:['Derive a first-order transfer function from a complex divider.','Evaluate sinusoidal gain and phase and read their limiting behavior.','Test passband and rejection requirements against a single-pole design.'],
  needs:['Complex impedance and RMS phasors.','Time constants and logarithms.'],workshop:'07-04',
  sections:[
    s('Select the output terminals',
      t('Connect an ideal voltage source, a resistor and a capacitor in series. Measure output across the capacitor with an ideal high-impedance instrument. In sinusoidal steady state form the ratio of output phasor to input phasor using impedances.'),
      t('Divide ZC by R + ZC and multiply numerator and denominator by jωC. The resulting low-pass response depends on frequency through a single dimensionless product.',String.raw`H(j\omega)=\frac{1}{1+j\omega RC},\quad |H|=\frac{1}{\sqrt{1+(\omega RC)^2}},\quad \phi=-\tan^{-1}(\omega RC)`),
      t('Measure across the resistor instead with the corresponding drop polarity and the numerator becomes jωRC. That high-pass output vanishes at zero frequency and approaches unity at high frequency. Moving the probe changes the transfer function.')),
    s('Mark the corner before drawing the slopes',
      t('The time constant τ = RC sets the corner angular frequency 1/τ. Cyclic frequency fc is 1/(2πRC). At the low-pass corner the amplitude ratio is 1/√2 and the phase is −45°.'),
      t('Express a voltage gain in decibels with 20 log₁₀ of the magnitude. Power ratios use 10 log₁₀. Relating a voltage ratio to a power ratio by squaring presumes equal real impedances at the points being compared.',String.raw`G_{\rm dB}=20\log_{10}|H|,\qquad |H|=10^{G_{\rm dB}/20}`),
      t('Far above its corner a first-order low-pass magnitude approaches fc/f. Each decade increase in frequency then removes about 20 dB. Near the corner use the full expression. Asymptotes alone would miss the 3.01 dB attenuation at fc.')),
    s('Translate a phase shift into a timing claim',
      t('For one sinusoid, a negative phase φ in radians can be represented by a positive lag −φ/ω, with the phase branch stated. That lag is frequency dependent. A general waveform contains several frequencies and may change shape.'),
      t('A finite load across the capacitor reduces the DC gain and changes the time constant. With series R and load RL, the DC gain is RL/(R + RL). Set the ideal source to zero to find the resistance seen by C. Both R and RL now connect the capacitor node to reference. The full gain is the loaded DC gain multiplied by 1/[1 + jω(R ∥ RL)C].'),
      t('For a sensor, test the smallest acceptable gain in the signal band, the largest permitted gain at a disturbance and the allowed lag. If these inequalities give disjoint intervals for fc, one pole cannot meet the specification.')),
    {title:'Can a phase limit decide the corner frequency?',steps:[
      {text:'A loaded single-pole low-pass has DC gain 0.90. At 30 Hz the absolute voltage gain must be at least 0.86 and phase lag at most 15°. At 1200 Hz require gain at most 0.10. Assume all limits inclusive and use the principal phase.'},
      {text:'Write the full magnitude as 0.90/√(1 + (f/fc)²). Raising the corner passes more of both tones. Squaring the positive gain limits gives a lower and an upper bound.',
        math:'\\frac{30}{\\sqrt{(0.90/0.86)^2-1}}\\le f_c\\le\\frac{1200}{\\sqrt{(0.90/0.10)^2-1}}'},
      {text:'The magnitude range is about 97.24 to 134.16 Hz. The phase test raises the lower endpoint.',
        math:'\\tan^{-1}(30/f_c)\\le15^\\circ\\ \\Rightarrow\\ f_c\\ge30/\\tan15^\\circ\\approx111.96\\ \\mathrm{Hz}'},
      {text:'At 120 Hz the signal gain is 0.8731, its phase is −14.04° and the interference gain is 0.08955. This nominal setting clears all three tests.'}
    ]}
  ],
  worked:[
    ex('Place a corner','Choose C = 0.10 μF and target an unloaded corner of 500 Hz. Find the ideal resistance and the corner using a 3.3 kΩ part.',[
      t('Rearrange to R = 1/(2πfcC) = 3183 Ω.'),
      t('For 3300 Ω the actual corner is 482.29 Hz using the nominal capacitor value.')],
      'The larger resistance makes the response slower, so the frequency falls.'),
    ex('Read a timing error','A 25 Hz signal passes through an ideal low-pass with fc = 100 Hz. Find magnitude, phase and equivalent lag of this sinusoid.',[
      t('The frequency ratio is 0.25. Magnitude is 1/√1.0625 = 0.9701, and phase is −atan(0.25) = −0.2450 rad.'),
      t('The associated lag is 0.2450/(2π × 25) = 1.56 ms.')],
      'This lag is close to the 1.59 ms time constant at this relatively low frequency.'),
    ex('Attach a finite input','A series 10 kΩ feeds a 100 nF capacitor and a 10 kΩ logger input in parallel. Find DC gain and the corner relative to DC gain.',[
      t('At DC the two resistors divide the source equally, giving 0.50. With the source suppressed the capacitor sees 5 kΩ.'),
      t('The effective time constant is 0.50 ms and the corner is 318.31 Hz. At the corner |Vout/Vin| is 0.354.')],
      'The unloaded estimate of 159.15 Hz would miss the change in both gain and bandwidth.')
  ],
  practice:[
    withWords(num('Find the unloaded low-pass corner for R = 1.0 kΩ and C = 1.0 μF in cycles per second.','Corner frequency','Hz',1000/(2*Math.PI),.02,'Convert 1/RC from radians per second.',[
      t('The time constant is 0.0010 s. Divide 1000 by 2π to get 159.15 Hz.')],
      'A tenfold increase in capacitance would divide this result by ten.',[[1000,'You found the angular corner in rad/s.']])),
    num('An ideal unity-DC-gain RC low-pass operates at twice its corner frequency. Find the magnitude of the output-to-input voltage ratio.','Gain','V/V',1/Math.sqrt(5),.0005,'Use the full expression with ωRC = 2.',[
      t('At twice the corner frequency, the magnitude ratio is 1/√(1 + 2²) ≈ 0.4472 V/V.')],
      'The high-frequency asymptote of 0.50 is still approximate here.'),
    decide('An acquisition system must resolve the phase of a slow oscillation and suppress a nearby harmonic. Which evidence is needed to defend an RC filter choice?',[
      ['A DC voltage reading with the actual load connected.','A static reading gives no phase or rejection information.'],['Gain and phase under load at both frequencies.','These quantities test signal fidelity and disturbance rejection under use.'],['Resistance and capacitance with the source removed.','Capacitance, source and input impedance affect the response.']],1,'State both the passband objective and the disturbance constraint.',[
      t('Evaluate the loaded response at both frequencies. Compare phase lag against the timing budget as well as comparing magnitudes.')],
      'A smooth trace can still be a poor timing reference.'),
    num('For an ideal RC low-pass at its corner, find output phase relative to input in degrees using the principal phase.','Phase','°',-45,.02,'Take the negative arctangent of the frequency ratio.',[
      t('At ratio one the phase is −atan(1) = −45°.')],
      'The capacitor voltage lags the applied voltage.',[[45,'The phase angle is in the denominator of the transfer function.']])
  ],
  assignment:assignment('Reject the impossible filter specification','An unloaded single-pole low-pass with unity DC gain must transmit a 20 Hz motion with amplitude ratio at least 0.98 while reducing a 200 Hz disturbance to at most 0.10. Treat both as steady sinusoids. An alternative sensor moves the disturbance to 2000 Hz.',
    ['Find the lower and upper bounds on corner frequency in the original specification.','Repeat for the alternative sensor and check a proposed 150 Hz corner at both relevant frequencies.','Find the motion phase lag at the proposed corner and recommend a next test.'],
    [t('For a unity-DC-gain low-pass, |H|² = 1/[1 + (f/fc)²]. At fixed positive f, raising fc raises gain. The passband sets a lower bound on fc and the rejection band sets an upper bound. The motion needs fc ≥ 20/√(1/0.98² − 1) = 98.5 Hz. The disturbance needs fc ≤ 200/√99 = 20.1 Hz. There is no overlap.'),
     t('Moving the disturbance raises the upper limit to 201.0 Hz. At fc = 150 Hz the motion gain is 0.9912 and the 2000 Hz gain is about 0.0748. Both inequalities hold for the alternative sensor. At the original 200 Hz disturbance the same corner gives gain 1/√[1 + (200/150)²] = 0.60, six times the allowed value.'),
     t('The 20 Hz phase is −atan(20/150) = −7.59°, corresponding to about 1.05 ms. Compare this against the allowable timing error and measure loaded gain across component tolerances. A higher-order filter is another option for the original frequencies.')]),
  readings:[reading("MIT 6.002 · The impedance model","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l17/",'Find the impedance divider that describes each output location.'),reading("MIT 6.002 · Filters","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l18/",'Compare exact and asymptotic gain near the corner frequency.')]
} satisfies Week
