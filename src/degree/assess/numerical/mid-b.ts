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
        {text:'Use the second row of U first, then its first row.',math:String.raw`x_2=10/3,\qquad x_1=(12-4x_2)/8=-1/6\approx -0.166667`},
        {text:'Check the solution against the unpermuted equations.',program:{source:'x, y = -1/6, 10/3\nprint(round(2*x - 2*y, 5), round(8*x + 4*y, 5))',output:'-7.0 12.0',explain:'The reconstructed matrix is PᵀLU. Verifying against the original right-hand side catches an omitted row swap.'}},
      ],
      check:'The reconstructed first row of A is (2, −2). Its product with the result is −7, which checks the original load order.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A stationary iteration has a diagonal error propagation matrix with entries 0.40 and −1.02. Assume exact arithmetic and an initial error with nonzero components in both directions. What will happen after enough sweeps?',
      correct:1,
      options:[
        {text:'The mean multiplier has magnitude below one, so both errors decay.',feedback:'Each eigencomponent evolves separately. An average cannot control a growing component.'},
        {text:'The second error changes sign and grows to dominate the first.',feedback:'Its multiplier is negative and has magnitude above one. The first multiplier shrinks its component.'},
        {text:'The second error changes sign and shrinks toward zero.',feedback:'Sign alternation and magnitude decay are separate properties. The magnitude exceeds one here.'},
        {text:'The opposing signs cancel the two errors as the sweeps continue.',feedback:'The components point along independent axes. Opposite signs on distinct axes cannot give the zero vector.'},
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
      label:'Error bound', unit:'mm', value:0.042, abs:0, context:'length limit',
      limitFeedback:{
        below:"The remaining distance can be larger. Let successive steps point the same way, each 70% as long as the last. Sum all future travel.",
        above:"This is looser than the geometric bound. The newer iterate has already taken the measured step. Begin the tail with the next possible step."
      },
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
        {text:'The second equation gives Δx = −4Δy. Substitution gives both updates.',math:String.raw`\Delta x=4/7,\quad\Delta y=-1/7,\quad x_{\rm new}=11/7\approx 1.57143`},
        {text:'Verify both residuals at the updated point.',program:{source:'x, y = 1 + 4/7, 2 - 1/7\nprint(round(x*x + y - 4, 6), round(x + y*y - 5, 6))',output:'0.326531 0.020408',explain:'The residual vector shrank but has not vanished. One full Newton step solves only the linearized system.'}},
      ],
      check:'The new residual is (16/49, 1/49). Those are exactly the quadratic terms left after canceling the linearized residual.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A nonlinear least-squares fit uses residuals defined as prediction minus observation. At current parameters β, the residual is r and its Jacobian is J. A Gauss–Newton update adds a correction d to β. Which problem gives the ordinary unweighted correction before any line search?',
      correct:3,
      options:[
        {text:'Minimize the squared Euclidean norm of r − Jd.',feedback:'With the given residual convention and an additive update, the linearized prediction is r + Jd. This sign reverses the step.'},
        {text:'Minimize the squared Euclidean norm of Jd.',feedback:'That would accept a zero correction without measuring whether it reduces the existing mismatch.'},
        {text:'Set the norm of each residual gradient to zero.',feedback:'A residual can have nonzero derivative at a least-squares optimum. The aggregate objective is what must be stationary.'},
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
      label:'Relative error bound', unit:'%', value:0.24, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The specified condition estimate cannot certify such a small error. Normalize the residual by the load norm before applying the condition bound.",
        above:"This exceeds the requested estimate. Divide the norms in matching units, apply the condition bound and convert the resulting fraction to percent once."
      },
      slips:[
        {value:0.001,feedback:'This is the percentage relative residual. The condition bound can amplify it.'},
        {value:0.0024,feedback:'That is the dimensionless bound before expressing it as a percentage.'},
      ],
      hint:'Use the same norm for both load and residual, then multiply the dimensionless ratio by the condition bound.',
      solution:[
        {text:'The relative residual is ten parts per million.',math:String.raw`\|r\|_\infty/\|b\|_\infty=0.0015/150=10^{-5}`},
        {text:'Apply the condition bound and convert to a percentage.',math:'\\frac{\\|x-\\hat x\\|_\\infty}{\\|x\\|_\\infty}\\le240(10^{-5})=0.0024=0.24\\%'},
      ],
      check:'This bound can exceed the actual forward error. A 0.10% accuracy requirement would need a tighter certificate or a better solve.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A controller reports the residual below on [0, 1]. A bisection routine preserves opposite endpoint signs and stops when the interval is shorter than 10⁻⁶. Which statement best describes its output in exact arithmetic?',
      math:'f(x)=\\begin{cases}-2,&0\\le x<0.30\\\\1,&0.30\\le x\\le1\\end{cases}',
      options:[
        {text:'It localizes the jump, while every sampled residual has magnitude at least one.', feedback:'Opposite signs straddle 0.30 forever. The two possible values keep the residual separated from zero.'},
        {text:'It locates a root, since neither piece can diverge on this interval.', feedback:'Bounded values can still jump. The intermediate value argument needs continuity across the joining point.'},
        {text:'It must evaluate zero once the bracket width falls below the stated tolerance.', feedback:'The width tests input distance. Neither branch ever returns a residual of zero.'},
        {text:'It loses the sign bracket on the first iteration because the midpoint is positive.', feedback:'The negative left endpoint and positive midpoint supply the next smaller bracket.'},
      ],
      correct:0,
      hint:'Compare the set of possible residual values with the set of possible midpoint locations.',
      solution:[
        {text:'A negative output places the trial below 0.30. A positive residual places the trial at or above it.', math:'x_L<0.30\\le x_R,\\qquad x_R-x_L=2^{-k}'},
        {text:'The bracket becomes narrow enough at step 20. Throughout the run the only possible residuals are −2 and 1.', math:'\\min_{0\\le x\\le1}|f(x)|=1'},
      ],
      check:'Substitute the limiting location itself. By the second branch f(0.30) = 1.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'An overdetermined design matrix has full column rank but nearly dependent columns. Its 2-norm condition number is approximately 10⁷. A fit using the normal equations is sensitive to rounding. What is a sound first change while keeping exactly the same unweighted linear least-squares objective?',
      correct:2,
      options:[
        {text:'Fit the first few observations exactly by interpolation.',feedback:'That discards data and changes the objective. It may also leave a poorly conditioned square system.'},
        {text:'Rescale each row and its observation by a different factor.',feedback:'This changes the relative weights and thus the fitted quantity.'},
        {text:'Use QR on the design matrix and solve for the coefficients.',feedback:'Orthogonal reduction preserves the residual norm and avoids explicitly squaring the condition number.'},
        {text:'Invert the normal matrix and apply it to the transformed data.',feedback:'Forming the Gram matrix already amplifies sensitivity. Explicit inversion does not recover information lost in that step.'},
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
      prompt:'A quadratic interpolant uses measured heights at the dimensionless settings 0, 1 and 3. One reference offset of magnitude at most 0.030 mm affects all three equally. On top of that the individual reading errors have bounds 0.012, 0.024 and 0.036 mm in that order. All local signs may vary independently of one another and the reference. Find the largest possible magnitude of the height error at setting 2 due to measurement alone.',
      label:'Worst measurement error', unit:'mm', value:0.07, abs:0, context:'length limit',
      limitFeedback:{
        below:"The local errors can reinforce each other. Choose each error sign to match its interpolation weight, then shift the common reference in the same direction.",
        above:"That much shift is unattainable. Sum the signed weights for the common offset first. Use absolute weights only for the separate reading errors."
      },
      slips:[
        {value:0.04, feedback:'The local errors can contribute this much by themselves. Include the shift common to the three heights.'},
        {value:0.09, feedback:'Applying absolute weights to the reference separately assigns it opposite signs on different readings. There is just one reference.'},
        {value:0.062, feedback:'Putting all three local errors in the same direction wastes part of the available range. Check the sign of the weight at zero.'},
      ],
      hint:'Evaluate the three Lagrange weights at setting 2. Sum their signed coefficients on the reference before taking absolute values.',
      solution:[
        {text:'A quadratic that equals one at a node and zero at the other two gives the weight on that node.', math:'(\\ell_0,\\ell_1,\\ell_3)=(-1/3,1,1/3),\\qquad \\sum_i\\ell_i=1'},
        {text:'The reference therefore contributes at most 0.030 mm. Assign the local signs to agree with the weights.', math:'0.030+\\tfrac{0.012}{3}+0.024+\\tfrac{0.036}{3}=0.070\\ \\mathrm{mm}'},
        {text:'Enumerate extreme measurement records. Give every reading the same reference error in each record.', program:{"source":"from itertools import product\nweights = (-1/3, 1, 1/3)\nradii = (0.012, 0.024, 0.036)\nerrors = []\nfor sign, *local in product((-1, 1), repeat=4):\n    readings = [sign*0.030 + u*r for u,r in zip(local, radii)]\n    errors.append(sum(w*y for w,y in zip(weights, readings)))\nprint(len(errors), f\"{min(errors):.3f}\", f\"{max(errors):.3f}\")","output":"16 -0.070 0.070","explain":"There are four independent signs. The common offset has a single sign across the whole record. An affine response reaches an extreme at a corner of this box."}},
      ],
      check:'Use a positive reference and local errors −0.012, +0.024 and +0.036 mm. The combined error reaches the bound.',
    }},
  ],
} satisfies Assessment
