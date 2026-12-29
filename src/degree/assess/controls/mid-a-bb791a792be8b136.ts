import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Feedback control · Midterm A', minutes:100,
  description:'Trace feedback signs through a calibrated plant, test the stability of proposed gains and separate tracking error from effort. Use continuous time and negative feedback unless specified.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'At steady state an actuator gives 4 mm of displacement per volt. An opposing load subtracts 1.5 mm from the actuator’s unloaded displacement. A sensor reports 0.50 V/mm of true displacement plus a constant +0.20 V bias. The controller applies six times the reference-minus-sensor voltage, with no clipping. For a 3.0 V reference, find the true equilibrium displacement. Assume a stable loop.',
      label:'True displacement', unit:'mm', value:(24*2.8-1.5)/13, abs:0.003,
      slips:[
        {value:(24*3-1.5)/13,feedback:'Retain the sensor bias inside the controller subtraction.'},
        {value:5.6,feedback:'This assumes zero measured error. A finite proportional gain needs a nonzero error to sustain the required actuator voltage.'},
      ],
      hint:'Define true displacement y, form the sensor reading and substitute the control signal into the static plant.',
      solution:[
        {text:'The sensor voltage enters the negative feedback path before multiplication by controller gain.',math:String.raw`u=6[3.0-(0.50y+0.20)],\quad y=4u-1.5`},
        {text:'Put the two offsets in displacement units. A positive bias makes the controller remove drive, so its effect on position has the same sign as the opposing load.',math:String.raw`y=72-12y-\underbrace{24(0.20)}_{4.8\ \mathrm{mm}}-1.5`},
        {text:'Collect all terms containing true displacement.',math:String.raw`13y=24(2.8)-1.5=65.7,\qquad y=5.054\ \mathrm{mm}`},
      ],
      check:'At this displacement the sensor reports about 2.727 V, leaving a positive command that supports both displacement and load.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A rotor model has input torque u, inertia J and opposing drag bω|ω| with b > 0. It runs at the negative steady speed ω₀ = −3 rad/s under the correct bias torque. Which first-order perturbation equation follows in SI units?',
      math:String.raw`J\dot\omega=u-b\omega|\omega|`,
      correct:2,
      options:[
        {text:'Jδω̇ = δu + 6bδω',feedback:'The derivative of ω|ω| is positive at either nonzero sign of ω. Drag damps the perturbation.'},
        {text:'Jδω̇ = δu − 3bδω',feedback:'The derivative of the negative-speed quadratic has a factor of two.'},
        {text:'Jδω̇ = δu − 6bδω',feedback:'The local drag derivative is 2b|ω₀|, and it appears with a minus sign.'},
        {text:'Jδω̇ = δu + 9b',feedback:'The steady torque cancels the constant drag contribution when subtracting the equilibrium.'},
      ],
      hint:'On the negative-speed branch write the absolute value explicitly and differentiate before substituting ω₀.',
      solution:[
        {text:'At negative speed the right-hand side becomes u + bω². The steady input is −9b.',math:String.raw`\delta(J\dot\omega)=\delta u+2b\omega_0\,\delta\omega`},
        {text:'The coefficient of the speed perturbation is negative at the stated operating point.',math:String.raw`J\delta\dot\omega=\delta u-6b\delta\omega`},
      ],
      check:'A speed perturbation toward zero reduces the positive drag torque, allowing the negative bias torque to restore the original speed.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A stable negative-feedback system has force-actuator dynamics P(s) = 5/(s + 2) in output units per input unit, controller gain 4 and sensor gain 0.25. An additive disturbance d enters at the plant input after the controller. With zero reference and constant d = +3, what is the steady true output? Assume zero initial state and no saturation.',
      label:'Steady output', unit:'', value:15/7, abs:0.001,
      slips:[
        {value:60/7,feedback:'The disturbance enters after the controller. It is not multiplied by controller gain before entering the plant.'},
        {value:7.5,feedback:'The plant acts inside feedback. Include the sensitivity denominator.'},
      ],
      hint:'For zero command, the controller opposes the measured output. Write the total plant input including d.',
      solution:[
        {text:'At this reference the controller gives u = −4(0.25)y. The disturbance is added to u.',math:String.raw`y=P(s)[d-4(0.25)y],\qquad y/d=5/(s+7)`},
        {text:'Multiply through by the plant denominator. The new term on the left comes from feeding back the output. The disturbance never passes through the controller gain on its way into the actuator.',math:String.raw`(s+2)y=5d-5y`},
        {text:'The closed-loop pole is −7, so use the DC gain for a constant input.',math:String.raw`y_\infty=3(5/7)=2.14286`},
      ],
      check:'The resulting positive output creates a negative control action. The net plant input remains positive and smaller than d.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An identified first-order closed loop has unity DC gain and time constant 0.25 s. A unit step is applied from rest. A separate pure delay of 0.080 s affects the entire output. Find the first time the output enters and stays inside the inclusive ±2% band about its final value.',
      label:'Settling time', unit:'s', value:.080+.25*Math.log(50), abs:0.0008,
      slips:[
        {value:.25*Math.log(50),feedback:'This is elapsed response time after the delay. Include the initial period when the output has not moved.'},
        {value:1.08,feedback:'Four time constants is a conventional estimate. Solve the exact two-percent criterion.'},
      ],
      hint:'After the delay the remaining fraction is a single decaying exponential. Use monotonicity.',
      solution:[
        {text:'At t ≥ 0.080 s the error is positive and strictly decreasing.',math:String.raw`e(t)=\exp[-(t-0.080)/0.25]`},
        {text:'The first time the error equals 0.020 also marks permanent entry.',math:String.raw`t_s=0.080+0.25\ln50=1.0580\ \mathrm s`},
      ],
      check:'At one second after the delay the error is already under 2%. The exact entry therefore occurs slightly earlier.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'The complete closed-loop characteristic polynomial of a continuous-time model is shown. There are no hidden dynamics. How many roots are in the open right half-plane?',
      math:String.raw`p(s)=s^3+2s^2+3s+10`,
      correct:1,
      options:[
        {text:'Zero, because every coefficient is positive',feedback:'Positive coefficients exclude a positive real root but can still admit a conjugate pair with positive real parts.'},
        {text:'Two, forming a complex conjugate pair',feedback:'The Routh first column has two sign changes and positive coefficients exclude positive real roots.'},
        {text:'One, because the first column contains one negative entry',feedback:'Count sign changes on entering and leaving the negative entry.'},
        {text:'Three, because the constant term exceeds the linear coefficient',feedback:'The magnitudes of two coefficients alone do not give a root count.'},
      ],
      hint:'Construct the Routh first column and count consecutive sign changes.',
      solution:[
        {text:'The s¹ row starts with (2·3 − 10)/2 = −2.',math:String.raw`\begin{array}{c|rr}s^3&1&3\\s^2&2&10\\s^1&-2&0\\s^0&10&0\end{array}`},
        {text:'The signs +, +, −, + change twice. With all coefficients positive p(s) is positive on the positive real axis.',math:String.raw`N_{\rm RHP}=2`},
      ],
      check:'The unstable roots must be nonreal and conjugate because the polynomial has real coefficients and no positive real root.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A unity negative-feedback loop has open-loop transfer L(s) = K(s + 5)/[s(s + 2)], K ≥ 0. Find the gain that places a closed-loop pole at s = −1. Assume no cancellation.',
      label:'Required gain', unit:'', value:.25, abs:0.0002,
      slips:[
        {value:1,feedback:'The open-loop zero also contributes a magnitude factor of four at s = −1.'},
        {value:-0.25,feedback:'For negative feedback the characteristic equation is 1 + L = 0. Retain the numerator sign when isolating gain.'},
      ],
      hint:'Substitute the requested point in the full characteristic polynomial and check that the gain is nonnegative.',
      solution:[
        {text:'Multiply the return-difference equation by the pole polynomial.',math:String.raw`s(s+2)+K(s+5)=0`},
        {text:'At s = −1 the two terms are −1 and 4K respectively.',math:String.raw`-1+4K=0,\qquad K=0.25`},
      ],
      check:'The polynomial factors as (s + 1)(s + 1.25). Both modes are stable and the requested pole is present.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A stable nominal negative-feedback loop has a unique gain crossover at 12 rad/s. The unwrapped loop phase there is −138°. A proposed pure time delay multiplies the loop by exp(−sτ). Assume this crossover remains limiting, there are no earlier stability changes and no other gain crossings. Find the extra delay that would consume the entire nominal phase margin.',
      label:'Delay to zero margin', unit:'ms', value:1000*42*Math.PI/180/12, abs:0.02,
      slips:[
        {value:3500,feedback:'Convert the available phase from degrees to radians before dividing by angular frequency.'},
        {value:1000*138*Math.PI/180/12,feedback:'The remaining phase margin is the distance to −180°, rather than the magnitude of the existing phase.'},
      ],
      hint:'A pure delay changes phase by −ωτ in radians and leaves magnitude unchanged.',
      solution:[
        {text:'The nominal margin at this crossover is 42°. At the boundary the added phase lag has that magnitude.',math:String.raw`12\tau=42\pi/180`},
        {text:'Solve for extra delay in milliseconds.',math:String.raw`\tau=0.06109\ \mathrm s=61.09\ \mathrm{ms}`},
      ],
      check:'This delay reaches the stated stability boundary. Positive margin at this crossover requires less delay.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A position servo with accurate sensing can apply at most ±18 N. At the target, a spring requires 14 N of holding force. A disturbance adds up to 7 N in the same opposing direction. No other support acts. What follows in the worst case?',
      correct:3,
      options:[
        {text:'Integral action guarantees exact regulation because the disturbance is constant.',feedback:'Integral action cannot supply more physical force than the actuator permits.'},
        {text:'Higher proportional gain alone removes the missing force.',feedback:'The command may grow, but the delivered force is capped.'},
        {text:'The sensor calibration is the limiting factor because the command is static.',feedback:'The supplied sensor is accurate. A static force balance is enough to identify the limit.'},
        {text:'Holding the target is impossible with a 3 N force deficit.',feedback:'The two opposing loads require more force than the available actuator can supply.'},
      ],
      hint:'Before selecting gains, set velocity and acceleration to zero and balance forces.',
      solution:[
        {text:'The target equilibrium requires the actuator to balance both opposing loads.',math:String.raw`F_{\rm req}=14+7=21\ \mathrm N`},
        {text:'The available maximum is smaller by 3 N.',math:String.raw`F_{\max}-F_{\rm req}=18-21=-3\ \mathrm N`},
      ],
      check:'At the smaller 4 N disturbance the target would be just statically attainable. There would be no additional force reserve in that direction.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A DC motor has torque constant 0.080 N·m/A and back-emf constant 0.080 V·s/rad. Armature resistance is 2.0 Ω. Viscous drag coefficient is 0.0020 N·m·s/rad and the constant opposing load is 0.16 N·m. At steady positive speed 60 rad/s find the required terminal voltage. Neglect other losses.',
      label:'Terminal voltage', unit:'V', value:11.8, abs:0.01,
      slips:[
        {value:7,feedback:'That is the resistive drop only. Add the speed-dependent back emf.'},
        {value:8.8,feedback:'The motor also supplies viscous drag. Include that torque before finding armature current.'},
      ],
      hint:'Find the steady current from torque balance, then use the electrical loop equation.',
      solution:[
        {text:'At constant speed the motor torque equals both mechanical loads.',math:String.raw`I=[0.16+0.0020(60)]/0.080=3.50\ \mathrm A`},
        {text:'Resistance and back emf both enter the voltage balance.',math:String.raw`V=2.0(3.50)+0.080(60)=11.8\ \mathrm V`},
      ],
      check:'The 41.3 W input equals 24.5 W resistive loss plus 16.8 W mechanical power at the motor shaft before drag.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A state-space model has the dynamics and measured output shown below. What is true of its zero-state transfer from u to y and internal stability?',
      math:String.raw`\dot x_1=-2x_1+u,\quad\dot x_2=3x_2+u,\quad y=x_1`,
      correct:0,
      options:[
        {text:'The measured transfer 1/(s + 2) hides an unstable internal mode.',feedback:'The measured coordinate ignores x₂, whose homogeneous response grows like exp(3t).'},
        {text:'Both driven states contribute poles to the measured transfer.',feedback:'A driven state can be absent from the output if it has no path to that output.'},
        {text:'The entire model is asymptotically stable because the measured impulse response decays.',feedback:'A single output can conceal growing state motion.'},
        {text:'The measured transfer is zero because the two input terms cancel.',feedback:'The output directly reads the first state only. There is no subtraction of state responses.'},
      ],
      hint:'Derive the measured transfer and inspect the two homogeneous state equations independently.',
      solution:[
        {text:'The first state evolves independently. Its zero-state input-output transfer is stable.',math:String.raw`Y(s)/U(s)=1/(s+2)`},
        {text:'For zero input and a nonzero initial second state the unmeasured motion grows.',math:String.raw`x_2(t)=x_2(0)e^{3t}`},
      ],
      check:'Driving the model with a step can also excite the hidden instability. Zero initial conditions alone do not protect the second state.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A stable unity negative-feedback loop has the open-loop transfer shown. Starting from rest the reference is a ramp of slope 0.30 m/s. Find the signed steady tracking error r − y. Assume ideal unsaturated linear operation.',
      math:String.raw`L(s)=\frac{12(s+3)}{s(s+2)(s+6)}`,
      label:'Steady tracking error', unit:'m', value:0.1, abs:0.0002,
      slips:[
        {value:1/3,feedback:'That is the unit-slope ramp error. Scale by the given physical slope.'},
        {value:0,feedback:'A single integrator cancels steady step error but leaves a finite ramp error for this loop.'},
      ],
      hint:'Form E = R/(1 + L) and take the final value for the stated stable tracking problem.',
      solution:[
        {text:'The comparator sees the reference minus the plant response. Close that loop before taking a final value. The ramp contributes two powers of s in the denominator.',math:String.raw`E=R-LE,\quad sE(s)=\frac{0.30}{s+sL(s)}`},
        {text:'The low-frequency velocity constant is finite and nonzero.',math:String.raw`K_v=\lim_{s\to0}sL(s)=12(3)/(2\cdot6)=3\ \mathrm{s^{-1}}`},
        {text:'With R = 0.30/s² the remaining error equals slope divided by Kv.',math:String.raw`e_\infty=0.30/3=0.100\ \mathrm m`},
      ],
      check:'The closed-loop characteristic polynomial is s³ + 8s² + 24s + 36. The cubic stability inequality 8·24 > 36 is satisfied.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A continuous-time closed-loop characteristic polynomial depends on a positive real control gain K. Find the upper endpoint of the connected interval of asymptotic stability starting just above K = 0. Report the endpoint value itself even though strict stability excludes it.',
      math:String.raw`p(s)=s^3+5s^2+(8+K)s+8K`,
      label:'Upper gain endpoint', unit:'', value:40/3, abs:0.005,
      slips:[
        {value:5,feedback:'The gain also increases the s coefficient. Include both occurrences in the third-order stability inequality.'},
        {value:0,feedback:'The zero-gain boundary is the lower endpoint. Find the other value at which the Routh column reaches zero.'},
      ],
      hint:'For positive coefficients compare the product of the s² and s coefficients to the constant term.',
      solution:[
        {text:'For K > 0 the nontrivial Routh first-column entry determines the upper bound.',math:String.raw`[5(8+K)-8K]/5=(40-3K)/5>0`},
        {text:'Solve the strict inequality and identify the requested endpoint.',math:String.raw`0<K<40/3,\qquad K_{\rm upper}=13.3333`},
      ],
      check:'At the endpoint the polynomial factors as (s + 5)(s² + 64/3), giving an imaginary pair rather than asymptotic decay.',
    }},
  ],
} satisfies Assessment
