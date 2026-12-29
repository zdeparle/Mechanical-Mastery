import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Mechanical vibrations · Midterm A', minutes:100,
  description:'Infer a loaded tangent stiffness, reconstruct a decay and test force, motion and energy predictions. For harmonic records amplitudes are peak values unless a question says otherwise.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A 3.0 kg guided mass presses into a nonlinear elastic pad whose resisting force is given below for compression x in meters. A constant external force holds the mass at x = 0.010 m. Ignore damping. Find the angular frequency of small free oscillations about this loaded equilibrium.',
      math:String.raw`F(x)=900x+4.0\times10^6 x^3\quad(\mathrm N)`,
      label:'Natural angular frequency', unit:'rad/s', value:Math.sqrt(700), abs:0.01,
      slips:[
        {value:Math.sqrt(1300/3),feedback:'Dividing the equilibrium force by displacement gives a secant. Small changes depend on the local derivative.'},
        {value:Math.sqrt(900/3),feedback:'The cubic contribution has a nonzero derivative at this loaded position.'},
      ],
      hint:'Expand the resisting force for a small increment from the given equilibrium.',
      solution:[
        {text:'Write compression as the equilibrium value plus a small change ξ. The constant applied load balances the pad at the equilibrium compression. Only the change in pad force restores the moving mass.',math:String.raw`F(x_0+\xi)-F(x_0)=F'(x_0)\xi+O(\xi^2),\qquad x_0=0.010\ \mathrm m`},
        {text:'The constant preload cancels the equilibrium force. The coefficient of the linear perturbation is the tangent stiffness.',math:String.raw`k_t=900+3(4.0\times10^6)(0.010)^2=2100\ \mathrm{N/m}`},
        {text:'The linearized equation is mξ″ + ktξ = 0.',math:String.raw`\omega_n=\sqrt{2100/3}=26.458\ \mathrm{rad/s}`},
      ],
      check:'The loaded equilibrium has greater tangent stiffness than the uncompressed state. Its natural frequency increases accordingly.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A critically damped oscillator has natural angular frequency 10 rad/s. Initial displacement is +4 mm and initial velocity is −60 mm/s. The coordinate is measured from equilibrium. What can be said about a zero crossing in free response?',
      correct:2,
      options:[
        {text:'There can be no crossing because the roots are real.',feedback:'Real roots preclude a sustained oscillation. Initial velocity can still carry the mass through zero once.'},
        {text:'It crosses repeatedly at a period of 0.628 s.',feedback:'The repeated negative real root produces an exponential times a linear term. There is no sinusoidal factor.'},
        {text:'It crosses once at 0.20 s and approaches zero from below.',feedback:'The coefficient of time in the linear factor is −20 mm/s.'},
        {text:'It crosses at 0.0667 s because the initial velocity persists.',feedback:'The spring and damping forces immediately change the velocity.'},
      ],
      hint:'Solve for both coefficients of the critically damped response before looking for its sign change.',
      solution:[
        {text:'A repeated root at −10 gives a linear polynomial times an exponential.',math:String.raw`x=(4+Bt)e^{-10t}\ \mathrm{mm},\qquad \dot x(0)=B-40=-60`},
        {text:'The exponential is always positive and the remaining factor vanishes once.',math:String.raw`x=(4-20t)e^{-10t},\qquad t_0=0.20\ \mathrm s`},
      ],
      check:'Critical damping does not impose a particular initial velocity. A release from rest at the same displacement would have no crossing.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A linear oscillator has static flexibility 0.20 mm/N. Free-response fitting gives a decay factor exp(−6t) multiplying oscillations at 32 rad/s, with t in seconds. In a viscously damped one-coordinate model, infer the mass.',
      label:'Inferred mass', unit:'kg', value:5000/(32**2+6**2), abs:0.003,
      slips:[
        {value:5000/32**2,feedback:'The fitted oscillation frequency is the damped value. Restore the squared decay rate.'},
        {value:5000/(32**2-6**2),feedback:'The undamped angular frequency exceeds the observed damped one.'},
      ],
      hint:'Invert the measured static flexibility, then use the magnitude of the complex pole.',
      solution:[
        {text:'Use the pole product to recover natural frequency. The observed 32 rad/s describes damped oscillation. The real part of each pole also contributes to the stiffness-to-mass ratio.',math:String.raw`(s+6-32i)(s+6+32i)=s^2+12s+(6^2+32^2)=s^2+\frac cm s+\frac km`},
        {text:'The measured static flexibility fixes stiffness. The fitted poles are −6 ± 32i.',math:String.raw`k=1/(0.00020)=5000\ \mathrm{N/m},\qquad k/m=6^2+32^2`},
        {text:'Solve for mass from the stiffness-to-mass ratio.',math:String.raw`m=5000/1060=4.717\ \mathrm{kg}`},
      ],
      check:'This mass implies a damping coefficient of about 56.6 N·s/m. A calibrated impulse provides an independent inertia check.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A harmonic actuator applies 80 N peak force at 50 rad/s. Steady displacement amplitude is 4.0 mm and displacement lags force by 30°. Assume a linear oscillator with no other forcing. Find mean mechanical power supplied by the actuator.',
      label:'Mean input power', unit:'W', value:4, abs:0.005,
      slips:[
        {value:8,feedback:'Use both the peak-to-average factor and the force–velocity phase difference.'},
        {value:8*Math.cos(Math.PI/6),feedback:'The quoted phase is displacement lag. Velocity leads displacement by a quarter cycle.'},
      ],
      hint:'Differentiate a cosine displacement lagging a cosine force and average their product through a cycle.',
      solution:[
        {text:'Velocity amplitude is 0.20 m/s. Velocity leads force by 60° because displacement lags by 30°.',math:String.raw`v_{\rm pk}=50(0.004)=0.20\ \mathrm{m/s}`},
        {text:'The mean of aligned peak sinusoids is half the peak product, with a cosine phase factor.',math:String.raw`\bar P=\tfrac12(80)(0.20)\cos60^\circ=4.00\ \mathrm W`},
      ],
      check:'If force and displacement were in phase the corresponding velocity would be in quadrature and the mean work rate would vanish.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'An isolated mass rests on a linear spring and viscous damper attached to a moving foundation. The absolute displacement transmissibility follows the expression below for harmonic excitation. Compare a lightly damped mount with an otherwise identical more heavily damped mount at r = 3. What changes?',
      math:String.raw`T^2=\frac{1+(2\zeta r)^2}{(1-r^2)^2+(2\zeta r)^2}`,
      correct:0,
      options:[
        {text:'T increases with damping but remains below one for finite damping.',feedback:'The common positive term moves the ratio toward one from below.'},
        {text:'T falls with the increased isolation of a stronger damper.',feedback:'The damper itself transmits base velocity. The high-frequency and resonance trends differ.'},
        {text:'T is exactly one at every damping ratio.',feedback:'That equality at nonzero frequency requires (1 − r²)² = 1.'},
        {text:'T crosses above one once damping exceeds critical.',feedback:'At r = 3 the denominator always exceeds the numerator by 63.'},
      ],
      hint:'Compare the two constant terms before adding the same damping contribution to each.',
      solution:[
        {text:'For s = (6ζ)² the squared ratio reduces to a simple rational function.',math:String.raw`T^2=(1+s)/(64+s)=1-63/(64+s)`},
        {text:'At increasing s the positive quantity subtracted from one decreases.',math:String.raw`dT^2/ds=63/(64+s)^2>0`},
      ],
      check:'At resonance increasing damping lowers this transmissibility. The useful damping range depends on both frequency bands.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A linear single-plane balance test at constant speed records complex synchronous displacements. Initially Z₀ = 6 + 2i μm. Adding 2.0 g at a specified reference radius and zero angle gives Z₁ = 8 + 6i μm. After removing the trial mass, what correction mass magnitude is predicted at that same radius? Assume a constant complex influence coefficient and no other synchronous source.',
      label:'Correction mass', unit:'g', value:Math.sqrt(8), abs:0.003,
      slips:[
        {value:Math.hypot(6,2)/Math.hypot(8,6)*2,feedback:'Use the change created by the trial as the influence, not the full trial-run displacement.'},
        {value:Math.sqrt(2),feedback:'The response change comes from 2 g, so the correction-to-trial ratio must be multiplied by 2 g.'},
      ],
      hint:'Subtract phasors before taking magnitudes. The correction response must cancel the initial response.',
      solution:[
        {text:'Divide the complex change by the trial mass to get response per gram.',math:String.raw`a=(Z_1-Z_0)/2=1+2i\ \mathrm{\mu m/g}`},
        {text:'With the trial removed, start again from the original response. The complex response to the correction must cancel both components of that original vector. Subtracting the two measured magnitudes would lose the phase information.',math:String.raw`Z_0+a\,m_c=0,\qquad m_c=-\frac{6+2i}{1+2i}=-2+2i\ \mathrm g`},
        {text:'The correction phasor is −Z₀/a. Its magnitude fixes the mass.',math:String.raw`m_c=|Z_0|/|a|=\sqrt{40/5}=2.828\ \mathrm g`},
      ],
      check:'The complex correction is −2 + 2i g, whose product with 1 + 2i gives −6 − 2i μm.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An undamped 2.0 kg mass attached to an 800 N/m spring starts at rest at equilibrium. A constant 40 N force is applied for exactly half a natural period and then removed without impulse. Find the subsequent free-vibration amplitude.',
      label:'Residual amplitude', unit:'mm', value:100, abs:0.02,
      slips:[
        {value:50,feedback:'That is the static shift under the load. The first half-cycle carries the mass to twice that shift.'},
        {value:0,feedback:'At removal the velocity is zero but the displacement is away from the original equilibrium.'},
      ],
      hint:'Compute displacement and velocity immediately before unloading and retain both across the force discontinuity.',
      solution:[
        {text:'The step shifts equilibrium by 0.050 m. During forcing the mass oscillates about that shifted value.',math:String.raw`x=(40/800)(1-\cos20t),\qquad\dot x=(40/800)20\sin20t`},
        {text:'At 20t = π the state is (0.100 m, 0). The subsequent free response has zero equilibrium offset.',math:String.raw`X=\sqrt{x^2+(\dot x/20)^2}=0.100\ \mathrm m`},
      ],
      check:'The load supplies 4 J of work by removal. The spring stores ½(800)(0.10)² = 4 J.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A mass m translates by x while a second mass 3m translates oppositely by x/2 through an ideal massless constraint. Neglect all other inertia. What effective mass multiplies the acceleration of the coordinate x?',
      correct:1,
      options:[
        {text:'−0.50m because the two displacements have opposite signs',feedback:'Generalized inertia follows the quadratic kinetic energy. Opposite directions do not imply negative mass.'},
        {text:'1.75m from the squared speed ratio',feedback:'The second mass contributes three quarters of m when referred to this coordinate.'},
        {text:'2.50m because the second mass moves half as far',feedback:'A linear displacement ratio alone misses a second factor from the velocity dependence.'},
        {text:'4m because both masses move',feedback:'Adding physical masses directly assumes they both move at the reference speed.'},
      ],
      hint:'Express total kinetic energy in terms of a single generalized velocity.',
      solution:[
        {text:'The velocity ratio of the second body to the first is −1/2.',math:String.raw`T=\tfrac12m\dot x^2+\tfrac12(3m)(-\dot x/2)^2`},
        {text:'Match the coefficient in the form ½meqẋ².',math:String.raw`m_{\rm eq}=m+3m/4=1.75m`},
      ],
      check:'Changing which way the linkage points reverses the sign of the velocity ratio but leaves the referred mass unchanged.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A viscously overdamped oscillator has free-response roots −2 and −12 s⁻¹. It begins at +5.0 mm with velocity −30 mm/s. Find signed displacement at 0.40 s.',
      label:'Displacement', unit:'mm', value:3*Math.exp(-.8)+2*Math.exp(-4.8), abs:0.002,
      slips:[
        {value:5*Math.exp(-.8),feedback:'The slow root alone fails to reproduce the initial velocity. Solve for both amplitudes.'},
        {value:2*Math.exp(-.8)+3*Math.exp(-4.8),feedback:'The two amplitudes have been exchanged. Verify the initial derivative.'},
      ],
      hint:'Use the initial position to constrain the sum of coefficients and the initial velocity to constrain their root-weighted sum.',
      solution:[
        {text:'In millimeters, let x = A exp(−2t) + B exp(−12t).',math:String.raw`A+B=5,\qquad -2A-12B=-30\quad\Rightarrow\quad A=3,\ B=2`},
        {text:'Retain both contributions at the requested time.',math:String.raw`x(0.4)=3e^{-0.8}+2e^{-4.8}=1.364\ \mathrm{mm}`},
      ],
      check:'Both coefficients are positive and both roots are negative, so the displacement decreases monotonically toward zero.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A free-decay record gives exact displacement against time for a single linear oscillator. Initial position and velocity are known, but there is no calibrated force or independent mass information. What parameter information can the record identify for an observed underdamped oscillation?',
      correct:3,
      options:[
        {text:'The mass uniquely from the initial velocity',feedback:'Velocity alone contains no independent momentum or impulse scale.'},
        {text:'Mass, damping and stiffness uniquely from three samples',feedback:'Multiplying the complete free equation by any common positive constant leaves every sample unchanged.'},
        {text:'Stiffness alone from the oscillation period',feedback:'A period depends on inertia and damping as well as stiffness.'},
        {text:'The ratios c/m and k/m, with an undetermined common scale',feedback:'The two characteristic roots determine the normalized coefficients.'},
      ],
      hint:'Divide the homogeneous motion equation by mass and examine what remains.',
      solution:[
        {text:'For observed poles −a ± iωd, the normalized characteristic polynomial is fixed.',math:String.raw`s^2+2as+(a^2+\omega_d^2)=0`},
        {text:'The measured motion determines the two ratios but survives a common scaling of m, c and k.',math:String.raw`c/m=2a,\qquad k/m=a^2+\omega_d^2`},
      ],
      check:'A known static force and its equilibrium displacement would supply one absolute scale to resolve the ambiguity.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A machine base executes harmonic displacement of peak amplitude 0.60 mm at frequency ratio r = 2.0. A linear mount has damping ratio 0.15. Find the peak relative displacement between mass and base, using the magnitude relation below.',
      math:String.raw`\frac{|X-Y|}{|Y|}=\frac{r^2}{\sqrt{(1-r^2)^2+(2\zeta r)^2}}`,
      label:'Relative amplitude', unit:'mm', value:2.4/Math.hypot(3,.6), abs:0.0008,
      slips:[
        {value:.60*Math.hypot(1,.6)/Math.hypot(3,.6),feedback:'That is absolute mass amplitude. The relative motion governs mount travel.'},
        {value:0.8,feedback:'An undamped denominator gives 0.80 mm. Include the viscous term.'},
      ],
      hint:'Use the phasor difference X − Y. Its magnitude generally differs from the difference of absolute amplitudes.',
      solution:[
        {text:'At this speed the real dynamic factor is −3 and the damping term is 0.60.',math:String.raw`D=\sqrt{(-3)^2+0.60^2}=\sqrt{9.36}`},
        {text:'The relative forcing numerator is r² times the base amplitude.',math:String.raw`|X-Y|=0.60(4)/\sqrt{9.36}=0.7845\ \mathrm{mm}`},
      ],
      check:'Relative travel can exceed the base amplitude even when absolute motion of the isolated mass is small.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Two identical eccentric masses of 8.0 g are mounted at radius 25 mm in planes 0.18 m apart on a rigid rotor. Their angular positions differ by 180°. The rotor turns at 3000 rpm. Neglect other unbalance. Find the magnitude of the rotating couple generated by this pair.',
      label:'Couple magnitude', unit:'N·m', value:.008*.025*(100*Math.PI)**2*.18, abs:0.005,
      slips:[
        {value:0,feedback:'The force vectors cancel, but their axial separation produces a moment.'},
        {value:.008*.025*(100*Math.PI)**2*.36,feedback:'Each force has half the plane spacing as its arm about the midpoint. Summing both gives one force times the full spacing.'},
      ],
      hint:'Compute the force magnitude in either plane and retain the axial separation.',
      solution:[
        {text:'Each plane has angular speed 100π rad/s and centrifugal force scale m e ω².',math:String.raw`F=0.008(0.025)(100\pi)^2=19.739\ \mathrm N`},
        {text:'Equal opposed forces form a couple equal to either force times their separation.',math:String.raw`M=19.739(0.18)=3.553\ \mathrm{N\,m}`},
      ],
      check:'A single force-balance check at one plane could miss this rotating moment even with zero resultant force.',
    }},
  ],
} satisfies Assessment
