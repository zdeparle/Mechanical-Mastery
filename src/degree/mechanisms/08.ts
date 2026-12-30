import figures from '../figures/mechanisms/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Belts, friction drives and screws',
  question:'A belt-driven screw moves a carriage. How much shaft load comes from transmitting power, and how much comes from maintaining traction?',
  goals:['Calculate a belt tension range from torque, wrap and friction.','Compare traction limits with bearing load in belt and friction drives.','Derive raising and lowering torque for a square thread and test sensitivity to friction.'],
  needs:['Free bodies with Coulomb friction','Natural logarithms and exponentials','Mechanical work per revolution'],
  workshop:'08-02',
  onPaper: {
    after: 'Unwrap a screw thread',
    title: 'What the belt can tell us about the lift',
    ask: 'Can we find lifting efficiency and shaft side load before measuring pretension? A screw raises 1.2 kN steadily, advances 5 mm per turn and needs 2 N·m at the screw shaft. An ideal belt drives its 40 mm radius pulley at 180 rpm. Assume parallel spans pulling in the same direction.',
    steps: [
      {
        text: 'Three turns per second give a lift speed of 0.015 m/s and an angular speed of 6π rad/s. Compare useful power at the load with power at the screw shaft.',
        math: '\\begin{aligned}P_{\\rm out}&=(1200)(0.015)=18\\ \\mathrm W\\\\P_{\\rm in}&=2(6\\pi)\\approx37.70\\ \\mathrm W\\\\\\eta&=P_{\\rm out}/P_{\\rm in}\\approx47.75\\%\\end{aligned}',
      },
      {
        text: 'Torque gives the tension difference. The transverse shaft load needs the sum. Without another tension relation the side load remains unknown.',
        math: 'T_1-T_2=\\frac{2}{0.040}=50\\ \\mathrm N',
      },
    ],
    verify:
      'One turn lifts the load through 0.005 m, doing 6 J. The shaft supplies 2 × 2π J per turn. This gives the same efficiency without using speed. Raising both belt tensions equally keeps the torque fixed and increases the side load.',
  },
  sections:[
    {title:'Separate the sum and difference of belt tensions',steps:[
        {text:'Consider an ideal flat belt over a circular pulley. At steady speed the tight span carries tension T₁ and the slack span T₂. The pulley torque follows from the difference. Power equals that difference times belt speed when gross slip is absent.',math:String.raw`M=(T_1-T_2)r,\qquad P=(T_1-T_2)v`},
        {text:'For nearly parallel spans pulling the pulley in the same direction, the transverse shaft load is approximately T₁ + T₂. If the two spans have a significant included angle, add their tension vectors instead. Either way, torque alone generally cannot determine the bearing load.'},
        {text:'A low-speed model often approximates the operating mean tension by a specified pretension T₀. Then T₁ and T₂ equal T₀ plus and minus half the required difference. The model assumes negligible centrifugal tension and a suitable belt compliance and take-up arrangement.'},
      ]},
    {title:'Find the traction bound',steps:[
        {text:'Isolate a short belt element over wrap increment dθ in radians. Normal contact force is approximately T dθ and impending tangential transfer is μ times that amount. Integrating the limit dT/T = μ dθ gives the maximum sustainable ratio.',math:String.raw`\frac{T_1}{T_2}\le e^{\mu\beta},\qquad T_2>0`},
        {text:'Equality describes impending gross slip under this idealization. With known torque difference ΔT and limit R, the smallest feasible slack tension is ΔT/(R − 1). Check every pulley using its own wrap and friction. A belt strength limit can impose an upper bound on pretension.'},
        {text:'Two rolling friction wheels instead rely on a normal preload N. Under a simple Coulomb model the tangential drive demand is bounded by μN. Increasing preload raises potential traction and bearing force together. A toothed synchronous belt uses positive engagement and needs a tooth-load model.'},
      ]},
    {title:'Unwrap a screw thread',steps:[
        {text:'For an ideal square thread of mean radius rₘ, one turn advances a load by the lead l. The unwrapped helix is a ramp rising by l over horizontal run 2πrₘ. For multiple starts, lead equals pitch times the number of starts. Define the lead angle λ and friction angle φ.',math:String.raw`\tan\lambda=\frac{l}{2\pi r_m},\qquad\phi=\arctan\mu`},
        {text:'Resolve the axial load W, thread reaction and circumferential effort on the ramp. Neglect collar friction and inertia. Let H act horizontally toward the rising side of the unwrapped ramp. Normal force is N = W cos λ + H sin λ. Raising requires H cos λ = W sin λ + μN. Substitution gives H/W = (tan λ + μ)/(1 − μ tan λ) = tan(λ + φ) when λ + φ is below 90°. For steady lowering define D positive horizontally toward the falling side. Then N = W cos λ − D sin λ, and friction reverses. Balance along the ramp gives D cos λ + W sin λ = μN. Thus D/W = (μ − tan λ)/(1 + μ tan λ). Multiply each effort by the mean radius to obtain torque.',math:String.raw`T_{\rm up}=Wr_m\tan(\lambda+\phi),\qquad T_{\rm down}=Wr_m\tan(\phi-\lambda)`},
        {text:'A positive lowering torque must be supplied to descend. A negative value means a restraining torque is required. A static self-locking check uses the available static friction angle. A running torque uses the sliding coefficient. Neither calculation alone establishes dependable holding under vibration, wear or changing lubrication.'},
      ]},
    {title:'Can the same screw hold at rest and need braking in motion?',steps:[
      {text:'A three-start square thread of axial pitch π mm has a mean radius of 7.5 mm. The lead is 3π mm per turn, so the unwrapped ramp has slope 0.20. Neglect the collar and consider a suspended load of 1600 N.'},
      {text:'At rest with no applied torque, friction must balance the downslope weight component. Its ratio to the normal force is tan λ = 0.20. A static coefficient of 0.23 could sustain that ratio in this model.'},
      {text:'During steady descent the sliding coefficient is only 0.10. Take external torque helping descent as positive. The drive must now restrain the load.',
        math:'T_{\\rm down}=1600(0.0075)\\frac{0.10-0.20}{1+0.10(0.20)}=-1.1765\\,\\mathrm{N\\,m}'},
      {text:'One turn releases about 15.08 J of gravitational energy. Multiplying the torque magnitude by 2π gives 7.39 J absorbed by the drive. Thread friction dissipates the remaining 7.69 J. The static calculation provides no assurance of a stop after motion starts.'}
    ]},
  ],
  worked:[
    {title:'Bound pretension in a flat belt',prompt:'A pulley of radius 60 mm transmits 12 N·m. The available wrap and friction give a limiting tight-to-slack ratio of 3.0. The tight span may carry at most 380 N. Use the constant-mean model to find the allowable pretension interval.',
      steps:[
        {text:'The tension difference is 12/0.060 = 200 N. Write the two tensions as T₀ ± 100 N.'},
        {text:'The ratio bound requires T₀ + 100 ≤ 3(T₀ − 100), giving T₀ ≥ 200 N. Strength gives T₀ ≤ 280 N.'},
        {text:'The nominal interval is 200 to 280 N. At its lower end the drive is at impending slip. At its upper end the tight-side strength limit is reached.'},
      ],check:'The approximate transverse load with parallel spans ranges from 400 to 560 N even though torque stays at 12 N·m.'},
    {title:'Check a friction wheel',prompt:'A 50 mm radius friction wheel supplies 5 N·m at steady speed. The limiting friction coefficient is 0.25 and a preload mechanism can supply at most 350 N. Determine the traction shortfall.',
      steps:[
        {text:'The tangential demand is 5/0.050 = 100 N. Maximum available traction is 0.25(350) = 87.5 N.'},
        {text:'At full preload the predicted drive torque is limited to 4.375 N·m. The shortfall is 0.625 N·m.'},
        {text:'The required preload at impending slip would be 400 N. A different material or radius could also alter the required force.'},
      ],check:'At fixed torque a larger wheel reduces tangential demand but increases peripheral speed at a given rpm.'},
    {
      title:"A fine adjustment with two sliding threads",
      prompt:"One shaft is fixed axially and carries two square-thread sections of the same hand. Nuts A on the right and B on the left cannot rotate. Positive shaft rotation moves both right, by 6 mm per turn for A and 5 mm for B. A constant 1000 N tension between the nuts pulls them together. Both mean thread radii are 10 mm and the sliding friction coefficient is 0.10. Neglect collar losses and inertia. Find the positive driving torque at steady speed and the efficiency for increasing the separation.",
      steps:[
        {text:"The useful extension is only 1 mm per turn. Nut A moves against the pull, while B moves with it. Use the raising relation at A and the lowering relation at B, both signed in the actual drive direction.",math:"\\tan\\lambda_A=6/(20\\pi),\\quad\\tan\\lambda_B=5/(20\\pi),\\quad\\phi=\\tan^{-1}(0.10)"},
        {text:"The pull on B assists its translation, but its lead angle is smaller than the friction angle. The shaft still supplies positive torque at B. Each load times its mean radius is 10 N·m.",math:"T_A=10\\tan(\\phi+\\lambda_A)\\approx1.974\\ \\mathrm{N\\,m},\\qquad T_B=10\\tan(\\phi-\\lambda_B)\\approx0.203\\ \\mathrm{N\\,m}"},
        {text:"Sum the unrounded torques. The input is about 2.176 N·m and the shaft supplies about 13.67 J per turn. Only 1.00 J goes into separating the nuts against tension.",math:"\\eta=\\frac{1000(0.006-0.005)}{2\\pi(T_A+T_B)}\\approx0.0731"},
        {text:"The efficiency is about 7.31%. The fine motion comes from the difference of the leads. Friction acts over the sliding motion at both interfaces."},
      ],
      check:"Set friction to zero. The torque at B becomes negative and the two torques sum to 1000(0.006 − 0.005)/(2π) N·m. One turn then costs exactly 1 J, matching the useful work.",
    },
  ],
  practice:[
    {kind:'number',label:'Tension difference',unit:'N',value:150,abs:0.1,slips:[
        {value:75,feedback:'This uses the full diameter as a torque arm. Each span acts at the radius.'},
      ],prompt:'A pulley transmitting 9 N·m has working diameter 120 mm. Find the difference between tight and slack span tensions.',hint:'The moment arm is half the working diameter.',
      solution:[
        {text:'The working radius is 0.060 m.'},
        {text:'Torque divided by radius gives 9/0.060 = 150 N.'},
      ],check:'The individual tensions and the total shaft load still require more information.'},
    {kind:'number',label:'Minimum slack tension',unit:'N',value:80,abs:0,context:'specified limit',
      limitFeedback:{
        below:"Multiply your slack tension by the limiting ratio to get the largest possible tight tension. Their difference must cover the full 120 N.",
        above:"Add 120 N to your slack tension. The resulting tight-to-slack ratio is still below its limit, so you could reduce both tensions by the same amount."
      },slips:[
        {value:48,feedback:'Dividing the difference by the ratio treats the difference as tight tension.'},
      ],prompt:'A flat belt must transmit a tension difference of 120 N. The limiting tension ratio is 2.5. Find the minimum positive slack tension from traction alone.',hint:'Substitute the required difference into T₁ = T₂ + 120 before using the limiting ratio.',
      solution:[
        {text:'At the minimum slack tension the tight side equals 2.5 times the slack side.'},
        {text:'The difference is 1.5 times the slack tension, giving 80 N.'},
      ],check:'The corresponding tight tension is 200 N. Their ratio is 2.5.'},
    {kind:'choice',correct:1,options:[
        {text:'The screw needs positive drive work for descent.',feedback:'A negative applied torque under this sign convention opposes descent.'},
        {text:'An opposing torque is required for steady descent.',feedback:'The ideal load would drive the motion faster if the opposing torque were absent.'},
        {text:'The screw cannot descend at any speed.',feedback:'The sign indicates a change of energy direction. A suitable restraint can control descent.'},
      ],prompt:'A square-thread model gives a negative torque for steady lowering, with positive torque defined to help descent. Which interpretation follows?',hint:'Compare the lead angle with the sliding friction angle.',
      solution:[
        {text:'With φ below λ the tangent of φ − λ is negative.'},
        {text:'The assumed steady motion needs a retarding input. A separate static friction model is needed to assess release from rest.'},
      ],check:'At equality the ideal running lowering torque is zero before any collar effects.'},
    {kind:'number',label:'Ideal input torque',unit:'N·m',value:1.909859,abs:0.002,slips:[
        {value:12,feedback:'This is work in joules per revolution. Divide by the angular travel in radians.'},
      ],prompt:'A frictionless screw raises 2000 N through a lead of 6 mm per turn. Find steady input torque.',hint:'Set work per turn equal to axial load times lead.',
      solution:[
        {text:'The useful work per turn is 2000(0.006) = 12 J.'},
        {text:'The constant torque equals 12/(2π) = 1.910 N·m.'},
      ],check:'A positive friction loss would increase the required raising torque.'},
  ],
  assignment:{title:'Trace a belt-driven screw from load to shaft',brief:'A square-thread screw carries 1800 N axially. Mean thread radius is 9 mm, lead 6 mm and sliding friction coefficient 0.14. Neglect collar loss. An ideal flat belt drives a 45 mm radius pulley on the screw shaft at 300 rpm. The spans are parallel, wrap is π radians and the belt friction coefficient is 0.25. Assume fixed mean tension and negligible belt mass.',
    deliverables:['Calculate raising torque, screw speed of advance, input power and screw efficiency.','Find the minimum belt pretension for raising and the corresponding transverse shaft load. Check the tensions at 140 N pretension.','Repeat the signed steady lowering calculation at thread coefficients 0.14 and 0.08. State why relying on a single coefficient to claim holding would be misleading.'],
    review:[
        {text:'The lead tangent is 0.10610. The raising torque is about 4.047 N·m. The carriage advances at 0.030 m/s, giving 54.0 W useful output against about 127.1 W input. Efficiency is 42.47%.'},
        {text:'The tension difference is 89.93 N and the limiting ratio is 2.193. At impending slip the slack span carries ΔT/(R − 1), where R is the limiting tension ratio. Add half the tension difference to get the limiting mean tension, about 120.33 N. A setting strictly above this model threshold is needed for a positive traction margin. The two spans then apply about 240.67 N transverse load, in addition to the axial screw load.'},
        {text:'At 140 N pretension the span tensions are 184.97 and 95.03 N. Their ratio of 1.946 is below the traction limit. Shaft load rises to 280 N.'},
        {text:'The signed lowering torques are +0.541 and −0.419 N·m respectively. A plausible change in friction reverses the required running torque. Static release and retaining a load under disturbance require their own evidence and restraint model.'},
      ]},
  readings:[
    {title:'MIT 2.72, belt and friction drives',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec12/',lookFor:'Derive the relationship between wrap angle, tension ratio and force transfer.'},
    {title:'MIT 2.72, screw drives',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec11/',lookFor:'Track the difference between thread lead, raising effort and lowering effort.'},
    {title:'MIT 2.72, clutches and brakes',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec18/',lookFor:'Compare friction force at a local interface with the moment it can transmit.'},
  ],
} satisfies Week
