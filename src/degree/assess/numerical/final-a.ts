import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Numerical methods · Final A', minutes:160,
  description:'Verify short computations with an independent balance or limit. Distinguish a measured refinement trend from a guaranteed bound. All numerical schemes use the stated steps and dimensionless variables unless units are shown.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'Three velocity estimates use sample spacings h, h/3 and h/9. They read 6.860, 6.140 and 6.060 m/s. Every estimate includes the same known additive instrument bias of +0.050 m/s. Model the remaining error as C times the spacing to a single positive power p, with C and p unknown. Infer p from the readings and use it to estimate the unbiased speed at zero spacing. Report only the speed.',
      label:'Extrapolated speed', unit:'m/s', value:6, abs:0.0008,
      slips:[
        {value:6.05, feedback:'The zero-spacing limit of the measurements still includes the instrument bias.'},
        {value:6.01, feedback:'Removing the bias from the finest observation leaves a nonzero spacing error.'},
        {value:5.983333333333333, feedback:'The observed change ratio is nine. Using four for second order would assume step halving.'},
      ],
      hint:'Subtract successive observations. Both the physical speed and the common instrument bias disappear from the differences.',
      solution:[
        {text:'The ratio of successive differences identifies the exponent.', math:'\\frac{6.860-6.140}{6.140-6.060}=9=3^p\\quad\\Longrightarrow\\quad p=2'},
        {text:'At the finest spacing the error is one ninth of the preceding error. Remove this error and the common bias separately.', math:'v=6.060-\\frac{6.140-6.060}{9-1}-0.050=6.000\\ \\mathrm{m/s}'},
      ],
      check:'Adding back 0.050 m/s and the error sequence 0.810, 0.090, 0.010 m/s reproduces all three readings.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'At x = 10⁻⁹, a calculator forms two nearly equal reciprocals and subtracts them. Return the mathematical value of the displayed expression to within 0.000000002. Reformulate before evaluation.',
      math:String.raw`f(x)=\frac{1/(1-x)-1/(1+x)}{x}`,
      label:'Value', unit:'', value:2, abs:2e-9,
      slips:[
        {value:0,feedback:'Treating both reciprocals as exactly one erases the first-order change. Combine the fractions symbolically.'},
        {value:2.000000165480742,feedback:'This is the result of direct subtraction in typical binary64 arithmetic. The large common part of both reciprocals consumes the precision needed here.'},
      ],
      hint:'Give the two reciprocal terms a common denominator, simplify the numerator, then cancel the known nonzero factor.',
      solution:[
        {text:'The numerator simplifies without subtracting two rounded reciprocals.',math:String.raw`\frac1{1-x}-\frac1{1+x}=\frac{2x}{1-x^2}`},
        {text:'Cancel x and substitute. The correction to two is below the requested tolerance.',math:String.raw`f(10^{-9})=\frac2{1-10^{-18}}\simeq2`},
        {text:'Compare the original and simplified formulas in binary floating point.',program:{source:'x = 1e-9\ndirect = (1/(1-x) - 1/(1+x)) / x\nstable = 2/(1-x*x)\nprint(format(direct, ".9f"), format(stable, ".9f"))',output:'2.000000165 2.000000000',explain:'The direct approach subtracts numbers near one before magnifying the subtraction error by a billion.'}},
      ],
      check:'The exact excess is 2 × 10⁻¹⁸ divided by 1 − 10⁻¹⁸. The limiting value at zero is finite even though the original quotient is undefined there.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A logger gives force readings at 0, 0.10, 0.23, 0.40 and 0.50 s. The loading varies smoothly but the device cannot supply new readings. Which direct operation exactly integrates the piecewise-linear reconstruction through these samples?',
      correct:3,
      options:[
        {text:'Apply the usual composite Simpson weights using step 0.125 s.',feedback:'Those weights require equal spacing. The central measurement is at 0.23 s, not at the midpoint of the full record.'},
        {text:'Multiply the arithmetic average of all five samples by 0.50 s.',feedback:'Unequal intervals generally give different duration weights to different samples. Endpoints also have only one neighboring interval.'},
        {text:'Use a two-point Gaussian rule mapped to the full time interval.',feedback:'The required Gaussian nodes are not available. Interpolating new nodes adds a modeling step and still misses slope changes.'},
        {text:'Sum each adjacent sample average times its own time difference.',feedback:'The area of each linear segment is its trapezoid area. Variable widths are included explicitly.'},
      ],
      hint:'Each pair defines a line segment over a known time interval. Its area can be calculated independently of the other segments.',
      solution:[
        {text:'Integrate the line joining samples i and i + 1.',math:String.raw`I_i=(t_{i+1}-t_i)(F_i+F_{i+1})/2`},
        {text:'Summing these areas integrates the chosen reconstruction with no assumption of equal time spacing. The result has force times time units.'},
      ],
      check:'For a constant force the local widths telescope to 0.50 s. Accuracy for the unsampled true load would require more evidence.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'An approximate solution has residual r = b − A x̂. For the supplied system determine the exact correction to the first unknown, defined as x₁ − x̂₁. Use the residual equation instead of taking the residual itself as an error.',
      math:String.raw`A=\begin{bmatrix}1&1\\1&1.001\end{bmatrix},\qquad r=\begin{bmatrix}0\\0.0002\end{bmatrix}`,
      label:'First correction', unit:'', value:-0.2, abs:0.0003,
      slips:[
        {value:0.2,feedback:'This is the second correction. The first must cancel it in the first row.'},
        {value:0,feedback:'A zero first residual means that one linear combination is exact. It leaves the individual components coupled.'},
      ],
      hint:'Solve A times the correction equals r. Subtract the first row from the second to expose the weak direction.',
      solution:[
        {text:'Subtracting the residual equations isolates the second correction.',math:String.raw`0.001e_2=0.0002\quad\Rightarrow\quad e_2=0.20`},
        {text:'The unchanged sum from the first row fixes the first correction.',math:String.raw`e_1+e_2=0\quad\Rightarrow\quad e_1=-0.20`},
      ],
      check:'The image of (−0.20, 0.20) is (0, 0.0002). A small residual is compatible with a large component error for nearly dependent rows.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Advance the supplied initial-value problem from t = 1 to 1.25 using a single explicit midpoint Runge–Kutta step. Report the resulting y. Use the midpoint slope evaluated with both the intermediate time and intermediate state.',
      math:String.raw`y^\prime=2t-y,\qquad y(1)=3`,
      label:'Midpoint update', unit:'', value:2.84375, abs:0.0005,
      slips:[
        {value:2.75,feedback:'This is forward Euler from the initial slope. Recompute the slope halfway through the step.'},
        {value:2.8125,feedback:'This advances time to the midpoint but keeps the old state. Both arguments of the derivative must advance.'},
      ],
      hint:'Build the midpoint state from half a step of the initial slope, then use one full step of the new slope from the original state.',
      solution:[
        {text:'At the start the derivative is −1. The half-step predictor gives 2.875 at t = 1.125.',math:String.raw`k_1=2(1)-3=-1,\quad y_m=3+0.125 k_1=2.875`},
        {text:'Evaluate the derivative at the middle pair and use it for the full increment.',math:String.raw`k_2=2(1.125)-2.875=-0.625,\quad y_+=3+0.25 k_2=2.84375`},
        {text:'Trace the midpoint arguments and final update.',program:{source:'t, y, h = 1, 3, .25\ndef f(t, y):\n    return 2*t - y\nym = y + h*f(t, y)/2\nprint(ym, y + h*f(t+h/2, ym))',output:'2.875 2.84375',explain:'The second call uses the predicted midpoint state. The full step starts from the original y.'}},
      ],
      check:'The exact solution y = 2t − 2 + 3 exp(1 − t) gives about 2.83640 there. The one-step discrepancy is small but nonzero.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A scalar decay mode y′ = −λy has λ > 0. A trapezoidal time integrator gives the amplification factor shown. For λh = 20 and positive initial y, which statement correctly describes repeated steps?',
      math:String.raw`g=\frac{1-\lambda h/2}{1+\lambda h/2}`,
      correct:1,
      options:[
        {text:'The magnitude grows because the step exceeds the explicit Euler limit.',feedback:'That limit applies to another integrator. Evaluate the supplied factor for the trapezoidal rule.'},
        {text:'Sign alternates during a much slower decay than the exact mode.',feedback:'The factor is −9/11. Its magnitude is smaller than one but much larger than exp(−20).'},
        {text:'Values stay positive because the method is stable on decaying modes.',feedback:'Bounded amplification and sign preservation are different properties. The factor here is negative.'},
        {text:'The mode disappears to roundoff after the first step.',feedback:'The computed factor retains about 82% of the previous magnitude in each step.'},
      ],
      hint:'Separate the sign of g, the size of its magnitude and its agreement with the exact exponential.',
      solution:[
        {text:'Substitution yields a negative factor with magnitude below one.',math:String.raw`g=(1-10)/(1+10)=-9/11`},
        {text:'The continuous solution multiplies by a positive number near two billionths.',math:String.raw`e^{-20}\approx2.06\times10^{-9}`},
      ],
      check:'As λh grows, the trapezoidal factor approaches −1. The method can leave visible sign changes long after the exact transient has faded.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A dimensionless mode solver uses the shifted matrix B = A + I. Start from the column (0, 1), multiply by B twice and divide by the infinity norm after each product. Calculate the Rayleigh quotient of the original matrix A at the resulting vector.',
      math:String.raw`B=\begin{bmatrix}3&1\\1&2\end{bmatrix}`,
      label:'Rayleigh estimate for A', unit:'', value:(3+2)/2, abs:0.004,
      slips:[
        {value:3.5,feedback:'This is the quotient of B. The added identity contributes exactly one to the Rayleigh quotient for every nonzero vector.'},
        {value:2,feedback:'The first product has direction (1, 2), which gives 2 for the original matrix. Apply the shifted matrix once more before forming the quotient.'},
      ],
      hint:'Use the displayed matrix to generate the direction. Check which matrix the requested quotient belongs to.',
      solution:[
        {text:'The first product is the second column of B. Divide by its largest absolute entry.',math:String.raw`Bv_0=(1,2)^{\mathsf T},\qquad v_1=(1/2,1)^{\mathsf T}`},
        {text:'Both entries become equal in the second product.',math:String.raw`Bv_1=(5/2,5/2)^{\mathsf T},\qquad v_2=(1,1)^{\mathsf T}`},
        {text:'Remove the identity term when applying the original operator. The vector has squared Euclidean length two.',math:String.raw`Av_2=Bv_2-v_2=(3,2)^{\mathsf T},\qquad \rho_A=\frac{3+2}{1+1}=2.5`},
      ],
      check:'The residual is (0.5, −0.5), orthogonal to the trial vector. Its nonzero length shows why this two-product estimate need not equal an exact eigenvalue.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A second-order centered finite-difference model imposes u(0) = 3 and u′(1) = 0. A boundary node lies exactly at x = 1, with uniform spacing h. A ghost point is introduced only for the right boundary. Which relation imposes the stated derivative with a centered stencil?',
      correct:2,
      options:[
        {text:'Set the value at the boundary node to zero.',feedback:'A zero value is a Dirichlet condition and differs from a zero derivative.'},
        {text:'Copy the boundary value into the ghost node.',feedback:'This forces a zero one-sided difference between the boundary and ghost point. The centered stencil uses symmetric neighbors.'},
        {text:'Copy the adjacent interior value into the ghost node.',feedback:'The two symmetric values cancel in the centered derivative at the boundary node.'},
        {text:'Negate the adjacent interior value at the ghost node.',feedback:'An antisymmetric extension centers a zero value. A zero normal slope calls for symmetric values.'},
      ],
      hint:'Write the centered approximation at node N using one node to its left and one to its right.',
      solution:[
        {text:'Center the slope at x = 1.',math:String.raw`u_N^\prime\approx(u_{N+1}-u_{N-1})/(2h)=0`},
        {text:'Solve this equation for the ghost value before substituting it in any boundary row.',math:String.raw`u_{N+1}=u_{N-1}`},
      ],
      check:'A nonzero constant field satisfies the zero-slope relation at the right boundary. Enforcing a zero value there would incorrectly reject it.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A force residual F varies differentiably with displacement x on [1, 3] mm and has a root inside. Its derivative satisfies 16 ≤ F′ ≤ 28 N/mm everywhere there. At 2 mm the reported residual is +0.064 N. The evaluator can err by up to 0.016 N in either direction. What is the tightest guaranteed upper bound in micrometers on the distance from 2 mm to the root, using only these data?',
      label:'Location error limit', unit:'μm', value:5, abs:0, context:'length limit',
      limitFeedback:{
        below:"The true residual could be larger than reported. Pair the largest allowed residual with the gentlest slope and check how far away the root can lie.",
        above:"Even the gentlest allowed slope forces a crossing closer than this. Divide the largest possible residual by that slope, then convert the distance to micrometres."
      },
      slips:[
        {value:4, feedback:'This uses the central reading alone. The true residual could be higher.'},
        {value:3, feedback:'That result uses the low end of the residual interval. The largest distance requires the high end.'},
        {value:2.857142857142857, feedback:'A steep slope uses up the residual in less travel. Use the smallest allowable slope for the greatest distance.'},
      ],
      hint:'Bound the true residual first. Then identify the derivative that permits the longest travel to zero.',
      solution:[
        {text:'The true residual at the candidate is positive and lies in [0.048, 0.080] N. The increasing function must cross zero to the left.', math:'F(2)-F(x_*)=F\'(\\xi)(2-x_*)'},
        {text:'Use the upper residual and lower slope. The interval is wide enough to allow this separation.', math:'0\\le2-x_*\\le\\frac{0.080}{16}\\ \\mathrm{mm}=5\\ \\mathrm{\\mu m}'},
      ],
      check:'The straight line of slope 16 N/mm through (2 mm, 0.080 N) reaches zero at 1.995 mm. It realizes the bound.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'Two thermal cells advance together by forward Euler. Cell A stores 24 J/K and connects to three neighbors through 3, 5 and 4 W/K. Cell B stores 18 J/K and connects to two neighbors through 7 and 8 W/K. All fluxes use old temperatures and there are no other heat paths or sources. Find the largest common step that keeps every weight in both temperature averages nonnegative.',
      label:'Common time step limit', unit:'s', value:Math.min(24/(3+5+4),18/(7+8)), abs:0, context:'specified limit',
      limitFeedback:{
        below:"Both cells still give positive weight to their old temperatures. Increase the common step until the first of those weights reaches zero.",
        above:"At least one cell has a negative weight on its old temperature. For each cell, compare the step times its total conductance with its heat capacity."
      },
      slips:[
        {value:2,feedback:'That step puts cell A exactly at its limit. Apply it to cell B and check the weight left on B’s own temperature.'},
        {value:42/27,feedback:'Pooling the capacities and conductances treats the cells as one uniform body. Each temperature has its own update.'},
      ],
      hint:'Inspect the coefficient on each cell’s old temperature separately. Both rows use the same increment.',
      solution:[
        {text:'A path of conductance G gives its neighbor weight GΔt/C. Subtract all outgoing weights from one to obtain the weight on the cell itself.',math:String.raw`w_i=1-\frac{\Delta t}{C_i}\sum_j G_{ij}`},
        {text:'The two rows reach zero self-weight at different steps. Dividing J/K by W/K gives seconds.',math:String.raw`\Delta t_A=\frac{24}{3+5+4}=2\ \mathrm{s},\quad \Delta t_B=\frac{18}{7+8}=1.2\ \mathrm{s}`},
        {text:'Take the smaller limit, 1.2 s. Cell A retains weight 0.40 and cell B retains zero. All neighbor weights remain positive.'},
      ],
      check:'At 1.2 s the two neighbor weights of B are 7/15 and 8/15. Any larger step pushes their sum past one. Accuracy needs its own test.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'For the dimensionless residual below, a solver checks the interval [2, 5] for a strict endpoint sign change. A second solver starts ordinary Newton iteration at 4. In exact arithmetic, what does the endpoint test find and how does the Newton error relative to the root at 3 behave?',
      math:String.raw`f(x)=(x-3)^2(x+1),\qquad e_n=x_n-3`,
      correct:0,
      options:[
        {text:'No sign change. The error ratio tends to 1/2 from above.',feedback:'The simple factor stays positive. Its derivative affects a finite Newton step but leaves the limiting ratio for a double root.'},
        {text:'No sign change. Each step divides the error by exactly two.',feedback:'Exact halving would hold for a constant times the squared factor. The additional factor varies with x.'},
        {text:'No sign change. The ratio of successive errors tends to zero.',feedback:'The derivative vanishes at this repeated root. The usual quadratic convergence argument for a simple root fails.'},
        {text:'A sign change. The ratio of successive errors approaches 1/2.',feedback:'The squared factor vanishes at 3 without changing sign. The other factor is positive at both endpoints.'},
      ],
      hint:'Evaluate both endpoint signs. Divide the Newton correction by the current signed error before taking the limit.',
      solution:[
        {text:'Both endpoints are positive. Factoring the derivative leaves one power of the distance to 3.',math:String.raw`f(2)=3,\quad f(5)=24,\qquad f'(x)=(x-3)(3x-1)`},
        {text:'Substitute the derivative into the ordinary Newton update. For x above 3 the factor lies between 1/2 and 2/3, so the errors contract toward zero.',math:String.raw`\frac{e_{n+1}}{e_n}=1-\frac{x_n+1}{3x_n-1}=\frac{2(x_n-1)}{3x_n-1}`},
        {text:'The starting factor differs from the limiting one.',math:String.raw`\frac{e_1}{e_0}=\frac6{11},\qquad \lim_{x_n\to3}\frac{e_{n+1}}{e_n}=\frac12`},
      ],
      check:'Direct substitution gives x₁ = 4 − 5/11 = 39/11. Its distance to 3 exceeds half the initial distance.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An ideal drive model has the scaled cost shown for a continuously adjustable positive ratio r. Torque requires r ≥ 3, and the speed limit requires r ≤ 6. Find the minimum feasible cost.',
      math:String.raw`J(r)=r+\frac{4}{r}`,
      label:'Minimum cost', unit:'', value:13/3, abs:0.005,
      slips:[
        {value:4,feedback:'This is the unconstrained minimum at r = 2. The torque inequality excludes that ratio.'},
        {value:3,feedback:'This is the minimizing ratio. Evaluate the cost there.'},
      ],
      hint:'Find the unconstrained stationary point, then inspect the sign of the derivative on the feasible interval.',
      solution:[
        {text:'The positive stationary point is below the feasible lower endpoint.',math:String.raw`J^\prime=1-4/r^2,\quad J^\prime(2)=0,\quad J^\prime(r)>0\ \text{for }3\le r\le6`},
        {text:'The cost therefore increases across the entire feasible interval. Evaluate it at the left endpoint.',math:String.raw`J_{\min}=J(3)=3+4/3=13/3\approx 4.33333`},
      ],
      check:'At r = 6 the cost is about 6.667. A nonzero gradient at r = 3 is consistent with an optimum on an active constraint.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A fitted line uses an ordinary intercept and slope. Its residuals on the training observations sum to zero and have zero dot product with the training abscissas. A second-degree model gives a smaller training sum of squares. Which conclusion is justified?',
      correct:1,
      options:[
        {text:'The zero mean confirms the physical model behind the line.',feedback:'The intercept normal equation enforces zero training mean. It does not establish the mechanism.'},
        {text:'The two dot products verify the fitted line’s normal equations.',feedback:'The two orthogonality checks establish least-squares stationarity. Nested models can improve training error automatically.'},
        {text:'The smaller training sum identifies the quadratic as the better predictor.',feedback:'Extra flexibility cannot worsen the optimum training error. Prediction on unseen data is a separate comparison.'},
        {text:'The two zero dot products place every observation on the line.',feedback:'A nonzero vector can be perpendicular to both design columns when the number of observations exceeds their rank.'},
      ],
      hint:'Ask what the stationarity conditions force on residuals and what information remains outside those conditions.',
      solution:[
        {text:'The intercept and slope columns are a constant and x. The observed orthogonality gives the linear least-squares normal equations.',math:String.raw`A^Tr=0,\qquad A=[\mathbf1\ \ x]`},
        {text:'Adding a quadratic term retains every line as a special case. A lower training sum alone does not establish a gain for independent observations.'},
      ],
      check:'Residuals (1, −2, 1) are orthogonal to both (1, 1, 1) and (0, 1, 2). They illustrate how nonzero errors can pass both checks.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'At times 0, 0.020 and 0.040 s, measured positions each have independent bounded errors of ±0.010 mm. A three-point one-sided derivative is used at the first time. Find the worst possible velocity error due only to the measurement bounds. Exclude truncation error.',
      math:String.raw`D=\frac{-3x_0+4x_1-x_2}{2h}`,
      label:'Velocity error limit', unit:'mm/s', value:2, abs:0, context:'specified limit',
      limitFeedback:{
        below:"All three terms can reinforce each other. Give the two end readings errors of the same sign and the middle reading the opposite sign.",
        above:"That error exceeds what the readings can produce. Multiply the sum of absolute coefficients by the per-reading bound and divide by twice the sample spacing."
      },
      slips:[
        {value:0,feedback:'A common offset would cancel, but independent errors can have different signs.'},
        {value:Math.sqrt(26)*.01/.04,feedback:'A sum of squared weights is useful for uncorrelated random errors. Independent hard intervals permit simultaneous extremes.'},
      ],
      hint:'The derivative is linear in its samples. Pick each error sign to maximize the signed sum.',
      solution:[
        {text:'For independent hard bounds, the largest absolute error uses the sum of absolute weights.',math:String.raw`|\delta D|\le\frac{3+4+1}{2(0.020)}(0.010)=2.00\ \mathrm{mm/s}`},
        {text:'Assign the signs (−, +, −) to the three errors. Each weighted contribution is then positive, so the bound is attained.'},
      ],
      check:'A uniform measurement bias cancels because the signed weights sum to zero. Independent bounded errors are more demanding.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A lookup table uses linear interpolation of force against displacement. Across its usable range the magnitude of the second derivative is at most 4.0 N/mm². Each tabulated force can also have error up to 0.020 N independently. For an interior query the total worst-case error budget is 0.100 N. Using the supplied curvature bound, find the largest uniform spacing that certifies the budget.',
      math:String.raw`|f(x)-L_{\rm exact}(x)|\le M_2h^2/8`,
      label:'Certified spacing', unit:'mm', value:0.4, abs:0, context:'length limit',
      limitFeedback:{
        below:"This spacing leaves some error budget unused. Reserve the tabulated force uncertainty once, then let curvature use the rest.",
        above:"This grid cannot certify the force budget. At a midpoint, curvature error and equal shifts of both tabulated forces can reinforce one another."
      },
      slips:[
        {value:Math.sqrt(.2),feedback:'This allocates the whole budget to curvature and ignores errors at the nodes.'},
        {value:Math.sqrt(.12),feedback:'This subtracts two full node error allowances. Interior linear interpolation uses nonnegative weights summing to one.'},
      ],
      hint:'Allocate the interior effect of tabulated errors first. Both linear interpolation weights are nonnegative and sum to one.',
      solution:[
        {text:'The worst node error contribution is 0.020 N. This leaves 0.080 N for curvature.',math:String.raw`0.020+\frac{4h^2}{8}\le0.100`},
        {text:'Use the largest positive spacing satisfying the inequality.',math:String.raw`h\le\sqrt{8(0.080)/4}=0.400\ \mathrm{mm}`},
      ],
      check:'At 0.4 mm the curvature allowance is 0.080 N. The argument applies inside a cell, where the weights remain nonnegative.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A force sensor is modeled by the cubic below, with x the numerical coordinate in meters. Use two-point Gauss–Legendre quadrature to estimate the work from x = −1 to x = 3 for motion along the force. The rule on [−1, 1] uses nodes ±1/√3 and weights one.',
      math:'F(x)=(3+2x^3)\\,\\mathrm N',
      label:'Work', unit:'J', value:52, abs:0.04,
      slips:[
        {value:26, feedback:'The two force readings sum to 26 N. Each reference weight still needs the physical half-width.'},
        {value:104, feedback:'A reference interval already has length two. Multiplying by the full physical width counts that length twice.'},
        {value:20, feedback:'This uses only the force at the middle of the interval. Evaluate the two mapped nodes separately.'},
      ],
      hint:'Map both ends of the reference interval before evaluating the force. Carry the derivative of that map into the weights.',
      solution:[
        {text:'Write x = c + at with c = 1 m and a = 2 m. The reference nodes remain symmetric about the physical midpoint.', math:'x_\\pm=1\\pm2/\\sqrt{3},\\qquad dx=2\\,dt'},
        {text:'Odd powers of the offset cancel in the pair. Its squared value is 4/3 at either node.', math:'F(x_-)+F(x_+)=6+2(2+6\\cdot4/3)=26\\ \\mathrm N'},
        {text:'Multiplying by the 2 m half-width gives 52 J.'},
        {text:'Map the two evaluation points and print both the unscaled sum and the work.', program:{"source":"from math import sqrt\na, b = -1.0, 3.0\nmid, half = (a+b)/2, (b-a)/2\nnodes = [mid + half*z for z in (-1/sqrt(3), 1/sqrt(3))]\nforce_sum = sum(3 + 2*x**3 for x in nodes)\nprint(f\"{force_sum:.3f} N\")\nprint(f\"{half * force_sum:.3f} J\")","output":"26.000 N\n52.000 J","explain":"The sum of the two force readings still has units of force. Multiplication by a length converts this quantity to work."}},
      ],
      check:'Direct integration gives 3x + x⁴/2 at the two limits. The difference is 52, as expected for a cubic under this rule.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'A particle receives a narrow force pulse with known edges and nonzero impulse. All other forces vanish. Both a full step and two half steps miss the pulse at every stage and give nearly identical states. How should the solver be checked?',
      correct:3,
      options:[
        {text:'Accept the step pair on the strength of their agreement.',feedback:'Both discretizations missed the same forcing. Their agreement supplies no evidence about its impulse.'},
        {text:'Raise the formal order while retaining the same stage times.',feedback:'Order theory requires a resolved smooth input. Reweighting the same zero samples still gives zero forcing.'},
        {text:'Apply the step-doubling correction factor to the error estimate again.',feedback:'The missing pulse is shared bias, so rescaling a tiny difference cannot recover its contribution.'},
        {text:'Check momentum change against an independently integrated force pulse.',feedback:'Include the forcing in the stage evaluations and compare the integrated impulse with an independent physical balance.'},
      ],
      hint:'Ask what information is present in either discrete calculation. Could both estimates miss the same event?',
      solution:[
        {text:'For a free mass the exact velocity increment due to the pulse equals impulse divided by mass.',math:String.raw`\Delta v=\frac1m\int F(t)\,dt`},
        {text:'If every stage samples zero, both numerical increments can vanish. Use event-aware subintervals or a known impulse and independently check the resulting momentum.'},
      ],
      check:'A pulse whose duration shrinks at fixed impulse still changes momentum by the same amount. That limit exposes the risk of relying only on a step-pair difference.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A dimensionless model obeys y′ = 2y², with y(0) = 0.50. Take one backward Euler step of length 0.16. The implementation chooses the solution branch that approaches the initial value as the step length decreases continuously to zero. What new value should it return?',
      label:'New value', unit:'', value:0.625, abs:0.0007,
      slips:[
        {value:2.5, feedback:'This root satisfies the step equation too. Follow it toward smaller steps and it grows without bound.'},
        {value:0.58, feedback:'This is the forward Euler estimate. The specified right side is evaluated at the new state.'},
        {value:0.5, feedback:'The initial derivative is positive. At the original state the implicit equation has a nonzero residual.'},
      ],
      hint:'Keep the step length h symbolic long enough to see which quadratic root has a finite limit.',
      solution:[
        {text:'Backward Euler requires y − 0.50 = 2hy². Both roots at the given step are positive.', math:'y_\\pm=\\frac{1\\pm\\sqrt{1-4h}}{4h}'},
        {text:'Multiply the smaller branch by the conjugate to reveal its limit. At h = 0.16 the square root is 0.60.', math:'y_-=\\frac{1}{1+\\sqrt{1-4h}}=\\frac{1}{1.60}=0.625'},
        {text:'Compare both roots at two step sizes. The second computation starts from the original state again.', program:{"source":"from math import sqrt\nfor h in (0.16, 0.01):\n    d = sqrt(1 - 4*h)\n    small = 1/(1+d)\n    large = (1+d)/(4*h)\n    for y in (small, large):\n        assert abs(y - 0.5 - 2*h*y*y) < 1e-12\n    print(f\"{h:.2f}: {small:.5f} {large:.5f}\")","output":"0.16: 0.62500 2.50000\n0.01: 0.50510 49.49490","explain":"Both branches satisfy the step equation. Only the smaller branch moves toward 0.50 as the step shrinks. An equation residual by itself cannot choose the branch."}},
      ],
      check:'The increase is 0.125. Substitution gives 0.32 × 0.625² = 0.125. The other root diverges as h approaches zero.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'Discretize the boundary problem shown with two interior nodes at x = 1/3 and 2/3 and the standard centered second difference. Find the discrete value at x = 2/3. All quantities are scaled.',
      math:String.raw`-u''(x)=6x,\qquad u(0)=1,\quad u(1)=0`,
      label:'Second interior value', unit:'', value:19/27, abs:0.0007,
      slips:[
        {value:1/3,feedback:'This connects the boundaries linearly. Include the nonzero source at both interior nodes.'},
        {value:10/27,feedback:'This solves the zero-boundary problem instead. Move the known left value to the right side of the first equation.'},
      ],
      hint:'Write a row for each interior node. Keep the minus sign on the differential operator and multiply the source by the square of the spacing.',
      solution:[
        {text:'The leading minus sign makes the central coefficient positive. Multiply by the spacing squared before moving either known boundary value to the right.',math:String.raw`-u_{i-1}+2u_i-u_{i+1}=6x_i h^2,\qquad h=1/3`},
        {text:'The left boundary contributes one to the first right-hand side.',math:String.raw`2u_1-u_2=1+2/9,\qquad -u_1+2u_2=4/9`},
        {text:'Add the first equation to twice the second to isolate the requested value.',math:String.raw`3u_2=19/9,\qquad u_2=19/27=0.703704`},
        {text:'Check the discrete rows using the manufactured cubic.',program:{source:'x = [i/3 for i in range(4)]\nu = [1-t**3 for t in x]\nr = [9*(2*u[i]-u[i-1]-u[i+1])-6*x[i] for i in (1,2)]\nprint(round(u[2], 7), max(map(abs, r)) < 1e-12)',output:'0.7037037 True',explain:'The check substitutes values from a continuous solution into the difference equations, independently of elimination.'}},
      ],
      check:'The exact solution 1 − x³ gives the same node value. The centered second difference reproduces the second derivative of a cubic at interior points.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'Four candidate designs have nominal costs 80, 82, 85 and 91 in ascending order. Their computed constraint margins, where nonnegative is feasible, are −0.10, 0.02, 0.08 and 0.14. Independent verification bounds every margin error by 0.04. Costs are exact. Which is the least costly candidate certified feasible by these bounds?',
      correct:0,
      options:[
        {text:'The design costing 85',feedback:'Its worst possible margin is 0.04. The cheaper designs have negative lower endpoints.'},
        {text:'The design costing 80',feedback:'Even its best possible margin is −0.06, so it is infeasible under the stated bounds.'},
        {text:'The design costing 82',feedback:'Its nominal margin is positive but its lower endpoint is −0.02. It cannot yet be certified.'},
        {text:'The design costing 91',feedback:'It has a larger lower margin but costs more than another certified design.'},
      ],
      hint:'Form a lower endpoint for each constraint margin before ranking the available costs.',
      solution:[
        {text:'The lower endpoints after accounting for bounded error are computed independently.',math:String.raw`(-0.10,0.02,0.08,0.14)-0.04\,\mathbf1=(-0.14,-0.02,0.04,0.10)`},
        {text:'Only the last two are nonnegative. Choose the smaller of their exact costs, 85.'},
      ],
      check:'The 82-cost design might be feasible. A tighter verification bound could change the ranking, so preserve its status as unresolved.',
    }},
  ],
} satisfies Assessment
