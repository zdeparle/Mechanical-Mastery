import figures from '../figures/vibrations/07'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Impulse, step and shock response',
  question:'Two force pulses deliver the same impulse. Why can one leave almost no residual vibration while the other excites a large response?',
  goals:['Construct an impulse response from an initial velocity jump.','Use superposition and convolution for a step or finite force record.','Compare the peak travel during a pulse with the free amplitude after it ends.'],
  needs:['Impulse and momentum','Free vibration from initial conditions','Definite integration and time shifts'],
  workshop:'01-04',
  sections:[
    {title:'Start with a very short event',steps:[
        {text:'Let a single-coordinate oscillator receive an ideal force impulse J at t = 0. Integrate the equation of motion across the event. With bounded spring and damper force during the shrinking interval, displacement stays continuous and velocity changes by J/m.',math:String.raw`x(0^+)=x(0^-),\qquad \dot x(0^+)-\dot x(0^-)=\frac{J}{m}`},
        {text:'For an underdamped system initially at equilibrium with zero velocity, set x₀ = 0 and v₀ = 1/m for a unit impulse. The free solution then gives the displacement per unit impulse. It is zero before the event. For positive time,',math:String.raw`h(t)=\frac{e^{-\zeta\omega_n t}\sin(\omega_dt)}{m\omega_d}`},
        {text:'The dimension of h is displacement per unit impulse. Multiplying by force alone would give the wrong units. A real pulse behaves like an impulse only when its duration is short relative to the important response times and its internal timing does not matter for the desired result.'},
      ]},
    {title:'Build a response from a force history',steps:[
        {text:'Partition a measured force history into short intervals of duration dτ. Each applies an approximate impulse F(τ)dτ that starts its own free response at time τ. Add the contributions for a linear time-invariant model. With zero initial conditions this is the convolution integral.',math:String.raw`x(t)=\int_0^t h(t-\tau)F(\tau)\,d\tau`},
        {text:'For nonzero initial displacement or velocity, add the corresponding homogeneous solution. A motion measured before a second pulse may still contain the first pulse’s response. Restarting from zero would erase that memory.'},
        {text:'For instance, let an undamped 2 kg oscillator of natural rate 12 rad/s start from rest at equilibrium. An impulse of +0.24 N·s gives velocity 0.12 m/s. After one sixth of a period the phase is π/3, so just before the next event',math:String.raw`x^-=10\sin(\pi/3)\ \mathrm{mm},\qquad v^-=120\cos(\pi/3)\ \mathrm{mm/s}.`},
        {text:'A second impulse of −0.060 N·s leaves displacement unchanged at 5√3 mm and brings velocity down from 60 to 30 mm/s. Combine the new displacement and velocity coefficients to find the free amplitude, √[75 + (30/12)²] ≈ 9.014 mm. Adding the impulse areas first would ignore the spring force between events.'},
        {text:'For an undamped oscillator, integrating the impulse response against a constant force F₀ switched on at zero gives the step response. It first reaches twice the static displacement at t = π/ωₙ.',math:String.raw`x_s(t)=\frac{F_0}{k}(1-\cos\omega_n t)\quad(t\ge0)`},
        {text:'The step and its transient are inseparable in the undamped case. With positive damping the motion eventually approaches F₀/k for a sustained force.'},
      ]},
    {title:'Subtract two steps to make a pulse',steps:[
        {text:'A rectangular force pulse of duration D is a positive step followed by an equal negative step. Use xₛ(t) while the pulse is on. Afterward subtract the shifted response. Displacement and velocity are continuous through this finite force change.',math:String.raw`x(t)=\frac{F_0}{k}[\cos\omega_n(t-D)-\cos\omega_n t],\qquad t\ge D`},
        {text:'Apply cos(A − B) − cos A = 2 sin(A − B/2) sin(B/2) with A = ωₙt and B = ωₙD. The factor depending on t reaches unit magnitude, leaving the residual amplitude below. For one full period of loading the residual is zero. The system still reached twice the static displacement while loaded. For a shorter pulse check whether π/ωₙ falls within the loaded interval. If it does, that first peak attains the full step maximum. If it does not, the magnitude rises up to release. Compare this loaded maximum with the residual amplitude when a travel limit applies throughout.',math:String.raw`A_{\rm after}=\frac{2|F_0|}{k}\left|\sin\frac{\omega_nD}{2}\right|`},
        {text:'For a fixed positive impulse J = F₀D, the ratio to the ideal impulse amplitude is |sin u|/u with u = ωₙD/2. Near zero the ratio approaches one. Timing cancellation at a longer duration depends strongly on the assumed frequency and damping.'},
      ]},
  ],
  worked:[
    {title:'Evaluate the initial velocity jump',prompt:'An oscillator of mass 4 kg and stiffness 10000 N/m starts at rest. It receives an ideal impulse of 0.60 N·s. Neglect damping. Find the first positive displacement peak and its time.',
      steps:[
        {text:'The velocity jumps to 0.150 m/s. The natural angular frequency is 50 rad/s.'},
        {text:'Substitution in the free solution gives x = 0.003 sin(50t) m.'},
        {text:'The first peak is 3.00 mm after π/(2 × 50) = 0.03142 s.'},
      ],check:'The initial kinetic energy is 0.045 J. At the peak the spring stores the same energy.'},
    {title:'Remove a force after a quarter period',prompt:'An undamped oscillator with k = 3000 N/m and ωₙ = 30 rad/s receives a 12 N constant force from rest for one quarter of its natural period. Find its state at release and the free amplitude.',
      steps:[
        {text:'The static displacement is 4 mm. At quarter period the cosine vanishes, so the current displacement is 4 mm.'},
        {text:'The step velocity is 0.004(30)sin(30t) m/s. At release it is +0.120 m/s.'},
        {text:'The free solution must contain both contributions. Its amplitude is √[4² + (120/30)²] = 5.657 mm with lengths in millimeters.'},
      ],check:'The largest excursion occurs after the force ends. Looking only at the state of maximum applied force could miss it.'},
    {
      title:"The error in replacing a shaped force by an impulse",
      prompt:"A 10.0 kg package on a 4000 N/m linear support starts at rest at equilibrium. Its applied force is 20 sin(20t) N from t = 0 to π/20 s, then zero. Ignore damping. Estimate the residual vibration amplitude using an equal-area instantaneous impulse, then calculate it from the actual pulse. Would both estimates give the same decision for an 8.50 mm residual limit?",
      steps:[
        {text:"The forcing half-wave lasts half a natural period because the oscillator has ω = 20 rad/s. Its area is 2.00 N·s. An ideal impulse would leave amplitude J/(mω) = 10.0 mm."},
        {text:"For the actual force, let D = π/ω. Each increment of force contributes through the impulse response at its own age. At release, sin[ω(D − τ)] equals sin(ωτ).",math:"x(D)=\\frac{20}{m\\omega}\\int_0^D\\sin^2(\\omega\\tau)\\,d\\tau=\\frac{20D}{2m\\omega}"},
        {text:"The velocity integral is proportional to the integral of sin(ωτ) cos(ωτ) over a half-cycle, which vanishes. Release therefore occurs at a turning point.",math:"A=|x(D)|=\\frac{\\pi(20)}{2(4000)}\\ \\mathrm m\\approx7.85\\ \\mathrm{mm}"},
        {text:"The resolved pulse meets the residual requirement. The instantaneous approximation would reject it because it assigns the whole impulse to one phase."},
      ],
      check:"The exact motion during loading is 20[sin(ωt) − ωt cos(ωt)]/(2k). It starts with zero velocity and its derivative vanishes again at D, confirming the release state.",
    },
  ],
  practice:[
    {kind:'number',label:'Velocity immediately after impact',unit:'m/s',value:0.3,abs:0.001,slips:[
        {value:0.5,feedback:'This is the velocity jump. The incoming velocity is nonzero.'},
      ],prompt:'A 3 kg slider on a linear spring has velocity −0.20 m/s just before an ideal positive impulse of 1.50 N·s. Find its signed velocity just after the impulse.',hint:'Add the impulse-induced change to the actual incoming velocity.',
      solution:[
        {text:'The change is +1.50/3 = +0.50 m/s.'},
        {text:'Add it to −0.20 m/s to obtain +0.30 m/s.'},
      ],check:'Displacement remains continuous through the ideal jump.'},
    {kind:'number',label:'First step peak',unit:'mm',value:8,abs:0.01,slips:[
        {value:4,feedback:'This is the static displacement. The undamped transient contributes another equal amount at the first peak.'},
      ],prompt:'An undamped oscillator with k = 5000 N/m starts at rest at equilibrium. A positive force of 20 N is suddenly applied and sustained. Find the first positive displacement peak.',hint:'At the first peak the cosine in the step response equals −1.',
      solution:[
        {text:'Static displacement is 20/5000 = 0.004 m.'},
        {text:'The step first reaches twice this value, 8.00 mm.'},
      ],check:'At the first peak velocity is zero but the net force is already opposing the motion that brought it there.'},
    {kind:'choice',correct:1,options:[
        {text:'There was no movement during the pulse.',feedback:'Half a period after loading, the displacement reached twice the static value.'},
        {text:'It returns to equilibrium at rest.',feedback:'Both the step displacement and its derivative vanish after a full period.'},
        {text:'It retains the full impulse approximation amplitude.',feedback:'A pulse lasting an entire period cannot be replaced by a single velocity jump here.'},
      ],prompt:'An ideal undamped oscillator starts at rest at equilibrium. A nonzero constant force acts for exactly one natural period and then stops. What does the motion show?',hint:'Evaluate both displacement and velocity of the step at a phase of 2π.',
      solution:[
        {text:'The step solution contains 1 − cos(2π) at release, which vanishes.'},
        {text:'The velocity contains sin(2π), also zero. With no future force, the ideal oscillator remains at rest.'},
      ],check:'A small frequency error or added damping can leave a nonzero residual in a real test.'},
    {kind:'number',label:'Residual amplitude',unit:'mm',value:6,abs:0.01,slips:[
        {value:3,feedback:'This is the static response level for the applied force. The release occurs at the step peak.'},
      ],prompt:'A 9 N rectangular pulse acts on an undamped oscillator with k = 3000 N/m, initially at rest at equilibrium. Duration equals half the natural period. Find the amplitude of the free motion after release.',hint:'Use the pulse-end phase in the undamped response formula.',
      solution:[
        {text:'The sine factor in the residual amplitude is sin(π/2) = 1.'},
        {text:'The amplitude is 2(9/3000) m = 6.0 mm.'},
      ],check:'Velocity is zero at release. The stored spring energy alone generates the subsequent free motion.'},
  ],
  assignment:{title:'Choose the duration of a handling pulse',brief:'A 5.0 kg instrument on a linear 8000 N/m support is initially stationary at its static equilibrium with the actuator off. An actuator must supply a rectangular force pulse of positive impulse 2.00 N·s. It can choose durations 0.10, 0.50 or 1.00 times the undamped natural period. Ignore damping for this comparison. Allowed peak travel is 7.00 mm at all times, and residual amplitude after release must be at most 1.00 mm.',
    deliverables:['Calculate the three durations and pulse heights. Compare each with an ideal impulse approximation.','Find peak displacement while each pulse acts and maximum amplitude after release. Which meets both limits?','For the full-period command keep the original duration and force but increase stiffness by 10%. Estimate the new residual and explain the sensitivity of cancellation.'],
    review:[
        {text:'The frequency is 40 rad/s and period 0.15708 s. Durations are 0.01571, 0.07854 and 0.15708 s. Force levels are about 127.32, 25.46 and 12.73 N. The ideal impulse approximation gives 2/(5 × 40) = 10 mm in all cases.'},
        {text:'The step displacement first peaks at half a period. For the shortest pulse evaluate it at cutoff using 1 − cos(0.2π). For each longer pulse use 2F₀/k. During loading the respective maxima are about 3.04, 6.37 and 3.18 mm. The free amplitudes are 9.84, 6.37 and 0 mm. The first fails during free motion, the second fails the residual criterion, and the third passes both.'},
        {text:'At k = 8800 N/m the fixed duration now spans √1.1 periods. The amplitude is 2(12.7324)/8800 times |sin(π√1.1)|, about 0.442 mm. Cancellation is imperfect even though the ideal revised case remains below the residual limit.'},
      ]},
  readings:[
    {title:'Duke CEE 541, pulse response as free motion',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/PulseResponse.pdf',lookFor:'Connect the response after a finite pulse with the state at its end.'},
    {title:'Duke CEE 541, linear oscillators',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/SimpleOscillators.pdf',lookFor:'Relate a force impulse to the free solution through the initial velocity.'},
    {title:'Stanford AA 242B, undamped modes and forced response',url:'https://web.stanford.edu/group/frg/course_work/AA242B/CA-AA242B-Ch2.pdf',lookFor:'Locate the superposition integral that builds motion from a general forcing history.'},
  ],
} satisfies Week
