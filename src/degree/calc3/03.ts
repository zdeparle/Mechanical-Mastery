import figures from '../figures/calc3/03'
import type { Week } from '../types'

export default {
  figures,
  id: '03',
  title: 'Space curves, velocity and curvature',

  question:
    'A tool follows a helical groove. Does satisfying the speed limit also keep its acceleration within bounds while the spindle speeds up?',
  goals: [
    'Differentiate and integrate a vector-valued path component by component, with initial conditions.',
    'Relate a change in parameter to arc length, unit tangent and curvature.',
    'Separate tangential from normal acceleration and compare a steady pass with a speed ramp.',
  ],
  needs: [
    'Differentiate parametric curves and use the chain rule.',
    'Compute a vector magnitude, dot product and cross product.',
    'Translate angular motion into radians per second.',
  ],
  workshop: '07-01',
  sections: [
    {
      title: 'Attach a clock to the curve',
      steps: [
        {
          text: 'A point moving in space has a position vector r(t). Take limits, derivatives and integrals of the three coordinates separately. A constant of integration is now a vector fixed by the initial data.',
          math: String.raw`\mathbf v=\dot{\mathbf r},\quad\mathbf a=\dot{\mathbf v},\quad\mathbf v(t)=\mathbf v(0)+\int_0^t\mathbf a(\tau)\,d\tau`,
        },
        {
          text: 'Displacement adds signed velocity components. Distance adds speed. A return to the starting point cancels displacement while leaving a positive path length for any nontrivial smooth trip.',
          math: String.raw`s(t)=\int_0^t\|\mathbf v(\tau)\|\,d\tau,\qquad\frac{ds}{dt}=v`,
        },
        {
          text: 'Here v without a bold symbol is speed. When speed stays positive, arc length increases strictly and can serve as a new parameter. An arc-length parameterization moves one unit of distance per unit of its parameter.',
        },
      ],
    },
    {
      title: 'Measure turning per meter',
      steps: [
        {
          text: 'Normalize the velocity to obtain the unit tangent T. Differentiate T dotted with itself. Its unit length forces the derivative to be perpendicular to T.',
          math: String.raw`\mathbf T=\frac{\mathbf v}v,\qquad \mathbf T\cdot\dot{\mathbf T}=0`,
        },
        {
          text: 'Curvature κ measures the change of tangent direction per unit arc length. Dividing the time rate by speed removes the effect of the clock. The units are inverse length.',
          math: String.raw`\kappa=\left\|\frac{d\mathbf T}{ds}\right\|=\frac{\|\dot{\mathbf T}\|}{v}`,
        },
        {
          text: 'Where curvature is positive, normalize dT/ds to obtain the principal normal N. The binormal B = T × N completes a right-handed orthonormal frame. A straight segment has zero curvature and no uniquely prescribed principal normal.',
        },
        {
          text: 'For a regular twice differentiable path in any parameter u, the equivalent cross-product expression is convenient. A zero parameter derivative invalidates this formula at that instant.',
          math: String.raw`\kappa=\frac{\|\mathbf r'(u)\times\mathbf r''(u)\|}{\|\mathbf r'(u)\|^3}`,
        },
      ],
    },
    {
      title: 'A changing speed and a changing direction',
      steps: [
        {
          text: 'Write velocity as speed times unit tangent. The product rule splits acceleration into a signed tangential term and an inward principal-normal term.',
          math: String.raw`\mathbf a=\dot v\,\mathbf T+v^2\kappa\,\mathbf N`,
        },
        {
          text: 'Project acceleration onto T to find the speed derivative. Crossing velocity with acceleration instead removes the tangential part. This also explains the third power of speed in the curvature formula.',
          math: String.raw`a_t=\frac{\mathbf v\cdot\mathbf a}{v},\qquad a_n=\frac{\|\mathbf v\times\mathbf a\|}{v}`,
        },
        {
          text: 'The components are perpendicular. Check a total acceleration limit using their squared sum. Doubling speed at a fixed location multiplies the required normal acceleration by four.',
        },
        {
          text: 'At a stop, compute acceleration from the original position law. Dividing by zero speed would erase the distinction between a momentary pause and a geometric singularity.',
        },
      ],
    },
    {title:'Give the same track a different clock',steps:[
      {text:'A path table gives position r as a function of a dimensionless setting u. A controller supplies u as a function of time. Primes below differentiate the track with respect to u. Dots follow the clock.',
        math:'\\mathbf v=\\mathbf r\'(u)\\dot u,\\qquad \\mathbf a=\\mathbf r\'\'(u)\\dot u^2+\\mathbf r\'(u)\\ddot u'},
      {text:'Differentiate both factors of velocity. One term follows the change in the track derivative. The other comes from the controller changing its rate. For a general parameter, the first term can have a component along the track too.'},
      {text:'Consider r(u) = (2u, 1 − u²) m at u = 1. The setting is decreasing at 0.50 s⁻¹ while its rate increases at 0.20 s⁻². Keep the minus sign on the first derivative until its square appears.',
        math:'\\begin{aligned}\\mathbf v&=(2,-2)(-0.50)=(-1,1)\\,\\mathrm{m/s}\\\\\\mathbf a&=(0,-2)(0.50)^2+(2,-2)(0.20)\\\\&=(0.4,-0.9)\\,\\mathrm{m/s^2}\\end{aligned}'},
      {text:'The velocity and acceleration have a negative dot product, so the tool is slowing. If a different command brought it to rest here with the same positive second derivative, its acceleration would still be (0.4, −0.4) m/s² along the track. That calculation requires no division by speed.'}
    ]},
  ],
  worked: [
    {
      title: 'Recover a path from a changing acceleration',
      prompt:
        'A test mass starts at (1, 0, 2) m with velocity (2, −1, 0) m/s. Its acceleration in m/s² is (0, 4, 6t) with t in seconds. Find its position and speed at two seconds.',
      steps: [
        {
          text: 'Integrate each acceleration component once. Set the three constants from the initial velocity.',
          math: String.raw`\mathbf v(t)=(2,-1+4t,3t^2)\quad\text{in m/s}`,
        },
        {
          text: 'Integrate again and add the initial position. The z component has now become cubic.',
          math: String.raw`\mathbf r(t)=(1+2t,-t+2t^2,2+t^3)\quad\text{in meters}`,
        },
        {
          text: 'At two seconds the position is (5, 6, 10) m and the velocity is (2, 7, 12) m/s. Speed is √197 m/s, about 14.04 m/s.',
        },
      ],
      check:
        'Differentiating the recovered position twice returns the prescribed acceleration. Both initial vectors are needed to select this path.',
    },
    {
      title: 'How sharply does a helix turn?',
      prompt:
        'A helix in centimeters is r(u) = (3 cos u, 3 sin u, 4u). Find its arc length per turn, an arc-length parameterization starting at u = 0 and the curvature.',
      steps: [
        {
          text: 'The derivative has constant length five. One turn therefore has length 10π cm. With s measured in centimeters, substitute u = s/5 to obtain the unit-speed form.',
          math: String.raw`\mathbf r(s)=(3\cos(s/5),3\sin(s/5),4s/5)`,
        },
        {
          text: 'Differentiate twice with respect to arc length. The second derivative is dT/ds and has magnitude 3/25 per centimeter.',
          math: String.raw`\frac{d\mathbf T}{ds}=-\frac3{25}(\cos(s/5),\sin(s/5),0)`,
        },
        {
          text: 'The principal normal points toward the helix axis. Radius of curvature is 25/3 cm. The spatial curve bends more gently than its circular projection of radius 3 cm.',
        },
      ],
      check:
        'Each turn advances 8π cm axially and travels 6π cm around the unwrapped cylinder. Their Pythagorean combination is 10π cm.',
    },
    {
      title: 'Acceleration on a nonuniform space curve',
      prompt:
        'For position (t, t², t³) in meters with t in seconds, compute the tangential and normal acceleration and the curvature at one second.',
      steps: [
        {
          text: 'The velocity is (1, 2, 3) m/s and acceleration is (0, 2, 6) m/s². Their dot product is 22 m²/s³. The cross product is (6, −6, 2) m²/s³.',
        },
        {
          text: 'Normalize with the appropriate power of speed.',
          math: String.raw`a_t=\frac{22}{\sqrt{14}},\qquad a_n=\frac{\sqrt{76}}{\sqrt{14}}\quad\text{in m/s}^2`,
        },
        {
          text: 'The normal acceleration is about 2.330 m/s². Dividing by the squared speed, 14 m²/s², gives curvature about 0.1664 m⁻¹.',
        },
      ],
      check:
        'The squared acceleration components sum to (484 + 76)/14 = 40, equal to the squared norm of the original acceleration.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A curved track has local radius of curvature 2.5 m. A cart travels at 4 m/s while slowing down. Find the magnitude of its normal acceleration at this instant.',
      label: 'Normal acceleration',
      unit: 'm/s²',
      value: 6.4,
      abs: 0.001,
      slips: [
        {
          value: 1.6,
          feedback:
            'Speed divided by radius gives a turning rate. Multiply by speed again for normal acceleration.',
        },
        {
          value: -6.4,
          feedback:
            'Slowing down changes the tangential sign. The inward normal magnitude stays nonnegative.',
        },
      ],
      hint: 'Curvature is the reciprocal of the radius of curvature.',
      solution: [
        {
          text: 'Use the instantaneous speed in the normal term.',
          math: String.raw`a_n=v^2\kappa=\frac{4^2}{2.5}\,\mathrm{m/s^2}=6.4\,\mathrm{m/s^2}`,
        },
      ],
      check: 'The full acceleration magnitude is greater if the speed is decreasing at a nonzero rate.',
    },
    {
      kind: 'choice',
      prompt:
        'A smooth curve is traversed twice in the same direction. Compare the same regular point on the same branch, where curvature is nonzero. The second pass is three times as fast as the first. Which quantity must agree on both passes?',
      options: [
        {
          text: 'The curvature.',
          feedback: 'Curvature is the change of unit tangent per unit length along the same regular path.',
        },
        {
          text: 'The normal acceleration magnitude.',
          feedback:
            'This scales with speed squared. It would agree on a straight segment, but a general curve can bend.',
        },
        {
          text: 'The time derivative of the unit tangent.',
          feedback: 'It includes the speed through the chain rule, so its magnitude can change.',
        },
      ],
      correct: 0,
      hint: 'Change the clock without changing any displacement along the path.',
      solution: [
        {
          text: 'At the same regular point on the same branch, curvature measures turning per unit length. It is independent of speed. The time derivative of the tangent scales with speed, and normal acceleration scales with its square. At nonzero curvature they grow by factors of three and nine. At zero curvature both vanish on both passes. This special case is possible but is not guaranteed.',
        },
      ],
      check: 'For a circle the geometric curvature remains one divided by radius at all nonzero speeds.',
    },
    {
      kind: 'number',
      prompt:
        'A velocity vector is (3, 4, 0) m/s while acceleration is (−6, 2, 3) m/s². Find the signed instantaneous rate of change of speed.',
      label: 'Tangential acceleration',
      unit: 'm/s²',
      value: -2,
      abs: 0.001,
      slips: [
        {
          value: -10,
          feedback:
            'That is the velocity–acceleration dot product. Normalize the velocity before projecting.',
        },
        {
          value: 7,
          feedback: 'Seven is the full acceleration magnitude. Its component along motion can be negative.',
        },
      ],
      hint: 'The unit tangent points along velocity. Divide by speed before taking the scalar projection.',
      solution: [
        {
          text: 'The speed is five. The z acceleration contributes no instantaneous change in speed because the z velocity is zero.',
          math: String.raw`\dot v=\frac{-18+8+0}5\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}`,
        },
      ],
      check: 'The negative sign means the speed is falling, even though the y velocity is increasing.',
    },
    {
      kind: 'number',
      prompt:
        'A point follows (2 cos u, 2 sin u, u) in meters between u = 0 and u = π. Find the traveled length to three decimal places.',
      label: 'Travel',
      unit: 'm',
      value: Math.PI * Math.sqrt(5),
      abs: 0.00055,
      slips: [
        {
          value: 2 * Math.PI,
          feedback: 'That is the projected half-circle length. The point climbs during the turn.',
        },
        {
          value: Math.hypot(4, Math.PI),
          feedback: 'That is the endpoint chord. The actual path wraps around the cylinder.',
        },
      ],
      hint: 'Differentiate by the parameter. The sum of the first two squared derivatives is constant.',
      solution: [
        {
          text: 'The path-length integrand is √(4 sin² u + 4 cos² u + 1) = √5. Integrate through a half turn.',
          math: String.raw`\ell=\pi\sqrt5\,\mathrm m\approx7.025\,\mathrm m`,
        },
      ],
      check:
        'Its length exceeds the projected arc of 2π m but stays below the sum of that arc and the rise of π m.',
    },
    {
      kind: 'choice',
      prompt:
        'A position law gives zero velocity at one instant and a nonzero acceleration there. What should you do before assigning a principal normal to the path at that point?',
      options: [
        {
          text: 'Take the acceleration direction as the normal.',
          feedback:
            'A straight-line reversal can have nonzero acceleration while its geometric path has zero curvature.',
        },
        {
          text: 'Inspect the path using a regular parameter if possible.',
          feedback:
            'The regular tangent and curvature formulas divide by speed. A geometric description may still be available.',
        },
        {
          text: 'Assign infinite curvature at the stationary point.',
          feedback: 'A zero denominator without a limiting analysis gives no such conclusion.',
        },
      ],
      correct: 1,
      hint: 'Compare x = t² on a straight line with a curve that has a true cusp.',
      solution: [
        {
          text: 'At zero speed the tangent formula needs a separate limit. Analyze the local geometry and the direction of traversal on each side. If the curve is straight there is no preferred principal normal.',
        },
      ],
      check:
        'A time parameter can pause on a regular geometric curve. The time law alone can make the usual formula singular.',
    },
  ],
  assignment: {
    title: 'Choose a spindle speed for a helical pass',
    brief:
      'A tool follows a cylindrical helix of radius 0.030 m and axial rise 0.040 m per full turn. Let θ increase with spindle rotation. Require total tool speed at most 0.50 m/s and acceleration magnitude at most 5.0 m/s². Ignore structural flex and assume exact motion. A proposed startup increases angular speed linearly from zero to the selected steady speed in 0.20 s.',
    deliverables: [
      'Write the path and derive arc length per radian. Use the rise per radian rather than the rise per revolution.',
      'Find the highest steady angular speed meeting both limits. Convert to rpm and give the corresponding axial feed speed.',
      'Evaluate total acceleration immediately before the proposed ramp ends. Explain whether the steady setting alone guarantees compliance during startup.',
      'Give one numerical revision to the final speed or ramp that satisfies both constraints throughout this idealized ramp.',
    ],
    review: [
      {
        text: 'Set R = 0.030 m and c = 0.040/(2π) m per radian. Use r = (R cos θ, R sin θ, cθ). The path factor d = √(R² + c²) is about 0.030668 m per radian.',
      },
      {
        text: 'The derivative with respect to θ is (−R sin θ, R cos θ, c), of length d. Its derivative is the inward vector (−R cos θ, −R sin θ, 0), of length R and perpendicular to the first. With angular speed ω the tool speed is dω. The inward acceleration is Rω², and changing ω adds a perpendicular component d times the angular acceleration. The speed bound allows about 16.304 rad/s. Acceleration limits ω to √(5/0.030) ≈ 12.910 rad/s.',
      },
      {
        text: 'Using the unrounded bound gives about 123.28 rpm and axial feed cω ≈ 0.08219 m/s. The rounded figure 12.910 rad/s is slightly above the exact bound. During the linear ramp, tangential acceleration dω/0.20 is about 1.980 m/s², with ω here denoting the final rate.',
      },
      {
        text: 'Throughout the ramp the tangential magnitude is constant while the inward term grows with the square of time. The largest one-sided value occurs at the end, where the inward term alone reaches 5.0 m/s². Total acceleration tends to √(5² + 1.980²) ≈ 5.378 m/s² just before the ramp ends. This exceeds the modeled limit.',
      },
      {
        text: 'Using 12 rad/s instead gives tangential acceleration about 1.840 m/s² and maximum normal acceleration 4.32 m/s². The total stays below 4.70 m/s² and speed stays below 0.369 m/s. This checks the ramp interior and one-sided limits. A real drive may also limit the jumps in acceleration.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §3.1 · Vector-Valued Functions and Space Curves',
      url: 'https://openstax.org/books/calculus-volume-3/pages/3-1-vector-valued-functions-and-space-curves',
      lookFor:
        'Keep the domain of the parameter attached to a space curve, especially when one projection repeats.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §3.2 · Calculus of Vector-Valued Functions',
      url: 'https://openstax.org/books/calculus-volume-3/pages/3-2-calculus-of-vector-valued-functions',
      lookFor: 'Trace the component integrals and the role of a vector initial value.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §3.3 · Arc Length and Curvature',
      url: 'https://openstax.org/books/calculus-volume-3/pages/3-3-arc-length-and-curvature',
      lookFor: 'Derive a tangent from a unit-speed path and compare both curvature formulas.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §3.4 · Motion in Space',
      url: 'https://openstax.org/books/calculus-volume-3/pages/3-4-motion-in-space',
      lookFor:
        'Resolve acceleration into tangential and principal-normal parts and check the sign convention.',
    },
  ],
} satisfies Week
