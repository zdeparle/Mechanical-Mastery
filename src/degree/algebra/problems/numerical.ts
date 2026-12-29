import type {Application} from '../check'

export default [
  {
    "course": "numerical",
    "week": "01",
    "title": "How much does a small sensor mismatch magnify leakage?",
    "prompt": "A bypass test infers a small leakage conductance by dividing measured volume flow by pressure drop and subtracting a known main conductance g. True flow Q exceeds the main flow gP. The flow meter reads high by a fraction e while the pressure meter reads low by that same fraction. Find the exact signed error in inferred leakage conductance divided by its true value. Keep all powers of e.",
    "variables": [
      {
        "name": "Q",
        "unit": "m^3/s",
        "meaning": "Positive true volume flow above g times P"
      },
      {
        "name": "P",
        "unit": "Pa",
        "meaning": "Positive true pressure drop"
      },
      {
        "name": "g",
        "unit": "m^3/s/Pa",
        "meaning": "Positive main conductance"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Fractional meter error between zero and one, exclusive"
      }
    ],
    "quantity": "Relative leakage error",
    "unit": "1",
    "expected": "2*Q*e/((1-e)*(Q-g*P))",
    "derivation": [
      "Each instrument changes a different side of the measured ratio. Write the inferred leakage beside the true one.",
      "Subtract before dividing. One positive error in the numerator and one negative error in the denominator reinforce each other.",
      "Divide by the true leakage conductance. The small difference in the denominator makes the inferred result sensitive even when both readings are precise."
    ],
    "stepMath": [
      "\\hat G=\\frac{Q(1+e)}{P(1-e)}-g,\\quad G=\\frac QP-g",
      "\\hat G-G=\\frac QP\\frac{2e}{1-e}",
      "\\frac{\\hat G-G}{G}=\\frac{2Qe}{(1-e)(Q-gP)}"
    ],
    "check": "At zero meter error the estimate is exact. Letting the true leakage approach zero with the same meter errors makes the relative error grow without bound.",
    "positive": "QPge",
    "hint": "Subtract the true leakage before forming a relative error. The known main conductance cancels in the difference, but does it cancel in the normalization?",
    "errors": [
      {
        "expression": "2*Q*e/(Q-g*P)",
        "why": "This keeps the first-order amplification only. The measured pressure still has a fractional error in its denominator."
      },
      {
        "expression": "2*e/(1-e)",
        "why": "This is the relative error of the total conductance. The true leakage is a smaller reference quantity."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 0.011,
          "P": 1000,
          "g": 0.00001,
          "e": 0.01
        },
        "result": 0.2222222222222224
      },
      {
        "values": {
          "Q": 0.04,
          "P": 2000,
          "g": 0.000012,
          "e": 0.02
        },
        "result": 0.10204081632653061
      }
    ],
    "edition": "04cc0e7c134a"
  },
  {
    "course": "numerical",
    "week": "02",
    "title": "How accurate is the gap between two nodes?",
    "prompt": "Two nodes move along one axis. Each is tied to ground by a linear spring, of stiffness a at node 1 and b at node 2. A spring k joins them. A static solve leaves signed load residuals, applied minus recovered, independently bounded in magnitude by p and q. Find the tight worst-case absolute error in the relative displacement of node 2 minus node 1.",
    "variables": [
      {
        "name": "a",
        "unit": "N/m",
        "meaning": "Ground stiffness at node 1, positive"
      },
      {
        "name": "b",
        "unit": "N/m",
        "meaning": "Ground stiffness at node 2, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Joining stiffness, positive"
      },
      {
        "name": "p",
        "unit": "N",
        "meaning": "Residual magnitude limit at node 1, positive"
      },
      {
        "name": "q",
        "unit": "N",
        "meaning": "Residual magnitude limit at node 2, positive"
      }
    ],
    "quantity": "Maximum absolute gap error",
    "unit": "m",
    "expected": "(b*p+a*q)/(a*b+k*(a+b))",
    "derivation": [
      "Define each error as exact displacement minus computed displacement. For errors x and y and signed residuals r and s, the correction satisfies (a + k)x − ky = r and −kx + (b + k)y = s.",
      "Subtract b times the first equation from a times the second. This gives [ab + k(a + b)](y − x) = as − br.",
      "The bracket is positive. Opposite extreme signs make the residual contributions add. Taking s = q and r = −p attains the bound."
    ],
    "check": "Very stiff coupling drives the gap error toward zero. With the coupling removed, the maximum is the sum of the two independent ground-spring deflection limits.",
    "positive": "abkpq",
    "hint": "Solve for the difference of the two displacement errors before taking absolute values. Which residual signs pull the nodes apart?",
    "errors": [
      {
        "expression": "(b*p-a*q)/(a*b+k*(a+b))",
        "why": "This picks the same sign for both load errors. For a gap, opposite motion can be worse. In a symmetric case your expression even vanishes while the nodes can move apart."
      },
      {
        "expression": "p/a+q/b",
        "why": "This is the limit for two independent supports. A positive joining stiffness opposes the relative motion and reduces the attainable gap error."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 8500,
          "b": 12000,
          "k": 4000,
          "p": 3,
          "q": 2
        },
        "result": 0.0002880434782608696
      },
      {
        "values": {
          "a": 700,
          "b": 2300,
          "k": 900,
          "p": 1.6,
          "q": 7
        },
        "result": 0.001990719257540603
      }
    ],
    "edition": "56eef8d6ae0f"
  },
  {
    "course": "numerical",
    "week": "03",
    "title": "How much error remains after two simultaneous sweeps?",
    "prompt": "A pair of thermal readings is updated by the same affine Jacobi map each sweep. The constant offsets c and d have been lost, but the cross gains a and b and the first channel readings X before and Y after two sweeps are known. Assume the magnitude of ab is below one. Find the signed correction from Y to the converged first channel without estimating either offset.",
    "givenMath": [
      "x_{j+1}=c+a y_j,\\qquad y_{j+1}=d+b x_j"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Signed cross gain into the first channel"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Signed cross gain into the second channel"
      },
      {
        "name": "X",
        "unit": "K",
        "meaning": "First reading before the pair of sweeps"
      },
      {
        "name": "Y",
        "unit": "K",
        "meaning": "First reading after the pair of sweeps"
      }
    ],
    "quantity": "Converged first reading minus Y",
    "unit": "K",
    "expected": "a*b*(Y-X)/(1-a*b)",
    "derivation": [
      "Substitute the second-channel update into the next first-channel update. The observed endpoints are two sweeps apart.",
      "The fixed point obeys the same relation. Subtract to eliminate both unknown offsets.",
      "Collect the remaining correction on one side. The two-sweep gain can be negative, so the next correction can reverse direction."
    ],
    "stepMath": [
      "Y=c+ad+abX",
      "x_*-Y=ab(x_*-X)=ab[(x_*-Y)+(Y-X)]",
      "x_*-Y=\\frac{ab}{1-ab}(Y-X)"
    ],
    "check": "With either gain zero, two sweeps are enough to settle the first channel. A gain product close to one can leave a large correction after a small observed change.",
    "positive": "",
    "hint": "Apply the simultaneous update twice. The first channel then depends only on its own earlier value and a constant.",
    "errors": [
      {
        "expression": "(Y-X)/(1-a*b)",
        "why": "This sums the changes starting with the completed pair of sweeps. The requested correction starts after that pair."
      },
      {
        "expression": "a*b*(Y-X)",
        "why": "This predicts just the next pair of sweeps. Include every later change through convergence."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.8,
          "b": 0.75,
          "X": 300,
          "Y": 302
        },
        "result": 3.0000000000000435
      },
      {
        "values": {
          "a": -0.5,
          "b": 0.4,
          "X": 310,
          "Y": 308
        },
        "result": 0.33333333333333215
      }
    ],
    "edition": "6357ab348719"
  },
  {
    "course": "numerical",
    "week": "04",
    "title": "How accurate is the first chord crossing?",
    "prompt": "A continuous load residual rises from −P to Q over a stroke of length L. It is twice continuously differentiable throughout. Its slope is at least m, and the absolute second derivative is at most M. One false-position step takes the zero of the endpoint chord. Derive the position-error bound obtained by applying the linear interpolation remainder at that specific point and then the slope floor. Do not replace the pointwise bound by a worst-case midpoint estimate.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive stroke"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Positive magnitude of the left residual"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "Positive right residual"
      },
      {
        "name": "m",
        "unit": "N/m",
        "meaning": "Positive lower bound on slope"
      },
      {
        "name": "M",
        "unit": "N/m^2",
        "meaning": "Positive upper bound on the absolute second derivative"
      }
    ],
    "quantity": "Pointwise upper bound on position error",
    "unit": "m",
    "expected": "M*L^2*P*Q/(2*m*(P+Q)^2)",
    "derivation": [
      "Measure position from the left. The chord vanishes a fraction P over the total rise along the stroke.",
      "The chord value here is zero. The interpolation remainder therefore bounds the magnitude of the actual residual at that setting.",
      "The residual has exactly one zero because it changes sign and has positive slope throughout. The mean value theorem converts the residual bound to a distance using the smallest allowed slope."
    ],
    "stepMath": [
      "s=\\frac{LP}{P+Q},\\qquad L-s=\\frac{LQ}{P+Q}",
      "|f(s)|\\le\\frac M2 s(L-s)",
      "|s-x_*|\\le\\frac{|f(s)|}{m}\\le\\frac{ML^2PQ}{2m(P+Q)^2}"
    ],
    "check": "Equal endpoint magnitudes place the crossing at midspan and recover the familiar one-eighth factor. A crossing near either endpoint has a smaller interpolation bound.",
    "positive": "LPQmM",
    "hint": "Where does a straight line rising by P plus Q cancel an initial deficit P? Use the distances to each endpoint separately.",
    "errors": [
      {
        "expression": "M*L^2/(8*m)",
        "why": "This is a valid uniform bound, but it has already maximized the distance product. Keep the actual chord crossing in that product."
      },
      {
        "expression": "M*L^2*P*Q/(m*(P+Q)^2)",
        "why": "The second divided difference includes a factor of one half. Test the interpolation remainder on a pure quadratic."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.4,
          "P": 1,
          "Q": 3,
          "m": 2,
          "M": 12
        },
        "result": 0.09000000000000002
      },
      {
        "values": {
          "L": 2,
          "P": 6,
          "Q": 9,
          "m": 3,
          "M": 1.5
        },
        "result": 0.24
      }
    ],
    "edition": "2e95038abe75"
  },
  {
    "course": "numerical",
    "week": "05",
    "title": "What width does one coupled Newton step predict?",
    "prompt": "A forming tool must produce a rectangular opening of area A. A second gauge requires the width plus twice the height to equal L. The current positive trial dimensions x and y have x greater than twice y. Apply one full Newton step to the two equations simultaneously. Find the new width, without damping or projection onto a travel limit.",
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Positive target area with eight times A below L squared"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive combined dimension"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Current width above twice y"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Positive current height"
      }
    ],
    "quantity": "Updated width",
    "unit": "m",
    "expected": "(x*L-2*A-2*x*y)/(x-2*y)",
    "derivation": [
      "The area row has derivative y with respect to width and x with respect to height. For the second row the coefficients are fixed.",
      "Multiply the second equation by x and subtract twice the first. The height increment cancels.",
      "Add the signed correction to the starting width. The trial condition excludes the singular Jacobian at x equal to twice y."
    ],
    "stepMath": [
      "y\\,\\Delta x+x\\,\\Delta y=A-xy,\\quad \\Delta x+2\\Delta y=L-x-2y",
      "(x-2y)\\Delta x=x(L-x)-2A",
      "x_{\\rm new}=\\frac{xL-2A-2xy}{x-2y}"
    ],
    "check": "A trial that already meets both requirements should return its own width. The area remaining after a general update differs from target by the product of the two corrections.",
    "positive": "ALxy",
    "hint": "Keep only first-order products in the area change. The second gauge is already linear, so its constraint holds exactly after the step.",
    "errors": [
      {
        "expression": "(x*L-x^2-2*A)/(x-2*y)",
        "why": "This is the width change. The new dimension also includes the width at the start of the step."
      },
      {
        "expression": "(x*L-2*A-2*x*y)/(x+2*y)",
        "why": "Eliminating the height correction subtracts two rows. The true pivot should vanish when the two derivative rows are proportional."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.12,
          "L": 1.2,
          "x": 0.7,
          "y": 0.2
        },
        "result": 1.0666666666666669
      },
      {
        "values": {
          "A": 0.03,
          "L": 0.6,
          "x": 0.5,
          "y": 0.12
        },
        "result": 0.4615384615384615
      }
    ],
    "edition": "9e398b2bcc52"
  },
  {
    "course": "numerical",
    "week": "06",
    "title": "A centered reading with extra weight",
    "prompt": "A displacement probe is calibrated against signed positions −d, 0 and +d, giving voltages u, v and w in that order. Fit a straight line with a free intercept. The squared voltage residuals receive weights 1, k and 1. What voltage does the fit assign to a test position h within the calibration span?",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Half-span of calibration, positive"
      },
      {
        "name": "u",
        "unit": "V",
        "meaning": "Signed voltage at negative endpoint"
      },
      {
        "name": "v",
        "unit": "V",
        "meaning": "Signed voltage at the center"
      },
      {
        "name": "w",
        "unit": "V",
        "meaning": "Signed voltage at positive endpoint"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Multiplier of the central squared residual, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Signed test position strictly between −d and d"
      }
    ],
    "quantity": "Fitted voltage",
    "unit": "V",
    "expected": "(u+k*v+w)/(2+k)+h*(w-u)/(2*d)",
    "derivation": [
      "At the least-squares solution the weighted residual sum and its position-weighted counterpart both vanish.",
      "The endpoint positions cancel in the first equation, so the intercept is the weighted mean voltage. The center has zero position and drops out of the second equation.",
      "The fitted slope is (w − u)/(2d). Multiply by the signed test position and add the intercept. Both the span and the total weight are positive."
    ],
    "check": "Giving the center nearly all the weight pulls the fitted intercept toward v. The slope stays fixed because the two endpoint weights remain equal.",
    "positive": "dk",
    "hint": "In a fitted line, consider a small shift of the intercept and a small rotation about the origin separately. Which readings can influence each change?",
    "errors": [
      {
        "expression": "(u+k^2*v+w)/(2+k^2)+h*(w-u)/(2*d)",
        "why": "The stated multiplier already applies to a squared residual. Multiplying the unsquared residual by that weight would square the intended influence of the middle reading."
      },
      {
        "expression": "v+h*(w-u)/(2*d)",
        "why": "This forces the line through the middle reading. A finite weight on that residual still lets the intercept move when the endpoint average disagrees."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.03,
          "u": -0.4,
          "v": 0.8,
          "w": 1.4,
          "k": 3,
          "h": 0.012
        },
        "result": 1.04
      },
      {
        "values": {
          "d": 0.05,
          "u": 2.1,
          "v": 0.75,
          "w": -0.1,
          "k": 0.5,
          "h": -0.032
        },
        "result": 1.654
      }
    ],
    "edition": "470121a4ccc6"
  },
  {
    "course": "numerical",
    "week": "07",
    "title": "What speed joins the two cubic moves?",
    "prompt": "A pick head travels from position P to Q in time a and then from Q to R in time b. It starts and ends at rest. Each move uses a cubic in its own local time, with position, velocity and acceleration continuous through the join. Find the common velocity at Q. Reversals are allowed and no monotonicity constraint is imposed.",
    "variables": [
      {
        "name": "P",
        "unit": "m",
        "meaning": "Starting position"
      },
      {
        "name": "Q",
        "unit": "m",
        "meaning": "Intermediate position"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Final position"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Positive first duration"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Positive second duration"
      }
    ],
    "quantity": "Velocity at the join",
    "unit": "m/s",
    "expected": "3*(b*(Q-P)/a+a*(R-Q)/b)/(2*(a+b))",
    "derivation": [
      "For a cubic on a time interval of length h with mean velocity s and endpoint velocities u and v, eliminate its quadratic and cubic coefficients. This gives the endpoint accelerations below.",
      "Apply the end formula on the first interval and the start formula on the second. Equate the accelerations from the two sides.",
      "Cross multiply and collect the velocity terms. Each average velocity is weighted by the opposite duration."
    ],
    "stepMath": [
      "\\ddot x(0)=(6s-4u-2v)/h,\\qquad\\ddot x(h)=(2u+4v-6s)/h",
      "\\frac{4v-6(Q-P)/a}{a}=\\frac{6(R-Q)/b-4v}{b}",
      "v=\\frac{3}{2(a+b)}\\left[b\\frac{Q-P}{a}+a\\frac{R-Q}{b}\\right]"
    ],
    "check": "If the head covers equal distances in equal times in the same direction, its join speed is one and a half times the average speed. The rest conditions at both ends matter.",
    "positive": "ab",
    "hint": "Leave the intermediate velocity v unknown. For each move use its two positions and two endpoint velocities to express acceleration at the join.",
    "errors": [
      {
        "expression": "(b*(Q-P)/a+a*(R-Q)/b)/(a+b)",
        "why": "This weighted slope does not enforce rest at both ends. Use the two prescribed endpoint velocities in the cubic equations."
      },
      {
        "expression": "3*(R-P)/(2*(a+b))",
        "why": "This treats the join as the middle of a single move. Changing the intermediate position at unequal durations must affect the matched accelerations."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 0.02,
          "Q": 0.09,
          "R": 0.18,
          "a": 0.2,
          "b": 0.35
        },
        "result": 0.47435064935064936
      },
      {
        "values": {
          "P": 0.1,
          "Q": 0.5,
          "R": -0.05,
          "a": 0.8,
          "b": 0.3
        },
        "result": -1.7954545454545456
      }
    ],
    "edition": "109cbf763fbb"
  },
  {
    "course": "numerical",
    "week": "08",
    "title": "How much can the extrapolated velocity move?",
    "prompt": "Position is sampled at times −3h, −h, h and 3h. Each reading may be off by up to e in either direction, independently. Combine the centered velocity estimates at spacings h and 3h to cancel their leading second-order truncation term. Find the largest absolute change that reading errors alone can produce in the combined estimate, relative to applying it to exact samples.",
    "variables": [
      {
        "name": "e",
        "unit": "m",
        "meaning": "Positive bound on each position error"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Positive inner sampling offset"
      }
    ],
    "quantity": "Worst possible change in velocity",
    "unit": "m/s",
    "expected": "7*e/(6*h)",
    "derivation": [
      "Write each centered difference as the true velocity plus a leading term proportional to the squared offset. Cancel that term with a normalized combination.",
      "Two opposing errors can change a difference numerator by twice the error bound. Divide by the relevant time separation.",
      "Because the four readings are distinct, the inner difference can increase while the outer one decreases. Adding both weighted bounds gives an achievable maximum."
    ],
    "stepMath": [
      "D_s=\\frac{x(s)-x(-s)}{2s},\\qquad V=\\frac{9D_h-D_{3h}}{8}",
      "|\\Delta D_h|\\le e/h,\\qquad|\\Delta D_{3h}|\\le e/(3h)",
      "|\\Delta V|_{\\max}=\\frac{9e/h+e/(3h)}8=\\frac{7e}{6h}"
    ],
    "check": "Compared with the inner difference alone the noise bound increases by one sixth. A higher truncation order does not guarantee a better measured velocity.",
    "positive": "eh",
    "hint": "The coarse derivative has nine times the leading truncation term and a longer distance between its sample times. These two effects enter different parts of the calculation.",
    "errors": [
      {
        "expression": "13*e/(12*h)",
        "why": "Opposite signs in the extrapolation formula let errors reinforce each other. Choose the outer errors to decrease the outer derivative."
      },
      {
        "expression": "5*e/(4*h)",
        "why": "The outer samples have three times the time separation. Their worst velocity error is smaller than that of the inner pair."
      }
    ],
    "samples": [
      {
        "values": {
          "e": 0.0001,
          "h": 0.02
        },
        "result": 0.005833333333333334
      },
      {
        "values": {
          "e": 0.00025,
          "h": 0.15
        },
        "result": 0.0019444444444444446
      }
    ],
    "edition": "77928f702395"
  },
  {
    "course": "numerical",
    "week": "09",
    "title": "The impulse cost of one bad sample",
    "prompt": "A logger estimates signed impulse by integrating the unique quadratic force interpolant through readings at times 0, a and a + b. The middle force reading is then corrected upward by d while both endpoints stay fixed. How much does the reported impulse change, corrected minus original?",
    "variables": [
      {
        "name": "a",
        "unit": "s",
        "meaning": "Time from first reading to middle reading, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Time from middle reading to last reading, positive"
      },
      {
        "name": "d",
        "unit": "N",
        "meaning": "Positive change in the middle force"
      }
    ],
    "quantity": "Increase in estimated impulse",
    "unit": "N*s",
    "expected": "d*(a+b)^3/(6*a*b)",
    "derivation": [
      "Let T = a + b. Subtract the two interpolants. The change is quadratic with roots at 0 and T, so write it as a constant times t(T − t).",
      "At t = a the factor is ab. The middle change d therefore sets the constant to d/(ab).",
      "Integrate from zero to T. The two terms give T³/2 and −T³/3 before multiplication by that constant."
    ],
    "check": "If a and b both equal one sampling interval, the weight on the middle value is four thirds of that interval, just as in a single Simpson panel.",
    "positive": "abd",
    "hint": "Subtract the fitted curves before integrating. What two times must be roots of the difference, regardless of the original readings?",
    "errors": [
      {
        "expression": "d*(a+b)/2",
        "why": "That is the area change from two straight segments meeting at the middle reading. The specified reconstruction bends through all three readings."
      },
      {
        "expression": "2*d*(a+b)/3",
        "why": "This applies the equal-spacing middle weight to an irregular record. Moving a reading toward an endpoint changes the curvature needed to keep both endpoints fixed."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.1,
          "b": 0.3,
          "d": 4
        },
        "result": 1.4222222222222225
      },
      {
        "values": {
          "a": 0.012,
          "b": 0.007,
          "d": 35
        },
        "result": 0.47631944444444435
      }
    ],
    "edition": "0866ab95c966"
  },
  {
    "course": "numerical",
    "week": "10",
    "title": "How much energy does an explicit midpoint step add?",
    "prompt": "An undamped mass and spring start at any state of nonzero mechanical energy. Take one explicit midpoint Runge–Kutta step with duration h. Advance both displacement and velocity to a provisional half step using the original slopes. Then take a full step from the original state using the provisional slopes. Find the change in mechanical energy divided by its starting value, in exact arithmetic.",
    "variables": [
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive spring stiffness"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive translating mass"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Positive time step"
      }
    ],
    "quantity": "Fractional energy change per step",
    "unit": "1",
    "expected": "k^2*h^4/(4*m^2)",
    "derivation": [
      "Let a denote the stiffness divided by mass. The provisional velocity accounts for the change in displacement, and the provisional position for the change in velocity.",
      "Expand twice the new energy divided by mass. The mixed terms have opposite signs, leaving a common scale factor on the original energy.",
      "Subtract one from that scale factor. The squared-step terms cancel, but a strictly positive fourth-order energy increase remains."
    ],
    "stepMath": [
      "x_1=(1-ah^2/2)x+hv,\\qquad v_1=(1-ah^2/2)v-ahx,\\quad a=k/m",
      "v_1^2+ax_1^2=[(1-ah^2/2)^2+ah^2](v^2+ax^2)",
      "\\frac{E_1-E_0}{E_0}=\\frac{k^2h^4}{4m^2}"
    ],
    "check": "Halving the time step cuts the per-step energy increase by sixteen. A persistent energy increase here comes from the integrator even with perfect arithmetic.",
    "positive": "kmh",
    "hint": "Write each new state as a linear combination of the old state. Cross terms in kinetic and potential energy should cancel.",
    "errors": [
      {
        "expression": "1+k^2*h^4/(4*m^2)",
        "why": "This gives the energy multiplier. A fractional change must tend to zero as the time step vanishes."
      },
      {
        "expression": "k*h^2/m",
        "why": "This is the fractional energy growth of forward Euler. Include both provisional half-step corrections in the final state."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 50,
          "m": 0.5,
          "h": 0.05
        },
        "result": 0.015625000000000007
      },
      {
        "values": {
          "k": 120,
          "m": 2,
          "h": 0.1
        },
        "result": 0.09000000000000002
      }
    ],
    "edition": "0869f81638be"
  },
  {
    "course": "numerical",
    "week": "11",
    "title": "Which step gives the requested damping without reversal?",
    "prompt": "A thermal error y decays at rate k. A solver weights the slope at the new time by w and at the old time by the remaining weight. Starting from a nonzero error, choose the step duration h so that one numerical step leaves exactly fraction r of the signed error. The target lies strictly between zero and one. Use the discrete update shown.",
    "givenMath": [
      "\\dot y=-ky,\\quad y_{j+1}-y_j=-hk[(1-w)y_j+w y_{j+1}]"
    ],
    "variables": [
      {
        "name": "k",
        "unit": "1/s",
        "meaning": "Positive physical decay rate"
      },
      {
        "name": "w",
        "unit": "1",
        "meaning": "New slope weight from zero through one"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive target fraction below one"
      }
    ],
    "quantity": "Required time step",
    "unit": "s",
    "expected": "(1-r)/(k*(1-w+w*r))",
    "derivation": [
      "Divide the update by the original nonzero error. The new-time slope now carries the desired decay factor.",
      "The bracket is a weighted mean of one and r. It stays positive even at the two limiting integration rules.",
      "Substitute the step back into the amplification factor. Its numerator must remain positive for decay without a sign reversal."
    ],
    "stepMath": [
      "r-1=-hk[(1-w)+wr]",
      "h=\\frac{1-r}{k(1-w+wr)}",
      "\\frac{1-hk(1-w)}{1+hkw}=r>0"
    ],
    "check": "Forward Euler needs a step of one minus r divided by k. Backward Euler requires a longer step to reach that same positive fraction.",
    "positive": "kr",
    "hint": "Replace the new state by r times the old state in the numerical equation before solving for h.",
    "errors": [
      {
        "expression": "(1-r)/k",
        "why": "This uses the entire decay slope at the old error. An implicit contribution samples the smaller final error."
      },
      {
        "expression": "(1-r)/(k*(w+(1-w)*r))",
        "why": "These weights are exchanged. At w equal to one the entire slope must come from the new state."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 4,
          "w": 0.5,
          "r": 0.4
        },
        "result": 0.2142857142857143
      },
      {
        "values": {
          "k": 30,
          "w": 0.7,
          "r": 0.2
        },
        "result": 0.060606060606060615
      }
    ],
    "edition": "4334b3e08cec"
  },
  {
    "course": "numerical",
    "week": "12",
    "title": "What tip displacement is the mesh sequence approaching?",
    "prompt": "Three solutions of a boundary problem give signed tip displacements C, M and F on coarse, medium and fine grids. Each refinement halves the mesh spacing. Assume for this question that the only error term is a nonzero constant times a fixed positive power of mesh spacing. The changes have the same sign and the second is strictly smaller in magnitude. Eliminate the unknown order and find the limiting displacement.",
    "variables": [
      {
        "name": "C",
        "unit": "m",
        "meaning": "Coarse displacement"
      },
      {
        "name": "M",
        "unit": "m",
        "meaning": "Middle displacement"
      },
      {
        "name": "F",
        "unit": "m",
        "meaning": "Fine displacement"
      }
    ],
    "quantity": "Extrapolated limiting displacement",
    "unit": "m",
    "expected": "(C*F-M^2)/(C-2*M+F)",
    "derivation": [
      "Call the limiting displacement U. Each refinement multiplies the error by the same number between zero and one. Taking differences cancels U.",
      "Collect the terms with U. A refinement factor of one would make extrapolation impossible, which the shrinking changes exclude.",
      "Substitute the measured ratio. Cancel the mixed terms after multiplying top and bottom by the first change."
    ],
    "stepMath": [
      "r=\\frac{F-M}{M-C},\\quad F-U=r(M-U)",
      "U=\\frac{F-rM}{1-r}",
      "U=\\frac{CF-M^2}{C-2M+F}"
    ],
    "check": "The extrapolation should continue in the observed direction. A fourth mesh provides an independent test of the assumed error model. Nearly equal changes make the extrapolation sensitive to rounding.",
    "positive": "",
    "hint": "The ratio between successive corrections equals the unknown refinement factor. Write the fine-grid error as that factor times the middle-grid error.",
    "errors": [
      {
        "expression": "F+(F-M)",
        "why": "This adds one more copy of the last change. The size of all remaining changes depends on the measured refinement ratio."
      },
      {
        "expression": "F+(F-M)/3",
        "why": "This fixes the order at two. The three displacements allow the ratio to be inferred without prescribing that order."
      }
    ],
    "samples": [
      {
        "values": {
          "C": 0.005,
          "M": 0.003,
          "F": 0.002
        },
        "result": 0.0010000000000000007
      },
      {
        "values": {
          "C": 0.019,
          "M": 0.025,
          "F": 0.027
        },
        "result": 0.028000000000000004
      }
    ],
    "edition": "a9f2dab62de5"
  },
  {
    "course": "numerical",
    "week": "13",
    "title": "Recover a conductance from a solver trace",
    "prompt": "A pair of thermal cells is insulated from its surroundings. A constant positive conductance links the cells. One backward Euler step of duration h reduces the initially positive temperature difference to a fraction r of its old value. Heat capacities are constant. Recover the conductance used in that step.",
    "variables": [
      {
        "name": "a",
        "unit": "J/K",
        "meaning": "Heat capacity of the initially hotter cell, positive"
      },
      {
        "name": "b",
        "unit": "J/K",
        "meaning": "Heat capacity of the initially cooler cell, positive"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Step duration, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "New temperature difference divided by old, strictly between zero and one"
      }
    ],
    "quantity": "Thermal conductance",
    "unit": "W/K",
    "expected": "a*b*(1-r)/(h*r*(a+b))",
    "derivation": [
      "Call the old temperature gap D and the conductance G. Backward Euler uses the final heat rate GrD for the whole step. One cell loses hGrD and the other gains it.",
      "The hotter cell cools by hGrD/a and the cooler cell warms by hGrD/b. Add these changes in magnitude to recover the total gap reduction (1 − r)D.",
      "Cancel D and divide by hr(1/a + 1/b). Every divisor is positive. This identifies a discrete update, independent of any exact continuous decay law."
    ],
    "check": "For r near one the inferred conductance approaches zero. A cell of enormous heat capacity barely changes temperature, leaving the smaller cell to determine the relaxation.",
    "positive": "abhr",
    "hint": "Write the energy transferred once at the new temperature difference. How much of the gap change comes from each cell?",
    "errors": [
      {
        "expression": "a*b*(1-r)/(h*(a+b))",
        "why": "This uses the old temperature gap to compute the transfer. In a backward Euler step the rate is based on the already reduced gap."
      },
      {
        "expression": "a*(1-r)/(h*r)",
        "why": "This freezes the cold cell at its old temperature. Here both cells change, and their motions jointly reduce the gap."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 30,
          "b": 50,
          "h": 2,
          "r": 0.75
        },
        "result": 3.125
      },
      {
        "values": {
          "a": 120,
          "b": 24,
          "h": 0.8,
          "r": 0.2
        },
        "result": 99.99999999999997
      }
    ],
    "edition": "c304e20e2e72"
  },
  {
    "course": "numerical",
    "week": "14",
    "title": "At what current do the two conductor sizes exchange places?",
    "prompt": "Two available conductor areas a and b bracket the optimum of a continuous sizing study near a changeover. For a trial area S, the modeled energy per meter combines an embodied term gS and an operating term from resistive heating at constant current I for duration t. Resistivity p is constant. Find the squared current at which both sizes give exactly the same total energy per meter. Ignore connection losses and assume both options meet every other requirement. Cancel the nonzero area difference before entering the result.",
    "givenMath": [
      "E(S)=gS+I^2pt/S"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m^2",
        "meaning": "Positive smaller stock area"
      },
      {
        "name": "b",
        "unit": "m^2",
        "meaning": "Stock area greater than a"
      },
      {
        "name": "g",
        "unit": "J/m^3",
        "meaning": "Positive embodied energy per volume"
      },
      {
        "name": "p",
        "unit": "ohm*m",
        "meaning": "Positive constant resistivity"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Positive operating duration"
      }
    ],
    "quantity": "Squared changeover current",
    "unit": "A^2",
    "expected": "g*a*b/(p*t)",
    "derivation": [
      "Multiplying current squared by resistance per length and elapsed time gives the operating energy per length. Subtract the two objectives at the actual sizes.",
      "The reciprocal difference carries the same area gap with opposite sign. Factor it before dividing.",
      "Distinct sizes make the first factor nonzero. Set the remaining factor to zero. Above this current magnitude the larger size uses less total modeled energy."
    ],
    "stepMath": [
      "E(b)-E(a)=g(b-a)+I^2pt(1/b-1/a)",
      "E(b)-E(a)=(b-a)\\left(g-\\frac{I^2pt}{ab}\\right)",
      "I^2=\\frac{gab}{pt}"
    ],
    "check": "At the changeover the stationary area of the continuous problem is the geometric mean of the stock areas. Choosing whichever stock size is nearest in ordinary distance may give the wrong decision.",
    "positive": "abgpt",
    "hint": "Compare the two objectives directly. The reduction in resistance per meter depends on the difference of the reciprocal areas.",
    "errors": [
      {
        "expression": "g*(a+b)^2/(4*p*t)",
        "why": "This places the stationary area halfway between the sizes. The inverse-area term makes equal distance an unreliable tie rule."
      },
      {
        "expression": "g*a^2/(p*t)",
        "why": "This puts the continuous optimum at the smaller stock size. The two discrete objectives are still unequal there."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.00001,
          "b": 0.000025,
          "g": 1000000000,
          "p": 2e-8,
          "t": 1000000
        },
        "result": 12.5
      },
      {
        "values": {
          "a": 0.000002,
          "b": 0.000004,
          "g": 200000000,
          "p": 3e-8,
          "t": 300000
        },
        "result": 0.17777777777777778
      }
    ],
    "edition": "6991c8aa3f18"
  }
] satisfies Application[]
