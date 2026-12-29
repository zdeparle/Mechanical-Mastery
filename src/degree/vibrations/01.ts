import figures from '../figures/vibrations/01'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Build a model about equilibrium',
  question:'A suspended carriage carries a heavy cable drum. Which mass and stiffness actually enter its vibration frequency?',
  goals:['Linearize a restoring force around the loaded equilibrium.','Refer distributed inertia and multiple springs to a single chosen coordinate.','Identify when a one-coordinate vibration model will miss a measurable response.'],
  needs:['Virtual work and mechanical energy','Small-angle kinematics','Linearization of a differentiable function'],
  workshop:'07-02',
  sections:[
    {title:'Find the position about which motion occurs',steps:[
        {text:'Let a vertical spring extend by y, positive downward from its unloaded length. Write its upward restoring force magnitude as R(y). With a constant attached mass m and viscous resistance c, static equilibrium under weight occurs at R(y₀) = mg.'},
        {text:'For small deviations x = y − y₀, expand R(y₀ + x). The constant term cancels gravity. The first derivative supplies a local tangent stiffness k. An additional time-dependent downward load F enters on the right.',math:String.raw`m\ddot x+c\dot x+kx=F(t),\qquad k=R'(y_0)`},
        {text:'For an ideal linear spring, gravity changes the static extension without changing k. For a nonlinear spring the load selects a different operating point and therefore can change the dynamic stiffness. A secant from the unloaded origin can give a different slope.'},
        {text:'For a conservative system a positive second derivative of total potential in the coordinate indicates local restoring stiffness. Gravity can contribute directly to this derivative for a rotating pendulum, even when the attached spring is linear. A zero second derivative leaves stability undecided. For example, potentials proportional to +x⁶ and −x⁶ have the same zero curvature at the origin. One has a strict minimum there and the other a strict maximum. Keep the first nonzero term before drawing a conclusion about restoring motion.'},
      ]},
    {title:'Refer every term to the same motion',steps:[
        {text:'Select one generalized coordinate q. Near equilibrium, each translating component has speed aᵢq̇ and each rotating component angular velocity bⱼq̇. Use the motion ratios at equilibrium. Summing the kinetic energies gives a generalized inertia.',math:String.raw`M=\sum_i m_i a_i^2+\sum_j I_j b_j^2,\qquad K=\tfrac12 M\dot q^2`},
        {text:'Use central rotational inertia when separately including a body’s center translation. For a rigid link about a fixed pivot, using its pivot inertia alone already includes this translation.'},
        {text:'An initially unstrained spring extending by dᵢq contributes kᵢdᵢ² to the stiffness. A viscous damper with that same motion ratio contributes cᵢdᵢ² to damping. With a preloaded linear spring, let s(q) be its extension. Differentiating the potential ½ks² twice gives k(ds/dq)² + ks d²s/dq² at equilibrium. The second term captures a changing motion ratio under preload. It can raise or lower the effective stiffness.'},
        {text:'Let a guide impose spring extension s = 0.030 + 0.5q − 2q², with q and s measured in meters. A constant generalized force balances a 1000 N/m spring at q = 0. Its magnitude is ks times the local motion ratio, or 15 N. Its derivative is zero. The spring contribution at this point is',math:String.raw`k_{\rm eff}=1000[0.5^2+0.030(-4)]=130\ \mathrm{N/m}.`},
        {text:'Freezing the ratio at 0.5 throughout the motion would predict 250 N/m. The preload acts through a decreasing ratio here.'},
        {text:'Changing from length to angle as the coordinate changes the numerical coefficients. It should preserve the natural frequency, provided all inertia and stiffness terms are transformed together.',math:String.raw`\omega_n=\sqrt{\frac{k_{\rm eff}}{M}},\qquad f_n=\frac{\omega_n}{2\pi}`},
      ]},
    {title:'Decide how much of the mechanism moves together',steps:[
        {text:'An effective mass is an energy equivalence for a particular shape of motion. A uniform spring with its base fixed and a linearly varying axial velocity from zero to q̇ contributes one third of its distributed mass. Integrate its strip energies to see why.',math:String.raw`K_s=\frac12\int_0^L\frac{m_s}{L}\left(\frac{s}{L}\dot q\right)^2ds=\frac12\frac{m_s}{3}\dot q^2`},
        {text:'That shape is an approximation for a low-frequency extension. Internal spring waves, shaft torsion or flexible support modes may require independent coordinates. A pair of different peaks in a small-amplitude test may be evidence of more than one participating mode.'},
        {text:'Specify what the model predicts and how to test it. For a carriage, measure the relative movement across the drive and support as well as the absolute carriage displacement. A large relative displacement across an assumed rigid connection would challenge the chosen coordinate.'},
      ]},
  ],
  worked:[
    {title:'Linearize a progressive spring',prompt:'An upward spring force is R(y) = 800y + 200000y³ N with y in meters. A 4 kg mass and a constant external preload together hold it at y₀ = 0.050 m. Find the total constant load and undamped small-motion frequency.',
      steps:[
        {text:'The spring balances 800(0.050) + 200000(0.050)³ = 65 N. This is the combined load, including gravity.'},
        {text:'The tangent stiffness is 800 + 600000(0.050)² = 2300 N/m. The small-motion natural angular frequency is √(2300/4) = 23.98 rad/s or 3.816 Hz.'},
        {text:'The secant stiffness from the unloaded origin is 65/0.050 = 1300 N/m. It would underpredict the local oscillation frequency.'},
      ],check:'Measuring a small additional force and displacement around the loaded position tests the tangent stiffness directly.'},
    {title:'Choose a coordinate for a rocker',prompt:'A bare rocker has pivot inertia 0.18 kg·m² before adding the point mass below. A spring of stiffness 2400 N/m attaches with displacement 0.15θ m for small angle θ. A 2 kg point mass at another station moves 0.30θ m. Ignore gravity in this horizontal assembly and use zero spring preload. Find the undamped frequency first in rocker angle and then in point-mass displacement.',
      steps:[
        {text:'The effective angular inertia is 0.18 + 2(0.30²) = 0.36 kg·m². The restoring stiffness is 2400(0.15²) = 54 N·m/rad.'},
        {text:'The natural angular frequency is √(54/0.36) = 12.25 rad/s.'},
        {text:'Using the mass displacement as coordinate instead gives effective mass 0.36/0.30² = 4 kg and stiffness 54/0.30² = 600 N/m.'},
      ],check:'Both ratios give the same 150 s⁻². The frequency is a physical property of this linearized motion.'},
    {
      title:"When a payload removes the restoring torque",
      prompt:"A 0.500 kg inspection head sits 0.160 m above a frictionless horizontal pivot on a massless arm. A torsion spring is relaxed with the arm upright and supplies 1.00 N·m per radian of rotation. Treat the head as a point mass and take g = 9.81 m/s². Find the small-motion frequency. Will the upright equilibrium remain restoring if a 0.150 kg attachment rides at the same point?",
      steps:[
        {text:"Measure angle θ from upright. A small tilt lowers the head, so gravity assists the tilt while the spring opposes it. The moment of inertia about the pivot is mr².",math:"mr^2\\ddot\\theta=mgr\\sin\\theta-k_\\theta\\theta"},
        {text:"Move the linearized moments to the left. The effective angular stiffness is 0.2152 N·m/rad and the original inertia is 0.0128 kg·m².",math:"f=\\frac{1}{2\\pi}\\sqrt{\\frac{k_\\theta-mgr}{mr^2}}\\approx0.653\\ \\mathrm{Hz}"},
        {text:"The linear restoring term vanishes at a total mass of about 0.637 kg. At 0.650 kg the stiffness becomes −0.02024 N·m/rad. The upright position still balances exactly, but a small displacement grows."},
      ],
      check:"Tilting the arm changes its potential by ½kθ² + mgr(cos θ − 1), with k the torsional stiffness. The quadratic coefficient changes sign at the same mass. At exact cancellation the higher-order terms matter.",
    },
  ],
  practice:[
    {kind:'number',label:'Tangent stiffness',unit:'N/m',value:1600,abs:1,slips:[
        {value:1200,feedback:'This is the secant stiffness R/y. The cubic term contributes three times as much to the tangent.'},
      ],prompt:'A restoring force magnitude is R(y) = 1000y + 50000y³ N with y in meters. Find the local stiffness at an equilibrium extension of √0.004 m.',hint:'Differentiate the force with respect to extension before inserting the operating point.',
      solution:[
        {text:'The derivative is 1000 + 150000y² in N/m.'},
        {text:'At the given operating point this is 1000 + 600 = 1600 N/m.'},
      ],check:'At zero extension the tangent would fall to 1000 N/m.'},
    {kind:'number',label:'Effective spring mass',unit:'kg',value:0.4,abs:0.001,slips:[
        {value:0.6,feedback:'Averaging velocity itself gives one half. Energy involves velocity squared.'},
      ],prompt:'A uniform 1.20 kg spring has an assumed axial velocity varying linearly from zero at its fixed end to the generalized speed at its moving end. Find its contribution to effective translating mass.',hint:'Average the square of the normalized velocity along the spring.',
      solution:[
        {text:'The mean of u² over 0 ≤ u ≤ 1 is one third.'},
        {text:'Multiplying by 1.20 kg gives 0.400 kg.'},
      ],check:'This term would change if the assumed shape of motion changed.'},
    {kind:'choice',correct:1,options:[
        {text:'Gravity adds stiffness and raises the natural frequency.',feedback:'The static deflection changes. A constant weight adds no slope to the force law of the vertical linear spring.'},
        {text:'Equilibrium shifts with no natural frequency change.',feedback:'The constant gravity force cancels when the equilibrium equation is subtracted.'},
        {text:'Both displacement and acceleration vanish for any initial offset.',feedback:'An imposed offset still creates a restoring force about the new equilibrium.'},
      ],prompt:'A horizontal ideal spring–mass pair is mounted vertically. The spring is linear, the mass is unchanged and the motion remains axial about the new equilibrium. Which property changes?',hint:'Write the vertical motion in terms of displacement from the loaded equilibrium.',
      solution:[
        {text:'The static extension changes by mg/k.'},
        {text:'Writing y = y₀ + x cancels the constant force. The dynamic equation has unchanged m and k.'},
      ],check:'A progressive spring could change tangent stiffness when the equilibrium shifts.'},
    {kind:'number',unitWords:'v1',label:'Undamped natural frequency',unit:'Hz',value:5.03292,abs:0.003,slips:[
        {value:31.6228,feedback:'This is the angular frequency in radians per second. Divide it by 2π to get hertz.'},
      ],prompt:'A fixture has effective mass 12 kg and tangent stiffness 12 kN/m in the observed coordinate. Find the small-motion natural frequency in cycles per second.',hint:'Convert stiffness to N/m and first recover an angular frequency.',
      solution:[
        {text:'The angular frequency is √(12000/12) = 31.623 rad/s.'},
        {text:'The corresponding cyclic frequency is 5.033 Hz.'},
      ],check:'The predicted period is about 0.199 s, the reciprocal of the cyclic frequency.'},
  ],
  assignment:{title:'Model a cable-driven carriage',brief:'A horizontal 6 kg carriage is coupled to a drum of radius 0.10 m and inertia 0.030 kg·m² by a taut, massless, inextensible cable loop. The loop stays in tension without slip during reversals, and its preload is balanced at equilibrium. A spring of stiffness 3200 N/m and mass 1.50 kg stretches directly with the carriage. A second massless spring of stiffness 800 N/m stretches twice as far through an ideal lever. Both are initially unloaded at equilibrium. Treat the heavy spring velocity as linear along its length and neglect damping.',
    deliverables:['Build the model in carriage displacement. Calculate the undamped frequency with all inertias included.','Rebuild it in drum angle and compare frequencies. Quantify the bias if both drum and spring masses are ignored.','Propose an observation to test the model at higher excitation frequency and name a missing coordinate if the prediction fails.'],
    review:[
        {text:'The drum contributes 0.030/0.10² = 3.0 kg and the heavy spring contributes 0.50 kg. Effective mass is 9.50 kg. The springs contribute 3200 + 800(2²) = 6400 N/m. The frequency is about 4.131 Hz.'},
        {text:'In drum angle the inertia is 0.095 kg·m² and the stiffness 64 N·m/rad. The ratio is unchanged. With 6 kg alone the predicted frequency rises to 5.198 Hz, about 25.8% high.'},
        {text:'Measure both drum angle and carriage displacement. If the ratio departs from 0.10 m/rad at higher frequency, cable extension or slip deserves investigation. A cable compliance with separate drum and carriage coordinates is one possible revision.'},
      ]},
  readings:[
    {title:'MIT 2.003J, generalized coordinates and forces',url:'https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/resources/lec13/',lookFor:'Build the kinetic energy after selecting an independent coordinate.'},
    {title:'MIT 2.003J, energy and equilibrium',url:'https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/resources/lec17/',lookFor:'Check how the second derivative of potential changes with a new equilibrium.'},
    {title:'Duke CEE 541, linear oscillators',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/SimpleOscillators.pdf',lookFor:'Distinguish the static offset of a linear oscillator from its dynamic response.'},
  ],
} satisfies Week
