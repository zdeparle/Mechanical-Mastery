import figures from '../figures/dynamics/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Work, power and variable resistance',
  question:'A cart has enough motor work available to reach a target speed. Does it have enough track and enough instantaneous power?',
  goals:['Choose a work or power balance suited to a position-dependent or speed-dependent force.','Solve for speed and distance with linear resistance.','Check whether a constant-force calculation stays within an actuator power limit.'],
  needs:['Work as a line integral','Separable differential equations','Time and path derivatives'],
  workshop:'09-02',
  sections:[
    {title:'Choose the path and the system',steps:[
        {text:'Take a particle of constant mass m. Dot Newton’s second law with velocity. The left side becomes the total mechanical power supplied by the applied forces. The right side is the time derivative of kinetic energy. Integrate along the actual trajectory.',math:String.raw`\sum\mathbf F\cdot\mathbf v=\frac{d}{dt}\left(\tfrac12mv^2\right),\qquad K_B-K_A=\int_A^B\sum\mathbf F\cdot d\mathbf r`},
        {text:'An ideal smooth stationary guide can apply a large force with zero work. A moving guide can transfer energy when the contact point has a velocity component along the force. A purely tangential motion of a smooth guide does no work through its normal reaction. Identify each force and the motion of its point of application before deleting a term.'},
        {text:'For a conservative force, replace its work by the negative change in potential energy. A linear spring with extension x from its unloaded length has potential kx²/2. Preload enters through the initial extension. Counting both spring work and potential change in the same sum would count one exchange twice.'},
      ]},
    {title:'When distance alone is insufficient',steps:[
        {text:'A specified tangential force F(s) can be integrated directly over distance. For a viscous resistance −bv the loss depends on how fast each interval is traversed. In the time domain, the power removed is bv². It stays nonnegative for either direction of motion.'},
        {text:'On a straight track, suppose a constant forward force F acts against linear resistance. Let u = F/b − v be the remaining speed gap. Newton’s law gives du/dt = −(b/m)u. For a start from rest the initial gap is F/b, so the gap decays exponentially. Set τ = m/b and v∞ = F/b for positive F and b.',math:String.raw`m\dot v=F-bv,\qquad v(t)=v_\infty(1-e^{-t/\tau})`},
        {text:'Integrating speed gives position measured from the starting point. For the inverse question use the desired speed to find t first. The terminal speed is approached asymptotically.',math:String.raw`x(t)=v_\infty\left[t-\tau(1-e^{-t/\tau})\right],\qquad t=-\tau\ln(1-v/v_\infty)`},
        {text:'At short times the acceleration approaches F/m. At late times the applied power remains positive while the kinetic energy stops increasing appreciably. The energy supplied then goes almost entirely into the resistance.'},
      ]},
    {title:'Ask what the drive can supply',steps:[
        {text:'Mechanical power along a straight track is force times signed speed. A force-limited drive of capacity F₀ with a mechanical power ceiling P₀ can deliver at most F₀ up to the crossover speed P₀/F₀. Above that speed a positive-speed power-limited drive can supply at most P₀/v.'},
        {text:'Use the low-speed force limit at rest. An unrestricted constant-power expression would demand an unbounded starting force. Determine the active regime before integrating.',math:String.raw`F_{\max}(v)=\min(F_0,P_0/v)\quad(v>0)`},
        {text:'Motor input energy, mechanical work at the cart and kinetic energy gain are different records. A comparison with electrical data also needs conversion efficiency and auxiliary loads. A braking force with negative mechanical power may return energy to a source or dissipate it locally.'},
      ]},
    {title:'How long does a power-limited speed change take?',steps:[
      {text:'A 12 kg shuttle has at most 180 N of thrust and 360 W of mechanical power at its wheels. Resistance is a constant 60 N. How much time and track does the speed change from 2 to 4 m/s consume at full drive?'},
      {text:'At 2 m/s the two thrust limits meet. Above it, thrust falls as speed rises. The speed u where the net force vanishes is 6 m/s.',
        math:'12\\dot v=\\frac{360}{v}-60,\\qquad u=\\frac{360}{60}'},
      {text:'Separate time from speed. Write the numerator v as u − (u − v) to expose the logarithm. Use SI values throughout.',
        math:'\\Delta t=\\frac{12}{60}\\int_2^4\\frac{v}{6-v}\\,dv=\\frac{12}{60}(6\\ln 2-2)\\approx0.432\\ \\mathrm s'},
      {text:'Subtract the kinetic energy gain from the work delivered. The balance pays for drag over about 1.39 m. A target of 6 m/s would require unbounded time in this model.',
        math:'60\\Delta x=360\\Delta t-\\tfrac12(12)(4^2-2^2)'}
    ]},
  ],
  worked:[
    {title:'Start against a preloaded spring',prompt:'A 6 kg cart starts at rest on a straight, level, frictionless guide. A constant 90 N push along the guide acts over 0.30 m, compressing an opposing 400 N/m spring from 0.05 to 0.35 m. Find the speed and acceleration at the end while the push still acts. Take the push as positive.',
      steps:[
        {text:'Applied work is 27 J. The increase in spring energy is 200(0.35² − 0.05²) = 24 J.'},
        {text:'The net 3 J goes into kinetic energy. The positive speed is 1.00 m/s. At displacement x the net work is 90x − 200[(0.05 + x)² − 0.05²] = x(70 − 200x) joules for x in meters. For 0 < x ≤ 0.30 m both factors are positive, so the cart reaches 0.30 m without turning back.'},
        {text:'At the end the spring pushes back with 140 N. The net force is −50 N, so acceleration is −8.33 m/s².'},
      ],check:'The instantaneous force reverses before the cart stops. A negative final acceleration can coexist with a positive net work over the whole trip.'},
    {title:'Coast under linear resistance',prompt:'A 12 kg cart begins at 6 m/s and coasts against a resistance of 8v N for speed v in m/s. Find distance and time until speed reaches 2 m/s.',
      steps:[
        {text:'For v positive, substitute v dv/dx for acceleration. The speed cancels from both sides of m v dv/dx = −bv. Speed falls linearly with distance at rate b/m.'},
        {text:'The distance is m(6 − 2)/b = 6.0 m. In time the speed decays exponentially, giving t = (m/b) ln(6/2) = 1.648 s.'},
        {text:'The kinetic energy removed is 0.5(12)(36 − 4) = 192 J. The mean drag over distance is 8(6 + 2)/2 = 32 N, giving the same work magnitude.'},
      ],check:'Extending this model gives a limiting distance of 9 m. Exact rest would take infinite time with this drag law alone.'},
    {
      title:"Energy fits in the store but power exceeds the limit",
      prompt:"A 20 kg carriage descends 3 m while slowing uniformly from 2 m/s to 1 m/s. A damper resists the motion with 30v newtons for downward speed v in m/s. A regenerative brake supplies all remaining control force and would send 80% of its mechanical input to storage. With g = 9.81 m/s² and no other losses, can a store with 400 J of free capacity and a 220 W input limit accept this full braking command? There is no alternate path for excess electrical power.",
      steps:[
        {text:"Take downward travel s as positive. Constant acceleration gives −0.50 m/s². Gravity adds energy while the carriage releases some of its initial kinetic energy.",math:"v^2=4-s,\\qquad W_{\\rm removed}=20(9.81)(3)+\\tfrac12(20)(4-1)=618.6\\ \\mathrm J"},
        {text:"The damper takes a share that varies with speed. Integrate its force over travel. The electrical energy that would reach storage is about 383 J, within the free capacity.",math:"W_d=\\int_0^3 30\\sqrt{4-s}\\,ds=140\\ \\mathrm J,\\qquad E_e=0.80(618.6-140)=382.88\\ \\mathrm J"},
        {text:"From vertical force balance the upward brake force is 206.2 − 30v newtons. The electrical power increases with v over this interval because 206.2 − 60v stays positive.",math:"P_e=0.80(206.2-30v)v,\\qquad P_e(2)=233.92\\ \\mathrm W"},
        {text:"The starting power exceeds 220 W. With the stated energy path the store cannot accept the full command, even though the total energy fits."},
      ],
      check:"The descent lasts 2 s. With v = 2 − 0.5t in SI units the time integral of damper power 30v² also gives 140 J. The mean electrical power is only 191.44 W, which would conceal the initial overload.",
    },
  ],
  practice:[
    {kind:'number',label:'Work',unit:'J',value:54,abs:0.01,slips:[
        {value:18,feedback:'This is the mean force in newtons. Multiply by the three-meter displacement.'},
      ],prompt:'A carriage moves along increasing x from 0 to 3 m under a tangential force F = 30 − 8x N with x in meters. Find work by this force.',hint:'For a linear function use the average of the endpoint forces times the distance.',
      solution:[
        {text:'The endpoints give 30 and 6 N. Their mean is 18 N.'},
        {text:'Multiplying by 3 m yields 54 J.'},
      ],check:'The value lies between the work from the two constant endpoint forces over the same distance.'},
    {kind:'number',label:'Instantaneous drive power',unit:'W',value:480,abs:0.1,slips:[
        {value:180,feedback:'This is the net power after drag. The drive supplies both net power and the loss.'},
      ],prompt:'A drive exerts 120 N in the direction of a cart moving at 4 m/s. Resistance at this instant is 75 N. Find mechanical power delivered by the drive alone.',hint:'Separate power at the driven interface from the net rate of increase in kinetic energy.',
      solution:[
        {text:'The forward drive and velocity are aligned. Their dot product is 120(4).'},
        {text:'Drive power is 480 W. Of this, 300 W goes into resistance.'},
      ],check:'The difference is consistent with a net accelerating force of 45 N.'},
    {kind:'choice',correct:0,options:[
        {text:'200 N as the maximum.',feedback:'The power ceiling divided by speed gives 200 N, below the force ceiling.'},
        {text:'400 N as the maximum.',feedback:'That force would require 2.4 kW at this speed.'},
        {text:'600 N as the maximum.',feedback:'This exceeds both the force limit and the force possible at 1.2 kW.'},
      ],prompt:'On a level track a motor supplies up to 400 N and 1.2 kW of mechanical power. Ignoring any separate speed limit, which force can it supply at 6 m/s in the forward direction?',hint:'Test the candidate force against both limits at the stated speed.',
      solution:[
        {text:'The crossover speed is 1200/400 = 3 m/s.'},
        {text:'At 6 m/s the power limit is active. The largest forward force is 1200/6 = 200 N.'},
      ],check:'At rest the force ceiling would limit the drive even though mechanical power is zero.'},
    {kind:'number',label:'Time to target',unit:'s',value:2.77259,abs:0.003,slips:[
        {value:1.5,feedback:'Ignoring drag would give a constant acceleration of 5 m/s². Here acceleration falls with speed.'},
      ],prompt:'An 8 kg cart starts at rest with constant drive force 40 N and viscous resistance 4v N in SI units. Find time to reach 7.5 m/s.',hint:'Compute terminal speed and time constant. Use the fraction of the remaining gap to terminal speed.',
      solution:[
        {text:'The limiting speed is 10 m/s and τ = 2 s.'},
        {text:'The remaining fraction is 0.25. Time is −2 ln(0.25) = 2.773 s.'},
      ],check:'At the target the drive still has 10 N left after drag. Speed continues to rise.'},
  ],
  assignment:{title:'Check a drive proposal against a short track',brief:'A 50 kg cart starts at rest on a level 9.0 m track. A proposed drive supplies up to 200 N and 1.2 kW of mechanical power. Linear resistance is 20v N with speed v in m/s. Assume full available drive and no other losses. The target is 6 m/s at or before the end. A revised target is 8 m/s.',
    deliverables:['Derive time and distance to the first target, checking the active drive limit over the interval.','Account for mechanical input, kinetic energy and energy removed by resistance through that point.','Assess the revised target with both limits active as appropriate. Determine whether additional track alone would suffice.'],
    review:[
        {text:'Below 6 m/s the force limit applies. The constant-force model gives τ = 2.5 s and v∞ = 10 m/s. The first target is exactly the crossover speed. The remaining speed gap at crossover is 40% of its initial value, so t = −2.5 ln 0.4 ≈ 2.291 s. Using that unrounded time gives x = 10[t − 2.5(0.60)] ≈ 7.907 m, within the track.'},
        {text:'Work delivered is about 1581.45 J and kinetic energy gain is 900 J. The 681.45 J balance is removed by resistance.'},
        {text:'Above 6 m/s, the acceleration depends on 1200/v − 20v. The new limiting speed is √60 = 7.746 m/s. At 8 m/s the required drag power would be 1280 W even at constant speed.'},
        {text:'A longer track alone cannot deliver the revised target from rest under this model. The 10 m/s asymptote belongs only to the hypothetical unlimited-power, constant-force extension.'},
      ]},
  readings:[
    {title:'MIT 16.07, work and energy',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec12/',lookFor:'Derive the work balance by projecting the equation of motion along the trajectory.'},
    {title:'MIT 16.07, conservative internal forces and potential energy',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec13/',lookFor:'Check how initial spring extension enters a conservative energy difference.'},
  ],
} satisfies Week
