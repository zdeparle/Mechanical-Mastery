import type {Application} from '../check'

export default [
  {
    "course": "diffeq",
    "week": "01",
    "title": "How do two half steps change the velocity prediction?",
    "prompt": "A carriage starts at velocity v and follows the law shown. Compare forward Euler estimates of velocity at time h. One calculation takes a single step, the other takes two equal half steps. Find the second estimate minus the first. Both runs start at time zero, and the drive ramp acts during both.",
    "givenMath": [
      "\\dot u=a+bt-ku,\\qquad u(0)=v"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Initial drive acceleration"
      },
      {
        "name": "b",
        "unit": "m/s^3",
        "meaning": "Rate of change of drive acceleration"
      },
      {
        "name": "k",
        "unit": "1/s",
        "meaning": "Positive drag rate"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial velocity"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Positive elapsed time"
      }
    ],
    "quantity": "Change in estimated velocity",
    "unit": "m/s",
    "expected": "h^2*(b-k*(a-k*v))/4",
    "derivation": [
      "Write the initial slope and advance to the halfway state with that slope. The time is now h divided by two.",
      "The new ramp value raises the slope by one term. The velocity change alters the drag by a second term.",
      "Only the last half interval uses a different slope. Multiply the change in slope by its duration."
    ],
    "stepMath": [
      "f_0=a-kv,\\qquad v_{1/2}=v+\\tfrac h2 f_0",
      "f_{1/2}=a+bh/2-kv_{1/2}=f_0+\\tfrac h2(b-k f_0)",
      "v_{\\rm two}-v_{\\rm one}=\\tfrac h2(f_{1/2}-f_0)=\\tfrac{h^2}{4}[b-k(a-kv)]"
    ],
    "check": "When the ramp is flat and the carriage starts at terminal velocity, both estimates should give the same velocity. Doubling h multiplies their signed difference by four.",
    "positive": "kh",
    "hint": "Both estimates use the initial slope for the first half interval. Which time and velocity determine the slope used on the second half?",
    "errors": [
      {
        "expression": "-k*h^2*(a-k*v)/4",
        "why": "The intermediate update changes the clock as well as the velocity. Evaluate the ramp at the new time."
      },
      {
        "expression": "h^2*(b-k*(a-k*v))/2",
        "why": "The changed slope acts for only half the interval. The first half cancels exactly in the comparison."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 3,
          "b": 2,
          "k": 0.4,
          "v": 0.6,
          "h": 0.15
        },
        "result": 0.00504
      },
      {
        "values": {
          "a": 1,
          "b": -0.5,
          "k": 1.2,
          "v": -0.8,
          "h": 0.2
        },
        "result": -0.028520000000000004
      }
    ],
    "edition": "442e6e94dc44"
  },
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
    "week": "03",
    "title": "How fast is the drum turning as material collects?",
    "prompt": "A drum captures a steady stream that brings no angular momentum about its axis. Deposited material stays on the drum and increases its moment of inertia from J at a constant rate g. An external motor torque starts at M and increases at rate b. Find the angular velocity at time T from initial angular velocity w. Include the changing inertia and neglect other torques.",
    "variables": [
      {
        "name": "J",
        "unit": "kg*m^2",
        "meaning": "Positive initial inertia"
      },
      {
        "name": "g",
        "unit": "kg*m^2/s",
        "meaning": "Positive inertia gain per second"
      },
      {
        "name": "M",
        "unit": "N*m",
        "meaning": "Signed initial motor torque"
      },
      {
        "name": "b",
        "unit": "N*m/s",
        "meaning": "Signed change of torque per second"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive elapsed time"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Signed starting angular velocity"
      }
    ],
    "quantity": "Final angular velocity",
    "unit": "rad/s",
    "expected": "(J*w+M*T+b*T^2/2)/(J+g*T)",
    "derivation": [
      "The incoming stream carries no angular momentum. The derivative of the growing assembly’s angular momentum therefore equals the applied torque.",
      "Integrate the entire derivative. The torque ramp contributes a triangular area on the torque versus time graph.",
      "Divide by the inertia at the reading time. Every term in the numerator is an angular momentum."
    ],
    "stepMath": [
      "\\frac{d}{dt}[(J+gt)\\omega]=M+bt",
      "(J+gT)\\omega(T)-Jw=MT+bT^2/2",
      "\\omega(T)=\\frac{Jw+MT+bT^2/2}{J+gT}"
    ],
    "check": "With the motor off the angular momentum stays fixed while the growing inertia lowers the speed magnitude.",
    "positive": "JgT",
    "hint": "Write the balance for angular momentum. Which quantity multiplies the angular velocity inside the time derivative?",
    "errors": [
      {
        "expression": "w+(M*T+b*T^2/2)/(J+g*T)",
        "why": "This preserves the starting speed even when no torque acts. The conserved contribution is the initial angular momentum."
      },
      {
        "expression": "(J*w+M*T+b*T^2)/(J+g*T)",
        "why": "The ramp reaches its final value only at the end. Use the area under the torque history."
      }
    ],
    "samples": [
      {
        "values": {
          "J": 0.35,
          "g": 0.08,
          "M": 1.2,
          "b": -0.1,
          "T": 3,
          "w": 1
        },
        "result": 5.932203389830508
      },
      {
        "values": {
          "J": 1,
          "g": 0.2,
          "M": -0.2,
          "b": 0.1,
          "T": 4,
          "w": -2
        },
        "result": -1.111111111111111
      }
    ],
    "edition": "544105e2fe6b"
  },
  {
    "course": "diffeq",
    "week": "04",
    "title": "What launch velocity sets the first crossing?",
    "prompt": "A critically damped return mechanism starts at a positive displacement A from equilibrium. The unforced equation has a repeated root −p. Find the signed initial velocity that makes the displacement first cross zero at the specified positive time T. Positive velocity increases the displacement.",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Positive starting displacement"
      },
      {
        "name": "p",
        "unit": "1/s",
        "meaning": "Positive magnitude of the repeated root"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive crossing time"
      }
    ],
    "quantity": "Initial velocity",
    "unit": "m/s",
    "expected": "-A*(p+1/T)",
    "derivation": [
      "Fix the initial displacement. The remaining constant is the slope of the factor inside the exponential envelope.",
      "The exponential stays positive. A straight line starting above zero reaches its only zero at T if its slope has the value below.",
      "Differentiate the whole product at release. The envelope is already decreasing at that instant."
    ],
    "stepMath": [
      "x(t)=(A+Bt)e^{-pt}",
      "B=-A/T",
      "\\dot x(0)=B-pA=-A(p+1/T)"
    ],
    "check": "Delaying the crossing indefinitely makes the velocity approach the value that cancels the linear term. At that limiting velocity the motion only approaches zero.",
    "positive": "ApT",
    "hint": "A repeated root gives an exponential envelope multiplying a straight line in time. Which factor can actually change sign?",
    "errors": [
      {
        "expression": "-A/T",
        "why": "This is the slope inside the envelope. The derivative also includes the decay of the envelope at time zero."
      },
      {
        "expression": "A*(p-1/T)",
        "why": "The repeated root is negative. The exponential contributes a negative term to the initial velocity."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.05,
          "p": 3,
          "T": 0.2
        },
        "result": -0.4000000000000001
      },
      {
        "values": {
          "A": 0.3,
          "p": 0.5,
          "T": 1.5
        },
        "result": -0.3499999999999999
      }
    ],
    "edition": "c10524f8828c"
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
    "week": "06",
    "title": "Which delayed force would give this recorder reading?",
    "prompt": "A mass starts at displacement x with velocity v. A constant force F switches on at time T and stays on. A recorder returns Z, an exponentially weighted mean of displacement u over all future time, measured from release. The positive weighting rate p and the delay factor d are known. Recover the signed force using one Laplace transform value. All displacement is measured from the unloaded equilibrium.",
    "givenMath": [
      "m\\ddot u+c\\dot u+ku=F\\,\\mathrm H(t-T),\\quad u(0)=x,\\quad\\dot u(0)=v",
      "Z=p\\int_0^\\infty e^{-pt}u(t)\\,dt,\\quad d=e^{-pT}"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive mass"
      },
      {
        "name": "c",
        "unit": "N*s/m",
        "meaning": "Positive viscous damping"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive spring stiffness"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Signed initial displacement"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial velocity"
      },
      {
        "name": "p",
        "unit": "1/s",
        "meaning": "Positive recorder weighting rate"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Known delay factor above zero and at most one"
      },
      {
        "name": "Z",
        "unit": "m",
        "meaning": "Recorded weighted mean displacement"
      }
    ],
    "quantity": "Applied force after the switch",
    "unit": "N",
    "expected": "((m*p^2+c*p+k)*Z-p*((m*p+c)*x+m*v))/d",
    "derivation": [
      "Call the Laplace transform U. A delayed constant has a switch factor and a pole at zero. The transformed derivatives retain both starting data.",
      "Evaluate at p and multiply through by p. The normalized integral is then exactly the recorder output.",
      "Divide by the positive delay factor. A long delay weakens the recorder’s response and magnifies errors in the recovered force."
    ],
    "stepMath": [
      "(ms^2+cs+k)U(s)-(ms+c)x-mv=F e^{-sT}/s",
      "(mp^2+cp+k)Z-p(mp+c)x-mpv=Fd",
      "F=\\frac{(mp^2+cp+k)Z-p[(mp+c)x+mv]}{d}"
    ],
    "check": "For an immediate switch from rest at a constant equilibrium, Z equals x and d equals one. The recovered force must be the spring force k times x.",
    "positive": "mckpd",
    "hint": "The recorder includes a factor of p in front of its integral. Write its reading in terms of the transform of u, then keep both initial conditions in the transformed balance.",
    "errors": [
      {
        "expression": "((m*p^2+c*p+k)*Z-p*((m*p+c)*x+m*v))*d",
        "why": "Delay already attenuates the measured forced response. Undo that attenuation while recovering the amplitude."
      },
      {
        "expression": "((m*p^2+c*p+k)*Z-p*(m*p+c)*x)/d",
        "why": "The initial velocity contributes to the transform of acceleration even if the initial displacement vanishes."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 1,
          "c": 2,
          "k": 5,
          "x": 0.04,
          "v": 0.3,
          "p": 2,
          "d": 0.5,
          "Z": 0.12
        },
        "result": 1.2800000000000005
      },
      {
        "values": {
          "m": 2,
          "c": 3,
          "k": 10,
          "x": -0.1,
          "v": 0.4,
          "p": 1.5,
          "d": 0.75,
          "Z": -0.02
        },
        "result": -0.9066666666666668
      }
    ],
    "edition": "0aa681af881a"
  },
  {
    "course": "diffeq",
    "week": "07",
    "title": "How far does a spindle coast after the drive fades?",
    "prompt": "A free spindle initially at rest receives a torque that falls linearly from M at time zero to zero at time d. Thereafter it coasts without friction. Derive the signed angular displacement from release to time T, with T at or after the end of the pulse. Use the displacement response to a unit angular impulse.",
    "variables": [
      {
        "name": "J",
        "unit": "kg*m^2",
        "meaning": "Positive moment of inertia"
      },
      {
        "name": "M",
        "unit": "N*m",
        "meaning": "Signed starting torque"
      },
      {
        "name": "d",
        "unit": "s",
        "meaning": "Positive pulse duration"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Reading time at least d"
      }
    ],
    "quantity": "Total angular displacement",
    "unit": "rad",
    "expected": "M*d*(3*T-d)/(6*J)",
    "derivation": [
      "The angular impulse in a short time slice changes the speed by the impulse divided by J. Its contribution keeps accumulating through the coast.",
      "Integrate only while torque is applied. The time remaining in the kernel still extends to the final reading.",
      "The two integrals are the pulse area and its first moment after scaling out M. The equivalent impulse acts one third of the duration after release."
    ],
    "stepMath": [
      "d\\theta=\\frac{M}{J}(1-s/d)(T-s)\\,ds",
      "\\theta(T)=\\frac{M}{J}\\left[T\\int_0^d(1-s/d)\\,ds-\\int_0^d s(1-s/d)\\,ds\\right]",
      "\\theta(T)=\\frac{Md}{2J}(T-d/3)"
    ],
    "check": "Beyond the pulse, increasing the reading time by one second adds one second of travel at the terminal speed. At T equal to d the spindle has already moved.",
    "positive": "JdT",
    "hint": "An impulse at time s changes the angular speed immediately. For how long does that change contribute to displacement?",
    "errors": [
      {
        "expression": "M*d*T/(2*J)",
        "why": "This places the entire impulse at release. A portion arrives later and has less time to move the spindle."
      },
      {
        "expression": "M*d*(T-d/2)/(2*J)",
        "why": "A triangular pulse with the largest torque at the start acts earlier than a uniform pulse with the same duration."
      }
    ],
    "samples": [
      {
        "values": {
          "J": 0.12,
          "M": 2,
          "d": 0.3,
          "T": 1
        },
        "result": 2.25
      },
      {
        "values": {
          "J": 1,
          "M": -3,
          "d": 0.5,
          "T": 0.5
        },
        "result": -0.25
      }
    ],
    "edition": "9cd5972b2a4e"
  },
  {
    "course": "diffeq",
    "week": "08",
    "title": "How much reaches the third sampling chamber?",
    "prompt": "Three well-mixed chambers pass a tracer downstream. Each loses tracer at the same first-order rate p. Fractions of the outflow from the first and second chambers enter the next at rates a and b as shown. Initially the first two hold masses A and B and the last is empty. Find the mass in the third after one common decay half-life T. There is no other input.",
    "givenMath": [
      "\\dot x_1=-px_1,\\quad\\dot x_2=ax_1-px_2,\\quad\\dot x_3=bx_2-px_3",
      "(x_1,x_2,x_3)(0)=(A,B,0),\\qquad e^{-pT}=1/2"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "kg",
        "meaning": "Positive first starting mass"
      },
      {
        "name": "B",
        "unit": "kg",
        "meaning": "Positive second starting mass"
      },
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Positive first transfer rate no greater than the loss rate"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Positive second transfer rate no greater than the loss rate"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive common decay half-life"
      }
    ],
    "quantity": "Mass in the third chamber",
    "unit": "kg",
    "expected": "b*B*T/2+a*b*A*T^2/4",
    "derivation": [
      "In the rescaled state the first mass is constant. The second grows at constant rate aA.",
      "Integrate the second chamber’s contribution. Tracer from the first chamber needs two successive transfers, creating a quadratic term.",
      "At one half-life convert the rescaled state back to physical mass. The common decay applies once to the whole expression."
    ],
    "stepMath": [
      "\\mathbf y=e^{pt}\\mathbf x,\\quad y_1=A,\\quad y_2=B+aAt",
      "y_3(T)=\\int_0^T b(B+aAt)\\,dt=bBT+abAT^2/2",
      "x_3(T)=bBT/2+abAT^2/4"
    ],
    "check": "If the first transfer is shut, only the initial mass in the second chamber can reach the third. That contribution still experiences the common decay.",
    "positive": "ABabT",
    "hint": "Multiply each mass by the same positive exponential to remove the diagonal loss. The remaining equations feed forward one chamber at a time.",
    "errors": [
      {
        "expression": "b*B*T+a*b*A*T^2/2",
        "why": "These are the rescaled masses. Restore the common decay before reporting physical mass."
      },
      {
        "expression": "b*B*T/2+a*b*A*T^2/2",
        "why": "Material from the first chamber is entering the second throughout the interval. Integrate that rising contribution over time."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 2,
          "B": 1,
          "a": 0.2,
          "b": 0.3,
          "T": 1.5
        },
        "result": 0.2925
      },
      {
        "values": {
          "A": 0.1,
          "B": 0.3,
          "a": 0.03,
          "b": 0.07,
          "T": 8
        },
        "result": 0.08736000000000001
      }
    ],
    "edition": "d7cf155b378a"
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
    "week": "10",
    "title": "How does a changing stiffness affect the fourth coefficient?",
    "prompt": "A stage begins at displacement X with signed speed V. Its restoring acceleration per unit displacement changes linearly in time. For the equation below near release, find the coefficient of t to the fourth power in the ordinary power series for x(t). The drive acceleration f is constant. Report the coefficient as it appears in the series.",
    "givenMath": [
      "\\ddot x+a(1+bt)x=f,\\quad x(t)=\\sum_{j=0}^\\infty c_j t^j"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1/s^2",
        "meaning": "Positive initial stiffness divided by mass"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Signed fractional rate of stiffness change"
      },
      {
        "name": "f",
        "unit": "m/s^2",
        "meaning": "Constant drive acceleration"
      },
      {
        "name": "X",
        "unit": "m",
        "meaning": "Initial displacement"
      },
      {
        "name": "V",
        "unit": "m/s",
        "meaning": "Initial velocity"
      }
    ],
    "quantity": "Coefficient of the fourth power",
    "unit": "m/s^4",
    "expected": "a*(a*X-f-2*b*V)/24",
    "derivation": [
      "Use the initial conditions to fill the first two coefficients. The constant part of the equation supplies the quadratic coefficient.",
      "At the second power the acceleration supplies twelve times the fourth coefficient. The time-varying stiffness shifts the linear term up by one power.",
      "Insert the two lower coefficients. A single power of the ramp rate multiplies the launch speed."
    ],
    "stepMath": [
      "c_0=X,\\quad c_1=V,\\quad 2c_2+aX=f",
      "12c_4+a c_2+ab c_1=0",
      "c_4=\\frac{a(aX-f-2bV)}{24}"
    ],
    "check": "For fixed stiffness, zero speed and a start at the forced equilibrium, the trajectory is constant. No fourth-order term should remain.",
    "positive": "a",
    "hint": "Match the constant term first. To get the fourth coefficient through the second derivative, match the terms multiplying the second power of time.",
    "errors": [
      {
        "expression": "a*(a*X-f-2*b*V)",
        "why": "This gives the fourth derivative at release. Divide it by the factorial of the power to get the series coefficient."
      },
      {
        "expression": "a*(a*X-f)/24",
        "why": "The linearly rising stiffness multiplies the linear displacement term. Their product already contributes at the second power in the differential equation."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 4,
          "b": 0.2,
          "f": 1,
          "X": 0.4,
          "V": 0.5
        },
        "result": 0.06666666666666668
      },
      {
        "values": {
          "a": 0.6,
          "b": -1,
          "f": 2,
          "X": 0.5,
          "V": -0.2
        },
        "result": -0.0525
      }
    ],
    "edition": "e776f294ab82"
  },
  {
    "course": "diffeq",
    "week": "11",
    "title": "What spring would give the observed string mode?",
    "prompt": "A taut string is fixed at its left end. The right end has negligible mass and is attached to a transverse spring of stiffness K. A small standing mode has shape sin(qx) with its first crest inside the span and its first positive node beyond it. A fit provides the phase ratio r shown below. Find K from the right boundary balance. Ignore damping and changes in tension.",
    "givenMath": [
      "r=\\frac{\\cos(qL)}{\\sin(qL)},\\qquad \\pi/2<qL<\\pi"
    ],
    "variables": [
      {
        "name": "P",
        "unit": "N",
        "meaning": "Positive string tension"
      },
      {
        "name": "q",
        "unit": "1/m",
        "meaning": "Positive spatial angular frequency"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Signed cosine to sine ratio at the right end, negative"
      }
    ],
    "quantity": "Transverse spring stiffness",
    "unit": "N/m",
    "expected": "-P*q*r",
    "derivation": [
      "The tension on the right attachment points back along the string. Its transverse component is minus the tension times the small slope. The spring pulls opposite the end displacement.",
      "Substitute a nonzero modal amplitude. The spatial derivative introduces q and changes sine to cosine.",
      "The endpoint is not a node. Divide by the sine to read off the stiffness."
    ],
    "stepMath": [
      "P\\,y'(L)+K\\,y(L)=0",
      "Pq\\cos(qL)+K\\sin(qL)=0",
      "K=-Pq\\cot(qL)=-Pqr"
    ],
    "check": "As the first crest approaches the endpoint the string becomes horizontal there. A vanishing spring stiffness is consistent with that free-end limit.",
    "positive": "Pq",
    "hint": "For a positive end displacement, the spring pulls down. What direction does the tension point when the string slopes down toward the right?",
    "errors": [
      {
        "expression": "P*q*r",
        "why": "The fitted ratio is negative. Use the direction of the string force on the right attachment to obtain a positive restoring spring."
      },
      {
        "expression": "-P*q/r",
        "why": "The balance takes the slope divided by the displacement. Decide where the sine appears before using the fitted ratio."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 20,
          "q": 3,
          "r": -0.4
        },
        "result": 24
      },
      {
        "values": {
          "P": 150,
          "q": 1.25,
          "r": -2
        },
        "result": 375
      }
    ],
    "edition": "07f1bfc0d0d2"
  },
  {
    "course": "diffeq",
    "week": "12",
    "title": "How strongly does a pluck excite the first mode?",
    "prompt": "A string fixed at both ends is pulled up by height H at a point a from the left end and b from the right. The initial shape is straight on each side and the release speed is zero. Derive the first sine coefficient of the displacement. Use the supplied wave number q and sine value s. Neglect bending stiffness and assume small slopes.",
    "givenMath": [
      "q=\\frac{\\pi}{a+b},\\quad s=\\sin(qa)"
    ],
    "variables": [
      {
        "name": "H",
        "unit": "m",
        "meaning": "Positive height at release"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive length to the left support in the undeformed string"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Positive length to the right support in the undeformed string"
      },
      {
        "name": "q",
        "unit": "1/m",
        "meaning": "Positive first wave number as defined"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Positive sine of the phase at the pluck"
      }
    ],
    "quantity": "First sine mode amplitude",
    "unit": "m",
    "expected": "2*H*s/(a*b*q^2)",
    "derivation": [
      "The normalization for a sine coefficient is two over the span. The first integration by parts trades the displacement for its constant slope on each side.",
      "The slopes have opposite signs. The two cosine integrals also have opposite signs because the sine vanishes at both supports.",
      "Combine the two contributions. The span cancels against the numerator when the two reciprocal lengths are added."
    ],
    "stepMath": [
      "B_1=\\frac{2}{(a+b)q}\\int_0^{a+b}y^{\\prime}(x)\\cos(qx)\\,dx",
      "\\int_0^{a+b} y^{\\prime}(x)\\cos(qx)\\,dx=\\frac{Hs}{aq}+\\frac{Hs}{bq}",
      "B_1=\\frac{2Hs}{abq^2}"
    ],
    "check": "Mirroring the release point exchanges the two lengths and leaves the first coefficient unchanged. At the center the result is eight times the height divided by pi squared.",
    "positive": "Habqs",
    "hint": "Integrate by parts over both straight pieces. The height is continuous where the slope jumps, so the boundary terms at that point cancel.",
    "errors": [
      {
        "expression": "H*s/(a*b*q^2)",
        "why": "The squared first sine mode integrates to half the span. Normalize by that integral before reporting the coefficient."
      },
      {
        "expression": "2*H*s*(1/a-1/b)/((a+b)*q^2)",
        "why": "At the center this would predict no first mode. The falling slope multiplies an integral with a negative sign."
      }
    ],
    "samples": [
      {
        "values": {
          "H": 0.01,
          "a": 0.5,
          "b": 0.5,
          "q": 3.141592653589793,
          "s": 1
        },
        "result": 0.008105694691387022
      },
      {
        "values": {
          "H": 0.02,
          "a": 0.25,
          "b": 0.75,
          "q": 3.141592653589793,
          "s": 0.7071067811865476
        },
        "result": 0.015284244486686837
      }
    ],
    "edition": "9e52862d2347"
  },
  {
    "course": "diffeq",
    "week": "13",
    "title": "How much heat crossed the midpoint?",
    "prompt": "An insulated rod of length L has constant heat capacity per unit length C and no internal source. Its initial temperature relative to its mean contains only the first two nonconstant cosine modes shown below. At a later time the first amplitude has fallen to a fraction r of its initial value. The left and right endpoints now read P and Q. Find the net energy that crossed the midpoint from left to right since release. Count reverse transfer as negative.",
    "givenMath": [
      "T(x,0)-\\bar T=A\\cos(qx)+B\\cos(2qx),\\qquad q=\\pi/L"
    ],
    "variables": [
      {
        "name": "C",
        "unit": "J/m/K",
        "meaning": "Positive heat capacity per unit length"
      },
      {
        "name": "q",
        "unit": "1/m",
        "meaning": "Positive first spatial angular frequency"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "First decay factor strictly between zero and one"
      },
      {
        "name": "P",
        "unit": "K",
        "meaning": "Positive final temperature at the left end"
      },
      {
        "name": "Q",
        "unit": "K",
        "meaning": "Positive final temperature at the right end"
      }
    ],
    "quantity": "Energy transferred to the right half",
    "unit": "J",
    "expected": "C*(P-Q)*(1-r)/(2*r*q)",
    "derivation": [
      "The second cosine has equal values at the two ends. The mean also cancels. The remaining difference measures the first mode at the later time.",
      "The integral of the second mode over the left half vanishes at every time. The first mode integrates to the reciprocal of q. The mean is conserved.",
      "Multiply the missing first-mode contribution by heat capacity per length. The insulated outer end leaves the midpoint as the only route for this loss."
    ],
    "stepMath": [
      "P-Q=2Ar,\\qquad A=\\frac{P-Q}{2r}",
      "\\int_0^{L/2}\\cos(2qx)\\,dx=0,\\qquad\\int_0^{L/2}\\cos(qx)\\,dx=1/q",
      "E=\\frac{CA(1-r)}{q}=\\frac{C(P-Q)(1-r)}{2rq}"
    ],
    "check": "No transfer is counted at the initial instant. A hotter left end gives positive transfer, and shifting both thermometer readings by the same amount changes nothing.",
    "positive": "CqrPQ",
    "hint": "Subtract the endpoint readings. Which mode drops out? Then count the energy lost by the left half of the rod.",
    "errors": [
      {
        "expression": "C*(P-Q)*(1-r)/(2*q)",
        "why": "The endpoint difference is a reading taken after diffusion. Reconstruct the initial amplitude before taking the lost fraction."
      },
      {
        "expression": "C*(P-Q)/(2*q*r)",
        "why": "This counts all the initial first-mode excess in the left half. Some of it is still there at the measurement time."
      }
    ],
    "samples": [
      {
        "values": {
          "C": 110,
          "q": 3.141592653589793,
          "r": 0.5,
          "P": 320,
          "Q": 300
        },
        "result": 350.1408748021698
      },
      {
        "values": {
          "C": 80,
          "q": 6.283185307179586,
          "r": 0.7,
          "P": 290,
          "Q": 310
        },
        "result": -54.567409060078404
      }
    ],
    "edition": "7c97843fbf51"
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
