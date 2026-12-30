import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Differential equations · Midterm B', minutes:100,
  description:'Distinguish a numerical approximation from the trajectory of the stated equation. Keep the time origin of each switched input explicit. Treat variables as dimensionless unless a problem supplies units.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A scaled sensor obeys the law below, with time in seconds. Forward Euler repeats a 0.60 s step followed by a 0.10 s step. In exact arithmetic, compare the numerical and exact deviations x − 2 from equilibrium as the number of pairs grows.',
      math:'\\dot x=-4(x-2),\\qquad x(0)=5',
      options:[
        {text:'Both deviations decay without changing sign at any step.', feedback:'The longer step multiplies the numerical deviation by −1.40, reversing its sign and increasing its magnitude.'},
        {text:'Euler grows without bound. Exact decay is one-sided.', feedback:'The longer step amplifies the deviation, but the shorter step reduces it. Check their product before deciding growth.'},
        {text:'Euler alternates and decays at pair ends. Exact decay is one-sided.', feedback:'The multiplier over two steps is −0.84. Both sampled subsequences decay while the exact solution approaches two from above.'},
        {text:'Euler repeats a fixed cycle. Exact decay is one-sided.', feedback:'The two-step multiplier would need magnitude one for a nondecaying cycle. Its magnitude here is 0.84.'},
      ],
      correct:2,
      hint:'Shift the origin to equilibrium. Advance by one complete pair of steps before judging the long-term behavior.',
      solution:[
        {text:'The exact deviation z = x − 2 remains positive. Euler multiplies z by 1 − 4h.', math:'z(t)=3e^{-4t},\\qquad (1-4(0.60))(1-4(0.10))=-0.84'},
        {text:'At even steps the deviation has geometric decay with alternating sign. Each intervening value is a fixed finite multiple of the preceding even value.', math:'z_{2n}=3(-0.84)^n,\\qquad z_{2n+1}=-1.40z_{2n}'},
      ],
      check:'The first pair takes the deviation from 3 to −4.20 and then −2.52. A growing individual step can be part of a decaying sequence.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A normalized concentration relaxes to an equilibrium at 2 from above. For the separable equation below, find the first positive time at which y = 3.',
      math:String.raw`y'=4-y^2,\qquad y(0)=6`,
      label:'Elapsed time', unit:'', value:Math.log(2.5)/4, abs:0.0004,
      slips:[
        {value:Math.log(2.5),feedback:'The factor four comes from the distance between the roots of 4 − y². Retain it in the separated integral.'},
        {value:Math.log(5)/4,feedback:'This would start with the ratio (y − 2)/(y + 2) equal to one. Evaluate that ratio at the actual initial value.'},
      ],
      hint:'For y above two, consider the logarithm of the ratio (y − 2)/(y + 2). Its derivative along the solution is constant.',
      solution:[
        {text:'Since the requested state remains above 2, both y − 2 and y + 2 are positive along this segment. Separate variables and split the two linear factors to find the logarithm.',math:String.raw`\frac{dy}{4-y^2}=-\frac14\left(\frac1{y-2}-\frac1{y+2}\right)dy=dt`},
        {text:'Differentiate the log ratio using the differential equation.',math:String.raw`\frac{d}{dt}\ln\frac{y-2}{y+2}=\frac{4y'}{y^2-4}=-4`},
        {text:'The ratio starts at 1/2 and reaches 1/5 at the target.',math:String.raw`e^{-4t}=\frac{1/5}{1/2}=\frac25,\qquad t=\frac{\ln(5/2)}4\approx0.22907`},
      ],
      check:'The rate is negative for y > 2. The target is approached monotonically without crossing the equilibrium.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'In an exact differential model, the branch through x = 0, y = 2 is continued to x = 1. Find y there.',
      math:String.raw`(2x+y)\,dx+(x+2y)\,dy=0`,
      label:'Endpoint value', unit:'', value:(Math.sqrt(13)-1)/2, abs:0.002,
      slips:[
        {value:-(Math.sqrt(13)+1)/2,feedback:'This root belongs to the other branch. Check the sign selected at x = 0.'},
        {value:Math.sqrt(3),feedback:'This omits the xy term of the potential. Both partial derivatives contain a cross contribution.'},
      ],
      hint:'Recover a constant potential and then solve its quadratic equation for y. Check which sign gives the specified initial value.',
      solution:[
        {text:'Matching the two partial derivatives gives a potential of x² + xy + y². Its initial value is four.',math:String.raw`y^2+xy+x^2=4,\qquad y=\frac{-x\pm\sqrt{16-3x^2}}{2}`},
        {text:'The positive square-root branch gives y = 2 at zero. Its discriminant stays positive through x = 1.',math:String.raw`y(1)=\frac{-1+\sqrt{13}}{2}=1.3028`},
      ],
      check:'At the endpoint, 1 + y + y² = 4 and x + 2y = √13 is nonzero. The local graph remains regular.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A linear homogeneous second-order servo has constant coefficients and roots −2 and −7. A report claims that every solution starting at positive displacement returns to zero without crossing it. Which assessment is correct?',
      correct:0,
      options:[
        {text:'A sufficiently negative starting velocity can produce a crossing.',feedback:'A negative slow coefficient with larger positive fast coefficient starts above zero and eventually approaches zero from below.'},
        {text:'Two negative real roots keep the displacement positive.',feedback:'Real negative roots prevent repeated oscillation. A sum of exponentials with opposite coefficients can still change sign once.'},
        {text:'The two decay rates produce repeated crossings for arbitrarily large times.',feedback:'These real exponential basis functions have no periodic factor. At most one sign change can occur for a nonzero combination.'},
        {text:'Dominance of the slower decay preserves the initial sign.',feedback:'The rates alone cannot set the signs of the modal coefficients. The velocity initial condition controls the combination.'},
      ],
      hint:'Try a solution with a negative coefficient on the slowly decaying mode and a larger positive coefficient on the fast mode.',
      solution:[
        {text:'A counterexample can be constructed directly from the two basis functions.',math:String.raw`x(t)=2e^{-7t}-e^{-2t},\quad x(0)=1,\quad x'(0)=-12`},
        {text:'The sign changes once when the two magnitudes become equal.',math:String.raw`2e^{-5t}=1\quad\Rightarrow\quad t=\ln2/5`},
      ],
      check:'Factoring out the slow exponential leaves a constant plus a monotone exponential term. This structure permits a single crossing without sustained oscillation.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A normalized oscillator starts at rest at equilibrium and receives the nonpolynomial forcing below. Find y(π/4). You may use variation of parameters or the supplied zero-state formula.',
      math:String.raw`y''+y=\sec t,\quad y(0)=y'(0)=0,\quad y(t)=\int_0^t\sin(t-s)\sec s\,ds`,
      label:'Displacement', unit:'', value:Math.SQRT1_2*(Math.PI/4-.5*Math.log(2)), abs:0.0006,
      slips:[
        {value:Math.SQRT1_2*(Math.PI/4+.5*Math.log(2)),feedback:'The sine-difference formula subtracts the term involving tan s. Its integral from zero is positive.'},
        {value:Math.PI/4*Math.SQRT1_2,feedback:'This keeps only the first term of the expanded sine difference. Include the forcing-weighted term with cos t.'},
      ],
      hint:'Expand sin(t − s) into products before dividing by cos s. On this interval cos s stays positive.',
      solution:[
        {text:'The sine-difference identity reduces the integrand to a constant in s and a tangent.',math:String.raw`y(t)=\int_0^t(\sin t-\cos t\tan s)\,ds=t\sin t+\cos t\ln(\cos t)`},
        {text:'At t = π/4 the sine and cosine agree and ln(cos t) = −ln 2 / 2.',math:String.raw`y(\pi/4)=\frac{1}{\sqrt2}\left(\frac{\pi}{4}-\frac{\ln2}{2}\right)\approx0.31030`},
      ],
      check:'The solution has derivative zero at the origin. The formula uses positive cosine and is valid up to the forcing singularity at π/2.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A causal output has the Laplace transform below. Find the signal value at t = 2 using the repeated-pole and shift rules.',
      math:String.raw`Y(s)=\frac{3s+10}{(s+2)^3}`,
      label:'Output at t = 2', unit:'', value:14*Math.exp(-4), abs:0.00045,
      slips:[
        {value:6*Math.exp(-4),feedback:'The shifted numerator also has a constant residual. It contributes a quadratic term in time.'},
        {value:22*Math.exp(-4),feedback:'The inverse of a third-order pole includes t² divided by two factorial.'},
      ],
      hint:'Express the numerator as a multiple of s + 2 plus a remainder. Invert each resulting pole separately.',
      solution:[
        {text:'The numerator is 3(s + 2) + 4. The transform reduces to two terms of orders two and three.',math:String.raw`Y(s)=\frac{3}{(s+2)^2}+\frac{4}{(s+2)^3}`},
        {text:'Invert and substitute t = 2.',math:String.raw`y(t)=e^{-2t}(3t+2t^2),\qquad y(2)=14e^{-4}\approx0.25642`},
      ],
      check:'The high-s behavior is 3/s², consistent with a zero initial value and initial derivative three.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A normalized first-order filter and a second-order inertial model both receive a unit impulse at t = 1. Their states and ordinary forcing are otherwise bounded near the event. What jumps should appear in the two responses?',
      math:String.raw`u'+3u=\delta(t-1),\qquad 2v''+3v'+5v=\delta(t-1)`,
      correct:3,
      options:[
        {text:'Both u and v jump by one.',feedback:'The second-order equation converts an impulse to a velocity change. A displacement jump would create a derivative of an impulse.'},
        {text:'Both outputs stay continuous, and only their derivatives jump.',feedback:'Integrating the first-order equation gives a finite jump in u itself.'},
        {text:'u jumps by one and v jumps by one half, with continuous v′.',feedback:'The coefficient two multiplies v″. Integrating once controls the jump in v′, not in v.'},
        {text:'u jumps by one, v stays continuous and v′ jumps by one half.',feedback:'Only the highest-derivative term in each integrated balance can provide the specified impulse when the lower states stay bounded.'},
      ],
      hint:'Integrate each balance across an interval shrinking around t = 1. A bounded ordinary term contributes vanishing area.',
      solution:[
        {text:'In the first-order model the state jump equals the input impulse. In the second, a finite jump in v would introduce a δ′ term absent from the input.',math:String.raw`[u]=1,\qquad [v]=0`},
        {text:'With continuous displacement, integrate the second-order equation to recover the jump in velocity.',math:String.raw`2[v']+3[v]=1\quad\Rightarrow\quad [v']=1/2`},
      ],
      check:'The impulse changes the right-hand initial data. Away from the event each response follows its unforced differential equation.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A carriage slows under a constant resistance plus a term proportional to the square of its speed. In normalized variables x is speed and s is distance. The law below applies until a brake engages at x = 1. Find the distance traveled before the brake engages.',
      math:String.raw`x'=-\tfrac12(1+x^2),\qquad x(0)=4,\qquad s'=x,\quad s(0)=0`,
      label:'Distance to cutoff', unit:'', value:Math.log(17/2), abs:0.004,
      slips:[
        {value:2*(Math.atan(4)-Math.atan(1)),feedback:'This is the elapsed time before the brake engages. Weight each increment of time by the speed during that increment.'},
        {value:8*(Math.atan(4)-Math.atan(1)),feedback:'This uses the starting speed for the whole time. The carriage slows throughout the run.'},
        {value:2*Math.log(4),feedback:'This would hold for the quadratic term alone. Include the constant term when you express travel in terms of speed.'},
      ],
      hint:'Speed decreases throughout the run. Divide the distance rate by the speed derivative to find ds/dx. What expression has derivative 2x?',
      solution:[
        {text:'The speed falls without reversing, so each speed between four and one occurs once. Use those speeds as the integration limits.',math:String.raw`\frac{ds}{dx}=\frac{x}{-(1+x^2)/2}=-\frac{2x}{1+x^2}`},
        {text:'With u = 1 + x² the bounds go from 17 down to 2. The negative sign makes the distance positive.',math:String.raw`s=-\int_{17}^2\frac{du}{u}=\ln(17/2)\approx2.1401`},
      ],
      check:'Integrating time instead gives 2(arctan 4 − arctan 1) ≈ 1.081. The mean speed is about 1.98, between the two endpoint speeds.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A normalized displacement satisfies the free response below. Find the first positive time at which the displacement is greatest.',
      math:String.raw`x''+6x'+8x=0,\qquad x(0)=0,\qquad x'(0)=6`,
      label:'Peak time', unit:'', value:Math.log(2)/2, abs:0.0006,
      slips:[
        {value:Math.log(2),feedback:'The ratio of the modes evolves with the difference of the two exponents, here two.'},
        {value:.25,feedback:'The faster mode’s time constant alone does not locate the peak of their sum.'},
      ],
      hint:'Use both negative roots to fit the release data. The first maximum occurs where the derivative changes from positive to negative.',
      solution:[
        {text:'The characteristic roots are −2 and −4. Opposite coefficients enforce zero initial displacement, and the slope fixes their magnitudes.',math:String.raw`x(t)=3(e^{-2t}-e^{-4t})`},
        {text:'Set the derivative to zero and retain the positive solution.',math:String.raw`x'=6e^{-4t}(2-e^{2t})=0\quad\Rightarrow\quad t=\tfrac12\ln2\approx0.34657`},
      ],
      check:'The derivative changes from positive to negative there and never vanishes again at finite time. The peak displacement is 0.75.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A linear second-order equation with a unique solution has responses y₁ and y₂ to f and g, both starting at the same nonzero displacement and velocity. The homogeneous response y₀ starts at those values too. Which expression gives the response to f + g from those data for every f and g?',
      correct:1,
      options:[
        {text:'y₁ + y₂',feedback:'The forcing adds correctly, but the initial data are counted twice.'},
        {text:'y₁ + y₂ − y₀',feedback:'The homogeneous term changes no forcing and removes exactly one duplicated copy of the initial data.'},
        {text:'(y₁ + y₂)/2',feedback:'The initial data are restored, but the input is now the average of f and g.'},
        {text:'y₀ + y₁ − y₂',feedback:'The initial data agree but the second input has the wrong sign.'},
      ],
      hint:'Apply the linear operator to each candidate, then test the two initial conditions separately.',
      solution:[
        {text:'The homogeneous response makes no contribution to the applied forcing.',math:String.raw`L(y_1+y_2-y_0)=f+g-0`},
        {text:'Both displacement and velocity start with the same data in all three solutions. Their combination weights the initial data by 1 + 1 − 1 = 1.'},
      ],
      check:'Equivalently, sum the two zero-state responses y₁ − y₀ and y₂ − y₀, then add one copy of the initial-state response.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'The normalized input u(t) is zero until t = 2. From then on it equals the running clock value t, so it switches on at height two. The system y′ + y = u starts at zero. Find y(3).',
      label:'Response at t = 3', unit:'', value:2-1/Math.E, abs:0.002,
      slips:[
        {value:1/Math.E,feedback:'This corresponds to a ramp that starts at height zero at t = 2. The stated ramp begins at height two.'},
        {value:2+1/Math.E**3,feedback:'This leaves the input active from time zero. Before t = 2 the state has remained at zero.'},
      ],
      hint:'Use local time v = t − 2 after the switch. The input is v + 2 in that local coordinate.',
      solution:[
        {text:'The post-switch equation is dy/dv + y = v + 2 with y(0) = 0 in local time. Its transform contains a ramp and a constant.',math:String.raw`Y_{\rm local}(s)=\frac{1/s^2+2/s}{s+1}=\frac{1}{s^2}+\frac1s-\frac1{s+1}`},
        {text:'Invert in the local coordinate. At t = 3 only one time unit has elapsed since the switch.',math:String.raw`y=v+1-e^{-v},\qquad y(3)=2-e^{-1}\approx1.63212`},
      ],
      check:'The value stays continuous at the switch while the derivative jumps from zero to two, matching the input jump.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two causal linear filters are connected in series with zero initial state. Their impulse responses are given below. A unit step reaches the first filter at t = 0. Find the first time at which the second output equals one half of its eventual value.',
      math:String.raw`h_1(t)=e^{-t}H(t),\qquad h_2(t)=2e^{-2t}H(t)`,
      label:'Half-response time', unit:'', value:-Math.log(1-Math.SQRT1_2), abs:0.002,
      slips:[
        {value:Math.log(2),feedback:'This is the half-response time of the first filter on its own. The second filter adds lag.'},
        {value:Math.log(2)/2,feedback:'This is the half-response time of the second filter for an immediate step at its own input. Here its input builds through the first filter.'},
      ],
      hint:'Convolve the two causal exponentials to obtain a combined impulse response. A unit step then integrates that response from zero.',
      solution:[
        {text:'For t ≥ 0, the impulse response of the series is the convolution of the two individual kernels.',math:String.raw`h(t)=\int_0^t2e^{-2(t-s)}e^{-s}\,ds=2(e^{-t}-e^{-2t})`},
        {text:'Integrate once for the step response. Its limiting value is one.',math:String.raw`y(t)=\int_0^t h(s)\,ds=1-2e^{-t}+e^{-2t}=(1-e^{-t})^2`},
        {text:'The first factor is nonnegative for positive time. Use the positive square root in the half-response equation.',math:String.raw`t=-\ln(1-1/\sqrt2)\approx1.22795`},
      ],
      check:'The impulse response stays positive for t > 0, so the step response increases through one half exactly once.',
    }},
  ],
} satisfies Assessment
