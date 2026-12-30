import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Mechanical vibrations · Midterm B', minutes:100,
  description:'Distinguish damping regimes and excitation mechanisms using signed time records, phase and balance data. Keep force, base motion and rotating unbalance as separate inputs.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'An ideal vertical spring of constant stiffness supports a suspended point mass. Gravity is uniform. In one trial the model uses total downward extension from the unloaded spring length. In another it uses downward displacement measured from the static equilibrium. What changes between the two descriptions?',
      correct:0,
      options:[
        {text:'The constant weight term drops out and the frequency stays fixed.',feedback:'The shift subtracts the weight-induced extension while leaving the linear spring slope unchanged.'},
        {text:'Gravity increases the spring slope and the frequency rises.',feedback:'Weight is a constant force and has no displacement derivative in this model.'},
        {text:'The coordinate shift increases the effective mass and the frequency falls.',feedback:'A constant offset leaves velocity and acceleration unchanged.'},
        {text:'Removing the static extension reduces the spring slope and the frequency falls.',feedback:'The extension shift removes a constant forcing term. The stiffness-to-mass ratio stays the same.'},
      ],
      hint:'Subtract the static equilibrium equation from the equation of motion.',
      solution:[
        {text:'Let z denote extension from the unloaded position. Static extension is mg/k.',math:String.raw`m\ddot z=mg-kz,\qquad x=z-mg/k`},
        {text:'Only a constant was subtracted, so the accelerations coincide.',math:String.raw`m\ddot x+kx=0,\qquad\omega_n=\sqrt{k/m}`},
      ],
      check:'A nonlinear spring can have different local tangent stiffness at another loaded equilibrium. The constant-stiffness assumption matters here.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'An underdamped free vibration starts at +12 mm with zero velocity. Its measured poles are −3 ± 4i s⁻¹. Find the first positive time at which displacement crosses equilibrium.',
      label:'First zero crossing', unit:'s', value:(Math.PI-Math.atan(4/3))/4, abs:0.0005,
      slips:[
        {value:Math.PI/8,feedback:'The cosine alone would have a nonzero initial velocity after multiplication by the decaying exponential.'},
        {value:Math.atan(4/3)/4,feedback:'The tangent at the first crossing is negative. Select the correct quadrant for a positive time.'},
      ],
      hint:'Construct the sine coefficient from zero initial velocity. Then look for the first quadrant in which the two terms can cancel.',
      solution:[
        {text:'The cosine coefficient must equal the initial 12 mm. Even at a displacement extremum the exponentially decaying factor has a slope. A nonzero sine coefficient is needed to cancel it and leave zero initial velocity.',math:String.raw`x=e^{-3t}(12\cos4t+B\sin4t),\qquad\dot x(0)=-3(12)+4B=0`},
        {text:'The general response is an exponential multiplying sine and cosine. The derivative at zero fixes the sine term.',math:String.raw`x=e^{-3t}[12\cos(4t)+9\sin(4t)]\ \mathrm{mm}`},
        {text:'The first positive root has 4t in quadrant two.',math:String.raw`\tan(4t)=-4/3,\quad t=[\pi-\arctan(4/3)]/4=0.55357\ \mathrm s`},
      ],
      check:'At π/8 seconds the remaining sine contribution is positive. The zero occurs later but before π/4 seconds.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Two successive positive peaks in a free displacement record are 18.0 and 12.0 mm, separated by 0.30 s. The vibrating mass is independently known to be 5.0 kg. In a viscously damped single-mode model, estimate the damping coefficient.',
      label:'Viscous damping', unit:'N·s/m', value:10*Math.log(1.5)/.30, abs:0.01,
      slips:[
        {value:5*Math.log(1.5)/.30,feedback:'The exponential decay rate is c divided by twice the mass. Restore the factor of two.'},
        {value:10*Math.log(1.5),feedback:'The logarithmic decrement is per cycle. Divide by the measured cycle duration for a rate per second.'},
      ],
      hint:'Compare peak amplitudes at matching phase so the oscillatory multiplier cancels.',
      solution:[
        {text:'The first-to-second peak ratio measures the decay over one damped period.',math:String.raw`\ln(18/12)=\frac{c}{2m}(0.30)`},
        {text:'Use the independent mass to recover an absolute damping value.',math:String.raw`c=2(5)\ln(1.5)/0.30=13.516\ \mathrm{N\,s/m}`},
      ],
      check:'A second equal interval would predict a peak of 8 mm. The implied decay rate is about 1.352 s⁻¹.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A linear oscillator with one coordinate has viscous damping ratio 0.80 and undamped natural frequency ωₙ. A shaker sweeps positive frequencies at constant force amplitude, allowing transients to decay. In a separate test the mass is displaced and released from rest. What do the free motion and the steady displacement response show?',
      correct:3,
      options:[
        {text:'Free motion decays without oscillating. Steady amplitude falls with frequency.',feedback:'The steady trend is right. A damping ratio below one still gives complex free poles and a decaying oscillation.'},
        {text:'Free motion oscillates at 0.60ωₙ. Steady amplitude peaks at that frequency.',feedback:'The free frequency follows from the poles. The steady displacement maximum requires a separate extremum test.'},
        {text:'Free motion oscillates at 0.60ωₙ. Steady amplitude peaks at ωₙ.',feedback:'For this damping the response at the natural frequency is already below the low-frequency limit. A displacement peak there cannot follow.'},
        {text:'Free motion oscillates at 0.60ωₙ. Steady amplitude falls with frequency.',feedback:'The free poles are complex. The steady displacement denominator increases for every positive frequency at this damping.'},
      ],
      hint:'Compare the condition for oscillatory free motion with the condition for a positive-frequency peak of the force-to-displacement response.',
      solution:[
        {text:'The damping ratio is below one, so a released mass oscillates as its envelope decays.',math:String.raw`\omega_d=\omega_n\sqrt{1-0.80^2}=0.60\omega_n`},
        {text:'Write the squared response denominator in terms of the positive frequency ratio r. Every nonconstant term grows with r, so the displacement amplitude decreases.',math:String.raw`D^2=(1-r^2)^2+(1.60r)^2=1+0.56r^2+r^4`},
      ],
      check:'At r = 1 the amplitude is 1/1.60 of the static deflection. Free oscillations can survive even when a steady displacement sweep shows no interior peak.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A linear viscous mount sees sinusoidal base motion of 0.75 mm peak at frequency ratio r = √5. The supported mass has a laboratory-frame limit of 0.30 mm peak. Estimate the nonnegative damping ratio at which the forced steady response equals this limit. T is the mass amplitude divided by the base amplitude.',
      math:'T^2=\\frac{1+4\\zeta^2r^2}{(1-r^2)^2+4\\zeta^2r^2}',
      label:'Damping ratio at equality', unit:'', value:0.304724700110022, abs:0.0002,
      slips:[
        {value:0.2792848008753788, feedback:'Retain the damping term in the denominator as well as in the numerator.'},
        {value:0.6708203932499369, feedback:'The displayed gain is squared. Square the allowed amplitude ratio before clearing the denominator.'},
        {value:0, feedback:'Zero damping passes at this frequency, but the limit permits a larger value. Solve for the upper boundary.'},
      ],
      hint:'Compare the allowable amplitude ratio to the gain at zero damping and at very large damping.',
      solution:[
        {text:'The allowable amplitude ratio is 0.30/0.75 = 0.40. Square this ratio to compare it with the displayed squared gain.', math:'T^2=\\frac{1+20\\zeta^2}{16+20\\zeta^2}\\le 0.16'},
        {text:'The denominator is positive. Collect the damping terms and take the nonnegative root. Damping ratios from zero through the exact boundary meet the forced-response limit.', math:'16.8\\zeta^2\\le1.56,\\qquad\\zeta_{\\max}=\\sqrt{\\frac{1.56}{16.8}}\\simeq0.304725'},
      ],
      check:'A setting of 0.3048 lies above the exact boundary even though it is close. At zero damping the forced component is 0.1875 mm peak. Persistent free motion would require separate initial conditions.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A rotating unbalance of constant mass-radius product U drives a machine of mass M on a spring k and viscous damper c, all positive and constant. The base is fixed. Using the stated displacement amplitude X, what limits do X and the ratio of damper-force amplitude to unbalance-force amplitude approach as shaft speed increases without bound in this model?',
      math:String.raw`X=\frac{U\omega^2}{\sqrt{(k-M\omega^2)^2+(c\omega)^2}}`,
      correct:1,
      options:[
        {text:'X tends to zero and the force ratio tends to zero.',feedback:'The excitation grows with speed squared. It offsets the leading inertial stiffness in the displacement expression.'},
        {text:'X tends to U/M and the force ratio tends to zero.',feedback:'The displacement approaches a finite limit. Damper force then grows roughly linearly in speed, more slowly than the excitation.'},
        {text:'X tends to U/M and the force ratio tends to one.',feedback:'The leading force balance at high speed is inertial. The damper force grows only in proportion to speed once displacement levels off.'},
        {text:'X tends to infinity and the force ratio tends to one.',feedback:'Those trends would require damping to control the high-speed balance. For positive mass the inertial term eventually dominates.'},
      ],
      hint:'Compare the highest powers of speed in X, then use the velocity amplitude to form the damper force. Keep the unbalance force in the denominator of the requested ratio.',
      solution:[
        {text:'Divide the numerator and denominator by speed squared. Inertial stiffness controls the limit.',math:String.raw`X=\frac{U}{\sqrt{(k/\omega^2-M)^2+(c/\omega)^2}}\longrightarrow\frac UM`},
        {text:'A viscous damper responds to velocity amplitude. Its force grows, but its share relative to the excitation falls.',math:String.raw`\frac{F_c}{F_u}=\frac{c\omega X}{U\omega^2}\sim\frac{c}{M\omega}\longrightarrow0`},
      ],
      check:'Far above resonance, doubling speed approximately doubles damper force but quadruples unbalance force. This is a limit of the single-mode model, which omits higher modes.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An undamped oscillator has mass 4.0 kg and stiffness 1600 N/m. Immediately before a short impulse, displacement is +6.0 mm and velocity is −0.050 m/s. The idealized impulse is +0.84 N·s. Find the amplitude of subsequent free oscillation about the same equilibrium.',
      label:'Free amplitude', unit:'mm', value:10, abs:0.008,
      slips:[
        {value:8,feedback:'That is the velocity-equivalent displacement after the impulse. Include the initial spring displacement too.'},
        {value:Math.hypot(6,10.5),feedback:'The velocity jump adds to a negative incoming velocity. Use the post-impulse total velocity.'},
      ],
      hint:'Apply impulse–momentum first. The displacement stays continuous through a finite impulse.',
      solution:[
        {text:'The velocity change is +0.21 m/s, so the outgoing velocity is +0.16 m/s. Natural frequency is 20 rad/s.',math:String.raw`v^+=-0.050+0.84/4=0.160\ \mathrm{m/s}`},
        {text:'Use the energy or quadrature amplitude of undamped motion.',math:String.raw`X=\sqrt{0.006^2+(0.160/20)^2}=0.010\ \mathrm m=10.0\ \mathrm{mm}`},
      ],
      check:'The total energy after the impulse is 0.080 J, equal to ½kX² at the subsequent extreme.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A rigid lever pivots about a fixed horizontal axis with moment of inertia 0.90 kg·m². Its mass center lies on that axis. Two linear springs act tangentially at radii 0.20 and 0.30 m about the unloaded equilibrium, with stiffnesses 1500 and 900 N/m respectively. Each develops a restoring torque for small rotation. Neglect joint friction. Find natural angular frequency.',
      label:'Natural angular frequency', unit:'rad/s', value:Math.sqrt(141/.9), abs:0.007,
      slips:[
        {value:Math.sqrt(570/.9),feedback:'Spring extension scales with radius and converting spring force to moment introduces a second radius factor.'},
        {value:Math.sqrt(21/.9),feedback:'Both springs resist rotation even if their motions have opposite linear signs. Add their energy contributions.'},
      ],
      hint:'Express the extension of each spring as its lever arm times the small angle.',
      solution:[
        {text:'Each spring stores ½k(rθ)² to leading order, so the equivalent rotational stiffness is a sum.',math:String.raw`K_\theta=1500(0.20)^2+900(0.30)^2=141\ \mathrm{N\,m/rad}`},
        {text:'The mass center lies on the pivot and gravity adds no torque.',math:String.raw`\omega_n=\sqrt{K_\theta/J}=\sqrt{141/0.90}=12.517\ \mathrm{rad/s}`},
      ],
      check:'Removing either spring would reduce stiffness and natural frequency.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A linear oscillator has roots −4 ± 12i s⁻¹ from free decay. An extra static 16 N changes equilibrium by 10 mm. A separate ideal impulse of 1.0 N·s produces a 0.20 m/s velocity jump from rest. Treat all values as exact with no other impulses. What follows?',
      correct:2,
      options:[
        {text:'Decay and static tests give 5 kg. The impulse gives 5 kg.',feedback:'That mass and the measured static stiffness would require a squared natural frequency of 320 s⁻², contradicting the decay.'},
        {text:'Decay and static tests give 10 kg. The impulse gives 10 kg.',feedback:'A 10 kg mass would gain 0.10 m/s under the stated impulse. The recorded jump is larger.'},
        {text:'Decay and static tests give 10 kg. The impulse gives 5 kg.',feedback:'The three independent records overdetermine the linear model and identify an inconsistency.'},
        {text:'Decay and static tests give 5 kg. The impulse gives 10 kg.',feedback:'The impulse equals the mass times the velocity change. For the other estimate divide the static stiffness by the squared pole magnitude.'},
      ],
      hint:'Use the fitted poles and static flexibility to infer one mass. Use impulse–momentum to infer another.',
      solution:[
        {text:'The static stiffness is 1600 N/m and the squared pole magnitude is 160 s⁻².',math:String.raw`m_{\rm static+decay}=1600/(4^2+12^2)=10\ \mathrm{kg}`},
        {text:'The impulse alone gives a different inertia for the same coordinate.',math:String.raw`m_{\rm impulse}=1.0/0.20=5\ \mathrm{kg}`},
      ],
      check:'Investigate calibration, coordinate definitions and unmodeled modes before assigning the discrepancy to one test.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A harmonic force acts on a 5.0 kg mass attached to a 1200 N/m spring and a 35 N·s/m viscous damper. The forcing frequency is 20 rad/s. Find displacement phase lag relative to force in degrees in the interval [0°, 180°]. Use steady response and a positive force reference.',
      label:'Phase lag', unit:'°', value:Math.atan2(700,-800)*180/Math.PI, abs:0.04,
      slips:[
        {value:Math.atan(700/800)*180/Math.PI,feedback:'The real part of dynamic stiffness is negative. Select a lag above 90°.'},
        {value:-Math.atan2(700,-800)*180/Math.PI,feedback:'That signed response phase is negative. The specified lag convention requests its positive magnitude.'},
      ],
      hint:'Use both real and imaginary parts of dynamic stiffness to choose the phase quadrant.',
      solution:[
        {text:'The complex force-to-displacement ratio is k − mω² + icω.',math:String.raw`D=1200-5(20)^2+i(35)(20)=-800+700i\ \mathrm{N/m}`},
        {text:'The lag is the angle of this second-quadrant denominator.',math:String.raw`\phi=180^\circ-\tan^{-1}(700/800)=138.814^\circ`},
      ],
      check:'The forcing frequency is above √(1200/5), so the displacement lag should exceed 90° for positive damping.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A rigid rotor has a single unbalance of 80 g·mm at axial location z = 120 mm. Two correction planes are available at z = 0 and 300 mm. All corrections may be placed opposite the original angular direction. In the plane at 300 mm, correction radius is 40 mm. Find the required correction mass in that plane for simultaneous force and couple balance.',
      label:'Mass in far plane', unit:'g', value:0.8, abs:0.001,
      slips:[
        {value:2,feedback:'That places the full static correction at the far plane. The axial moment condition splits it between planes.'},
        {value:1.2,feedback:'That corresponds to the share of unbalance needed in the near plane at this radius. Use the moment about z = 0.'},
      ],
      hint:'Balance signed mass-radius moments about the first plane so its correction drops out.',
      solution:[
        {text:'The second correction provides the full opposing moment about z = 0.',math:String.raw`U_2(300)=80(120),\qquad |U_2|=32\ \mathrm{g\,mm}`},
        {text:'Convert the required unbalance magnitude to a mass at radius 40 mm.',math:String.raw`m_2=32/40=0.800\ \mathrm g`},
      ],
      check:'The remaining correction of 48 g·mm at z = 0 completes the static balance. Both corrections oppose the original unbalance.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A linear undamped oscillator starts at rest at equilibrium. Stiffness is 500 N/m and natural angular frequency is 10 rad/s. A force ramps from zero to 20 N at a constant rate over 0.20 s. Find displacement at the end of the ramp using the supplied step-superposition expression.',
      math:String.raw`x(t)=\frac{\dot F}{k}\int_0^t[1-\cos(\omega_n(t-\tau))]\,d\tau`,
      label:'End displacement', unit:'mm', value:40*(1-Math.sin(2)/2), abs:0.01,
      slips:[
        {value:40,feedback:'That is the static displacement under the final force. The ramp ends before a quasistatic response is established.'},
        {value:40*(1-Math.cos(2)),feedback:'That would apply the entire 20 N as a step at time zero. Here force increments are spread over 0.20 s.'},
      ],
      hint:'Represent the ramp as the sum of infinitesimal force steps, each acting for its own remaining time.',
      solution:[
        {text:'At constant slope 100 N/s, integrate the response to each increment from its application time τ to the observation time.',math:String.raw`x(t)=\frac{100}{500}\int_0^t[1-\cos(10(t-\tau))]\,d\tau`},
        {text:'Evaluate the integral at t = 0.20 s.',math:String.raw`x=\frac{100}{500}\left[0.20-\sin(2)/10\right]=21.814\ \mathrm{mm}`},
      ],
      check:'For very early times the linear terms of t and sin(10t)/10 cancel. The initial displacement and velocity both vanish.',
    }},
  ],
} satisfies Assessment
