import figures from '../figures/vibrations/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Base motion and isolation',
  question:'A soft mount reduces instrument motion at running speed. Why can the same mount run out of stroke during startup?',
  goals:['Derive the relative and absolute responses to a moving base.','Relate transmitted force to input force for a separate fixed-base problem.','Choose a damping interval that satisfies both resonance and high-frequency isolation requirements.'],
  needs:['Complex dynamic stiffness','Relative motion at a translating support','Quadratic inequalities'],
  workshop:'02-04',
  sections:[
    {title:'Decide which two points define travel',steps:[
        {text:'Let y be the prescribed motion of the support and x the absolute motion of the supported mass along the same inertial axis. A spring and damper connected between these points experience relative motion z = x − y. Work in perturbations about the static equilibrium.'},
        {text:'The spring and damper forces depend on their relative extensions and rates. The inertia term uses absolute acceleration. Substitute x = z + y to see the effective input in relative coordinates.',math:String.raw`m\ddot x+c(\dot x-\dot y)+k(x-y)=0,\qquad m\ddot z+c\dot z+kz=-m\ddot y`},
        {text:'A chassis-mounted displacement probe may observe z. A laboratory reference observes x. An accelerometer on the mass senses its absolute dynamic acceleration after orientation and gravity are accounted for. These instruments can disagree substantially without any one of them being faulty.'},
      ]},
    {title:'Take the complex difference before the magnitude',steps:[
        {text:'For harmonic displacement amplitudes X, Y and Z, let r = Ω/ωₙ. A double derivative contributes −Ω². The relative response and the absolute response follow from the same denominator.',math:String.raw`\frac ZY=\frac{r^2}{1-r^2+i2\zeta r},\qquad \frac XY=1+\frac ZY=\frac{1+i2\zeta r}{1-r^2+i2\zeta r}`},
        {text:'At low r the mass follows the base and relative travel is small. At high r the absolute motion becomes small and the mass motion relative to the support approaches the negative of the base motion.'},
        {text:'Define absolute displacement transmissibility as T = |X/Y|. Subtract the numerator of T² below from its denominator. The damping terms cancel and leave r²(r² − 2). When this is positive, T < 1, giving r > √2 for displacement isolation.',math:String.raw`T^2=\frac{1+(2\zeta r)^2}{(1-r^2)^2+(2\zeta r)^2}`},
        {text:'Suppose T must be at most 0.5 at r = 2. Both sides are nonnegative and the squared denominator is positive, so squaring and clearing that denominator preserves the inequality.',math:String.raw`\frac{1+16\zeta^2}{9+16\zeta^2}\le\frac14\quad\Longrightarrow\quad 48\zeta^2\le5`},
        {text:'For ζ = 0.25 the absolute ratio is √(2/10) ≈ 0.447. The relative ratio is 4/√10 ≈ 1.265. A mount with just one base amplitude of available travel in each direction would still fail. For several operating points take the intersection of all the allowed intervals.'},
        {text:'Near resonance greater damping usually reduces the absolute response. Above √2, increasing damping increases T, even though T remains below one. A damper that limits resonant travel can also transmit unwanted high-frequency motion.'},
      ]},
    {title:'Distinguish motion isolation from force isolation',steps:[
        {text:'In a different experiment hold the base fixed and apply a harmonic force F directly to the mass. The foundation receives the spring and damper force with complex amplitude (k + icΩ)X. Divide by input force using the direct frequency response.',math:String.raw`\frac{F_{\rm tr}}F=\frac{k+ic\Omega}{k-m\Omega^2+ic\Omega}`},
        {text:'Its magnitude has the same form as absolute displacement transmissibility under base motion. The numerator describes force through parallel paths in one test and the prescribed support displacement terms in the other. Keep input and output quantities separate.'},
        {text:'For a vertical linear mount with static deflection δ under its own supported weight, ωₙ² = g/δ. Lowering the natural frequency generally demands more static travel. Check dynamic travel around that shifted equilibrium, including stops and installation tolerances.'},
      ]},
  ],
  worked:[
    {title:'Read a displacement probe at resonance',prompt:'A support oscillates with 0.40 mm peak amplitude at the natural frequency of a mount with ζ = 0.20. Find the relative motion and the absolute mass displacement amplitudes.',
      steps:[
        {text:'At unit frequency ratio Z/Y = 1/(0.40i) = −2.50i. The relative amplitude is 1.00 mm.'},
        {text:'The absolute ratio is 1 − 2.50i. Multiply its magnitude by 0.40 mm to get 1.077 mm.'},
        {text:'The relative motion is in quadrature with the base motion. Subtracting their magnitudes from one another cannot recover the absolute displacement.'},
      ],check:'The root-sum-square of 1.00 and 0.40 mm gives the same result because these components are exactly 90° apart in this example.'},
    {title:'Estimate the required static travel',prompt:'A vertically mounted instrument must have an absolute displacement ratio below one at a 12 Hz input. Assume a linear spring, viscous damping and g = 9.81 m/s². Find the limiting natural frequency and static deflection for this criterion alone.',
      steps:[
        {text:'Isolation requires 12/fₙ > √2, so fₙ must be below 8.485 Hz.'},
        {text:'The exact strict threshold is δ > 2g/(2π × 12)². This is approximately 3.451 mm.'},
        {text:'At exact equality the ratio is one. Meaningful isolation needs additional margin, which may demand still more travel.'},
      ],check:'The damping ratio does not move this particular crossover. It does change how far below one the response lies.'},
    {
      title:"Can an actuator hold an isolated table still?",
      prompt:"A moving base drives a 4.00 kg table through a spring of 8000 N/m and a parallel damper of 200 N·s/m. Base displacement is 0.500 cos(30t) mm. A separate actuator pushes the table along the same axis with arbitrary phase, up to 4.50 N peak at 30 rad/s. Find the smallest possible steady absolute motion. Can it stay below 0.060 mm peak?",
      steps:[
        {text:"Use peak displacement phasors X for the table and Y for the base. Take the base as phase reference. The actuator force F adds to the force transmitted by the moving ends of the spring and damper.",math:"(k-m\\Omega^2+ic\\Omega)X=(k+ic\\Omega)Y+F"},
        {text:"The right-hand base term is 4 + 3i N. Complete cancellation would take 5.00 N. For any smaller available force, choose its direction opposite the entire base term."},
        {text:"Using the full 4.50 N leaves 0.500 N peak. Divide by the magnitude of dynamic stiffness to find the motion that even this choice cannot remove.",math:"|X|_{\\min}=\\frac{0.500}{\\sqrt{4400^2+6000^2}}\\ \\mathrm m\\approx0.0672\\ \\mathrm{mm}"},
        {text:"The table exceeds the requested travel limit. A phase adjustment alone cannot achieve it with this force bound."},
      ],
      check:"The best actuator phasor is −3.60 − 2.70i N. Adding it to 4 + 3i gives 0.40 + 0.30i N, confirming the residual. The calculation concerns absolute motion, so a probe spanning the spring would read a different quantity.",
    },
  ],
  practice:[
    {kind:'number',label:'Relative motion amplitude',unit:'mm',value:3,abs:0.005,slips:[
        {value:3.05941,feedback:'This is the absolute mass displacement amplitude. The mount sees the relative motion.'},
      ],prompt:'A mount with ζ = 0.10 experiences harmonic base motion of 0.60 mm peak amplitude at r = 1. Find peak relative displacement across the mount.',hint:'Use Z/Y at unit frequency ratio rather than the absolute response ratio.',
      solution:[
        {text:'The relative magnitude ratio is 1/(2ζ) = 5.0.'},
        {text:'The mount travel amplitude is 5.0(0.60) = 3.00 mm.'},
      ],check:'A centered stop would need at least this much dynamic clearance in each direction before accounting for uncertainty.'},
    {kind:'number',label:'Absolute displacement ratio',unit:'',value:0.41246149,abs:0.001,slips:[
        {value:0.32208,feedback:'This is the magnitude of the reciprocal denominator. Base motion also drives the mass through the damper.'},
      ],prompt:'At frequency ratio r = 2 and damping ratio 0.20, calculate absolute displacement transmissibility.',hint:'Include the damper contribution in both numerator and denominator.',
      solution:[
        {text:'The squared ratio is (1 + 0.8²)/(9 + 0.8²).'},
        {text:'Taking the positive square root gives approximately 0.412.'},
      ],check:'The ratio is below one because r exceeds √2.'},
    {kind:'choice',correct:2,options:[
        {text:'It falls as losses grow.',feedback:'A damper between the base and mass also transmits base motion.'},
        {text:'It stays at the same value.',feedback:'The damping term remains in the frequency response even at fixed r.'},
        {text:'It rises toward one.',feedback:'Adding the same positive amount to the smaller numerator and larger denominator moves their ratio toward one.'},
      ],prompt:'A viscously damped base-excited mount operates at r = 4. The mass and stiffness stay fixed while damping increases. What happens to its steady absolute displacement ratio?',hint:'Write the squared ratio as (1 + u)/(225 + u) with u = (2ζr)².',
      solution:[
        {text:'Set u = (2ζr)². At r = 4 the squared absolute displacement ratio is (1 + u)/(225 + u). Its derivative with respect to u is 224/(225 + u)², which is positive.'},
        {text:'Increasing damping therefore increases the ratio while it stays below unity for finite damping.'},
      ],check:'Near resonance the ordering can be reversed, so the relevant operating band matters.'},
    {kind:'number',label:'Transmitted force amplitude',unit:'N',value:60,abs:0.02,slips:[
        {value:540,feedback:'This divides by the ratio as though the transmitted force were the given input.'},
      ],prompt:'A machine on a fixed foundation is driven by a 180 N peak harmonic force. Its measured force transmissibility at that frequency is one third. Find the peak force transmitted to the foundation.',hint:'Use the ratio of output force amplitude to input force amplitude.',
      solution:[
        {text:'Force transmissibility is the magnitude of the fraction reaching the support.'},
        {text:'Multiply 180 N by one third to obtain 60 N.'},
      ],check:'The drive force and support force can differ in phase as well as amplitude.'},
  ],
  assignment:{title:'Fit a mount to two operating points',brief:'A support imposes a 0.50 mm peak sinusoidal displacement at either r = 1 or r = 3. The mounted instrument must stay within 1.50 mm peak absolute movement at r = 1 and 0.100 mm at r = 3. The mount has 1.50 mm dynamic travel each way from the loaded equilibrium. Assume settled linear response at these two frequencies.',
    deliverables:['Evaluate absolute movement and relative travel for ζ = 0.10 and 0.30. Identify each failed requirement.','Derive the interval of positive damping ratios satisfying both absolute motion bounds and both travel bounds.','Check ζ = 0.20 explicitly. Explain why these two tests alone cannot establish the behavior during a continuous speed ramp.'],
    review:[
        {text:'For ζ = 0.10 the absolute amplitudes at r = 1 and 3 are 2.550 and 0.0727 mm. Relative amplitudes are 2.500 and 0.5609 mm. The low-frequency test fails both requirements.'},
        {text:'For ζ = 0.30 the absolute values are 0.972 and 0.1256 mm and the relative values are 0.833 and 0.5488 mm. The high-frequency absolute bound fails.'},
        {text:'At r = 1 the absolute ratio must be at most 3, giving ζ ≥ 1/√32 ≈ 0.1768. Relative travel requires ζ ≥ 1/6. At r = 3, squaring the absolute ratio limit gives 1 + 36ζ² ≤ 0.04(64 + 36ζ²). Rearranging gives ζ² ≤ 1.56/34.56. The common interval is 1/√32 ≤ ζ ≤ √(1.56/34.56), about 0.1768 to 0.2125. Relative travel there is at most 0.5625 mm even at zero damping.'},
        {text:'At ζ = 0.20 the absolute values are 1.346 and 0.09655 mm, and relative values are 1.250 and 0.5563 mm. Both points pass. A ramp involves a time-varying input phase, transient state and intermediate frequencies that this two-point test omits.'},
      ]},
  readings:[
    {title:'Michigan State ME 461, harmonically excited vibration',url:'https://www.egr.msu.edu/classes/me461/feeny/forcedCompWfigs.pdf',lookFor:'Compare the transfer functions for imposed support displacement and applied mass force.'},
    {title:'MIT 2.003SC, vibration reduction and coupled systems',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/reducing-problem-vibration-and-intro-to-multi-dof-vibration/',lookFor:'Separate high-frequency isolation from limiting travel near resonance.'},
    {title:'Duke CEE 541, linear oscillators',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/SimpleOscillators.pdf',lookFor:'Check the spring and damper forces using the relative displacement coordinate.'},
  ],
} satisfies Week
