import {oscillation} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/12'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[oscillation],
  id:'12', title:'Oscillations and resonance',
  question:'Does the frequency measured after a tap predict the largest displacement under a steady periodic force?',
  goals:[
    'Derive the linear oscillator from a restoring force or moment and determine its initial phase.',
    'Distinguish natural frequency, damped free frequency and the frequency of maximum forced displacement.',
    'Estimate stiffness and damping from a decay record and test those estimates against an independent trial.',
  ],
  needs:['The curvature of potential energy near equilibrium','Differentiating exponentials and trigonometric functions','Energy in a linear spring and torque about a pivot','Differentiate A cos(Ωt − φ) twice. The second derivative must be −Ω² times the original displacement. The sign determines whether spring and inertia can balance.'],
  workshop:'07-03',
  sections:[
    {title:'Start at the equilibrium position',steps:[
      {text:'A vertical spring carrying a mass is already stretched at rest. Measure x from that static balance point. Gravity cancels the constant part of the spring force, leaving a restoring force −kx for small motion. More generally the local linear stiffness is the curvature of the potential at the minimum. Assume positive curvature here. The fourth-power well from the earlier lesson has a minimum with zero linear stiffness, so the linear oscillator cannot describe it.'},
      {text:'For one mass with no losses, the second derivative of displacement is a negative constant times displacement. A sine or cosine supplies exactly this derivative. Substitute a trial cosine into the equation to find its angular frequency.',math:String.raw`m\ddot x+kx=0,\qquad \omega_n=\sqrt{k/m},\qquad T_n=\frac{2\pi}{\omega_n}`},
      {text:'One cycle takes time Tₙ. Use fₙ = 1/Tₙ in hertz and ωₙ in radians per second. The initial displacement sets the cosine coefficient, and initial velocity sets the sine coefficient.',math:String.raw`x(t)=x_0\cos(\omega_n t)+\frac{v_0}{\omega_n}\sin(\omega_n t)`},
      {text:'Writing the same motion as A cos(ωₙt + φ) gives x₀ = A cos φ and v₀ = −Aωₙ sin φ. Both signs determine the phase quadrant. At a turning point the energy is entirely elastic relative to the equilibrium minimum.',math:String.raw`\tfrac12 mv^2+\tfrac12 kx^2=\tfrac12 kA^2`},
    ]},
    {title:'A pendulum becomes a linear oscillator',steps:[
      {text:'A point bob of mass m hangs a distance L from a frictionless pivot. Measure θ from the downward vertical. Gravity supplies a moment with the opposite sign to a small displacement. The tension passes through the pivot.',math:String.raw`mL^2\ddot\theta=-mgL\sin\theta`},
      {text:'For small angles in radians, sin θ is close to θ. The linearized equation gives a period independent of bob mass. For larger amplitudes the actual restoring moment is smaller in magnitude than the linear estimate and the period increases.',math:String.raw`\ddot\theta+\frac{g}{L}\theta\approx0,\qquad T\approx2\pi\sqrt{L/g}`},
      {text:'For a rigid swinging body use its inertia about the pivot and the distance d from pivot to center of mass. The same torque argument gives the physical pendulum period.',math:String.raw`T\approx2\pi\sqrt{\frac{I_{\rm pivot}}{mgd}}`},
    ]},
    {title:'Infer damping from several peaks',steps:[
      {text:'A viscous damper exerts −c times velocity. A free oscillator then loses energy at the rate c times speed squared. Multiplying the equation of motion by velocity reveals the sign.',math:String.raw`m\ddot x+c\dot x+kx=0,\qquad \frac{dE}{dt}=-c\dot x^2`},
      {text:'Try an exponential displacement. Its characteristic equation is ms² + cs + k = 0. Define the envelope decay rate σ and damping ratio ζ. Below critical damping the two roots combine a real decay rate with an oscillation.',math:String.raw`\sigma=\frac{c}{2m},\quad \zeta=\frac{\sigma}{\omega_n},\quad \omega_d=\sqrt{\omega_n^2-\sigma^2}`},
      {text:'You can find the oscillation frequency using just the product rule. Write x(t) as a decaying factor times an unknown y(t). Differentiate twice, keeping both contributions to the term in the first derivative of y.',math:String.raw`\begin{aligned}x&=e^{-\sigma t}y\\\dot x&=e^{-\sigma t}(\dot y-\sigma y)\\\ddot x&=e^{-\sigma t}(\ddot y-2\sigma\dot y+\sigma^2 y)\end{aligned}`},
      {text:'Substitute into the unforced equation and divide out the exponential. The coefficient of the first derivative is c − 2mσ, which vanishes for σ = c/(2m). Divide by m to recover an oscillator equation for y.',math:String.raw`\ddot y+(\omega_n^2-\sigma^2)y=0`},
      {text:'For 0 < ζ < 1, the free response is a sinusoid times a decaying envelope. At ζ = 0 the envelope is constant. At critical damping y″ = 0, so y is a constant plus a term proportional to time. Multiplying back gives the critically damped displacement. Above critical damping there are two real decays. Neither of those last two cases gives a repeating train of crests.',math:String.raw`x(t)=e^{-\sigma t}[C\cos(\omega_d t)+D\sin(\omega_d t)]`},
      {text:'Use successive positive peaks measured from equilibrium. The phase at a peak repeats after a full damped period. The unknown initial phase cancels from their ratio. Over several cycles divide the logarithm of the amplitude ratio by the full elapsed time.',math:String.raw`\sigma=\frac{\ln(x_i/x_j)}{t_j-t_i},\qquad \omega_d=\frac{2\pi(j-i)}{t_j-t_i}`},
    ]},
    {title:'Drive the mass with a known force',steps:[
      {text:'Apply F₀ cos Ωt to the mass with a fixed support and positive damping. A transient depends on the initial conditions. After it decays, try a response X cos(Ωt − φ). The spring and inertia act along the displacement component, and viscous resistance enters in quadrature.'},
      {text:'Set ψ = Ωt − φ. Velocity is −ΩX sin ψ and acceleration is −Ω²X cos ψ. Expand the force as F₀ cos(ψ + φ), then match the coefficients of cos ψ and −sin ψ separately.',math:String.raw`\begin{aligned}(k-m\Omega^2)X&=F_0\cos\phi\\c\Omega X&=F_0\sin\phi\end{aligned}`},
      {text:'Square both equations and add. The phase drops out because the squared sine and cosine sum to one. This gives the steady displacement amplitude under direct forcing.',math:String.raw`X=\frac{F_0}{\sqrt{(k-m\Omega^2)^2+(c\Omega)^2}}`},
      {text:'For low frequency, X approaches the static deflection F₀/k. At ωₙ the spring and inertia terms cancel and displacement lags the force by a quarter cycle. At large Ω the mass term dominates.'},
      {text:'Keep the spring, mass, damping and force amplitude fixed. Write the squared denominator as D and differentiate with respect to drive frequency. The nonzero stationary point must satisfy the bracketed condition.',math:String.raw`\frac{dD}{d\Omega}=2\Omega\,[c^2-2m(k-m\Omega^2)]`},
      {text:'The bracket increases with positive frequency. When it starts negative, setting it to zero gives Ω² = k/m − c²/(2m²). This minimizes D and maximizes displacement. Substituting c = 2mζωₙ gives the peak frequency. This frequency differs from the one measured during free decay.',math:String.raw`\Omega_{\rm peak}=\omega_n\sqrt{1-2\zeta^2},\quad 0<\zeta<1/\sqrt2`},
      {text:'At higher damping the greatest displacement response occurs at zero frequency. If damping vanishes altogether, forcing at the natural frequency causes growth in the ideal model. Changing the support motion instead of applying a force changes the response formula.'},
    ]},
  ],
  worked:[
    {title:'Start away from a turning point',prompt:'A 0.500 kg carriage on a 200 N/m spring begins 12.0 mm to the right of equilibrium and moves right at 0.320 m/s. Ignore losses. Find the amplitude and the first time it reaches maximum positive displacement.',steps:[
      {text:'The natural angular frequency is 20.0 rad/s. The velocity term contributes 16.0 mm to the sine coefficient. Combine the coefficients as perpendicular components.',math:String.raw`x=(12\cos20t+16\sin20t)\,\mathrm{mm},\qquad A=20\,\mathrm{mm}`},
      {text:'With a cosine convention, the phase satisfies cos φ = 0.6 and sin φ = −0.8. The initial phase is −0.9273 rad. The first positive peak occurs when the phase reaches zero.',math:String.raw`t_{\max}=\frac{0.9273}{20}\,\mathrm s\approx0.04636\,\mathrm s`},
    ],check:'Initial kinetic and elastic energies sum to 0.040 J. At 20 mm extension the spring stores this entire amount.'},
    {title:'Select the right pendulum length',prompt:'A uniform slender 0.900 m bar swings in a vertical plane from a pivot at one end. Predict its small-angle period and compare with a point bob at the far end for g = 9.80 m/s².',steps:[
      {text:'For the bar, the mass center lies L/2 from the pivot and its inertia about the pivot is mL²/3. The equivalent simple pendulum length follows from their ratio.',math:String.raw`L_{\rm eq}=\frac{I_{\rm pivot}}{md}=\frac{2L}{3}=0.600\,\mathrm m`},
      {text:'The bar takes about 1.555 s per cycle. The point bob on a light 0.900 m arm would take about 1.904 s. Concentrating mass farther from the pivot changes inertia and restoring moment differently.'},
    ],check:'The ratio of the periods is √(2/3). It has no dependence on mass or the local value of gravity.'},
    {title:'Compare the static and dynamic readings',prompt:'A fixed-base oscillator has m = 1.00 kg, k = 100 N/m and c = 4.00 N·s/m. Drive it with a sinusoidal 2.00 N peak force. Compare its static deflection under 2.00 N with its steady displacement amplitude at 10 rad/s. Where is the actual peak?',steps:[
      {text:'Static deflection is 0.0200 m. At 10 rad/s the stiffness and inertia contributions cancel. The denominator is then cΩ = 40 N/m, giving amplitude 0.0500 m.'},
      {text:'The damping ratio is 0.200. The maximum displacement occurs at about 9.592 rad/s, just below the natural angular frequency.',math:String.raw`\Omega_{\rm peak}=\sqrt{100-2(2)^2}\,\mathrm{rad/s}`},
      {text:'The free damped angular frequency is √96 ≈ 9.798 rad/s. It lies between the driven peak and the undamped natural value.'},
    ],check:'The three frequencies approach one another as damping becomes small. The resonant amplitude remains sensitive to the damping.'},
    {title:'Which spring fits the measured phase lag?',prompt:'A fixed-base linear stage has mass 1.00 kg and viscous damping 3.00 N·s/m. A force of 1.00 cos(10t) N gives 20.0 mm peak displacement after transients decay. Time is in seconds. A positive displacement maximum follows a positive force maximum by 0.250 ± 0.002 s within the same cycle. Treat other data as exact. Can amplitude alone identify the stiffness? Use timing to choose the spring.',steps:[
      {text:'Use angular frequency Ω = 10 rad/s. The amplitude denominator is 1.00 N divided by 0.0200 m, or 50.0 N/m. The viscous part contributes 30.0 N/m in quadrature.',math:String.raw`|k-m\Omega^2|=\sqrt{(F_0/X)^2-(c\Omega)^2}=40.0\,\mathrm{N/m}`},
      {text:'The inertia term mΩ² equals 100 N/m. Two positive spring stiffnesses, 60.0 and 140 N/m, have the required separation from 100. Squaring lost the sign.'},
      {text:'The lag angle φ lies between zero and π for positive damping and this positive drive frequency. Its cosine distinguishes the branches. The measured lag gives 2.48 to 2.52 radians, in quadrant II.',math:String.raw`\cos\phi=\frac{(k-m\Omega^2)X}{F_0},\qquad \sin\phi=\frac{c\Omega X}{F_0}`},
      {text:'The 60.0 N/m spring gives cosine −0.8 and sine +0.6. Its predicted lag is 2.49809/10 = 0.24981 s. The stiffer spring gives 0.06435 s. Only the softer spring fits.'},
    ],check:'Both candidates lose the same mean power in the damper, c(ΩX)²/2 = 0.0600 W. A power meter alone would leave the ambiguity unresolved.'},
  ],
  practice:[
    {kind:'number',label:'Period',unit:'s',value:2*Math.PI/15,abs:0.001,
      prompt:'A 0.800 kg mass oscillates on a 180 N/m horizontal spring. Assume linear motion and negligible damping. Find its period.',
      hint:'The square root of k/m gives angular frequency. How many radians make one cycle?',
      slips:[{value:1/15,feedback:'That is the time to advance one radian of phase. A complete cycle needs 2π radians.'},{value:15,feedback:'This number describes angular frequency in rad/s. Convert it to seconds per cycle.'}],
      solution:[
        {text:'The stiffness-to-mass ratio is 225 s⁻². Its positive square root is 15 rad/s.'},
        {text:'The period is 2π divided by 15, about 0.4189 s.'},
      ],check:'The frequency is roughly 2.39 Hz, the reciprocal of the period.'},
    {kind:'number',label:'Speed magnitude',unit:'m/s',value:0.4,abs:0.002,
      prompt:'An undamped oscillator has amplitude 50.0 mm and natural angular frequency 10.0 rad/s. Find its speed magnitude when its displacement is −30.0 mm.',
      hint:'At the turning point all energy is stored in the spring. Subtract the remaining elastic part at the specified displacement.',
      slips:[{value:0.5,feedback:'That is the maximum speed at equilibrium. At the specified position some energy remains elastic.'}],
      solution:[
        {text:'Equate kinetic plus elastic energy to the turning-point energy and divide through by mass.',math:String.raw`|v|=\omega_n\sqrt{A^2-x^2}`},
        {text:'With distances in meters the square root is 0.0400 m. The speed is therefore 0.400 m/s.'},
      ],check:'The given position can occur on the inward or outward leg. Its sign alone cannot determine the sign of velocity.'},
    {kind:'number',label:'Viscous coefficient',unit:'N·s/m',value:1.5*Math.log(4)/1.2,abs:0.005,
      prompt:'A 0.750 kg underdamped stage vibrates freely after its drive switches off. Two positive crests of 8.00 and 2.00 mm above equilibrium are separated by 1.20 s and three complete cycles. Estimate the viscous coefficient assuming a single linear mode.',
      hint:'Use the natural logarithm of the full crest ratio over the full recorded interval. Then convert decay rate to viscous coefficient.',
      slips:[{value:Math.log(4)/1.2,feedback:'That is the envelope decay rate in inverse seconds. Recover c from σ = c/(2m).'}],
      solution:[
        {text:'The full measured span gives a decay rate of ln(4)/1.20 = 1.1552 s⁻¹. The same rate follows from using a per-cycle ratio with the single-cycle time.'},
        {text:'Multiply by twice the mass to obtain approximately 1.733 N·s/m.',math:String.raw`c=\frac{2m}{\Delta t}\ln\frac{x_i}{x_j}`},
      ],check:'After 1.20 s the exponential factor is one quarter. Counting a half-cycle as a full cycle would corrupt a frequency estimate.'},
    {kind:'choice',prompt:'A linear oscillator with damping ratio 0.80 is driven by F₀ cos(ωt), with F₀ fixed and positive. At what nonnegative angular frequency is its steady displacement amplitude largest? Include the static response at ω = 0.',
      options:[
        {text:'At the damped free frequency',feedback:'That frequency governs decay after release. The driven displacement peak has a different condition.'},
        {text:'At the undamped natural frequency',feedback:'The stiffness and inertia terms cancel there, but the damping term is already large.'},
        {text:'In the high-frequency limit',feedback:'At high frequency inertia makes displacement decrease approximately as the inverse square of drive frequency.'},
        {text:'At zero drive frequency',feedback:'The damping ratio exceeds the threshold for a nonzero displacement peak under constant force amplitude.'},
      ],correct:3,hint:'Inspect the coefficient of the frequency-squared term after expanding the squared response denominator.',
      solution:[
        {text:'Let r = Ω/ωₙ. The squared denominator normalized by k² contains a nonnegative quadratic coefficient for ζ = 0.80.',math:String.raw`(1-r^2)^2+(2\zeta r)^2=1+(4\zeta^2-2)r^2+r^4`},
        {text:'It increases for r > 0. A minimum denominator and hence a maximum displacement occur at r = 0, even though a free oscillation is still possible.'},
      ],check:'Under the same assumptions a damping ratio below about 0.707 would restore a nonzero peak.'},
    {kind:'number',label:'Steady amplitude',unit:'mm',value:1000*3/Math.hypot(500-2*15**2,8*15),abs:0.05,
      prompt:'A 2.00 kg carriage has k = 500 N/m and c = 8.00 N·s/m. A direct harmonic force of peak amplitude 3.00 N acts at 15.0 rad/s. Find the displacement amplitude after transients decay.',
      hint:'Combine the elastic-minus-inertial term and the damping term as perpendicular components. Convert meters to millimeters at the end.',
      slips:[{value:6,feedback:'This is the displacement under a constant 3 N load. Include the specified forcing rate.'},{value:25,feedback:'That keeps only the damping contribution. Check whether k and mΩ² cancel exactly at this frequency.'}],
      solution:[
        {text:'The two response terms are 500 − 2(15²) = 50 N/m and 8(15) = 120 N/m. Their combined magnitude is 130 N/m.'},
        {text:'Divide force by that magnitude. The amplitude is 3/130 m, or 23.08 mm.'},
      ],check:'The peak-to-peak travel would be twice this value. The question asks for amplitude from equilibrium.'},
  ],
  assignment:{
    title:'Challenge a fitted vibration model',
    brief:'A stage of known moving mass 2.00 kg rings freely after a tap. Three successive positive crest heights measured from equilibrium are 12.0, 6.00 and 3.00 mm at times 0.10, 0.50 and 0.90 s. Fit a single linear spring and viscous damper. In a separate trial on a nominally fixed base, a sinusoidal 1.00 N peak force at 2.50 Hz produces a steady displacement whose fundamental component relative to the laboratory has peak amplitude of 10.0 ± 0.3 mm. Treat the mass, decay record, drive force and frequency as exact in this model check. Treat the amplitude uncertainty as a hard bound.',
    deliverables:[
      'Infer decay rate, damped and undamped angular frequencies, stiffness, damping coefficient and damping ratio. Show which data would still be insufficient without a known mass.',
      'Calculate the direct-force displacement peak frequency, the predicted amplitude there and the amplitude at the measured drive frequency.',
      'Decide whether the second trial fits the first model. Could changing only the linear stiffness close the gap? Give two other explanations and a measurement that could distinguish them.',
    ],
    review:[
      {text:'Each 0.400 s period halves the crest. Thus σ = ln 2/0.400 = 1.73287 s⁻¹ and ωd = 2π/0.400 = 15.70796 rad/s. Adding the squared decay rate to the squared damped frequency gives ωₙ ≈ 15.80326 rad/s.'},
      {text:'The model gives k ≈ 499.486 N/m, c ≈ 6.93147 N·s/m and ζ ≈ 0.10965. Free motion alone determines ratios k/m and c/m. Scaling all three parameters together would preserve it.'},
      {text:'The peak angular frequency is √(ωₙ² − 2σ²) = 15.61209 rad/s, or 2.48474 Hz. At this frequency k − mΩ² = c²/(2m). Substitution in the amplitude denominator reduces it to cωd. The peak amplitude is therefore 1/(cωd) m, about 9.1845 mm. At 2.50 Hz the predicted amplitude is 9.1705 mm. Round after evaluating the difference k − mΩ².'},
      {text:'The measurement interval is 9.7 to 10.3 mm. Even the fitted model’s maximum at this force lies below the interval, so a slight frequency mismatch alone cannot explain it. This conclusion depends on the stipulated exact inputs.'},
      {text:'Even tuning the spring to cancel the inertial term leaves the damping term. At 2.50 Hz the greatest possible amplitude for any positive linear stiffness is 1/(6.93147 × 5π) m, about 9.18448 mm. The numerical agreement with the earlier peak occurs because this trial happens to use Ω = ωd. Varying drive frequency and varying stiffness are separate tests. To reach 9.7 mm by changing the damper and retuning the spring would require c ≤ 1/(0.0097 × 5π) ≈ 6.5631 N·s/m.'},
      {text:'The effective damping could be smaller under continuous drive, or base vibration could supply an additional input. Measure base and stage motion relative to the same laboratory reference, including phase relative to the force. If base motion is negligible, compare decay rates across amplitudes and test whether the fitted damping predicts the measured phase.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 15.4 Pendulums',url:'https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums',lookFor:'Compare the torque equations for a point bob and a rigid body.'},
    {title:'OpenStax University Physics I, 15.5 Damped Oscillations',url:'https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations',lookFor:'Identify how the decay rate enters the oscillation envelope and the damped frequency.'},
    {title:'OpenStax University Physics I, 15.6 Forced Oscillations',url:'https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations',lookFor:'Look for the distinction between the drive frequency and the frequency of maximum displacement.'},
  ],
} satisfies Week
