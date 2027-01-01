import {parameter} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/08'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[parameter],
  id: '08',
  title: 'Parametric curves and motion',
  question:
    'A robot completes the same quarter circle in two different ways. What can the path tell you about peak speed, and what requires a clock?',
  goals: [
    'Recover the path, orientation and multiplicity of a parametric curve without discarding its allowed parameter interval.',
    'Find tangent directions and second derivatives, including separate branches through a crossing.',
    'Accumulate distance or signed area with the appropriate differential and relate a time law to speed and acceleration.',
  ],
  needs: [
    'Apply the chain and quotient rules.',
    'Use sine and cosine to describe a full turn.',
    'Distinguish a projected length from a curve length.',
    'Try the chain rule on x = 4 cos(3t) with t in seconds and x in millimeters. At t = π/6 s the velocity should be −12 mm/s. The inner factor sets its magnitude.',
  ],
  workshop: '07-01',
  sections: [
    {
      title: 'Keep the parameter long enough to see direction',
      steps: [
        {
          text: 'Let a coordinate pair depend on a common parameter u. The pairs trace a curve as u increases from one stated endpoint to the other. The parameter could represent time, a crank angle or simply a progress fraction.',
          math: String.raw`\mathbf r(u)=(x(u),y(u)),\qquad a\le u\le b`,
        },
        {
          text: 'For x = cos u and y = sin u, eliminating u gives the unit circle. Restricting u to zero through π traces only the upper half, starting at the right. Negating y on that interval selects the lower half. To reverse the same upper arc, run u from π back to zero.',
        },
        {
          text: 'Elimination can also hide retracing. A path traced twice has twice the traveled length of the same curve traced once. List parameter values at endpoints, reversals and crossings before discarding them.',
        },
      ],
    },
    {
      title: 'Find the tangent on the chosen branch',
      steps: [
        {
          text: 'At a regular point at least one component derivative is nonzero. The derivative pair points along the direction of increasing parameter. Divide the components only when the horizontal derivative is nonzero.',
          math: String.raw`\frac{dy}{dx}=\frac{y'(u)}{x'(u)}`,
        },
        {
          text: 'A zero vertical component with a nonzero horizontal one gives a horizontal tangent. Reversing those roles gives a vertical tangent. If both vanish, return to nearby secants or the curve equation.',
        },
        {
          text: 'At a crossing, distinguish the angle of two tangent lines from the turn a moving tool makes. A line with slope m can be assigned the heading arctan m, with a vertical line assigned 90°. Reversing a line adds half a turn without changing the line.',
        },
        {
          text: 'For slopes 1 and −√3 the headings are 45° and −60°. Their separation is 105°. The smaller angle between the lines is 75°. In general, take the absolute difference d of the assigned headings and compare it with 180° − d. Both axes must use the same length scale.',
          math: String.raw`\theta_{\rm small}=\min\{d,180^\circ-d\}`,
        },
        {
          text: 'To differentiate slope with respect to position, apply the chain rule again. For example, if x = 2u and y = u² then the slope is u. Its rate of change per unit u is 1, but a unit increase in u advances x by 2, so the second derivative with respect to x is 1/2. Eliminating u gives y = x²/4 as a check.',
          math: String.raw`\frac{d^2y}{dx^2}=\frac{1}{x'}\frac{d}{du}\left(\frac{y'}{x'}\right)=\frac{x'y''-y'x''}{(x')^3}`,
        },
        {
          text: 'This second derivative measures how slope changes with horizontal position. It need not equal vertical acceleration, even when the parameter is time.',
        },
      ],
    },
    {
      title: 'Distance adds. Signed area remembers direction.',
      steps: [
        {
          text: 'A small parameter change produces two small coordinate changes. Combine them by Pythagoras before integrating to get travel along a piecewise smooth path.',
          math: String.raw`\ell=\int_a^b\sqrt{(x')^2+(y')^2}\,du`,
        },
        {
          text: 'The signed area integral uses the horizontal projection alone. If a curve above the axis runs right to left, the signed value is negative. To recover an ordinary area, identify each region and count it once.',
          math: String.raw`\int y\,dx=\int_a^b y(u)x'(u)\,du`,
        },
        {
          text: 'For a surface of revolution, use distance traveled on the physical curve. The norm of dr/du gives distance per unit change of parameter. The arc element stays positive on a moving segment in either direction. Multiply by the local circumference and check for overlapping sweeps.',
          math: String.raw`ds=\sqrt{(dx/du)^2+(dy/du)^2}\,|du|`,
        },
      ],
    },
    {
      title: 'Put a time law on the path',
      steps: [
        {
          text: 'Let the path coordinate u depend on elapsed time t. A prime below differentiates with respect to u. A dot differentiates with respect to time. Apply the chain rule to each component.',
          math: String.raw`\mathbf v=\mathbf r'(u)\dot u,\quad \mathbf a=\mathbf r''(u)\dot u^2+\mathbf r'(u)\ddot u`,
        },
        {
          text: 'For a circle of radius R, use u = θ in radians. Differentiate the pair R(cos θ, sin θ). The first derivative lies tangent to the circle and the second points inward.',
        },
        {
          text: 'The two directions are perpendicular. The tangential acceleration is signed along increasing angle. The inward component has nonnegative magnitude even when the angular speed is decreasing.',
          math: String.raw`v=R|\dot\theta|,\qquad a_t=R\ddot\theta,\quad a_n=R\dot\theta^2`,
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Two slopes at one crossing',
      prompt:
        'A plotting head follows x = u² − 1 and y = u³ − u for −2 ≤ u ≤ 2. Find both tangents at the origin and the vertical tangent elsewhere.',
      steps: [
        {
          text: 'The identity y = ux eliminates the parameter after squaring. Keep the original range of x and remember that squaring hides the signs.',
          math: String.raw`y^2=x^2(x+1),\qquad -1\le x\le3`,
        },
        {
          text: 'At the origin u equals either −1 or 1. Evaluate the derivative ratio separately. The earlier pass has slope −1 and the later pass has slope 1.',
          math: String.raw`\frac{dy}{dx}=\frac{3u^2-1}{2u}`,
        },
        {
          text: 'At u = 0 the derivative pair is (0, −1). The point is (−1, 0), so the tangent line is x = −1. The head is moving downward there.',
        },
      ],
      check:
        'The two passes through the origin have derivative pairs (−2, 2) and (2, 2). The same point can belong to two different regular branches.',
    },
    {
      title: 'An ellipse traced from right to left',
      prompt:
        'A tool traces the upper half of x = 3 cos u, y = 2 sin u for 0 ≤ u ≤ π. Coordinates are in centimeters. Find the signed integral of y dx and the geometric area below the arc.',
      steps: [
        {
          text: 'Horizontal position decreases throughout the interior. The derivative supplies a negative sine.',
          math: String.raw`\int y\,dx=\int_0^\pi(2\sin u)(-3\sin u)\,du`,
        },
        {
          text: 'The mean of sine squared over this interval is one half. The signed integral is −3π cm². The geometric area between the arc and the horizontal axis is 3π cm².',
        },
      ],
      check:
        'The full ellipse with semiaxes 3 and 2 cm has area 6π cm². Reversing the traversal changes the signed integral alone.',
    },
    {
      title: 'A mark on a rolling wheel',
      prompt:
        'A wheel of radius R rolls to the right without slipping on level ground. A rim mark starts in contact with the ground. Find the distance traveled by the mark in one full turn.',
      steps: [
        {
          text: 'Use positive clockwise rotation θ. The center advances Rθ and remains at height R. Relative to the center, the mark has horizontal offset −R sin θ and vertical offset −R cos θ.',
          math: String.raw`x=R(\theta-\sin\theta),\quad y=R(1-\cos\theta)`,
        },
        {
          text: 'Differentiate and combine the components. On 0 ≤ θ ≤ 2π the sine of the half angle stays nonnegative.',
          math: String.raw`\frac{ds}{d\theta}=R\sqrt{2-2\cos\theta}=2R\sin(\theta/2)`,
        },
        {
          text: 'Integrate across one turn. Both derivatives vanish at contact, but the arc integrand remains continuous there.',
          math: String.raw`\ell=2R\int_0^{2\pi}\sin(\theta/2)\,d\theta=8R`,
        },
      ],
      check:
        'The wheel center travels 2πR. The mark starts and ends on the ground with that same net displacement, but follows a longer curved path.',
    },
    {
      title: 'Can a stopped pen still have a tangent?',
      prompt:
        'A plotter follows x = 10u mm and y = 5u² mm. The signed time variable s = t/(1 s) runs from −1 to 1. Program A uses u = s³ and program B uses u = s². Both pens stop momentarily at the origin. Which retraces its path? Would a travel counter distinguish the two programs?',
      steps: [
        {
          text: 'At s = 0 both rates vanish, so the ratio of time derivatives gives 0/0. Use a secant from the origin before taking the limit. Both traces have a horizontal tangent.',
          math: String.raw`\frac{y-0}{x-0}=\frac u2\to0,\qquad \frac{dx}{dt}=(10\,\mathrm{mm})\frac{du}{dt}`,
        },
        {
          text: 'For A, u increases from −1 through 0 to 1. Its rate 3s² per second vanishes without changing sign. For B the rate 2s per second changes sign. The pen moves from u = 1 back to zero and returns over the same arc.',
        },
        {
          text: 'A covers both halves. B covers the right half twice. The length per unit u is even, so the two distances agree.',
          math: String.raw`\ell=(20\,\mathrm{mm})\int_0^1\sqrt{1+u^2}\,du`,
        },
        {
          text: 'With u = tan θ the integral becomes that of secant cubed from zero to π/4. Evaluate both endpoint terms.',
          math: String.raw`\ell=10\left(\sqrt2+\ln(1+\sqrt2)\right)\mathrm{mm}\approx22.956\,\mathrm{mm}`,
        },
      ],
      check:
        'Record net horizontal displacement alongside travel. Program A advances 20 mm and B ends where it started. Neither the travel counter nor the instant of rest distinguishes them alone.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A marker has x = 3t + 2t² and y = 4t − t² in meters, with t in seconds. Find its speed at t = 1 s. Give three decimal places in m/s.',
      label: 'Speed',
      unit: 'm/s',
      value: Math.sqrt(53),
      abs: 0.00055,
      slips: [
        {
          value: 9,
          feedback: 'Adding the components treats them as collinear. They point along perpendicular axes.',
        },
        {
          value: 2 / 7,
          feedback:
            'The ratio of components gives the tangent slope. Speed uses the magnitude of the velocity pair.',
        },
      ],
      hint: 'Differentiate both coordinates before combining them.',
      solution: [
        {
          text: 'At one second, the horizontal and vertical rates are 7 and 2 m/s. The length of the velocity vector is the speed.',
          math: String.raw`v=\sqrt{7^2+2^2}\,\mathrm{m/s}=\sqrt{53}\,\mathrm{m/s}\approx7.280\,\mathrm{m/s}`,
        },
      ],
      check: 'The speed must exceed the larger component magnitude and remain below the sum of magnitudes.',
    },
    {
      kind: 'choice',
      prompt:
        'A path is given by x = u³ and y = u⁶ for −1 ≤ u ≤ 1. Both derivatives vanish at u = 0. What is the tangent there?',
      options: [
        {
          text: 'Vertical because the horizontal rate is zero.',
          feedback: 'The vertical rate also vanishes. The regular vertical-tangent criterion does not apply.',
        },
        {
          text: 'Horizontal because the path is y = x².',
          feedback: 'Eliminating the parameter recovers an ordinary parabola with slope zero at the origin.',
        },
        {
          text: 'No unique tangent because the rate vector is zero.',
          feedback: 'A pause in the parameter can hide a smooth path. Check the nearby secants.',
        },
      ],
      correct: 1,
      hint: 'Express the sixth power as a square of the third power.',
      solution: [
        {
          text: 'For nonzero u the tangent slope is 2u³, which tends to zero. The eliminated equation gives a direct check at the origin.',
          math: String.raw`y=x^2,\quad \left.\frac{dy}{dx}\right|_{x=0}=0`,
        },
      ],
      check: 'The path crosses from negative x to positive x through a smooth minimum in y.',
    },
    {
      kind: 'number',
      prompt:
        'In dimensionless coordinates x = exp u and y = u², find the second derivative of y with respect to x at u = 2. Report four decimal places.',
      math: String.raw`\left.\frac{d^2y}{dx^2}\right|_{u=2}`,
      label: 'Rate of change of slope',
      unit: '',
      value: -2 / Math.exp(4),
      abs: 0.000055,
      slips: [
        {
          value: -2 / Math.exp(2),
          feedback:
            'This is the slope derivative with respect to u. Divide once more by the horizontal rate.',
        },
        {
          value: 2,
          feedback:
            'That is the second parameter derivative of y. The requested derivative uses x as its independent variable.',
        },
      ],
      hint: 'Write the slope as a product of 2u and exp(−u). After differentiating, divide by the horizontal rate.',
      solution: [
        {
          text: 'The slope is 2u exp(−u). Its derivative with respect to u is 2(1 − u) exp(−u). The horizontal rate is exp u.',
          math: String.raw`\frac{d^2y}{dx^2}=2(1-u)e^{-2u},\quad \left.\frac{d^2y}{dx^2}\right|_{u=2}=-2e^{-4}\approx-0.0366`,
        },
      ],
      check:
        'Eliminating u gives y = (ln x)². Its slope is positive but decreasing for x above e. The negative sign agrees.',
    },
    {
      kind: 'number',
      prompt:
        'A point travels along x = 2 cos u, y = 0 from u = 0 through u = 2π. Coordinates are in meters. How far does it travel?',
      label: 'Total distance',
      unit: 'm',
      value: 8,
      abs: 0.0001,
      slips: [
        { value: 0, feedback: 'That is the displacement. The point returns after reversing direction.' },
        { value: 4, feedback: 'That covers the first half of the motion. Include the trip back.' },
      ],
      hint: 'The sign of the horizontal derivative changes at π. Split the distance calculation there.',
      solution: [
        {
          text: 'The point travels from 2 to −2, then back to 2. The magnitude integral counts each leg.',
          math: String.raw`\ell=\int_0^{2\pi}2|\sin u|\,du=4+4=8\,\mathrm m`,
        },
      ],
      check: 'The set of visited points is only 4 m long. Travel counts repeated visits.',
    },
    {
      kind: 'choice',
      prompt:
        'A tool travels at strictly positive constant speed along a circle of fixed radius. Which quantity necessarily vanishes throughout the travel?',
      options: [
        {
          text: 'The full acceleration vector.',
          feedback: 'Velocity changes direction along the circle even at constant speed.',
        },
        {
          text: 'The inward normal acceleration.',
          feedback: 'It equals speed squared divided by radius, positive for the stated motion.',
        },
        {
          text: 'The tangential acceleration.',
          feedback:
            'A constant speed has zero time derivative. The remaining acceleration changes direction of travel.',
        },
      ],
      correct: 2,
      hint: 'Distinguish a change of velocity direction from a change of speed.',
      solution: [
        {
          text: 'Angular rate has constant magnitude for this fixed radius. Under differentiable motion it cannot reverse sign without passing through zero. Angular acceleration therefore vanishes.',
          math: String.raw`a_t=0,\qquad a_n=v^2/R>0`,
        },
      ],
      check: 'At larger radius with the same speed, the required inward acceleration decreases.',
    },
  ],
  assignment: {
    title: 'Time a quarter-circle transfer',
    brief:
      'A pickup head follows a counterclockwise arc of radius 0.40 m centered at the origin, starting on the positive x-axis. During a move of duration T, write s = t/T and prescribe θ(t) = (π/2)(3s² − 2s³) for 0 ≤ s ≤ 1. The head must start and finish at rest. A trial uses T = 2.00 s. The model imposes a peak speed limit of 0.45 m/s.',
    deliverables: [
      'Write x(t), y(t) and the angular velocity. Verify that the head starts and ends at rest and compute the arc length.',
      'Locate and evaluate peak speed. At that instant compute both acceleration components. Also give the initial one-sided tangential acceleration.',
      'Find the shortest T permitted by the speed limit. Explain what happens to speed and acceleration at the same progress fraction if duration doubles.',
      'Compare with constant angular speed over the same trial duration. Identify a motion requirement that constant angular speed misses.',
    ],
    review: [
      {
        text: 'Use x = 0.40 cos θ and y = 0.40 sin θ in meters. Arc length is 0.20π m. Chain differentiation gives the two angular rates.',
        math: String.raw`\dot\theta=\frac{3\pi}{T}s(1-s),\qquad \ddot\theta=\frac{3\pi}{T^2}(1-2s)`,
      },
      {
        text: 'The angular rate vanishes at both ends. The factor s(1 − s) equals 1/4 − (s − 1/2)², so its maximum is 1/4 at s = 1/2. Peak speed is 0.40 × 3π/(4T), about 0.4712 m/s for the trial. That exceeds the limit.',
      },
      {
        text: 'At midmove the tangential acceleration vanishes. The inward acceleration is 0.40(3π/8)² ≈ 0.5552 m/s². Immediately after starting, tangential acceleration is 0.40 × 3π/4 ≈ 0.9425 m/s².',
      },
      {
        text: 'Solve for T to get a minimum of 2π/3 s, about 2.0944 s. Doubling T halves the speed and quarters both acceleration components at fixed s.',
      },
      {
        text: 'A constant angular rate would give 0.3142 m/s over the same two seconds. It misses the rest conditions. The cubic time law meets the rest conditions. Its one-sided tangential accelerations at the ends are equal and opposite. If the head waits motionless before and after the move, the acceleration jumps at each join.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §7.1 · Parametric Equations',
      url: 'https://openstax.org/books/calculus-volume-2/pages/7-1-parametric-equations',
      lookFor: 'Check how the rolling-circle construction combines center translation and rim rotation.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §7.2 · Calculus of Parametric Curves',
      url: 'https://openstax.org/books/calculus-volume-2/pages/7-2-calculus-of-parametric-curves',
      lookFor:
        'Follow the extra division by dx/du in a second derivative. Compare the differentials used for area and length.',
    },
    {
      title: 'OpenStax University Physics Volume 1, §10.3 · Angular and Translational Quantities',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/10-3-relating-angular-and-translational-quantities',
      lookFor:
        'Relate inward and tangential components to angular speed and acceleration. Keep the angles in radians.',
    },
  ],
} satisfies Week
