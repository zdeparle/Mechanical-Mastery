import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Multivariable calculus · Midterm A', minutes:100,
  description:'Keep exact components and bounds until the final numerical step. Use right-handed Cartesian axes. Sketch feasible regions and projected paths on scratch paper, and distinguish a direction from a unit direction. Unlabeled variables are dimensionless.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A positioning system can add an arbitrary correction vector c to the commanded displacement d. The corrected displacement must be perpendicular to the sensor axis n. Find the smallest possible magnitude of c. The components of d are in millimeters.',
      math:String.raw`\mathbf d=(8,-3,4),\qquad \mathbf n=(2,-2,1)`,
      label:'Smallest correction', unit:'mm', value:26/3, abs:0.009,
      slips:[
        {value:26,feedback:'The dot product with n uses an axis of length 3. Divide by its length to recover a distance.'},
        {value:26/9,feedback:'This is the coefficient multiplying n in the projection. The requested magnitude includes the length of n.'},
      ],
      hint:'The constraint fixes one component of the correction. Ask what adding any perpendicular component would do to its length.',
      solution:[
        {text:'Project the command onto the unit sensor direction. The correction must have the opposite component.',math:String.raw`\mathbf d\cdot\frac{\mathbf n}{|\mathbf n|}=\frac{16+6+4}{3}=\frac{26}{3}\ \mathrm{mm}`},
        {text:'Any perpendicular correction adds a nonnegative square to the length. Use just the negative projection.',math:String.raw`\mathbf c=-\frac{26}{9}\mathbf n,\qquad |\mathbf c|=\frac{26}3\ \mathrm{mm}`},
      ],
      check:'The corrected command is (20, 25, 10)/9 mm. Its scalar product with n vanishes.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Two flat surfaces meet along a straight seam. A probe is initially at their common point (1, 1, 1). Which displacement direction lets the probe move without leaving either surface?',
      math:String.raw`x+2y-z=2,\qquad 2x-y+z=2`,
      correct:2,
      options:[
        {text:'(1, 2, −1)',feedback:'That is normal to the first surface. Its dot product with the first normal is nonzero.'},
        {text:'(3, 1, 0)',feedback:'Adding the two normals gives another vector in their span. The seam direction must be perpendicular to both.'},
        {text:'(1, −3, −5)',feedback:'The dot product with each normal is zero. Translation along this direction preserves both equations.'},
        {text:'(1, −3, 5)',feedback:'The first equation changes by 1 − 6 − 5 per unit step. Check the sign of the last cross-product component.'},
      ],
      hint:'Find a vector perpendicular to both surface normals. The numbers on the right determine location rather than direction.',
      solution:[
        {text:'Take the gradient of each plane’s defining linear function.',math:String.raw`\mathbf n_1=(1,2,-1),\qquad \mathbf n_2=(2,-1,1)`},
        {text:'Their nonzero cross product gives a common tangent direction.',math:String.raw`\mathbf n_1\times\mathbf n_2=(1,-3,-5)`},
      ],
      check:'A unit parameter step gives the new point (2, −2, −4). Substitution gives 2 on both right sides.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A cutting tool follows the path shown with u increasing. At u = 1 the controller limits the normal component of acceleration to 2.00 m/s². Find the greatest physical speed permitted at this point. The parameter u has no units and need not increase uniformly.',
      math:String.raw`\mathbf r(u)=(u,\tfrac12 u^2,\tfrac23 u^3)\ \mathrm m`,
      label:'Local speed limit', unit:'m/s', value:Math.sqrt(2*6**1.5/Math.sqrt(21)), abs:0.003,
      slips:[
        {value:Math.sqrt(6),feedback:'This is the length of the path derivative per unit u. The rate of change of u is adjustable.'},
        {value:Math.sqrt(21)/6**1.5,feedback:'This is the curvature value. Use it to relate normal acceleration to physical speed.'},
      ],
      hint:'Compute the curvature from derivatives with respect to u. Then use the acceleration component that changes the velocity direction.',
      solution:[
        {text:'At u = 1 the first two derivatives give the tangent scale and the cross product needed for curvature.',math:String.raw`\mathbf r'=(1,1,2),\quad\mathbf r''=(0,1,4),\quad\mathbf r'\times\mathbf r''=(2,-4,1)`},
        {text:'Curvature depends on path geometry. The normal acceleration also depends on traversal speed.',math:String.raw`\kappa=\frac{\sqrt{21}}{6^{3/2}}\ \mathrm{m^{-1}},\qquad v_{\max}=\sqrt{\frac{2}{\kappa}}\approx2.533\ \mathrm{m/s}`},
      ],
      check:'The inferred radius of curvature is about 3.21 m. Squaring the speed and dividing by that radius should recover 2.00 m/s².',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'An interpolator assigns f(0, 0) = 0 and uses the displayed expression elsewhere. Which conclusion about the origin is valid?',
      math:String.raw`f(x,y)=\frac{x^2y}{x^2+y^2}\quad\text{for }(x,y)\ne(0,0)`,
      correct:0,
      options:[
        {text:'It is continuous with both coordinate partials zero, but it has no total derivative there.',feedback:'Both axes give zero. A diagonal approach leaves a first-order residual that the zero linear map cannot reproduce.'},
        {text:'It is discontinuous because the diagonal y = x gives x/2.',feedback:'The value x/2 tends to zero. A failure of first-order approximation is a different issue from a failure of continuity.'},
        {text:'It is differentiable with zero derivative because both partials vanish.',feedback:'Check whether the residual divided by the distance to the origin tends to zero in every direction.'},
        {text:'The partial derivative in y is one since y appears to the first power in the numerator.',feedback:'Along the y axis, x stays zero. The function is identically zero there.'},
      ],
      hint:'Bound the magnitude for continuity. Then test the only possible linear approximation along a diagonal.',
      solution:[
        {text:'The magnitude is bounded by |y|, so the function is continuous. On both coordinate axes it vanishes, giving zero partials.',math:String.raw`|f|\le |y|,\qquad f_x(0,0)=f_y(0,0)=0`},
        {text:'The candidate derivative is the zero linear map. Along y = x the normalized residual stays positive instead of approaching zero.',math:String.raw`\frac{|f(t,t)|}{\sqrt{t^2+t^2}}=\frac1{2\sqrt2}\quad(t\ne0)`},
      ],
      check:'Along the diagonal the directional derivative is nonzero. A linear derivative whose values on both basis vectors are zero could never produce that result.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A dimensionless response depends on two sensor states linked by the control parameter s. Find the total derivative of R with respect to s at s = 1. The dependence of y on s includes the changing x.',
      math:String.raw`R(x,y)=x^2 e^{y-1},\qquad x=1+s^2,\qquad y=\frac{x}{1+s}`,
      label:'Total derivative', unit:'', value:10, abs:0.01,
      slips:[
        {value:8,feedback:'This keeps y fixed. Include the term multiplied by the derivative of y.'},
        {value:6,feedback:'The denominator of y changes, and so does its numerator x. Differentiate the full quotient.'},
      ],
      hint:'Evaluate the two state derivatives before multiplying by the two partial derivatives of R.',
      solution:[
        {text:'At s = 1 the state is (2, 1). Apply the quotient rule with the varying numerator.',math:String.raw`x'=2,\quad y'=\frac{x'(1+s)-x}{(1+s)^2}=\frac12`},
        {text:'Both partial derivatives equal 4 at this state. Each changes along its own path.',math:String.raw`\frac{dR}{ds}=R_x\,x'+R_y\,y'=4(2)+4(1/2)=10`},
      ],
      check:'Substituting y = (1+s²)/(1+s) directly into R gives the same derivative. A fixed-state partial derivative would miss one path.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A design score is proportional to x²yz. The allocation variables are nonnegative and must satisfy the given budget. Find the largest possible value of x²yz. Justify on scratch paper why a maximizing point cannot lie on a coordinate face.',
      math:String.raw`x+2y+z=12,\qquad x,y,z\ge0`,
      label:'Maximum score', unit:'', value:162, abs:0.15,
      slips:[
        {value:128,feedback:'An equal split of cost gives x = 4, y = 2 and z = 4. The exponent of x gives that input a different marginal benefit.'},
        {value:324,feedback:'The budget charges two units per unit of y. Check whether the proposed y uses its cost allocation twice.'},
      ],
      hint:'The boundary makes the product vanish. In the interior maximize the logarithm and compare marginal gains per unit of budget.',
      solution:[
        {text:'The feasible triangle is compact. A positive interior value beats every edge. For positive inputs the logarithm preserves the maximum.',math:String.raw`\nabla(2\ln x+\ln y+\ln z)=\lambda(1,2,1)`},
        {text:'Solve the three equations and use the full budget.',math:String.raw`x=2/\lambda,\quad y=1/(2\lambda),\quad z=1/\lambda,\quad 4/\lambda=12`},
        {text:'The sole positive candidate gives the global maximum.',math:String.raw`(x,y,z)=(6,1.5,3),\qquad x^2yz=162`},
      ],
      check:'The four budget shares x/2, x/2, 2y and z all equal 3. Their fixed sum gives the same optimum by the arithmetic–geometric mean inequality.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Evaluate the iterated integral. Give a numerical value. An elementary antiderivative in the original inner variable is unnecessary.',
      math:String.raw`I=\int_0^1\int_{\sqrt{x}}^1\cos(y^3)\,dy\,dx`,
      label:'Integral', unit:'', value:Math.sin(1)/3, abs:0.0003,
      slips:[
        {value:Math.sin(1),feedback:'Check the coefficient in the differential of y cubed after changing the order.'},
        {value:(1-Math.cos(1))/3,feedback:'The antiderivative of cosine is sine. Evaluate it with the transformed endpoints.'},
      ],
      hint:'At a fixed y, describe the interval of x that satisfies the original lower bound. Use its width in the new integral.',
      solution:[
        {text:'The original region requires y ≥ √x with 0 ≤ y ≤ 1. At that height x runs from 0 to y².',math:String.raw`I=\int_0^1\int_0^{y^2}\cos(y^3)\,dx\,dy=\int_0^1 y^2\cos(y^3)\,dy`},
        {text:'Now the substitution u = y³ removes the remaining factor.',math:String.raw`I=\frac13\int_0^1\cos u\,du=\frac{\sin1}{3}\approx0.280490`},
      ],
      check:'The region has area 1/3. Since cos(y³) stays between cos 1 and 1, the positive answer must be less than 1/3.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Two long straight tool paths are modeled as infinite lines with independent parameters. Coordinates are in centimeters. Find the shortest distance between the paths, measured between any point of one line and any point of the other.',
      math:String.raw`L_1:(1,0,0)+t(1,1,0),\qquad L_2:(0,3,4)+s(1,0,1)`,
      label:'Closest separation', unit:'cm', value:8/Math.sqrt(3), abs:0.005,
      slips:[
        {value:Math.sqrt(26),feedback:'This is the distance between the chosen base points. Sliding the points along their lines can shorten the connector.'},
        {value:8,feedback:'Normalize the common perpendicular. Its length before normalization is √3.'},
      ],
      hint:'Only the component of a connector along the common perpendicular is unchanged by both line parameters.',
      solution:[
        {text:'The direction cross product is nonzero. Use it to identify the common normal and subtract the line origins.',math:String.raw`\mathbf n=(1,1,0)\times(1,0,1)=(1,-1,-1),\qquad\Delta=(-1,3,4)`},
        {text:'The shortest connector is perpendicular to both lines. Its length is the absolute projection of any connector onto that direction.',math:String.raw`d=\frac{|\Delta\cdot\mathbf n|}{|\mathbf n|}=\frac{8}{\sqrt3}\approx4.619\ \mathrm{cm}`},
      ],
      check:'The nearest points have parameters t = 1/3 and s = −4/3. Their difference is a scalar multiple of (1, −1, −1).',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A path parameter u is replaced by elapsed time t through the relation u = t². The smooth path has a nonzero tangent r′(0). At t = 0, which statement about the resulting trajectory p(t) is justified?',
      math:String.raw`\mathbf p(t)=\mathbf r(t^2)`,
      correct:1,
      options:[
        {text:'The acceleration is zero because the velocity is zero.',feedback:'The speed can vanish while its derivative or the acceleration vector is nonzero. Differentiate the factor 2t.'},
        {text:'The velocity vanishes and the acceleration is twice the original tangent vector.',feedback:'The first derivative contains a factor of t. Its derivative leaves the finite vector 2r′(0).'},
        {text:'The velocity equals the original tangent and the acceleration is unchanged.',feedback:'The time law has zero derivative at the origin, so it does not preserve the original velocity.'},
        {text:'The geometric path must have infinite curvature at the starting point.',feedback:'The time-based curvature quotient is undefined at zero speed. The regular parameter u still describes the path geometry.'},
      ],
      hint:'Differentiate the composition twice before substituting t = 0. Keep the factor from the inner derivative.',
      solution:[
        {text:'One differentiation introduces the vanishing scalar rate.',math:String.raw`\dot{\mathbf p}=2t\,\mathbf r'(t^2)`},
        {text:'Differentiate both factors. The term from changing rate persists even at rest.',math:String.raw`\ddot{\mathbf p}=2\mathbf r'(t^2)+4t^2\mathbf r''(t^2)\quad\Rightarrow\quad\ddot{\mathbf p}(0)=2\mathbf r'(0)`},
      ],
      check:'For a straight path r(u) = (u, 0, 0) the trajectory is (t², 0, 0), with constant acceleration and zero curvature.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A dimensionless surface f models an interaction between two settings. Find how fast the sensitivity to x changes as y increases at (1, 2). Evaluate the indicated mixed partial there.',
      math:String.raw`f(x,y)=x^2\ln(1+xy),\qquad \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right)`,
      label:'Mixed partial', unit:'', value:7/9, abs:0.0008,
      slips:[
        {value:2/3,feedback:'The sensitivity from differentiating the logarithm also depends on y. Include its quotient-rule term.'},
        {value:1/9,feedback:'This accounts for the derivative of the quotient only. The product rule for the original x derivative creates another term.'},
      ],
      hint:'Compute the x sensitivity before fixing either input. At the second step differentiate every term that still depends on y.',
      solution:[
        {text:'The logarithm has positive argument near (1, 2), so the surface is smooth there.',math:String.raw`f_x=2x\ln(1+xy)+\frac{x^2 y}{1+xy}`},
        {text:'Differentiate with respect to y and evaluate.',math:String.raw`\partial_y f_x=\frac{2x^2}{1+xy}+\frac{x^2}{(1+xy)^2}\quad\Rightarrow\quad \frac23+\frac19=\frac79`},
      ],
      check:'Differentiating in the opposite order starts with fᵧ = x³/(1+xy). Its x derivative at (1, 2) also equals 7/9.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A solver tries to maximize f on the closed unit disk by checking all interior stationary points and then applying the regular Lagrange multiplier equations on the circle. For the smooth function shown, what conclusion is justified?',
      math:String.raw`f(x,y)=x^2-y^2,\qquad x^2+y^2\le1`,
      correct:3,
      options:[
        {text:'The maximum is zero because the only interior stationary point is the origin.',feedback:'The objective increases along the x axis. A boundary point can improve the interior candidate.'},
        {text:'The maximum is one and is attained everywhere on the unit circle.',feedback:'At the top of the circle x = 0 and y = 1 give −1. Check the sign of the y term.'},
        {text:'The maximum is one only at (1, 0).',feedback:'Reflection across the y axis leaves both the constraint and objective unchanged.'},
        {text:'The maximum is one at both (1, 0) and (−1, 0), with no further maximizers.',feedback:'Equality in the upper bound requires y zero and x² equal to one. Both signs are feasible.'},
      ],
      hint:'On the boundary replace x² by 1 − y². Compare the resulting values with those at interior stationary points.',
      solution:[
        {text:'The origin is an interior saddle. On the boundary the constrained objective is a downward parabola in y.',math:String.raw`f=1-2y^2\le1`},
        {text:'The equality conditions force y = 0. They also exhaust all possible maximizers inside the disk.',math:String.raw`x^2-y^2\le x^2+y^2\le1\quad\Rightarrow\quad(x,y)=(\pm1,0)\text{ at equality}`},
      ],
      check:'The constraint gradient is nonzero on the circle. At the two maximizers the objective and constraint gradients agree.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two circular sensing regions have unit radii and centers (1, 0) and (0, 1). Find the area belonging to both. Distances are in meters. Use the true intersection, including all points that satisfy both disk inequalities.',
      math:String.raw`x^2+y^2\le2x,\qquad x^2+y^2\le2y`,
      label:'Overlap area', unit:'m²', value:Math.PI/2-1, abs:0.0007,
      slips:[
        {value:Math.PI/4-.5,feedback:'The two limiting circles exchange roles at π/4. This is one of the two equal pieces.'},
        {value:Math.PI/2+1,feedback:'The larger polar upper bound describes the union within the first quadrant. For overlap use the smaller bound.'},
      ],
      hint:'Both inequalities force the overlap into the first quadrant. Determine which radius is smaller on either side of θ = π/4.',
      solution:[
        {text:'For positive radius both inequalities bound r. The smaller bound is 2 sin θ up to π/4 and 2 cos θ thereafter.',math:String.raw`0\le r\le\min(2\cos\theta,2\sin\theta),\qquad 0\le\theta\le\pi/2`},
        {text:'Use symmetry across y = x, with the polar area element.',math:String.raw`A=2\int_0^{\pi/4}\int_0^{2\sin\theta} r\,dr\,d\theta=4\int_0^{\pi/4}\sin^2\theta\,d\theta=\frac\pi2-1\ \mathrm{m^2}`},
      ],
      check:'The overlap consists of two identical circular segments. Each is a quarter disk less a right triangle of area 1/2 m².',
    }},
  ],
} satisfies Assessment
