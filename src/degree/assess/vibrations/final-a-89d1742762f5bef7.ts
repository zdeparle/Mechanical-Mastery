import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Mechanical vibrations · Final A', minutes:160,
  description:'Evaluate which frequencies and modes reach a sensor. Size absorber travel, test a time integrator and compare steady operation with a speed crossing.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A linear instrument sees a periodic ±12 N square force with equal positive and negative half cycles, fundamental angular frequency 20 rad/s and zero mean. At 60 rad/s its measured displacement receptance magnitude is 0.080 mm/N. Use the supplied sine series and report only the third harmonic acceleration peak in m/s². Ignore transients.',
      math:String.raw`F(t)=\frac{48}{\pi}\left[\sin(20t)+\frac13\sin(60t)+\frac15\sin(100t)+\dots\right]`,
      label:'Third harmonic acceleration', unit:'m/s²', value:16/Math.PI*.000080*60**2, abs:0.003,
      slips:[
        {value:48/Math.PI*.000080*60**2,feedback:'The specified third harmonic has one third the fundamental force coefficient.'},
        {value:16/Math.PI*.000080*20**2,feedback:'The acceleration conversion uses this harmonic’s 60 rad/s frequency.'},
      ],
      hint:'Recover the third harmonic force and apply the receptance measured at that same frequency.',
      solution:[
        {text:'The third force coefficient is 16/π N. Multiply by the displacement response per newton in SI units.',math:String.raw`X_3=(16/\pi)(0.080\times10^{-3})\ \mathrm m`},
        {text:'A harmonic displacement has acceleration peak equal to squared angular frequency times displacement peak.',math:String.raw`a_3=60^2X_3=1.467\ \mathrm{m/s^2}`},
      ],
      check:'The displacement harmonic is only about 0.407 mm. The squared frequency factor makes it important in acceleration.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A conservative two-coordinate model has a symmetric stiffness matrix, positive definite diagonal mass matrix diag(2, 1) kg and two distinct natural frequencies. One real mode has shape (1, 1). Which candidate can be the other mode?',
      correct:2,
      options:[
        {text:'(1, −1)',feedback:'That is orthogonal in unweighted coordinates, but the given mass matrix weights the first coordinate twice.'},
        {text:'(2, −1)',feedback:'The mass-weighted product is 4 − 1, which does not vanish.'},
        {text:'(1, −2)',feedback:'The mass-weighted product with the first mode is 2 − 2 = 0.'},
        {text:'(−1, −1)',feedback:'This is a rescaling of the first shape and supplies no independent coordinate.'},
      ],
      hint:'Use the inner product associated with kinetic energy.',
      solution:[
        {text:'Premultiply the two undamped eigenvalue equations by the opposite shape and subtract, using symmetry.',math:String.raw`(\omega_1^2-\omega_2^2)\phi_1^\mathsf{T}M\phi_2=0`},
        {text:'The frequencies differ. For a candidate (a, b) the remaining condition is linear.',math:String.raw`2a+b=0`},
      ],
      check:'Multiplying the second shape by any nonzero scale leaves the orthogonality condition intact.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'At one forcing frequency the complex modal displacements in millimeters are q₁ = 2 + i and q₂ = 1 − 2i. The real shapes are φ₁ = (1, 1) and φ₂ = (1, −1). A differential sensor reports x₁ − x₂/2. Find the peak magnitude of this sensor output using the same complex convention for both modal responses.',
      math:String.raw`\mathbf x=\phi_1 q_1+\phi_2 q_2`,
      label:'Sensor amplitude', unit:'mm', value:Math.sqrt(12.5), abs:0.003,
      slips:[
        {value:2*Math.sqrt(5),feedback:'Taking magnitudes before summing loses phase. The differential sensor acts on complex displacements.'},
        {value:Math.sqrt(10),feedback:'That is the magnitude of the physical first coordinate. Include the second sensor term.'},
      ],
      hint:'Apply the sensor row to each shape to get signed modal observation factors.',
      solution:[
        {text:'The sensor sees one half of the first modal displacement and three halves of the second.',math:String.raw`y=0.5q_1+1.5q_2=2.5-2.5i\ \mathrm{mm}`},
        {text:'Take magnitude only after complex superposition.',math:String.raw`|y|=\sqrt{2.5^2+2.5^2}=3.536\ \mathrm{mm}`},
      ],
      check:'Direct reconstruction gives x₁ = 3 − i and x₂ = 1 + 3i mm, producing the same sensor phasor.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An undamped absorber mass 0.50 kg is attached to a primary mass of 5.0 kg through a spring of 800 N/m. The primary connects to ground through 10,000 N/m. A 24 N peak harmonic force acts only on the primary at 30 rad/s. Assume a bounded harmonic particular solution. Find the primary displacement amplitude in millimeters.',
      math:String.raw`\begin{bmatrix} K+k-M\omega^2&-k\\-k&k-m\omega^2\end{bmatrix}\begin{bmatrix}X\\Y\end{bmatrix}=\begin{bmatrix}F\\0\end{bmatrix}`,
      label:'Primary amplitude', unit:'mm', value:24000*350/(6300*350-800**2), abs:0.004,
      slips:[
        {value:24000/5500,feedback:'That is the response with the absorber removed. Include the coupling force.'},
        {value:0,feedback:'The antiresonance occurs at √(800/0.50) = 40 rad/s, different from the stated drive speed.'},
      ],
      hint:'Use the absorber equation to express Y in terms of X before solving the primary equation.',
      solution:[
        {text:'The dynamic coefficients at 30 rad/s are 6300 and 350 N/m on the diagonal with −800 N/m off diagonal.',math:String.raw`350Y=800X,\qquad 6300X-800Y=24`},
        {text:'Elimination gives the primary response, with meters converted to millimeters.',math:String.raw`X=\frac{24}{6300-800^2/350}=5.367\times10^{-3}\ \mathrm m`},
      ],
      check:'The determinant is 1,565,000 (N/m)², so the specified undamped forcing frequency is distinct from both coupled poles.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A horizontal carriage model at rest uses one translation coordinate. A revised mount permits a small pitch rotation as well. A sensor lies above the mass center, and a horizontal drive acts below it. Which evidence would most directly challenge a translation-only model?',
      correct:1,
      options:[
        {text:'The static compliance varies if all support spring constants are changed.',feedback:'Changing the springs alters translational stiffness even with no pitch freedom.'},
        {text:'Two simultaneous calibrated horizontal displacement probes at different heights report unequal complex responses at the same frequency.',feedback:'Pure translation of a rigid body gives identical displacement at both points. Pitch creates a height-dependent contribution.'},
        {text:'The same probe gives twice the displacement under twice the small force.',feedback:'That proportionality is compatible with a linear translation-only model.'},
        {text:'A steady force produces a fixed horizontal offset.',feedback:'That is an expected result under static translational stiffness.'},
      ],
      hint:'Write the small horizontal motion of a rigid point at a signed height above the carriage center.',
      solution:[
        {text:'For translation x and positive counterclockwise pitch θ, horizontal motion depends on height y.',math:String.raw`u(y)=x-y\theta`},
        {text:'Subtract two probe motions. A pure translation would make this difference zero.',math:String.raw`u(y_1)-u(y_2)=-(y_1-y_2)\theta`},
      ],
      check:'Probe alignment and phase matching matter. If the body can deform, nonrigid motion is another possible explanation for a measured difference.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A uniform taut string of length 1.20 m and mass per length 0.050 kg/m is fixed at both ends. In a small transverse vibration test the third mode frequency is 100 Hz. Neglect bending stiffness and sag. Estimate the tension.',
      label:'String tension', unit:'N', value:320, abs:0.1,
      slips:[
        {value:2880,feedback:'That treats the observed third mode as the fundamental. The third mode contains three half wavelengths.'},
        {value:80,feedback:'The wavelength of mode n is 2L/n. Use both ends of a half-wave interval.'},
      ],
      hint:'Determine wavelength from the boundary conditions, then combine wave speed and mass per length.',
      solution:[
        {text:'Three half-wavelengths span the full length. Frequency times wavelength gives wave speed.',math:String.raw`\lambda=2(1.20)/3=0.80\ \mathrm m,\qquad v=100(0.80)=80\ \mathrm{m/s}`},
        {text:'Tension follows from the transverse string wave equation.',math:String.raw`T=\mu v^2=0.050(80)^2=320\ \mathrm N`},
      ],
      check:'The inferred fundamental is 33.33 Hz. The third mode has two interior displacement nodes.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A free oscillator starts at a positive displacement maximum of 10 mm. The next negative extremum, 0.080 s later, has magnitude 7.50 mm. Assume linear viscous underdamping. Find the magnitude of the next positive maximum.',
      label:'Next positive peak', unit:'mm', value:5.625, abs:0.002,
      slips:[
        {value:7.5,feedback:'The second recorded peak has opposite sign. A full cycle contains two half-cycle decays.'},
        {value:5,feedback:'Successive half cycles scale amplitude by a constant factor rather than subtracting a fixed amount.'},
      ],
      hint:'The extrema are separated by half a damped period, and their magnitudes share the same exponential decay.',
      solution:[
        {text:'Each half-cycle reduces peak magnitude by the same factor.',math:String.raw`r=e^{-aT_d/2}=7.50/10=0.75`},
        {text:'Advance one more half-cycle to return to positive sign.',math:String.raw`X_2=10r^2=5.625\ \mathrm{mm}`},
      ],
      check:'The inferred sequence of signed extrema is +10, −7.50, +5.625 mm. Equal fractional losses are consistent with viscous damping.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'An undamped oscillator is integrated with the stated central-difference recurrence. For ωh = 1 the roots have unit magnitude. Which conclusion follows about the phase accumulated per step compared with the exact solution?',
      math:String.raw`x_{j+1}=[2-(\omega h)^2]x_j-x_{j-1}`,
      correct:0,
      options:[
        {text:'The discrete phase advance is π/3 radians, larger than the exact one radian.',feedback:'The root angle has cosine 1/2, giving a positive phase lead.'},
        {text:'Both advances are one radian because the numerical amplitude remains bounded.',feedback:'Unit magnitude controls growth. It does not determine the phase of a root.'},
        {text:'The numerical advance is smaller because the method dissipates energy at this step.',feedback:'Both roots have unit modulus. The initial phase error follows from their argument.'},
        {text:'The method is unstable because the recurrence has a negative coefficient.',feedback:'Root magnitude, rather than a single coefficient sign, determines growth for this linear recurrence.'},
      ],
      hint:'Insert a trial sequence exp(ijψ) and add the forward and backward phase factors.',
      solution:[
        {text:'For ωh = 1 the central relation is xⱼ₊₁ + xⱼ₋₁ = xⱼ.',math:String.raw`2\cos\psi=1\quad\Rightarrow\quad\psi=\pi/3`},
        {text:'The exact harmonic advances by ωh = 1. The discrete phase lead per step is positive.',math:String.raw`\Delta\psi=\pi/3-1=0.04720\ \mathrm{rad}`},
      ],
      check:'After many cycles an amplitude-stable integration can still put positive peaks at substantially wrong times.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A viscously damped linear instrument is driven by a known constant-amplitude sinusoidal force. Independent static testing gives stiffness 8000 N/m. At 40 rad/s displacement lags force by exactly 90°, and the measured displacement amplitude is 2.50 mm for 12 N peak force. Assuming a viscous single-coordinate model, infer damping ratio.',
      label:'Damping ratio', unit:'', value:0.3, abs:0.0005,
      slips:[
        {value:0.6,feedback:'That is cω/k at this quadrature condition. Divide by two for the damping ratio.'},
        {value:120,feedback:'This is the coefficient in N·s/m. Normalize by the critical coefficient for the identified model.'},
      ],
      hint:'At quadrature the real part of dynamic stiffness is zero. Use its imaginary part for the damping force.',
      solution:[
        {text:'The phase identifies k = mω², so m = 5 kg. The force amplitude determines c.',math:String.raw`c=12/(40\cdot0.00250)=120\ \mathrm{N\,s/m}`},
        {text:'Divide by the critical damping coefficient.',math:String.raw`\zeta=120/[2\sqrt{8000(5)}]=0.300`},
      ],
      check:'For these parameters the natural frequency is 40 rad/s, while the constant-force displacement maximum occurs at a lower frequency.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A symmetric two-support drive has an antisymmetric mode φ = (1, −1) at 72 Hz. An order-three forcing component has equal in-phase amplitudes on the two coordinates at every speed. The drive crosses 1440 rpm. In the exact linear symmetric model with classical damping and zero initial motion, what follows for this mode?',
      correct:3,
      options:[
        {text:'It must resonate because order three reaches 72 Hz.',feedback:'Frequency coincidence supplies only one condition. The generalized force also matters.'},
        {text:'It resonates at 2160 rpm instead because there are two coordinates.',feedback:'Mode count does not multiply or divide the shaft-order relation.'},
        {text:'It is excited only when the damping ratio is nonzero.',feedback:'Classical damping decouples the modal equations. A zero modal load cannot produce forced motion from rest.'},
        {text:'The third order crosses its frequency with zero modal force, so the crossing alone produces no response in this mode.',feedback:'Equal in-phase coordinate forces have zero projection onto the difference mode.'},
      ],
      hint:'Check the speed-to-frequency conversion and the signed modal force as two separate conditions.',
      solution:[
        {text:'The third order at 1440 rpm has the specified mode frequency.',math:String.raw`f_3=3(1440)/60=72\ \mathrm{Hz}`},
        {text:'The modal input is the signed inner product of the force pattern and shape.',math:String.raw`Q=\phi^\mathsf T\begin{bmatrix}F\\F\end{bmatrix}=F-F=0`},
      ],
      check:'An actual asymmetry or a phase mismatch could create a nonzero projection. A two-channel force measurement can test that premise.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A linear oscillator with viscous damping coefficient 45 N·s/m vibrates steadily at 12 Hz with displacement amplitude 1.50 mm. Assume all dissipated mechanical energy is lost in this damper. Find the energy dissipated per cycle.',
      label:'Energy per cycle', unit:'J', value:45*Math.PI*24*Math.PI*.0015**2, abs:0.00004,
      slips:[
        {value:.5*45*(24*Math.PI*.0015)**2,feedback:'That is mean dissipated power. Convert from joules per second to joules per cycle.'},
        {value:45*Math.PI*12*.0015**2,feedback:'The cycle integral contains the angular frequency in rad/s. Convert 12 Hz before evaluating it.'},
      ],
      hint:'Integrate the instantaneous power c times velocity squared over one period.',
      solution:[
        {text:'For peak displacement X the mean square velocity is ω²X²/2.',math:String.raw`\overline P=\tfrac12 c\omega^2 X^2`},
        {text:'Multiply the mean power by the cycle period.',math:String.raw`E_d=\pi c\omega X^2=\pi(45)(24\pi)(0.00150)^2=0.02398\ \mathrm J`},
      ],
      check:'Twelve such losses each second require about 0.288 W of steady power input.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A shaft runs at 1800 rpm and produces a real fourth-order displacement component. A tachometer confirms constant speed. A sensor samples at exactly 200 Hz without anti-alias filtering and shows a spectral peak at 80 Hz. What can the measured record establish?',
      correct:1,
      options:[
        {text:'The fourth order is impossible because the peak is below 100 Hz.',feedback:'Frequencies above Nyquist can fold into the visible band.'},
        {text:'Both a 120 Hz fourth order and a genuine 80 Hz component can contribute at the observed bin. A new acquisition is needed to distinguish them.',feedback:'The two frequencies are conjugate aliases for a real sequence at 200 Hz.'},
        {text:'The 80 Hz peak gives the true fourth-order amplitude even if another 80 Hz source is present.',feedback:'Aliased and physical components combine with phase at the same observed frequency.'},
        {text:'Zero padding the same record separates true 80 Hz motion from the fourth order.',feedback:'Extra transform points cannot resolve signals that give the same samples.'},
      ],
      hint:'Convert shaft speed to frequency and compare the forcing order with the nearest multiple of the sample clock.',
      solution:[
        {text:'The order frequency exceeds the 100 Hz Nyquist frequency.',math:String.raw`f_4=4(1800/60)=120\ \mathrm{Hz}`},
        {text:'Sampling produces the same real sinusoidal frequency as the reflected component, with phase transformed.',math:String.raw`f_{\rm alias}=|120-200|=80\ \mathrm{Hz}`},
      ],
      check:'A second calibrated record at a sufficiently high sampling rate with appropriate analog filtering could distinguish the two physical components.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A motor on a fixed base receives a sinusoidal force at angular frequency 90 rad/s. Its mass is 8.0 kg, the mount stiffness is 7200 N/m and viscous damping is 96 N·s/m. The steady displacement peak is 0.80 mm. Find the amplitude of the total force transmitted to the foundation by the spring and damper.',
      label:'Transmitted force', unit:'N', value:.0008*Math.hypot(7200,90*96), abs:0.008,
      slips:[
        {value:12.672,feedback:'The spring and viscous forces peak a quarter cycle apart. Combine their phasors.'},
        {value:5.76,feedback:'The damper also acts on the foundation. Include its speed-dependent force.'},
      ],
      hint:'Form the foundation force from displacement and velocity rather than the full dynamic stiffness of the mass.',
      solution:[
        {text:'The spring and damping amplitudes are 5.76 and 6.912 N. Their relative phase is 90°.',math:String.raw`F_T=(k+i\omega c)X`},
        {text:'Take the magnitude of this complex force.',math:String.raw`|F_T|=0.00080\sqrt{7200^2+(90\cdot96)^2}=8.997\ \mathrm N`},
      ],
      check:'The inertial force acts in the moving mass balance. It is absent from the direct force transmitted by these two mount elements.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A conservative system has real mode shapes φ₁ = (1, 1) and φ₂ = (1, −3) active at angular frequencies 10 and 20 rad/s. It is released from rest at physical displacement vector (6, −2) mm. Find the signed displacement of coordinate 2 at t = π/20 s. Use the stated shape scales.',
      label:'Second displacement', unit:'mm', value:6, abs:0.003,
      slips:[
        {value:-6,feedback:'The second mode has reversed sign by this time. Its second component is also negative.'},
        {value:2,feedback:'The modal amplitude still needs multiplication by the mode shape at coordinate 2.'},
      ],
      hint:'Decompose the initial displacement into the two mode shapes before advancing each cosine.',
      solution:[
        {text:'At release q₁ + q₂ = 6 and q₁ − 3q₂ = −2, giving q₁ = 4 and q₂ = 2 mm.',math:String.raw`x_2(t)=4\cos(10t)-6\cos(20t)\ \mathrm{mm}`},
        {text:'The first cosine is zero while the second is −1.',math:String.raw`x_2(\pi/20)=0-6(-1)=+6\ \mathrm{mm}`},
      ],
      check:'At t = 0 the same reconstruction gives −2 mm with zero velocity, as prescribed.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A linear synchronous balance trial records the same nonzero complex vibration vector before and after adding a known nonzero trial unbalance. Speed, phase origin and sensor location are held fixed. What does the standard single-plane influence calculation support at this sensor and speed?',
      correct:0,
      options:[
        {text:'The estimated influence is zero, so this record cannot determine a finite correction that cancels the original vector.',feedback:'The correction relation would require division by zero. Check the trial and seek a responsive measurement or plane.'},
        {text:'The rotor has no unbalance because the trial vector is unchanged.',feedback:'A nonresponsive measurement can result from poor modal observability or a trial problem. The source remains unidentified.'},
        {text:'The original complex vector is itself the required correction mass.',feedback:'The vibration vector has response units and needs a calibrated influence to map it to unbalance.'},
        {text:'A correction equal to the negative trial will cancel the original vibration.',feedback:'The observed trial made no change. Reversing it predicts no change under the same linear relation.'},
      ],
      hint:'Compute the complex increment per unit trial before attempting to invert it.',
      solution:[
        {text:'The two observed vectors coincide and the trial is nonzero.',math:String.raw`a=(Z_{\rm trial}-Z_0)/U_{\rm trial}=0`},
        {text:'For any finite candidate correction U, the fitted prediction stays at the original nonzero response.',math:String.raw`Z_{\rm pred}=Z_0+aU=Z_0`},
      ],
      check:'The trial supplies no local sensitivity. This finding cannot by itself separate a physical node from an instrumentation or trial error.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A mode is represented with shape φ = (1, −0.50), modal mass 3.0 kg and angular frequency 60 rad/s. A small viscous link joins the two moving points with damping coefficient 12 N·s/m. Using a single-mode estimate with unchanged shape, find the increase in modal damping ratio caused by this link.',
      label:'Damping ratio increase', unit:'', value:0.075, abs:0.0001,
      slips:[
        {value:12/(2*3*60),feedback:'The damper sees relative velocity at both ends. Project that relative motion into the mode.'},
        {value:0.05,feedback:'The mode shape difference appears squared in dissipated power.'},
      ],
      hint:'Express damper extension rate in terms of the generalized velocity and compare dissipation.',
      solution:[
        {text:'The end velocities are in opposite directions. Their difference is 1.50 times the modal velocity.',math:String.raw`\Delta c_j=12[1-(-0.50)]^2=27\ \mathrm{N\,s/m}`},
        {text:'Normalize with the modal mass and angular frequency for this same scaling.',math:String.raw`\Delta\zeta_j=27/[2(3.0)(60)]=0.0750`},
      ],
      check:'A rigid common translation would not stretch this link and would gain no damping from it.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two equal positive impulses of 0.24 N·s are applied to a 2.0 kg undamped oscillator initially at rest. They are separated by one quarter of the natural period. The natural angular frequency is 30 rad/s. Find the free displacement amplitude after the second impulse.',
      label:'Residual amplitude', unit:'mm', value:4*Math.SQRT2, abs:0.003,
      slips:[
        {value:8,feedback:'Both impulses would add directly to velocity if simultaneous. Here a quarter period separates them.'},
        {value:4,feedback:'The first displacement peak persists as the second impulse adds velocity. Both enter the residual amplitude.'},
      ],
      hint:'Find the state immediately before the second impulse and change velocity without changing displacement.',
      solution:[
        {text:'The first velocity jump is 0.12 m/s. A quarter cycle later that motion is at its displacement peak.',math:String.raw`x^-=0.12/30=0.004\ \mathrm m,\qquad v^-=0`},
        {text:'The second impulse adds 0.12 m/s. Use quadrature components of the new free response.',math:String.raw`X=\sqrt{(4)^2+(4)^2}=5.657\ \mathrm{mm}`},
      ],
      check:'The second impulse occurs when the incoming velocity is zero. It adds the same energy as the first impulse, increasing amplitude by √2.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A driven primary mass is connected to an auxiliary oscillator by a spring k and a viscous damper c in parallel. The absorber has mass m. A nonzero harmonic force acts only on the primary. In the supplied linear harmonic response, the denominator is finite and nonzero at a positive frequency Ω. How does positive c affect an exact primary displacement zero?',
      math:String.raw`X/F=\frac{k-m\Omega^2+i c\Omega}{D(\Omega)}`,
      correct:2,
      options:[
        {text:'The zero stays exactly at √(k/m).',feedback:'At that frequency only the real term cancels. The damping term remains.'},
        {text:'The zero shifts to the damped natural frequency of the isolated absorber.',feedback:'A real-frequency zero requires both real and imaginary numerator components to vanish at the same frequency.'},
        {text:'There is no exact zero at positive real frequency for c > 0 in this response.',feedback:'The numerator has a strictly positive imaginary component for positive c and Ω.'},
        {text:'Positive damping makes X vanish throughout a finite interval around tuning.',feedback:'Damping changes the frequency response continuously and can limit split peaks. It does not create a band of zeros in this model.'},
      ],
      hint:'For a zero of a complex quantity, test the real and imaginary parts separately.',
      solution:[
        {text:'The real part vanishes at Ω² = k/m only.',math:String.raw`k-m\Omega^2=0`},
        {text:'At every positive frequency the damping contribution prevents a zero numerator.',math:String.raw`|k-m\Omega^2+i c\Omega|^2=(k-m\Omega^2)^2+c^2\Omega^2>0`},
      ],
      check:'A shallow residual minimum can still be useful if reduced peak responses and absorber travel are acceptable across the operating band.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A uniform simply supported beam has total mass 6.0 kg and fixed bending stiffness. Use the trial shape sin(πx/L) with unit amplitude at midspan. The unloaded fundamental frequency is exactly 42 Hz for this ideal beam. A point mass of 2.0 kg with negligible rotary inertia is added at midspan. Estimate the new frequency by the Rayleigh quotient using the same trial shape.',
      label:'Rayleigh estimate', unit:'Hz', value:42*Math.sqrt(3/5), abs:0.015,
      slips:[
        {value:42*Math.sqrt(6/8),feedback:'The beam mass is distributed along a nonuniform shape. Only its modal effective mass enters this quotient.'},
        {value:42*3/5,feedback:'The mass ratio scales squared frequency. Take its square root for frequency.'},
      ],
      hint:'Compare the shape-weighted kinetic energies with and without the point mass at the same generalized speed.',
      solution:[
        {text:'The mean of sin² over the span is one half, giving a beam modal mass of 3 kg. The midspan mass contributes its full 2 kg.',math:String.raw`M_0=6/2=3,\qquad M_1=3+2=5\ \mathrm{kg}`},
        {text:'The trial shape and generalized stiffness are unchanged.',math:String.raw`f_R=42\sqrt{3/5}=32.533\ \mathrm{Hz}`},
      ],
      check:'The admissible trial shape supplies an upper bound for the loaded fundamental under the stated conservative model. It need not be its exact new mode.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A mode at 48 Hz has modal mass 4 kg when normalized to unit displacement at a monitored point. A rotating order produces a measured modal force peak of 18 N at the speed where this mode is in exact frequency coincidence. Assume a single viscously damped mode in steady response. What minimum damping ratio limits the monitored peak to 0.40 mm at that speed only?',
      label:'Required damping ratio', unit:'', value:18/(2*4*(96*Math.PI)**2*.0004), abs:0.0001,
      slips:[
        {value:18/(4*(96*Math.PI)**2*.0004),feedback:'The quadrature response denominator is 2ζ times modal stiffness. Keep the factor two.'},
        {value:18/(2*4*48**2*.0004),feedback:'Use angular frequency in the dynamic stiffness relation. Convert hertz to radians per second.'},
      ],
      hint:'At exact frequency equality only the damping contribution remains in the modal dynamic stiffness.',
      solution:[
        {text:'The mode is normalized to the sensor, so its amplitude limit is 0.00040 m.',math:String.raw`X=\frac{F_j}{2\zeta M_j\omega_j^2},\qquad\omega_j=2\pi(48)`},
        {text:'Invert at the travel limit.',math:String.raw`\zeta_{\min}=\frac{18}{2(4)(96\pi)^2(0.00040)}=0.06184`},
      ],
      check:'A full operating assessment would also check nearby speeds, mode overlap and passage through the resonance during run-up.',
    }},
  ],
} satisfies Assessment
