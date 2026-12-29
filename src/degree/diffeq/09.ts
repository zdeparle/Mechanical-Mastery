import figures from '../figures/diffeq/09'
import type { Week } from '../types'

export default {
  figures,
  id: '09',
  title: 'Nonlinear systems and local stability',

  question:
    'A damped pendulum can balance vertically in two orientations. How can the same hardware recover after a disturbance near one orientation and fall away from the other?',
  goals: [
    'Find equilibrium points by intersecting nullclines and linearize about each point.',
    'Classify local motion from a planar Jacobian and recognize inconclusive eigenvalues.',
    'Use an energy function or the original nonlinear rate to check conclusions beyond linearization.',
  ],
  needs: [
    'Differentiate a function of several variables and form a Jacobian.',
    'Interpret real and complex eigenvalues of a continuous generator.',
    'Calculate mechanical energy and its derivative along a trajectory.',
  ],
  sections: [
    {
      title: 'Find where both state derivatives vanish',
      steps: [
        {
          text: 'For an autonomous planar system x′ = f(x, y), y′ = g(x, y), a state remains fixed only where both right sides vanish. The set f = 0 is the x nullcline. At a point there with g ≠ 0 the velocity points vertically, so the state need not stay on that nullcline. On g = 0 with f ≠ 0, the velocity points horizontally.',
        },
        {
          text: 'Intersect the two curves before linearizing. A constant term in the local expansion disappears only at an equilibrium. Coordinates such as concentration or speed may also impose a physical domain that excludes some roots.',
        },
        {
          text: 'At an equilibrium p write the perturbation as z. The first-order Taylor terms give a linear model with constant coefficients. Evaluate the derivatives at the actual equilibrium point p.',
          math: String.raw`z'=J(p)z+o(\|z\|),\qquad J=\begin{bmatrix}f_x&f_y\\g_x&g_y\end{bmatrix}`,
        },
        {
          text: 'A local approximation describes sufficiently small perturbations. It cannot by itself determine whether a faraway initial condition approaches this equilibrium or another one.',
        },
      ],
    },
    {
      title: 'Read the stability test in continuous time',
      steps: [
        {
          text: 'For a real two-by-two Jacobian, let τ be its trace and Δ its determinant. The characteristic polynomial is λ² − τλ + Δ. Its discriminant distinguishes real roots from a conjugate pair.',
        },
        {
          text: 'A negative determinant gives one positive and one negative root, a saddle. With positive determinant and negative trace both real parts are negative. Distinct real roots give a stable node and a complex pair gives a stable spiral. Positive trace with positive determinant gives growth.',
        },
        {
          text: 'For a continuously differentiable vector field, strictly negative real parts guarantee local asymptotic stability. A positive real part proves instability. When some real parts vanish and none are positive, nonlinear terms can decide the outcome.',
        },
        {
          text: 'Stability means a sufficiently small initial disturbance stays small for all forward time. Asymptotic stability also requires convergence back to the equilibrium. A conservative center may have the first property without the second.',
        },
      ],
    },
    {
      title: 'Use a quantity that follows the motion',
      steps: [
        {
          text: 'Seek a differentiable scalar V that has a strict minimum at the equilibrium. Subtract its equilibrium value. Its rate along the trajectories follows from the chain rule.',
          math: String.raw`\dot V=V_x f+V_y g`,
        },
        {
          text: 'If V is positive away from the equilibrium and its rate is nonpositive nearby, sufficiently small enclosed sublevel sets cannot be left. A strictly negative rate away from the equilibrium gives a local asymptotic stability test.',
        },
        {
          text: 'With a nonpositive rate, inspect the entire zero-rate set. A state can have zero speed at a turning point and immediately accelerate. In a compact region the trajectory cannot leave, with V̇ ≤ 0 throughout, the distance to the largest invariant subset of V̇ = 0 tends to zero. The trajectory need never enter that subset at finite time. This is the invariance principle.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Two pendulum orientations',
      prompt:
        'In normalized time a pendulum obeys θ′ = v and v′ = −sin θ − 0.4v. Angle is measured in radians from downward vertical. Classify the downward and upright orientations.',
      steps: [
        {
          text: 'Equilibria satisfy v = 0 and sin θ = 0. Up to full rotations take θ = 0 and θ = π. The Jacobian depends on the angle.',
          math: String.raw`J=\begin{bmatrix}0&1\\-\cos\theta&-0.4\end{bmatrix}`,
        },
        {
          text: 'Downward, the determinant is 1 and trace −0.4. The roots are −0.2 ± i√0.96. Nearby trajectories spiral inward.',
        },
        {
          text: 'Upright, the determinant is −1. A positive root and a negative root give a saddle. Trajectories along its local stable curve can approach the saddle. Arbitrarily small disturbances off this curve can depart.',
        },
      ],
      check:
        'The restoring term is approximately −θ near zero. About π it instead adds a positive multiple of the angular perturbation.',
    },
    {
      title: 'An energy bound on a finite displacement',
      prompt:
        'For the same damped pendulum start at θ = π/2 and v = 1. Can it pass over the upright orientation with no added torque?',
      steps: [
        { text: 'Choose V = v²/2 + 1 − cos θ. At the start V = 1.5. At any upright angle V is at least 2.' },
        {
          text: 'Along the trajectory the derivative is v(−sin θ − 0.4v) + v sin θ = −0.4v². The energy cannot increase. The upright state is inaccessible.',
        },
        {
          text: 'The connected part of V ≤ 1.5 around zero is compact in the angle-speed plane. On v = 0 only an equilibrium stays there. The sole such point in this component is the downward equilibrium, so the trajectory approaches it.',
        },
      ],
      check:
        'At the initial state the energy rate is −0.4. Turning points can have zero instantaneous rate without violating the nonincrease argument.',
    },
    {
      title: 'The same Jacobian, three outcomes',
      prompt:
        'In scaled coordinates consider x′ = −y + ax(x² + y²) and y′ = x + ay(x² + y²). Classify the origin for a negative, zero and positive.',
      steps: [
        {
          text: 'All three have the same linear part, a pure rotation. Its eigenvalues are ±i. Compute the derivative of squared radius R = x² + y².',
        },
        {
          text: 'The cross terms cancel, leaving R′ = 2aR². When a < 0 every nonzero radius shrinks toward zero, so the origin is asymptotically stable. When a = 0 each circular orbit retains its radius. The origin is stable without attraction. When a > 0 every nonzero radius grows, so the origin is unstable.',
        },
      ],
      check:
        'Integrating gives R = R₀/(1 − 2aR₀t) on its interval of existence. The sign information agrees with the three classifications.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Positive equilibrium x coordinate',
      unit: '',
      value: 2,
      abs: 0.0005,
      slips: [
        {
          value: 0,
          feedback: 'The origin is another equilibrium. The problem asks for the strictly positive one.',
        },
      ],
      prompt:
        'For x′ = y − x and y′ = 2x − y² in normalized variables, find the strictly positive equilibrium x coordinate.',
      hint: 'Solve the first nullcline for y and substitute into the second.',
      solution: [
        {
          text: 'The first equation requires y = x. Then 2x − x² = 0 gives x = 0 or x = 2. The positive equilibrium is (2, 2).',
        },
      ],
      check: 'Both rates vanish at (2, 2). A zero of only one rate would not suffice.',
    },
    {
      kind: 'choice',
      prompt:
        'A continuously differentiable planar model has a Jacobian with trace −3 and determinant −4 at one equilibrium. Which classification applies?',
      hint: 'The determinant is the product of the two eigenvalues.',
      options: [
        {
          text: 'A stable node.',
          feedback: 'The negative determinant forces one positive eigenvalue.',
        },
        {
          text: 'A saddle.',
          feedback: 'The roots are 1 and −4. One direction expands and one contracts in the linearization.',
        },
        { text: 'An attracting spiral.', feedback: 'A conjugate pair would have a nonnegative product.' },
      ],
      correct: 1,
      solution: [
        {
          text: 'The characteristic polynomial λ² + 3λ − 4 factors as (λ − 1)(λ + 4). Both real parts are nonzero, so the saddle classification applies locally.',
        },
      ],
      check: 'An arbitrarily small perturbation along the growing linear direction challenges stability.',
    },
    {
      kind: 'number',
      label: 'Energy rate',
      unit: '',
      value: -1.2,
      abs: 0.0005,
      slips: [
        { value: -0.6, feedback: 'Multiply the damping force by velocity once more to obtain its power.' },
      ],
      prompt:
        'A normalized pendulum obeys θ′ = v and v′ = −sin θ − 0.3v. At θ = π/3 and v = −2, find the derivative of V = v²/2 + 1 − cos θ.',
      hint: 'Differentiate each term along the motion before substituting the state.',
      solution: [{ text: 'The sine terms cancel in V′ = vv′ + sin(θ)θ′. What remains is −0.3v² = −1.2.' }],
      check:
        'Changing the sign of the velocity at fixed magnitude leaves the instantaneous dissipation unchanged.',
    },
    {
      kind: 'choice',
      prompt:
        'The Jacobian of a smooth planar nonlinear system has eigenvalues ±3i at an equilibrium. What follows about the nonlinear motion from the eigenvalues alone?',
      hint: 'Terms of order three can alter a radius even when the linear part preserves it.',
      options: [
        {
          text: 'Nearby nonlinear orbits close on themselves.',
          feedback: 'The linearized system has closed orbits. Higher-order terms may change their radius.',
        },
        {
          text: 'The equilibrium repels nearby orbits.',
          feedback: 'Nonlinear damping could make it attracting.',
        },
        {
          text: 'The nonlinear stability remains undecided.',
          feedback: 'The missing real parts leave attraction and repulsion undecided.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The first-order approximation is a center. Examine a conserved quantity or the sign of a radial derivative in the original dynamics.',
        },
      ],
      check: 'A weak cubic radial term changes stability without changing the Jacobian at zero.',
    },
    {
      kind: 'number',
      label: 'Trace',
      unit: '',
      value: -5,
      abs: 0.0005,
      slips: [
        {
          value: -1,
          feedback: 'That is the trace at the origin. Evaluate the derivatives at the specified equilibrium.',
        },
      ],
      prompt:
        'A nonlinear actuator model is x′ = y and y′ = −(x − 2) − (1 + x²)y. Find the Jacobian trace at the equilibrium (2, 0).',
      hint: 'Only the derivative of the first row with respect to x and the second row with respect to y appear in the trace.',
      solution: [{ text: 'The diagonal entries are 0 and −(1 + x²). At x = 2 their sum is −5.' }],
      check:
        'The off-diagonal entries there are 1 and −1, yielding a positive determinant and two negative real roots.',
    },
  ],
  assignment: {
    title: 'Distinguish latching from small-signal stability',
    brief:
      'An idealized bistable flexure has scaled equations x′ = v and v′ = x − x³ − 0.5v. Its potential is U = (x² − 1)²/4. There is no applied drive. A test starts at x = 1 with v = −0.6.',
    deliverables: [
      'Find all equilibria and classify their linearizations.',
      'Prove an energy inequality and decide whether this release can cross x = 0.',
      'Find the lower bound on initial speed magnitude needed to have enough initial energy to reach x = 0 from x = 1. Explain why energy alone cannot certify crossing.',
    ],
    review: [
      {
        text: 'The fixed points are (0, 0) and (±1, 0). The lower-left Jacobian entry is 1 − 3x². At zero the determinant is −1, a saddle. At either well the determinant is 2 and trace −0.5, giving stable spirals.',
      },
      {
        text: 'Since U′(x) = x³ − x, the chain rule gives V̇ = vv′ + (x³ − x)v for V = v²/2 + U. The conservative terms cancel, leaving V̇ = −0.5v². The release has V = 0.18, below the barrier U(0) = 0.25. This motion remains on the positive side.',
      },
      {
        text: 'Initial kinetic energy alone must reach at least 0.25, requiring |v₀| ≥ √0.5 ≈ 0.7071. Any nontrivial travel dissipates energy, so equality cannot reach the barrier. Even a larger initial energy requires checking the trajectory and losses.',
      },
    ],
  },
  readings: [
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 8.1 · Linearization, critical points, and equilibria',
      url: 'https://www.jirka.org/diffyqs/html/linearization_section.html',
      lookFor: 'Find the correct expansion point and identify the linear terms after a change of origin.',
    },
    {
      title: 'Jiří Lebl, Notes on Diffy Qs 8.2 · Stability and classification of isolated critical points',
      url: 'https://www.jirka.org/diffyqs/html/nlinstability_section.html',
      lookFor:
        'Use the trace and determinant to classify a planar equilibrium and identify the cases left open.',
    },
    {
      title: 'MIT Underactuated Robotics · Lyapunov analysis of the damped pendulum',
      url: 'https://underactuated.mit.edu/lyapunov.html',
      lookFor: 'Examine why zero instantaneous energy loss need not imply a permanent state of rest.',
    },
  ],
} satisfies Week
