import figures from '../figures/dynamics/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Polar motion and central forces',
  question:'A slider moves outward along a rotating arm. What tangential force keeps the arm speed fixed?',
  goals:['Differentiate polar unit vectors and distinguish angular speed from transverse speed.','Compute the radial and transverse reactions needed for a prescribed motion.','Use angular momentum and effective potential to analyze motion with no applied moment about the pole.'],
  needs:['Chain rule and vector derivatives','Moments about a fixed point','Work by a position-dependent force'],
  workshop:'07-01',
  onPaper: {
    after:"Check the transverse force by angular momentum",
    title:"When does the paid-out cord go slack?",
    ask:"A 0.50 kg puck moves on a smooth horizontal table. A light, inextensible cord runs through a fixed eye at the origin to a reel. From t = 0 the available length above the table is L = 0.50 + 0.50t² m, with t in seconds. Initially the cord is taut, radial speed is zero and angular speed is +4 rad/s. The cord can only pull. Find the first loss of tension and prove whether the subsequent free path fits within the paid-out length.",
    steps:[
      {text:"The tension has no moment about the eye. Keep angular momentum per unit mass constant, even though the moving reel can exchange energy.",
        math:"h=r^2\\dot\\theta=(0.50)^2(4)=1\\ \\mathrm{m^2/s}"},
      {text:"While taut, r = L and the radial coordinate accelerates outward at 1 m/s². Resolve the net radial force with outward positive.",
        math:"-T=m(\\ddot r-h^2/r^3)\\quad\\Rightarrow\\quad T=0.50(1/r^3-1)\\ \\mathrm N"},
      {text:"With r in meters the tension starts at 3.5 N and reaches zero at r = 1 m, t = 1 s. Continuing the taut calculation would require compression. At release the radial and transverse speeds are each 1 m/s."},
      {text:"Freeze Cartesian axes along those release directions. In the next τ seconds the free puck reaches (1 + τ, τ) m. Compare squared distances in square meters.",
        math:"\\big[L(1+\\tau)\\big]^2-\\big[(1+\\tau)^2+\\tau^2\\big]=\\tau^3+\\tfrac14\\tau^4>0\\quad(\\tau>0)"},
    ],
    verify:"At t = 2 s the available cord measures 2.5 m and the free puck is √5 m from the eye. Its velocity remains (1, 1) m/s in the frozen frame. The cross product gives angular momentum per unit mass of 2(1) − 1(1) = 1 m²/s.",
  },
  sections:[
    {title:'Differentiate the directions as well as the components',steps:[
        {text:'Choose a fixed pole O in an inertial plane. Let r be distance from O and θ increase counterclockwise in radians. The radial unit vector points outward. The transverse vector points 90° counterclockwise from it. Their Cartesian forms give the derivatives below.',math:String.raw`\mathbf e_r=(\cos\theta,\sin\theta),\quad \dot{\mathbf e}_r=\dot\theta\,\mathbf e_\theta,\qquad\dot{\mathbf e}_\theta=-\dot\theta\,\mathbf e_r`},
        {text:'Differentiate the position r times the radial unit vector. The radial component of velocity tracks how quickly the radius changes. The signed transverse component is r times angular velocity. Whenever ṙ = 0 the radial component vanishes. This can occur instantaneously at a turning radius on a noncircular orbit as well as throughout circular motion about the pole.',math:String.raw`\mathbf v=\dot r\,\mathbf e_r+r\dot\theta\,\mathbf e_\theta`},
        {text:'Differentiating again produces two copies of the same cross term. One comes from turning the direction of radial motion and one from changing the radius in the transverse speed.',math:String.raw`a_r=\ddot r-r\dot\theta^2,\qquad a_\theta=r\ddot\theta+2\dot r\dot\theta`},
        {text:'The radial coordinate acceleration can vanish while radial acceleration is large and negative. A measured distance history by itself misses this turning contribution.'},
      ]},
    {title:'Check the transverse force by angular momentum',steps:[
        {text:'Take moments about the fixed pole. A radial force has no moment arm and a transverse force has arm r. The derivative of angular momentum gives exactly the same cross term as the polar acceleration.',math:String.raw`H_O=mr^2\dot\theta,\qquad \sum M_O=r\sum F_\theta=\frac{d}{dt}(mr^2\dot\theta)`},
        {text:'A smooth radial slot supplies a force across the slot. If it turns at a fixed rate while the slider moves outward, that force increases angular momentum. A central cable has no such moment about its eye.'},
        {text:'With no external moment about O, angular momentum is constant. Halving the radius multiplies angular speed by four and transverse speed by two. The instantaneous power of a radial force is Fᵣṙ. Even with zero moment about O it can exchange kinetic energy as r changes.'},
      ]},
    {title:'Reduce a conservative central-force problem to one coordinate',steps:[
        {text:'For a central force with potential V(r), the radial force is −dV/dr. Eliminate angular speed using the constant angular momentum H. The total energy becomes a radial kinetic term and an effective potential.',math:String.raw`E=\tfrac12m\dot r^2+V_{\rm eff}(r),\qquad V_{\rm eff}=V(r)+\frac{H^2}{2mr^2}`},
        {text:'Radii where E equals the effective potential have zero radial speed. A circular trajectory also requires the first derivative of the effective potential to vanish. A strict local minimum with positive second derivative supports small stable radial oscillations at fixed H.'},
        {text:'Do not apply this conservation form through a powered actuator that prescribes r independently of a time-invariant potential. The angular momentum condition may still hold. The actuator can exchange energy even with zero torque about O.'},
      ]},
    {title:'Which zero of radial speed sets the guard radius?',steps:[
      {text:'A 1 kg puck on a level air table feels only a constant 3 N pull toward a fixed eye. It starts 1 m from the eye moving perpendicular to the radius at 2 m/s. Is a circular guard at 1.25 m clear of the motion?'},
      {text:'Use U = 3r in SI with zero at the eye. Angular momentum about the eye is 2 kg·m²/s and total energy is 5 J. At a turning radius the puck still moves sideways.',
        math:'5=3x+\\frac{2}{x^2},\\qquad x=\\frac r{1\\ \\mathrm m}'},
      {text:'The launch radius is already a root. Factor it out and keep the other positive root.',
        math:'(x-1)(3x^2-2x-2)=0,\\qquad x_2=\\frac{1+\\sqrt7}{3}\\approx1.215'},
      {text:'At launch the inward pull is 1 N short of the 4 N required for a circle, so the radius increases first. The outer turning point leaves about 35 mm clearance for a point puck.'}
    ]},
  ],
  worked:[
    {title:'Size the cross-slot force',prompt:'A 0.40 kg slider moves outward at constant 0.25 m/s in a horizontal radial slot turning at a constant +8 rad/s. At r = 0.30 m find the in-plane forces required along and across the slot. Ignore friction.',
      steps:[
        {text:'The radial coordinate rate and angular rate are constant. Thus the radial acceleration is −0.30(8²) = −19.2 m/s² and the transverse acceleration is 2(0.25)(8) = +4.0 m/s².'},
        {text:'A separate actuator must supply 7.68 N inward. The slot wall supplies +1.60 N in the transverse direction.'},
        {text:'The wall force produces +0.480 N·m about O. The rotating drive must account for the opposite torque on the arm from the slider.'},
      ],check:'The transverse force supplies 1.60(2.40) = 3.84 W while the inward actuator absorbs 1.92 W. The 1.92 W net equals the kinetic energy rate.'},
    {title:'Find a circular orbit around an ideal attractor',prompt:'A particle experiences inward force of magnitude mμ/r². Show how to find a circular orbit and assess its radial stability for nonzero angular momentum H.',
      steps:[
        {text:'Choose potential −mμ/r. Differentiate the effective potential and set the derivative to zero.',math:String.raw`\frac{m\mu}{r^2}-\frac{H^2}{mr^3}=0,\qquad r_c=\frac{H^2}{m^2\mu}`},
        {text:'Using |H| = mr times transverse speed gives the circular speed √(μ/r) for either direction of revolution. At the circular radius the second derivative of effective potential reduces to mμ/r³, which is positive.'},
        {text:'A small radial displacement at unchanged angular momentum encounters a restoring tendency. This conclusion uses the specified central field alone.'},
      ],check:'Directly balancing the inward force with mv²/r gives the same circular speed.'},
    {
      title:"What a ranging head sees during a straight pass",
      prompt:"A slider coasts with constant velocity on a level straight rail. A stationary optical head tracks it in polar coordinates in the rail plane. At one instant the range is 5 m, the range rate is −3 m/s and the bearing increases at 0.80 rad/s. Find the instantaneous range acceleration and angular acceleration. When and how close will the slider pass the head if the rail continues?",
      steps:[
        {text:"The transverse velocity is +4 m/s. Although the slider has zero vector acceleration, the radial and transverse directions turn. Equate both acceleration components to zero.",math:"\\ddot r-r\\dot\\theta^2=0,\\qquad r\\ddot\\theta+2\\dot r\\dot\\theta=0"},
        {text:"The range is still decreasing. Its positive acceleration means the approach rate is shrinking. The bearing rate increases as the range falls.",math:"\\ddot r=3.20\\ \\mathrm{m/s^2},\\qquad\\ddot\\theta=-2(-3)(0.80)/5=0.96\\ \\mathrm{rad/s^2}"},
        {text:"Freeze the current radial and transverse directions as Cartesian axes. With t measured from this reading the slider follows (5 − 3t, 4t) in meters. Minimize the squared distance.",math:"r^2=(5-3t)^2+16t^2=25(t-0.60)^2+16"},
        {text:"Closest approach occurs 0.60 s later at a range of 4.00 m. Extrapolating with the initial range acceleration as a constant would miss that time."},
      ],
      check:"The angular momentum per unit mass about the head stays at r² times the bearing rate, initially 20 m²/s. At closest approach the full speed of 5 m/s is transverse. Dividing 20 by 5 recovers the 4 m clearance.",
    },
  ],
  practice:[
    {kind:'number',label:'Radial acceleration',unit:'m/s²',value:-15,abs:0.01,slips:[
        {value:3,feedback:'This is the radial coordinate acceleration. The radial basis also turns.'},
      ],prompt:'A particle has radius 0.50 m, angular velocity −6 rad/s and radial coordinate acceleration +3.0 m/s². Find its signed outward acceleration component.',hint:'The direction of turning changes the sign of angular velocity but leaves its square unchanged.',
      solution:[
        {text:'The turning contribution is −0.50(−6)² = −18 m/s².'},
        {text:'Adding the outward coordinate acceleration gives −15 m/s².'},
      ],check:'Reversing the angular velocity alone would preserve this radial component.'},
    {kind:'number',label:'Transverse acceleration',unit:'m/s²',value:0.6,abs:0.001,slips:[
        {value:1.8,feedback:'The slider is moving inward. Include both contributions from the changing radius and rotating radial direction.'},
      ],prompt:'At one instant r = 0.40 m, radial velocity is −0.20 m/s, angular velocity is +3 rad/s and angular acceleration is +4.5 rad/s². Find the transverse acceleration along increasing angle.',hint:'Combine the term from angular acceleration with the term due to radial motion.',
      solution:[
        {text:'The angular acceleration term is +1.80 m/s². The cross term is 2(−0.20)(3) = −1.20 m/s².'},
        {text:'The net transverse acceleration is +0.60 m/s².'},
      ],check:'The transverse acceleration reaches zero at an inward speed of 0.30 m/s. At the same radius, angular velocity and angular acceleration, faster inward motion reverses its sign.'},
    {kind:'choice',correct:1,options:[
        {text:'Mechanical energy of the puck.',feedback:'The inward tension does positive work while the radius decreases.'},
        {text:'Angular momentum of the puck.',feedback:'The horizontal force acts through the pole and supplies no moment about that axis.'},
        {text:'Transverse speed of the puck.',feedback:'The product of radius and transverse speed is constant. The speed itself grows as the radius decreases.'},
      ],prompt:'A puck moves inward on a smooth horizontal table under tension from a cable through a fixed hole. Its angular speed is nonzero. For motion about the vertical axis of the hole, what quantity is conserved?',hint:'Ask which balance uses the moment of the cable force.',
      solution:[
        {text:'The cable direction is radial and weight and normal have zero moment about the vertical axis.'},
        {text:'The vertical component of angular momentum stays fixed even while the pulling mechanism changes the energy.'},
      ],check:'A tangential guide force would generally break this conservation property.'},
    {kind:'number',label:'Final angular speed',unit:'rad/s',value:18,abs:0.01,slips:[
        {value:12,feedback:'This factor would apply to the transverse speed. Angular speed contains an additional inverse radius.'},
      ],prompt:'A puck initially at radius 0.60 m turns at +8 rad/s. A purely central force brings it to radius 0.40 m. Find its angular speed there.',hint:'Use conservation of angular momentum with the square of radius.',
      solution:[
        {text:'Set 0.60²(8) equal to 0.40² times the final angular speed.'},
        {text:'The positive solution is 18.0 rad/s.'},
      ],check:'Initial and final transverse speeds are 4.8 and 7.2 m/s. Their products with the corresponding radii agree.'},
  ],
  assignment:{title:'Audit a retracting turntable',brief:'A 2 kg point cart runs in a horizontal smooth radial slot. A radial actuator pulls it from r = 0.60 m to 0.30 m at a steady inward speed 0.15 m/s during the measured interval. Ignore startup and shutdown. In trial A a motor holds the slot at +4 rad/s. In trial B the slot and motor are removed, the same radius history is imposed by a central cable, and the initial angular velocity is +4 rad/s. Ignore all other horizontal forces.',
    deliverables:['For trial A find both force components at each end and the net angular impulse on the cart.','Calculate work done by each force and verify the change in kinetic energy for trial A.','In trial B find the final angular speed and cable work. Explain why removing the rotating motor changes the radial work requirement.'],
    review:[
        {text:'Trial A has radial forces −19.2 and −9.60 N. Its transverse force is constant at −2.40 N. Angular momentum changes from 2.88 to 0.72 kg·m²/s. The angular impulse is −2.16 N·m·s.'},
        {text:'Integrate the radial force −32r from 0.60 to 0.30 m for +4.32 J. The wall power is Fθ(rω) = (rFθ)ω. Since ω stays at 4 rad/s, integrating that power gives 4 times the angular impulse, or −8.64 J. Net work −4.32 J equals the change in transverse kinetic energy. Radial speed stays fixed.'},
        {text:'In trial B angular momentum stays at 2.88 kg·m²/s. The final angular speed is 16 rad/s. Transverse speed doubles from 2.4 to 4.8 m/s. The radial kinetic energy is unchanged, so cable work is ½(2)(4.8² − 2.4²) = +17.28 J.'},
        {text:'In trial A the slot removes angular momentum. Without that torque the cart must turn faster as it moves inward. The central cable must pull harder to maintain the same radial trajectory.'},
      ]},
  readings:[
    {title:'MIT 16.07, curvilinear coordinates',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec05/',lookFor:'Derive both polar acceleration components from the rotating unit vectors.'},
    {title:'MIT 16.07, angular impulse and particle momentum',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec10/',lookFor:'Track the moment of a particle force about a fixed point.'},
    {title:'MIT 16.07, central force motion',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec15/',lookFor:'Relate the angular momentum constant to radial motion in an inverse-square field.'},
  ],
} satisfies Week
