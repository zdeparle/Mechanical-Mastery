import figures from '../figures/vibrations/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Transient integration and experimental checks',
  question:'A simulation runs without blowing up, but its predicted peaks drift away from the measurement. Is that damping, a time-step error or an instrument delay?',
  goals:['Derive a central-difference recurrence and initialize it from a physical state.','Distinguish numerical stability from phase accuracy in a free-motion benchmark.','Design an independent measurement check with known units, sensor loading and timing uncertainty.'],
  needs:['Centered finite differences','Free-motion initial conditions','Characteristic roots of a recurrence'],
  workshop:'02-02',
  sections:[
    {title:'Advance the state by one sample',steps:[
        {text:'For a single linear coordinate with input force F(t), select a time increment h and set xⱼ = x(jh). Replace velocity by a centered difference and acceleration by a second difference at the same instant. Smooth solutions give second-order consistency in time.',math:String.raw`\dot x_j\simeq\frac{x_{j+1}-x_{j-1}}{2h},\qquad \ddot x_j\simeq\frac{x_{j+1}-2x_j+x_{j-1}}{h^2}`},
        {text:'Insert both differences in the mass, spring and damper equation. Collect the new displacement on the left. This form needs the force at the current time and the previous two displacement samples.',math:String.raw`(m+ch/2)x_{j+1}=h^2F_j+(2m-kh^2)x_j-(m-ch/2)x_{j-1}`},
        {text:'Initialize using actual displacement x₀ and velocity v₀. For finite input at zero the initial acceleration is (F₀ − cv₀ − kx₀)/m. Use the first three terms of the backward Taylor expansion to construct a numerical prior sample. It enforces the initial conditions in the difference equations. It need not represent actual motion before a release. An ideal impulse at zero should first be converted into a velocity jump.',math:String.raw`x_{-1}=x_0-hv_0+\tfrac12h^2a_0`},
        {text:'To implement the recurrence, keep variables for prior and current samples. Compute the next value before replacing either old value. Log the time corresponding to each output. Mislabeling xⱼ₊₁ as the response at jh creates a phase error that can imitate an instrument delay.'},
      ]},
    {title:'Test stability and phase separately',steps:[
        {text:'For c = 0 and zero force the recurrence becomes xⱼ₊₁ = [2 − (ωₙh)²]xⱼ − xⱼ₋₁. Try xⱼ = exp(i j ψ). Dividing by xⱼ gives exp(iψ) + exp(−iψ) = 2 − (ωₙh)², so twice the cosine determines the numerical phase increment. Its roots have unit magnitude for 0 < ωₙh < 2.',math:String.raw`\cos\psi=1-\frac{(\omega_n h)^2}{2},\qquad \omega_{\rm num}=\frac{2}{h}\arcsin\frac{\omega_n h}{2}`},
        {text:'At the upper boundary the repeated root −1 can generate linearly growing alternating errors. Above it an unstable root grows in magnitude. For a multi-mode undamped problem the largest represented natural frequency limits the step even if only the slowest mode is interesting.'},
        {text:'Within the stable range, numerical frequency still exceeds the exact value. For small h, expanding arcsin gives ωnum ≈ ωₙ + ωₙ³h²/24. Halving h should reduce accumulated phase error at a fixed time by about four in the small-step regime. A stable motion can be many degrees out of phase after a long record. Compare several time steps at identical physical times and include peaks or norms over the interval. If the error magnitude is approximately Chᵖ with the same positive C on successive runs, then p ≈ log₂[E(h)/E(h/2)]. An error near a zero crossing of the error curve can make that ratio unreliable. Repeat with an interval maximum and another refinement.'},
      ]},
    {title:'Compare to an experiment that can challenge the model',steps:[
        {text:'Verify the computation first using an analytic free or forced solution. Then compare with a separate measurement, keeping the sensor calibration, sign, point of attachment and time reference explicit. Document any filtering used on either trace.'},
        {text:'A timing mismatch Δt produces phase shift ΩΔt for a sinusoid. A constant gain error rescales amplitudes. A stiffness or inertia error can produce phase drift that grows with elapsed cycles. Varying the numerical step helps separate a discretization issue from these physical explanations.'},
        {text:'A phase reading can include an unknown fixed angle as well as a delay. For a positive lag in degrees, the slope of unwrapped lag versus frequency in hertz isolates a constant delay.',math:String.raw`L(f)=L_0+360f\Delta t,\qquad \Delta t=\frac{L(f_2)-L(f_1)}{360(f_2-f_1)}`},
        {text:'For example, lags of 67.6° and 154° at 40 and 100 Hz give 4 ms and an offset of 10°. If the offset is known and only the wrapped 40 Hz lag survives, adding any whole 25 ms period to that delay gives the same phase. Without the offset even the fraction of a period is uncertain.'},
        {text:'Use a second excitation or a changed mass as a prediction check. If every model parameter is refitted after each trial, agreement within a single trial can hide an incorrect stiffness or a neglected mode. Input uncertainty and sampling bandwidth remain limits even after numerical convergence.'},
      ]},
  ],
  worked:[
    {title:'Build the first two samples',prompt:'A 2 kg oscillator has k = 800 N/m and c = 8 N·s/m. It is released from 5 mm at rest with no external force. Use h = 0.010 s. Find the prior sample, first update and second update.',
      steps:[
        {text:'Initial acceleration is −800(0.005)/2 = −2.00 m/s². The prior sample estimate is 0.005 − 0.0001 = 0.00490 m.'},
        {text:'The recurrence in millimeters is 2.04xⱼ₊₁ = 3.92xⱼ − 1.96xⱼ₋₁. The first update is 4.900 mm.'},
        {text:'With x₀ = 5.000 mm and x₁ = 4.900 mm the next update is 4.6118 mm.'},
      ],check:'The prior and first samples agree because zero initial velocity is enforced by the centered difference. This does not make the full damped history symmetric in time.'},
    {title:'Check a phase discrepancy',prompt:'A steady 25 Hz measurement lags the calculated displacement by 18°. A timing audit finds that the measurement channel is delayed by 2 ms relative to the force channel. Determine how much phase this explains.',
      steps:[
        {text:'A 25 Hz cycle lasts 40 ms. The delay is 2/40 = 0.050 cycle.'},
        {text:'Multiplying by 360° per cycle gives 18° of lag. The observed discrepancy is consistent with the independently measured delay.'},
        {text:'At 50 Hz the same time offset would produce 36° of lag. A constant time delay gives a phase proportional to frequency.'},
      ],check:'Agreement at one line alone does not prove that the mechanical model is correct. A second frequency and synchronized reference can test the explanation.'},
    {
      title:"A stiffness fit that depends on the time step",
      prompt:"An undamped 0.500 kg oscillator has measured angular frequency 100 rad/s. An analyst adjusts stiffness until central differences with h = 0.0100 s reproduce exactly that phase advance. Recover the fitted stiffness. Will it still match when the step is halved? Assume the same physical coordinate and a single mode on the principal numerical branch.",
      steps:[
        {text:"For a harmonic sample sequence, the sum of the two adjacent values is 2 cos(100h) times the current one. Substitute into the central difference for acceleration and solve for stiffness.",math:"k_{\\rm fit}=\\frac{2m}{h^2}[1-\\cos(100h)]\\approx4596.98\\ \\mathrm{N/m}"},
        {text:"The measured physical frequency and known mass imply k = mω² = 5000 N/m for the stated physical model. The fit has softened the spring to compensate for a numerical phase lead."},
        {text:"Keep the fitted stiffness and use the central-difference frequency at h′ = 0.00500 s. The new result is about 96.83 rad/s, below the measured frequency.",math:"\\omega_{\\rm num}=\\frac{2}{h'}\\arcsin\\left(\\frac{h'}{2}\\sqrt{\\frac{k_{\\rm fit}}{m}}\\right)"},
      ],
      check:"As h′ approaches zero the same fit converges to √(4596.98/0.500) ≈ 95.89 rad/s. Refinement removes the phase lead but preserves the erroneous stiffness. A separate static load supplies a check with no integration step.",
    },
  ],
  practice:[
    {kind:'number',label:'Upper step boundary',unit:'s',value:0.005,abs:0.00001,slips:[
        {value:0.0025,feedback:'This would give ωh = 1. The boundary for this recurrence occurs at two.'},
      ],prompt:'An undamped discretized structure has highest angular frequency 400 rad/s. Find the upper time-step boundary for the centered explicit recurrence. Report the equality value even though operation should be below it.',hint:'Use the highest angular frequency in the product ωh = 2.',
      solution:[
        {text:'Solve 400h = 2.'},
        {text:'The boundary is 0.00500 s. Choose a smaller value and check phase convergence.'},
      ],check:'Using the lowest frequency could leave high-frequency numerical modes unstable.'},
    {kind:'number',label:'Initial prior displacement',unit:'mm',value:1.44,abs:0.002,slips:[
        {value:0.44,feedback:'This uses the forward velocity increment. The prior sample is at negative time.'},
      ],prompt:'A calculation starts with x₀ = 1.0 mm, v₀ = −50 mm/s and a₀ = −1200 mm/s². For h = 0.010 s estimate the prior sample by the second-order backward Taylor formula.',hint:'The velocity term changes sign when stepping backward. The acceleration term keeps its sign.',
      solution:[
        {text:'The velocity contribution is +0.50 mm and the acceleration contribution is −0.060 mm.'},
        {text:'Add to 1.00 mm for a prior sample of 1.44 mm.'},
      ],check:'The negative initial velocity means the immediately preceding displacement is larger in this example.'},
    {kind:'choice',correct:0,options:[
        {text:'The coarser integration has appreciable numerical dispersion.',feedback:'A stable recurrence can advance at a slightly incorrect angular frequency.'},
        {text:'The physical damping changed between runs.',feedback:'The physical parameters were held fixed. Only the numerical resolution changed.'},
        {text:'The numerical error explains future test discrepancies.',feedback:'Actual tests introduce model and instrumentation uncertainty beyond the analytic benchmark.'},
      ],prompt:'A simulated trace stays bounded at both tested time steps. Halving the step greatly reduces accumulated phase error against a known exact free response. Which inference is best supported?',hint:'The physical model and initial conditions are the same in both runs.',
      solution:[
        {text:'A phase increment error repeats at each step and can accumulate over a long observation.'},
        {text:'A finer time grid reduces the discrepancy here. Validate against the exact solution before attributing any mismatch to the physical experiment.'},
      ],check:'Repeat with a further halving to see whether the error continues to fall at the expected rate.'},
    {kind:'number',label:'Apparent phase lag',unit:'°',value:21.6,abs:0.02,slips:[
        {value:10.8,feedback:'The delay spans 0.060 cycle. One whole cycle corresponds to 360°.'},
      ],prompt:'A vibration channel is delayed by 1.5 ms relative to the reference at 40 Hz. Find the positive lag in degrees before any phase wrapping.',hint:'Convert delay to seconds and count the fraction of one cycle.',
      solution:[
        {text:'Multiply 40 cycles/s by 0.0015 s to get 0.060 cycle.'},
        {text:'Multiplying by 360 gives 21.6°.'},
      ],check:'The delay is much shorter than one period, so no full-cycle ambiguity appears in this conversion.'},
  ],
  assignment:{title:'Verify a numerical release before fitting a damper',brief:'An undamped test model has m = 2 kg, k = 800 N/m, zero forcing, x₀ = 5.0 mm and v₀ = 0. A proposed code uses central differences. Implement the recurrence in a short script or worksheet at h = 0.050, 0.025 and 0.0125 s through exactly t = 0.50 s. Keep all outputs in millimeters.',
    deliverables:['Compute each numerical frequency and compare it with the exact angular frequency. Confirm stability separately.','Tabulate displacement at 0.50 s and its signed error. Decide which tested steps meet an illustrative 0.10 mm pointwise tolerance there.','Estimate the limiting order of convergence from the finer pair. Propose a stronger verification over time and a separate validation measurement.'],
    review:[
        {text:'The exact angular frequency is 20 rad/s. All three values of ωₙh are below two. Numerical frequencies are about 20.944, 20.214 and 20.052 rad/s.'},
        {text:'The exact displacement is 5 cos(10) = −4.19536 mm. At update numbers 10, 20 and 40 the results are −2.50000, −3.88021 and −4.12258 mm respectively.'},
        {text:'Errors are +1.69536, +0.31515 and +0.07277 mm. Only the finest tested step meets this pointwise tolerance. The finer pair gives an observed order ln(0.31515/0.07277)/ln(2) ≈ 2.11. One pair at one output time is consistent with second-order convergence, but accidental phase agreement can distort that estimate.'},
        {text:'A full-record maximum error and phase comparison at more cycles would test sensitivity to the chosen observation time. A physical release measured against a synchronized displacement reference would then test the assumption of negligible damping.'},
      ]},
  readings:[
    {title:'Duke CEE 541, numerical integration in structural dynamics',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/NumericalIntegration.pdf',lookFor:'Inspect the central-difference recurrence and its conditional stability.'},
    {title:'Michigan State ME 451, vibration experiment',url:'https://www.egr.msu.edu/classes/me451/me451_labs/Fall_2014/lab3prelab.pdf',lookFor:'Identify what the vibration transducer and the reference signal actually measure.'},
    {title:'MIT 2.003J, single-coordinate free response',url:'https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/resources/lec20/',lookFor:'Use a closed-form initial-value solution as an independent numerical benchmark.'},
  ],
} satisfies Week
