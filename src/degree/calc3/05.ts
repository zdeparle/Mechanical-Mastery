import figures from '../figures/calc3/05'
import type { Week } from '../types'

export default {
  figures,
  id: '05',
  title: 'Tangent planes, gradients and the chain rule',

  question:
    'A moving thermometer warms while crossing a plate. How much of the change comes from its motion and how much from the plate warming in place?',
  goals: [
    'Construct a tangent plane and use a differential as a local approximation with a named error source.',
    'Convert a gradient into a directional rate, a level-set normal and a bound on the fastest possible change.',
    'Apply the chain rule to moving sensors, coupled inputs and implicit constraints.',
  ],
  needs: [
    'Distinguish a partial derivative from a derivative along a path.',
    'Project a vector onto a unit direction.',
    'Use a first-order Taylor approximation in one variable.',
  ],
  workshop: '02-02',
  sections: [
    {
      title: 'What a differentiable surface promises',
      steps: [
        {
          text: 'At a differentiable point, one plane approximates the graph for small moves in every direction. Let h and k denote changes in x and y. The tangent plane predicts the new height.',
          math: String.raw`L(a+h,b+k)=f(a,b)+f_x(a,b)h+f_y(a,b)k`,
        },
        {
          text: 'Differentiability requires more than a small residual. The residual divided by the displacement length must approach zero. Continuous partial derivatives in a neighborhood are a useful sufficient condition.',
          math: String.raw`\frac{f(a+h,b+k)-L(a+h,b+k)}{\sqrt{h^2+k^2}}\to0`,
        },
        {
          text: 'The differential df is the linear part of the predicted change. An exact finite change may include curvature and interactions. For bounded input errors, the sum of absolute sensitivity contributions bounds the linear part alone.',
          math: String.raw`df=f_x\,dx+f_y\,dy,\quad |df|\le |f_x||dx|+|f_y||dy|`,
        },
      ],
    },
    {
      title: 'What a meter of travel can accomplish',
      steps: [
        {
          text: 'In perpendicular spatial coordinates measured on the same length scale, the gradient collects spatial partial derivatives. For a differentiable field follow the straight path p + s u. With u a unit direction, s measures signed distance. The linear part of the change is s times the dot product of the gradient with u. Dividing by s and taking the limit gives the directional derivative.',
          math: String.raw`\nabla f=(f_x,f_y,f_z),\qquad D_{\mathbf u}f=\nabla f\cdot\mathbf u`,
        },
        {
          text: 'For a nonzero gradient the fastest rise per unit distance equals its magnitude and occurs in its own direction. Reversing that direction gives the fastest fall. The dot product shows why no unit direction can do better.',
        },
        {
          text: 'A tangent along a constant-value curve gives zero first-order change, so the gradient is perpendicular to that tangent. A regular level surface F = c has a tangent plane with this normal.',
          math: String.raw`\nabla F(\mathbf p)\cdot(\mathbf x-\mathbf p)=0`,
        },
        {
          text: 'If the gradient vanishes, all first-order directional rates are zero. This alone does not establish an extremum or a unique normal. If inputs carry different units such as speed and pressure, specify comparison scales before interpreting a “steepest” change.',
        },
        {
          text: 'If motion is confined to a smooth surface, remove the component of the gradient along the surface unit normal n. The remaining vector gives the fastest permitted rise direction when nonzero. Its length gives that rate per unit distance.',
          math: String.raw`\mathbf g_T=\nabla f-(\nabla f\cdot\mathbf n)\mathbf n`,
        },
      ],
    },
    {
      title: 'Follow all routes from an input to an output',
      steps: [
        {
          text: 'For a differentiable temperature field T(x,y,t), model the sensor as a point at (x(t), y(t)) with no lag. In a short time Δt the spatial increments are approximately ẋΔt and ẏΔt. Add their linear contributions to the change at fixed position, divide by Δt and take the limit. The sensor rate has a local time term and a transport term. A partial derivative with respect to time holds the location fixed.',
          math: String.raw`\frac{dT}{dt}=T_t+T_x\dot x+T_y\dot y`,
        },
        {
          text: 'For a map with two inputs s and t, one output can depend on s through several intermediate quantities. Sum the rates through every path while holding the other independent input fixed.',
          math: String.raw`\frac{\partial f}{\partial s}=f_x x_s+f_y y_s\quad\text{for } f(x(s,t),y(s,t))`,
        },
        {
          text: 'An implicit relation F(x,y,z) = 0 imposes zero total change along its surface. If F is continuously differentiable and F_z is nonzero, solve locally for z. Holding y fixed then gives the x sensitivity.',
          math: String.raw`F_x+F_z z_x=0,\qquad z_x=-F_x/F_z`,
        },
        {
          text: 'A vanishing denominator means this formula is unavailable. A different choice of dependent variable can still give a regular description.',
        },
      ],
    },
    {title:'Follow two constraints at once',steps:[
      {text:'A calibration point stays on both xy + z = 5 and x² + yz = 7. All three coordinates are dimensionless. It passes through (1, 2, 3) with x increasing at 0.40 s⁻¹. Both equations hold at that point. Which rates of y and z can accompany the motion?'},
      {text:'Differentiate before inserting the point. Even a coordinate whose value happens to be one can have a nonzero rate.',
        math:'\\begin{aligned}y\\dot x+x\\dot y+\\dot z&=0\\\\2x\\dot x+z\\dot y+y\\dot z&=0\\end{aligned}'},
      {text:'Subtract twice the first numerical equation from the second. This leaves the y rate, then the first equation supplies the z rate.',
        math:'\\begin{aligned}\\dot y+\\dot z&=-0.80\\,\\mathrm{s^{-1}}\\\\3\\dot y+2\\dot z&=-0.80\\,\\mathrm{s^{-1}}\\\\ \\dot y&=0.80\\,\\mathrm{s^{-1}},\\quad\\dot z=-1.60\\,\\mathrm{s^{-1}}\\end{aligned}'},
      {text:'Check that the velocity is perpendicular to both gradients (2, 1, 1) and (2, 3, 2). If the equations for the two unknown rates became proportional, check consistency first. A prescribed x rate could then be impossible, or it could leave a rate undetermined.'}
    ]},
  ],
  worked: [
    {
      title: 'Linearize an annular area',
      prompt:
        'A sleeve has outer radius 10 mm and inner radius 6 mm. The outer radius increases 0.03 mm and the inner radius decreases 0.02 mm. Estimate the area change by a differential and check it against the exact change.',
      steps: [
        {
          text: 'Subtract the two disk areas. A positive change in bore radius removes material, explaining the minus sign.',
          math: String.raw`A=\pi(R^2-r^2),\qquad dA=2\pi R\,dR-2\pi r\,dr`,
        },
        {
          text: 'Insert the signed changes to predict 0.84π mm². The exact expression also contains the difference of the squared increments.',
          math: String.raw`\Delta A-dA=\pi(0.03^2-0.02^2)=0.0005\pi\ \mathrm{mm}^2`,
        },
      ],
      check:
        'Both changes add material. The small positive residual is quadratic, so halving both increments would divide this error by four.',
    },
    {
      title: 'A tangent plane without solving for height',
      prompt:
        'Find the tangent plane to x² + 2y² + 3z² = 6 at (1, 1, 1). Then estimate the height change if x increases by 0.03 and y decreases by 0.015.',
      steps: [
        {
          text: 'The point satisfies the equation. The gradient of its left-hand side at that point is (2, 4, 6), a nonzero normal.',
          math: String.raw`2(x-1)+4(y-1)+6(z-1)=0`,
        },
        {
          text: 'The x and y changes cancel in the tangent equation. The predicted height change is zero. The new exact positive height solves 3z² = 6 − 1.03² − 2(0.985)².',
        },
        {
          text: 'This gives z = √0.99955, about 0.999775. The small drop comes from the curvature of the surface.',
        },
      ],
      check:
        'The initial change vector lies in the tangent plane. It points along a direction of zero first-order height change, even though the finite move leaves the original height.',
    },
    {
      title: 'Two inputs move one sensor',
      prompt:
        'In scaled coordinates the field is f(x,y) = x²y. A fixture sets x = s + t and y = s − t. Find the partial derivative with respect to s at s = 2, t = 1.',
      steps: [
        {
          text: 'At this setting, x = 3 and y = 1. Both intermediate coordinates change by one per unit change in s at fixed t.',
          math: String.raw`f_s=(2xy)(1)+(x^2)(1)=15`,
        },
        {
          text: 'Holding y fixed instead would retain only the first term, giving 6. That would describe a different experiment.',
        },
      ],
      check:
        'Substitute t = 1 before differentiating the full expression (s + 1)²(s − 1). Its derivative at s = 2 is also 15.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A temperature gradient is (3, −4, 0) in K/m. Find the signed temperature change per meter along the direction (2, 1, 2). Enter three decimal places.',
      label: 'Directional derivative',
      unit: 'K/m',
      value: 2 / 3,
      abs: 0.00055,
      slips: [
        {
          value: 2,
          feedback:
            'That is the change per unit of the unnormalized parameter. The specified vector spans three meters per such unit.',
        },
        {
          value: 5,
          feedback:
            'Five is the greatest possible rise per meter. This direction is different from the gradient.',
        },
      ],
      hint: 'Divide the direction by its norm, then take a dot product.',
      solution: [
        {
          text: 'The unit direction is (2, 1, 2)/3. The z component uses part of the travel while producing no first-order temperature change.',
          math: String.raw`D_{\mathbf u}T=(6-4+0)/3\approx0.667\ \mathrm{K/m}`,
        },
      ],
      check: 'The projected rise is positive and smaller than the gradient magnitude of 5 K/m.',
    },
    {
      kind: 'choice',
      prompt:
        'A differentiable pressure field has nonzero gradient at a point. A path through the point stays on one pressure level. How is its nonzero tangent related to the gradient?',
      options: [
        {
          text: 'It points along the gradient.',
          feedback: 'That direction would produce the largest local increase per unit distance.',
        },
        {
          text: 'It is perpendicular to the gradient.',
          feedback: 'Pressure is constant along the path, so its derivative along the tangent is zero.',
        },
        {
          text: 'It points against the gradient.',
          feedback: 'That direction would decrease pressure at the greatest local rate.',
        },
      ],
      correct: 1,
      hint: 'Differentiate the constant pressure reading along the path.',
      solution: [
        {
          text: 'The chain rule equates the derivative of pressure to a dot product. Both vectors are nonzero and the dot product vanishes.',
          math: String.raw`0=\frac{dp}{dt}=\nabla p\cdot\dot{\mathbf r}`,
        },
      ],
      check: 'At a zero gradient this equation alone would not select a normal.',
    },
    {
      kind: 'number',
      prompt:
        'A dimensionless mechanism satisfies x² + yz + z² = 7 near (1, 1, 2). At fixed y, find the local derivative of z with respect to x.',
      label: 'Implicit derivative',
      unit: '',
      value: -0.4,
      abs: 0.001,
      slips: [
        { value: 0.4, feedback: 'Moving the direct x term to the opposite side supplies a minus sign.' },
        {
          value: -0.5,
          feedback: 'The product yz also changes when z changes. Include its derivative at fixed y.',
        },
      ],
      hint: 'Differentiate the constraint with y fixed. Collect every occurrence of the unknown derivative.',
      solution: [
        {
          text: 'At fixed y, differentiation gives 2x + (y + 2z)zₓ = 0. At (1, 1, 2) the coefficient of zₓ is 5, so we can solve for the local rate, −2/5 = −0.40.',
          math: String.raw`z_x=-\frac{2x}{y+2z}=-\frac25`,
        },
      ],
      check:
        'Increasing x raises x². The other terms must fall to preserve the constant, consistent with decreasing z.',
    },
    {
      kind: 'number',
      prompt:
        'At a fixed location a pressure field rises at 12 Pa/s. Its spatial gradient is (30, −10) Pa/m. A probe moves at (−0.4, 0.3) m/s through this point. What signed rate does it measure?',
      label: 'Measured rate',
      unit: 'Pa/s',
      value: -3,
      abs: 0.001,
      slips: [
        { value: -15, feedback: 'That is the transport contribution. Include the rise at the fixed point.' },
        {
          value: 12,
          feedback: 'A stationary probe would see that rate. This one is moving down the pressure field.',
        },
      ],
      hint: 'Multiply the two spatial sensitivities by the matching velocity components and add the explicit time contribution.',
      solution: [
        {
          text: 'The transport term is −12 − 3 = −15 Pa/s. The local increase offsets part of it.',
          math: String.raw`\dot p=12+30(-0.4)-10(0.3)=-3\ \mathrm{Pa/s}`,
        },
      ],
      check: 'The pressure can rise at every fixed sensor while decreasing along one moving path.',
    },
    {
      kind: 'choice',
      prompt:
        'At a fixed point, the tangent plane predicts zero change in a given direction. For a differentiable function, what follows as step length h in that direction tends to zero?',
      options: [
        {
          text: 'The actual change vanishes at each small h.',
          feedback: 'Curvature can move the output even when the linear term vanishes.',
        },
        {
          text: 'The actual change is a constant times h².',
          feedback:
            'A quadratic error bound generally needs additional regularity. Differentiability supplies a weaker limit.',
        },
        {
          text: 'Actual change divided by h tends to zero.',
          feedback:
            'The residual is smaller than first order in the limiting sense, and the linear term vanishes.',
        },
      ],
      correct: 2,
      hint: 'Use the residual-over-distance definition of differentiability.',
      solution: [
        {
          text: 'The tangent-plane prediction equals the original value on this direction. The whole finite change is therefore the residual. Its ratio to the displacement magnitude tends to zero.',
        },
      ],
      check:
        'A function proportional to |x|^(3/2) at zero meets this condition and has a larger error than a quadratic for sufficiently small steps.',
    },
  ],
  assignment: {
    title: 'Can motion cancel the heater drift?',
    brief:
      'A plate has temperature in °C given by T(x,y,t) = 25 + 6x − 4y + xy + y²/2 + 2t. Positions are numerical values in meters and time in seconds. An ideal probe starts at (1, 2) when t = 0 and initially moves with velocity (0.12, 0.16) m/s. The probe speed cannot exceed 0.20 m/s.',
    deliverables: [
      'Separate the local and motion-induced contributions to the initial measured rate.',
      'Assume the same velocity for 0.50 s. Estimate the new reading using the initial rate and compare with the exact model.',
      'Find the direction that minimizes the initial warming rate at maximum speed. Decide whether a different allowable velocity could keep the reading momentarily constant.',
      'State why a momentary compensation would have to be rechecked farther along the path.',
    ],
    review: [
      {
        text: 'At the start T = 27 °C and the spatial gradient is (8, −1) K/m. Motion adds 8(0.12) − 0.16 = 0.80 K/s. Explicit time dependence adds 2 K/s, giving 2.80 K/s total.',
      },
      {
        text: 'The linear prediction is 28.40 °C. The exact point is (1.06, 2.08) at t = 0.50 s and its model reading is 28.408 °C. The increments are Δx = 0.06 m and Δy = 0.08 m. With these numerical values in meters, the mixed term contributes 0.06(0.08) = 0.0048 K and the squared term adds 0.08²/2 = 0.0032 K, accounting for the full 0.008 K difference.',
      },
      {
        text: 'The motion contribution is the dot product of (8, −1) with the velocity. Its lower bound is −√65 times the speed, reached by heading along (−8, 1)/√65. Even at 0.20 m/s the smallest possible initial rate remains positive.',
        math: String.raw`\dot T_{\min}=2-0.20\sqrt{65}\approx0.388\ \mathrm{K/s}`,
      },
      {
        text: 'To hold the reading instantaneously would require at least 2/√65 ≈ 0.248 m/s, above the limit. In any case the spatial gradient itself changes with position, so an initially optimal heading can cease to be optimal.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §4.4 · Tangent Planes and Linear Approximations',
      url: 'https://openstax.org/books/calculus-volume-3/pages/4-4-tangent-planes-and-linear-approximations',
      lookFor:
        'Inspect the remainder criterion for differentiability and the role of continuous partial derivatives.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §4.5 · The Chain Rule',
      url: 'https://openstax.org/books/calculus-volume-3/pages/4-5-the-chain-rule',
      lookFor: 'List each route from the independent parameter to the output before combining derivatives.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §4.6 · Directional Derivatives and the Gradient',
      url: 'https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient',
      lookFor: 'Compare a directional derivative per unit distance with a path derivative per unit time.',
    },
  ],
} satisfies Week
