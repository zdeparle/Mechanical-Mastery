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
        {text:'It approaches zero from above without crossing.',feedback:'Real roots preclude a sustained oscillation. Initial velocity can still carry the mass through zero once.'},
        {text:'It crosses repeatedly with a period of 0.628 s.',feedback:'The repeated negative real root produces an exponential times a linear term. There is no sinusoidal factor.'},
        {text:'It crosses at 0.20 s and approaches zero from below.',feedback:'The coefficient of time in the linear factor is −20 mm/s.'},
        {text:'It crosses at 0.0667 s and approaches zero from below.',feedback:'The spring and damping forces immediately change the velocity.'},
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
      prompt:'A mount sees the same nonzero sinusoidal base motion in two steady runs at frequency ratio r = √2. Only the viscous damping ratio changes, from 0.10 to 0.30. Let X and Y be the mass and base displacement phasors. One probe measures absolute mass amplitude and the other measures travel amplitude across the mount. How do the readings change?',
      math:'\\begin{gathered}D=(1-r^2)^2+4\\zeta^2r^2\\\\\\left|\\frac{X}{Y}\\right|^2=\\frac{1+4\\zeta^2r^2}{D},\\quad\\left|\\frac{X-Y}{Y}\\right|^2=\\frac{r^4}{D}\\end{gathered}',
      options:[
        {text:'Mass amplitude is unchanged. Travel decreases.', feedback:'The absolute ratio stays at one while the denominator of the travel ratio grows.'},
        {text:'Mass amplitude increases. Travel decreases.', feedback:'An increase in the absolute ratio occurs above crossover. At this frequency its numerator and denominator match.'},
        {text:'Mass amplitude decreases. Travel decreases.', feedback:'Damping changes both parts of the absolute ratio by the same amount in quadrature. Compare their squares.'},
        {text:'Mass amplitude is unchanged. Travel is unchanged.', feedback:'Equal absolute amplitudes leave the phase difference free to change. The travel numerator stays fixed while its denominator grows.'},
      ],
      correct:0,
      hint:'Evaluate the two numerators separately at the given frequency ratio.',
      solution:[
        {text:'Write the common squared denominator at crossover. It equals the squared numerator of the absolute ratio.', math:'D=(1-2)^2+8\\zeta^2=1+8\\zeta^2,\\quad |X/Y|=1'},
        {text:'The travel ratio has a constant numerator. It falls from about 1.925 to 1.525.', math:'|(X-Y)/Y|=\\frac{2}{\\sqrt{1+8\\zeta^2}}'},
      ],
      check:'The relative probe measures a phasor difference. Two equal amplitudes can still give a nonzero travel reading.',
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
      prompt:'A horizontal 2.50 kg slider on a linear 1000 N/m spring is held at x = −10.0 mm from its unloaded equilibrium. It is released from rest as a constant +20.0 N force starts. The force stops after one quarter of a natural period. Neither switch delivers an impulse. Neglect damping. Find the amplitude of the ensuing free motion.',
      label:'Free amplitude', unit:'mm', value:36.05551275463989, abs:0.02,
      slips:[
        {value:20, feedback:'This is the release position. The slider also carries kinetic energy.'},
        {value:28.284271247461902, feedback:'The slider began 10 mm to the left of the unloaded origin. Include this offset in the motion about the loaded equilibrium.'},
        {value:30, feedback:'This is the excursion about the loaded equilibrium. Removing the force moves the center of oscillation.'},
      ],
      hint:'Measure the starting offset from the equilibrium that applies during the pulse.',
      solution:[
        {text:'While the force acts, the equilibrium shifts to +20 mm. The initial offset from there is −30 mm.', math:'\\omega_n=20\\ \\mathrm{rad/s},\\qquad x(t)=(20-30\\cos20t)\\ \\mathrm{mm}'},
        {text:'At one quarter period the slider crosses the loaded equilibrium at +600 mm/s. The release preserves both position and speed.', math:'x_r=20\\ \\mathrm{mm},\\qquad v_r/\\omega_n=30\\ \\mathrm{mm}'},
        {text:'Combine the two state components about the original origin.', math:'A=\\sqrt{x_r^2+(v_r/\\omega_n)^2}=\\sqrt{1300}\\ \\mathrm{mm}\\simeq36.06\\ \\mathrm{mm}'},
      ],
      check:'The spring initially holds 0.050 J. The actuator adds 20 N through 0.030 m, leaving 0.650 J in the free oscillator.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A mass m translates by x while a second mass 3m translates oppositely by x/2 through an ideal massless constraint. Neglect all other inertia. What effective mass multiplies the acceleration of the coordinate x?',
      correct:1,
      options:[
        {text:'−0.50m',feedback:'Generalized inertia follows the quadratic kinetic energy. Opposite directions do not imply negative mass.'},
        {text:'1.75m',feedback:'The second mass contributes three quarters of m when referred to this coordinate.'},
        {text:'2.50m',feedback:'A linear displacement ratio alone misses a second factor from the velocity dependence.'},
        {text:'4.00m',feedback:'Adding physical masses directly assumes they both move at the reference speed.'},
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
        {text:'The mass m and the ratio k/m',feedback:'Velocity alone contains no independent momentum or impulse scale.'},
        {text:'The three coefficients m, c and k',feedback:'Multiplying the complete free equation by any common positive constant leaves every sample unchanged.'},
        {text:'The stiffness k and the ratio c/m',feedback:'A period depends on inertia and damping as well as stiffness.'},
        {text:'The two ratios c/m and k/m',feedback:'The two characteristic roots determine the normalized coefficients.'},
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
      prompt:'Three planes on a rigid rotor lie at z = 0, 80 and 240 mm. Their unbalance vectors have magnitudes 80, 200 and 120 g·mm, respectively. The first and last point together and the middle points oppositely. The rotor turns steadily at 400 rad/s. With no other unbalance, find the magnitude of the rotating couple.',
      label:'Couple magnitude', unit:'N·m', value:2.048, abs:0.005,
      slips:[
        {value:7.168, feedback:'The middle and last planes exert opposite radial forces. Their moments about the first plane oppose.'},
        {value:4.608, feedback:'This uses only the last plane. The middle plane also has a lever arm about the first.'},
        {value:0, feedback:'Zero net force eliminates the translational resultant. The separated forces can still turn the shaft.'},
      ],
      hint:'Take moments about one of the three planes after assigning signs to the unbalance vectors.',
      solution:[
        {text:'The signed unbalances sum to zero. A pure couple remains, independent of the axial origin.', math:'80-200+120=0\\quad(\\mathrm{g\\,mm})'},
        {text:'About the first plane, convert g·mm to kg·m and lever arms to meters before multiplying by speed squared.', math:'|M|=400^2\\,10^{-6}|-200(0.080)+120(0.240)|=2.048\\ \\mathrm{N\\,m}'},
      ],
      check:'About the middle plane the two end forces give opposing moments of 1.024 and 3.072 N·m. Their difference agrees.',
    }},
  ],
} satisfies Assessment
