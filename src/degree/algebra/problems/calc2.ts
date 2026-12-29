import type {Application} from '../check'

export default [
  {
    "course": "calc2",
    "week": "01",
    "title": "Drift over one oscillation",
    "prompt": "A carriage moves along a straight rail. Its velocity oscillates under a decaying envelope. From time zero to the end of the first cycle, the envelope falls to a fraction q of its starting value. Find the signed displacement over that cycle. Use q for the final envelope factor. Angles are in radians.",
    "variables": [
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Initial velocity, positive"
      },
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Decay rate, positive"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Angular frequency, positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Fraction of the envelope remaining after one cycle, between zero and one"
      }
    ],
    "quantity": "Signed displacement",
    "unit": "m",
    "expected": "v*a*(1-q)/(a^2+w^2)",
    "derivation": [
      "Separate the initial velocity from the time integral. Call the cosine integral I. Integration by parts will also bring in the matching sine integral J.",
      "Integrate the trigonometric factor in each product. The sine vanishes at both endpoints. The cosine returns to one, but its exponential multiplier has changed from one to q.",
      "Substitute the second relation into the first. Solve for I, then multiply by the initial velocity to recover a distance."
    ],
    "check": "At very weak decay q approaches one. A full cycle at constant amplitude has zero signed displacement.",
    "positive": "vawq",
    "hint": "Integrate the sine and cosine products over the same full cycle. Which endpoint terms survive the phase reset?",
    "errors": [
      {
        "expression": "v*a/(a^2+w^2)",
        "why": "This is the displacement accumulated over the entire decaying motion. At the end of the first turn the envelope still has fraction q of its starting value."
      },
      {
        "expression": "v*w*(1-q)/(a^2+w^2)",
        "why": "This corresponds to a sine carrier. The given motion starts at velocity v, so the cosine boundary term survives the two integrations."
      }
    ],
    "samples": [
      {
        "values": {
          "v": 0.1,
          "a": 0.2,
          "w": 3,
          "q": 0.6577837688198456
        },
        "result": 0.0007571155557083065
      },
      {
        "values": {
          "v": 12,
          "a": 2,
          "w": 2.5,
          "q": 0.0065614199363060715
        },
        "result": 2.3261000899052346
      }
    ],
    "edition": "a21e5014f59b",
    "givenMath": [
      "V(t)=v e^{-at}\\cos(wt)",
      "T=\\frac{2\\pi}{w},\\qquad q=e^{-aT}"
    ],
    "stepMath": [
      "\\begin{aligned} I&=\\int_0^T e^{-at}\\cos(wt)\\,dt\\\\[3pt] J&=\\int_0^T e^{-at}\\sin(wt)\\,dt\\end{aligned}",
      "I=\\frac{aJ}{w},\\qquad J=\\frac{1-q-aI}{w}",
      "(w^2+a^2)I=a(1-q)"
    ]
  },
  {
    "course": "calc2",
    "week": "02",
    "title": "Mean load on a changing contact patch",
    "prompt": "A flat contact patch turns at constant angular speed. At each angle the pressure difference is uniform across the patch, and its force acts along a fixed normal. The area and pressure both change as the patch turns. Find the mean normal force over a full revolution.",
    "variables": [
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Mean pressure difference, positive"
      },
      {
        "name": "q",
        "unit": "Pa",
        "meaning": "Ripple amplitude, strictly between zero and p"
      },
      {
        "name": "a",
        "unit": "m^2",
        "meaning": "Minimum area, positive"
      },
      {
        "name": "b",
        "unit": "m^2",
        "meaning": "Area increase at a quarter turn, positive"
      }
    ],
    "quantity": "Mean force",
    "unit": "N",
    "expected": "p*(a+b/2)-q*b/4",
    "derivation": [
      "Compute the force at each angle before averaging. At constant angular speed, equal angles represent equal times.",
      "Write both functions in terms of the same cosine. Its mean over a turn is zero. The mean of its square is one half.",
      "The area reaches its maximum as the pressure falls to its minimum. The product of their varying parts therefore lowers the mean force."
    ],
    "check": "The mean falls below the product of the separate means and returns to it if the area becomes constant.",
    "positive": "pqab",
    "hint": "Write the instantaneous force first. Which term in the area varies at the same frequency as the pressure ripple?",
    "errors": [
      {
        "expression": "p*(a+b/2)",
        "why": "This multiplies two separate means. The pressure is lowest when the area is largest, so the pressure ripple contributes a negative correction."
      },
      {
        "expression": "p*(a+b/2)+q*b/4",
        "why": "The double-angle term in sin²θ has a minus sign. Check the area at θ = 0, where the pressure reaches its peak."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 5000,
          "q": 600,
          "a": 0.01,
          "b": 0.04
        },
        "result": 144
      },
      {
        "values": {
          "p": 100,
          "q": 35,
          "a": 0.5,
          "b": 0.1
        },
        "result": 54.12500000000001
      }
    ],
    "edition": "283d342ab94a",
    "givenMath": [
      "P(\\theta)=p+q\\cos(2\\theta)",
      "A(\\theta)=a+b\\sin^2\\theta"
    ],
    "stepMath": [
      "\\bar F=\\frac{1}{2\\pi}\\int_0^{2\\pi}P(\\theta)A(\\theta)\\,d\\theta",
      "A=a+\\frac b2-\\frac b2\\cos(2\\theta)",
      "-\\frac{qb}{2}\\left\\langle\\cos^2(2\\theta)\\right\\rangle=-\\frac{qb}{4}"
    ]
  },
  {
    "course": "calc2",
    "week": "03",
    "title": "Unequally trimmed loading strip",
    "prompt": "A single support holds a rigid strip at rest. The drawing gives the normal load per unit length and the endpoints below. Find the total normal force the strip transmits to its support, positive in the direction of the applied load. Ignore the weight of the strip.",
    "variables": [
      {
        "name": "q",
        "unit": "N/m",
        "meaning": "Force per length at x = 0, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Profile length scale, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Gradient parameter between zero and one"
      }
    ],
    "quantity": "Normal force magnitude",
    "unit": "N",
    "expected": "q*h*(7+b)/5",
    "derivation": [
      "Integrate the load over the strip. Set x = h tan θ and choose angles between −π/2 and π/2 so the secant is positive.",
      "Both endpoint triangles have a hypotenuse of five in proportion to their legs. Keep the sign of the first sine.",
      "Evaluate the antiderivative at the upper limit and subtract its value at the lower limit. The unequal lengths leave a contribution from the odd part of the load."
    ],
    "check": "The right end reaches farther than the left. Increasing the positive gradient should increase the total.",
    "positive": "qh",
    "hint": "Choose a tangent substitution with positive cosine. Work out the two endpoint triangles separately.",
    "errors": [
      {
        "expression": "7*q*h/5",
        "why": "The part proportional to x would cancel between opposite cuts at equal distances. This interval extends farther to the right."
      },
      {
        "expression": "q*(7+b)/5",
        "why": "This still has units of force per length. Transforming dx supplies one length scale as well as the angular factor."
      }
    ],
    "samples": [
      {
        "values": {
          "q": 23,
          "h": 2,
          "b": 0.6
        },
        "result": 69.91999999999999
      },
      {
        "values": {
          "q": 765,
          "h": 0.9,
          "b": 0.98
        },
        "result": 1098.846
      }
    ],
    "edition": "6fe99a027e0a",
    "givenMath": [
      "w(x)=q\\frac{1+b\\,x/h}{[1+(x/h)^2]^{3/2}}",
      "-\\frac{3h}{4}\\le x\\le \\frac{4h}{3}"
    ],
    "stepMath": [
      "w(x)\\,dx=qh(\\cos\\theta+b\\sin\\theta)\\,d\\theta",
      "\\begin{aligned}(\\sin\\theta_1,\\cos\\theta_1)&=(-3/5,4/5)\\\\(\\sin\\theta_2,\\cos\\theta_2)&=(4/5,3/5)\\end{aligned}",
      "F=qh[\\sin\\theta-b\\cos\\theta]_{\\theta_1}^{\\theta_2}"
    ]
  },
  {
    "course": "calc2",
    "week": "04",
    "title": "Identify a term in accumulated heating",
    "prompt": "A heater draws power P from time zero. Its energy meter reports the accumulated energy E in the form below, using dimensionless time x. Find the coefficient A, including its sign.",
    "variables": [
      {
        "name": "p",
        "unit": "W",
        "meaning": "Positive power scale"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive time scale"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive shift"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Second shift strictly greater than a"
      }
    ],
    "quantity": "Energy coefficient A",
    "unit": "J",
    "expected": "p*T*b/(b-a)^2",
    "derivation": [
      "Differentiate the energy with respect to x. The change of variable contributes a factor of T.",
      "Clear the denominators. The resulting polynomial identity holds even at x = −b, although the original power law only describes nonnegative times. At this point both terms containing x + b vanish.",
      "The original numerator is linear. Its quadratic coefficient is zero, so the two logarithmic coefficients must cancel. The shifts are distinct, which makes the division valid."
    ],
    "check": "The logarithmic coefficients cancel at large x as required for a power law that decays like x⁻².",
    "positive": "pTab",
    "hint": "Differentiate the proposed energy with respect to x, then clear the denominators. Which value of x isolates the other logarithm?",
    "errors": [
      {
        "expression": "-p*T*b/(b-a)^2",
        "why": "This is the coefficient of the logarithm involving b. The highest powers of x in the cleared identity must cancel, so the two logarithms have opposite coefficients."
      },
      {
        "expression": "p*b/(b-a)^2",
        "why": "The coefficient has units of power here. Differentiation of accumulated energy with respect to x = t/T brings in the time scale T."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 5,
          "T": 2,
          "a": 0.25,
          "b": 0.9
        },
        "result": 21.301775147928993
      },
      {
        "values": {
          "p": 70,
          "T": 0.25,
          "a": 1,
          "b": 2
        },
        "result": 35
      }
    ],
    "edition": "6c9374a2176c",
    "givenMath": [
      "x=t/T,\\qquad P=\\frac{p\\,x}{(x+a)^2(x+b)}",
      "\\begin{aligned}E={}&A\\ln\\frac{x+a}{a}\\\\&+B\\left(\\frac{1}{x+a}-\\frac{1}{a}\\right)\\\\&+C\\ln\\frac{x+b}{b}\\end{aligned}"
    ],
    "stepMath": [
      "TP=\\frac{A}{x+a}-\\frac{B}{(x+a)^2}+\\frac{C}{x+b}",
      "-pTb=C(a-b)^2",
      "A+C=0"
    ]
  },
  {
    "course": "calc2",
    "week": "05",
    "title": "Allowance for an unobserved drift",
    "prompt": "A platform’s signed velocity is sampled at the endpoints of n equal time intervals from zero to T. Its continuous second derivative has magnitude at most k, and each reading can err by as much as d. Beyond T the speed obeys the bound below. Estimate displacement by the composite trapezoidal rule on the recorded interval and assume zero motion afterward. Find the sum of the standard quadrature bound, the worst possible sample error and the omitted tail bound.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive duration"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Positive integer number of panels"
      },
      {
        "name": "k",
        "unit": "m/s^3",
        "meaning": "Positive bound on the second derivative of signed velocity"
      },
      {
        "name": "d",
        "unit": "m/s",
        "meaning": "Nonnegative sample error limit"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Positive speed scale of the tail"
      }
    ],
    "quantity": "Combined absolute error ceiling",
    "unit": "m",
    "expected": "k*T^3/(12*n^2)+d*T+v*T/3",
    "derivation": [
      "Each panel has width T/n. Apply the composite trapezoidal error estimate across the full duration.",
      "The endpoint weights are half the interior weight. They are all nonnegative, so a common error in the same direction is the worst case.",
      "Integrate the speed envelope to a finite cutoff B, then let B tend to infinity. Add the three bounds because the errors could reinforce one another."
    ],
    "check": "Refining the same interval changes the quadrature term alone. Neither a common velocity offset nor a missed tail is removed by finer spacing.",
    "positive": "Tnkv",
    "hint": "Separate the curve between samples, a possible offset of every reading and the missing late-time motion. Bound each in meters.",
    "errors": [
      {
        "expression": "k*T^3/(24*n^2)+d*T+v*T/3",
        "why": "The factor 1/24 belongs to the midpoint estimate. This calculation uses two endpoint samples for each panel."
      },
      {
        "expression": "k*T^3/(12*n^2)+d*T+v*T/4",
        "why": "The tail decays with the fourth inverse power of time. Its antiderivative has an inverse cube, so the fourth power in the envelope does not supply the divisor in the bound."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 5,
          "n": 7,
          "k": 1,
          "d": 0.3,
          "v": 2
        },
        "result": 5.045918367346939
      },
      {
        "values": {
          "T": 20,
          "n": 1,
          "k": 0.03,
          "d": 0.35,
          "v": 0.9
        },
        "result": 33
      }
    ],
    "edition": "2fc1f2a1b965",
    "givenMath": [
      "|V(t)|\\le v\\left(\\frac{T}{t}\\right)^4,\\qquad t>T"
    ],
    "stepMath": [
      "|E_{\\rm quad}|\\le\\frac{kT}{12}\\left(\\frac{T}{n}\\right)^2",
      "\\frac Tn\\left(\\frac12+n-1+\\frac12\\right)d=Td",
      "\\int_T^B v\\left(\\frac{T}{t}\\right)^4dt=\\frac{vT}{3}\\left[1-\\left(\\frac TB\\right)^3\\right]"
    ]
  },
  {
    "course": "calc2",
    "week": "06",
    "title": "Coat a sector of a curved reflector",
    "prompt": "A reflector is made by sweeping a curved profile about the x axis through an angle f. The radius increases from the inner rim to the outer rim. The profile factor z equals u at the inner rim and v at the outer rim. Find the mass of a coating with constant mass per area s on this swept face alone. Ignore thickness and the edge faces.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive length scale"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Swept angle in radians, 0 < f ≤ 2π"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Inner rim factor greater than one"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Outer rim factor greater than u"
      },
      {
        "name": "s",
        "unit": "kg/m^2",
        "meaning": "Mass per area, positive"
      }
    ],
    "quantity": "Coating mass",
    "unit": "kg",
    "expected": "s*f*a^2*(v^3-u^3)/3",
    "derivation": [
      "A narrow strip has meridian length z dr and sweeps an arc of length f r. Multiply those lengths to find its area.",
      "Use the rim factor as the integration variable. Differentiating its square gives r dr = a²z dz. One power of z comes from the meridian and the other from changing variables.",
      "Integrate the square and evaluate at the two rims."
    ],
    "check": "Doubling the swept angle doubles the mass. As the rims approach each other the coated area approaches zero.",
    "positive": "afuvs",
    "hint": "Multiply the circumferential arc by the length element along the profile. Can the factor reported at the rims serve as the integration variable?",
    "errors": [
      {
        "expression": "s*f*a^2*(v^2-u^2)/2",
        "why": "This coats the projection onto a flat annular sector. Along the curved surface a radial advance dr covers a longer meridian segment."
      },
      {
        "expression": "2*s*f*a^2*(v^3-u^3)/3",
        "why": "This gives twice the mass of one swept face. An arc through angle f has length fr at radius r. Only one such strip is coated."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1,
          "f": 3.141592653589793,
          "u": 1.2,
          "v": 2.7,
          "s": 0.6
        },
        "result": 11.281459219040949
      },
      {
        "values": {
          "a": 0.8,
          "f": 6.283185307179586,
          "u": 1.01,
          "v": 1.1,
          "s": 8
        },
        "result": 3.224486466020004
      }
    ],
    "edition": "5ae5464d7fb4",
    "givenMath": [
      "x=\\frac{r^2}{2a},\\qquad z=\\sqrt{1+(r/a)^2}"
    ],
    "stepMath": [
      "dA=frz\\,dr",
      "m=sfa^2\\int_u^v z^2\\,dz",
      "\\int_u^v z^2\\,dz=\\frac{v^3-u^3}{3}"
    ]
  },
  {
    "course": "calc2",
    "week": "07",
    "title": "A pressure load with no resultant",
    "prompt": "A vertical triangular test window has horizontal top width b at a liquid free surface and a tip at depth h. The liquid is still. Its density is r. On the opposite side a uniform gas pressure is adjusted until the total normal force is zero. What signed pressure moment remains about the horizontal top edge? A positive moment is produced by positive liquid-side force below the top. Ignore all loads except the two pressures.",
    "variables": [
      {
        "name": "b",
        "unit": "m",
        "meaning": "Positive top width"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Positive height"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Positive liquid density"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Positive gravitational acceleration"
      }
    ],
    "quantity": "Signed pressure moment",
    "unit": "N*m",
    "expected": "r*g*b*h^3/36",
    "derivation": [
      "Measure depth z downward. Let p be the gas pressure above the liquid’s free-surface pressure. The strip width decreases linearly from b to zero.",
      "Set the integral of the force to zero to determine the pressure offset. The resultant force vanishes, so dividing the moment by that force cannot locate a center of pressure.",
      "Multiply each strip force by its own depth and integrate. The positive contributions act farther from the edge than the negative contributions."
    ],
    "check": "The positive load acts deeper than the equal negative load. Moving the horizontal reference axis changes the moment by an offset times the zero resultant.",
    "positive": "bhrg",
    "hint": "Choose the uniform pressure offset from the force balance. What additional factor does each strip need in the moment integral?",
    "errors": [
      {
        "expression": "r*g*b*h^3/12",
        "why": "This keeps just the pressure that grows with depth. The balancing uniform gas pressure also acts below the top edge and contributes an opposing moment."
      },
      {
        "expression": "-r*g*b*h^3/36",
        "why": "Compare where each pressure wins. The deeper strips have a liquid-side excess and the larger moment arm, which sets the sign under the stated convention."
      }
    ],
    "samples": [
      {
        "values": {
          "b": 0.4,
          "h": 0.8,
          "r": 980,
          "g": 9.8
        },
        "result": 54.63608888888891
      },
      {
        "values": {
          "b": 1,
          "h": 3,
          "r": 100,
          "g": 5
        },
        "result": 375
      }
    ],
    "edition": "d4ed674e590d",
    "stepMath": [
      "dF=(rgz-p)b(1-z/h)\\,dz",
      "\\frac{rgh^2}{6}=\\frac{ph}{2}\\quad\\Rightarrow\\quad p=\\frac{rgh}{3}",
      "M=\\int_0^h z\\,dF=b\\left(\\frac{rgh^3}{12}-\\frac{ph^2}{6}\\right)"
    ]
  },
  {
    "course": "calc2",
    "week": "08",
    "title": "Recover a path derivative from telemetry",
    "prompt": "A marker travels in a fixed plane with x positive to the right and y positive upward. Its velocity and acceleration at one instant are given below. Find the signed change in tangent slope per unit increase in x at this instant. Assume the path is twice differentiable.",
    "variables": [
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Positive horizontal speed"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Positive downward speed"
      },
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Positive leftward acceleration magnitude"
      },
      {
        "name": "b",
        "unit": "m/s^2",
        "meaning": "Positive upward acceleration magnitude"
      }
    ],
    "quantity": "Spatial second derivative of y",
    "unit": "1/m",
    "expected": "(v*b-u*a)/v^3",
    "derivation": [
      "The instantaneous slope is a ratio of velocities. Differentiate that ratio before substituting the readings.",
      "Apply the quotient rule with respect to time. Both the vertical velocity and the horizontal acceleration are negative, so their product is positive.",
      "Convert the change per second to a change per horizontal distance. The positive horizontal speed makes the conversion possible."
    ],
    "check": "When acceleration points directly against velocity, vb = ua. The marker slows without an instantaneous change of path slope.",
    "positive": "vuab",
    "hint": "Express the tangent slope as a ratio of velocities. Convert a derivative along time into one along x only after applying the quotient rule.",
    "errors": [
      {
        "expression": "(v*b-u*a)/v^2",
        "why": "This differentiates the slope with respect to time. The requested rate is per meter of horizontal travel."
      },
      {
        "expression": "(v*b+u*a)/v^3",
        "why": "The downward velocity and leftward acceleration are both negative. Their product is positive, and the quotient rule subtracts that product."
      }
    ],
    "samples": [
      {
        "values": {
          "v": 3,
          "u": 2,
          "a": 1,
          "b": 4
        },
        "result": 0.37037037037037035
      },
      {
        "values": {
          "v": 1.5,
          "u": 3,
          "a": 0.8,
          "b": 0.4
        },
        "result": -0.5333333333333334
      }
    ],
    "edition": "b07b82bf41e9",
    "givenMath": [
      "(\\dot x,\\dot y)=(v,-u)",
      "(\\ddot x,\\ddot y)=(-a,b)"
    ],
    "stepMath": [
      "\\frac{dy}{dx}=\\frac{\\dot y}{\\dot x}",
      "\\frac{d}{dt}\\frac{\\dot y}{\\dot x}=\\frac{\\dot x\\ddot y-\\dot y\\ddot x}{\\dot x^2}",
      "\\frac{d}{dx}=\\frac{1}{v}\\frac{d}{dt}\\quad\\text{at this instant}"
    ]
  },
  {
    "course": "calc2",
    "week": "09",
    "title": "Recover the directrix from a radial scan",
    "prompt": "A head at one focus of an ellipse measures distances a along the positive x ray and b along the negative x ray. This focus is the origin, the major axis is horizontal and the associated directrix is the vertical line x = d to the right of the ellipse. Starting from the focus-to-directrix definition, find d.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive distance to the nearer vertex"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Distance to the farther vertex, strictly greater than a"
      }
    ],
    "quantity": "Positive directrix coordinate",
    "unit": "m",
    "expected": "2*a*b/(b-a)",
    "derivation": [
      "At either vertex the eccentricity is the distance to the focus divided by the distance to the directrix. The directrix lies to the right of both vertices.",
      "Cross multiply and collect the terms in d. The two products ab have opposite signs before you move them to the same side.",
      "Since b exceeds a, divide by their difference. The line must still lie to the right of the nearer vertex."
    ],
    "check": "The implied eccentricity is (b − a)/(a + b), strictly between zero and one. The directrix recedes without bound in the circular limit.",
    "positive": "ab",
    "hint": "At each vertex, divide the distance to the focus by the perpendicular distance to the line. Both ratios must give the same eccentricity.",
    "errors": [
      {
        "expression": "2*a*b/(a+b)",
        "why": "This places the directrix too close. From the far vertex on the negative x ray, its distance to the line is d + b."
      },
      {
        "expression": "(a+b)^2/(2*(b-a))",
        "why": "This is the center-to-directrix distance. The origin of the scan is the right focus, displaced toward the directrix by half the difference of the radii."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.01,
          "b": 0.03
        },
        "result": 0.030000000000000002
      },
      {
        "values": {
          "a": 4,
          "b": 5
        },
        "result": 40
      }
    ],
    "edition": "d9e39ac0966e",
    "stepMath": [
      "\\frac{a}{d-a}=\\frac{b}{d+b}",
      "ad+ab=bd-ab",
      null
    ]
  },
  {
    "course": "calc2",
    "week": "10",
    "title": "Two services per cycle",
    "prompt": "A tank alternates two service steps. First keep fraction r of its liquid, discard the rest, then add volume a. Next keep fraction s of the new volume, discard the rest, then add b. Repeat in this order, with no spillage or evaporation and enough capacity. From any finite nonnegative start, what limiting volume is observed just after the second step of each full cycle?",
    "variables": [
      {
        "name": "r",
        "unit": "1",
        "meaning": "First retained fraction strictly between zero and one"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Second retained fraction strictly between zero and one"
      },
      {
        "name": "a",
        "unit": "m^3",
        "meaning": "First addition, positive"
      },
      {
        "name": "b",
        "unit": "m^3",
        "meaning": "Second addition, positive"
      }
    ],
    "quantity": "End-of-cycle limiting volume",
    "unit": "m^3",
    "expected": "(s*a+b)/(1-r*s)",
    "derivation": [
      "Let X be the volume at the end of a full cycle. Follow the first addition through the next removal before adding b.",
      "For a limiting value L, the same phase one cycle later must have the same volume.",
      "Subtract the fixed-point equation from the recurrence. The deviation shrinks on every cycle because the product of the retention fractions is less than one. This proves convergence at the specified phase."
    ],
    "check": "As s tends to zero the first addition is nearly discarded and the end-of-cycle volume approaches b.",
    "positive": "rsab",
    "hint": "Write the map from one observed volume to the next. Track the first addition through the second withdrawal.",
    "errors": [
      {
        "expression": "(a+r*b)/(1-r*s)",
        "why": "This is the limiting volume just after the first service. The observation follows the second addition."
      },
      {
        "expression": "(a+b)/(1-r*s)",
        "why": "The liquid added in the first step goes through the second withdrawal before the observation. Only a fraction of the first addition remains."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 0.25,
          "s": 0.4,
          "a": 5,
          "b": 1
        },
        "result": 3.333333333333333
      },
      {
        "values": {
          "r": 0.95,
          "s": 0.94,
          "a": 2,
          "b": 3
        },
        "result": 45.607476635513976
      }
    ],
    "edition": "f4c0da7d32e2",
    "stepMath": [
      "X_{j+1}=s(rX_j+a)+b",
      "(1-rs)L=sa+b",
      "X_{j+1}-L=rs(X_j-L)"
    ]
  },
  {
    "course": "calc2",
    "week": "11",
    "title": "An increasing ratio in a positive tail",
    "prompt": "In a reflection experiment, the first unrecorded energy is u. Subsequent energies obey the ratio below, starting at some positive integer k. Use the smallest constant that bounds every subsequent ratio from above to estimate all the missing energy by a geometric series. Take u as the lower estimate. What is half the width of the resulting bracket?",
    "variables": [
      {
        "name": "u",
        "unit": "J",
        "meaning": "Positive first missing contribution"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive factor strictly less than one"
      }
    ],
    "quantity": "Half-width of the energy bracket",
    "unit": "J",
    "expected": "u*r/(2*(1-r))",
    "derivation": [
      "The fraction increases to one from below. The ratio therefore approaches r, and any smaller proposed bound eventually fails.",
      "The ceiling starts with the full first missing energy. All subsequent contributions are positive.",
      "Subtract the lower endpoint from the upper endpoint before halving."
    ],
    "check": "For very small r little follows the first unseen contribution. The bracket collapses toward u.",
    "positive": "ur",
    "hint": "Compare the ratio at neighboring indices and take its limit. Which constant bounds every one of these ratios?",
    "errors": [
      {
        "expression": "u/(2*(1-r))",
        "why": "This takes zero for the lower estimate. The first missing contribution is already known and belongs at the lower end."
      },
      {
        "expression": "u*r/(2*(2-r))",
        "why": "This uses the ratio at k = 1 forever. Later ratios grow, so the resulting geometric sum cannot bound all the missing energy from above."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 8,
          "r": 0.8
        },
        "result": 16.000000000000004
      },
      {
        "values": {
          "u": 0.4,
          "r": 0.95
        },
        "result": 3.7999999999999967
      }
    ],
    "edition": "1896be3ceea2",
    "givenMath": [
      "\\frac{E_{k+1}}{E_k}=r\\frac{k}{k+1}"
    ],
    "stepMath": [
      "\\frac{k}{k+1}=1-\\frac{1}{k+1}",
      "u\\le E_{\\rm missing}\\le u\\sum_{j=0}^\\infty r^j=\\frac{u}{1-r}",
      null
    ]
  },
  {
    "course": "calc2",
    "week": "12",
    "title": "A signed correction with two uncertainties",
    "prompt": "A force estimate gives a partial sum p with absolute error at most a. The next exact correction is negative. Its measured magnitude b has absolute error at most d. Starting with that correction, the exact terms alternate and their magnitudes decrease to zero. Use the standard alternating-series bracket enlarged to cover both stated errors. Return its midpoint, with no rounding.",
    "variables": [
      {
        "name": "p",
        "unit": "N",
        "meaning": "Reported partial sum, signed"
      },
      {
        "name": "a",
        "unit": "N",
        "meaning": "Nonnegative absolute error bound on p"
      },
      {
        "name": "b",
        "unit": "N",
        "meaning": "Measured correction magnitude, positive"
      },
      {
        "name": "d",
        "unit": "N",
        "meaning": "Correction magnitude error limit, 0 ≤ d < b"
      }
    ],
    "quantity": "Midpoint estimate of total force",
    "unit": "N",
    "expected": "p-(b+d)/2",
    "derivation": [
      "The true partial sum lies within a of p. The next correction is negative. By the alternating-series estimate the entire tail lies between that correction and zero.",
      "Combine the two worst cases at each end. The uncertainty a shifts the endpoints by equal amounts in opposite directions.",
      "Average the endpoints for the midpoint. Although a cancels there, it remains in the guaranteed half-width."
    ],
    "check": "With d = 0 the midpoint lies half a nominal correction below p. The uncertainty in the partial sum still affects precision.",
    "positive": "b",
    "hint": "Write the lowest and highest possible endpoints separately. A measurement uncertainty can change the width without moving the midpoint.",
    "errors": [
      {
        "expression": "p-b/2",
        "why": "This treats the measured correction magnitude as exact. The most negative allowed correction has magnitude b + d."
      },
      {
        "expression": "p-a-(b+d)/2",
        "why": "This moves both endpoints down by the uncertainty in p. A symmetric reading error extends the upper endpoint upward and the lower endpoint downward."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 15,
          "a": 0.1,
          "b": 0.7,
          "d": 0.05
        },
        "result": 14.625
      },
      {
        "values": {
          "p": -3,
          "a": 0.2,
          "b": 0.8,
          "d": 0.3
        },
        "result": -3.55
      }
    ],
    "edition": "f777a3945cc8",
    "stepMath": [
      "-(b+d)\\le R\\le 0",
      "p-a-b-d\\le F\\le p+a",
      "H=a+\\frac{b+d}{2}"
    ]
  },
  {
    "course": "calc2",
    "week": "13",
    "title": "Two opposed gain changes",
    "prompt": "An instrument reports the force below when its tip moves a signed distance x. Expand the force about zero in ordinary powers of x. Within the stated interval, what coefficient multiplies the cubic term?",
    "variables": [
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive force at zero displacement"
      },
      {
        "name": "a",
        "unit": "1/m",
        "meaning": "Positive inverse length"
      },
      {
        "name": "b",
        "unit": "1/m",
        "meaning": "Second inverse length, strictly between zero and a"
      }
    ],
    "quantity": "Cubic coefficient of force",
    "unit": "N/m^3",
    "expected": "F*(a-b)*(a^2+b^2)",
    "derivation": [
      "The geometric ratios are ax and −bx. Both magnitudes are below one since b is smaller than a. Absolute convergence allows the series to be multiplied.",
      "Exactly four pairs of exponents add to three. Retain the sign of each power from the second series.",
      "Factor the first two terms and the last two terms separately. Both pairs share the factor a − b."
    ],
    "check": "Equal opposing rates in the limiting case give an even force law and zero cubic coefficient. The coefficient has units of force per length cubed.",
    "positive": "Fab",
    "hint": "Expand the two geometric factors separately. Which pairs of nonnegative powers add to three?",
    "errors": [
      {
        "expression": "F*(a^3-b^3)",
        "why": "This pairs the cubic of either factor with the constant of the other. The linear and quadratic terms can also combine to produce a cubic."
      },
      {
        "expression": "6*F*(a-b)*(a^2+b^2)",
        "why": "This is the third derivative at zero. The coefficient of the ordinary power x³ is that derivative divided by 3!."
      }
    ],
    "samples": [
      {
        "values": {
          "F": 10,
          "a": 1.8,
          "b": 0.9
        },
        "result": 36.45
      },
      {
        "values": {
          "F": 6,
          "a": 0.1,
          "b": 0.03
        },
        "result": 0.004578000000000001
      }
    ],
    "edition": "e2eb2a47e0d8",
    "givenMath": [
      "P(x)=\\frac{F}{(1-ax)(1+bx)},\\quad |x|<1/a"
    ],
    "stepMath": [
      "\\frac{P(x)}F=\\sum_{j=0}^{\\infty}(ax)^j\\sum_{k=0}^{\\infty}(-bx)^k",
      "F(a^3-a^2b+ab^2-b^3)",
      null
    ]
  },
  {
    "course": "calc2",
    "week": "14",
    "title": "An exposure with a triangular time weight",
    "prompt": "A recorder averages a force trace with a triangular weight over a symmetric interval. Its model substitutes the cubic Taylor polynomial about zero for the trace F. The fourth derivative is continuous and satisfies the given bound throughout the interval. Find the sharp upper bound on the absolute error in the reported force using the Taylor remainder. Assume exact arithmetic and inputs.",
    "variables": [
      {
        "name": "h",
        "unit": "s",
        "meaning": "Positive half-duration"
      },
      {
        "name": "M",
        "unit": "N/s^4",
        "meaning": "Positive bound on the fourth time derivative"
      }
    ],
    "quantity": "Maximum guaranteed absolute error",
    "unit": "N",
    "expected": "M*h^4/360",
    "derivation": [
      "The cubic Taylor remainder uses the fourth derivative at an intermediate point. The weight is nonnegative, so integrating the magnitude bound preserves the inequality.",
      "The bound times the weight is even. Integrate on the positive half and double the result.",
      "To check sharpness, choose a trace whose fourth derivative attains its positive bound everywhere. Its cubic Taylor polynomial vanishes, and the weighted error attains the estimate."
    ],
    "check": "Halving both sides of the time window divides the error ceiling by sixteen. The odd polynomial terms cancel on this symmetric interval.",
    "positive": "hM",
    "hint": "Keep the time dependence of the Taylor bound inside the weighted integral. A quartic trace can test whether the bound is attainable.",
    "errors": [
      {
        "expression": "M*h^4/24",
        "why": "This is a valid ceiling at the edge of the window. The recorder assigns the smallest weight there, so the bound for the weighted report can be sharper."
      },
      {
        "expression": "M*h^4/120",
        "why": "This averages the pointwise bound with equal time weights. The specified recorder weights times near the center more heavily."
      }
    ],
    "samples": [
      {
        "values": {
          "h": 1,
          "M": 360
        },
        "result": 1
      },
      {
        "values": {
          "h": 2,
          "M": 4
        },
        "result": 0.17777777777777778
      }
    ],
    "edition": "228ef7a38d9c",
    "givenMath": [
      "\\bar F=\\int_{-h}^h F(t)\\frac{h-|t|}{h^2}\\,dt",
      "|F^{(4)}(t)|\\le M,\\qquad |t|\\le h"
    ],
    "stepMath": [
      "|R_3(t)|\\le \\frac{M |t|^4}{24}",
      "\\begin{aligned}|\\bar R_3|&\\le\\frac{2M}{24h^2}\\int_0^h(h-t)t^4\\,dt\\\\[3pt]\\int_0^h(h-t)t^4\\,dt&=\\frac{h^6}{30}\\end{aligned}",
      "F(t)=Mt^4/24"
    ]
  }
] satisfies Application[]
