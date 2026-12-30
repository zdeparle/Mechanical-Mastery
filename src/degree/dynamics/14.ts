import figures from '../figures/dynamics/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Drive torque and bearing loads through a cycle',
  question:'An indexing drive turns at constant speed. When must the motor absorb power, and when do its bearings see the largest load?',
  goals:['Build an inverse dynamics model of a rotating crank and a translating slotted yoke.','Reconstruct shaft torque, pin force and bearing reaction at every crank angle.','Check instantaneous power and distinguish peak, mean and root-mean-square torque.'],
  needs:['Rigid-body forces and moments','Time differentiation of trigonometric coordinates','Work, power and periodic averages'],
  workshop:'03-04',
  sections:[
    {title:'Specify the joints before writing the equations',steps:[
        {text:'A crank turns in a horizontal plane about a stationary vertical shaft O. Its pin P at radius r slides freely in a straight slot parallel to y. The slot belongs to a yoke that translates along x without rotating. The x coordinate of the slot equals the x coordinate of the pin.'},
        {text:'Take positive crank angle θ counterclockwise from x, angular velocity ω and angular acceleration α. Measure yoke position x from the shaft centerline. Differentiation gives three kinematic records. The y motion of the pin is free sliding relative to the slot.',math:String.raw`\begin{aligned}x&=r\cos\theta\\v&=-r\omega\sin\theta\\a&=-r\omega^2\cos\theta-r\alpha\sin\theta\end{aligned}`},
        {text:'At θ = 0 the yoke has zero velocity even with nonzero crank speed. Its acceleration can be large. This is a poor place to infer pin force by dividing measured power by yoke speed.'},
      ]},
    {title:'Draw the yoke and crank separately',steps:[
        {text:'Let F be the horizontal force of the pin on the yoke, positive rightward. With yoke mass m, centered restoring spring k and viscous damper c, the yoke balance follows. Ideal guides carry the moments required to prevent yoke rotation and exert no force along x.',math:String.raw`F-kx-cv=ma,\qquad F=ma+kx+cv`},
        {text:'On the crank, the pin force is −F along x. Its signed moment about O is +rF sin θ. Assume the entire rotating assembly is balanced with mass center at O, has axial inertia J and has no other in-plane loads besides the shaft reaction. With motor torque T,',math:String.raw`T+rF\sin\theta=J\alpha,\qquad R_x=F,\qquad R_y=0`},
        {text:'Here R is the resultant shaft force on the rotating assembly in the horizontal plane. Dividing it between individual bearings needs their axial locations and the pin load plane. A real slot with clearance can change contact faces or experience impact when F reverses. The ideal model assumes no clearance.'},
      ]},
    {title:'Audit the result through power',steps:[
        {text:'Multiply motor torque by angular velocity and use the yoke velocity identity. Slot sliding dissipates no energy in this model because the contact force is perpendicular to the relative sliding direction.',math:String.raw`T\omega=J\alpha\omega+Fv=\frac{d}{dt}\left(\tfrac12J\omega^2+\tfrac12mv^2+\tfrac12kx^2\right)+cv^2`},
        {text:'A negative Tω means the mechanism returns mechanical power to the drive. A controller must be able to accept or dissipate that return. Over a repeated steady cycle the three stored energies come back to their initial values. Net work then equals the integrated damping loss.'},
        {text:'Peak absolute torque concerns instantaneous capacity. The angle average of torque times 2π gives net work per positive revolution. An unweighted time average gives the same mean torque only when speed is constant or the two averages happen to coincide. Root-mean-square torque over time can inform a heating model if current follows torque and resistance stays approximately constant. Angle samples are uniformly spaced in time only at constant speed.',math:String.raw`T_{\rm rms}=\sqrt{\frac1{\mathcal T}\int_0^{\mathcal T} T^2\,dt}`},
      ]},
    {title:'What does a four-angle torque check miss?',steps:[
      {text:'A balanced crank drives a frictionless slotted yoke at constant positive speed. From the travel axis, the signed pin force on the yoke is F = 60 cos θ − 80 sin θ in newtons. The crank radius is 0.050 m. There are no other shaft loads.'},
      {text:'The force amplitude is 100 N. For motor torque, multiply first and reduce the products with the double-angle identities.',
        math:'T=-0.050F\\sin\\theta=2-2\\cos2\\theta-1.5\\sin2\\theta\\quad(\\mathrm{N\\,m})'},
      {text:'The two oscillating terms are in quadrature. Their combined amplitude is 2.5 N·m. The true range is −0.5 to 4.5 N·m. Checks every 90° from zero see only 0 and 4 N·m.',
        math:'A=\\sqrt{2^2+1.5^2}=2.5\\ \\mathrm{N\\,m}'},
      {text:'Over a turn the oscillation averages to zero. Its square averages to half the squared amplitude. Work is 4π J, while heating at constant resistance and current proportional to torque depends on the mean square.',
        math:'T_{\\rm rms}=\\sqrt{2^2+2.5^2/2}\\approx2.67\\ \\mathrm{N\\,m}'}
    ]},
  ],
  worked:[
    {title:'Separate dead-center force from motor torque',prompt:'A 2 kg yoke with no spring or damping runs at constant crank speed 12 rad/s and radius 0.050 m. Find F, T and the horizontal reaction on the balanced crank at θ = 0 and 45°.',
      steps:[
        {text:'At θ = 0, a = −7.20 m/s². The pin must supply −14.4 N and the shaft reaction on the crank is −14.4 N. The pin force passes through the shaft and T = 0.'},
        {text:'At 45°, the acceleration is −5.091 m/s². The pin force F on the yoke and the shaft force on the crank each equal −10.18 N. On the crank itself the opposing pin force is +10.18 N. The balancing motor torque is −0.050F sin 45° = +0.360 N·m.'},
        {text:'The yoke velocity there is −0.4243 m/s. Pin power Fv = +4.32 W, equal to Tω.'},
      ],check:'Zero torque at dead center does not remove the radial load on the bearing. The 45° position has a smaller force and more torque.'},
    {title:'Allow a nonuniform input speed',prompt:'At θ = 90°, a 0.080 m crank has ω = 5 rad/s and α = +10 rad/s². Its balanced assembly inertia is 0.030 kg·m². The 4 kg yoke has only a 15 N·s/m damper. Compute instantaneous motor torque and mechanical power.',
      steps:[
        {text:'The yoke displacement is zero. Its velocity is −0.40 m/s and its acceleration is −0.80 m/s² from the changing crank speed.'},
        {text:'The pin force is 4(−0.80) + 15(−0.40) = −9.20 N. Motor torque is 0.030(10) − 0.080(−9.20) = 1.036 N·m.'},
        {text:'Motor power is 5.18 W. Rotor energy rises at 1.50 W, yoke energy at 1.28 W and the damper removes 2.40 W.'},
      ],check:'The three rates add to the input. Dropping the rotor inertia would miss the first contribution.'},
    {
      title:"Two cranks can cancel torque or shaking force",
      prompt:"Two balanced cranks at separate stations on one rigid shaft drive identical 2 kg yokes along parallel x guides. Each pin slides in a frictionless slot perpendicular to x, imposing x = r cos θ with r = 0.050 m. The shaft turns steadily at +20 rad/s. The second crank leads the first by a fixed angle δ. Ignore gravity, losses and other loads. Compare δ = 90° and 180° for the peak absolute drive torque and the peak absolute sum of x forces exerted by the bearings on the shaft. Exclude bearing couples from the force comparison.",
      steps:[
        {text:"For one crank the pin supplies the entire accelerating force to the yoke. The yoke pushes back on the shaft. Since the rotating assembly is balanced, the summed bearing reaction on it equals the force delivered to the yoke.",math:"F(\\theta)=-mr\\omega^2\\cos\\theta=-40\\cos\\theta\\quad(\\mathrm N)"},
        {text:"The motor contribution follows by power balance. Multiply the force by the derivative of displacement with respect to angle. The torque repeats twice per revolution.",math:"T(\\theta)=F(\\theta)(-r\\sin\\theta)=\\sin(2\\theta)\\quad(\\mathrm{N\\,m})"},
        {text:"At a quarter-turn separation the torques cancel at every instant. The x forces are a quarter cycle apart. Their resultant has peak magnitude 40√2 N, about 56.6 N.",math:"T_\\Sigma=\\sin2\\theta+\\sin(2\\theta+\\pi)=0,\\qquad F_\\Sigma=-40(\\cos\\theta-\\sin\\theta)"},
        {text:"At half a turn the force terms cancel and the torque terms reinforce. The total torque is 2 sin(2θ) N·m, peaking at 2 N·m in magnitude. Zero net x force can still leave a couple because the cranks occupy separate shaft stations."},
      ],
      check:"At 90° separation the squared yoke speeds sum to (rω)² because sin² θ + cos² θ = 1. Their kinetic energy stays at 1 J, consistent with zero net input power. At 180° the two yokes stop and reach full speed together.",
    },
  ],
  practice:[
    {kind:'number',label:'Pin force on yoke',unit:'N',value:12,abs:0.02,slips:[
        {value:-20,feedback:'This gives the required net force. The spring also acts on the yoke.'},
      ],prompt:'At θ = 0 a 0.10 m crank drives a 2 kg yoke at constant 10 rad/s. A centered spring has k = 320 N/m and the damper velocity is zero. Find the signed pin force on the yoke.',hint:'The spring already pulls left. The pin must make the resultant match the required acceleration.',
      solution:[
        {text:'Use the lesson’s ideal yoke with rightward positive and x = r cos θ. At θ = 0 the yoke is 0.10 m to the right of center, with acceleration −rω² = −10 m/s². The spring supplies −320(0.10) = −32 N.'},
        {text:'The pin must supply +12 N so the net force is −20 N.'},
      ],check:'At k = mω² the spring alone could supply this instantaneous acceleration.'},
    {kind:'number',label:'Motor torque',unit:'N·m',value:-1.2,abs:0.005,slips:[
        {value:1.2,feedback:'This is the pin moment on the crank. The motor must oppose it at steady speed.'},
      ],prompt:'At θ = 30° a pin pushes a yoke with +40 N. The balanced crank has radius 0.060 m and constant angular speed. There are no other applied couples except the motor. Find signed motor torque.',hint:'Reverse the force for the crank free body and balance its moment about the shaft.',
      solution:[
        {text:'Take θ counterclockwise from the rightward horizontal. The pin pushes the yoke right, so the yoke pushes the crank left at height 0.060 sin 30° = 0.030 m.'},
        {text:'Its moment is +1.20 N·m, so the motor must supply −1.20 N·m.'},
      ],check:'With positive rotation the yoke is moving left while the pin pushes it right. The motor receives mechanical power.'},
    {kind:'choice',correct:1,options:[
        {text:'The returned spring energy cancels the damper loss.',feedback:'The spring also absorbs that same energy earlier in each period.'},
        {text:'The stated drive work conflicts with the energy balance.',feedback:'The integral of c times speed squared is positive for sustained motion with positive damping.'},
        {text:'Any constant crank speed implies zero drive work.',feedback:'The drive can supply continuous net energy to a load at constant shaft speed.'},
      ],prompt:'A yoke moves a viscous damper of positive damping against a fixed base. The drive is the only external source of energy. A test reports zero net drive work over a steady turn. The spring and all other stores return to their initial energies. No other losses are modeled. Which conclusion follows?',hint:'Integrate the mechanical power balance over the complete period.',
      solution:[
        {text:'All changes of stored energy integrate to zero over the period.'},
        {text:'The remaining damping loss must equal positive motor work if no other source is present.'},
      ],check:'Comparing the recorded drive work to the integral of c times measured speed squared tests the model.'},
    {kind:'number',label:'Root-mean-square torque',unit:'N·m',value:2.34521,abs:0.005,slips:[
        {value:1,feedback:'This is the mean torque. Oscillating torque contributes to the mean square.'},
      ],prompt:'At constant rotational speed an idealized torque record is T = 1 + 3 sin(2θ) N·m. Find its root-mean-square over one turn.',hint:'Square the entire expression before averaging. The sine averages to zero and its square to one half.',
      solution:[
        {text:'Expand T². Its mean is 1 + 0 + 9/2 = 5.5 in squared torque units.'},
        {text:'Take the square root to obtain 2.345 N·m.'},
      ],check:'The answer exceeds the mean and is below the peak magnitude of 4 N·m.'},
  ],
  assignment:{title:'Review a drive over the entire revolution',brief:'A balanced horizontal crank of radius 0.10 m runs steadily at +10 rad/s. Its frictionless yoke has mass 3 kg, centered spring stiffness 600 N/m and viscous damping 20 N·s/m. The pin runs in a frictionless slot perpendicular to the rigid guide. Measure θ counterclockwise from the positive travel axis so the yoke displacement from the undeflected spring position is x = (0.10 m) cos θ. Take the motor input as a pure couple. Count only the in-plane shaft reaction due to the pin and ignore weight. Compare with a revised steady speed √200 rad/s. For the heating estimate, assume torque is proportional to winding current and resistance stays constant.',
    deliverables:['Derive angle histories of pin force and motor torque. Evaluate both at 0°, 45°, 90° and 135°. Find peak resultant bearing force over the full turn.','Compute extreme, mean and root-mean-square motor torque. Identify a position where the motor absorbs energy. Check work per revolution independently through the damper.','Repeat the peak force and torque calculations at the revised speed. Explain why reducing peak bearing force may increase motor heating demand.'],
    review:[
        {text:'At the original speed F = 30 cos θ − 20 sin θ in N. The four values are 30, 7.071, −20 and −35.36 N. The peak magnitude is √1300 = 36.06 N. Torque at the same positions is 0, −0.50, 2.00 and 2.50 N·m.'},
        {text:'Expand T = −0.10F sin θ using double angles. The oscillating terms combine into a sinusoid of amplitude √(1² + 1.5²) N·m, so the extremes are 1 ± √3.25, or −0.8028 and +2.8028 N·m. The mean torque over a turn is 1.00 N·m. Mean square is 1² + 3.25/2, giving a root-mean-square of 1.620 N·m. At 45° the motor absorbs 5 W.',math:String.raw`T=1-\cos(2\theta)-1.5\sin(2\theta)`},
        {text:'Work per turn is 2π J. Mean speed squared of the yoke is 0.50 m²/s² and the period is 2π/10 s. Multiplying by c and period gives the same loss.'},
        {text:'At √200 rad/s, k = mω² and the inertial and spring force terms cancel. Peak force becomes 28.28 N. Torque is 2.828 sin² θ in N·m with peak 2.828 and root-mean-square 1.732 N·m. Here the revised mean square is 3.000 instead of 2.625 in squared torque units. If current scales with torque and winding resistance remains constant, the predicted winding loss rises by 3/2.625 − 1 ≈ 14.3% even though peak bearing load falls.'},
      ]},
  readings:[
    {title:'MIT 2.003SC, equations for rigid-body rotation',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/finding-equations-of-motion-for-rigid-body-rotation/',lookFor:'Connect the separate body equations through equal and opposite pin forces.'},
    {title:'MIT 16.07, rigid-body work and energy',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec22/',lookFor:'Compare work at the input with changes in energy of the full mechanism.'},
    {title:'MIT 2.003SC, Lagrange equations for linked systems',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/lagrange-equations-continued/',lookFor:'Check how a single crank coordinate can predict the drive equation while suppressing joint reactions.'},
  ],
} satisfies Week
