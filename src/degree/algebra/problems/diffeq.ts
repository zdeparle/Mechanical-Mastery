import type {Application} from '../check'

export default [
  {
    "course": "diffeq",
    "week": "02",
    "title": "Time spent in a slow recovery tail",
    "prompt": "A normalized sensor state y relaxes according to dy/dt = −ky²/(1 + by²) while y is positive. The record begins at y = u. How long does it take to reach y = v for the first time? Give the exact time for this model.",
    "variables": [
      {
        "name": "k",
        "unit": "1/s",
        "meaning": "Positive rate coefficient"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive saturation parameter"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Positive initial state"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Positive target below u"
      }
    ],
    "quantity": "First passage time",
    "unit": "s",
    "expected": "(1/v-1/u+b*(u-v))/k",
    "derivation": [
      "The denominator stays positive and the rate is strictly negative between the two states. The trajectory passes each interior value only once.",
      "Use the state as the integration variable. A unit decrease takes time (1/y² + b)/k per unit state change. Integrate this positive quantity from v to u.",
      "The two antiderivative terms are −1/y and by, both divided by k. Take the difference at u and v."
    ],
    "check": "For a target approaching zero, the reciprocal term grows without bound. A positive threshold is reached in finite time even though the zero state is approached only asymptotically.",
    "positive": "kbuv",
    "hint": "When the state falls, which ordering of the integration limits lets you integrate the reciprocal of the speed as a positive quantity?",
    "errors": [
      {
        "expression": "(1/v-1/u)/k",
        "why": "This is the unsaturated limit. The extra denominator in the rate adds time throughout the interval."
      },
      {
        "expression": "(1/v-1/u+b*(1/v-1/u))/k",
        "why": "Inverting the rate leaves a constant term b alongside the inverse square. It adds time in proportion to the state drop."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 0.8,
          "b": 1.2,
          "u": 0.86,
          "v": 0.31
        },
        "result": 3.4037696924231073
      },
      {
        "values": {
          "k": 0.12,
          "b": 0.4,
          "u": 1.5,
          "v": 0.82
        },
        "result": 6.873712737127366
      }
    ],
    "edition": "a04a567575a0"
  },
  {
    "course": "diffeq",
    "week": "05",
    "title": "An offset in a forced-motion trend",
    "prompt": "A damped stage satisfies mx″ + cx′ + kx = F + rt + at²/2, where primes denote time derivatives. A logger removes the unique quadratic particular solution before examining the free oscillation or decay. What constant term belongs in that polynomial? Initial data are unknown.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Moving mass, positive"
      },
      {
        "name": "c",
        "unit": "N*s/m",
        "meaning": "Viscous damping coefficient, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Linear stiffness, positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Signed force at time zero"
      },
      {
        "name": "r",
        "unit": "N/s",
        "meaning": "Signed initial force rate"
      },
      {
        "name": "a",
        "unit": "N/s^2",
        "meaning": "Positive second derivative of force"
      }
    ],
    "quantity": "Constant displacement coefficient",
    "unit": "m",
    "expected": "F/k-c*r/k^2+(c^2-m*k)*a/k^3",
    "derivation": [
      "Write the trend as X + Vt + At²/2. Matching the quadratic terms gives kA = a.",
      "The terms linear in time require kV + cA = r. The quadratic displacement therefore affects the linear part through damping.",
      "At constant order, kX + cV + mA = F. Substitute A and V to isolate X. The free solution can still change the physical position at time zero."
    ],
    "check": "For a constant force, both rate coefficients vanish and the trend reduces to F/k. With a linear force ramp alone the displacement trend lags the static prediction by cr/k² for r positive.",
    "positive": "mcka",
    "hint": "Start with the highest power of time. Which two derivatives also contribute to the constant part of the force?",
    "errors": [
      {
        "expression": "F/k-c*r/k^2+c^2*a/k^3",
        "why": "This is the massless balance. The trend has constant acceleration a/k, so its inertial force also enters at constant order."
      },
      {
        "expression": "F/k-c*r/k^2-m*a/k^2",
        "why": "Using r/k as the trend velocity at zero omits the damping correction needed to balance the term linear in time."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 2.2,
          "c": 14,
          "k": 680,
          "F": 3,
          "r": 5,
          "a": 80
        },
        "result": 0.003929625483411357
      },
      {
        "values": {
          "m": 0.65,
          "c": 7,
          "k": 55,
          "F": -2,
          "r": -3,
          "a": 27
        },
        "result": -0.027271224643125473
      }
    ],
    "edition": "5684c9a46aa0"
  },
  {
    "course": "diffeq",
    "week": "09",
    "title": "A gain that changes the local stability",
    "prompt": "A two-state controller uses dimensionless readings x and y. Its rates are x′ = −ax + b(y − s) + g(y² − s²) and y′ = dx − f(y − s). The operating point is (0,s). As the nonnegative gain g increases, at what value does the linearization first acquire a zero eigenvalue?",
    "variables": [
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Positive decay coefficient in the first channel"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Positive linear cross gain"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Positive reference value of the second reading"
      },
      {
        "name": "d",
        "unit": "1/s",
        "meaning": "Positive return gain"
      },
      {
        "name": "f",
        "unit": "1/s",
        "meaning": "Positive decay coefficient satisfying af greater than bd"
      }
    ],
    "quantity": "Critical gain",
    "unit": "1/s",
    "expected": "(a*f-b*d)/(2*s*d)",
    "derivation": [
      "The squared term vanishes at the operating point but has derivative 2s there. The first row of the Jacobian is (−a, b + 2gs), and the second is (d, −f).",
      "The trace stays negative. The determinant af − d(b + 2gs) starts positive and falls linearly with g. A zero eigenvalue occurs when this determinant vanishes.",
      "Set the determinant to zero and divide by 2sd. Above this gain the determinant is negative, giving a saddle. Right at equality the linearization alone cannot classify the nonlinear equilibrium."
    ],
    "check": "A smaller positive reference s makes the quadratic channel less sensitive to a small change in y. The gain needed to reach this threshold therefore grows.",
    "positive": "absdf",
    "hint": "Compare the value and slope of y² − s² at y = s. Which one enters the linearized response?",
    "errors": [
      {
        "expression": "(a*f-b*d)/(s*d)",
        "why": "The local slope of y squared is twice the operating value. Using just s would double the required gain."
      },
      {
        "expression": "a*f/(2*s*d)",
        "why": "This removes the existing linear cross gain. Even at g = 0 an increase in y already feeds into x."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 4,
          "b": 0.8,
          "s": 1.5,
          "d": 2,
          "f": 3
        },
        "result": 1.7333333333333314
      },
      {
        "values": {
          "a": 1.8,
          "b": 0.5,
          "s": 0.6,
          "d": 3,
          "f": 1.5
        },
        "result": 0.33333333333333276
      }
    ],
    "edition": "5c4d2beb109c"
  },
  {
    "course": "diffeq",
    "week": "14",
    "title": "A sensor on the rising front of a string pulse",
    "prompt": "A long ideal string initially lies flat. Its transverse velocity at position x is v[1 − (x/a)²] for −a ≤ x ≤ a and zero elsewhere. A sensor at X to the right of the pulse is read at time t while the front is passing. The wave speed is c and no reflection has arrived. What signed transverse displacement should the sensor report?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Half-width of the initial velocity profile, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial transverse velocity at the center"
      },
      {
        "name": "c",
        "unit": "m/s",
        "meaning": "Wave speed, positive"
      },
      {
        "name": "X",
        "unit": "m",
        "meaning": "Sensor coordinate, greater than a"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Time after release, strictly between (X − a)/c and (X + a)/c"
      }
    ],
    "quantity": "Sensor displacement",
    "unit": "m",
    "expected": "v*(a-X+c*t)^2*(2*a+X-c*t)/(6*c*a^2)",
    "derivation": [
      "With zero initial displacement, the traveling-wave solution integrates the initial velocity from X − ct to X + ct and divides by 2c.",
      "Write z = X − ct. During the specified interval −a < z < a, while the upper characteristic lies past a. Only the interval from z to a contributes.",
      "The primitive is v[x − x³/(3a²)]. Evaluate it at a and z, then divide by 2c and factor the numerator as (a − z)²(2a + z)."
    ],
    "check": "At first arrival the displacement and its time slope both vanish. At t = X/c the sensor has accumulated half the full velocity integral, giving va/(3c).",
    "positive": "acXt",
    "hint": "Locate both ends of the expanding interval on the initial string. Which part of that interval actually has nonzero initial velocity?",
    "errors": [
      {
        "expression": "v*(a-X+c*t)^2*(2*a+X-c*t)/(3*c*a^2)",
        "why": "The initial velocity launches waves in both directions. Omitting the factor one half assigns the full response to the right-moving front."
      },
      {
        "expression": "v*(a-X+c*t)/(2*c)",
        "why": "This treats the initial velocity as constant across the sampled segment. It falls to zero at the leading edge."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.35,
          "v": 0.24,
          "c": 12,
          "X": 2,
          "t": 0.16
        },
        "result": 0.0015472653061224491
      },
      {
        "values": {
          "a": 0.6,
          "v": -0.5,
          "c": 25,
          "X": 4,
          "t": 0.17
        },
        "result": -0.006355324074074076
      }
    ],
    "edition": "6356966ce906"
  }
] satisfies Application[]
