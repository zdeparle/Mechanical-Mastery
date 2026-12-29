import figures from '../figures/vibrations/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Harmonic force and frequency response',
  question:'The largest displacement, a quarter-cycle phase lag and the fastest energy input are reported at different frequencies. Which observation should identify the natural frequency?',
  goals:['Solve a harmonically forced oscillator using complex dynamic stiffness.','Distinguish natural frequency, damped free frequency and the displacement peak under constant force amplitude.','Use average power to check amplitude and phase measurements.'],
  needs:['Complex amplitudes and polar form','Free response of a viscously damped oscillator','Cycle averages of trigonometric functions'],
  workshop:'07-04',
  sections:[
    {title:'Separate steady motion from the initial transient',steps:[
        {text:'For a linear oscillator driven by F₀ cos Ωt, the complete response is a homogeneous motion set by the initial conditions plus a particular solution. Positive damping lets the homogeneous contribution decay. A short sweep may measure a mixture of the two.'},
        {text:'Use the real part of a complex exponential to represent the force. Let X be the complex displacement amplitude. Each time derivative contributes a factor iΩ. Substitution into the equation of motion gives a frequency-dependent stiffness in N/m.',math:String.raw`(k-m\Omega^2+i c\Omega)X=F_0,\qquad H(\Omega)=\frac{X}{F_0}`},
        {text:'The real part of the dynamic stiffness changes sign when inertial and spring terms cancel. The imaginary part represents viscous resistance. With positive damping and Ω positive, the displacement lags the force by an angle from zero to π.'},
      ]},
    {title:'Normalize the response without losing its phase',steps:[
        {text:'Set r = Ω/ωₙ. Divide the response amplitude by the static deflection F₀/k. Use a quadrant-aware arctangent for the positive displacement lag φ. The steady displacement is |X| cos(Ωt − φ).',math:String.raw`\frac{|X|}{F_0/k}=\frac{1}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\qquad \phi=\operatorname{atan2}(2\zeta r,1-r^2)`},
        {text:'A measured force-to-displacement amplitude ratio of 1200 N/m at 20 rad/s gives one magnitude. A displacement lag of 120° also gives the direction of the complex stiffness. Taking displacement as the phase reference gives',math:String.raw`\frac{F}{X}=1200(\cos120^\circ+i\sin120^\circ)=-600+600\sqrt 3\,i\quad\mathrm{N/m}.`},
        {text:'Thus c = 600√3/20 ≈ 51.96 N·s/m. The real part fixes k − 400m. Separating k and m still needs another independent observation.'},
        {text:'At r = 1 the lag is 90° for positive damping. At high frequency displacement approaches the inertial amplitude F₀/(mΩ²) with nearly 180° lag. In the static limit the amplitude tends to F₀/k.'},
        {text:'For fixed force amplitude, differentiate the squared denominator with respect to r. Its derivative is 4r(r² + 2ζ² − 1). A finite positive-frequency displacement maximum exists for 0 < ζ < 1/√2. For ζ ≥ 1/√2 the largest amplitude is at zero frequency.',math:String.raw`r_{\rm peak}=\sqrt{1-2\zeta^2},\qquad \frac{|X|_{\rm peak}}{F_0/k}=\frac{1}{2\zeta\sqrt{1-\zeta^2}}`},
        {text:'The free underdamped frequency instead scales with √(1 − ζ²). For zero damping at exact resonance there is no bounded harmonic steady solution. A different input, such as rotating unbalance, also changes the numerator and can move the peak.'},
      ]},
    {title:'Check the energy budget',steps:[
        {text:'Velocity leads displacement by 90°. Average the product of the harmonic force and velocity over a cycle. With peak amplitudes F₀ and |X| the result contains a factor one half.',math:String.raw`\overline P=\frac12F_0\Omega |X|\sin\phi=\frac12 c\Omega^2|X|^2`},
        {text:'The first expression uses input force and measured phase. The second uses viscous dissipation. They agree when the system has reached periodic steady state and the damper accounts for the only loss. The energy lost in one cycle equals this mean power times 2π/Ω. For example, 3 W at 4 Hz gives 0.75 J per cycle. If velocity is already a root mean square value, use c times its square directly. The averaging factor is already included.'},
        {text:'Divide the dynamic stiffness by Ω to write the velocity amplitude as F₀/√[(k/Ω − mΩ)² + c²]. For fixed force amplitude and constant positive damping this peaks at Ω = ωₙ. The spring and inertia then cancel, leaving force in phase with velocity. The peak average power is F₀²/(2c). Farther away, increasing damping can raise the absorbed power even while decreasing displacement. A sweep reporting different frequencies for maximum average power and 90° displacement lag calls for checks of force amplitude, phase calibration, settling and other modes.'},
      ]},
  ],
  worked:[
    {title:'Use a complex denominator',prompt:'A 1 kg oscillator with k = 400 N/m and c = 8 N·s/m is driven by a peak force of 10 N at 25 rad/s. Compute the steady displacement amplitude and lag.',
      steps:[
        {text:'The dynamic stiffness is 400 − 625 + i(8)(25) = −225 + 200i N/m. Its magnitude is 301.04 N/m.'},
        {text:'The displacement amplitude is 10/301.04 = 0.03322 m. The lag is atan2(200, −225) ≈ 138.37°.'},
        {text:'The 25 rad/s forcing lies above the 20 rad/s natural frequency. The lag therefore belongs in the second quadrant.'},
      ],check:'At the force maximum, the signed displacement is negative in this steady response. A first-quadrant angle would give the opposite sign.'},
    {title:'Reconcile three frequency measurements',prompt:'An oscillator has ωₙ = 100 rad/s and ζ = 0.30. Identify the angular frequencies of free oscillation, maximum displacement under a constant-amplitude force and the 90° force-to-displacement lag.',
      steps:[
        {text:'The free oscillations turn at 100√0.91 = 95.39 rad/s.'},
        {text:'Maximum displacement occurs at 100√0.82 = 90.55 rad/s. The lag reaches 90° at 100 rad/s.'},
        {text:'The ordering is displacement peak, free oscillation frequency, then phase crossing. They approach one another as damping decreases.'},
      ],check:'For high damping a clear displacement peak may disappear while the 90° phase condition remains.'},
    {
      title:"Which shaker supplies the dissipated energy?",
      prompt:"Two shakers push the same 2.00 kg stage in the same coordinate. Grounded stiffness is 2000 N/m and viscous damping is 20.0 N·s/m. Shaker A delivers 6 cos(20t) N with t in seconds. To maintain a settled displacement of 5.00 cos(20t) mm, what must shaker B deliver? Find each shaker’s average mechanical power into the stage.",
      steps:[
        {text:"Use peak phasors with real part taken after multiplication by exp(iΩt). The demanded motion fixes the sum of both forces.",math:"F_A+F_B=(2000-2(20)^2+i\\,20(20))(0.005)=6+2i\\ \\mathrm N"},
        {text:"Shaker A supplies the entire in-phase part. Shaker B must supply 2i N, a lead of 90° over displacement. In time this is −2 sin(20t) N."},
        {text:"The velocity is −0.100 sin(20t) m/s. The power from A contains a cosine times a sine and averages to zero. B acts in phase with velocity and delivers positive power.",math:"\\bar P_A=0,\\qquad\\bar P_B=\\tfrac12(2)(0.100)=0.100\\ \\mathrm W"},
      ],
      check:"The damper removes 20(0.100)²/2 = 0.100 W on average. The larger shaker force exchanges energy with the mass and spring during each cycle but supplies none of this net loss.",
    },
  ],
  practice:[
    {kind:'number',label:'Peak amplitude',unit:'mm',value:12.5,abs:0.02,slips:[
        {value:2.5,feedback:'This is the static deflection. Apply the dynamic magnification at r = 1.'},
      ],prompt:'A direct force of peak amplitude 5 N acts at Ω = ωₙ on an oscillator with k = 2000 N/m and ζ = 0.10. Find the steady displacement peak amplitude at this specified frequency.',hint:'Normalize by static deflection and use 1/(2ζ) at unit frequency ratio.',
      solution:[
        {text:'The static deflection is 0.00250 m or 2.50 mm.'},
        {text:'Multiplying by 1/0.20 gives 12.5 mm peak amplitude.'},
      ],check:'This peak amplitude is half the peak-to-peak movement.'},
    {kind:'number',label:'Displacement phase lag',unit:'°',value:135,abs:0.1,slips:[
        {value:45,feedback:'This discards the sign of the real part. The stiffness lies in quadrant two.'},
      ],prompt:'At one positive drive frequency the measured dynamic stiffness is −120 + 120i N/m. Using a cosine reference force, find the positive phase lag of displacement.',hint:'Use the argument of the dynamic stiffness. Its real part is negative.',
      solution:[
        {text:'The imaginary and real magnitudes agree and have signs + and − respectively.'},
        {text:'The stiffness argument is 135°. Its reciprocal has phase −135°, corresponding to 135° lag.'},
      ],check:'The negative real part is consistent with operation above the natural frequency.'},
    {kind:'choice',correct:2,options:[
        {text:'A displacement peak at the natural frequency.',feedback:'Unit frequency ratio fixes the phase crossing. The peak condition is different.'},
        {text:'Displacement lag stays below 90°.',feedback:'The real dynamic stiffness still crosses zero at the natural frequency.'},
        {text:'Falling amplitude with 90° lag at r = 1.',feedback:'The displacement peak condition has no positive root, while the phase still crosses 90°.'},
      ],prompt:'A linear oscillator with damping ratio 0.80 is driven at fixed force amplitude. Let r be driving frequency divided by natural frequency. What happens to steady displacement as r increases from zero?',hint:'Check the sign of 1 − 2ζ² and compare it with the phase relationship.',
      solution:[
        {text:'Here 1 − 2ζ² = −0.28, so the squared denominator increases for positive r.'},
        {text:'At r = 1 the denominator is purely imaginary before taking its magnitude. The displacement lags by 90°.'},
      ],check:'A decaying oscillation in a free test remains possible because ζ is still below one.'},
    {kind:'number',label:'Mean power',unit:'W',value:4.8,abs:0.01,slips:[
        {value:9.6,feedback:'This is the instantaneous peak dissipation. The time average is one half of that value.'},
      ],prompt:'An oscillator moves sinusoidally with peak displacement 0.020 m at 40 rad/s. A viscous damper of 15 N·s/m connects the moving mass directly to a fixed base. Compute mean power absorbed by the damper.',hint:'Velocity peak is frequency times displacement peak. The mean square of a sinusoid is half the squared peak.',
      solution:[
        {text:'The velocity amplitude is 0.80 m/s and its mean square is 0.32 m²/s².'},
        {text:'Multiply by 15 N·s/m to obtain 4.80 W.'},
      ],check:'In periodic steady motion the source must deliver the same mean power.'},
  ],
  assignment:{title:'Decide whether a sweep missed the displacement maximum',brief:'A 2.0 kg fixture with k = 3200 N/m is driven by a constant 12 N peak sinusoidal force. Compare viscous dampers of 8 and 40 N·s/m. A test plan samples only 32, 40 and 48 rad/s after settling. The permitted displacement amplitude is 7.60 mm throughout that continuous band.',
    deliverables:['Calculate the two damping ratios, the displacement amplitudes and phase lags at the three test frequencies.','Determine whether passing the sampled points proves the band requirement. Locate the actual maximum in the band for each candidate.','Compare average damper power at 32 and 40 rad/s. Explain why the ranking changes.'],
    review:[
        {text:'The natural frequency is 40 rad/s. For ζ = 0.05 the sampled amplitudes are 10.169, 37.500 and 8.222 mm with lags 12.53°, 90° and 164.74°. For ζ = 0.25 they are 6.968, 7.500 and 5.040 mm with lags 48.01°, 90° and 126.25°.'},
        {text:'Actual peaks occur near 39.900 and 37.417 rad/s, at 37.547 and 7.746 mm respectively. Both fail the continuous limit even though the second damper passes all three sample checks.'},
        {text:'At 32 rad/s average powers are about 0.424 and 0.994 W. At 40 rad/s they are 9.0 and 1.8 W. At the phase crossing the velocity amplitude is inversely proportional to c. Away from it, higher damping can more than offset the reduction in squared velocity.'},
        {text:'A revised test should refine the frequency spacing near the modeled peak and verify steady state at each point. A rapid sweep can also miss the peak by failing to build up the response.'},
      ]},
  readings:[
    {title:'MIT 2.003J, forced response of one coordinate',url:'https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/resources/lec21/',lookFor:'Set up the particular solution and the transient contribution separately.'},
    {title:'Michigan State ME 461, harmonically excited vibration',url:'https://www.egr.msu.edu/classes/me461/feeny/forcedCompWfigs.pdf',lookFor:'Compare the response numerator for applied force, base motion and unbalance.'},
    {title:'Duke CEE 541, linear oscillators',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/SimpleOscillators.pdf',lookFor:'Check the amplitude, phase and power relations against the same damping convention.'},
  ],
} satisfies Week
