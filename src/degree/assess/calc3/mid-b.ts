import {reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Multivariable calculus · Midterm B', minutes:100,
  description:'Write the geometric or physical meaning of each derivative and bound on scratch paper. Check endpoints and exceptional points before reporting an optimum. Use right-handed axes and radians unless a question requests degrees. Unlabeled variables are dimensionless.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'Two independent measurements report signed projections of a planar velocity onto two unit directions. The velocity has no out-of-plane component. Which reconstruction is consistent with the measurements?',
      math:String.raw`\hat a=(1,0),\quad\hat b=(3/5,4/5),\quad\mathbf v\cdot\hat a=4,\quad\mathbf v\cdot\hat b=6\quad(\mathrm{m/s})`,
      correct:1,
      options:[
        {text:'(4, 6) m/s',feedback:'That treats the reported directions as perpendicular coordinate axes. The second direction has a nonzero x component.'},
        {text:'(4, 4.5) m/s',feedback:'The second instrument sees 2.4 m/s from the x component and 3.6 m/s from the y component.'},
        {text:'(7.6, 4.8) m/s',feedback:'Summing the two projected vectors works for an orthonormal basis. Here it changes the first measurement.'},
        {text:'(4, 7.5) m/s',feedback:'The second projection already includes a contribution from x. Subtract it before solving for y.'},
      ],
      hint:'Write the two dot products as scalar equations for the Cartesian components. Notice that the sensors have overlapping directions.',
      solution:[
        {text:'The first channel reads x directly. The second is a weighted sum of both components.',math:String.raw`v_x=4,\qquad \tfrac35 v_x+\tfrac45 v_y=6`},
        {text:'Subtract the contribution of the known component.',math:String.raw`v_y=\tfrac54(6-2.4)=4.5\ \mathrm{m/s}`},
      ],
      check:'The total speed is about 6.02 m/s, larger than either signed reading. The second direction is nearly aligned with the motion.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A laser line passes through P and follows d. A flat mirror lies in the given plane. Find the acute angle between the line and the plane itself in degrees. Coordinates are in centimeters. Treat both as unbounded.',
      math:String.raw`P=(1,-2,4),\qquad \mathbf d=(2,1,-2),\qquad 2x-y+2z=1`,
      label:'Angle to plane', unit:'°', value:Math.asin(1/9)*180/Math.PI, abs:0.01,
      slips:[
        {value:Math.acos(1/9)*180/Math.PI,feedback:'That is the acute angle to the normal. The angle to the surface is its complement.'},
        {value:Math.acos(-1/9)*180/Math.PI,feedback:'The directed angle to this chosen normal is obtuse. The acute angle to the plane uses an unsigned normal component.'},
      ],
      hint:'Resolve the direction along the plane normal. Divide the normal component by the direction magnitude to obtain the sine of the surface angle.',
      solution:[
        {text:'The normal is (2, −1, 2). Both direction vectors have length 3 and their dot product is −1.',math:String.raw`|\hat d\cdot\hat n|=\frac{|4-1-4|}{3(3)}=\frac19`},
        {text:'The angle to the plane is zero for motion within the plane.',math:String.raw`\alpha=\arcsin(1/9)\approx6.3794^\circ`},
      ],
      check:'The starting point changes where the line meets the mirror. Translating the line parallel to itself leaves this angle unchanged.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A guide curve has the indicated position for 0 ≤ u ≤ 1. A tool travels along it in the direction of increasing u at constant physical speed 0.500 m/s. How much time elapses from u = 0 to u = 1?',
      math:String.raw`\mathbf r(u)=\left(u-\frac{u^3}{3},u^2,u+\frac{u^3}{3}\right)\ \mathrm m`,
      label:'Traversal time', unit:'s', value:8*Math.sqrt(2)/3, abs:0.004,
      slips:[
        {value:2*Math.sqrt(29)/3,feedback:'That uses the end-to-end chord. The tool follows the longer curved path.'},
        {value:4*Math.sqrt(2)/3,feedback:'This is the path length in meters. Divide by the specified physical speed.'},
      ],
      hint:'Square the three derivative components and combine terms before taking the square root for arc length.',
      solution:[
        {text:'The derivative components have a sum of squares that is a perfect square times two.',math:String.raw`|\mathbf r'|^2=(1-u^2)^2+4u^2+(1+u^2)^2=2(1+u^2)^2`},
        {text:'Integrate speed per unit parameter, then divide the length by physical speed.',math:String.raw`t=\frac{\sqrt2}{0.500}\int_0^1(1+u^2)\,du=\frac{8\sqrt2}{3}\approx3.771\ \mathrm s`},
      ],
      check:'The chord has length √29/3 m. The calculated time slightly exceeds the chord travel time at 0.500 m/s.',
    }},
    {week:'04',task:{
      kind:'number',unitWords:'v1',
      prompt:'A fitted dome has height h as shown. The numerical inputs x and y are coordinates in millimeters and h is in micrometers. Holding x fixed at 2 mm, find the signed slope with respect to y at y = 3 mm. Report the numerical value in micrometers per millimeter.',
      math:String.raw`h(x,y)=12\sqrt{1-x^2/16-y^2/36}`,
      label:'Slope', unit:'μm/mm', value:-Math.sqrt(2), abs:0.002,
      slips:[
        {value:Math.sqrt(2),feedback:'The height decreases as positive y moves outward from the center. Check the chain-rule sign.'},
        {value:-2*Math.sqrt(2),feedback:'The derivative of the square root includes a factor of one half.'},
      ],
      hint:'Differentiate the square root while holding the x contribution fixed. Evaluate the radicand at the requested point.',
      solution:[
        {text:'The point lies in the interior of the domain with radicand one half.',math:String.raw`g(2,3)=1-4/16-9/36=1/2,\qquad \partial_y g=-y/18`},
        {text:'Apply the chain rule with h = 12√g. The height falls locally by about 1.4142 μm per millimeter of y. The signed rate is −1.4142 μm/mm to five significant figures.',math:String.raw`h_y(2,3)=\frac{6}{\sqrt{1/2}}\left(-\frac{3}{18}\right)=-\sqrt2\ \mathrm{\mu m/mm}`},
      ],
      check:'Symmetry about y = 0 reverses this slope at y = −3 mm. The slope must be negative on the positive-y flank.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A smooth implicit surface F = 0 passes through P. A probe must move tangent to it at P while increasing a scalar field T as rapidly as possible per unit distance. The two gradients are evaluated at P. Which unit vector should the probe follow?',
      math:String.raw`\nabla F=(1,1,1),\qquad \nabla T=(4,1,1)`,
      correct:3,
      options:[
        {text:'(4, 1, 1)/√18',feedback:'This maximizes unconstrained increase but has a nonzero normal component.'},
        {text:'(0, 1, −1)/√2',feedback:'This lies in the tangent plane and also follows a level direction of T. Its first-order temperature change is zero.'},
        {text:'(−2, 1, 1)/√6',feedback:'This is the direction of steepest feasible decrease. Check the sign of its dot product with the field gradient.'},
        {text:'(2, −1, −1)/√6',feedback:'Subtracting the normal projection gives the component of the field gradient that can contribute to tangent motion.'},
      ],
      hint:'Keep the part of the temperature gradient perpendicular to the surface normal. Check both tangency and the sign of increase.',
      solution:[
        {text:'Project the field gradient onto the tangent plane by subtracting its normal projection.',math:String.raw`\mathbf g=(4,1,1)-\frac63(1,1,1)=(2,-1,-1)`},
        {text:'Every tangent unit vector has the same dot product with the full gradient as with g. Equality in the dot product bound picks the positive unit direction.',math:String.raw`D_{\hat u}T=\mathbf g\cdot\hat u\le\sqrt6,\qquad\hat u=\frac{\mathbf g}{\sqrt6}`},
      ],
      check:'Its components sum to zero, so it is tangent. Its rate of increase, √6, lies below the unrestricted maximum √18.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A two-channel calibration incurs the loss L shown. A controller permits any real x and y subject to the exact linear constraint. Find the least attainable loss. Include the cross term when comparing feasible points.',
      math:String.raw`L=3x^2+2xy+2y^2,\qquad x+2y=5`,
      label:'Minimum loss', unit:'', value:12.5, abs:0.013,
      slips:[
        {value:175/9,feedback:'The equal-input setting uses the full budget, but the marginal effects of the two channels differ. Test other points along the constraint.'},
        {value:75/7,feedback:'This is the minimum of the two square terms alone. Keep the mixed term when rewriting the objective.'},
      ],
      hint:'Eliminate one variable using the linear constraint, then complete the square or differentiate the restricted function.',
      solution:[
        {text:'Writing x as 5 − 2y gives a convex quadratic in the remaining variable.',math:String.raw`L=3(5-2y)^2+2(5-2y)y+2y^2=75-50y+10y^2`},
        {text:'Complete the square. The unique minimizer is feasible with x = 0.',math:String.raw`L=10(y-2.5)^2+12.5\quad\Rightarrow\quad L_{\min}=12.5`},
      ],
      check:'At (0, 2.5) the loss gradient is (5, 10), proportional to the constraint normal. Its directional rate along the feasible line vanishes.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A thin coating covers the lens-shaped region between two curves. A local response is modeled by q(x, y) = xy in scaled coordinates. Find its mean over area, with equal weights for equal areas.',
      math:String.raw`D=\{(x,y):x^2\le y\le 2x\}`,
      label:'Area mean', unit:'', value:2, abs:0.003,
      slips:[
        {value:8/3,feedback:'That is the integral of the response. Divide by the area of the region to obtain the mean.'},
        {value:1.5,feedback:'Evaluating at the middle of one vertical strip ignores the changing width and response across the region.'},
      ],
      hint:'Find where the bounding curves intersect. Compute the response integral and area separately using vertical strips.',
      solution:[
        {text:'The curves meet at x = 0 and x = 2. The strip height is 2x − x².',math:String.raw`A=\int_0^2(2x-x^2)\,dx=\frac43`},
        {text:'At each x integrate through the full strip. Then normalize by its total area.',math:String.raw`\int_D xy\,dA=\frac12\int_0^2x(4x^2-x^4)\,dx=\frac83,\qquad \bar q=2`},
      ],
      check:'The widest strip occurs at x = 1, but strips farther right carry larger values. The area mean exceeds the central strip mean of 1.5.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'Two nonzero force vectors have magnitudes 5 N and 7 N. Their sum has magnitude 8 N. Find the magnitude of their difference. No coordinate axes are prescribed.',
      label:'Difference magnitude', unit:'N', value:Math.sqrt(84), abs:0.01,
      slips:[
        {value:2,feedback:'The magnitude difference applies only to parallel vectors pointing the same way. Such a sum would have magnitude 12 N.'},
        {value:8,feedback:'The two magnitudes agree only when the force vectors are perpendicular. Check whether 5² + 7² equals 8².'},
      ],
      hint:'Expand both squared magnitudes as dot products. The unknown cross term changes sign.',
      solution:[
        {text:'The squared resultant determines the dot product without choosing axes.',math:String.raw`64=25+49+2\mathbf a\cdot\mathbf b\quad\Rightarrow\quad\mathbf a\cdot\mathbf b=-5\ \mathrm{N^2}`},
        {text:'The subtraction reverses the sign of the cross term.',math:String.raw`|\mathbf a-\mathbf b|=\sqrt{25+49+10}=\sqrt{84}\approx9.165\ \mathrm N`},
      ],
      check:'The sum and difference are diagonals of a parallelogram. Their squared lengths add to 148 N², twice the sum of the squared side lengths.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'For nonzero (x, y), a correction is given below. What argument actually determines its two-variable limit at the origin?',
      math:String.raw`c(x,y)=\frac{1-\cos(xy)}{x^2+y^2}`,
      correct:0,
      options:[
        {text:'Zero. Combine 0 ≤ 1 − cos u ≤ u²/2 with 2|xy| ≤ x² + y² to squeeze the quotient.',feedback:'Those inequalities bound the correction by one eighth of the squared radius in every direction.'},
        {text:'Zero. Along each coordinate axis the numerator vanishes for the entire approach.',feedback:'Two paths alone cannot control other approaches, even though the limit here does equal zero.'},
        {text:'One half. Apply the limit of (1 − cos u)/u² directly with u = xy.',feedback:'The denominator is the squared radius. Include the extra factor (xy)²/(x² + y²).'},
        {text:'No finite limit. At the origin the denominator is zero and the quotient is undefined.',feedback:'The value at the point is irrelevant to the limit. Compare rates of decay in the numerator and denominator.'},
      ],
      hint:'Bound the trigonometric numerator by a power of its argument. Then compare both the numerator and denominator to powers of radial distance.',
      solution:[
        {text:'Use the trigonometric bound, followed by the squared inequality for the product.',math:String.raw`0\le c(x,y)\le\frac{x^2y^2}{2(x^2+y^2)}\le\frac{x^2+y^2}{8}`},
        {text:'The final expression tends to zero independently of path.',math:String.raw`\lim_{(x,y)\to(0,0)} c(x,y)=0`},
      ],
      check:'On y = x the correction behaves like x²/4. That approaches zero at the same order as the bound.',
    }},
    {week:'05',task:reported({
      kind:'number',unitWords:'v1',
      prompt:'Two controller settings x and y drift while a constraint implicitly sets an output z. At t = 0 the state is (1, 2, 1), and the rates of x and y are 0.300 and −0.200 per second. Find the signed instantaneous rate of z in inverse seconds.',
      math:String.raw`x e^{z-1}+yz^2=3`,
      label:'Output rate', unit:'1/s', value:-0.02, abs:0.00003,
      slips:[
        {value:-0.025,feedback:'The first exponential term depends on z. Include its contribution to the coefficient of the unknown rate.'},
        {value:-0.1,feedback:'This is the negative input contribution before dividing by the level surface’s sensitivity to z.'},
      ],
      hint:'Differentiate the entire constraint along the state path. Group every term containing the unknown rate before substituting the data.',
      solution:[
        {text:'The constraint has constant right side. The coefficient of the z rate is nonzero at the given point.',math:String.raw`0=e^{z-1}\dot x+z^2\dot y+(xe^{z-1}+2yz)\dot z`},
        {text:'Insert the state and the measured rates.',math:String.raw`0=0.300-0.200+5\dot z\quad\Rightarrow\quad\dot z=-0.0200\ \mathrm{s^{-1}}`},
      ],
      check:'The velocity (0.300, −0.200, −0.0200) is perpendicular to the constraint gradient (1, 1, 5), as a tangent motion must be.',
    },'nonperiodic rate')},
    {week:'06',task:{
      kind:'choice',
      prompt:'A solver searches for the minimum of f subject to g = 0 by requiring the objective gradient to be a scalar multiple of the constraint gradient. It reports no candidate. What is the correct interpretation for this problem on the real plane?',
      math:String.raw`f(x,y)=x,\qquad g(x,y)=x^2+y^2`,
      correct:2,
      options:[
        {text:'Negative x gives arbitrarily low feasible objective values.',feedback:'Check whether a negative x can satisfy the constraint with a real y.'},
        {text:'The minimum exists, and a zero multiplier satisfies both gradient equations.',feedback:'The objective gradient is (1, 0). A zero multiplier cannot produce that vector.'},
        {text:'The origin minimizes f even though the constraint gradient vanishes.',feedback:'The feasible set consists of the origin alone. The standard nonzero-gradient condition fails at that point.'},
        {text:'There are infinitely many minimizers since the objective is independent of y.',feedback:'The feasible y values are restricted by the same sum of squares as x.'},
      ],
      hint:'Inspect the feasible set directly. At each feasible point check the hypothesis needed to use the multiplier equations.',
      solution:[
        {text:'For real coordinates the sum of squares vanishes only at the origin. It is necessarily both the minimum and the maximum on this set.',math:String.raw`g=0\iff(x,y)=(0,0),\qquad f(0,0)=0`},
        {text:'The regular multiplier condition requires a nonzero constraint gradient. No finite multiplier can satisfy this equation here.',math:String.raw`(1,0)=\lambda(0,0)`},
      ],
      check:'Solving the constraint before optimizing protects against losing exceptional points when the constraint gradient vanishes.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A vehicle moves along a smooth, stationary curved guide. At one instant its speed is 6.00 m/s, its speed is decreasing at 2.00 m/s² and its total acceleration has magnitude 5.00 m/s². Find the local radius of curvature in meters. The vehicle has no motion relative to the guide except travel along it.',
      label:'Curvature radius', unit:'m', value:36/Math.sqrt(21), abs:0.008,
      slips:[
        {value:7.2,feedback:'That value uses the full acceleration as the normal component. The speed change accounts for some of the magnitude.'},
        {value:12,feedback:'Tangential and normal accelerations are perpendicular. Subtract their squared magnitudes before taking the square root.'},
      ],
      hint:'Separate the acceleration along the velocity from the component that changes direction. Then relate the normal part to the radius.',
      solution:[
        {text:'Differentiate velocity as speed times the unit tangent. One contribution changes speed and the other turns the tangent. They are perpendicular because the tangent has constant length.',math:String.raw`\mathbf a=\dot v\,\hat t+v\frac{d\hat t}{ds}\frac{ds}{dt}=\dot v\,\hat t+\frac{v^2}{\rho}\hat n`},
        {text:'The signed tangential acceleration is −2 m/s². Orthogonality determines the magnitude of the normal component.',math:String.raw`a_n=\sqrt{5^2-(-2)^2}=\sqrt{21}\ \mathrm{m/s^2}`},
        {text:'Use the instantaneous speed to recover radius.',math:String.raw`\rho=\frac{v^2}{a_n}=\frac{36}{\sqrt{21}}\approx7.856\ \mathrm m`},
      ],
      check:'The answer must exceed 36/5 m because the full acceleration magnitude exceeds its normal component.',
    }},
  ],
} satisfies Assessment
