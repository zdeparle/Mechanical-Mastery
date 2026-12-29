import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Mechanical vibrations · Final B', minutes:160,
  description:'Analyze mode participation, periodic forcing, distributed inertia and measurement quality. Distinguish cancellation at one frequency from a design that works over a speed range.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A zero-mean displacement record contains exactly the two stated harmonics. With t in seconds and x in millimeters, determine the RMS velocity over a whole fundamental period. The phase offset is constant.',
      math:String.raw`x(t)=3\cos(20t)+1.5\cos(60t+\pi/4)`,
      label:'Velocity RMS', unit:'mm/s', value:Math.hypot(60,90)/Math.SQRT2, abs:0.03,
      slips:[
        {value:Math.hypot(60,90),feedback:'These are peak harmonic velocities. Convert each to RMS before adding mean squares.'},
        {value:150/Math.SQRT2,feedback:'The different harmonics are orthogonal over complete periods. Their signed velocities cannot be added as if they were one sinusoid.'},
      ],
      hint:'Differentiate each harmonic at its own angular frequency and consider the average cross term.',
      solution:[
        {text:'Peak velocities are 60 and 90 mm/s. The harmonics are orthogonal over the whole fundamental period.',math:String.raw`\overline{v^2}=\tfrac12(3\cdot20)^2+\tfrac12(1.5\cdot60)^2=5850\ \mathrm{mm^2/s^2}`},
        {text:'Take the square root of mean square.',math:String.raw`v_{\rm rms}=\sqrt{5850}=76.49\ \mathrm{mm/s}`},
      ],
      check:'The smaller displacement harmonic contributes more velocity variance because its frequency is three times as high.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'Two masses move on a horizontal line. The first mass is 2 kg and the second 1 kg. Ground springs have stiffnesses 400 and 200 N/m respectively. A 120 N/m spring couples the masses. Neglect damping. Find the higher natural angular frequency.',
      label:'Higher angular frequency', unit:'rad/s', value:Math.sqrt(380), abs:0.008,
      slips:[
        {value:Math.sqrt(200),feedback:'This is the in-phase frequency. The coupling spring also resists the higher relative mode.'},
        {value:Math.sqrt(320),feedback:'That is the second mass frequency with the other mass held fixed. Both coordinates move in the actual mode.'},
      ],
      hint:'The two ground springs give equal stiffness-to-mass ratios. Find the in-phase mode and use the trace for the other root.',
      solution:[
        {text:'Write the eigenproblem for squared frequency. Row sums of the mass-normalized matrix are 200.',math:String.raw`M^{-1}K=\begin{bmatrix}260&-60\\-120&320\end{bmatrix},\qquad\lambda_1=200`},
        {text:'The trace equals the sum of both eigenvalues.',math:String.raw`\lambda_2=260+320-200=380,\qquad\omega_2=\sqrt{380}=19.494\ \mathrm{rad/s}`},
      ],
      check:'The higher mode has components proportional to (1, −2). The relative deformation engages the coupling spring.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A power-law elastic restraint has restoring force f(x) = kx³ with positive k. It is unloaded at x = 0. A linear mass m is attached with no other restoring element. What does a first-order linearization at zero imply about small oscillations?',
      correct:2,
      options:[
        {text:'The linear natural frequency is √(k/m), independent of amplitude.',feedback:'The cubic coefficient has units of force per length cubed. It does not supply a finite linear tangent at zero.'},
        {text:'The zero equilibrium is unstable because linear stiffness vanishes.',feedback:'The potential energy kx⁴/4 has a local minimum. The linearization alone is inconclusive about this nonlinear restoring action.'},
        {text:'Linear tangent stiffness is zero. A finite-amplitude oscillation requires retaining the nonlinear force.',feedback:'The linearized force vanishes even though the exact restoring force is nonzero away from the origin.'},
        {text:'No finite starting displacement can return toward zero.',feedback:'The restoring acceleration opposes any nonzero displacement for k > 0.'},
      ],
      hint:'Evaluate both the force derivative and the stored energy near the unloaded equilibrium.',
      solution:[
        {text:'The derivative at the origin contains no linear restoring term.',math:String.raw`f'(0)=3k(0)^2=0`},
        {text:'The exact potential still rises on either side of the equilibrium.',math:String.raw`U(x)=\int_0^x ks^3\,ds=kx^4/4`},
      ],
      check:'A loaded equilibrium at a nonzero compression would instead have positive tangent stiffness 3kx².',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'An undamped structure is projected onto one real mode for harmonic force F at a frequency away from resonance. The shape is replaced by 3φ without changing physical coordinates or force. The modal mass, stiffness and load are recomputed consistently. How does the physical displacement predicted from that mode change?',
      correct:0,
      options:[
        {text:'It remains unchanged because modal amplitude falls by three while the shape grows by three.',feedback:'Quadratic mass and stiffness factors cancel with the two linear shape factors in physical response.'},
        {text:'It triples because the mode shape is three times as large.',feedback:'The modal equation changes its force and inertia with normalization too.'},
        {text:'It falls to one ninth because modal mass grows by nine.',feedback:'Both force projection and observation use the shape linearly.'},
        {text:'Its resonant frequency rises by three because modal stiffness grows by nine.',feedback:'Modal mass grows by the same factor, leaving the stiffness-to-mass ratio fixed.'},
      ],
      hint:'Track the shape once in force projection, twice in the quadratic forms and once at the observation point.',
      solution:[
        {text:'The generalized mass and stiffness scale by nine. The generalized force scales by three.',math:String.raw`q'=\frac{3\phi^\mathsf TF}{9(K_j-\omega^2M_j)}=q/3`},
        {text:'The physical displacement reconstructs with the rescaled shape.',math:String.raw`x'=3\phi(q/3)=\phi q`},
      ],
      check:'Arbitrary eigenvector normalization should never change a physical transfer between fixed force and measurement coordinates.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A primary oscillator and an undamped absorber are each tuned in isolation to 50 rad/s. Their absorber-to-primary mass ratio is 0.10. With the coupled eigenvalue equation below, find the lower natural angular frequency of the assembled system.',
      math:String.raw`(1-\lambda)^2-0.10\lambda=0,\qquad\lambda=(\omega/50)^2`,
      label:'Lower coupled frequency', unit:'rad/s', value:50*Math.sqrt((2.1-Math.sqrt(.41))/2), abs:0.01,
      slips:[
        {value:50,feedback:'That is the uncoupled tuning and primary cancellation frequency. Coupling splits the natural frequencies.'},
        {value:50*(2.1-Math.sqrt(.41))/2,feedback:'The eigenvalue here is a squared frequency ratio. Take a square root.'},
      ],
      hint:'Expand the quadratic in λ, then select the smaller positive root.',
      solution:[
        {text:'The roots lie on opposite sides of one.',math:String.raw`\lambda^2-2.10\lambda+1=0,\qquad\lambda_-=(2.10-\sqrt{0.41})/2`},
        {text:'Recover angular frequency using the specified scale.',math:String.raw`\omega_-=50\sqrt{\lambda_-}=42.715\ \mathrm{rad/s}`},
      ],
      check:'The root product is one. The two coupled angular frequencies therefore have geometric mean 50 rad/s.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A viscously damped 6 kg mass has stiffness 2400 N/m and is fitted with critical damping. It starts at equilibrium with velocity +0.40 m/s. Find maximum positive displacement during the unforced response.',
      label:'Maximum displacement', unit:'mm', value:20/Math.E, abs:0.006,
      slips:[
        {value:20,feedback:'That is the undamped amplitude v₀/ωₙ. The damping envelope reduces the excursion.'},
        {value:0,feedback:'Initial displacement vanishes, but the positive initial velocity carries the mass away from equilibrium.'},
      ],
      hint:'Write the repeated-root response for zero displacement and find where its derivative first vanishes.',
      solution:[
        {text:'The repeated root is −20 s⁻¹. With the given initial velocity the response is a time factor times the exponential.',math:String.raw`x(t)=0.40t\,e^{-20t}\ \mathrm m`},
        {text:'The derivative changes sign at 20t = 1.',math:String.raw`x_{\max}=0.40(1/20)e^{-1}=7.358\ \mathrm{mm}`},
      ],
      check:'The response remains positive after the peak and tends to zero as the exponential dominates the time factor.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A uniform Euler–Bernoulli beam is clamped at x = 0 and free at x = L. A single smooth trial shape is needed for a Rayleigh estimate of the first bending frequency. Let s = x/L. Which shape is kinematically admissible?',
      correct:3,
      options:[
        {text:'φ = 1 − s²',feedback:'The clamp displacement would be nonzero.'},
        {text:'φ = sin(πs/2)',feedback:'The displacement is zero at the clamp, but its slope there is nonzero.'},
        {text:'φ = s(1 − s)',feedback:'The clamped slope would be one in normalized coordinates.'},
        {text:'φ = s²',feedback:'Both displacement and slope vanish at the clamp and the curvature is square-integrable.'},
      ],
      hint:'Test displacement and rotation at the clamped section. Distinguish essential boundary conditions from natural ones.',
      solution:[
        {text:'A kinematically admissible shape must satisfy zero clamp deflection and slope.',math:String.raw`\phi(0)=0,\qquad d\phi/ds(0)=0`},
        {text:'For the quadratic candidate these conditions hold and the bending energy is finite.',math:String.raw`\phi=s^2,\quad\phi'=2s,\quad\phi''=2`},
      ],
      check:'The free-end moment and shear are natural conditions. A Rayleigh trial can supply a bound without satisfying those conditions exactly.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A test body oscillates at 24 rad/s without damping. Adding a known 1.50 kg point mass at the measured translational coordinate reduces the frequency to 18 rad/s. Assume the single-coordinate stiffness and original moving inertia are otherwise unchanged. Find the original effective mass.',
      label:'Original effective mass', unit:'kg', value:1.5*18**2/(24**2-18**2), abs:0.003,
      slips:[
        {value:4.5,feedback:'The frequency ratio must be squared when relating the two inertias.'},
        {value:1.5*24**2/(24**2-18**2),feedback:'That is the effective mass after adding the test body. Subtract the 1.50 kg addition.'},
      ],
      hint:'Write two expressions for the same stiffness, one for each test condition.',
      solution:[
        {text:'Original and loaded angular frequencies identify k/m and k/(m + 1.50).',math:String.raw`24^2m=18^2(m+1.50)`},
        {text:'Solve for the original inertia before the mass addition.',math:String.raw`m=1.50(18^2)/(24^2-18^2)=1.929\ \mathrm{kg}`},
      ],
      check:'Both tests give a stiffness near 1111 N/m. Changes in mode shape or support stiffness would invalidate this mass inference.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A damped single oscillator has mass 1 kg, damping coefficient 8 N·s/m and stiffness 400 N/m. At the current step xⱼ = 3.0 mm and the previous value is 2.0 mm. Use central differences at the current time with h = 0.010 s and applied force Fⱼ = 2.0 N. Find the next displacement in millimeters.',
      math:String.raw`m\frac{x_{j+1}-2x_j+x_{j-1}}{h^2}+c\frac{x_{j+1}-x_{j-1}}{2h}+kx_j=F_j`,
      label:'Next displacement', unit:'mm', value:4, abs:0.003,
      slips:[
        {value:4.08,feedback:'This drops the centered damping term. It depends on the next unknown as well as the previous displacement.'},
        {value:3.88,feedback:'The current force is nonzero. Retain both excitation and damping.'},
      ],
      hint:'Collect all terms containing the unknown next displacement on one side and express lengths in meters.',
      solution:[
        {text:'Multiplying by h² gives next and previous coefficients 1.04 and 0.96.',math:String.raw`1.04x_{j+1}=(2-0.040)(0.003)-0.96(0.002)+0.00020`},
        {text:'The right-hand side equals 0.00416 m in this mass-normalized substitution.',math:String.raw`x_{j+1}=0.00416/1.04=0.00400\ \mathrm m`},
      ],
      check:'The three positions are equally spaced, so centered acceleration is zero. Damping gives 0.8 N and the spring 1.2 N, exactly balancing the force.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A steady sweep predicts a large order-two response near 2100 rpm. A second trial ramps the drive rapidly through the same range, starting with nonzero vibration. What does the steady result alone establish about peak travel during the ramp?',
      correct:1,
      options:[
        {text:'The same peak is guaranteed because the same speed is reached.',feedback:'The oscillator may not have time to settle at each frequency and has an initial transient.'},
        {text:'It identifies a frequency of concern. A transient calculation or matched ramp measurement is needed to establish peak travel.',feedback:'The response also depends on the ramp rate, initial phase and motion history.'},
        {text:'The ramp peak must be lower because the resonance is crossed faster.',feedback:'Initial vibration and previously built response can reinforce the drive. No bound follows from crossing speed alone.'},
        {text:'A transient response is impossible once viscous damping is positive.',feedback:'Positive damping causes free motion to decay over time. It does not remove it instantly.'},
      ],
      hint:'Ask how much of a steady forcing cycle and decay time the machine spends in each speed interval.',
      solution:[
        {text:'The order-two forcing passes through 70 Hz at the cited speed.',math:String.raw`f=2(2100/60)=70\ \mathrm{Hz}`},
        {text:'During the ramp, forcing phase depends on the integral of instantaneous angular speed. Initial-state motion contributes as well.',math:String.raw`\phi_2(t)=\phi_2(0)+2\int_0^t\Omega(s)\,ds`},
      ],
      check:'A matched ramp test should record the speed history and phase as well as displacement so disagreement can be investigated.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A positive sinusoidal force amplitude is held constant as a single linear oscillator is driven above its undamped natural frequency. Damping is viscous and positive. Force is the phase reference. Which pair of statements describes the steady response?',
      correct:2,
      options:[
        {text:'Displacement lag is below 90° and mean force power is negative.',feedback:'Above the natural frequency the real part of force-to-displacement stiffness is negative, and a passive damper requires positive mean input power.'},
        {text:'Displacement lag is exactly 180° and mean input power is zero.',feedback:'At any finite positive speed positive damping adds an imaginary stiffness component.'},
        {text:'Displacement lag is between 90° and 180° and mean input power is positive.',feedback:'The dynamic stiffness lies in the second quadrant, while average force power supplies viscous losses.'},
        {text:'Displacement leads force by 90° and velocity lags force by 180°.',feedback:'Positive damping cannot absorb net energy from a force exactly opposite velocity for this one-input steady state.'},
      ],
      hint:'Use the signs of the real and imaginary parts of force per displacement, then check the cycle energy balance.',
      solution:[
        {text:'Above the natural frequency k − mω² is negative and cω is positive.',math:String.raw`D=k-m\omega^2+i c\omega,\quad \pi/2<\arg D<\pi`},
        {text:'The reciprocal gives displacement lag. Mean input replaces the strictly positive viscous loss.',math:String.raw`\overline P=\tfrac12c\omega^2|X|^2>0`},
      ],
      check:'As frequency tends to infinity, the lag approaches 180° and the dissipated power tends toward zero for fixed force amplitude.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A periodic force has value +30 N for the first quarter of each period and zero for the remainder. Let θ be phase over 0 to 2π. Using the coefficient definition below, find the peak amplitude of the first harmonic. Include both quadrature terms.',
      math:String.raw`a_1=\pi^{-1}\int_0^{2\pi} F\cos\theta\,d\theta,\qquad b_1=\pi^{-1}\int_0^{2\pi} F\sin\theta\,d\theta`,
      label:'First harmonic force', unit:'N', value:30*Math.SQRT2/Math.PI, abs:0.008,
      slips:[
        {value:30/Math.PI,feedback:'The cosine and sine coefficients are both nonzero. Their vector magnitude gives the peak.'},
        {value:7.5,feedback:'The duty-weighted force is the mean term. Resolve the first periodic component separately.'},
      ],
      hint:'Integrate only on the interval when the pulse is present.',
      solution:[
        {text:'The upper pulse endpoint is π/2. The cosine and sine integrals each equal one over the active interval.',math:String.raw`a_1=30/\pi,\qquad b_1=30/\pi`},
        {text:'Combine orthogonal coefficients into the amplitude of one phase-shifted sinusoid.',math:String.raw`F_1=\sqrt{a_1^2+b_1^2}=30\sqrt2/\pi=13.505\ \mathrm N`},
      ],
      check:'Shifting the pulse in time changes the individual coefficients but preserves their magnitude.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A vertical mass on a linear spring and viscous damper is base-excited at 9.0 Hz. For the absolute motion to be no greater than the foundation motion, the supplied transmissibility requires T ≤ 1. Find the minimum static deflection under gravity for this condition at the stated frequency. Assume finite damping, no preload other than weight, and g = 9.81 m/s².',
      math:String.raw`T^2=\frac{1+(2\zeta r)^2}{(1-r^2)^2+(2\zeta r)^2},\qquad r=\omega/\omega_n`,
      label:'Minimum static deflection', unit:'mm', value:2*9.81e3/(18*Math.PI)**2, abs:0.005,
      slips:[
        {value:9.81e3/(18*Math.PI)**2,feedback:'A ratio r = 1 is the natural-frequency condition. Isolation begins at a higher ratio.'},
        {value:Math.SQRT2*9.81e3/(18*Math.PI)**2,feedback:'The static deflection depends on inverse frequency squared. Square the threshold ratio.'},
      ],
      hint:'The damping term appears on both sides of the squared inequality. Relate stiffness to static deflection after simplifying.',
      solution:[
        {text:'With positive frequency, T ≤ 1 gives (1 − r²)² ≥ 1 and hence r² ≥ 2.',math:String.raw`\delta=mg/k=g/\omega_n^2=gr^2/\omega^2`},
        {text:'Insert the smallest allowable squared frequency ratio and convert to millimeters.',math:String.raw`\delta_{\min}=2(9.81)/(18\pi)^2=6.136\ \mathrm{mm}`},
      ],
      check:'At the threshold the absolute motion equals base amplitude. Strict isolation would need more static deflection in this model.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A two-mode model is fitted with proportional damping C = αM + βK. The undamped natural angular frequencies are 20 and 80 rad/s. The required modal damping ratios are 0.040 and 0.025 respectively. Find the stiffness-proportional coefficient β in seconds. Use the same shape normalization for every matrix.',
      math:String.raw`2\zeta_j=\alpha/\omega_j+\beta\omega_j`,
      label:'Stiffness coefficient', unit:'s', value:0.0004, abs:4e-7,
      slips:[
        {value:0.0002,feedback:'The fitted equations use twice each damping ratio. Keep that factor for both modes.'},
        {value:.05/80,feedback:'The second equation includes the mass-proportional term as well as stiffness damping.'},
      ],
      hint:'Multiply each modal equation by its natural angular frequency to eliminate α by subtraction.',
      solution:[
        {text:'The two modal requirements become two straight-line constraints in α and β.',math:String.raw`1.6=\alpha+400\beta,\qquad4.0=\alpha+6400\beta`},
        {text:'Subtract the first equation from the second.',math:String.raw`\beta=(4.0-1.6)/(6400-400)=0.00040\ \mathrm s`},
      ],
      check:'The corresponding α is 1.44 s⁻¹. Both coefficients are positive and reproduce the two target damping ratios.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A rotor’s unbalance U produces transverse harmonic force amplitude Uω². A linear single-axis support has moving mass 10 kg, stiffness 25,000 N/m and viscous damping 100 N·s/m. At 60 rad/s a calibrated steady sweep measures displacement peak 0.30 mm. Assume this unbalance is the only force. What eccentric mass at 20 mm radius would give this response?',
      label:'Equivalent eccentric mass', unit:'g', value:.00030*Math.hypot(-11000,6000)/60**2/.020*1000, abs:0.015,
      slips:[
        {value:.00030*25000/60**2/.020*1000,feedback:'Static stiffness alone does not describe the force-to-motion relation near resonance.'},
        {value:.00030*11000/60**2/.020*1000,feedback:'Damping adds a quadrature contribution. Retain it when taking dynamic stiffness magnitude.'},
      ],
      hint:'Recover the harmonic force through dynamic stiffness, then undo its speed-squared and radius factors.',
      solution:[
        {text:'The real stiffness is −11,000 N/m and the quadrature term is 6000 N/m.',math:String.raw`F=0.00030\sqrt{11000^2+6000^2}=3.759\ \mathrm N`},
        {text:'Divide by radius times angular speed squared.',math:String.raw`m_e=F/[0.020(60)^2]=0.05221\ \mathrm{kg}`},
      ],
      check:'The implied unbalance is about 1.044 × 10⁻³ kg·m. Multiplying by 3600 s⁻² returns the measured force scale.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A simply supported uniform Euler–Bernoulli beam has second bending frequency 120 Hz. A replacement has exactly the same material, cross section and support type, but is 25% longer. Neglect shear and rotary inertia. Find the third bending frequency of the replacement.',
      math:String.raw`\omega_n=(n\pi/L)^2\sqrt{EI/(\rho A)}`,
      label:'Third frequency', unit:'Hz', value:172.8, abs:0.02,
      slips:[
        {value:144,feedback:'That scales n/L linearly, as for a taut string. A bending beam uses the square.'},
        {value:270,feedback:'That accounts only for the mode-number change. Include the longer span.'},
      ],
      hint:'Form a single frequency ratio so all unchanged properties cancel.',
      solution:[
        {text:'For the original second mode and replacement third mode the ratio uses the square of the mode-number ratio and inverse length ratio.',math:String.raw`f_{3,\rm new}/f_{2,\rm old}=\left(\frac{3}{2(1.25)}\right)^2=1.44`},
        {text:'The 2π conversion between angular and cyclic frequency cancels in this ratio.',math:String.raw`f_{3,\rm new}=120(1.44)=172.8\ \mathrm{Hz}`},
      ],
      check:'Increasing span lowers each individual mode frequency. The increase in mode number more than offsets that effect in this comparison.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A short force record and a much longer force record both have positive net impulse J. Each acts on the same initially stationary undamped oscillator. The long record is a constant positive force lasting one complete natural period. The short record approaches an ideal impulse. What does equal impulse establish about the free motion after the inputs end?',
      correct:1,
      options:[
        {text:'Both leave the same amplitude because the force integrals are equal.',feedback:'A finite-duration force acts while the spring can deliver its own impulse. The applied force integral alone is insufficient.'},
        {text:'The ideal impulse leaves amplitude J/(mωₙ), while the one-period rectangular input leaves zero free amplitude.',feedback:'The short input changes velocity essentially at fixed position. The long one returns the oscillator to its original state at removal.'},
        {text:'The long record leaves the larger free amplitude because it acts for more time.',feedback:'Duration matters through phase. A complete cycle cancels the residual in this idealization.'},
        {text:'Neither can produce motion because the oscillator has no damping.',feedback:'Damping dissipates energy. It is not required for the oscillator to respond to force.'},
      ],
      hint:'For the short input apply impulse–momentum. For the long input find the state at the exact instant the step is removed.',
      solution:[
        {text:'A sudden impulse gives velocity J/m while displacement is continuous. Free response from that state has peak J/(mωₙ).',math:String.raw`X_{\rm impulse}=J/(m\omega_n)`},
        {text:'For the rectangular input take F = J/Tₙ. The step response and its derivative both vanish at a full natural period.',math:String.raw`x(T_n)=\frac Fk[1-\cos(2\pi)]=0,\qquad v(T_n)=\frac{F\omega_n}{k}\sin(2\pi)=0`},
      ],
      check:'The long-force record still produces displacement during the pulse. A test of residual motion alone would miss that travel.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'Two equal masses m are linked to each other by one spring k. They move on a line with no constraint to ground and no damping. Which statement about the linear normal modes is correct?',
      correct:3,
      options:[
        {text:'Both have frequency √(k/m) because both masses touch the spring.',feedback:'The spring develops force only from relative deformation. Common translation carries no restoring energy.'},
        {text:'Only the in-phase motion has a positive frequency.',feedback:'The in-phase shape stretches the spring by zero.'},
        {text:'The frequency of opposite motion vanishes because total momentum can be zero.',feedback:'Center-of-mass momentum can vanish while the internal spring stores and releases energy.'},
        {text:'Common translation has zero frequency and the relative mode has frequency √(2k/m).',feedback:'The spring changes length by twice either coordinate amplitude in opposite motion.'},
      ],
      hint:'Add the equations to study the center coordinate and subtract to study separation.',
      solution:[
        {text:'There is no net external longitudinal force.',math:String.raw`m(\ddot x_1+\ddot x_2)=0`},
        {text:'In the relative coordinate the internal forces reinforce each other.',math:String.raw`m(\ddot x_1-\ddot x_2)+2k(x_1-x_2)=0`},
      ],
      check:'A constant common initial velocity produces drift. Zero frequency here represents an unrestrained rigid motion.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A passive undamped absorber attaches to a primary machine through a spring rated in this model at 3200 N/m. The ideal primary-displacement cancellation frequency must be 12.0 Hz for an applied force on the primary. Find the required absorber mass. Assume no other attachment to the absorber and harmonic steady response.',
      label:'Absorber mass', unit:'kg', value:3200/(24*Math.PI)**2, abs:0.0005,
      slips:[
        {value:3200/12**2,feedback:'Convert the cyclic frequency to radians per second before solving the tuning equation.'},
        {value:3200/(12*Math.PI)**2,feedback:'A complete cycle contains 2π radians.'},
      ],
      hint:'At an exact primary displacement zero, only absorber inertia and its spring act in the absorber equation.',
      solution:[
        {text:'If X = 0 while the absorber moves, the harmonic absorber equation imposes one tuning condition.',math:String.raw`(k-m\omega^2)Y=0,\quad Y\ne0\quad\Rightarrow\quad k=m\omega^2`},
        {text:'Insert the physical angular frequency.',math:String.raw`m=3200/[2\pi(12)]^2=0.5629\ \mathrm{kg}`},
      ],
      check:'This fixes a cancellation at one forcing frequency. It leaves absorber stroke and off-tune machine travel to be checked separately.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A two-point drive has a mode at 85 Hz with shape (1, −0.40). At an order-four crossing the coordinate force peaks are 15 N and 20 N in phase. A damper between the two points is the only element dissipating energy. Assume an isolated mode, harmonic steady response and unit first-coordinate modal scale. Find the minimum link damping coefficient that limits the first coordinate peak to 0.25 mm at exact coincidence.',
      label:'Minimum link damping', unit:'N·s/m', value:7/(1.4**2*2*Math.PI*85*.00025), abs:0.015,
      slips:[
        {value:7/(2*Math.PI*85*.00025),feedback:'That is the required modal damping coefficient. Project the relative extension of the actual link.'},
        {value:23/(1.4**2*2*Math.PI*85*.00025),feedback:'The second shape component is negative. Its force projection partially cancels the first.'},
      ],
      hint:'Find the modal force by projection and the link contribution by dissipation. At coincidence the inertial and stiffness terms cancel.',
      solution:[
        {text:'The force projection is 15 − 0.40(20) = 7 N. The relative endpoint modal displacement is 1.40 times the first coordinate.',math:String.raw`c_j=c(1.40)^2,\qquad |q|=7/(c_j\omega_j)`},
        {text:'At the first-coordinate limit, solve for the physical damper.',math:String.raw`c_{\min}=\frac{7}{(1.40)^2(2\pi\cdot85)(0.00025)}=26.75\ \mathrm{N\,s/m}`},
      ],
      check:'The fourth-order coincidence occurs at 1275 rpm. At that point the two-force projection is much smaller than the sum of force magnitudes.',
    }},
  ],
} satisfies Assessment
