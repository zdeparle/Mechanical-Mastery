import figures from '../figures/vibrations/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Dynamic vibration absorbers',
  question:'An added mass cancels motion at the operating speed. What new resonances and travel demands has it introduced?',
  goals:['Derive the two-coordinate frequency response of a dynamic absorber.','Locate an undamped antiresonance and distinguish it from the coupled natural frequencies.','Compare nominal cancellation with off-design primary motion and absorber stroke.'],
  needs:['Matrix equations of harmonic motion','Undamped modes and frequency response','Complex multiplication and division'],
  workshop:'10-04',
  onPaper: {
    after: 'Design for a band, a stroke and a transient',
    title: 'An absorber across a range of speeds',
    ask: 'Does the steady primary amplitude stay within 35 mm throughout 7 to 9 rad/s? A 4 kg mass on a 400 N/m spring receives a harmonic force of 1 N peak. A 1 kg absorber attaches through a 100 N/m spring and 1 N·s/m damper. The primary support has no damping. Samples at 7, 8 and 9 rad/s all pass.',
    steps: [
      {
        text: 'Use the undamped coupled frequencies to locate regions worth sampling. With numerical SI values, setting the undamped determinant to zero gives a lower frequency near 7.81 rad/s.',
        math: '4\\Omega^4-900\\Omega^2+40000=0',
      },
      {
        text: 'Restore the damping before calculating motion. Write q for the complex attachment stiffness, D for the determinant and X for the primary displacement phasor.',
        math: '\\begin{aligned}q&=100+i\\Omega\\\\D&=(400-4\\Omega^2)(q-\\Omega^2)-q\\Omega^2\\\\|X|&=\\frac{|q-\\Omega^2|}{|D|}\\quad\\text{for a 1 N drive}\\end{aligned}',
      },
      {
        text: 'At the three original speeds the amplitudes are 9.18, 26.84 and 3.16 mm. An additional sample at 7.8 rad/s gives 53.32 mm. That single violation settles the question.',
      },
    ],
    verify:
      'At 7.8 rad/s, subtracting the two displacement phasors gives a relative amplitude Ω²/|D| ≈ 81.24 mm for the 1 N drive. Refine both response measures around candidate peaks. The sample that disproves compliance need not be the exact maximum.',
  },
  sections:[
    {title:'Add a second place for energy to go',steps:[
        {text:'Let a primary mass M be attached to fixed ground by spring K and acted on by a direct harmonic force of complex peak F. Attach mass m to the primary through a spring k and damper c in parallel. Use absolute displacements X and Y as complex amplitudes. The attachment sees relative travel Y − X.'},
        {text:'For the force convention with time factor exp(iΩt), collect the attachment terms in q = k + iΩc. Omit primary damping initially. Equal and opposite internal forces give the matrix below.',math:String.raw`\begin{bmatrix}K-M\Omega^2+q&-q\\-q&q-m\Omega^2\end{bmatrix}\begin{bmatrix}X\\Y\end{bmatrix}=\begin{bmatrix}F\\0\end{bmatrix}`},
        {text:'The determinant D controls the coupled poles. Multiplying out the two diagonal entries and subtracting q² gives D. Replacing column one by the force vector gives the numerator F(q − mΩ²) for X. Replacing column two gives Fq for Y, so Y − X has numerator FmΩ². Take magnitudes only after forming these complex ratios.',math:String.raw`\begin{aligned}D&=(K-M\Omega^2)(q-m\Omega^2)-qm\Omega^2\\X&=\frac{F(q-m\Omega^2)}D,\qquad Y-X=\frac{Fm\Omega^2}D\end{aligned}`},
        {text:'Primary viscous damping, if present, adds iΩC to K − MΩ². The two masses now permit two independent motions even though the external forcing acts on only one.'},
      ]},
    {title:'Find a zero of the observed response',steps:[
        {text:'Set c = 0. At Ωₐ = √(k/m), the numerator of X vanishes while D equals −k². This is an antiresonance of the primary displacement under the specified forcing. The absorber remains in motion.',math:String.raw`X=0,\qquad Y=-F/k\quad\text{at}\quad\Omega^2=k/m`},
        {text:'The spring force on the stationary primary balances the external force. In the undamped idealization, no energy is dissipated by the absorber. Its oscillation stores and exchanges kinetic and strain energy. A sudden startup can also excite free components that persist in an undamped system.'},
        {text:'Use the undamped determinant to find the two natural frequencies. For a positive attachment mass and spring, the determinant is positive at zero, negative at the cancellation frequency and positive again at sufficiently high frequency. One coupled resonance lies below the cancellation and one above.'},
      ]},
    {title:'Design for a band, a stroke and a transient',steps:[
        {text:'Choosing k = mΩₐ² puts the ideal zero at a selected target. At that target the stroke requirement is |F|/(mΩₐ²). A small added mass therefore can require a large available stroke and high acceleration for the same cancellation force.'},
        {text:'Positive relative damping makes the numerator complex at positive real frequencies, lifting the perfect zero but reducing the unbounded peaks of the undamped model. The amount of damping, tuning and mass ratio must be chosen for a stated response measure.'},
        {text:'A single frequency shows why stroke needs both phases. Let M = 3 kg, m = 2 kg, K = 400 N/m, k = 100 N/m, c = 5 N·s/m and zero primary damping. Apply F = 5 N at Ω = 10 rad/s. In SI units q = 100 + 50i, so',math:String.raw`D=100(-100+50i)-200(100+50i)=-30000-5000i.`},
        {text:'Use the same complex denominator for the primary motion and the relative stroke. The numerators differ.',math:String.raw`X=\frac{-500+250i}{D},\qquad Y-X=\frac{1000}{D}\quad(\mathrm m)`},
        {text:'The primary displacement is about 14.865 − 10.811i mm. The stroke is −32.432 + 5.405i mm. Adding them gives Y. Both masses have peak amplitudes near 18.38 mm, yet the peak travel across the attachment is 32.88 mm. Subtracting the absolute amplitudes would predict zero.'},
        {text:'Check the entire operating band. A coarse set of frequency samples can miss a sharp peak. Also check travel during startup or shutdown with the actual command and initial conditions. A steady harmonic amplitude alone cannot establish transient clearance.'},
      ]},
  ],
  worked:[
    {title:'Tune a small auxiliary mass',prompt:'A machine experiences a steady harmonic force of peak amplitude 18 N at 30 rad/s. A 2 kg absorber is available. Choose the ideal undamped spring and estimate the required relative travel amplitude for primary cancellation.',
      steps:[
        {text:'The target requires k = mΩ² = 2(30²) = 1800 N/m.'},
        {text:'At cancellation the primary forced component is zero. The absorber stroke amplitude is 18/1800 = 0.0100 m.'},
        {text:'The mass acceleration amplitude is 30²(0.0100) = 9.0 m/s². Its inertial force magnitude is 18 N.'},
      ],check:'The travel requirement is 10 mm each way, or 20 mm peak-to-peak. The attachment force has to balance the entire forcing amplitude.'},
    {title:'Estimate how the peaks split',prompt:'A primary system and an undamped absorber have the same uncoupled angular frequency ω₀. The absorber-to-primary mass ratio is μ = 0.25. Find the two coupled frequencies as multiples of ω₀.',
      steps:[
        {text:'Set K = Mω₀², k = mω₀² and λ = Ω²/ω₀². Divide the determinant equation by Mmω₀⁴.',math:String.raw`(1-\lambda)^2-\mu\lambda=0`},
        {text:'The roots of λ² − 2.25λ + 1 = 0 are approximately 0.6096 and 1.6404.'},
        {text:'Taking square roots gives frequency ratios 0.7808 and 1.2808.'},
      ],check:'Their product is one. The cancellation at ratio one lies between them and is neither eigenfrequency.'},
    {
      title:"A small force acting on the absorber itself",
      prompt:"A 5.00 kg machine with 2500 N/m support stiffness carries a 1.00 kg auxiliary mass on a 400 N/m spring. At 20 rad/s the machine receives 4.00 N peak and an attached cable applies 0.200 N peak directly to the auxiliary mass in phase. Neglect damping and free motion. Does the auxiliary spring stay within 10.5 mm peak relative travel, as a calculation omitting the cable might suggest?",
      steps:[
        {text:"Call the machine and auxiliary displacement phasors X and Y. The auxiliary dynamic stiffness at fixed X vanishes at this frequency. Its force balance still contains the cable term.",math:"-400X+(400-1(20)^2)Y=0.200\\quad\\Rightarrow\\quad X=-0.500\\ \\mathrm{mm}"},
        {text:"The primary equation includes the spring force through relative travel. The bare machine dynamic stiffness is 500 N/m.",math:"500X-400(Y-X)=4.00"},
        {text:"Insert X in meters. The relative displacement is −0.010625 m. Its magnitude, 10.625 mm, exceeds the allowance. Without the cable force, X would vanish and the stroke would be 10.0 mm."},
      ],
      check:"The auxiliary displacement is −11.125 mm. Spring and cable together act on that mass with +4.25 + 0.20 = +4.45 N, exactly the force needed for its acceleration. The usual cancellation result depends on which coordinate receives the input.",
    },
  ],
  practice:[
    {kind:'number',label:'Required stiffness',unit:'N/m',value:3200,abs:1,slips:[
        {value:40,feedback:'The target is an angular frequency. Its square enters the stiffness relation.'},
      ],prompt:'A 0.50 kg auxiliary mass must create a primary displacement zero at 80 rad/s in the ideal undamped model. Determine the coupling spring stiffness.',hint:'The target angular frequency equals the square root of attachment stiffness divided by attachment mass.',
      solution:[
        {text:'Equate k/m to 80² in inverse seconds squared.'},
        {text:'Multiply by 0.50 kg to get k = 3200 N/m.'},
      ],check:'The stiffness is determined by the desired cancellation frequency and added mass. The resulting coupled resonances still depend on the primary system.'},
    {kind:'number',label:'Stroke amplitude',unit:'mm',value:8,abs:0.01,slips:[
        {value:0,feedback:'The primary response vanishes. The absorber moves to supply a counteracting spring force.'},
      ],prompt:'A sinusoidal force of peak amplitude 24 N acts directly on the primary at the ideal undamped antiresonance of an attachment with k = 3000 N/m. Find the magnitude of peak relative displacement in the harmonic particular solution.',hint:'The primary is stationary in the particular response. The spring must exert the full applied force in opposition.',
      solution:[
        {text:'The required peak spring force is 24 N.'},
        {text:'Its extension amplitude is 24/3000 = 0.008 m or 8 mm.'},
      ],check:'The corresponding peak-to-peak motion is 16 mm.'},
    {kind:'choice',correct:1,options:[
        {text:'Yes. A zero in the steady response forces zero motion at all times.',feedback:'The forced component does not generally satisfy the initial state by itself.'},
        {text:'No. Free modes can be present during startup.',feedback:'In the absence of dissipation these components can persist.'},
        {text:'Yes. An undamped attachment dissipates the startup energy instantly.',feedback:'The ideal spring and mass store energy without removing it.'},
      ],prompt:'A test starts an undamped tuned system abruptly from rest at the nominal cancellation frequency. Is the primary guaranteed to stay still from the first instant?',hint:'Separate a sinusoidal particular solution from the homogeneous motion required by initial conditions.',
      solution:[
        {text:'A cancellation solution typically needs a nonzero absorber displacement or velocity at the chosen starting phase.'},
        {text:'If the actual pair starts at rest, the difference excites a homogeneous response. The primary may move during that response.'},
      ],check:'Damping permits transient decay but changes the forced cancellation as well.'},
    {kind:'number',label:'Minimum added mass',unit:'kg',value:1.5,abs:0,context:'specified limit',
      limitFeedback:{
        below:"At the allowed stroke, the absorber cannot exert the full opposing force. Compare mass times angular frequency squared times stroke amplitude with the force amplitude.",
        above:"The retuned absorber would use less than the available travel. Put the full stroke amplitude, in meters, into the force balance to find the smallest mass."
      },slips:[
        {value:0.75,feedback:'Using twice the specified amplitude as the one-sided travel would halve the inferred mass incorrectly.'},
      ],prompt:'A 30 N harmonic force at 50 rad/s must be canceled in the undamped model. Relative stroke amplitude may not exceed 8 mm. Find the minimum absorber mass with stiffness retuned to the same frequency.',hint:'Combine the force-limited stroke formula with k = mΩ².',
      solution:[
        {text:'In the tuned harmonic response the spring must balance the full 30 N peak force while the primary stays still. Limiting relative amplitude to 0.008 m requires stiffness of at least 30/0.008 = 3750 N/m.'},
        {text:'At 50 rad/s that implies m ≥ 3750/2500 = 1.50 kg.'},
      ],check:'This checks the ideal forced solution at one frequency. Any additional excursion needs its own allowance.'},
  ],
  assignment:{title:'Test an absorber beyond its tuned point',brief:'A 10 kg machine on a 1000 N/m support is driven by a 2 N peak force over 8 to 12 rad/s. Attach 1 kg through a 100 N/m spring. Compare zero attachment damping with c = 2 N·s/m and assume zero primary damping. A proposed specification permits 15 mm peak primary motion and 40 mm relative stroke throughout the entire band.',
    deliverables:['Find both undamped coupled frequencies and the cancellation response at 10 rad/s. State what happens to the undamped frequency response at the coupled resonances.','With positive damping evaluate the peak magnitudes of X and Y − X at 8, 10 and 12 rad/s. Decide whether these three samples suffice.','Refine a numerical sweep near both modes. Locate a violating point or bound the peaks, then recommend what to change or test next.'],
    review:[
        {text:'For the undamped model the squared frequencies solve λ² − 210λ + 10000 = 0, giving 8.543 and 11.705 rad/s after square roots. At 10 rad/s the primary harmonic component is zero and stroke is 20 mm. At either coupled pole the ideal resonant forcing has no bounded steady solution.'},
        {text:'With c = 2 N·s/m the primary amplitudes are 9.738, 3.922 and 6.742 mm. Strokes are 15.820, 19.612 and 19.371 mm. For example, at 10 rad/s the primary dynamic stiffness K − MΩ² vanishes and D = −100(100 + 20i). The stroke magnitude is 200/|D| m. All three samples pass, leaving most of the band unchecked.'},
        {text:'Using 0.001 rad/s steps in the band gives a primary peak near 8.584 rad/s of 19.142 mm and a relative peak near 8.646 rad/s of 45.799 mm. These sampled violations suffice to reject the candidate. They need not be exact global maxima.'},
        {text:'Retune or change the mass and damping under both constraints. Include measured primary damping, allowable attachment travel and the startup history before predicting behavior of an actual machine.'},
      ]},
  readings:[
    {title:'Duke CEE 541, the tuned mass damper',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/TunedMassDamper.pdf',lookFor:'Follow the tradeoff between a tuned response minimum and the split resonances.'},
    {title:'MIT 2.003J, forced response of coupled systems',url:'https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/resources/lec24/',lookFor:'Solve the harmonic equations with two coupled absolute coordinates.'},
  ],
} satisfies Week
