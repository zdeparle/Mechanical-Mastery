import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Differential equations · Midterm A', minutes:100,
  description:'Use the variables and scales supplied in each model. Unless units are given, treat quantities as dimensionless. Track initial values through every transform and mark the interval on which a solution applies.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A normalized feedback model follows the initial-value problem below. Use two forward Euler steps with h = 0.25 to approximate y(0.5). Report the signed difference between that estimate and the supplied exact trajectory at the same time, estimated minus exact.',
      math:String.raw`y'=2t+1-y+t^2,\qquad y(0)=1,\qquad y_{\rm exact}=1+t^2`,
      label:'Signed error', unit:'', value:-0.109375, abs:0.00008,
      slips:[
        {value:0.109375,feedback:'The Euler path lies below the convex exact trajectory. Keep the requested estimate-minus-exact sign.'},
        {value:-0.125,feedback:'This uses the exact intermediate slope in the second increment. Euler evaluates the derivative at the numerical intermediate state.'},
      ],
      hint:'Tabulate t, the current numerical state and the slope before each step. Evaluate the exact trajectory only at the final time.',
      solution:[
        {text:'The initial derivative vanishes, leaving the first Euler value unchanged.',math:String.raw`y_1=1+0.25(0)=1,\qquad f(0.25,y_1)=0.50+1-1+0.25^2=0.5625`},
        {text:'Advance from that numerical state and compare with the supplied solution.',math:String.raw`y_2=1.140625,\qquad y_2-y_{\rm exact}(0.50)=1.140625-1.25=-0.109375`},
      ],
      check:'The Euler slope at the second step is larger than the exact slope at t = 0.25 because the numerical state is too low. It only partly recovers the first error.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A normalized load state obeys the autonomous equation below. Starting at y(0) = 1, what happens as t increases?',
      math:String.raw`y'=(y-2)^2(5-y)`,
      correct:3,
      options:[
        {text:'It increases through 2 and approaches 5.',feedback:'The double root at 2 is still an equilibrium. Smoothness makes trajectories through that point unique.'},
        {text:'It decreases away from 2 toward lower values.',feedback:'For y below 2 both factors on the right are positive.'},
        {text:'It reaches 2 at finite time and remains there.',feedback:'The smooth autonomous law is locally unique at 2. A solution arriving at finite time would coincide with the equilibrium solution locally backward as well.'},
        {text:'It increases toward 2 from below and never reaches it at finite time.',feedback:'The rate is positive up to 2. Uniqueness blocks crossing, and a lower limiting state would have positive derivative.'},
      ],
      hint:'Plot the direction between successive equilibrium values. Decide whether a smooth solution can pass through an equilibrium in finite time.',
      solution:[
        {text:'For 1 ≤ y < 2 the right side is positive. A polynomial rate is locally Lipschitz, so a trajectory initially below 2 cannot meet that equilibrium at a finite time.',math:String.raw`1\le y(t)<2,\qquad y'(t)>0`},
        {text:'The increasing bounded solution has a limit. If it were below 2 the rate would stay positive and bounded away from zero, contradicting convergence.'},
      ],
      check:'States just above 2 also move upward. The same equilibrium attracts on its lower side and repels on its upper side.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A perfectly mixed tank initially contains 18 L of liquid and 54 g of dissolved tracer. Tracer-free liquid enters at 2 L/min and well-mixed solution leaves at 3 L/min. Assume no reaction or deposition. Find the amount of tracer remaining at 6 min.',
      label:'Remaining tracer', unit:'g', value:16, abs:0.025,
      slips:[
        {value:36,feedback:'That keeps the concentration at its original value as liquid leaves. Fresh inflow also reduces concentration.'},
        {value:54*Math.exp(-1),feedback:'This uses a constant 18 L volume in the washout coefficient. The net outflow causes volume to fall.'},
      ],
      hint:'Track the amount A rather than concentration. Every minute the outgoing tracer equals the current concentration times the outflow rate.',
      solution:[
        {text:'While the tank contains liquid, V = 18 − t liters. The amount equation is linear and separable.',math:String.raw`\frac{dA}{dt}=-\frac{3A}{18-t},\qquad \ln\frac{A(t)}{54}=3\ln\frac{18-t}{18}`},
        {text:'At six minutes 12 L remain. Raise the volume ratio to the third power.',math:String.raw`A(6)=54(12/18)^3=16.0\ \mathrm g`},
      ],
      check:'The concentration falls from 3 g/L to 1.333 g/L. The model only applies while t < 18 min.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A damped mode satisfies the initial-value problem below. Find its signed displacement at t = π/4. The time variable is dimensionless.',
      math:String.raw`x''+4x'+8x=0,\qquad x(0)=3,\quad x'(0)=-2`,
      label:'Displacement', unit:'', value:2*Math.exp(-Math.PI/2), abs:0.0007,
      slips:[
        {value:-Math.exp(-Math.PI/2),feedback:'The derivative of the exponential envelope contributes at t = 0. Include it when fitting the sine coefficient.'},
        {value:2,feedback:'The damped mode has an exponential envelope. A sine at unit amplitude alone is insufficient.'},
      ],
      hint:'Find the complex characteristic roots and retain both real basis functions. Fit the slope by differentiating their common exponential factor as well.',
      solution:[
        {text:'The roots are −2 ± 2i. The initial value fixes the cosine coefficient.',math:String.raw`x(t)=e^{-2t}[3\cos(2t)+B\sin(2t)]`},
        {text:'At t = 0 the slope is −6 + 2B, so B = 2. At the requested time the cosine term vanishes.',math:String.raw`x(\pi/4)=2e^{-\pi/2}\approx0.41576`},
      ],
      check:'The fitted derivative at t = 0 is negative even though the sine coefficient is positive. The envelope supplies the initial decrease.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'For the forced linear oscillator below, choose the smallest listed trial space that can generate a particular solution by undetermined coefficients.',
      math:String.raw`y''+9y=t\cos(3t)`,
      correct:1,
      options:[
        {text:'A linear polynomial times each of cos(3t) and sin(3t)',feedback:'The operator annihilates the constant-amplitude harmonic terms and lowers the degree of each surviving polynomial by one.'},
        {text:'t times a linear polynomial on each of cos(3t) and sin(3t)',feedback:'The homogeneous roots ±3i have multiplicity one. Multiplication by t shifts the trial past the resonant harmonic.'},
        {text:'Constant multiples of t cos(3t) and t sin(3t)',feedback:'Applying the oscillator operator to these terms generates only constant-amplitude harmonics. The factor t on the forcing remains unmatched.'},
        {text:'A quadratic polynomial in t with no harmonic factor',feedback:'A constant-coefficient differential operator cannot turn a pure polynomial into a cosine forcing.'},
      ],
      hint:'For a trial y = P cos(3t) + Q sin(3t), inspect what the operator does to the highest power of t in P and Q.',
      solution:[
        {text:'The second derivative’s pure harmonic terms cancel 9y. The surviving coefficient expressions are derivatives of the polynomials.',math:String.raw`(D^2+9)y=(P''+6Q')\cos3t+(Q''-6P')\sin3t`},
        {text:'A linear right side needs a quadratic term in Q. One working pair lies in the shifted trial space.',math:String.raw`Q=t^2/12,\qquad P=t/36`},
      ],
      check:'Substitution gives P″ + 6Q′ = t and Q″ − 6P′ = 0. Any homogeneous solution can be added afterward.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A normalized first-order actuator has an initial offset and receives a delayed ramp. Use the step-shift property or a piecewise solution to find its response at t = 3. Here H denotes the unit step.',
      math:String.raw`y'+2y=4(t-1)H(t-1),\qquad y(0)=2`,
      label:'Response at t = 3', unit:'', value:3+Math.exp(-4)+2*Math.exp(-6), abs:0.00125,
      slips:[
        {value:3+Math.exp(-4),feedback:'This is the delayed zero-state response. The initial offset has a residual at t = 3.'},
        {value:5+3*Math.exp(-6),feedback:'The ramp response runs for only two time units. Shift the response itself while retaining the original clock for the initial condition.'},
      ],
      hint:'Split the freely decaying initial value from the ramp response starting at t = 1. Use time since activation for the latter.',
      solution:[
        {text:'After transforming, the initial value is unshifted. The delayed ramp contributes an exponential shift factor.',math:String.raw`Y(s)=\frac{2}{s+2}+e^{-s}\frac{4}{s^2(s+2)}`},
        {text:'The zero-state ramp response at elapsed time u is 2u − 1 + exp(−2u). Here u = 2.',math:String.raw`y(3)=2e^{-6}+3+e^{-4}=3.02327`},
      ],
      check:'At the switch the ramp-response term and its first derivative are both zero. The original decay continues smoothly through t = 1.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A linear time-invariant model starts from rest. Its causal impulse response is given below. A finite input equals 3 from t = 0 until t = 1 and zero afterward. Use convolution to find the output at t = 2.',
      math:String.raw`h(t)=t e^{-t}H(t)`,
      label:'Output at t = 2', unit:'', value:6/Math.E-9*Math.exp(-2), abs:0.0015,
      slips:[
        {value:3-6/Math.E,feedback:'That integrates the kernel over ages zero to one. By t = 2 even the newest part of the pulse has aged one unit.'},
        {value:3-9*Math.exp(-2),feedback:'This leaves the input on until t = 2. Limit the loading variable to the pulse duration.'},
      ],
      hint:'At t = 2 the response age is 2 minus the time of each input slice. Mark the support interval of the pulse before changing variables.',
      solution:[
        {text:'Only source times between zero and one contribute. Transform to the age u = 2 − τ.',math:String.raw`y(2)=3\int_0^1(2-\tau)e^{-(2-\tau)}\,d\tau=3\int_1^2u e^{-u}\,du`},
        {text:'Use the antiderivative −(u + 1) exp(−u).',math:String.raw`y(2)=3(2e^{-1}-3e^{-2})\approx0.98926`},
      ],
      check:'On this age interval the positive kernel lies between 2e⁻² and e⁻¹. The output lies between three times those values.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A normalized actuator state is proposed to follow y = tan(t + π/4). For the initial-value problem below, which statement describes the largest interval of this solution containing t = 0?',
      math:String.raw`y'=1+y^2,\qquad y(0)=1`,
      correct:0,
      options:[
        {text:'The unique solution through the data runs from −3π/4 to π/4, excluding both endpoints.',feedback:'The argument of the tangent stays between −π/2 and π/2 on that interval. Both endpoints are poles.'},
        {text:'The trajectory extends to every real time because the rate is a polynomial in y.',feedback:'The polynomial gives local uniqueness but cannot exclude escape to infinity in finite time.'},
        {text:'The interval is (−π/2, π/2) because these are the nearest tangent poles.',feedback:'Those are poles in the tangent argument. The time variable is shifted by π/4.'},
        {text:'The solution extends for all negative times and up to π/4 in positive time.',feedback:'The finite backward pole occurs when t + π/4 reaches −π/2.'},
      ],
      hint:'Check the derivative and initial value, then locate the two nearest poles in the shifted argument.',
      solution:[
        {text:'The tangent derivative matches the polynomial rate. Local uniqueness holds at every finite state.',math:String.raw`y'=\sec^2(t+\pi/4)=1+y^2,\quad y(0)=1`},
        {text:'The branch through the initial data is bounded in time by the neighboring poles.',math:String.raw`-\pi/2<t+\pi/4<\pi/2\quad\Rightarrow\quad -3\pi/4<t<\pi/4`},
      ],
      check:'The state is increasing throughout this interval. It diverges negatively at the backward endpoint and positively at the forward endpoint.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'In a normalized storage model, x is the positive distance remaining to a limit. It satisfies the separable law below while x > 0. Find the first time at which x falls to one ninth of its initial value.',
      math:String.raw`x'=-2t x^{3/2},\qquad x(0)=4`,
      label:'First time', unit:'', value:Math.SQRT2, abs:0.002,
      slips:[
        {value:1,feedback:'Integrating x to the power −3/2 contributes a factor of two. Keep it when matching the time integral.'},
        {value:2,feedback:'The separated equation determines t squared. Take the nonnegative square root for the first future time.'},
      ],
      hint:'Differentiate the inverse square root of x. This combination gives a simple time derivative.',
      solution:[
        {text:'For positive x the chain rule cancels the power in the rate.',math:String.raw`\frac{d}{dt}x^{-1/2}=t,\qquad x(t)^{-1/2}=\tfrac12+\tfrac12t^2`},
        {text:'One ninth of the initial x corresponds to three times its initial inverse square root.',math:String.raw`\tfrac32=\tfrac12+\tfrac12t^2\quad\Rightarrow\quad t=\sqrt2\approx1.414`},
      ],
      check:'The explicit solution is 4/(1 + t²)². It decreases for positive time and approaches zero without reaching it.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'For the differential form below and initial value y(0) = 2, which expression describes the solution graph near x = 0?',
      math:String.raw`(2xy+3)\,dx+(x^2+2y)\,dy=0`,
      correct:2,
      options:[
        {text:'x²y + 3x + y² = 0',feedback:'The gradient matches the supplied coefficients, but the constant must be the potential value at (0, 2).'},
        {text:'x²y + 3x + 2y = 4',feedback:'The y derivative of 2y is 2. The given coefficient needs a derivative contribution of 2y.'},
        {text:'x²y + 3x + y² = 4',feedback:'Both partial derivatives agree with the form and the potential equals four at the initial point. Its derivative with respect to y is nonzero there.'},
        {text:'xy² + 3x + y² = 4',feedback:'The x derivative would contain y² rather than 2xy. Check both partial derivatives.'},
      ],
      hint:'Integrate the coefficient of dx with respect to x. Use the coefficient of dy to fix the missing function of y and the initial point to set the constant.',
      solution:[
        {text:'The cross derivatives equal 2x, so the form is exact. An antiderivative of the x coefficient has a free y term.',math:String.raw`F=x^2y+3x+g(y),\qquad g'(y)=2y`},
        {text:'Use g = y². At the initial point F = 4 and Fy = 4, giving a local solution graph.',math:String.raw`x^2y+3x+y^2=4`},
      ],
      check:'Implicit differentiation gives an initial slope of −3/4, consistent with the differential form.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A stage is driven at 3 rad/s and its linear model in SI units is given below, with x in meters. Find the amplitude of the velocity after all transients have decayed.',
      math:String.raw`2x''+4x'+26x=12\cos(3t)`,
      label:'Velocity amplitude', unit:'m/s', value:36/Math.sqrt(208), abs:0.004,
      slips:[
        {value:12/Math.sqrt(208),feedback:'This is the steady displacement amplitude. Differentiating a sinusoid multiplies its amplitude by angular frequency.'},
        {value:4.5,feedback:'This uses the real stiffness imbalance alone. The damping term contributes an out-of-phase component.'},
      ],
      hint:'Write the steady complex displacement amplitude using the dynamic stiffness. Convert to velocity using the forcing frequency.',
      solution:[
        {text:'The real stiffness imbalance is 26 − 2(3²) = 8 N/m. The damping term contributes 12 N/m in quadrature.',math:String.raw`|X|=\frac{12}{\sqrt{(26-18)^2+(4\cdot3)^2}}=\frac{12}{\sqrt{208}}\ \mathrm m`},
        {text:'Velocity is the time derivative of the steady sinusoid.',math:String.raw`|V|=3|X|=36/\sqrt{208}=2.496\ \mathrm{m/s}`},
      ],
      check:'The mean viscous loss is c|V|²/2, which is positive. A sustained periodic drive must supply the same mean power.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A 2.0 kg stage follows a damped spring law in SI units. Just before t = 0 it is at rest at equilibrium. A positive impulse of 6.0 N·s acts at t = 0 and there are no further inputs. Find displacement at 0.50 s.',
      math:String.raw`2x''+8x'+8x=0\quad(t>0)`,
      label:'Displacement', unit:'m', value:1.5/Math.E, abs:0.0009,
      slips:[
        {value:3/Math.E,feedback:'The impulse sets the initial velocity. A repeated-root displacement from zero position also carries a factor of elapsed time.'},
        {value:1.5,feedback:'This linear extension of the impulse-induced velocity ignores the restoring and damping terms during the following half-second.'},
      ],
      hint:'Integrate the force balance over the event to set the right-hand initial data. The subsequent characteristic polynomial has a repeated root.',
      solution:[
        {text:'A finite impulse changes velocity by 6/2 = 3 m/s and leaves x continuous. For positive time both characteristic roots are −2.',math:String.raw`x(t)=(A+Bt)e^{-2t},\quad x(0^+)=0,\quad x'(0^+)=3`},
        {text:'The constants are A = 0 and B = 3 m/s. Evaluate with t in seconds.',math:String.raw`x(0.50)=3(0.50)e^{-1}=0.55182\ \mathrm m`},
      ],
      check:'Velocity is 3(1 − 2t)e⁻²ᵗ, which vanishes at 0.50 s. This reading is the positive maximum of the free response.',
    }},
  ],
} satisfies Assessment
