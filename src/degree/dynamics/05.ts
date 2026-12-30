import figures from '../figures/dynamics/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Impulse, impact and changing mass',
  question:'A moving cart catches a stream of material. How much pulling force is needed to prevent it from slowing down?',
  goals:['Choose a closed material system or an open boundary and account for momentum crossing it.','Resolve direct and oblique impacts using a normal restitution law.','Predict the speed or drive force of a vehicle gaining or losing mass.'],
  needs:['Vector momentum and impulse','Integration over a short time interval','Relative velocity in one inertial frame'],
  workshop:'03-04',
  onPaper: {
    after: 'Where will a collecting cart finish?',
    title: 'Where the conveyor power goes',
    ask: 'Does all the extra drive power become kinetic energy of the product? A belt carries granules at 3 m/s. Each second it captures 4 kg arriving at 1 m/s in the same direction. Assume steady throughput, complete capture and no vertical motion, bearing drag or change in belt speed.',
    steps: [
      {
        text: 'Compute the force needed to change the horizontal momentum of the incoming stream. The motor supplies the corresponding force at belt speed.',
        math: '\\begin{aligned}F&=\\dot m(v-u)=4(3-1)=8\\ \\mathrm N\\\\P_{\\rm drive}&=Fv=24\\ \\mathrm W\\end{aligned}',
      },
      {
        text: 'The granules already arrive with kinetic energy. Count that incoming energy when computing the increase.',
        math: '\\Delta\\dot K=\\tfrac12\\dot m(v^2-u^2)=16\\ \\mathrm W',
      },
      {
        text: 'The remaining 8 W is dissipated during capture as the particles and moving surface reach a common speed.',
      },
    ],
    verify:
      'In the belt frame each kilogram loses ½(3 − 1)² = 2 J of relative kinetic energy. At 4 kg/s that gives 8 W. Matching the incoming speed to the belt removes both the loss and the extra drive load.',
  },
  sections:[
    {title:'Choose a system before integrating',steps:[
        {text:'For a fixed set of particles the time integral of external force equals the change in their total momentum. Internal contact forces exchange momentum between particles in equal and opposite amounts. They can still change kinetic energy through deformation, heat or sound.',math:String.raw`\mathbf J_{\rm ext}=\int_{t_1}^{t_2}\sum\mathbf F_{\rm ext}\,dt=\sum_i m_i(\mathbf v_{i2}-\mathbf v_{i1})`},
        {text:'At a short impact, estimate the impulse of every external force that might matter. Weight over a millisecond may be negligible beside an impact impulse. A guide or wall can exert a large impulsive reaction even when its displacement is zero.'},
        {text:'A straight ramp from F₁ to F₂ over a duration Δt contributes signed impulse (F₁ + F₂)Δt/2 in that component. The area is triangular when an endpoint is zero. If only the impulse is known, the average force over a measured duration can be found. Its peak requires additional information about the shape of the force record.'},
      ]},
    {title:'Close the normal impact equations',steps:[
        {text:'Consider a smooth collision of particles A and B or a central impact of smooth spheres. Point the contact normal from A toward B. For off-center rigid-body impacts use contact-point velocities and include angular impulse. Take their initial normal velocities u and final normal velocities v along that same axis. The initial closing speed uₐ − uᵦ must be positive. The coefficient e relates the outgoing separation speed to this closing speed.',math:String.raw`v_B-v_A=e(u_A-u_B)`},
        {text:'For a pair isolated along the normal, momentum and restitution give two equations. With impulse J on B, the two updates are vₐ = uₐ − J/mₐ and vᵦ = uᵦ + J/mᵦ. Inserting these into restitution gives J(1/mₐ + 1/mᵦ) = (1 + e)(uₐ − uᵦ).',math:String.raw`\mu=\frac{m_A m_B}{m_A+m_B},\quad J=(1+e)\mu(u_A-u_B)`},
        {text:'For smooth particle impact the tangential velocities of each body stay fixed absent other tangential impulses. Apply restitution only to the normal relative velocity. If e = 0 the normal velocities match at separation. Tangential motion need not match.'},
        {text:'For the isolated normal pair the loss of kinetic energy is μ(1 − e²)(uₐ − uᵦ)²/2. An e below one can therefore coexist with exact conservation of pair momentum.'},
      ]},
    {title:'Follow mass crossing the boundary',steps:[
        {text:'A cart with instantaneous mass m and horizontal velocity v receives incoming mass at rate qᵢ and ejects mass at rate qₒ. Use nonnegative rates and the stream velocities uᵢ and uₒ in the same inertial frame. Balancing the cart and each small exchanged packet gives two equivalent equations.',math:String.raw`\frac{d(mv)}{dt}=F+q_i u_i-q_o u_o,\qquad \dot m=q_i-q_o`},
        {text:'Expand the derivative. The force needed to bring a stream up to the cart velocity appears as a relative-velocity term. Include actual external forces in F without counting the same momentum transfer twice.',math:String.raw`m\dot v=F+q_i(u_i-v)-q_o(u_o-v)`},
        {text:'Material leaving with the cart velocity gives no direct thrust. Material thrown backward relative to the cart supplies forward thrust. A stream entering with zero horizontal speed can slow an unpowered cart while leaving its horizontal momentum unchanged.'},
      ]},
    {title:'Where will a collecting cart finish?',steps:[
      {text:'A 6 kg cart starts at 4 m/s. It catches 2 kg/s of loose pellets for 3 s. Every pellet arrives with a forward ground speed of 1 m/s. Assume complete capture, no external horizontal force and no loss of material.'},
      {text:'Track a fixed collection consisting of the cart and all pellets caught by time t. Each kilogram brings in 1 kg·m/s of horizontal momentum. The speed falls to 2.5 m/s.',
        math:'(6+2t)v=24+2t,\\qquad v=1+\\frac{18}{6+2t}'},
      {text:'Integrate this speed in SI. The changing mass makes an average of the two endpoint speeds unreliable for locating the receiving bay.',
        math:'x(3)-x(0)=3+9\\ln(12/6)\\approx9.24\\ \\mathrm m'},
      {text:'Check horizontal kinetic energy for that same collection. The cart and incoming pellets start with 48 J and 3 J. Together they finish with 37.5 J. The missing 13.5 J is consistent with inelastic capture.'}
    ]},
  ],
  worked:[
    {title:'Resolve a smooth oblique impact',prompt:'A 2 kg particle A moves at (5, 2) m/s toward a 3 kg particle B moving at (−1, 1) m/s. At impact the line of centers is +x from A to B. Assume smooth contact with impulse only along the line of centers. With e = 0.50 and negligible external impulses, find outgoing velocities.',
      steps:[
        {text:'The closing speed is 6 m/s and the reduced mass is 1.2 kg. The impulse magnitude is 1.5(1.2)(6) = 10.8 N·s.'},
        {text:'The x components become 5 − 10.8/2 = −0.4 m/s and −1 + 10.8/3 = 2.6 m/s. The y components remain 2 and 1 m/s.'},
        {text:'Total x momentum is 7 kg·m/s before and after. The separation speed is 3 m/s, half the closing speed.'},
      ],check:'The predicted kinetic energy loss is 16.2 J. Checking the full two-dimensional kinetic energies gives the same difference.'},
    {title:'Brake a stream during discharge',prompt:'A 60 kg cart moving at +3 m/s ejects material at 2 kg/s with velocity −4 m/s relative to the cart. A constant 3 N horizontal force opposes motion. Find the instantaneous acceleration.',
      steps:[
        {text:'In the ground frame the outgoing material moves at −1 m/s. The relative outgoing velocity remains −4 m/s.'},
        {text:'The thrust is −2(−4) = +8 N. After resistance the net term driving acceleration is 5 N, giving +0.08333 m/s².'},
        {text:'The momentum derivative is 5 + 3(−2) = −1 N. It agrees with external force minus outgoing momentum flux, −3 − 2(−1) = −1 N.'},
      ],check:'Momentum of this open system can decrease while the remaining cart accelerates. Its mass is also falling.'},
    {
      title:"A steady load with a changing momentum stream",
      prompt:"A level sorting cart travels right at 3 m/s. Each second it picks up 4 kg of stationary pellets and discharges 4 kg backward at 5 m/s relative to the cart. Flow is steady and the inventory on board stays constant. A linear rail motor acts directly on the translating cart body. Neglect drag, rolling losses and any horizontal contact with the pellets beyond the intake and exit. Find the signed horizontal force the rail drive must exert on the cart and the power it delivers to the cart. Use the ground frame for power.",
      steps:[
        {text:"Mass flow rates are measured across the moving cart boundary. Use ground velocities for the momentum each kilogram carries. The discharged pellets move left even in the ground frame.",math:"v_{\\rm in}=0,\\qquad v_{\\rm out}=3-5=-2\\ \\mathrm{m/s}"},
        {text:"Momentum stored inside the moving boundary is steady. The linear motor supplies the sole external horizontal force on the cart and the pellets inside it. Its force equals outward minus inward momentum flux.",math:"F_{\\rm rail}=4(-2)-4(0)=-8\\ \\mathrm N"},
        {text:"The cart sends pellets left and receives a rightward reaction. A leftward rail force holds its speed. The rail drive delivers −24 W to the translating cart, so the drive is braking."},
        {text:"Constant mass and speed alone cannot establish a zero drive force. Nor does braking show that the complete sorter returns energy. The ejection mechanism also requires an energy budget."},
      ],
      check:"In the steadily translating cart frame the incoming and outgoing speeds along x are −3 and −5 m/s. Their difference is still −2 m/s. Each second the net impulse from the pellet stream is 8 N·s to the right, balancing the brake.",
    },
  ],
  practice:[
    {kind:'number',label:'Impulse magnitude',unit:'N·s',value:4.5,abs:0.005,slips:[
        {value:9,feedback:'The peak force does not persist for the whole event. Integrate the triangular record.'},
      ],prompt:'A contact force rises linearly from zero to 1500 N in 2 ms and falls linearly to zero in another 4 ms. Its direction is fixed. Find impulse magnitude.',hint:'Use the whole duration as the base of the two triangles combined.',
      solution:[
        {text:'The combined base is 0.006 s.'},
        {text:'The area is 0.5(0.006)(1500) = 4.50 N·s.'},
      ],check:'The corresponding average force is 750 N even though the rising and falling durations differ.'},
    {kind:'number',label:'Impulse on B',unit:'N·s',value:6,abs:0.005,slips:[
        {value:3.75,feedback:'This would eliminate the closing speed with zero restitution. Here the bodies also separate.'},
      ],prompt:'A 1 kg body A overtakes a 3 kg body B on a straight smooth track. Initial speeds are +7 and +2 m/s. With e = 0.60 and no external impulse along the track, find the signed impulse on B.',hint:'Use separation speed over closing speed with a common positive direction.',
      solution:[
        {text:'The reduced mass is 0.75 kg and the closing speed is 5 m/s.'},
        {text:'The impulse on B is +1.60(0.75)(5) = +6.00 N·s.'},
      ],check:'The outgoing velocities are +1 and +4 m/s, giving the required separation speed of 3 m/s.'},
    {kind:'choice',correct:2,options:[
        {text:'It rises to keep hopper momentum constant.',feedback:'Departing grains carry away horizontal momentum. The hopper alone is an open system.'},
        {text:'It falls because the leak removes momentum.',feedback:'The grains also remove mass in the same proportion.'},
        {text:'It stays fixed because the outflow shares that speed.',feedback:'There is no horizontal relative ejection velocity and no external horizontal force.'},
      ],prompt:'A moving open hopper leaks grains vertically downward relative to itself. There are no horizontal external forces. What happens to its horizontal velocity?',hint:'Resolve the outgoing velocity relative to the hopper in the horizontal direction.',
      solution:[
        {text:'The outgoing horizontal velocity equals the hopper speed.'},
        {text:'The horizontal thrust term vanishes, leaving zero horizontal acceleration while mass decreases.'},
      ],check:'Ejecting grains backward relative to the hopper would supply a forward thrust.'},
    {kind:'number',label:'Drive force',unit:'N',value:42,abs:0.01,slips:[
        {value:66,feedback:'This would accelerate material from rest. The incoming stream already has positive speed.'},
      ],prompt:'A cart moves at +5 m/s while collecting 12 kg/s of material already moving at +2 m/s horizontally. A 6 N resistance opposes travel. Find the applied force required for steady horizontal speed.',hint:'The drive must supply the incoming stream with its missing horizontal momentum and overcome resistance.',
      solution:[
        {text:'The momentum deficit per second is 12(5 − 2) = 36 N.'},
        {text:'Adding 6 N for resistance gives 42 N.'},
      ],check:'A stream entering at 5 m/s would require only the 6 N resistance compensation.'},
  ],
  assignment:{title:'Catch material on a powered cart',brief:'An 80 kg cart initially moves at +4 m/s. Over 5 s it collects 8 kg/s of material entering with zero horizontal velocity. The material remains in the cart without bouncing. A constant 8 N resistance opposes motion. Ignore vertical energy and assume the prescribed mass rate is independent of cart speed.',
    deliverables:['For an unpowered cart, derive speed versus time and compute final momentum, speed and distance.','For a powered trial at constant +4 m/s, calculate drive force, drive work, resistance loss and the increase in horizontal kinetic energy of the stored mass.','Explain the remaining energy difference with a closed-system check on the cart and incoming material.'],
    review:[
        {text:'With no drive the momentum is 320 − 8t and mass is 80 + 8t. Speed is (40 − t)/(10 + t) m/s. Final momentum is 280 kg·m/s and speed is 2.333 m/s.'},
        {text:'Write the speed as 50/(10 + t) − 1 in SI units. Integrating from 0 to 5 s gives 50 ln(15/10) − 5 ≈ 15.27 m. The speed remains positive so the assumed drag direction is consistent.'},
        {text:'The powered trial requires 8 + 8(4) = 40 N. Over 20 m the drive does 800 J and resistance removes 160 J. The extra 40 kg acquires 320 J of horizontal kinetic energy.'},
        {text:'For a closed system of cart plus the 40 kg it catches, external horizontal work is 800 − 160 = 640 J. Initial and final horizontal kinetic energies are 640 J and 960 J. Their increase leaves 320 J converted from horizontal mechanical energy during capture. The incoming material started with zero horizontal momentum and energy. Matching its horizontal velocity before capture would alter both balances.'},
      ]},
  readings:[
    {title:'MIT 16.07, linear impulse and collisions',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec09/',lookFor:'Check the closing and separating velocities in a collision law.'},
    {title:'MIT 16.07, conservation laws for particle systems',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec11/',lookFor:'Identify the fixed set of particles for which contact impulses cancel.'},
    {title:'MIT 16.07, variable mass systems',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec14/',lookFor:'Track the reference frame of mass entering or leaving a moving body.'},
  ],
} satisfies Week
