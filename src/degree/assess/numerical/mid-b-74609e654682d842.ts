import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Numerical methods · Midterm B', minutes:100,
  description:'Check the domain, the norm and the stopping rule before interpreting a result. Carry unrounded intermediate values. Quantities without units are dimensionless.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'The speed predicted by a model is proportional to the square root of a measured pressure drop. Upstream pressure is 480 kPa and downstream pressure is a fixed exact 475 kPa. At this operating point, find the relative condition number of predicted speed with respect to upstream pressure alone.',
      math:String.raw`v=C\sqrt{p-475},\qquad C>0,\quad \kappa_p=\left|\frac{p}{v}\frac{dv}{dp}\right|`,
      label:'Relative condition number', unit:'', value:48, abs:0.03,
      slips:[
        {value:0.5,feedback:'The square root alone has this condition number with respect to pressure difference. The input is the much larger upstream pressure.'},
        {value:96,feedback:'That is the relative condition of the difference alone. The square root halves the first-order relative response.'},
      ],
      hint:'Differentiate before substituting the pressure. The constant C drops out of the relative sensitivity.',
      solution:[
        {text:'The derivative of the square root contributes half the reciprocal square root.',math:String.raw`\kappa_p=\left|\frac{p}{C\sqrt{p-475}}\frac{C}{2\sqrt{p-475}}\right|`},
        {text:'A 0.01% change in the upstream pressure alone changes the drop by 0.048 kPa, or 0.96%. Taking the square root halves this relative change to first order.',math:String.raw`\frac{dv}{v}=\frac{dp}{2(p-475)}=\frac{p}{2(p-475)}\frac{dp}{p}`},
        {text:'At the nominal point the pressure difference is only 5 kPa.',math:String.raw`\kappa_p=480/(2\cdot5)=48`},
      ],
      check:'A 0.01% perturbation of upstream pressure produces roughly 0.48% change in speed locally. If that perturbation approaches the 5 kPa gap, a linear estimate becomes unreliable.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A linear solve uses the supplied factors with PA = LU. The original right-hand side is b. Find the first component of x in Ax = b.',
      math:String.raw`P=\begin{bmatrix}0&1\\1&0\end{bmatrix},\quad L=\begin{bmatrix}1&0\\1/4&1\end{bmatrix},\quad U=\begin{bmatrix}8&4\\0&-3\end{bmatrix},\quad b=\begin{bmatrix}-7\\12\end{bmatrix}`,
      label:'First component', unit:'', value:-1/6, abs:0.0003,
      slips:[
        {value:17/12,feedback:'This is the first coordinate obtained if the original right-hand side is left unpermuted.'},
        {value:10/3,feedback:'This is the second component. Use it in the top row of the upper triangular system.'},
      ],
      hint:'Follow the row permutation on the loads before solving the two triangular systems.',
      solution:[
        {text:'Permute b and solve Ly = Pb.',math:String.raw`Pb=(12,-7)^T,\qquad y=(12,-7-12/4)^T=(12,-10)^T`},
        {text:'Use the second row of U first, then its first row.',math:String.raw`x_2=10/3,\qquad x_1=(12-4x_2)/8=-1/6`},
        {text:'Check the solution against the unpermuted equations.',program:{source:'x, y = -1/6, 10/3\nprint(round(2*x - 2*y, 5), round(8*x + 4*y, 5))',output:'-7.0 12.0',explain:'The reconstructed matrix is PᵀLU. Verifying against the original right-hand side catches an omitted row swap.'}},
      ],
      check:'The reconstructed first row of A is (2, −2). Its product with the result is −7, which checks the original load order.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A stationary iteration has a diagonal error propagation matrix with entries 0.40 and −1.02. Assume exact arithmetic and an initial error with nonzero components in both directions. What will happen after enough sweeps?',
      correct:1,
      options:[
        {text:'Both components decay because their arithmetic mean has magnitude below one.',feedback:'Each eigencomponent evolves separately. An average cannot control a growing component.'},
        {text:'The second component alternates sign and grows in magnitude, eventually dominating.',feedback:'Its multiplier is negative and has magnitude above one. The first multiplier shrinks its component.'},
        {text:'The second component alternates sign while shrinking because its multiplier is negative.',feedback:'Sign alternation and magnitude decay are separate properties. The magnitude exceeds one here.'},
        {text:'The two components cancel, giving convergence.',feedback:'The components point along independent axes. Opposite signs on distinct axes cannot give the zero vector.'},
      ],
      hint:'Write each component after n sweeps and inspect the magnitude of each power.',
      solution:[
        {text:'A diagonal propagation matrix updates the two components separately.',math:String.raw`e_n=\big(0.40^n e_{0,1},\,(-1.02)^n e_{0,2}\big)^T`},
        {text:'The second magnitude grows by 2% per sweep. The first magnitude tends to zero, so a temporarily decreasing total norm could be misleading.'},
      ],
      check:'If the second component were initially exactly zero it would remain zero in exact arithmetic. The stated initial condition excludes this exception.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A fixed-point map carries a closed interval into itself and has a contraction constant no greater than 0.70 there. Two successive iterates in the interval differ by 0.018 mm. Using only this information, find the standard geometric-tail upper bound on the distance from the newer iterate to the fixed point.',
      label:'Error bound', unit:'mm', value:0.042, abs:0.00005,
      slips:[
        {value:0.06,feedback:'This includes the step already taken and bounds the older iterate. The newer point has one less term in its tail.'},
        {value:0.0126,feedback:'This is the bound on the next step only. Sum every remaining step.'},
      ],
      hint:'Bound the next step by the observed difference times the contraction constant. Sum the tail starting there.',
      solution:[
        {text:'If the current step is 0.018 mm, the next is at most 0.0126 mm.',math:String.raw`|x_{n+1}-x_n|\le0.70(0.018)`},
        {text:'The 0.018 mm step has already been taken. Starting from its newer endpoint, bound the remaining distance by the sum of future steps. Each is at most 70% of the previous one.',math:String.raw`|x_*-x_n|\le 0.0126+0.00882+\cdots\quad(\mathrm{mm})`},
        {text:'The distance remaining is bounded by an infinite geometric series.',math:String.raw`|x_*-x_n|\le\sum_{j=1}^{\infty}0.018(0.70)^j=\frac{0.0126}{1-0.70}=0.042\ \mathrm{mm}`},
      ],
      check:'The bound becomes sharp for a positive affine contraction with multiplier 0.70 and steps all in the same direction.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two coupled residuals appear in a scaled equilibrium model. Starting from (1, 2), take one full Newton step with the exact Jacobian. Return the new x coordinate, without damping.',
      math:String.raw`F(x,y)=\begin{bmatrix}x^2+y-4\\x+y^2-5\end{bmatrix}`,
      label:'Updated x', unit:'', value:11/7, abs:0.002,
      slips:[
        {value:4/7,feedback:'This is the correction to x. Add it to the starting coordinate.'},
        {value:1.5,feedback:'This holds y fixed in the first equation. The coupled Newton correction must also preserve the second linearized equation.'},
      ],
      hint:'Evaluate the residual vector and solve the two linearized equations for the correction. Even a zero residual row constrains that correction.',
      solution:[
        {text:'Use one row per residual and one column per unknown. The Newton correction cancels the present residual to first order. Both derivatives must be evaluated at the same original point.',math:String.raw`J=\begin{bmatrix}2x&1\\1&2y\end{bmatrix},\quad F(x+\Delta x,y+\Delta y)\approx F+J\Delta`},
        {text:'The current residual is (−1, 0). The Newton system uses its negative.',math:String.raw`\begin{bmatrix}2&1\\1&4\end{bmatrix}\begin{bmatrix}\Delta x\\\Delta y\end{bmatrix}=\begin{bmatrix}1\\0\end{bmatrix}`},
        {text:'The second equation gives Δx = −4Δy. Substitution gives both updates.',math:String.raw`\Delta x=4/7,\quad\Delta y=-1/7,\quad x_{\rm new}=11/7`},
        {text:'Verify both residuals at the updated point.',program:{source:'x, y = 1 + 4/7, 2 - 1/7\nprint(round(x*x + y - 4, 6), round(x + y*y - 5, 6))',output:'0.326531 0.020408',explain:'The residual vector shrank but has not vanished. One full Newton step solves only the linearized system.'}},
      ],
      check:'The new residual is (16/49, 1/49). Those are exactly the quadratic terms left after canceling the linearized residual.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A nonlinear least-squares fit uses residuals defined as prediction minus observation. At current parameters β, the residual is r and its Jacobian is J. A Gauss–Newton update adds a correction d to β. Which problem gives the ordinary unweighted correction before any line search?',
      correct:3,
      options:[
        {text:'Minimize the norm of r − Jd.',feedback:'With the given residual convention and an additive update, the linearized prediction is r + Jd. This sign reverses the step.'},
        {text:'Minimize the norm of Jd alone.',feedback:'That would accept a zero correction without measuring whether it reduces the existing mismatch.'},
        {text:'Set the norm of each residual derivative to zero.',feedback:'A residual can have nonzero derivative at a least-squares optimum. The aggregate objective is what must be stationary.'},
        {text:'Minimize the squared Euclidean norm of r + Jd.',feedback:'The first-order residual approximation is fitted to zero over all observations.'},
      ],
      hint:'Write the first-order Taylor approximation to the residual at β + d before forming the sum of squares.',
      solution:[
        {text:'A linear expansion gives the local residual model.',math:String.raw`r(\beta+d)\simeq r(\beta)+Jd`},
        {text:'Minimize its squared norm. At a minimizer the linearized residual is orthogonal to every column of J.',math:String.raw`J^T(r+Jd)=0`},
      ],
      check:'A small correction can arise from poor sensitivity as well as a good fit. Check the actual nonlinear residual after applying the step.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A natural cubic spline passes through (0, 0), (1, 2) and (3, 3). Write Mᵢ for its second derivative at knot i, indexed from zero. Use the stated interior equation and the natural end conditions. What value does the spline have at x = 2?',
      math:String.raw`h_0M_0+2(h_0+h_1)M_1+h_1M_2=6\left(\frac{y_2-y_1}{h_1}-\frac{y_1-y_0}{h_0}\right)`,
      label:'Spline value', unit:'', value:2.875, abs:0.003,
      slips:[
        {value:2.5,feedback:'This is the straight chord midpoint. The interior second derivative adds curvature.'},
        {value:2.125,feedback:'The interval is concave down and therefore lies above its chord. Check the sign of the curvature correction.'},
      ],
      hint:'Solve for the interior second derivative. On a cubic segment, midpoint value equals the chord midpoint less h² times the sum of endpoint second derivatives divided by 16.',
      solution:[
        {text:'The outside second derivatives vanish. The interval lengths are one and two.',math:String.raw`6M_1=6(1/2-2)=-9,\quad M_1=-1.5`},
        {text:'For a cubic, expand about the interval midpoint. Averaging its two endpoint values cancels the odd terms. The midpoint curvature equals the mean endpoint curvature because the second derivative is linear.',math:String.raw`\frac{y_L+y_R}{2}=S_{\rm mid}+\frac{h^2}{8}S''_{\rm mid},\qquad S''_{\rm mid}=\frac{M_L+M_R}{2}`},
        {text:'Evaluate the midpoint identity on the second interval, which has length two.',math:String.raw`S(2)=\frac{2+3}{2}-\frac{2^2}{16}(-1.5+0)=2.875`},
      ],
      check:'On 1 ≤ x ≤ 3 the cubic is 2 + 1.5t − 0.75t² + 0.125t³ with t = x − 1. It recovers both endpoint values and the required second derivatives.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A nonsingular linear system has a supplied infinity-norm condition bound of 240. The load vector has infinity norm 150 N. Its computed residual has infinity norm 0.0015 N. Use the normwise condition bound based on relative residual to give the upper bound on relative solution error as a percentage of the exact solution norm.',
      label:'Relative error bound', unit:'%', value:0.24, abs:0.0004,
      slips:[
        {value:0.001,feedback:'This is the percentage relative residual. The condition bound can amplify it.'},
        {value:0.0024,feedback:'That is the dimensionless bound before expressing it as a percentage.'},
      ],
      hint:'Use the same norm for both load and residual, then multiply the dimensionless ratio by the condition bound.',
      solution:[
        {text:'The relative residual is ten parts per million.',math:String.raw`\|r\|_\infty/\|b\|_\infty=0.0015/150=10^{-5}`},
        {text:'Apply the condition bound and convert to a percentage.',math:String.raw`100\frac{\|x-\hat x\|_\infty}{\|x\|_\infty}\le100(240)(10^{-5})=0.24\%`},
      ],
      check:'This bound can exceed the actual forward error. A 0.10% accuracy requirement would need a tighter certificate or a better solve.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A proposed bisection interval for the displayed residual is [1, 3]. The implementation reports opposite endpoint signs. Which conclusion is justified?',
      math:String.raw`f(x)=\frac{1}{x-2}`,
      correct:0,
      options:[
        {text:'The sign change gives no root because it crosses a pole.',feedback:'The numerator cannot vanish and x = 2 is outside the domain. Continuity on the bracket fails.'},
        {text:'A zero exists because both endpoint residuals are finite.',feedback:'Finite endpoints alone provide no continuity at interior points.'},
        {text:'The midpoint is the exact zero because the endpoint magnitudes match.',feedback:'At the midpoint the denominator is zero. The residual is undefined there.'},
        {text:'Bisection is valid if the midpoint is moved slightly off the pole.',feedback:'Changing one sample does not restore a continuous interval containing a sign change.'},
      ],
      hint:'Check the residual’s domain across the entire interval before applying a sign-change theorem.',
      solution:[
        {text:'The two endpoint values have different signs.',math:String.raw`f(1)=-1,\quad f(3)=1`},
        {text:'The denominator vanishes at 2, so the intermediate value theorem cannot be applied across the whole interval. On either side the numerator remains nonzero.'},
      ],
      check:'If an algorithm narrowed an interval around the pole, the residual magnitudes there would grow rather than approach zero.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'An overdetermined design matrix has full column rank but nearly dependent columns. Its 2-norm condition number is approximately 10⁷. A fit using the normal equations is sensitive to rounding. What is a sound first change while keeping exactly the same unweighted linear least-squares objective?',
      correct:2,
      options:[
        {text:'Replace the least-squares fit with exact interpolation of the first few observations.',feedback:'That discards data and changes the objective. It may also leave a poorly conditioned square system.'},
        {text:'Scale every observation residual by a different arbitrary number.',feedback:'This changes the relative weights and thus the fitted quantity.'},
        {text:'Use a QR factorization of the design matrix and solve its triangular problem.',feedback:'Orthogonal reduction preserves the residual norm and avoids explicitly squaring the condition number.'},
        {text:'Use the explicit inverse of the normal matrix before multiplying the right-hand side.',feedback:'Forming the Gram matrix already amplifies sensitivity. Explicit inversion does not recover information lost in that step.'},
      ],
      hint:'Compare the singular values of the design matrix with those of its Gram matrix.',
      solution:[
        {text:'For full column rank the normal matrix squares the singular values.',math:String.raw`\kappa_2(A^TA)=\kappa_2(A)^2\approx10^{14}`},
        {text:'An orthogonal change of coordinates preserves the Euclidean norm. QR reduces the same objective to a triangular solve without forming the Gram matrix.'},
      ],
      check:'QR avoids this extra amplification. Near-dependence can still make individual coefficients intrinsically uncertain.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A model is fit by ordinary least squares with an intercept using the three points (0, 2), (1, 5) and (2, 5). A fourth point (3, 8) is reserved for validation. Report the signed validation residual, defined as observation minus prediction.',
      label:'Validation residual', unit:'', value:1, abs:0.001,
      slips:[
        {value:-1,feedback:'The sign convention is observation minus prediction for this report.'},
        {value:0.3,feedback:'This includes the validation observation in the fit. Keep it outside the training sums.'},
      ],
      hint:'Center the first three points at their means. After fitting the slope, predict at x = 3 without updating the fit.',
      solution:[
        {text:'The training means are 1 and 4. The centered slope is the covariance sum divided by the squared x deviations.',math:String.raw`b=\frac{(-1)(-2)+0(1)+1(1)}{1+0+1}=1.5,\quad a=4-b=2.5`},
        {text:'Evaluate at the unused coordinate and subtract the prediction from its observation.',math:String.raw`r_v=8-(2.5+1.5\cdot3)=1`},
        {text:'Separate the training columns from the held-out pair.',program:{source:'x = [0, 1, 2]\ny = [2, 5, 5]\nb = sum((u-1)*(v-4) for u, v in zip(x,y)) / sum((u-1)**2 for u in x)\nprint(8 - (4 + b*(3-1)))',output:'1.0',explain:'Centering leaves the mean response fixed at x = 1. The fourth observation first enters in the final difference.'}},
      ],
      check:'The training residuals sum to zero. The held-out residual need not share that property because it did not influence the coefficients.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A quadratic lookup rule uses the three samples at x = 0, 1 and 2. Each measured ordinate has an independent hard error bound of ±0.040 mm. At x = 1.5, find the largest possible magnitude of the interpolated error due to measurement alone. Exclude approximation error in the underlying curve.',
      label:'Worst measurement error', unit:'mm', value:0.05, abs:0.00008,
      slips:[
        {value:0.04,feedback:'The interpolation weights sum to one but one weight is negative. Independent errors can align with the signs of the weights.'},
        {value:.04*Math.sqrt(.125**2+.75**2+.375**2),feedback:'A root-sum-of-squares expression concerns uncertainty under a statistical model. Here a hard worst-case bound is requested.'},
      ],
      hint:'Compute each Lagrange weight at the requested coordinate. Choose the error signs that make all weighted contributions point the same way.',
      solution:[
        {text:'The three weights sum to one and the leftmost is negative.',math:String.raw`(\ell_0,\ell_1,\ell_2)=(-1/8,\,3/4,\,3/8)`},
        {text:'Independent hard bounds permit opposite measurement signs. Sum weighted magnitudes.',math:String.raw`\max|\delta p|=0.040(1/8+3/4+3/8)=0.050\ \mathrm{mm}`},
        {text:'Check all eight corners of the measurement interval.',program:{source:'w = [-1/8, 3/4, 3/8]\nworst = 0\nfor a in (-.04, .04):\n    for b in (-.04, .04):\n        for c in (-.04, .04):\n            worst = max(worst, abs(w[0]*a + w[1]*b + w[2]*c))\nprint(round(worst, 4))',output:'0.05',explain:'The interpolation is linear in each measurement, so the extrema over the box can be checked at its corners.'}},
      ],
      check:'Choosing the errors (−0.040, +0.040, +0.040) mm attains this bound. A common bias of 0.040 mm would produce only 0.040 mm error.',
    }},
  ],
} satisfies Assessment
