import figures from '../figures/robotics/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Manipulator dynamics and actuator demand',
  question:'The gripper follows the same path with the same payload. Why does shoulder torque depend on elbow motion even at an instant of zero shoulder acceleration?',
  goals:['Assemble a joint-space inertia matrix from moving masses.','Compute acceleration, velocity coupling and gravity demand with consistent signs.','Check a transmission model against speed, torque and energy flow.'],
  needs:['Kinetic and potential energy','Lagrange equations','Jacobian columns and actuator gearing'],
  workshop:'07-02',
  sections:[
    {title:'Map every moving mass to the joint coordinates',steps:[
        {text:'The kinetic energy of a point mass at position p is one half its mass times the squared speed. Substituting the velocity Jacobian shows how a single mass can couple several joints. The matrix contains a contribution from each moving component.',math:String.raw`T=\tfrac12\dot q^TM(q)\dot q,\qquad M_{\rm point}=mJ_p^TJ_p`},
        {text:'For a rigid link add its center-of-mass translation and rotational energy about the center. Use the angular Jacobian with the inertia tensor in matching coordinates. A gear-referred rotor can contribute a diagonal term under a simple independent-drive approximation.'},
        {text:'For independent coordinates with positive kinetic energy for every nonzero velocity, M is symmetric positive definite. Its off-diagonal terms allow acceleration of one joint to require torque at another. The inertia seen by a motor can vary throughout the path. For a coordinate absent from the kinetic and potential energies except through its rate, the generalized momentum changes at the applied generalized effort. If motion in other coordinates changes the effective inertia, differentiate the entire momentum. Constant speed about that axis need not imply constant angular momentum.'},
      ]},
    {title:'Evaluate a two-link model',steps:[
        {text:'Use a vertical planar arm with massless links a and b, point mass m₁ at the elbow and m₂ at the tip. Positive angles are counterclockwise from horizontal, with q₂ relative to the first link. Let c = cos q₂. The elbow speed is a|q̇₁|. At the tip, the two velocity contributions have signed tangential components a q̇₁ and b(q̇₁ + q̇₂) along directions separated by q₂. In the squared tip speed their cross term is 2ab cos q₂ q̇₁(q̇₁ + q̇₂). Collect coefficients in twice the kinetic energy, remembering that the mixed coefficient equals 2M₁₂.',math:String.raw`\begin{aligned}M_{11}&=(m_1+m_2)a^2+m_2b^2+2m_2ab c\\ M_{12}=M_{21}&=m_2(b^2+ab c)\\M_{22}&=m_2 b^2\end{aligned}`},
        {text:'Lagrange’s equations differentiate momentum and subtract the configuration derivative of kinetic energy. Set d = m₂ab sin q₂. Differentiating the first row of M gives (−2d q̇₂, −d q̇₂). Its product with the rates gives the first velocity term since T is independent of q₁. For the second joint subtract ∂T/∂q₂ = −d q̇₁(q̇₁ + q̇₂) from −d q̇₁q̇₂, leaving d q̇₁².',math:String.raw`h=\begin{bmatrix}-d(2\dot q_1\dot q_2+\dot q_2^2)\\d\dot q_1^2\end{bmatrix}`},
        {text:'Upward position times weight gives potential energy. Differentiate it with respect to each coordinate to obtain the gravity compensation vector gq. Here g is positive gravitational acceleration.',math:String.raw`g_q=g\begin{bmatrix}(m_1+m_2)a\cos q_1+m_2 b\cos(q_1+q_2)\\m_2 b\cos(q_1+q_2)\end{bmatrix}`},
        {text:'Inverse dynamics finds joint torque from known motion. For an additional task wrench exerted by the robot, add the matching transpose-Jacobian term. If torque is given and acceleration is unknown, solve the resulting linear system for acceleration.',math:String.raw`\tau=M(q)\ddot q+h(q,\dot q)+g_q(q)+J^TF_{\rm out}`},
      ]},
    {title:'Check the motor side separately',steps:[
        {text:'For an ideal positive reduction n = motor speed divided by joint speed, motor speed is n times joint speed. The motor torque needed for the joint demand is the joint torque divided by n. If rotor inertia Jᵣ was omitted from the joint model, add Jᵣn times joint acceleration on the motor side.'},
        {text:'Equivalently, refer the rotor through the square of the ratio and add n²Jᵣ to the corresponding joint inertia. Use only one of these routes. Check peak torque at the simultaneous speed and the returning power that the drive must absorb.'},
        {text:'An ideal reducer has motor-to-joint speed ratio 8. At joint speed +2 rad/s and acceleration −5 rad/s² the load alone requires −3 N·m at the joint. The motor rotor has inertia 0.002 kg·m². Computing the motor demand on either side of the transmission gives',math:String.raw`\tau_m=\frac{-3}{8}+0.002(8)(-5)=\frac{-3+8^2(0.002)(-5)}{8}=-0.455\ \mathrm{N\,m}.`},
        {text:'At motor speed +16 rad/s the signed power is −7.28 W. The load contributes −6 W and the rotor kinetic energy is decreasing at 1.28 W. Whether the electrical drive can recover that energy is a separate question.'},
        {text:'Check limiting cases. At rest and zero acceleration the velocity and inertia terms vanish. At a given pose, reversing all velocities leaves the quadratic velocity terms unchanged. Viscous drag, if modeled, would reverse sign.'},
      ]},
  ],
  worked:[
    {title:'Hold a payload in a vertical plane',prompt:'Take a = 0.4 m, b = 0.3 m, m₁ = 2 kg, m₂ = 1 kg and g = 9.81 m/s². Hold q₁ = 0 and q₂ = 90° with no additional tool wrench.',
      steps:[
        {text:'The elbow’s horizontal lever arm is 0.4 m about the base. The tip lies directly above the elbow and has the same base lever arm.'},
        {text:'Shoulder demand is (2 + 1)(9.81)(0.4) = 11.772 N·m.'},
        {text:'The elbow moment of the tip weight is zero at this pose. The arm needs shoulder torque even though mechanical power at rest is zero.'},
      ],check:'The gravity vector gives the same result because cos(q₁ + q₂) vanishes.'},
    {title:'Separate acceleration and speed coupling',prompt:'Use the preceding masses, lengths and pose. Let joint rates be (+2,−1) rad/s and accelerations (−3,+4) rad/s². Neglect rotor inertia and friction.',
      steps:[
        {text:'The mass matrix has rows (0.57,0.09) and (0.09,0.09) kg·m². Its product with acceleration is (−1.35,+0.09) N·m.'},
        {text:'The coupling coefficient is 0.12 kg·m². The velocity-dependent terms are (0.36,0.48) N·m.'},
        {text:'Adding gravity gives (10.782,0.570) N·m. The shoulder needs less than its stationary torque at this instant because the acceleration term is negative.'},
      ],check:'Replacing both rates by their negatives reproduces the same h. Reversing accelerations instead reverses the inertia contribution.'},
    {
      title:"An unpowered elbow that accelerates",
      prompt:"A frictionless arm starts at rest in a horizontal plane. Its massless links are 0.400 and 0.200 m long. Point masses are 1.00 kg at the elbow and 2.00 kg at the tip. Initial relative angles are 0° and +60° measured counterclockwise. Apply +2.00 N·m at the shoulder and zero elbow torque. Find both initial angular accelerations and explain what the unpowered joint does.",
      steps:[
        {text:"At rest the velocity terms vanish. Each point contributes its mass times the product of its transposed velocity Jacobian and that Jacobian. With a and b the link lengths, the off-diagonal entry comes entirely from the tip.",math:"M_{12}=2(b^2+ab\\cos60^\\circ)=0.160\\ \\mathrm{kg\\,m^2}"},
        {text:"The elbow mass adds a² to the first diagonal. The tip adds twice its squared distance from the shoulder and twice b² to the respective diagonals.",math:"\\begin{bmatrix}0.720&0.160\\\\0.160&0.080\\end{bmatrix}\\begin{bmatrix}\\ddot q_1\\\\\\ddot q_2\\end{bmatrix}=\\begin{bmatrix}2\\\\0\\end{bmatrix}"},
        {text:"The second row gives elbow acceleration equal to −2 times shoulder acceleration. Substituting into the first gives +5.00 rad/s² at the shoulder and −10.00 rad/s² at the elbow. The absolute acceleration of the second link is −5.00 rad/s²."},
      ],
      check:"The elbow point accelerates upward at 2.00 m/s² in the plan view. Project that onto the second link’s positive tangent to get +1.00 m/s². Rotation of that link contributes −1.00 m/s² along the same tangent. The tip’s net tangential component vanishes, consistent with zero elbow torque.",
    },
  ],
  practice:[
    {kind:'number',label:'Tip inertia contribution',unit:'kg·m²',value:0.18,abs:0.0002,slips:[
        {value:0.6,feedback:'Inertia uses the square of the radius because kinetic energy uses squared speed.'},
      ],prompt:'A 2 kg point mass lies 0.30 m from the elbow joint. Find its contribution to M₂₂ for a revolute elbow in planar motion.',hint:'Hold the shoulder still and apply unit elbow rate.',
      solution:[
        {text:'At unit elbow rate, tip speed is 0.30 m/s.'},
        {text:'Equate one half of M₂₂ to 0.5(2)(0.30²), obtaining 0.18 kg·m².'},
      ],check:'The elbow contribution remains the same as the two links change their included angle.'},
    {kind:'number',label:'Second coupling torque',unit:'N·m',value:0.6,abs:0.002,slips:[
        {value:0,feedback:'The second joint has zero relative rate, yet its moving base produces a velocity-dependent demand.'},
      ],prompt:'Use m₂ = 1.5 kg, a = 0.50 m, b = 0.20 m and q₂ = 90°. The shoulder turns at +2 rad/s while the elbow angle remains constant. Find h₂ in the two-point-mass model.',hint:'Compute d and multiply by squared shoulder rate.',
      solution:[
        {text:'The coupling coefficient is 1.5(0.50)(0.20) sin 90° = 0.15 kg·m².'},
        {text:'Multiplication by 2² gives +0.60 N·m.'},
      ],check:'The same value occurs at −2 rad/s shoulder speed because rate enters quadratically.'},
    {kind:'choice',correct:1,options:[
        {text:'Add Jᵣn times joint acceleration again.',feedback:'The rotor contribution has already passed through the joint torque calculation.'},
        {text:'Keep the divided torque without an extra rotor term.',feedback:'Dividing the referred term n²Jᵣ by n produces the required motor-side factor nJᵣ.'},
        {text:'Remove inertia terms for the ideal transmission.',feedback:'A lossless transmission still changes kinetic energy when the rotor accelerates.'},
      ],prompt:'A joint model already includes n²Jᵣ in its mass matrix. After inverse dynamics the computed torque is divided by the ideal reduction n. What should be done with rotor acceleration torque?',hint:'Trace the kinetic energy of the rotor through the two coordinate choices.',
      solution:[
        {text:'The motor speed is n times joint speed. Referred kinetic energy therefore contains the square of n.'},
        {text:'The input torque computed from a complete joint model already accounts for that energy change.'},
      ],check:'An independently supplied gearbox inertia should also be checked for its reference shaft and inclusion in the model.'},
    {kind:'number',label:'Motor torque',unit:'N·m',value:0.68,abs:0.002,slips:[
        {value:0.6,feedback:'The transmitted load term omits acceleration of the rotor.'},
      ],prompt:'A joint requires 6 N·m excluding the motor rotor. The ideal reduction is 10 and rotor inertia is 0.0004 kg·m². At joint acceleration +20 rad/s², find total signed motor torque.',hint:'Translate the external torque and motor acceleration separately.',
      solution:[
        {text:'The transmission demands 6/10 = 0.60 N·m at the motor. Rotor acceleration is +200 rad/s².'},
        {text:'The additional 0.0004(200) = 0.08 N·m brings the total to 0.68 N·m.'},
      ],check:'Referring the rotor to the joint adds 0.04 kg·m² or 0.8 N·m of joint torque before division by ten.'},
  ],
  assignment:{title:'Audit an inverse dynamics record',brief:'Use the two-point-mass vertical arm with a = 0.40 m, b = 0.30 m, m₁ = 2 kg, m₂ = 1 kg and g = 9.81 m/s². Add independent rotor contributions of 0.010 kg·m² to each joint diagonal after referral. At q = (0°,90°), rates are (+2,−1) rad/s and accelerations (−3,+4) rad/s². The tool must also exert a horizontal force of +10 N with no applied couple. Ignore friction.',
    deliverables:['Compute the motion-only and full joint demands. Check joint torque magnitudes against 9 and 2 N·m.','Separate the tool power from total joint power and verify the transpose map by computing the endpoint velocity.','Repeat the torque screen with the opposite tool force at the same state. Identify any newly exceeded limit after reversal. Compare both joints by the ratio of torque magnitude to its own limit.'],
    review:[
        {text:'The adjusted diagonals are 0.58 and 0.10 kg·m². The motion-only demands including gravity are 10.752 and 0.610 N·m. The +10 N force adds −3 N·m at both joints, giving 7.752 and −2.390 N·m. Only the elbow exceeds its magnitude limit.'},
        {text:'The joint rates produce tool velocity (−0.30,+0.80) m/s. Tool power is −3 W, equal to (−3)(2) + (−3)(−1). Total joint power is 7.752(2) + (−2.390)(−1) = 17.894 W.'},
        {text:'Reversing tool force adds +3 N·m per joint. The new demands are 13.752 and 3.610 N·m. Both now exceed the selected limits.'},
        {text:'The two joint loads start positive. The negative contribution reduces shoulder demand, then carries elbow torque through zero and beyond its negative limit. With reversed force both positive limits are exceeded. Dividing the demands by the limits gives about 1.53 at the shoulder and 1.81 at the elbow. The elbow still has the larger relative demand. Test signed simultaneous states before assigning a governing joint.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, Lagrangian dynamics',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/chapter-8-1-lagrangian-formulation-of-dynamics-part-1-of-2/',lookFor:'Construct a joint-space model from kinetic and potential energy.'},
    {title:'Northwestern, Modern Robotics, understanding the mass matrix',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/8-1-3-understanding-the-mass-matrix/',lookFor:'Interpret the coupling between accelerations and torques.'},
    {title:'Northwestern, Modern Robotics, Newton–Euler inverse dynamics',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/8-3-newton-euler-inverse-dynamics/',lookFor:'Compare the balance of individual links with a generalized-coordinate derivation.'},
    {title:'Northwestern, Modern Robotics, actuation, gearing and friction',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/8-9-actuation-gearing-and-friction/',lookFor:'Follow reflected inertia through a gear ratio.'},
  ],
} satisfies Week
