import figures from '../figures/machine/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Clutches, brakes and thermal duty',
  question:'A brake holds the rated torque on its first stop. What evidence is needed before specifying a stop every few seconds?',
  goals:['Obtain the torque radius from a stated contact pressure distribution.','Balance impulse and energy through braking or clutch engagement.','Predict the long-run peak temperature of a periodically heated lump.'],
  needs:['Rotational impulse and kinetic energy','Integration of an annular strip','Exponential decay and geometric series'],
  workshop:'11-04',
  onPaper: {
    after:"Find the energy that actually becomes heat",
    title:"A clutch with one speed held fixed",
    ask:"How much energy becomes heat during synchronization? An ideal drive holds its shaft at +60 rad/s. A clutch applies +4 N·m to a rotor of inertia 0.12 kg·m² initially at −20 rad/s. Take constant sliding torque until the speeds match. Ignore other torques on the rotor.",
    steps:[
      {text:"The rotor must first stop and then speed up in the positive direction. Angular impulse gives the full elapsed time.",
        math:"t=\\frac{0.12[60-(-20)]}{4}=2.4\\ \\mathrm s"},
      {text:"Heat production uses relative angular speed. It starts at 80 rad/s and falls linearly to zero. Integrate that triangle for the sliding angle.",
        math:"\\begin{aligned}\\theta_{\\rm slip}&=\\tfrac12(80)(2.4)=96\\ \\mathrm{rad}\\\\Q&=4(96)=384\\ \\mathrm J\\end{aligned}"},
      {text:"The drive supplies external torque while holding its speed. Conservation of angular momentum for two isolated rotors would therefore use the wrong boundary."},
    ],
    verify:"The drive supplies 4 × 60 × 2.4 = 576 J. Rotor kinetic energy rises by ½ × 0.12 × (60² − 20²) = 192 J. The other 384 J is exactly the sliding loss.",
  },
  sections:[
    {title:'Separate normal load from friction moment',steps:[
        {text:'For a flat annular interface, define the pressure p(r) on a narrow ring between radii a and b. Its normal force is p times the ring area. A sliding coefficient μ turns that force into a tangential force. Multiplying by r gives torque.',math:String.raw`dW=2\pi rp(r)\,dr,\qquad T=n\mu W R_e,\qquad R_e=\frac{\int_a^b r\,dW}{\int_a^b dW}`},
        {text:'Here W is normal force per active face. For an axially compressed stack carrying the same force through all faces, n counts active friction interfaces. A single disc gripped on both faces may have two interfaces. Check what a supplier means by total clamp force before multiplying.'},
        {text:'Uniform pressure weights the larger outer rings more strongly. In a simple uniform wear model, wear rate is proportional to pressure times sliding speed, so pr is constant and the normal force per unit radial width is constant.',math:String.raw`R_{\rm pressure}=\frac{2(b^3-a^3)}{3(b^2-a^2)},\qquad R_{\rm wear}=\frac{a+b}{2}`},
        {text:'State which distribution and friction conditions the model assumes. Local pressure, lining wear, contamination and the difference between sliding and holding coefficients can matter even when predicted torque appears adequate.'},
      ]},
    {title:'Find the energy that actually becomes heat',steps:[
        {text:'A brake opposing a freely coasting inertia J removes its initial kinetic energy. With constant braking torque T and no other torques, the stop time follows from angular impulse.',math:String.raw`E_{\rm stop}=\tfrac12J\omega_0^2,\qquad t_{\rm stop}=\frac{J|\omega_0|}{T}`},
        {text:'If a drive keeps applying forward torque, use the net decelerating torque for the stop time and integrate the brake torque over slip angle for dissipation. The drive supplies extra energy during braking.'},
        {text:'For two free coaxial inertias joined by a slipping clutch, angular momentum gives a common final speed when external torque is negligible. Subtract final kinetic energy from initial energy. The result depends on relative speed and the reduced inertia.',math:String.raw`E_{\rm slip}=\frac12\frac{J_1J_2}{J_1+J_2}(\omega_1-\omega_2)^2`},
      ]},
    {title:'Accumulate temperature over repeated events',steps:[
        {text:'Assign a fraction of each event energy to the component being checked. For short events and uniform internal temperature, treat each as an instantaneous rise h equal to deposited energy divided by heat capacity. Between events assume linear cooling to fixed ambient with time constant τ.'},
        {text:'If the interval is Δt, the previous temperature excess decays by a factor q before the next rise. At periodic operation the peak excess just after one stop equals the previous peak times q plus h.',math:String.raw`q=e^{-\Delta t/\tau},\qquad \theta_{j+1}^{+}=q\theta_j^{+}+h,\qquad \theta_\infty^{+}=\frac{h}{1-q}`},
        {text:'Check both peak and average duty. In the long-interval limit the peak approaches one pulse. At short intervals, 1 − exp(−Δt/τ) approaches Δt/τ, so the peak approaches hτ/Δt in relative terms. The same expression gives the exact mean rise in this model. Integrate the cooling curve over one period and divide by Δt to see why. A lumped bulk temperature can miss a much hotter sliding surface.'},
      ]},
    {title:'What changes if the heating lasts ten seconds?',steps:[
      {text:'A slipping clutch in a test stand deposits a steady 200 W into one component for 10 s, then none for 30 s. The pattern repeats. Take thermal capacity 100 J/K, conductance to ambient 5 W/K and a single uniform temperature rise θ.'},
      {text:'The time constant is 20 s. During heating, θ approaches 40 K. During cooling it approaches zero. Let H be the rise at the end of heating in the periodic state. The next heating interval starts at H exp(−30/20).',
        math:'H=40+(He^{-30/20}-40)e^{-10/20}'},
      {text:'Solving gives a periodic peak of 18.20 K. An instantaneous deposit of all 2000 J once per 40 s would instead predict 23.13 K.',
        math:'H=\\frac{40(1-e^{-1/2})}{1-e^{-2}},\\qquad H_{\\rm pulse}=\\frac{20}{1-e^{-2}}'},
      {text:'Both models give a mean rise of 10 K because mean heat input is 50 W and storage returns to its starting value each period. Agreement on average power cannot validate a peak temperature or resolve a hot spot on the lining.'}
    ]},
  ],
  worked:[
    {title:'Estimate torque from an annular lining',prompt:'Two active faces carry 1200 N each with μ = 0.30. Inner and outer radii are 30 and 60 mm. Compare the two radius models.',
      steps:[
        {text:'Under uniform wear the effective radius is 45 mm. Predicted torque is 2(0.30)(1200)(0.045) = 32.4 N·m.'},
        {text:'Uniform pressure gives an effective radius of about 46.67 mm and torque of 33.6 N·m.'},
        {text:'For a required 33 N·m the decision changes with the model. Obtain a supported pressure and friction estimate over the intended life.'},
      ],check:'Both radii lie between the contact limits. Using the outer radius alone would give an optimistic 43.2 N·m.'},
    {title:'Synchronize a pair of rotors',prompt:'Free rotors with inertias 0.20 and 0.30 kg·m² start at +100 and −20 rad/s. A passive clutch brings them to common speed. Neglect external torque and other losses. Find the signed final angular velocity and the energy dissipated during slip.',
      steps:[
        {text:'Initial angular momentum is 0.20(100) + 0.30(−20) = 14 kg·m²/s. The final speed is 14/0.50 = 28 rad/s.'},
        {text:'Initial kinetic energy is 1000 + 60 = 1060 J. Final kinetic energy is 0.5(0.50)(28²) = 196 J.'},
        {text:'The clutch dissipates 864 J. Opposite initial directions increase the relative speed.'},
      ],check:'Using the reduced inertia 0.12 kg·m² gives 0.5(0.12)(120²) = 864 J directly.'},
    {
      title:"Which stop sets the temperature peak?",
      prompt:"A brake repeats two short stops. A deposits 600 J in a rotor of heat capacity 150 J/K. B deposits 300 J. The rotor retains 90% of its excess temperature from A to just before B, then 50% from B to just before the next A. Model the rotor as one lump with no other heat input. Does the periodic peak stay within 10 K of ambient?",
      steps:[
        {text:"Each pulse produces an immediate temperature jump. The larger jump is 4 K at A, and the smaller is 2 K at B. Carry forward only the excess above ambient.",math:"\\theta_B=0.90\\theta_A+2\\ \\mathrm K"},
        {text:"At a repeating state, the next A peak must equal the current A peak. Apply the greater cooling loss on the return from B.",math:"\\theta_A=0.50\\theta_B+4\\ \\mathrm K=0.45\\theta_A+5\\ \\mathrm K"},
        {text:"The smaller stop arrives before most of the earlier heat escapes. Its peak crosses the limit even though A remains below it.",math:"\\theta_A\\approx9.09\\ \\mathrm K,\\qquad \\theta_B\\approx10.18\\ \\mathrm K"},
      ],
      check:"At steady repetition, loss between pulses must balance 900 J per pair. The modeled loss is 150(0.10θA + 0.50θB) J with both rises in kelvin. Using the unrounded peaks recovers 900 J.",
    },
  ],
  practice:[
    {kind:'number',label:'Axial force',unit:'N',value:1000,abs:0,context:'specified limit',
      limitFeedback:{
        below:'At this force all three active faces together transmit less than 30 N·m at impending slip.',
        above:'This load provides more capacity than required. Find the force at which the three faces just supply 30 N·m.',
      },
      slips:[
        {value:3000,feedback:'This is the force required with a single active face. Three faces share the torque.'},
      ],prompt:'An ideal axially compressed stack has three active friction interfaces with equal normal load. Uniform wear applies from 20 to 60 mm radius. For μ = 0.25, find the axial force required for 30 N·m torque.',hint:'The same axial force passes through each interface in this stack.',
      solution:[
        {text:'The uniform wear radius is (20 + 60)/2 = 40 mm.'},
        {text:'Solve 30 = 3(0.25)W(0.040) for W = 1000 N.'},
      ],check:'Each interface contributes 10 N·m at that force.'},
    {kind:'number',label:'Brake heat',unit:'J',value:800,abs:0.3,slips:[
        {value:600,feedback:'This is the initial kinetic energy. Include the work supplied by the drive during deceleration.'},
      ],prompt:'A rotor with inertia 0.12 kg·m² starts at 100 rad/s. A constant 16 N·m brake acts against a continuing 4 N·m driving torque until the rotor first stops. Find energy dissipated in the brake.',hint:'Use net torque to find angle and brake torque to find heat.',
      solution:[
        {text:'Net opposing torque is 12 N·m and initial kinetic energy is 600 J. Stopping angle is 600/12 = 50 rad.'},
        {text:'The brake dissipates 16(50) = 800 J.'},
      ],check:'The drive contributes 4(50) = 200 J, closing the balance with the 600 J kinetic energy change.'},
    {kind:'choice',correct:0,options:[
        {text:'The difference in speeds.',feedback:'A matched engagement transfers no energy through sliding in this idealization.'},
        {text:'The sum of the two speeds.',feedback:'Using a sum for equal signed speeds predicts heating at a stationary contact in the rotating frame.'},
        {text:'The larger absolute speed alone.',feedback:'An assembly may rotate rapidly while the interfaces remain synchronized.'},
      ],prompt:'Two coaxial inertias rotate together at equal positive speed before a clutch closes. With no external torques and ideal matching, which speed governs frictional dissipation?',hint:'Ask whether the mating surfaces move relative to each other.',
      solution:[
        {text:'Angular momentum already matches the synchronized state.'},
        {text:'Kinetic energy therefore requires no change during ideal engagement.'},
      ],check:'Bearing drag or clutch actuator losses would need a separate model.'},
    {kind:'number',label:'Periodic peak rise',unit:'ΔK',value:12,abs:0.02,slips:[
        {value:3,feedback:'This is one pulse from ambient. Remaining heat accumulates across the duty cycle.'},
      ],prompt:'A brake rotor receives 900 J in each short pulse and has heat capacity 300 J/K. Between pulses its excess temperature decays to 75% of the preceding peak. Find the limiting peak above ambient.',hint:'At a repeatable cycle the rise during a pulse equals the drop between pulses.',
      solution:[
        {text:'Each pulse adds 900/300 = 3 K.'},
        {text:'A quarter of the periodic peak must be 3 K, giving a peak rise of 12 K.'},
      ],check:'The pre-pulse rise is 9 K and the next pulse brings it to 12 K.'},
  ],
  assignment:{title:'Set an interval between indexer stops',brief:'A free indexing rotor of inertia 0.40 kg·m² is stopped from 100 rad/s by a constant 40 N·m brake without drive torque. Two active faces carry the same axial force. Each has inner radius 30 mm, outer radius 70 mm and μ = 0.25. Assume uniform wear. A component absorbs 80% of each stop energy, has heat capacity 400 J/K and cools with time constant 100 s. Use intervals of 8, 12 or 20 s from one stop onset to the next in a 25 °C room. For the thermal calculation, replace each stop by an instantaneous heat pulse. Assume reacceleration adds no heat to this component. The exercise limits its predicted bulk temperature to 65 °C.',
    deliverables:['Determine required axial force, actual deceleration time and deposited heat per stop.','Compare each interval using mean deposited power and periodic peak temperature. Find the shortest theoretical interval under this thermal model.','Select an interval and identify a measurement that could invalidate the lumped prediction.'],
    review:[
        {text:'The effective radius is 0.050 m. Required axial force is 1600 N. Angular impulse gives a 1 s stop. Initial kinetic energy is 2000 J and 1600 J enters the component, adding 4 K per pulse.'},
        {text:'Mean deposited powers are 200, 133.3 and 80 W. Limiting temperature rises are about 52.03, 35.37 and 22.07 K. Adding ambient gives peaks of 77.03, 60.37 and 47.07 °C. At 8 s, even the mean rise of 4(100)/8 = 50 K exceeds the available 40 K. Of the choices, 12 s is the shortest accepted interval.'},
        {text:'The boundary solves 4/(1 − exp(−Δt/100)) = 40 K. It occurs at −100 ln(0.90) ≈ 10.54 s. The 1 s stop is short relative to the 100 s time constant.'},
        {text:'Compare synchronized surface and bulk temperature histories over repeated cycles. Strong radial gradients, friction fade or changing cooling invalidate parts of the simple screen.'},
      ]},
  readings:[
    {title:'MIT 2.72, clutches and brakes',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec18/',lookFor:'Identify the energy and power demands of a clutch or brake engagement.'},
    {title:'Fairfield University ME 312, friction clutches and brakes',url:'https://www.faculty.fairfield.edu/wdornfeld/ME312/ClutchHam05.pdf',lookFor:'Compare the pressure and wear assumptions in effective radius calculations.'},
    {title:'MIT 16.07, rigid-body work and energy',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec22/',lookFor:'Track work by individual torques through a change in rotational kinetic energy.'},
  ],
} satisfies Week
