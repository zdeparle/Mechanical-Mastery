import figures from '../figures/dynamics/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Spatial rotation and gyroscopic reactions',
  question:'A flywheel spins at constant speed while its support turns. Why can one bearing unload as the other carries more force?',
  goals:['Compute angular momentum from principal inertias and angular velocity components.','Use a rotating derivative to derive the spatial moment equations.','Predict a gyroscopic couple and resolve it into a signed pair of support loads.'],
  needs:['Three-dimensional cross products','Mass moments of inertia','Transport theorem in rotating coordinates'],
  workshop:'07-01',
  onPaper: {
    after:"Take the derivative in the correct frame",
    title:"Which spin axis amplifies a small wobble?",
    ask:"A free rigid instrument has principal mass moments (3, 4, 5) kg·m² in right-handed order. No external moment acts about its center. Start with a steady +12 rad/s spin about axis 2. Use Euler’s equations to find how an infinitesimal disturbance in the other two body rates evolves. Repeat the stability test for spin at the same rate about axis 3. State where the small-disturbance calculation stops being predictive.",
    steps:[
      {text:"Write u = ω₁, w = ω₃ for the two small rates in the first experiment. The change in ω₂ is driven by their product, so keep ω₂ at 12 to first order. Set the two transverse moments to zero.",
        math:"3\\dot u=-12w,\\qquad 5\\dot w=-12u"},
      {text:"Differentiate the first equation and substitute the second. The positive coefficient admits a growing exponential. A generic disturbance includes that component, which grows by a factor of e in about 0.323 s.",
        math:"\\ddot u=9.6u,\\qquad \\lambda_\\pm=\\pm\\sqrt{9.6}\\ \\mathrm{s^{-1}}"},
      {text:"Now hold ω₃ at 12 to first order and let v = ω₂ be small. The inertia differences change one sign. Eliminate v again.",
        math:"3\\dot u=-12v,\\qquad 4\\dot v=24u\\quad\\Rightarrow\\quad\\ddot u=-24u"},
      {text:"About axis 3 the linearized disturbance oscillates at about 4.90 rad/s. The middle-axis result predicts initial instability. Once a transverse rate becomes comparable to the spin, the dropped products matter."},
    ],
    verify:"Torque-free motion conserves rotational energy. With positive principal inertias the exact angular speed stays bounded, so extending the growing exponential indefinitely would contradict the original equations.",
  },
  sections:[
    {title:'Replace one inertia with a linear map',steps:[
        {text:'For a rigid body, the velocity of a particle relative to the mass center G is ω × r, with r measured from G. The particle contributes r × (ω × r) times its mass to angular momentum about G. Use r × (ω × r) = (r·r)ω − (r·ω)r. The expression is linear in ω. Integrating its coefficients over the body gives the inertia tensor, with 1 denoting the identity matrix.',math:String.raw`\mathbf H_G=\mathbf I_G\boldsymbol\omega,\qquad \mathbf I_G=\int\left[(\mathbf r\cdot\mathbf r)\mathbf 1-\mathbf r\mathbf r^{\mathsf T}\right]dm`},
        {text:'The diagonal xx entry is the integral of y² + z² over mass. The xy entry is the negative integral of xy under this matrix convention. The symmetric tensor has an orthogonal basis of principal axes that makes the matrix diagonal.'},
        {text:'In body-fixed principal axes the momentum components are I₁ω₁, I₂ω₂ and I₃ω₃. Unless the active inertias are equal or the body spins about one principal direction, angular momentum and angular velocity need not point the same way.',math:String.raw`K_{\rm rot}=\tfrac12\boldsymbol\omega\cdot\mathbf H_G=\tfrac12\sum_{i=1}^{3}I_i\omega_i^2`},
      ]},
    {title:'Take the derivative in the correct frame',steps:[
        {text:'The applied moment about G equals the inertial derivative of angular momentum. In a body-fixed frame the tensor is constant but the axes turn. Add the transport term to the derivative of the components.',math:String.raw`\mathbf M_G=\mathbf I_G\dot{\boldsymbol\omega}_{\rm body}+\boldsymbol\omega\times(\mathbf I_G\boldsymbol\omega)`},
        {text:'In principal axes the first component takes the following form. Cycle the indices 1, 2, 3 for the other two equations. These are Euler’s equations for a rigid body.',math:String.raw`M_1=I_1\dot\omega_1+(I_3-I_2)\omega_2\omega_3`},
        {text:'A torque-free rigid body has constant inertial momentum, but its components in rotating axes can change. Multiply each component equation by its signed angular velocity component and sum. The cross terms share the factor ω₁ω₂ω₃ and their three inertia differences sum to zero. The remaining power equals the rate of change of spin energy.'},
      ]},
    {title:'Steer a symmetric rotor',steps:[
        {text:'Consider an axisymmetric rotor whose mass center stays fixed. Its unit symmetry axis e remains horizontal while precessing at constant rate Ω around the fixed vertical k. Let spin speed ωₛ be the component along e. Let Iₛ be axial inertia and Iₜ either transverse principal inertia.'},
        {text:'The transverse angular velocity Ωk is perpendicular to the symmetry axis. For steady spin and this horizontal motion the transverse momentum is constant in the inertial frame. The spin momentum changes direction.',math:String.raw`\mathbf H_G=I_s\omega_s\mathbf e+I_t\Omega\mathbf k,\qquad\mathbf M_G=I_s\omega_s\Omega\,\mathbf k\times\mathbf e`},
        {text:'The torque is perpendicular to the angular velocity in this steady case, so it changes the direction of momentum without increasing kinetic energy. A torque on the rotor appears as an opposite couple on its frame. Tilting, nutation or changing rates requires the full vector derivative.'},
      ]},
    {title:'Which support loses contact when the turn reverses?',steps:[
      {text:'An axisymmetric rotor has 4 N·m·s of spin momentum along its horizontal +x shaft. Its center G stays fixed. Two supports at x = −0.10 m and +0.30 m from G push upward along +z. The rotor weighs 120 N. It steers steadily at −2 rad/s about +z.'},
      {text:'The required moment on the rotor points along −y. The left support A contributes a positive y moment and the right support B a negative one. No other couple acts.',
        math:'(-2\\mathbf k)\\times(4\\mathbf i)=-8\\mathbf j\\ \\mathrm{N\\,m}'},
      {text:'Use vertical force balance to close the pair. The unequal lever arms mean that equal reactions would already produce a moment.',
        math:'A+B=120,\\quad0.10A-0.30B=-8,\\quad A=70\\ \\mathrm N,\\quad B=50\\ \\mathrm N'},
      {text:'Now steer in the positive direction. With B just unloaded, A alone gives +12 N·m about y. The limiting rate is +3 rad/s. Beyond it B would need to pull down.'}
    ]},
  ],
  worked:[
    {title:'Multiply by the inertia tensor',prompt:'A rigid body has principal inertias (2, 3, 4) kg·m² and instantaneous body angular velocity components (3, 4, 0) rad/s. Find angular momentum, rotational kinetic energy and torque required for constant body components.',
      steps:[
        {text:'Multiplying the diagonal tensor gives H = (6, 12, 0) kg·m²/s. The component ratios 6/3 and 12/4 differ, so momentum is inclined to angular velocity.'},
        {text:'The kinetic energy is half the dot product, (18 + 48)/2 = 33 J.'},
        {text:'With constant body components the torque is ω × H. Its third component is 3(12) − 4(6) = +12 N·m. The first two components vanish.'},
      ],check:'The torque has zero dot product with angular velocity, consistent with constant rotational energy.'},
    {title:'Steer a rotor through a turn',prompt:'An axisymmetric wheel has spin inertia 0.080 kg·m² and spins at +1800 rpm along +x. Its axis stays horizontal and turns at +0.40 rad/s about +z. Find the torque applied to the wheel at this instant, neglecting any other change of momentum.',
      steps:[
        {text:'The spin speed is 60π rad/s. Axial angular momentum has magnitude 0.080(60π) = 15.08 kg·m²/s.'},
        {text:'The required gyroscopic moment is 0.40(15.08) = 6.032 N·m. Since k × i = j it acts along +y.'},
        {text:'The support experiences the opposite moment along −y. Reversing either spin or turn alone reverses that direction.'},
      ],check:'If the axis remained fixed in the inertial frame while the wheel spun steadily, this particular moment would vanish.'},
    {
      title:"When steering reverses the predicted torque",
      prompt:"An axisymmetric rotor has its center of mass fixed. Its axial inertia is 0.060 kg·m² and its transverse inertia is 0.100 kg·m². A carrier turns steadily at Ω = +10 rad/s about fixed vertical z. The symmetry axis e is fixed in the carrier and currently equals (0.8, 0, 0.6) in right-handed fixed axes. The rotor spins about e at +3 rad/s relative to the carrier. Find the net torque on the rotor about its center. Would retaining just the relative spin momentum give the correct direction?",
      steps:[
        {text:"First include the carrier rotation. It adds 6 rad/s along the symmetry axis as well as an angular velocity perpendicular to that axis. Write k for the upward unit vector.",math:"\\boldsymbol\\omega=10\\mathbf k+3\\mathbf e,\\qquad\\omega_\\parallel=\\boldsymbol\\omega\\cdot\\mathbf e=9\\ \\mathrm{rad/s}"},
        {text:"Apply the transverse inertia to the entire angular velocity vector, then correct the component along e. The component along fixed z in this decomposition is constant.",math:"\\mathbf H=0.100\\boldsymbol\\omega+(0.060-0.100)(9)\\mathbf e=1.00\\mathbf k-0.060\\mathbf e\\quad(\\mathrm{kg\\,m^2/s})"},
        {text:"Only e changes direction. The cross product of k with e points along +y, but its coefficient in the momentum is negative.",math:"\\mathbf M=-0.060(10)\\mathbf k\\times\\mathbf e=(0,-0.480,0)\\ \\mathrm{N\\,m}"},
        {text:"Relative spin alone would give +0.180 times e in angular momentum and +1.44 N·m along y. Here the transverse inertia and rapid steering reverse the required torque."},
      ],
      check:"The axial momentum is 0.060(9) = 0.540 kg·m²/s. Projecting the full momentum onto e gives 1.00(0.6) − 0.060 = 0.540 as required. The torque is perpendicular to the absolute angular velocity, consistent with constant kinetic energy.",
    },
  ],
  practice:[
    {kind:'number',label:'Rotational energy',unit:'J',value:26,abs:0.01,slips:[
        {value:52,feedback:'This is the dot product of angular velocity and momentum. Kinetic energy is half of it.'},
      ],prompt:'The principal inertias about the mass center are (1, 2, 2.5) kg·m². In the same principal-axis order, angular velocity components are (2, 2, 4) rad/s. Compute rotational kinetic energy about the mass center.',hint:'Each squared component carries its own inertia weight.',
      solution:[
        {text:'The contributions to twice the energy are 4, 8 and 40 J.'},
        {text:'Divide their sum by two to obtain 26 J.'},
      ],check:'The result is positive and does not depend on the signs of these principal-axis components.'},
    {kind:'number',label:'First-axis moment',unit:'N·m',value:-12,abs:0.02,slips:[
        {value:0,feedback:'The derivative of the first component is zero in body axes. The basis itself is rotating.'},
      ],prompt:'In body principal axes, I₁ = 2, I₂ = 3 and I₃ = 4 kg·m². The body components ω₂ = −3 and ω₃ = +4 rad/s. The first component has zero time derivative in this frame. Find M₁.',hint:'Compute the first component of ω × H. Keep the order of the two transverse inertias.',
      solution:[
        {text:'The inertial derivative contributes (4 − 3)(−3)(4).'},
        {text:'Thus M₁ = −12 N·m.'},
      ],check:'Equal transverse inertias would eliminate this particular cross term.'},
    {kind:'choice',correct:1,options:[
        {text:'No moment about the center.',feedback:'A vector can change direction while retaining its magnitude.'},
        {text:'A moment perpendicular to the momentum vector.',feedback:'The derivative is the turn-rate vector crossed with angular momentum.'},
        {text:'A moment parallel to angular momentum.',feedback:'A nonzero parallel component changes the magnitude of momentum.'},
      ],prompt:'A rotor’s angular momentum about its stationary center has constant nonzero magnitude and is changing direction at a nonzero rate. What moment is required about the center?',hint:'Differentiate the vector in inertial axes and identify the direction of the change.',
      solution:[
        {text:'Differentiate the constant squared magnitude to get twice H dotted with its derivative equal to zero.'},
        {text:'The derivative is the required external moment, so it is perpendicular to H.'},
      ],check:'This conclusion concerns momentum. In general spatial motion its direction can differ from angular velocity.'},
    {kind:'number',label:'Couple force magnitude',unit:'N',value:120,abs:0.1,slips:[
        {value:60,feedback:'Each force has half the total separation as its arm about the midpoint. Together they supply F times the full separation.'},
      ],prompt:'Two equal and opposite parallel bearing forces, 0.25 m apart perpendicular to their lines of action, must supply a 30 N·m couple. Find the magnitude at each bearing from the couple alone.',hint:'Use the full separation between forces as the couple arm.',
      solution:[
        {text:'The pair moment is F(0.25).'},
        {text:'The required force magnitude is 30/0.25 = 120 N at each bearing.'},
      ],check:'This pair has zero net force. Any supported weight must be included separately.'},
  ],
  assignment:{title:'Resolve steering torque at the bearings',brief:'A 10 kg axisymmetric rotor has its center fixed midway between bearings A and B that are 0.40 m apart along the shaft. The shaft is horizontal, with A at negative x and B at positive x at this instant. Spin inertia is 0.050 kg·m², spin is +300 rad/s about +x, and steady steering is +2 rad/s about the upward +z axis. Gravity is 9.81 m/s². The bearings supply the steering couple through vertical forces. Ignore other couples.',
    deliverables:['Calculate the external steering moment vector required on the rotor and the opposite reaction on the frame.','Find the two vertical bearing forces on the rotor. State whether simple upward-only supports can maintain this motion.','Determine the critical steering speed for first unloading. Predict how reversing the steering direction changes the result.'],
    review:[
        {text:'The spin angular momentum is 15 kg·m²/s along +x. Turning about +z requires +30 N·m about +y on the rotor and −30 N·m on the frame.'},
        {text:'Let A and B also denote upward force components. Vertical equilibrium gives A + B = 98.1 N. The −x offset of A crossed with an upward force gives a +y moment, while the +x offset of B gives a −y moment. Thus 0.20(A − B) = 30 N·m for forces in N. Thus A = 124.05 N and B = −25.95 N.'},
        {text:'The B bearing has to push downward on the rotor. An upward-only support cannot supply this solution. A captured bearing would need a suitable load path in that direction.'},
        {text:'At first unloading the couple equals half the weight times separation, 19.62 N·m. Dividing by 15 gives 1.308 rad/s. Reversing steering swaps A and B at the stated orientation.'},
      ]},
  readings:[
    {title:'MIT 16.07, the inertia tensor',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec26/',lookFor:'Locate the off-diagonal entries and their signs in the inertia matrix.'},
    {title:'MIT 16.07, Euler equations',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec28/',lookFor:'Track the rotating-basis contribution to the body moment equations.'},
    {title:'MIT 16.07, tops and gyroscopes',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec30/',lookFor:'Identify the angular momentum vector whose direction changes under precession.'},
  ],
} satisfies Week
