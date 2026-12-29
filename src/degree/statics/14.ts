import figures from '../figures/statics/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Virtual work and stability',
  question:'A straight toggle balances under compression. If the joint moves slightly sideways, will it return?',
  goals:[
    'Express every allowed virtual displacement in terms of independent configuration coordinates.',
    'Use virtual work to solve for a holding force while eliminating ideal constraint reactions.',
    'Classify a conservative equilibrium by potential energy, including a case of zero second derivative.',
  ],
  needs:['Force projections, moments and infinitesimal rotations in radians','Chain rule and stationary points','Linear spring energy and gravitational potential energy'],
  workshop:'04-01',
  sections:[
    {title:'Test a motion the constraints allow',steps:[
      {text:'A stationary mechanism makes no actual displacement. To test equilibrium, imagine a tiny change of configuration consistent with its ideal joints and supports at the instant considered. Call it a virtual displacement. Keep externally prescribed settings fixed.'},
      {text:'A fixed pin has zero displacement. A smooth guide reacts normal to the allowed motion. At an internal ideal pin, both connected bodies have the same virtual displacement there, so the equal and opposite pin forces do zero combined work. These observations can eliminate reactions before any force balance is written.'},
      {text:'For equilibrium under ideal bilateral constraints the sum below vanishes for every permitted virtual displacement. Include each external couple with its signed small rotation in radians.',math:String.raw`\delta W=\sum_i\mathbf F_i\cdot\delta\mathbf r_i+\sum_j M_j\,\delta\theta_j=0`},
      {text:'A unilateral stop blocks motion in one direction only. At an active stop, first account for the possible reaction and one-sided motion. A sliding friction force can do virtual work and needs an explicit model. The simple equality with all reactions omitted presumes ideal constraints.'},
    ]},
    {title:'One independent coordinate',steps:[
      {text:'Suppose one angle q sets every position. Express each application point as a function of q. Differentiate the geometry, multiply by a common δq and collect its coefficient. An applied moment uses the rotation of its own body, which can differ from q.'},
      {text:'The resulting generalized force must vanish if both signs of δq are admissible. With more than one independent coordinate, set the coefficient of each independent variation to zero.',math:String.raw`\sum_i\mathbf F_i\cdot\frac{d\mathbf r_i}{dq}+\sum_jM_j\frac{d\theta_j}{dq}=0`},
      {text:'A load applied at a point of zero first-order travel contributes no generalized force at that configuration. Dividing by its vanishing displacement ratio can hide an equilibrium or imply unlimited force. Check the unsimplified expression near a toggle.'},
    ]},
    {title:'Equilibrium and stability require different tests',steps:[
      {text:'For conservative loads, virtual work equals minus the change in total potential Π. Count each load once. Use elastic energy for springs and gravitational potential for weight. A separate constant force F contributes −F·r, with r the position of its point of application. The signs follow from the direction in which each force does positive work.'},
      {text:'At an interior equilibrium of a smooth one-coordinate mechanism the first derivative vanishes. Positive second derivative gives a strict local minimum and a restoring tendency. A negative second derivative gives a local maximum. If the second derivative vanishes inspect higher-order terms or compare nearby energies.',math:String.raw`\Pi'(q_e)=0,\qquad \delta W=-\Pi'(q)\,\delta q`},
      {text:'A local minimum can be separated from lower configurations by a finite barrier. Static stability describes nearby perturbations. It does not predict recovery from a large disturbance, damping or the survivability of the members.'},
    ]},
  ],
  worked:[
    {title:'Hold a guided link',prompt:'A massless rigid link of length L has its lower end on a smooth horizontal track and its upper end on a smooth vertical track. The tracks meet at the origin. The lower end lies to the right and the upper end above the origin. A 200 N load acts downward at the upper end. What horizontal force holds the lower end when the link makes 30° with the horizontal?',steps:[
      {text:'Use x = L cos θ for the lower end and y = L sin θ for the upper. As θ increases, the lower end moves left and the upper end moves up. A leftward holding force P does positive work in this variation.',math:String.raw`\delta W=P L\sin\theta\,\delta\theta-200L\cos\theta\,\delta\theta`},
      {text:'The common length and angle variation cancel, leaving P = 200 cot θ. At 30° this is 346.41 N to the left.'},
    ],check:'The nearly horizontal configuration requires a large holding force. A tiny change in lower-end position then produces a large change in load height.'},
    {title:'A torsional spring on an inverted arm',prompt:'A massless arm carries a 5.00 kg point mass 0.400 m from a pivot. A torsional spring has its relaxed position with the arm upright. Use g = 9.80 m/s². Is the upright position stable for stiffness 24.0 N·m per radian? What if stiffness falls to 18.0?',steps:[
      {text:'Measure θ away from upright. The mass descends as |θ| grows, so gravity lowers the potential. The spring raises it.',math:String.raw`\Pi=mgL\cos\theta+\tfrac12 k_\theta\theta^2`},
      {text:'The first derivative vanishes at zero for either stiffness. At zero the second derivative is the torsional stiffness minus mgL. With angles measured in radians, gravity contributes −19.60 J per radian squared.'},
      {text:'At 24.0 the curvature is positive and upright is stable. At 18.0 it is negative and upright is unstable.'},
    ],check:'The initial balance is identical in both trials. Only a disturbance reveals the opposite tendencies.'},
    {
      title:"Two lift positions under one constant torque",
      prompt:"An ideal captive cam raises a guided 400 N weight by y = 0.050(1 − cos θ) m. It has one coordinate, 0 < θ < π radians. The motor supplies a constant positive torque of 12 N·m. Ignore friction and all other weights. Find every equilibrium in this interval and classify it. Would increasing the torque to 20 N·m give a stable holding position?",
      steps:[
        {text:"The guide and cam contacts do no net virtual work on the assembly. An increase in angle gives motor work and increases gravitational energy.",math:"\\delta W=(T-400\\cdot0.050\\sin\\theta)\\,\\delta\\theta"},
        {text:"For T = 12 N·m, equilibrium calls for sin θ = 0.60. The two possible angles are about 36.87° and 143.13°. Equal lift slopes allow the same torque to hold two different heights.",math:"y_1=0.010\\ \\mathrm m,\\qquad y_2=0.090\\ \\mathrm m"},
        {text:"Include the constant drive in a local potential. Its second derivative is positive at the lower position and negative at the higher one. Only the lower position is stable.",math:"U=20(1-\\cos\\theta)-T\\theta,\\qquad U''=20\\cos\\theta"},
        {text:"At 20 N·m the only equilibrium is θ = π/2. The second derivative vanishes there. The net torque 20(1 − sin θ) is positive on both sides, so a disturbance to the right moves farther away. The equilibrium is unstable."},
      ],
      check:"At θ = π/2 with the original 12 N·m drive the net torque is −8 N·m. This lies between the two equilibria and pushes the cam toward the lower angle, consistent with the stability test.",
    },
  ],
  practice:[
    {kind:'number',label:'Input force magnitude',unit:'N',value:75,abs:0.1,
      prompt:'An ideal linkage has one independent coordinate. In a permitted virtual displacement the input force acts along 8.00 mm of travel and a 300 N resisting force opposes 2.00 mm of output travel. All other forces do zero virtual work. What input balances the mechanism?',
      hint:'Use the opposite signs of input and output work. The common scale chosen for virtual travel cancels.',
      slips:[{value:1200,feedback:'The input travels farther. Equal work magnitudes therefore require a smaller input force.'}],
      solution:[
        {text:'Set P(8.00 mm) − 300 N(2.00 mm) equal to zero.'},
        {text:'The required force is 75.0 N. Scaling both virtual displacements by the same factor changes neither the ratio nor the answer.'},
      ],check:'The output force gain is four while the output travel is one quarter of input travel.'},
    {kind:'number',label:'Holding couple, counterclockwise positive',unit:'N·m',value:30,abs:0.1,
      prompt:'A light arm of length 0.500 m makes 60° counterclockwise from horizontal. A 120 N vertical downward load acts at its tip. The base is an ideal fixed-location pivot. Find the signed external couple needed to hold the arm.',
      hint:'The tip height is L sin θ. Its derivative with angle gives vertical travel per radian.',
      slips:[{value:60,feedback:'The full arm length is the lever only when horizontal. Project onto the horizontal direction here.'}],
      solution:[
        {text:'For a small positive rotation the tip rises by L cos θ times the angle increment. The weight then does negative virtual work.'},
        {text:'The balancing couple is 120(0.500) cos 60° = +30 N·m.'},
      ],check:'The horizontal lever is 0.250 m, giving the same result from a direct moment balance.'},
    {kind:'choice',prompt:'A one-coordinate conservative mechanism has both first and second potential derivatives equal to zero at an interior position. What is justified?',
      options:[
        {text:'The equilibrium is necessarily neutral.',feedback:'The potential can still rise or fall through a fourth-power term.'},
        {text:'The position cannot be an equilibrium.',feedback:'The first derivative already gives a stationary potential. The missing information concerns its shape nearby.'},
        {text:'It is an equilibrium of uncertain stability.',feedback:'The first derivative establishes equilibrium here. A higher-order term can still decide the local energy shape.'},
      ],correct:2,hint:'Compare a potential proportional to the fourth power with the negative of that same potential.',
      solution:[
        {text:'Both positive and negative fourth powers have first and second derivatives zero at the origin.'},
        {text:'One has a strict minimum and the other a strict maximum. A finite comparison of nearby energies or a higher derivative distinguishes them.'},
      ],check:'A constant potential over an interval would give another possibility with the same first two derivative values.'},
    {kind:'number',label:'Equilibrium displacement',unit:'mm',value:25,abs:0.05,
      prompt:'A slider moves right by x from a relaxed position. A linkage stretches a spring by 2x. Its stiffness is 800 N/m. An 80 N constant force pulls the slider right. The linkage is ideal and there are no other active forces. Find x at equilibrium.',
      hint:'The spring elongation and its virtual change each carry a factor of two.',
      slips:[{value:50,feedback:'That is the spring elongation at equilibrium. The slider moves half as far.'},{value:100,feedback:'This uses the bare spring stiffness at the slider. Include the linkage ratio in both force and travel.'}],
      solution:[
        {text:'Potential is half the stiffness times (2x)² minus 80x, with x in meters. Differentiating gives 3200x − 80.'},
        {text:'Setting the derivative to zero gives 0.0250 m or 25.0 mm. Positive curvature makes this a stable position.'},
      ],check:'The spring force is 40 N, applied through twice the virtual travel of the 80 N force.'},
  ],
  assignment:{
    title:'Find the energy barrier of a toggle',
    brief:'Two equal, weightless links of length L = 0.400 m join a fixed pin A, knee B and horizontally guided slider C. With A at the origin, B is at (L cos θ, L sin θ) and C at (2L cos θ, 0). A guided spring supplies only a vertical force −ky at B, with k = 1200 N/m. A constant horizontal compressive force P acts left on C. Ignore friction and take −60° < θ < 60°. The straight position is θ = 0.',
    deliverables:[
      'Write total potential as a function of θ without dividing the derivative by sin θ. For P = 180 N, find every interior equilibrium and classify each.',
      'Find the rise in potential from the straight state to the nearest unstable state. Interpret that energy difference for a finite disturbance.',
      'Determine the critical P where the straight-state curvature vanishes. Use the exact potential difference to decide stability at that load. Explain why the slider force can influence stability even though its virtual work vanishes at the straight position.',
    ],
    review:[
      {text:'The leftward constant force contributes +P times the x coordinate. Include the vertical spring energy.',math:String.raw`\begin{aligned}\Pi&=\tfrac12kL^2\sin^2\theta+2PL\cos\theta\\\Pi'&=L\sin\theta(kL\cos\theta-2P)\end{aligned}`},
      {text:'For P = 180 N the straight state has positive curvature L(kL − 2P) = 48 J per radian squared. The other equilibria satisfy cos θ = 0.75, giving ±41.41°. Their curvature is −kL² sin² θ, so both are unstable.'},
      {text:'The spring energy at either unstable branch is 42 J and the load potential falls by 36 J. Starting at the straight state, crossing either unstable position requires at least 6 J of added mechanical energy. With positive inertia and no dissipation, an initial energy increase below 6 J keeps the motion between those positions. At exactly 6 J the available kinetic energy tends to zero on approach. The static calculation gives no crossing time.'},
      {text:'At P = kL/2 = 240 N the curvature at zero vanishes. Subtract the value at zero and simplify. Every nearby nonzero angle lowers the potential, so this straight equilibrium is unstable.',math:String.raw`\Pi(\theta)-\Pi(0)=-\tfrac12 kL^2(1-\cos\theta)^2`},
      {text:'The slider’s first derivative of position is zero at the straight position. Its second derivative at zero is −2L. The load contributes −2PL to the curvature even though the first-order work equation at that position contains no P.'},
    ],
  },
  readings:[
    {title:'University of Illinois, TAM 210/211, virtual work',url:'https://courses.physics.illinois.edu/tam210/sp2018/Lectures/Lect40_post.pdf',lookFor:'Use a single independent variation to express each active force’s virtual work.'},
    {title:'OpenStax University Physics I, 8.4, Potential Energy Diagrams and Stability',url:'https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability',lookFor:'Compare nearby potential values when a derivative test is inconclusive.'},
  ],
} satisfies Week
