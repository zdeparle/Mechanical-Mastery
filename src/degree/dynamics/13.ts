import figures from '../figures/dynamics/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Generalized coordinates and small motions',
  question:'A mechanism has several moving bodies but only one independent motion. Can one equation predict its natural frequency?',
  goals:['Choose a generalized coordinate satisfying ideal geometric constraints.','Use virtual work to convert applied forces into a generalized force.','Form a Lagrange equation and linearize it about a specified equilibrium.'],
  needs:['Partial derivatives and chain rule','Rigid-body kinetic energy','Small perturbations of an ordinary differential equation'],
  workshop:'07-02',
  sections:[
    {title:'Describe admissible motion first',steps:[
        {text:'Suppose a mechanism has one independent coordinate q after fixed geometric constraints are imposed. Write every position and angle in terms of q. Its unit can be length or angle. Differentiating these relations gives the velocities used in kinetic energy.'},
        {text:'For a small admissible displacement δq at a fixed time, each applied force does virtual work through the displacement of its own point. A couple does virtual work through the corresponding rotation. The coefficient of δq is the generalized force Q.',math:String.raw`Q=\sum_j\mathbf F_j\cdot\frac{\partial\mathbf r_j}{\partial q}+\sum_k M_k\frac{\partial\theta_k}{\partial q}`},
        {text:'If q is a length, Q has units of force. If q is an angle, Q has units of moment. Ideal constraint reactions whose combined virtual work vanishes drop out. This is useful for predicting motion. Recovering the reactions afterward still requires free bodies.'},
      ]},
    {title:'Let the kinetic energy include every moving body',steps:[
        {text:'Use L = K − V with kinetic energy K and potential V. For independent coordinates and ideal constraints, Lagrange’s equation gives one scalar relation per coordinate. Keep only applied forces absent from V on the right side.',math:String.raw`\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}=Q_i^{\rm other}`},
        {text:'For one coordinate with time-independent geometry, kinetic energy often has the form K = M(q)q̇²/2. The coefficient is the effective inertia in that coordinate. The derivative of the generalized momentum Mq̇ contains a full inertia-gradient term. Subtracting the partial derivative of K leaves half of it.',math:String.raw`M(q)\ddot q+\tfrac12 M'(q)\dot q^2+V'(q)=Q^{\rm other}`},
        {text:'A viscous damper acting through extension x(q) exerts force −cẋ. Its generalized force is −c[x′(q)]²q̇. A motion ratio appears twice, once in velocity and once in virtual work.'},
      ]},
    {title:'Test an equilibrium before linearizing',steps:[
        {text:'With no nonconservative forcing at rest, a candidate equilibrium q₀ satisfies V′(q₀) = 0. A constant applied generalized load can be included by adding −Q₀q to the potential. Use the perturbed coordinate η = q − q₀.'},
        {text:'Keep only first-order terms in displacement, velocity and acceleration about rest. The squared-speed term vanishes to this order, and the inertia can be evaluated at q₀.',math:String.raw`M(q_0)\ddot\eta+c_{\rm eff}\dot\eta+V''(q_0)\eta=0`},
        {text:'For positive inertia and no damping, a positive second derivative gives angular frequency √(V″/M). A negative value signals local instability. A zero value leaves the linear stiffness test inconclusive. Nonlinear terms and other constraints then matter.'},
      ]},
    {title:'Will the centering spring hold a carriage on a crest?',steps:[
      {text:'A 2 kg point carriage stays captured on a frictionless guide. Near the crest the height is y = 0.80 − x²/(2R) in meters, with R = 0.50 m. A horizontal spring mechanism applies −kx with k = 58 N/m. Take g = 10 m/s² and use horizontal travel x as the coordinate.'},
      {text:'At the crest both the spring force and the slope vanish. A displacement stretches the spring but lowers the mass. Keep both contributions to the potential.',
        math:'V(x)-V(0)=\\tfrac12 kx^2-\\frac{mg}{2R}x^2'},
      {text:'The effective stiffness is 58 − 40 = 18 N/m. Vertical speed is −xẋ/R, so the effective mass at the crest is just 2 kg. The extra vertical kinetic energy is higher order for small motions about rest.',
        math:'K=\\tfrac12m(1+x^2/R^2)\\dot x^2,\\qquad \\omega_n=\\sqrt{18/2}=3\\ \\mathrm{rad/s}'},
      {text:'A spring softer than 40 N/m lets the carriage roll away from center. At exactly 40 N/m this parabolic model gives no restoring force along the guide.'}
    ]},
  ],
  worked:[
    {title:'Refer a translating load to a pulley angle',prompt:'A horizontal carriage of mass 6 kg is driven by a no-slip drum of radius 0.10 m with inertia 0.040 kg·m². A horizontal spring of stiffness 500 N/m acts on the carriage. Use drum angle measured from the unloaded equilibrium. Find the undamped natural frequency.',
      steps:[
        {text:'The carriage displacement is x = rθ. Kinetic energy is half of (I + mr²) times θ̇². The combined rotational inertia is 0.100 kg·m².'},
        {text:'Spring energy is k(rθ)²/2. Its effective torsional stiffness is kr² = 5.00 N·m/rad. Lagrange’s equation gives 0.100θ̈ + 5.00θ = 0.'},
        {text:'The natural angular frequency is √50 = 7.071 rad/s, or 1.125 Hz.'},
      ],check:'Using x instead gives a translating inertia of m + I/r² = 10 kg. Dividing 500 N/m by that mass gives the same squared frequency.'},
    {title:'Check a position-dependent inertia',prompt:'A point slider of mass m follows the fixed frictionless guide y = ax² in a horizontal plane. Use x as the only coordinate. The guide reaction is the only in-plane force. Derive the equation of motion.',
      steps:[
        {text:'The velocity components are ẋ and 2axẋ. The effective mass is m(1 + 4a²x²). It grows away from the vertex.'},
        {text:'With no potential variation, Lagrange’s equation reduces to the following after division by m.',math:String.raw`(1+4a^2x^2)\ddot x+4a^2x\dot x^2=0`},
        {text:'At x positive with nonzero x velocity the x acceleration is negative, even though the total speed remains constant.'},
      ],check:'Multiply the equation by m ẋ. The result is exactly the time derivative of kinetic energy, which vanishes for the ideal stationary guide.'},
    {
      title:"Where can a bead stay still on a turning hoop?",
      prompt:"A bead slides without friction on a circular hoop of radius 0.50 m. A drive maintains the hoop in a vertical plane rotating uniformly at 5 rad/s about its vertical diameter. Gravity is 10 m/s². Use the signed angle θ along the hoop from its lowest point. Is the bottom stable? Find the two equilibria away from the vertical axis and the angular frequency of small oscillations around either one.",
      steps:[
        {text:"The bead moves along the hoop and around the vertical axis. These two velocity components are perpendicular. The radius of the circular sweep about the vertical axis has magnitude R|sin θ|.",math:"T=\\tfrac12 mR^2(\\dot\\theta^2+\\Omega^2\\sin^2\\theta),\\qquad V=mgR(1-\\cos\\theta)"},
        {text:"Use θ as the independent coordinate and Ω as a prescribed constant. The θ dependence of kinetic energy contributes a term even if the bead is stationary relative to the hoop.",math:"\\ddot\\theta+\\underbrace{(g/R-\\Omega^2\\cos\\theta)\\sin\\theta}_{f(\\theta)}=0"},
        {text:"At the bottom the slope of f is 20 − 25 = −5 s⁻². A small displacement grows. Off the axis the bracket vanishes, giving two positions symmetric about the vertical.",math:"\\cos\\theta_0=\\frac{g}{R\\Omega^2}=0.80,\\qquad \\theta_0\\approx\\pm36.87^\\circ"},
        {text:"At either position the bracket vanishes. Its derivative, multiplied by sin θ, gives a positive slope for f. Both positions are stable in the small-motion model.",math:"\\omega_n^2=f'(\\theta_0)=\\Omega^2\\sin^2\\theta_0=9\\ \\mathrm{s^{-2}},\\quad \\omega_n=3\\ \\mathrm{rad/s}"},
      ],
      check:"At the threshold Ω = √(g/R) the two off-axis solutions merge at the bottom and the linear frequency falls to zero. With the drive stopped the same equation reduces to the ordinary pendulum equation.",
    },
  ],
  practice:[
    {kind:'number',label:'Generalized torque',unit:'N·m',value:-6,abs:0.01,slips:[
        {value:6,feedback:'Increasing θ decreases x at this configuration. The applied force opposes that virtual displacement.'},
      ],prompt:'The horizontal position of a force application point is x = 0.10 cos θ in meters. A constant +120 N horizontal force acts there. At θ = 30° find the generalized torque along increasing θ.',hint:'Differentiate x with respect to θ in radians before evaluating the angle.',
      solution:[
        {text:'The derivative dx/dθ is −0.10 sin θ = −0.050 m/rad.'},
        {text:'Multiplying by the horizontal force gives −6.00 N·m.'},
      ],check:'At θ = 0 the same force gives zero first-order virtual work for a small rotation.'},
    {kind:'number',label:'Effective mass',unit:'kg',value:12,abs:0.005,slips:[
        {value:6,feedback:'Multiplying mass by the velocity ratio once misses the second factor from kinetic energy.'},
      ],prompt:'A 3 kg carriage moves at twice the speed of the generalized length coordinate q. Neglect other inertia. Find its contribution to the coefficient of q̇²/2 in kinetic energy.',hint:'The velocity ratio enters the energy squared.',
      solution:[
        {text:'The carriage energy is 0.5(3)(2q̇)².'},
        {text:'The coefficient multiplying q̇²/2 is 12 kg.'},
      ],check:'A reflected force would use one factor of the motion ratio. Inertia uses two.'},
    {kind:'choice',correct:2,options:[
        {text:'Stable harmonic motion follows.',feedback:'There is no positive linear restoring coefficient in the data.'},
        {text:'Instability follows.',feedback:'A positive fourth-power potential still has a minimum despite zero quadratic stiffness.'},
        {text:'Stability is undecided.',feedback:'Higher-order terms can make the stationary point a minimum, maximum or neither.'},
      ],prompt:'At a stationary configuration a smooth potential has V′ = 0 and V″ = 0. Which stability conclusion follows from these two values alone?',hint:'Compare what would happen for a potential proportional to the fourth power with either sign.',
      solution:[
        {text:'Both +η⁴ and −η⁴ have zero first and second derivatives at zero.'},
        {text:'They have opposite local stability behavior for a positive-inertia conservative system. Higher derivatives or the potential itself must be examined.'},
      ],check:'A zero linearized frequency cannot be interpreted as a finite harmonic period.'},
    {kind:'number',label:'Angular frequency',unit:'rad/s',value:6,abs:0.005,slips:[
        {value:36,feedback:'This is the stiffness-to-inertia ratio. Take its positive square root for angular frequency.'},
      ],prompt:'A rotational coordinate has kinetic energy 0.25θ̇² J and small-angle potential 9θ² J. Angles are in radians. Find the undamped natural angular frequency.',hint:'Read the coefficients after putting both energies in one-half times coefficient times variable squared form.',
      solution:[
        {text:'Inertia is 0.50 kg·m² and stiffness is 18 N·m/rad.'},
        {text:'The square root of 18/0.50 is 6.00 rad/s.'},
      ],check:'The corresponding cyclic frequency is about 0.955 Hz.'},
  ],
  assignment:{title:'Tune a suspended test arm',brief:'A uniform 3.0 kg slender rod of length 0.90 m hangs from an ideal fixed end pivot. A spring mechanism applies horizontal force −kx at a material point 0.60 m along the rod from the pivot, with x the horizontal displacement of that point. Assume the mechanism follows the point continuously through both upright and hanging configurations. Use k = 30 N/m, g = 9.81 m/s² and angle θ from the downward vertical, positive toward the right. Neglect damping and the linkage mass.',
    deliverables:['Write the kinetic and potential energies and derive the nonlinear equation of motion.','Linearize around the downward equilibrium. Find the natural frequency in Hz and compare it with the spring removed.','Repeat the local stability test around the upward vertical position. Determine the spring stiffness threshold for positive linear restoring stiffness there.'],
    review:[
        {text:'The pivot inertia is mL²/3 = 0.81 kg·m². The kinetic energy is 0.405θ̇² J for θ̇ in rad/s. The gravitational energy measured from the low position is mg(L/2)(1 − cos θ). The spring energy is k(0.60 sin θ)²/2.',math:String.raw`0.81\ddot\theta+13.2435\sin\theta+10.8\sin\theta\cos\theta=0`},
        {text:'At θ = 0 the two stiffnesses add to 24.0435 N·m/rad. The frequency is √(24.0435/0.81)/(2π) = 0.867 Hz. Removing the spring gives about 0.644 Hz.'},
        {text:'At θ = π the gravitational stiffness changes sign and the spring stiffness stays positive. The total becomes −2.4435 N·m/rad, making the upward position unstable in this model.'},
        {text:'Positive linear stiffness there requires k(0.60²) greater than 13.2435, or k greater than 36.7875 N/m. At equality the linear test is inconclusive. For this mechanism the full potential gives more information. Relative to the upright value, the energy change then equals −(13.2435/2)(1 + cos θ)² J. It is negative on either side of the upright position, so at equality this equilibrium is unstable.'},
      ]},
  readings:[
    {title:'MIT 16.07, energy methods and Lagrange equations',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec20/',lookFor:'Trace the total time derivative and the partial coordinate derivative separately.'},
    {title:'MIT 2.003SC, Lagrange equations',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/lagrange-equations/',lookFor:'Work through generalized force and energy expressions using the same independent coordinate.'},
    {title:'MIT 16.07, pendulums',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec24/',lookFor:'Compare small-angle motion with the exact restoring term of a physical pendulum.'},
  ],
} satisfies Week
