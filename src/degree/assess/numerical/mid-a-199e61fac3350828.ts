import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Numerical methods · Midterm A', minutes:100,
  description:'Use the specified method even when a closed form is available. Distinguish the numerical answer from a certificate for its error. Unless units are given, coordinates and residuals are scaled and dimensionless.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A camera model computes the dimensionless sag 1 − cos θ for a small nonzero angle in radians. A floating-point cosine rounds to 1 while sin(θ/2) and its square remain representable. Which expression is algebraically equivalent and avoids this cancellation?',
      correct:0,
      options:[
        {text:'Twice the square of sin(θ/2)',feedback:'The half-angle identity keeps the small quantity in a product without subtracting near-equals.'},
        {text:'Half the square of sin θ',feedback:'This agrees at leading order only. It introduces an additional factor of cos²(θ/2).'},
        {text:'The square of (1 − cos(θ/2))',feedback:'This still subtracts near-equals and scales as the fourth power of θ.'},
        {text:'The square of sin θ divided by (1 − cos θ)',feedback:'The denominator has the original cancellation. The quotient simplifies to 1 + cos θ where defined.'},
      ],
      hint:'Use a double-angle identity. Check both the leading small-angle term and equality at a larger test angle.',
      solution:[
        {text:'Rewrite the cosine in terms of a half-angle.',math:String.raw`\cos\theta=1-2\sin^2(\theta/2)`},
        {text:'This places the small difference on a scale that never requires rounding a cosine near one.',math:String.raw`1-\cos\theta=2\sin^2(\theta/2)\sim\theta^2/2`},
        {text:'Try a small angle and compare the two arithmetic paths.',program:{source:'from math import cos, sin\na = 1e-9\nprint(1 - cos(a), format(2 * sin(a / 2)**2, ".3e"))',output:'0.0 5.000e-19',explain:'The direct subtraction loses the entire sag. The half-angle expression retains the expected scale.'}},
      ],
      check:'At π/2 the exact sag is one. Half the square of the full sine would give only one half, exposing a leading-order approximation.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A numerical displacement solve uses the matrix below. The residual r = b − A x̂ is also given. Use the strict diagonal-dominance certificate with the infinity norm. Find the numerical upper bound supplied by this certificate for the largest absolute component error.',
      math:String.raw`A=\begin{bmatrix}8&-3&1\\2&5&-1\\-1&1&7\end{bmatrix},\quad r=\begin{bmatrix}-0.012\\0.006\\0.002\end{bmatrix}`,
      label:'Error bound', unit:'', value:0.006, abs:0.000008,
      slips:[
        {value:0.003,feedback:'The first row has a margin of four, but a different row has the smaller margin. The bound must cover any possible component of maximum error.'},
        {value:0.0024,feedback:'This divides by the smallest diagonal entry alone. Include the possible cancellation from off-diagonal terms.'},
      ],
      hint:'Consider the equation for a component whose error is largest in magnitude. Compute each diagonal magnitude less the sum of the other magnitudes in its row.',
      solution:[
        {text:'Row margins are positive, with the second the smallest.',math:String.raw`\delta=\min(8-3-1,\,5-2-1,\,7-1-1)=2`},
        {text:'Set e equal to the exact solution minus the computed one. In a row i where the error is largest, the other components cannot exceed its magnitude. Bound all possible cancellation in that row.',math:String.raw`r=Ae,\quad |r_i|\ge\left(|a_{ii}|-\sum_{j\ne i}|a_{ij}|\right)\|e\|_\infty`},
        {text:'For the largest error component the reverse triangle inequality bounds the corresponding residual from below.',math:String.raw`\|x-\hat x\|_\infty\le\|r\|_\infty/\delta=0.012/2=0.006`},
      ],
      check:'The bound covers the worst component independently of its position. An actual forward error can be smaller than this certificate.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Starting at x = y = 0, perform exactly two Gauss–Seidel sweeps in the order x then y for the given equations. Return y after the second sweep. Use each new value as soon as it is available.',
      math:String.raw`4x-y=8,\qquad 2x+5y=9`,
      label:'Second-sweep y', unit:'', value:0.9, abs:0.0005,
      slips:[
        {value:1,feedback:'Simultaneous updates in the second sweep would reuse x = 2. Use the new x from the start of that sweep.'},
        {value:10/11,feedback:'That is the converged value. The question fixes the number of sweeps.'},
      ],
      hint:'Solve the first row for x and the second for y. Write one ordered pair for each completed sweep.',
      solution:[
        {text:'The first sweep updates x and then uses it immediately.',math:String.raw`x_1=(8+0)/4=2,\quad y_1=(9-2x_1)/5=1`},
        {text:'Feed that y back into row one. Use x₂ for the next y.',math:String.raw`x_2=9/4,\qquad y_2=(9-2(9/4))/5=0.9`},
        {text:'Trace the sequential assignments.',program:{source:'x = y = 0\nfor _ in range(2):\n    x = (8 + y) / 4\n    y = (9 - 2 * x) / 5\nprint(x, y)',output:'2.25 0.9',explain:'The second statement reads the x assigned directly above it. Simultaneous assignment would implement a different sweep.'}},
      ],
      check:'The second row is satisfied after the sweep. The first row has left side 8.1 because y has changed since x was updated.',
    }},
    {week:'04',task:discrete({
      kind:'number',
      prompt:'A continuous monotone residual changes sign between 12 and 28 mm. Assume bisection always keeps a half interval containing the root and never lands exactly on it. The midpoint of the remaining interval is reported after n completed halvings. What is the smallest n guaranteeing location error no more than 0.015 mm based on interval width alone?',
      label:'Halvings', unit:'count', value:10, abs:0.001,
      slips:[
        {value:9,feedback:'After nine halvings the half-width is 0.015625 mm, just above the requested limit.'},
        {value:11,feedback:'This also makes the full interval width smaller than the tolerance. Only the distance to its midpoint must meet the limit.'},
      ],
      hint:'Write the width after n halvings. The farthest point from the reported midpoint is only half that width away.',
      solution:[
        {text:'The initial width is 16 mm. The midpoint has initial worst-case error 8 mm.',math:String.raw`8/2^n\le0.015`},
        {text:'Round the logarithmic count upward.',math:String.raw`n=\left\lceil\log_2(8/0.015)\right\rceil=10`},
      ],
      check:'After ten halvings the radius is 0.0078125 mm. One fewer gives 0.015625 mm, so the count is minimal for this certificate.',
    },{count:['halving','halvings','bisection','bisections','update','updates']})},
    {week:'05',task:{
      kind:'choice',
      prompt:'A root is bracketed on [0.2, 0.8] for a continuous residual. The physical model is valid only on this interval. At the current point a Newton proposal gives −0.1. Which step preserves both the physical domain and a sign-changing bracket? Assume one simple root and an available midpoint evaluation.',
      correct:3,
      options:[
        {text:'Accept the Newton proposal if its step is smaller than the current bracket width.',feedback:'A small move from near an endpoint can still cross the domain boundary. The proposed point is inadmissible.'},
        {text:'Reflect the proposal to +0.1 and evaluate the model there.',feedback:'The reflected point is still below the minimum physical coordinate of 0.2.'},
        {text:'Advance to the endpoint with the smaller residual and discard the other endpoint.',feedback:'A single endpoint loses the enclosing sign information and may provide no progress.'},
        {text:'Bisect the sign-changing interval until the root test passes.',feedback:'The midpoint is in the valid domain. This fallback preserves containment and reduces interval width.'},
      ],
      hint:'A safeguarded step needs a valid function evaluation and evidence that the root is still enclosed.',
      solution:[
        {text:'The Newton proposal falls outside the allowed range. The midpoint is admissible.',math:String.raw`x_m=(0.2+0.8)/2=0.5`},
        {text:'If the midpoint is not a root, its sign matches one old endpoint. Replace that endpoint and keep the other. Continuity then preserves a root in the shorter interval.'},
      ],
      check:'The new interval has width 0.3. Future Newton proposals can still be used when they are admissible and make adequate progress.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A linear spring calibration is constrained to pass through zero. Displacements of 1, 2 and 3 mm give measured forces of 9, 22 and 30 N. Relative least-squares weights in that order are 1, 4 and 1, supplied directly as multipliers of squared force residuals. Find the fitted stiffness.',
      math:String.raw`J(k)=\sum_i w_i(F_i-kx_i)^2`,
      label:'Stiffness', unit:'N/mm', value:(9+4*2*22+3*30)/(1+4*4+9), abs:0.012,
      slips:[
        {value:143/14,feedback:'This uses equal weights. The second squared residual has a weight of four.'},
        {value:(9+16*2*22+3*30)/(1+16*4+9),feedback:'The weights already multiply squared residuals. Squaring them again changes the objective.'},
      ],
      hint:'Differentiate the scalar objective with respect to stiffness. Each residual derivative brings in its displacement.',
      solution:[
        {text:'The weighted normal equation for one parameter has a positive denominator.',math:String.raw`\sum w_i x_iF_i=k\sum w_i x_i^2`},
        {text:'Evaluate both sums with the given weights.',math:String.raw`k=\frac{9+176+90}{1+16+9}=\frac{275}{26}=10.5769\ \mathrm{N/mm}`},
        {text:'Compute the two weighted sums without building a matrix.',program:{source:'data = [(1, 9, 1), (2, 22, 4), (3, 30, 1)]\na = sum(w*x*f for x, f, w in data)\nb = sum(w*x*x for x, f, w in data)\nprint(a, b, round(a/b, 5))',output:'275 26 10.57692',explain:'The denominator uses squared displacement because the unknown multiplies x inside each residual.'}},
      ],
      check:'The individual slopes are 9, 11 and 10 N/mm. The fit leans toward 11 because the second point has large weight and substantial leverage.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A natural cubic spline interpolates a strictly increasing instrument table. A reviewer claims both that every interpolated segment must be monotone and that the endpoint slopes must vanish. Which statement is correct?',
      correct:1,
      options:[
        {text:'Both conclusions follow from continuity of the first two derivatives.',feedback:'Smooth joining does not impose a sign on the slope or set its endpoint values.'},
        {text:'The endpoint second derivatives vanish, and monotonicity still needs a separate check.',feedback:'Natural boundary conditions set curvature terms to zero. A cubic can overshoot between increasing data values.'},
        {text:'The endpoint slopes vanish, while curvature may jump at an interior knot.',feedback:'Zero prescribed slopes would be a clamped condition. A cubic spline has continuous second derivative at simple interior knots.'},
        {text:'A piecewise cubic form guarantees monotonicity on each interval.',feedback:'A cubic can have two stationary points in one interval. Polynomial degree alone does not enforce monotonicity.'},
      ],
      hint:'Separate the natural end conditions from shape constraints inside each interval.',
      solution:[
        {text:'The natural end conditions act on second derivatives.',math:String.raw`S^{\prime\prime}(x_0)=S^{\prime\prime}(x_n)=0`},
        {text:'The first derivative on each cubic piece is a quadratic. Test its minimum on the interval to check for any negative slope.'},
      ],
      check:'Even a straight line through increasing points is a natural spline. Its endpoint slopes are nonzero, so zero slope cannot be a general consequence.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A load estimate uses F = kx³ with positive k. An exact instrument model gives displacements between 0.98 and 1.02 times a nominal x₀. Use the nonlinear expression to find the largest absolute relative deviation of F from kx₀³, as a percentage of that nominal force.',
      label:'Largest relative deviation', unit:'%', value:100*(1.02**3-1), abs:0.007,
      slips:[
        {value:6,feedback:'This is the first-order sensitivity estimate. Retain the higher powers of the finite perturbation.'},
        {value:100*(1-.98**3),feedback:'This checks only the lower endpoint. The two force deviations differ because the function is convex.'},
      ],
      hint:'Normalize by the nominal force. The only variable left is the ratio of the two displacements.',
      solution:[
        {text:'Monotonicity puts the extreme force values at the interval endpoints.',math:String.raw`F/F_0\in[0.98^3,1.02^3]=[0.941192,1.061208]`},
        {text:'Compare the two distances from the nominal ratio one.',math:String.raw`100\max(1-0.941192,1.061208-1)=6.1208\%`},
      ],
      check:'The first-order estimate of 6% lies between the two deviations. Positive curvature makes the upper excursion larger.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A nonsingular A has a factorization PA = LU with permutation matrix P. For a new right side b, which sequence solves Ax = b for every such factorization?',
      correct:2,
      options:[
        {text:'Solve Ly = b, then Ux = Py.',feedback:'The permutation acts on the original equations before elimination. It cannot generally move through L.'},
        {text:'Solve Uy = Pb, then Lx = y.',feedback:'That solves ULx = Pb. The factor product in the supplied relation is LU.'},
        {text:'Solve Ly = Pb, then Ux = y.',feedback:'Premultiplication by P permutes the right-hand side along with the rows. Substitution then proceeds in factor order.'},
        {text:'Solve Ly = b, then Uz = y and take x = Pz.',feedback:'A row permutation reorders equations. Applying it to the solution instead would reorder the variables.'},
      ],
      hint:'Apply the permutation to the entire original equation before introducing an intermediate vector.',
      solution:[
        {text:'Left multiplication permutes equations and the corresponding right-hand side.',math:String.raw`PAx=Pb\quad\Rightarrow\quad LUx=Pb`},
        {text:'Set y equal to Ux. Forward substitution through L precedes backward substitution through U.',math:String.raw`Ly=Pb,\qquad Ux=y`},
      ],
      check:'Verify with the original residual b − Ax. A small residual in an incorrectly permuted system could hide an ordering error.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'For the symmetric matrix and nonzero trial vector given, use the Rayleigh quotient as the eigenvalue estimate. Find the Euclidean norm of the unscaled eigenpair residual Av − λv using the original v.',
      math:String.raw`A=\begin{bmatrix}5&1\\1&3\end{bmatrix},\qquad v=\begin{bmatrix}2\\1\end{bmatrix}`,
      label:'Residual norm', unit:'', value:1/Math.sqrt(5), abs:0.0006,
      slips:[
        {value:0.2,feedback:'That is the residual norm for a unit-normalized input, or the squared norm for the original vector. Use the specified unscaled vector.'},
        {value:0.4,feedback:'This is the largest component magnitude. The requested norm combines both components.'},
      ],
      hint:'Form the scalar quotient from the dot products. Retain the original vector scale when forming the residual.',
      solution:[
        {text:'Choose the multiple of v closest to Av. At the minimum the remaining vector is perpendicular to v. This gives the quotient and explains why scaling the residual afterward would change the requested norm.',math:String.raw`v^T(Av-\lambda v)=0\quad\Rightarrow\quad\lambda=\frac{v^TAv}{v^Tv}`},
        {text:'Multiplying gives the image and the Rayleigh estimate.',math:String.raw`Av=(11,5)^T,\qquad \lambda=(2\cdot11+5)/(2^2+1^2)=5.4`},
        {text:'Subtract the predicted image, then use the Euclidean norm.',math:String.raw`r=(0.2,-0.4)^T,\quad\|r\|_2=\sqrt{0.2^2+0.4^2}=0.44721`},
      ],
      check:'The residual is orthogonal to the trial vector because 2(0.2) − 0.4 = 0. This is a check on the Rayleigh estimate even when the residual is nonzero.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A signed force residual is −18 N at displacement 2.0 mm and +42 N at 5.0 mm. Using only these two measurements, find the next secant estimate for the displacement at zero residual.',
      label:'Displacement', unit:'mm', value:2.9, abs:0.003,
      slips:[
        {value:3.5,feedback:'This is the bisection midpoint. The secant method uses the relative residual magnitudes.'},
        {value:4.1,feedback:'The zero lies closer to the smaller residual magnitude, at the lower displacement. Check the end from which you add the step.'},
      ],
      hint:'The secant is a straight line in displacement and residual. Find its slope and the zero of that line.',
      solution:[
        {text:'The secant slope uses both signed residuals.',math:String.raw`m=[42-(-18)]/(5-2)=20\ \mathrm{N/mm}`},
        {text:'Moving upward in displacement adds positive residual at this slope.',math:String.raw`x_{\rm next}=2-(-18)/20=2.90\ \mathrm{mm}`},
      ],
      check:'The estimated zero is inside the bracket. Another measurement is needed to establish the actual nonlinear residual there.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A source table gives values 1, 5 and 17 N at deflections 0, 1 and 3 mm respectively. Fit the unique polynomial of degree at most two through all three points. Evaluate it at 2 mm.',
      label:'Interpolated force', unit:'N', value:10.333333333333334, abs:0.012,
      slips:[
        {value:11,feedback:'This connects the last two samples by a straight line. The question calls for the global quadratic.'},
        {value:9,feedback:'This extends the straight line through the first two samples. The third value requires curvature.'},
      ],
      hint:'In Newton form use the first two interval slopes and divide their difference by the full span.',
      solution:[
        {text:'The first divided differences are 4 and 6 N/mm. Their difference divided by 3 mm gives the second divided difference.',math:String.raw`p(x)=1+4x+\tfrac23 x(x-1)`},
        {text:'At x = 2 the curvature correction contributes four thirds.',math:String.raw`p(2)=1+8+4/3=31/3=10.333\ \mathrm N`},
        {text:'Evaluate the same three data by a separate Lagrange construction.',program:{source:'x = [0, 1, 3]\nf = [1, 5, 17]\ns = 0\nfor i in range(3):\n    term = f[i]\n    for j in range(3):\n        if j != i:\n            term *= (2-x[j]) / (x[i]-x[j])\n    s += term\nprint(round(s, 6))',output:'10.333333',explain:'Each basis weight uses all nodes except its own. The second method reproduces the divided-difference value.'}},
      ],
      check:'At x = 3 the polynomial returns 17 N. Its upward curvature places the value at 2 below the straight chord value of 11 N.',
    }},
  ],
} satisfies Assessment
