import type {Application} from '../check'

export default [
  {
    "course": "vibrations",
    "week": "01",
    "title": "Both ends of a massive spring move",
    "prompt": "A uniform spring of mass m connects two guided points. For signed generalized displacement q, their axial displacements measured along the same axis are aq and −bq. Assume the spring material’s axial velocity varies linearly along its original length. What effective mass does the spring alone add to the coordinate q?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Total spring mass, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "First end displacement ratio, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Magnitude of second end displacement ratio, positive"
      }
    ],
    "quantity": "Spring contribution to generalized mass",
    "unit": "kg",
    "expected": "m*(a^2-a*b+b^2)/3",
    "derivation": [
      "Let x be distance along the spring divided by its length, between zero and one. Local velocity divided by the generalized speed is a(1 − x) − bx.",
      "A strip of mass m dx contributes its mass times the square of this local ratio. Integrate over the spring.",
      "The two squared shape functions each integrate to one third. Their product integrates to one sixth, multiplied by −2ab because the ends move oppositely."
    ],
    "check": "When a and b both equal one, the middle stands still but the spring still contributes one third of its mass. Setting one ratio to zero gives the familiar fixed-end case.",
    "positive": "mab",
    "hint": "Write the local velocity as a linear blend of the two signed endpoint velocities. At what stage of a kinetic energy calculation should you square it?",
    "errors": [
      {
        "expression": "m*(a^2+a*b+b^2)/3",
        "why": "This uses end velocities with the same sign. Opposite end motion creates an interior point of zero velocity and a negative cross term in the square."
      },
      {
        "expression": "m*(a-b)^2/4",
        "why": "The mean velocity describes motion of the spring’s mass center. Squaring that mean misses motion of the material relative to its center."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.9,
          "a": 1,
          "b": 0.4
        },
        "result": 0.228
      },
      {
        "values": {
          "m": 0.24,
          "a": 0.35,
          "b": 1.25
        },
        "result": 0.0998
      }
    ],
    "edition": "b3c2094ab913"
  },
  {
    "course": "vibrations",
    "week": "02",
    "title": "How much position error accumulates after release?",
    "prompt": "An optical carriage moves freely after a latch releases it. Its signed error x is measured from static equilibrium. An imaging model penalizes the integral of squared displacement over the whole return. Derive this integral for a single linear mode with viscous damping. Keep the direction of the release velocity. Use a result valid for underdamped, critical and overdamped returns.",
    "givenMath": [
      "m\\ddot x+c\\dot x+kx=0,\\qquad I=\\int_0^\\infty x(t)^2\\,dt"
    ],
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
        "meaning": "Stiffness, positive"
      },
      {
        "name": "X",
        "unit": "m",
        "meaning": "Signed displacement at release"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial velocity along the same axis"
      }
    ],
    "quantity": "Integrated squared displacement",
    "unit": "m^2*s",
    "expected": "((m*v+c*X)^2+m*k*X^2)/(2*c*k)",
    "derivation": [
      "Let J be the integral of squared speed. Positive damping and stiffness make both displacement and speed vanish at long times. The damper absorbs the initial mechanical energy.",
      "Multiply the equation by x and integrate. The acceleration term contributes an endpoint product as well as the squared-speed integral.",
      "Use I for the requested integral. Substitute J and collect the signed product Xv with the two squared terms.",
      "Dividing by k gives square meters times seconds. Completing a square in v makes the nonnegative result explicit even for a release toward equilibrium."
    ],
    "stepMath": [
      "cJ=\\tfrac12mv^2+\\tfrac12kX^2",
      "\\int_0^\\infty x\\ddot x\\,dt=-Xv-J,\\qquad\\int_0^\\infty x\\dot x\\,dt=-X^2/2",
      "kI=mXv+mJ+cX^2/2",
      null
    ],
    "check": "For positive X, starting toward equilibrium reduces the integrated error compared with starting outward at the same speed. The difference is 2mX times the speed magnitude divided by k, even though the two releases have the same initial energy.",
    "positive": "mck",
    "hint": "First multiply the free-motion equation by velocity and integrate to get the squared-speed integral. Then multiply by displacement and integrate the acceleration term by parts.",
    "errors": [
      {
        "expression": "((m*v-c*X)^2+m*k*X^2)/(2*c*k)",
        "why": "The lower integration endpoint contributes −Xv to the acceleration integral. Moving it across the free-motion balance makes its contribution to the squared error positive for an outward release."
      },
      {
        "expression": "(m^2*v^2+c^2*X^2+m*k*X^2)/(2*c*k)",
        "why": "This gives equal error integrals for either sign of v. The initial product Xv disappears only if one of those initial values is zero."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 2,
          "c": 6,
          "k": 120,
          "X": 0.012,
          "v": 0.15
        },
        "result": 0.00012009999999999999
      },
      {
        "values": {
          "m": 1,
          "c": 25,
          "k": 100,
          "X": 0.01,
          "v": -0.18
        },
        "result": 0.0000029800000000000003
      }
    ],
    "edition": "4b72052f8626"
  },
  {
    "course": "vibrations",
    "week": "03",
    "title": "Identify a damper at one position in two releases",
    "prompt": "Two independent free-return tests on a linear carriage pass through the same positive displacement x from equilibrium. Record signed velocity and acceleration as (u,A) on an outward pass and (v,B) on an inward pass. A static force increment F moves the carriage through d. Infer the viscous damping coefficient without a mass measurement. Treat the synchronized readings as exact, with unchanged inertia, damping and stiffness.",
    "givenMath": [
      "B>A,\\qquad Av>Bu"
    ],
    "variables": [
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive force increment in the static test"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Corresponding static displacement increment, positive"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Common dynamic displacement, positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Outward velocity, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Inward velocity, negative"
      },
      {
        "name": "A",
        "unit": "m/s^2",
        "meaning": "Outward-pass acceleration, negative"
      },
      {
        "name": "B",
        "unit": "m/s^2",
        "meaning": "Inward-pass acceleration, greater than A and satisfying Av > Bu"
      }
    ],
    "quantity": "Viscous damping coefficient",
    "unit": "N*s/m",
    "expected": "F*x*(B-A)/(d*(A*v-B*u))",
    "derivation": [
      "The static experiment gives stiffness k = F/d. At either crossing the resisting spring force is kx and the applied test force is absent.",
      "Multiply the first equation by B and the second by A. Subtract in the order that leaves Av − Bu on the left.",
      "The determinant and acceleration difference are positive under the stated ordering. Divide and substitute F/d. A force divided by a speed gives the required viscous coefficient."
    ],
    "stepMath": [
      "mA+cu=-kx,\\qquad mB+cv=-kx",
      "c(Av-Bu)=kx(B-A)",
      null
    ],
    "check": "For equal speed magnitudes, averaging the acceleration readings isolates the spring contribution per unit mass. Their difference then isolates viscous resistance. The general expression also works when the speeds differ.",
    "positive": "Fdxu",
    "hint": "Write one equation of motion at each crossing. Both contain the same spring force. Eliminate the unknown inertia by cross-multiplying by the two accelerations.",
    "errors": [
      {
        "expression": "-F*x/(d*v)",
        "why": "This balances the inward-pass damping force against the spring alone. The acceleration B generally requires a nonzero net force."
      },
      {
        "expression": "F*x*(A-B)/(d*(A*v-B*u))",
        "why": "This reverses the acceleration difference while retaining the original determinant. At the same positive displacement the outward pass accelerates more strongly toward the origin."
      }
    ],
    "samples": [
      {
        "values": {
          "F": 4,
          "d": 0.01,
          "x": 0.008,
          "u": 0.18,
          "v": -0.1,
          "A": -2.32,
          "B": -1.2
        },
        "result": 8.000000000000002
      },
      {
        "values": {
          "F": 3,
          "d": 0.03,
          "x": 0.012,
          "u": 0.12,
          "v": -0.3,
          "A": -2.55,
          "B": 1.125
        },
        "result": 7
      }
    ],
    "edition": "38b53ec7f07f"
  },
  {
    "course": "vibrations",
    "week": "04",
    "title": "How much power can a resonant pickup export?",
    "prompt": "A harmonic shaker maintains a fixed peak force at the undamped natural frequency of a single linear mode. A generator adds adjustable nonnegative viscous damping in parallel with an unavoidable damper b. It exports fraction e of the mechanical power absorbed by its own damping. Assume settled motion, fixed mass and stiffness, no stroke limit and no other losses. Find the greatest average electrical output over all generator damping settings.",
    "variables": [
      {
        "name": "F",
        "unit": "N",
        "meaning": "Peak harmonic force, positive"
      },
      {
        "name": "b",
        "unit": "N*s/m",
        "meaning": "Unavoidable viscous damping, positive"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Generator conversion efficiency, positive and at most one"
      }
    ],
    "quantity": "Maximum average electrical power",
    "unit": "W",
    "expected": "e*F^2/(8*b)",
    "derivation": [
      "Let c be generator damping. At this frequency the applied force balances total damping and is in phase with velocity. The peak velocity is F/(b + c).",
      "Only the generator’s mechanical loss contributes to electrical output. A sinusoid’s mean squared speed is half its peak squared.",
      "Differentiate the variable factor. The slope is positive below c = b and negative above it. Substitute that setting to recover the maximum in watts."
    ],
    "stepMath": [
      null,
      "\\bar P(c)=\\frac{eF^2}{2}\\frac{c}{(b+c)^2}",
      "\\frac{d}{dc}\\frac{c}{(b+c)^2}=\\frac{b-c}{(b+c)^3}"
    ],
    "check": "An open pickup with zero damping extracts nothing. An extremely strong damper almost stops the motion and its harvested power also tends to zero. At the optimum, the two dampers absorb equal mechanical power.",
    "positive": "Fbe",
    "hint": "At the specified frequency the spring and inertia contributions cancel in the force phasor. How does the generator’s share of damping affect the resulting velocity?",
    "errors": [
      {
        "expression": "e*F^2/(4*b)",
        "why": "At matched damping the peak speed is F/(2b). Its square is a peak quantity. The mean square over a full sinusoidal cycle includes a factor of one half."
      },
      {
        "expression": "e*F^2/(2*b)",
        "why": "This uses the velocity before loading the oscillator while also assigning damping b to the pickup. The added damper reduces the velocity that produces the power."
      }
    ],
    "samples": [
      {
        "values": {
          "F": 12,
          "b": 8,
          "e": 0.74
        },
        "result": 1.665
      },
      {
        "values": {
          "F": 2.6,
          "b": 1.3,
          "e": 0.91
        },
        "result": 0.5915000000000001
      }
    ],
    "edition": "97c360c373c2"
  },
  {
    "course": "vibrations",
    "week": "05",
    "title": "Recover mount travel after the phase channel fails",
    "prompt": "A mass on a linear spring and an unknown passive viscous damper moves only because its base oscillates. A settled test retains the absolute mass and base displacement peaks X and Y at angular frequency w but loses their phase difference. Use the known mass and stiffness to recover the mean square of the relative displacement across the mount. The data are consistent with the passive model on the stated high-frequency side of isolation.",
    "givenMath": [
      "mw^2>2k,\\qquad \\frac{kY}{mw^2-k}\\le X<Y"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Mounted mass, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Mount stiffness, positive"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Excitation angular frequency, positive with mw² > 2k"
      },
      {
        "name": "X",
        "unit": "m",
        "meaning": "Absolute mass displacement peak, positive and less than Y"
      },
      {
        "name": "Y",
        "unit": "m",
        "meaning": "Base displacement peak, positive"
      }
    ],
    "quantity": "Mean square mount travel",
    "unit": "m^2",
    "expected": "m*w^2*(Y^2-X^2)/(2*(m*w^2-2*k))",
    "derivation": [
      "Denote mass, base and relative phasors by A, B and Z = A − B. Force balance fixes the real part of the product of A with the conjugate of Z, independently of damping.",
      "Expand the squared magnitude of B = A − Z. Replace the projection with the expression from equilibrium.",
      "The multiplier is positive in the specified band. Solve for the squared peak and halve it for the mean square in square meters. At the isolation threshold the multiplier would vanish."
    ],
    "stepMath": [
      "m w^2 A=(k+icw)Z,\\qquad \\operatorname{Re}(A\\overline Z)=\\frac{k}{mw^2}|Z|^2",
      "Y^2=X^2+\\left(1-\\frac{2k}{mw^2}\\right)|Z|^2",
      null
    ],
    "check": "At very high frequency with fixed mount properties the mass moves little compared with the base. The prediction approaches Y²/2. Near the threshold, small amplitude errors can dominate the reconstructed travel.",
    "positive": "mkwXY",
    "hint": "Use complex peak amplitudes. Project the mass phasor onto the relative-motion phasor. The viscous term is perpendicular to that direction.",
    "errors": [
      {
        "expression": "(Y-X)^2/2",
        "why": "Subtracting peak magnitudes assumes simultaneous positive peaks. The spring and damper can shift the mass phase, so use the force balance to recover the missing projection."
      },
      {
        "expression": "m*w^2*(Y^2-X^2)/(m*w^2-2*k)",
        "why": "This recovers the square of the relative peak amplitude. Averaging the sinusoid squared over the cycle halves that value."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 2,
          "k": 1200,
          "w": 60,
          "X": 0.00035,
          "Y": 0.001
        },
        "result": 6.581249999999999e-7
      },
      {
        "values": {
          "m": 5,
          "k": 2000,
          "w": 35,
          "X": 0.0009,
          "Y": 0.0015
        },
        "result": 0.0000020752941176470586
      }
    ],
    "edition": "8816202df99f"
  },
  {
    "course": "vibrations",
    "week": "06",
    "title": "A correction restricted to one phase line",
    "prompt": "At one simulated speed a probe’s synchronous displacement phasor starts at a + ib. One trial unbalance changes it by p + iq. Assume linear response and a fixed phase reference. Available corrections are real signed multiples of the original trial vector, with the trial itself removed. Which multiple minimizes the squared amplitude at this probe?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Signed real part of the baseline displacement"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Signed imaginary part of the baseline displacement"
      },
      {
        "name": "p",
        "unit": "m",
        "meaning": "Real part of the measured change, positive by choice of phase origin"
      },
      {
        "name": "q",
        "unit": "m",
        "meaning": "Signed imaginary part of that change"
      }
    ],
    "quantity": "Optimal signed trial multiple",
    "unit": "1",
    "expected": "-(a*p+b*q)/(p^2+q^2)",
    "derivation": [
      "For a real multiplier x, the two measured components become a + px and b + qx. An opposite-phase correction corresponds to x below zero.",
      "Minimize the sum of their squares. Half its derivative is p(a + px) + q(b + qx).",
      "Set this derivative to zero. The curvature is twice the squared size of the trial change, strictly positive because p is positive."
    ],
    "check": "When the baseline and trial change are perpendicular, the best allowed multiple is zero. A correction on this line cannot remove a component normal to it.",
    "positive": "p",
    "hint": "Work with real and imaginary components as two signed coordinates. At the closest point to zero, how does the remaining response sit relative to the trial direction?",
    "errors": [
      {
        "expression": "(a*p+b*q)/(p^2+q^2)",
        "why": "This follows the baseline projection along the trial response. A correction should cancel that projection, leaving only the perpendicular component."
      },
      {
        "expression": "-a/p",
        "why": "This zeros the real reading alone. A real multiplier also changes the imaginary reading, so the total amplitude may still be reduced by a different multiplier."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.000021,
          "b": 0.000015,
          "p": 0.000009,
          "q": -0.000004
        },
        "result": -1.3298969072164948
      },
      {
        "values": {
          "a": -0.000012,
          "b": 0.000008,
          "p": 0.000003,
          "q": 0.000001
        },
        "result": 2.8000000000000003
      }
    ],
    "edition": "bc9437529e97"
  },
  {
    "course": "vibrations",
    "week": "07",
    "title": "What remains after a ramp lasts one whole period?",
    "prompt": "An undamped instrument starts at rest at its unloaded equilibrium. An actuator steps to force A, then varies linearly to B during exactly one natural period. It switches off immediately at the end. Both changes in force are finite, with no impulses. Find the mechanical energy in the free vibration after switch-off. Assume a single linear mode with stiffness k.",
    "variables": [
      {
        "name": "A",
        "unit": "N",
        "meaning": "Force at the start of the ramp, positive"
      },
      {
        "name": "B",
        "unit": "N",
        "meaning": "Force just before switch-off, positive and different from A"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Modal stiffness in the displacement coordinate, positive"
      }
    ],
    "quantity": "Residual vibration energy",
    "unit": "J",
    "expected": "(B-A)^2/(2*k)",
    "derivation": [
      "Let T be the natural period. During the ramp the following deflection has zero acceleration and its spring force exactly equals the applied force.",
      "The remainder follows free harmonic motion. After one period its displacement and velocity return to their initial values. The particular velocity is constant, so total velocity returns to zero.",
      "At removal neither position nor velocity jumps. Only the spring stores energy. Evaluate half the stiffness times the squared displacement. Force squared divided by stiffness gives joules."
    ],
    "stepMath": [
      "x_p(t)=\\frac{A+(B-A)t/T}{k}",
      "x(T)=x_p(T)-x_p(0)=\\frac{B-A}{k},\\qquad\\dot x(T)=0",
      null
    ],
    "check": "As B approaches A the pulse becomes rectangular and the residual energy tends to zero. Reversing the ramp changes the release displacement sign while preserving its energy.",
    "positive": "ABk",
    "hint": "The applied force is linear in time during the stroke. Try its instantaneous static deflection as a moving particular solution. What repeats after one natural period?",
    "errors": [
      {
        "expression": "(B+A)^2/(8*k)",
        "why": "A constant mean load would have the right impulse but a different vibration history. The two ramp endpoints enter the release displacement with opposite signs."
      },
      {
        "expression": "B^2/(2*k)",
        "why": "The moving static solution ends at B/k. It also started at A/k, so the free correction required by the initial state is still present after one full period."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 28,
          "B": 8,
          "k": 4000
        },
        "result": 0.05
      },
      {
        "values": {
          "A": 6,
          "B": 12,
          "k": 1350
        },
        "result": 0.013333333333333334
      }
    ],
    "edition": "e8b9f91a8846"
  },
  {
    "course": "vibrations",
    "week": "08",
    "title": "When an aliased displacement fit becomes an acceleration estimate",
    "prompt": "A probe on a polishing spindle measures exactly the two displacement harmonics shown. The higher angular frequency v is an integer multiple of w. The sampler takes instantaneous, unfiltered readings from time zero at angular sampling frequency v + w. An analyst fits just the lower cosine to complete periods of those readings, then differentiates that continuous fit twice. Find the true mean square acceleration minus the mean square predicted by the fit. Keep the sign of the bias.",
    "givenMath": [
      "x(t)=A\\cos(wt)+B\\cos(vt),\\qquad v/w\\in\\{2,3,\\ldots\\}"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Lower cosine coefficient, positive"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Higher cosine coefficient, signed and nonzero"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Lower angular frequency, positive"
      },
      {
        "name": "v",
        "unit": "rad/s",
        "meaning": "Higher angular frequency, at least twice w"
      }
    ],
    "quantity": "Signed bias in mean square acceleration",
    "unit": "m^2/s^4",
    "expected": "(A^2*w^4+B^2*v^4-(A+B)^2*w^4)/2",
    "derivation": [
      "Set the sample time to the jth multiple of the interval. The high and low cosines agree at every sample. A single cosine with coefficient A + B fits the record exactly.",
      "Each true acceleration coefficient contains its own angular frequency squared. Averaging the squared sum over a full fundamental period removes the cross term.",
      "The fitted acceleration assigns w to both coefficients and squares their sum. Subtract that mean square from the true one. The result has units of acceleration squared."
    ],
    "stepMath": [
      "t_j=\\frac{2\\pi j}{v+w},\\qquad \\cos(vt_j)=\\cos(2\\pi j-wt_j)=\\cos(wt_j)",
      "\\langle \\ddot x^2\\rangle=\\tfrac12(A^2 w^4+B^2 v^4)",
      "\\langle \\ddot x_{\\rm fit}^2\\rangle=\\tfrac12(A+B)^2 w^4"
    ],
    "check": "For B = −A every recorded displacement vanishes even though the true acceleration has two finite components. A small positive B can instead make the fitted mean square too large because it adds coherently to A.",
    "positive": "Awv",
    "hint": "At a sample time the two angles add to an integer number of turns. Are the recorded cosines distinguishable? In continuous time the two harmonics are orthogonal.",
    "errors": [
      {
        "expression": "B^2*(v^4-w^4)/2",
        "why": "This keeps the two components separate after sampling. The fit combines the displacement coefficients into a single cosine before its acceleration is squared."
      },
      {
        "expression": "(A^2*w^4+B^2*v^4-(A-B)^2*w^4)/2",
        "why": "The mirrored sine changes sign on folding. A cosine is even, so the two signed cosine coefficients add at these sample times."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.001,
          "B": 0.00012,
          "w": 120,
          "v": 360
        },
        "result": 94.55615999999999
      },
      {
        "values": {
          "A": 0.0003,
          "B": -0.00024,
          "w": 100,
          "v": 200
        },
        "result": 50.4
      }
    ],
    "edition": "e0f9d38bfb2d"
  },
  {
    "course": "vibrations",
    "week": "09",
    "title": "How much launch energy can enter the spring?",
    "prompt": "Two carts of masses m and n on a horizontal frictionless line share one initially unstretched, massless linear spring of positive stiffness. Neither is tied to ground. The carts start with velocities u and v along the same axis. With no damping or travel limits, what fraction of the initial kinetic energy can appear as spring energy at maximum deformation?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "First cart mass, positive"
      },
      {
        "name": "n",
        "unit": "kg",
        "meaning": "Second cart mass, positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Initial velocity of first cart, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial velocity of second cart"
      }
    ],
    "quantity": "Maximum spring energy fraction",
    "unit": "1",
    "expected": "m*n*(u-v)^2/((m+n)*(m*u^2+n*v^2))",
    "derivation": [
      "At maximum spring deformation the relative speed vanishes. Momentum conservation fixes the shared velocity at (mu + nv)/(m + n).",
      "The rigid translation mode retains kinetic energy (mu + nv)²/[2(m + n)]. At the turning point the remaining energy resides in the spring.",
      "Divide by the positive initial kinetic energy (mu² + nv²)/2 and simplify the difference of the two energies."
    ],
    "check": "Equal launch velocities never deform the spring. With equal and opposite momenta the rigid mode is absent, and the entire initial kinetic energy can enter the spring.",
    "positive": "mnu",
    "hint": "At a turning point of relative motion, the carts may both be moving. Which velocity component cannot be converted to spring energy by internal forces?",
    "errors": [
      {
        "expression": "(u-v)^2/(u^2+v^2)",
        "why": "Relative speed alone is not a kinetic energy fraction. Each velocity carries a mass weight, and the translating mode must retain the momentum."
      },
      {
        "expression": "(m*u+n*v)^2/((m+n)*(m*u^2+n*v^2))",
        "why": "This is the share trapped in uniform translation. The oscillating mode receives the complementary share of the initial energy."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 1,
          "n": 3,
          "u": 0.7,
          "v": 0.2
        },
        "result": 0.30737704918032777
      },
      {
        "values": {
          "m": 4,
          "n": 2,
          "u": 0.4,
          "v": -0.6
        },
        "result": 0.9803921568627451
      }
    ],
    "edition": "5161206b9911"
  },
  {
    "course": "vibrations",
    "week": "10",
    "title": "Can a shared reference corrupt the second modal coordinate?",
    "prompt": "Two displacement probes watch a flexing conveyor frame. The two retained modes give the exact physical displacements shown, with modal coordinates in meters. Each probe adds its own error and the same moving-reference error. All three error sources are independent and have zero mean. Form the linear estimate that recovers the second coordinate exactly for any noiseless modal motion. Derive the mean square error of that estimate.",
    "givenMath": [
      "y_1=q_1+q_2+e_0+e_1,\\qquad y_2=a q_1-b q_2+e_0+e_2",
      "\\mathbb E[e_0^2]=r^2,\\qquad\\mathbb E[e_1^2]=s^2,\\qquad\\mathbb E[e_2^2]=t^2"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive second-probe component of the first mode"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive magnitude of the negative second-probe component of the second mode"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "RMS reference error, positive"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "RMS error unique to probe one, positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "RMS error unique to probe two, positive"
      }
    ],
    "quantity": "Mean square error in the second coordinate",
    "unit": "m^2",
    "expected": "((a-1)^2*r^2+a^2*s^2+t^2)/(a+b)^2",
    "derivation": [
      "Multiply the first reading by a and subtract the second. This cancels the first mode and preserves a + b times the second.",
      "Insert both measurement equations. The same reference displacement enters both channels with different weights.",
      "Square this error and average. Cross terms between the three independent zero-mean sources vanish. Replace each remaining mean square with its RMS value squared. The answer is in square meters."
    ],
    "stepMath": [
      "\\widehat q_2=\\frac{a y_1-y_2}{a+b}",
      "\\widehat q_2-q_2=\\frac{(a-1)e_0+a e_1-e_2}{a+b}",
      null
    ],
    "check": "When the first mode translates both probes equally, a = 1. The shared reference then cancels completely while both local noise terms survive. Small a + b amplifies local errors through the inversion.",
    "positive": "abrst",
    "hint": "Weight the first reading so the first mode cancels against the second reading. Combine the coefficients of the shared error before taking any squares.",
    "errors": [
      {
        "expression": "(a^2*(s^2+r^2)+t^2+r^2)/(a+b)^2",
        "why": "This treats two appearances of the same error as independent. Set a to one and see whether a common displacement still leaves an error."
      },
      {
        "expression": "(a^2*s^2+t^2)/(a+b)^2",
        "why": "Equal offsets vanish under an ordinary difference. Removing the first mode generally requires unequal weights, which leave a reference contribution."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.64,
          "b": 1.3,
          "r": 0.000003,
          "s": 0.000001,
          "t": 0.0000016
        },
        "result": 1.0989478159209268e-12
      },
      {
        "values": {
          "a": 1.8,
          "b": 0.8,
          "r": 0.000015,
          "s": 0.000004,
          "t": 0.000006
        },
        "result": 3.429585798816567e-11
      }
    ],
    "edition": "d41c5545cefb"
  },
  {
    "course": "vibrations",
    "week": "11",
    "title": "Weigh an absorber from two poles and a zero",
    "prompt": "A test stand has a primary mass M grounded by a spring K. A second carriage of unknown mass m connects only to M through a spring k. Use the ideal undamped two-coordinate model with all masses and stiffnesses positive. A driving-point compliance fit at the primary gives two distinct pole frequencies A and B and a displacement zero at C between them. Recover the auxiliary-to-primary mass ratio without weighing either part. Allow arbitrary tuning.",
    "givenMath": [
      "0<A<C<B"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "rad/s",
        "meaning": "Lower pole angular frequency, positive"
      },
      {
        "name": "B",
        "unit": "rad/s",
        "meaning": "Upper pole angular frequency, greater than C"
      },
      {
        "name": "C",
        "unit": "rad/s",
        "meaning": "Angular frequency of the primary displacement zero, greater than A"
      }
    ],
    "quantity": "Auxiliary mass divided by primary mass",
    "unit": "1",
    "expected": "(B^2-C^2)*(C^2-A^2)/C^4",
    "derivation": [
      "Write z for angular frequency squared. The primary response numerator contains k − mz, so C² equals k/m. The poles come from the determinant of the coupled dynamic stiffness.",
      "Divide by Mm. With p = K/M and μ = m/M, the polynomial is monic and its roots are the two squared pole frequencies.",
      "Match the constant term first to determine p. Then isolate μ in the coefficient of z. All frequency scales cancel."
    ],
    "stepMath": [
      "D(z)=(K-Mz)(k-mz)-kmz",
      "\\frac{D(z)}{Mm}=z^2-[p+(1+\\mu)C^2]z+p C^2",
      "p C^2=A^2 B^2,\\qquad p+(1+\\mu)C^2=A^2+B^2"
    ],
    "check": "The ratio is positive when the zero lies strictly between the poles. Moving the zero arbitrarily close to either pole at fixed pole frequencies drives the inferred ratio to zero. A weak attachment can be hard to distinguish from a canceled pole.",
    "positive": "ABC",
    "hint": "The response numerator gives k/m. Use the sum and product of the two squared pole frequencies to remove K/M.",
    "errors": [
      {
        "expression": "(A^2+B^2)/C^2-2",
        "why": "This assumes the uncoupled primary and attachment share one tuning frequency. The pole product tells you whether that extra condition holds."
      },
      {
        "expression": "(B-C)*(C-A)/C^2",
        "why": "The determinant is quadratic in squared angular frequency. Linear frequency gaps lose the factors that convert each gap to a difference of squares."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 38,
          "B": 53,
          "C": 44
        },
        "result": 0.11459578409944676
      },
      {
        "values": {
          "A": 10,
          "B": 15,
          "C": 11.5
        },
        "result": 0.1710221161302311
      }
    ],
    "edition": "a0481fc92240"
  },
  {
    "course": "vibrations",
    "week": "12",
    "title": "An off-center bead on a taut string",
    "prompt": "A taut uniform string with fixed ends carries a small bead modeled as a point mass. Its distances from the two ends are a and b. Approximate the first transverse mode by straight segments from each support to unit deflection at the bead. Ignore sag, damping and bending stiffness. Find the Rayleigh estimate of squared angular frequency for small motion, retaining the distributed mass.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Length left of the bead, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Length right of the bead, positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Bead mass, positive"
      },
      {
        "name": "r",
        "unit": "kg/m",
        "meaning": "Uniform string mass per length, positive"
      },
      {
        "name": "T",
        "unit": "N",
        "meaning": "Static string tension, positive"
      }
    ],
    "quantity": "Estimated squared angular frequency",
    "unit": "1/s^2",
    "expected": "T*(1/a+1/b)/(m+r*(a+b)/3)",
    "derivation": [
      "Use transverse bead motion as the coordinate. For a tensioned string, the stiffness contribution is tension times the integral of squared mode slope.",
      "The two slopes are 1/a and −1/b. After integration the stiffness is T(1/a + 1/b). A slope change is admissible here because the string stores no bending energy.",
      "Each squared linear ramp averages one third. Add r(a + b)/3 to the full bead mass at unit amplitude, then divide the stiffness by this positive effective mass."
    ],
    "check": "Moving a bead toward a fixed end at constant total length raises this trial estimate. Close to an end the imposed peak is a poor representation of the actual first mode, so the estimate can become very loose.",
    "positive": "abmrT",
    "hint": "Evaluate two integrals over the separate spans, one using the squared slope and the other the squared height. Which integral also needs a point contribution?",
    "errors": [
      {
        "expression": "T*(1/a+1/b)/m",
        "why": "This keeps the bead’s kinetic energy alone. The moving string contributes through the square of its local deflection ratio."
      },
      {
        "expression": "T*(1/a+1/b)/(m+r*(a+b)/2)",
        "why": "One half is the average height of a linear ramp. The kinetic energy weights the square of that ramp, whose average is smaller."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.28,
          "b": 0.52,
          "m": 0.04,
          "r": 0.016,
          "T": 90
        },
        "result": 11171.057857804844
      },
      {
        "values": {
          "a": 0.75,
          "b": 0.25,
          "m": 0.015,
          "r": 0.012,
          "T": 50
        },
        "result": 14035.087719298244
      }
    ],
    "edition": "e486e9f2d121"
  },
  {
    "course": "vibrations",
    "week": "13",
    "title": "A conserved quantity for a central-difference release",
    "prompt": "A simulation of an undamped spring stage advances by the fixed-step recurrence below. The first displacement is X and the centered velocity there is v. A reviewer proposes the half-step energy shown as a diagnostic for implementation drift. Show why it is constant in exact arithmetic and express its conserved value in terms of the physical initial data and the time step. Stay strictly inside the stability interval.",
    "givenMath": [
      "\\frac{m}{h^2}(x_{j+1}-2x_j+x_{j-1})+kx_j=0",
      "E_{j+1/2}=\\frac{m}{2}\\left(\\frac{x_{j+1}-x_j}{h}\\right)^2+\\frac{k}{2}x_{j+1}x_j"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Moving mass, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Spring stiffness, positive"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Time step, positive with kh² < 4m"
      },
      {
        "name": "X",
        "unit": "m",
        "meaning": "Signed initial displacement from equilibrium"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial velocity"
      }
    ],
    "quantity": "Conserved discrete energy",
    "unit": "J",
    "expected": "m*v^2/2+k*X^2*(1-k*h^2/(4*m))/2",
    "derivation": [
      "The inertial term becomes a difference of two squared increments. The spring term becomes the change in a product of neighboring displacements.",
      "These are precisely the changes between consecutive half-step energies. Evaluate the first one using the centered velocity and force balance at j = 0.",
      "Substitute the first displacement and the forward increment into the diagnostic. The terms linear in v cancel. Collect the remaining kinetic and step-dependent spring terms in joules."
    ],
    "stepMath": [
      "0=\\frac{m}{2h^2}\\left[(x_{j+1}-x_j)^2-(x_j-x_{j-1})^2\\right]+\\frac{k}{2}(x_{j+1}x_j-x_jx_{j-1})",
      "x_1-x_{-1}=2hv,\\qquad x_1+x_{-1}=2X-\\frac{kh^2 X}{m}",
      "x_1=X+hv-\\frac{kh^2X}{2m}"
    ],
    "check": "The ordinary initial mechanical energy is recovered as h tends to zero. At a finite step the invariant can be perfectly constant while the numerical oscillation accumulates phase error.",
    "positive": "mkh",
    "hint": "Multiply the recurrence by half the difference between the two neighboring displacements. For the initial half step, solve the recurrence and the centered velocity condition together.",
    "errors": [
      {
        "expression": "m*v^2/2+k*X^2/2",
        "why": "That is the continuous mechanical energy. The proposed diagnostic uses a half-step velocity and a product of two different displacements."
      },
      {
        "expression": "m*v^2/2+k*X^2*(1+k*h^2/(4*m))/2",
        "why": "The squared velocity correction supplies a positive term. The spring product also contains the acceleration correction, with twice that magnitude and opposite sign."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.8,
          "k": 500,
          "h": 0.03,
          "X": 0.004,
          "v": -0.08
        },
        "result": 0.005997500000000001
      },
      {
        "values": {
          "m": 4,
          "k": 800,
          "h": 0.1,
          "X": 0.012,
          "v": 0.18
        },
        "result": 0.09359999999999999
      }
    ],
    "edition": "cc34324f4682"
  },
  {
    "course": "vibrations",
    "week": "14",
    "title": "How much damping acts between the two bearing housings?",
    "prompt": "A drive runs at constant angular speed w. The two housings move along one common axis with the measured displacement histories below. Each has a viscous damper b to ground. One unknown linear viscous damper connects them directly. The only losses in this vibration model are these three dampers. Use the average mechanical power P entering both vibration coordinates in settled operation to infer the connecting coefficient. Exclude the power transmitted through the shaft to its load.",
    "givenMath": [
      "x_1=A\\cos(wt)+B\\cos(2wt),\\qquad x_2=A\\cos(wt)-B\\cos(2wt)"
    ],
    "variables": [
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Shaft angular speed, positive"
      },
      {
        "name": "A",
        "unit": "m",
        "meaning": "First-order displacement peak at each housing, positive"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Second-order displacement peak at each housing, positive"
      },
      {
        "name": "b",
        "unit": "N*s/m",
        "meaning": "Damping to ground at each housing, positive"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Mean vibration input power, greater than the total ground-damper loss"
      }
    ],
    "quantity": "Connecting viscous coefficient",
    "unit": "N*s/m",
    "expected": "(P-b*w^2*(A^2+4*B^2))/(8*w^2*B^2)",
    "derivation": [
      "Differentiate both histories. At second order each velocity amplitude has a factor of two from the frequency. Integrating over a full turn removes the mixed orders and halves each squared peak.",
      "Subtract velocities before squaring for the connecting damper. First-order motion disappears and the opposite second-order motions add.",
      "Over a turn the mechanical storage returns to its starting value. Subtract both ground losses from P and divide by the mean square relative speed. Watts per squared speed give newton seconds per meter."
    ],
    "stepMath": [
      "\\langle\\dot x_1^2\\rangle=\\langle\\dot x_2^2\\rangle=\\tfrac12 w^2(A^2+4B^2)",
      "\\dot x_1-\\dot x_2=-4wB\\sin(2wt)",
      null
    ],
    "check": "A large first-order motion can heat both ground dampers without moving the connecting piston. If B vanishes, the connector cannot be identified from this operating point.",
    "positive": "wABbP",
    "hint": "Write each dissipated power as a coefficient times a mean square velocity. What does a damper between the housings see at each shaft order?",
    "errors": [
      {
        "expression": "(P-b*w^2*(A^2+4*B^2))/(2*w^2*B^2)",
        "why": "This uses the second-order velocity of one housing. The piston sees twice that velocity, so its mean square speed is four times as large."
      },
      {
        "expression": "P/(8*w^2*B^2)",
        "why": "This assigns all the vibration power to the connector. Both ground dampers also move at both shaft orders."
      }
    ],
    "samples": [
      {
        "values": {
          "w": 90,
          "A": 0.0006,
          "B": 0.00015,
          "b": 22,
          "P": 0.102
        },
        "result": 14.958847736625525
      },
      {
        "values": {
          "w": 125,
          "A": 0.0003,
          "B": 0.0002,
          "b": 35,
          "P": 0.22
        },
        "result": 16.65625
      }
    ],
    "edition": "15f0d0fd1f82"
  }
] satisfies Application[]
