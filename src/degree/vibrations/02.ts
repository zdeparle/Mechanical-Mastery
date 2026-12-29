import figures from '../figures/vibrations/02'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Free motion and damping regimes',
  question:'Two dampers both prevent repeated oscillation. Which one limits the first excursion, and which leaves the smaller displacement later?',
  goals:['Classify the free response from the characteristic roots.','Use initial displacement and velocity to reconstruct the motion in all three damping regimes.','Distinguish an envelope bound from a sampled displacement or a true peak.'],
  needs:['Homogeneous second-order differential equations','Complex roots and trigonometric functions','Kinetic and potential energy'],
  workshop:'07-03',
  sections:[
    {title:'Read the roots in physical units',steps:[
        {text:'Measure x from the loaded equilibrium. For a linear mass, viscous damper and spring with no ongoing external excitation, divide the equation by the positive mass m. Use ωₙ for the undamped angular frequency and ζ for the dimensionless damping ratio.',math:String.raw`\ddot x+2\zeta\omega_n\dot x+\omega_n^2x=0,\qquad \omega_n=\sqrt{k/m},\quad \zeta=\frac{c}{2\sqrt{km}}`},
        {text:'A solution proportional to exp(st) gives two characteristic roots. With positive stiffness and damping, their real parts are negative. The roots have units of inverse time.',math:String.raw`s_{1,2}=-\zeta\omega_n\pm\omega_n\sqrt{\zeta^2-1}`},
        {text:'For zero damping the roots are purely imaginary and the system preserves its initial energy. Positive damping removes mechanical energy at a rate c times velocity squared. Momentary zero velocity stops the dissipation at that instant even though stored displacement energy can be large.'},
      ]},
    {title:'Resolve the initial state',steps:[
        {text:'For 0 ≤ ζ < 1 the free motion is sinusoidal with an exponential envelope. Its amplitude decays for positive damping and stays constant when ζ = 0. Let a = ζωₙ and ω𝑑 = ωₙ√(1 − ζ²). The two constants follow from x(0) = x₀ and velocity v₀.',math:String.raw`x=e^{-at}\left(A\cos\omega_dt+B\sin\omega_dt\right),\quad A=x_0,\quad B=\frac{v_0+a x_0}{\omega_d}`},
        {text:'Even when v₀ is zero the sine coefficient can be nonzero. The derivative of the decaying envelope contributes −aA to the initial velocity. The magnitude of displacement never exceeds √(A² + B²) exp(−at), though the actual peaks need not occur at the peaks of the sinusoidal factor.'},
        {text:'At critical damping ζ = 1 the two roots coincide. A second independent solution contains a factor of time. For ζ > 1 use both real exponentials.',math:String.raw`\begin{aligned}x_{\rm crit}&=[x_0+(v_0+\omega_nx_0)t]e^{-\omega_nt}\\x_{\rm over}&=C_1e^{s_1t}+C_2e^{s_2t}\end{aligned}`},
        {text:'For the overdamped solution use C₁ + C₂ = x₀ and s₁C₁ + s₂C₂ = v₀. When c is large, the slow root is close to −k/c. To see the scale, write it as −2k divided by c + √(c² − 4mk) after rationalizing the quadratic formula. Nonoscillatory motion can still cross equilibrium once for some initial conditions.'},
      ]},
    {title:'Choose a metric that answers the design question',steps:[
        {text:'For travel clearance, find the stationary points by solving ẋ = 0 and include the initial value. For a settling requirement, verify that the entire future response stays inside the tolerance. A single sample close to a zero crossing does not guarantee settlement.'},
        {text:'For example, take x = 10 exp(−2t) sin(6t) in millimeters, with t in seconds. At a turning point the positive exponential factors out of the velocity. Solving for the first peak gives',math:String.raw`6\cos(6t)-2\sin(6t)=0,\qquad t_1=\frac{\arctan 3}{6}\approx0.2082\ \mathrm s.`},
        {text:'This peak is 6.256 mm. Each later extremum is π/6 seconds farther along and has about 0.351 times the preceding magnitude. To check a limit from a given time onward, compare the magnitude at that time and at the first following extremum. Both sources of a maximum matter.'},
        {text:'For two distinct negative real roots, solve the velocity equation by isolating one exponential. When both coefficients are nonzero, the ratio must be positive and the resulting time must lie in the interval of interest.',math:String.raw`e^{(s_1-s_2)t}=-\frac{s_2 C_2}{s_1 C_1}`},
        {text:'There is at most one such time. For the critical solution, differentiating a linear factor times an exponential gives another linear factor times that exponential. In either decaying case include the starting endpoint and the limiting value zero.'},
        {text:'For an underdamped decay with a positive, an exponential envelope gives a sufficient time after which |x| stays below a positive threshold ε. Use zero if the initial envelope already fits.',math:String.raw`t_{\rm bound}=\max\!\left(0,\frac{\ln(\sqrt{A^2+B^2}/\varepsilon)}{a}\right)`},
        {text:'The bound assumes a nonzero initial envelope. The zero initial state stays at equilibrium. For ζ = 0 the envelope is constant and the decay-time formula is inapplicable.'},
      ]},
  ],
  worked:[
    {title:'Match a released displacement',prompt:'A 2 kg mass with k = 200 N/m and c = 24 N·s/m starts at x₀ = 8 mm, v₀ = 0. Find its free displacement and a sufficient settling time for 0.5 mm.',
      steps:[
        {text:'The undamped frequency is 10 rad/s. Critical damping is 40 N·s/m, so ζ = 0.60. The decay rate is 6 s⁻¹ and the damped frequency is 8 rad/s.'},
        {text:'In millimeters A = 8 and B = 6. The displacement with t in seconds follows.',math:String.raw`x(t)=e^{-6t}(8\cos8t+6\sin8t)\ {\rm mm}`},
        {text:'The initial envelope is 10 mm. It falls to 0.5 mm at ln(20)/6 = 0.4993 s, giving a sufficient settling time.'},
      ],check:'The initial derivative is −6(8) + 8(6) = 0 mm/s. Omitting the sine term would introduce an unintended launch velocity.'},
    {title:'Identify the slow root',prompt:'A free response has roots −2 and −18 s⁻¹, initial displacement 10 mm and initial velocity zero. Find both coefficients and estimate displacement at 1 s.',
      steps:[
        {text:'The equations are C₁ + C₂ = 10 and −2C₁ − 18C₂ = 0 in millimeters and seconds.'},
        {text:'They give C₁ = 11.25 mm and C₂ = −1.25 mm. At 1 s the fast term has almost disappeared and x ≈ 1.523 mm.'},
        {text:'The late motion follows the slower decay rate of 2 s⁻¹ even though the other component decays nine times faster.'},
      ],check:'The coefficients have opposite signs, allowing zero initial velocity while preserving a positive displacement.'},
    {
      title:"A return mechanism that hides a slow decay",
      prompt:"An overdamped plunger has free-motion roots −2 and −8 s⁻¹. At release it is 10.0 mm above its target. Positive velocity points away from the target. Choose a release velocity that excites only the fast decay. If the actual velocity is 4.0 mm/s more positive, will the error still be within ±0.080 mm after one second?",
      steps:[
        {text:"Write distances in mm and time in s. Initial position fixes the sum of two coefficients. Initial velocity weights them differently.",math:"x=Ae^{-2t}+Be^{-8t},\\qquad A+B=10,\\quad -2A-8B=v_0"},
        {text:"Suppress the slower term by taking A = 0. This requires −80 mm/s at release and leaves only 10 exp(−8) ≈ 0.00335 mm at one second."},
        {text:"The actual velocity is −76 mm/s. It leaves a small positive slow component. By one second that term dominates.",math:"A=\\frac{4}{6},\\quad B=\\frac{28}{3},\\qquad x(1)\\approx0.09335\\ \\mathrm{mm}"},
        {text:"The perturbed release misses the one-second requirement. A fast return on a carefully adjusted trial can conceal sensitivity to release speed."},
      ],
      check:"Both perturbed coefficients are positive. The displacement must fall monotonically toward zero, so a later overshoot cannot explain the miss. The slow term alone still contributes about 0.0902 mm at one second.",
    },
  ],
  practice:[
    {kind:'number',label:'Damping ratio',unit:'',value:0.2,abs:0.001,slips:[
        {value:0.4,feedback:'The critical coefficient includes a factor of two.'},
      ],prompt:'A system has m = 5 kg, k = 2000 N/m and c = 40 N·s/m. Compute the damping ratio.',hint:'Divide the damping coefficient by twice the square root of the stiffness–mass product.',
      solution:[
        {text:'The critical damping is 2√(2000 × 5) = 200 N·s/m.'},
        {text:'The ratio is 40/200 = 0.200.'},
      ],check:'Complex roots are expected because the ratio is positive and below one.'},
    {kind:'number',label:'Damped angular frequency',unit:'rad/s',value:12,abs:0.01,slips:[
        {value:9,feedback:'This is the decay rate ζωₙ. The imaginary part sets the oscillation frequency.'},
      ],prompt:'An oscillator has ωₙ = 15 rad/s and ζ = 0.60. Find the angular frequency of its free oscillations.',hint:'Use the imaginary part of the underdamped roots.',
      solution:[
        {text:'The factor √(1 − 0.60²) equals 0.80.'},
        {text:'Multiplying by 15 gives 12 rad/s.'},
      ],check:'The damped oscillation frequency is below the undamped natural frequency.'},
    {kind:'choice',correct:0,options:[
        {text:'No. A later peak may still exceed the bound.',feedback:'At a zero crossing the state can contain significant kinetic energy.'},
        {text:'Yes. Zero displacement implies zero energy.',feedback:'The spring energy vanishes there, but the kinetic energy can remain high.'},
        {text:'Yes. A positive damper prevents all future peaks.',feedback:'Damping reduces energy without necessarily preventing another excursion.'},
      ],prompt:'A damped displacement record first crosses zero at 0.15 s with a substantial velocity. Is that sufficient to state that it has settled within ±0.10 mm?',hint:'Consider what the measured velocity can do after the displacement sample.',
      solution:[
        {text:'A displacement tolerance is a condition on the future trajectory.'},
        {text:'A crossing supplies only one value. Check later peaks or use an envelope bound that accounts for both initial conditions.'},
      ],check:'An oscillator reaching zero displacement and zero velocity without further excitation would indeed stay at rest.'},
    {kind:'number',label:'Critical response displacement',unit:'mm',value:3.67879,abs:0.005,slips:[
        {value:10,feedback:'That would be the travel at unchanged initial velocity. The exponential factor has already decayed.'},
      ],prompt:'A critically damped oscillator starts at equilibrium with velocity +0.20 m/s. Its undamped natural frequency is 20 rad/s. Find displacement at t = 0.050 s.',hint:'Use the repeated-root solution with zero initial displacement.',
      solution:[
        {text:'The solution is 0.20t exp(−20t) m.'},
        {text:'At the specified time this is 0.010/e m, or 3.679 mm.'},
      ],check:'The velocity at this time is zero. This is the first and only positive peak for the stated release.'},
  ],
  assignment:{title:'Choose a damper for an instrument stop',brief:'A 2.0 kg carriage with k = 200 N/m receives an ideal velocity change at x = 0, leaving v₀ = +0.40 m/s. There is no later excitation. Candidate viscous dampers have c = 24, 40 and 50 N·s/m. Require maximum absolute travel below 15 mm and motion within ±1.50 mm for every time at or after 0.50 s.',
    deliverables:['Classify each damper and write the displacement from the common initial state.','Find the first peak time and displacement for each. Explain why later peaks cannot be larger here.','Test the entire post-0.50 s interval and make a choice. Explain the tradeoff in the slow real root.'],
    review:[
        {text:'All candidates have ωₙ = 10 rad/s. Their damping ratios are 0.60, 1.00 and 1.25. In order, their displacements in meters are',math:String.raw`0.05e^{-6t}\sin8t,\qquad 0.4te^{-10t},\qquad \frac{0.4}{15}(e^{-5t}-e^{-20t})`},
        {text:'Setting velocity to zero gives tan(8t) = 8/6, 1 − 10t = 0 and exp(15t) = 4, respectively. The first positive solutions are 0.11591, 0.10000 and 0.09242 s. Peak displacements are 19.954, 14.715 and 12.599 mm. Later turning points have less spring energy because the damper removes mechanical energy between stops.'},
        {text:'At 0.50 s the displacements are −1.884, +1.348 and +2.188 mm. The underdamped and overdamped models already fail the later tolerance at that time. For critical damping the velocity is 0.4(1 − 10t) exp(−10t), negative for all t after 0.10 s. Its positive displacement therefore keeps falling from 1.348 mm at 0.50 s. Only this candidate satisfies both requirements.'},
        {text:'The strongest damper has the lowest early peak but leaves a slow exp(−5t) component. More damping can therefore increase late travel under this specified initial condition.'},
      ]},
  readings:[
    {title:'MIT 2.003J, single-coordinate free response',url:'https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/resources/lec20/',lookFor:'Derive the free response constants for distinct and repeated characteristic roots.'},
    {title:'Duke CEE 541, linear oscillators',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/SimpleOscillators.pdf',lookFor:'Compare energy loss, damping ratio and the period of a damped oscillator.'},
  ],
} satisfies Week
