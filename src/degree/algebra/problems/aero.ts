import type {Application} from '../check'

export default [
  {
    "course": "aero",
    "week": "01",
    "title": "Move the moment reference off the balance axis",
    "prompt": "A low-speed tunnel balance gives aerodynamic drag D downstream, lift L upward and signed pitching moment M about its origin. The model nose points upstream to the left. Report pitching moments positive nose up, clockwise in this side view. A second report uses an origin x downstream and y above the first, with the same axes. What is its pitching moment coefficient?",
    "variables": [
      {
        "name": "D",
        "unit": "N",
        "meaning": "Downstream drag magnitude, positive"
      },
      {
        "name": "L",
        "unit": "N",
        "meaning": "Upward component of aerodynamic force, signed"
      },
      {
        "name": "M",
        "unit": "N*m",
        "meaning": "Nose-up moment about the first origin, signed"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Downstream reference shift, positive"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Upward reference shift, positive"
      },
      {
        "name": "q",
        "unit": "Pa",
        "meaning": "Undisturbed dynamic pressure, positive"
      },
      {
        "name": "S",
        "unit": "m^2",
        "meaning": "Reference planform area, positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Reference chord, positive"
      }
    ],
    "quantity": "Nose-up moment coefficient about the second origin",
    "unit": "1",
    "expected": "(M+x*L-y*D)/(q*S*c)",
    "derivation": [
      "Represent the balance result by its force at the original origin and a free couple M. At the shifted origin the old force point lies upstream and below.",
      "The usual planar cross product counts counterclockwise moments positively. Negate that contribution for the stated nose-up convention.",
      "Use the same force and length references for the shifted moment."
    ],
    "stepMath": [
      "\\mathbf r=(-x,-y),\\qquad \\mathbf F=(D,L)",
      "(\\mathbf r\\times\\mathbf F)_z=-xL+yD,\\qquad M_2=M+xL-yD",
      "C_{m,2}=\\frac{M+xL-yD}{qSc}"
    ],
    "check": "A reference shift parallel to the resultant leaves the moment unchanged because xL equals yD. An upward shift alone changes the moment whenever drag is present.",
    "positive": "DxyqSc",
    "hint": "Put the original force point at its new coordinates. Which way does a rightward force below the shifted origin turn the model?",
    "errors": [
      {
        "expression": "(M+x*L)/(q*S*c)",
        "why": "This is the horizontal-shift formula. Here the drag force also acquires a vertical lever arm."
      },
      {
        "expression": "(M-x*L+y*D)/(q*S*c)",
        "why": "The cross product gives a positive counterclockwise moment. Nose-up is clockwise in the stated view, so its contribution must change sign."
      }
    ],
    "samples": [
      {
        "values": {
          "D": 0.72,
          "L": 7.4,
          "M": -0.14,
          "x": 0.035,
          "y": 0.018,
          "q": 160,
          "S": 0.085,
          "c": 0.18
        },
        "result": 0.043316993464052
      },
      {
        "values": {
          "D": 1.1,
          "L": -3.7,
          "M": 0.08,
          "x": 0.041,
          "y": 0.03,
          "q": 215,
          "S": 0.12,
          "c": 0.25
        },
        "result": -0.016232558139535
      }
    ],
    "edition": "bd6cbd775bf8"
  },
  {
    "course": "aero",
    "week": "02",
    "title": "Predict the torque reading after a scale change",
    "prompt": "Two geometrically similar classroom tunnel models have equal chord Reynolds numbers but different fluid properties. Model B is a smaller copy of A. The two runs have the same incidence, negligible compressibility and equal moment coefficients about corresponding points. Use geometrically scaled planform areas and chords. Given the signed moment on A, what moment should the balance read on B?",
    "variables": [
      {
        "name": "r",
        "unit": "1",
        "meaning": "Chord of B divided by chord of A, strictly between zero and one"
      },
      {
        "name": "a",
        "unit": "Pa*s",
        "meaning": "Dynamic viscosity in run A, positive"
      },
      {
        "name": "b",
        "unit": "Pa*s",
        "meaning": "Dynamic viscosity in run B, positive"
      },
      {
        "name": "p",
        "unit": "kg/m^3",
        "meaning": "Density in run A, positive"
      },
      {
        "name": "q",
        "unit": "kg/m^3",
        "meaning": "Density in run B, positive"
      },
      {
        "name": "M",
        "unit": "N*m",
        "meaning": "Signed pitching moment in run A"
      }
    ],
    "quantity": "Predicted pitching moment in run B",
    "unit": "N*m",
    "expected": "M*r*p*b^2/(q*a^2)",
    "derivation": [
      "The equal Reynolds numbers fix a speed ratio. Both dynamic viscosity and density enter because the supplied viscosities are dynamic.",
      "At a common moment coefficient the pressure scale multiplies area and chord. The geometry contributes three powers of r.",
      "Substitute the speed ratio. Matching Reynolds number removes two of the three powers of model scale."
    ],
    "stepMath": [
      "\\frac{U_B}{U_A}=\\frac{bp}{aqr}",
      "M_B=M\\frac qp\\left(\\frac{U_B}{U_A}\\right)^2r^3",
      "M_B=M\\,r\\frac pq\\left(\\frac ba\\right)^2"
    ],
    "check": "With unchanged fluid properties a half-scale model needs twice the speed. Its force scale then stays fixed and its moment scale halves. This comparison still requires the assumed aerodynamic similarity.",
    "positive": "rabpq",
    "hint": "Find the speed ratio from Reynolds number before scaling the pressure. What extra reference length distinguishes a moment from a force?",
    "errors": [
      {
        "expression": "M*r^3*q/p",
        "why": "This holds speed fixed through the scale change. The Reynolds match supplies a speed ratio that also enters dynamic pressure."
      },
      {
        "expression": "M*p*b^2/(q*a^2)",
        "why": "This gives the change in force scale applied to the old moment. The second reference chord is shorter by a factor r."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 0.65,
          "a": 0.0000181,
          "b": 0.0000184,
          "p": 1.19,
          "q": 1.23,
          "M": -0.17
        },
        "result": -0.11047973510046
      },
      {
        "values": {
          "r": 0.82,
          "a": 0.0000191,
          "b": 0.0000178,
          "p": 1.14,
          "q": 1.28,
          "M": 0.065
        },
        "result": 0.041228293666566
      }
    ],
    "edition": "a748ecbf4159"
  },
  {
    "course": "aero",
    "week": "03",
    "title": "Recover the pressure bias at the leading edge",
    "prompt": "In a synthetic thin-section tunnel survey, a tap system reports a lower-minus-upper pressure jump with an additive bias that varies linearly along the chord. An independent pressure reference gives measured-minus-reference discrepancies u in normal coefficient and v in leading-edge moment coefficient. Both reductions use dynamic pressure q, the same chord and no shear. Positive normal force is upward. Upward force aft of the leading edge gives a negative nose-up moment. Find the signed pressure-jump bias at the leading edge in pascals.",
    "variables": [
      {
        "name": "q",
        "unit": "Pa",
        "meaning": "Positive reference dynamic pressure"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Signed normal coefficient discrepancy"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Signed leading-edge moment coefficient discrepancy"
      }
    ],
    "quantity": "Leading-edge pressure-jump bias",
    "unit": "Pa",
    "expected": "q*(4*u+6*v)",
    "derivation": [
      "Write the bias divided by q as A + Bξ, where ξ runs from zero at the leading edge to one at the trailing edge. Integrating along the chord gives u = A + B/2.",
      "The leading-edge moment weights each strip by −ξ. Integrating gives v = −A/2 − B/3.",
      "Eliminate the gradient B to find A. The requested dimensional bias is the intercept A multiplied by q."
    ],
    "check": "With a constant bias the measured discrepancies satisfy v = −u/2. The recovered leading-edge bias then reduces to qu.",
    "positive": "q",
    "hint": "Use a straight line for the dimensionless bias. The normal and moment records constrain different integrals of that same line.",
    "errors": [
      {
        "expression": "q*u",
        "why": "This gives the chord-mean pressure bias. A spatial gradient can leave the mean unchanged while changing the intercept."
      },
      {
        "expression": "q*(4*u-6*v)",
        "why": "This uses an upward load aft of the leading edge as nose-up. The signed moment discrepancy already follows the opposite convention."
      }
    ],
    "samples": [
      {
        "values": {
          "q": 210,
          "u": 0.021,
          "v": -0.012
        },
        "result": 2.519999999999999
      },
      {
        "values": {
          "q": 440,
          "u": -0.05,
          "v": 0.027
        },
        "result": -16.720000000000002
      }
    ],
    "edition": "625aeb407f55"
  },
  {
    "course": "aero",
    "week": "04",
    "title": "Measure flow across a cut behind a cylinder",
    "prompt": "A two-dimensional inviscid incompressible model has the supplied velocity potential outside a circular cylinder centered at the origin. A straight sampling cut downstream runs vertically from (c, 0) to (c, b). What volume flow per unit span crosses that cut toward positive x? Use the entire local velocity field.",
    "givenMath": [
      "\\phi(x,y)=Ux+\\frac{Ua^2x}{x^2+y^2},\\qquad (u,v)=\\nabla\\phi"
    ],
    "variables": [
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Uniform upstream speed along positive x, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Cylinder radius, positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Cut location along x, greater than a"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Cut height, positive"
      }
    ],
    "quantity": "Signed volume flow per unit span",
    "unit": "m^2/s",
    "expected": "U*b*(1-a^2/(c^2+b^2))",
    "derivation": [
      "Only the x velocity contributes to this vertical cut. Differentiate the potential with respect to x before setting x equal to c.",
      "The doublet contribution has an elementary antiderivative. Its sign near the axis reduces the flow there.",
      "Integrate from the centerline to the upper end of the cut. The result has units of area per time."
    ],
    "stepMath": [
      "u(c,y)=U\\left[1+a^2\\frac{y^2-c^2}{(c^2+y^2)^2}\\right]",
      "\\frac{d}{dy}\\frac{-y}{c^2+y^2}=\\frac{y^2-c^2}{(c^2+y^2)^2}",
      "Q'=\\int_0^b u(c,y)\\,dy=Ub\\left(1-\\frac{a^2}{c^2+b^2}\\right)"
    ],
    "check": "Far downstream the uniform value Ub is recovered. For a very short cut the average approaches the centerline speed, which is less than U.",
    "positive": "Uacb",
    "hint": "Differentiate the doublet term as a quotient. Does the velocity on the centerline represent its value over the full cut?",
    "errors": [
      {
        "expression": "U*b*(1-a^2/c^2)",
        "why": "This uses the centerline speed throughout the cut. The doublet changes the velocity differently as y increases."
      },
      {
        "expression": "U*b*(1+a^2/(c^2+b^2))",
        "why": "This changes the sign of the integrated doublet contribution. A short cut behind the cylinder should show a speed deficit."
      }
    ],
    "samples": [
      {
        "values": {
          "U": 9,
          "a": 0.06,
          "c": 0.11,
          "b": 0.08
        },
        "result": 0.57989189189189
      },
      {
        "values": {
          "U": 12,
          "a": 0.045,
          "c": 0.25,
          "b": 0.16
        },
        "result": 1.8758683314415
      }
    ],
    "edition": "113bd326f984"
  },
  {
    "course": "aero",
    "week": "05",
    "title": "Recover circulation from a mirrored tap pair",
    "prompt": "An ideal cylinder in uniform flow along +x has the tangential velocity law shown. Measure both tap angles counterclockwise from +x and count tangential velocity and circulation positive counterclockwise. Two pressure taps on the surface lie at mirrored angles above and below the x axis. Their pressure readings include the same unknown additive zero. Use incompressible Bernoulli with a shared stagnation pressure. What signed circulation follows?",
    "givenMath": [
      "v_\\theta=-2U\\sin\\theta+\\frac{\\Gamma}{C}"
    ],
    "variables": [
      {
        "name": "C",
        "unit": "m",
        "meaning": "Cylinder circumference, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Fluid density, positive"
      },
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Upstream speed, positive"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Sine of the upper tap angle, strictly between zero and one"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Upper tap reading relative to a common reference, signed"
      },
      {
        "name": "q",
        "unit": "Pa",
        "meaning": "Lower tap reading relative to the same reference, signed"
      }
    ],
    "quantity": "Signed counterclockwise circulation",
    "unit": "m^2/s",
    "expected": "C*(p-q)/(4*r*U*s)",
    "derivation": [
      "Let g be the circulation velocity common to both taps. The uniform-stream contribution has opposite signs at the two stations.",
      "Subtract the pressures so that both the reference offset and stagnation pressure cancel. The difference of squares retains only the cross term.",
      "Convert the inferred circulation velocity back to a circulation by multiplying by circumference."
    ],
    "stepMath": [
      "g=\\Gamma/C,\\qquad v_u=g-2Us,\\qquad v_l=g+2Us",
      "p-q=\\frac{r}{2}(v_l^2-v_u^2)=4rUsg",
      "\\Gamma=\\frac{C(p-q)}{4rUs}"
    ],
    "check": "Lower pressure at the upper tap gives clockwise circulation and upward ideal lift. As the pair approaches the x axis, the pressure difference loses sensitivity to circulation.",
    "positive": "CrUs",
    "hint": "Write Bernoulli at both taps with the same pressure reference. Which terms survive subtracting the squared tangential velocities?",
    "errors": [
      {
        "expression": "C*(q-p)/(4*r*U*s)",
        "why": "This reverses the circulation convention. Positive counterclockwise circulation makes the lower tap faster and its pressure smaller."
      },
      {
        "expression": "C*(p-q)/(2*r*U*s)",
        "why": "The difference of the squared velocities contains contributions from both taps. Each has a cross term of equal size and opposite sign."
      }
    ],
    "samples": [
      {
        "values": {
          "C": 0.32,
          "r": 1.2,
          "U": 11,
          "s": 0.7,
          "p": -142,
          "q": -86
        },
        "result": -0.48484848484848
      },
      {
        "values": {
          "C": 0.5,
          "r": 1.15,
          "U": 14,
          "s": 0.42,
          "p": 43,
          "q": -28
        },
        "result": 1.3124815143449
      }
    ],
    "edition": "1b9e4c5640e4"
  },
  {
    "course": "aero",
    "week": "06",
    "title": "Infer the trailing slope from lift and moment",
    "prompt": "A thin model section has the mapped camber slope shown, with only a constant and two cosine terms. Both ends of the camber line lie on the chord. A two-dimensional attached-flow calculation at incidence a gives section lift coefficient l and nose-up quarter-chord moment coefficient m. Assume the data correspond to small slopes and the linear thin-airfoil relations apply. What is the signed camber slope at the trailing edge?",
    "givenMath": [
      "\\frac xc=\\frac{1-\\cos\\theta}{2},\\qquad\\frac{dz}{dx}=A+B\\cos\\theta+C\\cos2\\theta"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "rad",
        "meaning": "Signed small incidence, positive nose up"
      },
      {
        "name": "l",
        "unit": "1",
        "meaning": "Signed section lift coefficient, positive upward"
      },
      {
        "name": "m",
        "unit": "1",
        "meaning": "Signed moment coefficient about quarter chord, positive nose up"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Circle constant π, with its usual positive value"
      }
    ],
    "quantity": "Camber slope at the trailing edge",
    "unit": "1",
    "expected": "(l+8*m)/p-2*a",
    "derivation": [
      "The end heights must agree. Integrate the slope against the physical chord increment. Its sine weight makes the constant term one third of the second cosine coefficient.",
      "Orthogonality gives the loading coefficients directly from the slope. Use the quarter-chord moment to eliminate the first cosine coefficient.",
      "At the trailing edge the first cosine is −1 and the second is +1. Insert the fitted coefficients."
    ],
    "stepMath": [
      "0=\\frac12\\int_0^\\pi (A+B\\cos\\theta+C\\cos2\\theta)\\sin\\theta\\,d\\theta=A-\\frac C3",
      "l=2p(a-A+B/2),\\quad m=\\frac p4(C-B),\\quad C=\\frac{3l+12m}{p}-6a",
      "z'(c)=A-B+C=\\frac{l+8m}{p}-2a"
    ],
    "check": "Changing only incidence increases l by 2π per radian and leaves quarter-chord moment fixed. The recovered geometric slope then stays unchanged, as it must.",
    "positive": "p",
    "hint": "An ordinary average over the mapped angle does not enforce equal end heights. What weight converts the slope integral back to physical chord distance?",
    "errors": [
      {
        "expression": "l/p-2*a",
        "why": "This drops the moment information. Distinct camber slopes can give the same lift at one incidence."
      },
      {
        "expression": "(l-8*m)/p-2*a",
        "why": "The moment uses the second cosine coefficient minus the first for nose-up positive. Reversing that difference reverses the correction."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.05,
          "l": 0.36,
          "m": -0.01,
          "p": 3.141592653589793
        },
        "result": -0.010873231868539
      },
      {
        "values": {
          "a": 0.03,
          "l": 0.25,
          "m": -0.005,
          "p": 3.141592653589793
        },
        "result": 0.006845076098596
      }
    ],
    "edition": "412efd8d4b11"
  },
  {
    "course": "aero",
    "week": "07",
    "title": "Infer a section lift slope from two finite wings",
    "prompt": "Two untwisted tunnel wings use the same section in matched attached flow. Their aspect ratios are R and 2R. Use a linear model in which geometric incidence above zero lift equals lift coefficient divided by the common section slope, plus an induced angle proportional to lift coefficient divided by aspect ratio. The proportionality is the same positive constant on both wings. Measured whole-wing lift slope is x for the first wing and x + y for the second. Slopes use radians. Find the section lift slope inferred by this model.",
    "variables": [
      {
        "name": "x",
        "unit": "1",
        "meaning": "Positive first whole-wing slope per radian"
      },
      {
        "name": "y",
        "unit": "1",
        "meaning": "Slope increase per radian with 0 < y < x"
      },
      {
        "name": "R",
        "unit": "1",
        "meaning": "Positive first aspect ratio"
      }
    ],
    "quantity": "Section lift slope per radian",
    "unit": "1",
    "expected": "x*(x+y)/(x-y)",
    "derivation": [
      "Divide the angle relation by the lift coefficient, interpreting the result as the reciprocal slope in the linear range. Write s for section slope and k for the shared induction factor.",
      "The two equations are 1/x = 1/s + k/R and 1/(x + y) = 1/s + k/(2R). Doubling the second and subtracting the first removes k/R.",
      "This gives 1/s = (x − y)/[x(x + y)]. Since x > y the inversion is valid. The doubling of aspect ratio matters, while its absolute value cancels."
    ],
    "check": "The inferred section slope exceeds both measured wing slopes. As the measured increase tends to zero, the inferred slope approaches x.",
    "positive": "xyR",
    "hint": "Ask how much incidence is required per unit lift coefficient on each wing. Which part of that quantity halves when aspect ratio doubles?",
    "errors": [
      {
        "expression": "x+2*y",
        "why": "This extrapolates the lift slopes linearly against inverse aspect ratio. The induced-angle model makes the reciprocal slopes linear in that variable."
      },
      {
        "expression": "(x-y)/(x*(x+y))",
        "why": "Eliminating the shared downwash term gives the reciprocal of the section slope. Invert that result to recover lift change per radian."
      }
    ],
    "samples": [
      {
        "values": {
          "x": 4.1,
          "y": 0.79,
          "R": 4
        },
        "result": 6.057099697885196
      },
      {
        "values": {
          "x": 4.9,
          "y": 0.41,
          "R": 9
        },
        "result": 5.794877505567929
      }
    ],
    "edition": "cff20aeadd52"
  },
  {
    "course": "aero",
    "week": "08",
    "title": "Account for a slanted transition line",
    "prompt": "Compare two synthetic wall-shear maps on one rectangular face. The original transition is straight at x = m. The revised front varies linearly across the span from m + s − d to m + s + d. In the affected band the turbulent local skin-friction coefficient exceeds the laminar one by the stated affine function. Assume an abrupt switch, identical dynamic pressure and no other change. What is the revised friction drag coefficient minus the original, using the area of this face?",
    "givenMath": [
      "c_{f,t}-c_{f,l}=a-bx/L,\\qquad 0<m+s-d<m+s+d<L"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Face length in the flow direction, positive"
      },
      {
        "name": "m",
        "unit": "m",
        "meaning": "Original transition distance from the leading edge, positive and less than L"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Signed shift of the spanwise mean transition location, positive downstream"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Half the difference between revised end locations, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Extrapolated intercept of the local coefficient difference, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Magnitude of its slope against fractional distance, positive and below a"
      }
    ],
    "quantity": "Change in the one-face friction drag coefficient",
    "unit": "1",
    "expected": "-(a-b*m/L)*s/L+b*(s^2+d^2/3)/(2*L^2)",
    "derivation": [
      "For a local downstream shift z, a laminar segment replaces a turbulent one. A signed integral also handles an upstream shift.",
      "A linear front on a constant-width face samples all shifts between s − d and s + d uniformly. The mean square retains the effect of the slant.",
      "Average the local changes using those two moments. The common pressure and span cancel in the coefficient."
    ],
    "stepMath": [
      "\\Delta C(z)=-\\frac1L\\int_m^{m+z}\\left(a-b\\frac{x}{L}\\right)dx=-\\frac zL\\left(a-\\frac{bm}{L}\\right)+\\frac{bz^2}{2L^2}",
      "\\overline z=s,\\qquad \\overline{z^2}=\\frac1{2d}\\int_{s-d}^{s+d}z^2\\,dz=s^2+\\frac{d^2}{3}",
      "\\Delta C_f=-\\frac{s}{L}\\left(a-\\frac{bm}{L}\\right)+\\frac{b(s^2+d^2/3)}{2L^2}"
    ],
    "check": "With no mean shift, slant alone increases friction in this model. Upstream changes replace laminar flow where the penalty is larger. A constant coefficient difference would remove that effect.",
    "positive": "Lmdab",
    "hint": "Use a signed shift at one span station first. Does the resulting change depend only on that shift or also on its square?",
    "errors": [
      {
        "expression": "-(a-b*m/L)*s/L+b*s^2/(2*L^2)",
        "why": "This uses the mean front as if it were straight. The square of a varying shift has an additional positive average contribution."
      },
      {
        "expression": "(a-b*m/L)*s/L-b*(s^2+d^2/3)/(2*L^2)",
        "why": "This changes the direction of subtraction. Advancing transition upstream adds turbulent shear where the original surface was laminar."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.6,
          "m": 0.27,
          "s": 0.025,
          "d": 0.035,
          "a": 0.0042,
          "b": 0.0021
        },
        "result": -0.00013261111111111
      },
      {
        "values": {
          "L": 0.45,
          "m": 0.25,
          "s": -0.04,
          "d": 0.06,
          "a": 0.0036,
          "b": 0.0015
        },
        "result": 0.0002562962962963
      }
    ],
    "edition": "ad839129b7a4"
  },
  {
    "course": "aero",
    "week": "09",
    "title": "Recover wall shear from an integral measurement",
    "prompt": "A synthetic velocity survey fits a cubic in η = y/d to u/U between a stationary wall and a measured edge at y = d. Here u is signed downstream velocity. At the wall u is zero. At the edge u/U = 1 and the velocity gradient is zero. The measured displacement thickness D is the integral of 1 − u/U from the wall to that edge. Use the cubic model only on this interval. With constant dynamic viscosity m, find the signed wall shear defined as m times du/dy at the wall. A small reversed region is permitted.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive modeled layer thickness"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Displacement thickness with d/4 < D < 7d/12"
      },
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Positive edge speed"
      },
      {
        "name": "m",
        "unit": "Pa*s",
        "meaning": "Positive dynamic viscosity"
      }
    ],
    "quantity": "Signed modeled wall shear",
    "unit": "Pa",
    "expected": "6*m*U*(d-2*D)/d^2",
    "derivation": [
      "The three boundary conditions leave one free cubic parameter. Write u/U = 2η − η² + kη(1 − η)². The extra term changes neither the endpoint speeds nor the edge slope.",
      "Integrating the deficit over the layer gives D/d = 1/3 − k/12. Thus k = 4 − 12D/d.",
      "The wall derivative with respect to η is 2 + k. Convert the normalized gradient to du/dy by multiplying by U/d, then apply the viscosity."
    ],
    "check": "At D = d/2 the modeled wall shear vanishes. Larger D gives negative near-wall velocity in this fit. That local result cannot establish a maximum in a wing lift curve.",
    "positive": "dDUm",
    "hint": "Start with a profile that meets the three boundary conditions. Which cubic correction can change its wall slope without disturbing those conditions?",
    "errors": [
      {
        "expression": "6*m*U*(d-2*D)/d",
        "why": "This differentiates with respect to the dimensionless height. The physical velocity gradient needs another inverse length."
      },
      {
        "expression": "6*m*U*(2*D-d)/d^2",
        "why": "A steeper positive wall slope fills the near-wall velocity profile and reduces its displacement deficit. The chosen wall-shear sign must follow that slope."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.006,
          "D": 0.0024,
          "U": 19,
          "m": 0.0000184
        },
        "result": 0.06992000000000002
      },
      {
        "values": {
          "d": 0.012,
          "D": 0.0066,
          "U": 11,
          "m": 0.0000179
        },
        "result": -0.009844999999999998
      }
    ],
    "edition": "2604fd5a4126"
  },
  {
    "course": "aero",
    "week": "10",
    "title": "Infer the half-width of a pressure-deficient wake",
    "prompt": "A steady two-dimensional wake model fits the given streamwise speed and static-pressure profiles across an unknown half-width h. Outside that band the flow has recovered. A separate force balance gives drag per unit span D. Assume incompressible flow, a matched inlet mass flux, ambient pressure on the sides and negligible turbulent and viscous stresses at the survey boundaries. What h would reconcile the traverse with the balance?",
    "givenMath": [
      "z=\\frac{|y|}{h}\\le1,\\qquad u=U[1-d(1-z)],\\qquad p_\\infty-p_{\\rm local}=p(1-z^2)"
    ],
    "variables": [
      {
        "name": "D",
        "unit": "N/m",
        "meaning": "Balance drag per unit span, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Constant fluid density, positive"
      },
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Uniform inlet speed, positive"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Centerline fractional speed deficit, strictly between zero and one"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Static pressure deficit at the centerline, positive"
      }
    ],
    "quantity": "Wake half-width",
    "unit": "m",
    "expected": "3*D/(r*U^2*(3*d-2*d^2)+4*p)",
    "derivation": [
      "The incoming streamtube carries the same mass as the outgoing strips. Its momentum minus theirs gives a local term proportional to exit speed times speed deficit.",
      "Use the fractional position z. The speed deficit is linear, while the pressure contribution integrates independently.",
      "Solve for one half of the width. The residual pressure deficit contributes positive drag in this convention."
    ],
    "stepMath": [
      "D=2h\\int_0^1[r u(U-u)+p(1-z^2)]\\,dz",
      "\\int_0^1 u(U-u)\\,dz=U^2\\left(\\frac d2-\\frac{d^2}3\\right),\\qquad\\int_0^1(1-z^2)\\,dz=\\frac23",
      "h=\\frac{3D}{rU^2(3d-2d^2)+4p}"
    ],
    "check": "At fixed drag, a larger pressure deficit needs less width. In the limit of a vanishing speed deficit, integrating the parabolic pressure profile alone gives four thirds of p times h.",
    "positive": "DrUdp",
    "hint": "Work on one side of the centerline and normalize its width. Which velocity multiplies each strip’s momentum deficit after matching the mass flow?",
    "errors": [
      {
        "expression": "6*D/(r*U^2*(3*d-2*d^2)+4*p)",
        "why": "This is the full width of the symmetric band. The measured drag includes both halves."
      },
      {
        "expression": "3*D/(3*r*U^2*d+4*p)",
        "why": "This uses inlet speed in the exiting strip’s mass flux. Retaining the local exit speed produces the quadratic deficit correction."
      }
    ],
    "samples": [
      {
        "values": {
          "D": 1.12,
          "r": 1.19,
          "U": 12,
          "d": 0.25,
          "p": 4
        },
        "result": 0.027294882209586
      },
      {
        "values": {
          "D": 1.65,
          "r": 1.23,
          "U": 18,
          "d": 0.16,
          "p": 2.55
        },
        "result": 0.027335172554188
      }
    ],
    "edition": "3f9e7a010941"
  },
  {
    "course": "aero",
    "week": "11",
    "title": "Correct a partially recovered temperature",
    "prompt": "A synthetic subsonic tunnel record gives absolute static pressure and two temperatures on one streamline. One is the true stagnation temperature. The second probe recovers fraction r of the kinetic temperature rise above the upstream static temperature. For a calorically perfect gas with adiabatic deceleration and no work transfer, what is the upstream dynamic pressure? Assume exact readings consistent with subsonic flow.",
    "variables": [
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Absolute static pressure, positive"
      },
      {
        "name": "a",
        "unit": "K",
        "meaning": "Stagnation temperature, positive"
      },
      {
        "name": "b",
        "unit": "K",
        "meaning": "Partially recovered temperature, below a and above ra"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Temperature recovery fraction, strictly between zero and one"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Ratio of specific heats, greater than one"
      }
    ],
    "quantity": "Upstream dynamic pressure",
    "unit": "Pa",
    "expected": "g*p*(a-b)/((g-1)*(b-r*a))",
    "derivation": [
      "Write T for static temperature. The probe recovers only part of the rise from T to stagnation, so its reading lies between the two temperatures.",
      "The steady energy balance gives kinetic energy per mass. Combine it with static density from the ideal gas law to form dynamic pressure.",
      "Substitute the reconstructed temperature. The factor 1 − r cancels between the temperature rise and the static temperature."
    ],
    "stepMath": [
      "b=T+r(a-T),\\qquad T=\\frac{b-ra}{1-r}",
      "q=\\rho\\frac{U^2}{2}=\\frac{p}{RT}c_p(a-T),\\qquad\\frac{c_p}{R}=\\frac{g}{g-1}",
      "q=\\frac{gp(a-b)}{(g-1)(b-ra)}"
    ],
    "check": "With zero recovery the second probe would read static temperature directly. Near full recovery the two readings nearly coincide and small thermometer errors can dominate their difference.",
    "positive": "pabrg",
    "hint": "Express both the static temperature and the kinetic temperature rise using the same two readings. Which temperature sets the density?",
    "errors": [
      {
        "expression": "g*p*(a-b)/((g-1)*b)",
        "why": "This treats the second probe as a static thermometer. Its reading already includes fraction r of the kinetic temperature rise."
      },
      {
        "expression": "p*(a-b)/(b-r*a)",
        "why": "The ideal gas constant connects pressure to density. The energy rise instead uses the specific heat at constant pressure, leaving a ratio of the two properties."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 101100,
          "a": 294.3,
          "b": 294.24,
          "r": 0.8,
          "g": 1.4
        },
        "result": 361.07142857137
      },
      {
        "values": {
          "p": 98800,
          "a": 289.5,
          "b": 289.35,
          "r": 0.7,
          "g": 1.4
        },
        "result": 598.26989619356
      }
    ],
    "edition": "37474294b038"
  },
  {
    "course": "aero",
    "week": "12",
    "title": "Which glide loses its range advantage in a headwind?",
    "prompt": "A classroom glider model has two measured steady glides in still air. The slower one has the better lift-to-drag ratio. Apply the same uniform horizontal headwind to both, preserving their air-relative velocities and force ratios. Ignore vertical air motion. For equal altitude loss, at what positive headwind speed do the two ground distances coincide?",
    "variables": [
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Horizontal air-relative speed in the slower glide, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Horizontal air-relative speed in the faster glide, greater than u"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Lift-to-drag ratio in the slower glide, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Lift-to-drag ratio in the faster glide, positive and below a"
      }
    ],
    "quantity": "Headwind speed at equal ground range",
    "unit": "m/s",
    "expected": "(a-b)/(a/u-b/v)",
    "derivation": [
      "In a steady still-air glide the force ratio equals horizontal distance divided by height lost. The two sink speeds are therefore u/a and v/b.",
      "A headwind H subtracts from horizontal ground speed without changing sink. Equate ground distance per unit height lost.",
      "The slower glide spends more time losing the same height, so its ground range falls faster as headwind increases."
    ],
    "stepMath": [
      "w_1=\\frac ua,\\qquad w_2=\\frac vb",
      "\\frac{u-H}{u/a}=\\frac{v-H}{v/b}",
      "H=\\frac{a-b}{a/u-b/v}"
    ],
    "check": "At zero wind the slower glide wins. At a headwind of u it has no forward ground motion while the faster glide still advances. The crossing must lie strictly between those speeds.",
    "positive": "uvab",
    "hint": "For one meter of height loss, how much time does each glide spend in the wind? Use the horizontal airspeed components given here.",
    "errors": [
      {
        "expression": "u*(1-b/a)",
        "why": "This charges the headwind only to the slower glide. The faster glide also loses some ground distance."
      },
      {
        "expression": "(a-b)/(a/u+b/v)",
        "why": "Adding the time factors gives one glide a tailwind. The same headwind reduces both ground ranges."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 5.2,
          "v": 7.5,
          "a": 9.5,
          "b": 7.4
        },
        "result": 2.4992371071102
      },
      {
        "values": {
          "u": 4.3,
          "v": 6.6,
          "a": 12,
          "b": 9
        },
        "result": 2.1022222222222
      }
    ],
    "edition": "f1d8cf03b1ad"
  },
  {
    "course": "aero",
    "week": "13",
    "title": "A tunnel model with movable instrumentation",
    "prompt": "At the original center of mass of a fixed-control tunnel model, the local slope of nose-up moment coefficient against normal-force coefficient is −b. Normal force increases with incidence. An internal instrument package is added a distance d chord lengths aft of that center. The original model mass is m. Assume unchanged external aerodynamics and a fixed neutral point. A shift of the moment reference aft by one chord adds one to the stated slope. What is the largest added mass that retains static margin at least s, in chord fractions?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive original model mass"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive magnitude of the original negative slope"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Package offset in chord lengths with d > b"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Required static margin with 0 < s < b"
      }
    ],
    "quantity": "Largest added instrument mass",
    "unit": "kg",
    "expected": "m*(b-s)/(d-b+s)",
    "derivation": [
      "The initial distance from the center of mass aft to the neutral point is b chords. To leave margin s the center can move aft at most b − s chords.",
      "With added mass M, the shift from the original center is Md/(m + M). This increases strictly with M since m and d are positive.",
      "At the limiting position, Md = (b − s)(m + M). Collect the added-mass terms and divide by d − b + s, which is positive because the package is aft of the neutral point."
    ],
    "check": "As the requested margin approaches b, the allowance falls to zero. This calculation tests the restoring slope only. A trim condition needs separate evidence.",
    "positive": "mbds",
    "hint": "Locate the farthest permitted center of mass first. Then balance the two mass moments about that position.",
    "errors": [
      {
        "expression": "m*(b-s)/d",
        "why": "This forms the center shift using the original mass alone. The package adds to the total mass as well as the first moment."
      },
      {
        "expression": "m*b/(d-b)",
        "why": "This takes the center all the way to the neutral point, exhausting the required positive margin."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 3.8,
          "b": 0.16,
          "d": 0.43,
          "s": 0.08
        },
        "result": 0.8685714285714284
      },
      {
        "values": {
          "m": 1.25,
          "b": 0.12,
          "d": 0.62,
          "s": 0.09
        },
        "result": 0.0635593220338983
      }
    ],
    "edition": "263b38c3eaa9"
  },
  {
    "course": "aero",
    "week": "14",
    "title": "Cancel zero drift in a reversed run order",
    "prompt": "A classroom tunnel balance records four equally spaced signed drag readings in the order A, B, B, A for two surface conditions. The first pair shares dynamic pressure p and the second pair shares q. Within each pair the support contribution is common. The additive force zero drifts linearly in time throughout. Assume a common reference area and the same change in drag coefficient from A to B at both pressures. What is that signed coefficient change?",
    "variables": [
      {
        "name": "a",
        "unit": "N",
        "meaning": "First gross reading for A, signed"
      },
      {
        "name": "b",
        "unit": "N",
        "meaning": "Second gross reading for B, signed"
      },
      {
        "name": "c",
        "unit": "N",
        "meaning": "Third gross reading for B, signed"
      },
      {
        "name": "d",
        "unit": "N",
        "meaning": "Fourth gross reading for A, signed"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Dynamic pressure of the first pair, positive"
      },
      {
        "name": "q",
        "unit": "Pa",
        "meaning": "Dynamic pressure of the second pair, positive and different from p"
      },
      {
        "name": "S",
        "unit": "m^2",
        "meaning": "Common reference area, positive"
      }
    ],
    "quantity": "Drag coefficient of B minus drag coefficient of A",
    "unit": "1",
    "expected": "(b-a+c-d)/(S*(p+q))",
    "derivation": [
      "Let z be the signed zero drift per time interval. In the first pair the B reading is later, so its force difference includes positive z.",
      "In the second pair B comes first. Keep B minus A as the subtraction order, which reverses the contribution from drift.",
      "Add the two differences in force units before normalizing. Both the support contributions and the affine zero disappear."
    ],
    "stepMath": [
      "b-a=pS\\Delta C_D+z",
      "c-d=qS\\Delta C_D-z",
      "\\Delta C_D=\\frac{(b-a)+(c-d)}{S(p+q)}"
    ],
    "check": "A constant added to every reading changes nothing. A jump during a configuration change or a change of the true coefficient difference with pressure would need separate evidence.",
    "positive": "pqS",
    "hint": "Express each B-minus-A pair in newtons. Which reading is later in each pair, and what happens to a constant zero drift per interval?",
    "errors": [
      {
        "expression": "((b-a)/p+(c-d)/q)/(2*S)",
        "why": "Dividing each pair by its own pressure first leaves different weights on the equal and opposite force drifts."
      },
      {
        "expression": "(b-a+d-c)/(S*(p+q))",
        "why": "This takes both differences in time order. The second pair has reversed surface order, so the two drift terms add."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1.2,
          "b": 1.31,
          "c": 1.42,
          "d": 1.35,
          "p": 180,
          "q": 210,
          "S": 0.08
        },
        "result": 0.0057692307692308
      },
      {
        "values": {
          "a": 0.93,
          "b": 0.875,
          "c": 1.12,
          "d": 1.245,
          "p": 140,
          "q": 255,
          "S": 0.13
        },
        "result": -0.0035053554040896
      }
    ],
    "edition": "560fa8d1c8ab"
  }
] satisfies Application[]
