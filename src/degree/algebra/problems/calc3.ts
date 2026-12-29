import type {Application} from '../check'

export default [
  {
    "course": "calc3",
    "week": "02",
    "title": "Where will the moving probe touch a rising face?",
    "prompt": "A point probe starts at (0, d, h) and travels straight at constant forward x speed v. For each meter of forward travel, y increases by b meters and z drops by c meters. At the same instant the face z = ax + qy starts translating upward at speed w without rotating. At what x coordinate does the probe first meet the face? Assume unobstructed motion and an effectively unbounded plane.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Face slope in x, positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Face slope in y, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Initial y coordinate, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Initial height, greater than q times d"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Lateral advance per unit x travel, positive"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Vertical drop per unit x travel, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Constant forward x speed, positive"
      },
      {
        "name": "w",
        "unit": "m/s",
        "meaning": "Upward speed of the face, positive"
      }
    ],
    "quantity": "Forward coordinate at contact",
    "unit": "m",
    "expected": "v*(h-q*d)/(v*(a+q*b+c)+w)",
    "derivation": [
      "In coordinates moving with the face, the probe follows the line (vt, d + bvt, h − cvt − wt). The plane is stationary there.",
      "Its normal (−a, −q, 1) dotted with the probe position starts at h − qd and falls at rate v(a + qb + c) + w. The first intersection occurs when the dot product reaches zero.",
      "Divide the positive initial value by the closing rate to find time. Multiply by the forward speed v to report the contact coordinate in either frame."
    ],
    "check": "With very little forward speed, contact still occurs after about (h − qd)/w seconds, but the probe covers almost no horizontal distance.",
    "positive": "aqdhbcvw",
    "hint": "Follow the probe from a frame attached to the face. What happens to the vertical component of the probe velocity?",
    "errors": [
      {
        "expression": "v*h/(v*(a+q*b+c)+w)",
        "why": "This uses the full starting height as the gap. At y = d the target is already above the plane z = 0."
      },
      {
        "expression": "(h-q*d)/(a+q*b+c)",
        "why": "This gives the intersection with the initial plane. The face continues rising while the probe travels."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.1,
          "q": 0.25,
          "d": 0.025,
          "h": 0.09,
          "b": 0.4,
          "c": 0.3,
          "v": 0.08,
          "w": 0.015
        },
        "result": 0.1218181818181818
      },
      {
        "values": {
          "a": 0.23,
          "q": 0.13,
          "d": 0.33,
          "h": 0.42,
          "b": 0.61,
          "c": 0.4,
          "v": 0.15,
          "w": 0.18
        },
        "result": 0.19750693971612635
      }
    ],
    "edition": "6adad2d4e26e"
  },
  {
    "course": "calc3",
    "week": "05",
    "title": "Following a temperature contour on a skew slide",
    "prompt": "At panel coordinates (X, Y) the temperature relative to a reference is aX + bY + cXY + dt, with t denoting time. The base of a slide moves along X at signed speed u. The slide is skewed so that Y motion at signed rate v adds gv to the base velocity along X. At (x, y), what rate v makes the moving sensor’s instantaneous temperature reading steady?",
    "variables": [
      {
        "name": "a",
        "unit": "K/m",
        "meaning": "Baseline X gradient, positive"
      },
      {
        "name": "b",
        "unit": "K/m",
        "meaning": "Baseline Y gradient, positive"
      },
      {
        "name": "c",
        "unit": "K/m^2",
        "meaning": "Coupling of the coordinates, positive"
      },
      {
        "name": "d",
        "unit": "K/s",
        "meaning": "Temperature rate at fixed coordinates, signed"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Present X coordinate, positive"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Present Y coordinate, positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Signed base velocity along X"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Additional X travel per unit Y travel, positive"
      }
    ],
    "quantity": "Required signed Y velocity",
    "unit": "m/s",
    "expected": "(-d-u*(a+c*y))/(b+c*x+g*(a+c*y))",
    "derivation": [
      "The local temperature gradient is (a + cy, b + cx). Even with the slide locked to its base, the sensor reads a change of d + u(a + cy) per second.",
      "The slide adds velocity v(g, 1). Its contribution is the dot product of this vector with the gradient, or v[g(a + cy) + b + cx].",
      "Set the two rates to sum to zero. The slide coefficient stays positive here, so one command works locally. The same command need not work farther along the path."
    ],
    "check": "If the moving base alone offsets the temperature drift, v is zero. Increasing g strengthens the slide’s effect on the reading, reducing the speed magnitude needed for a given correction.",
    "positive": "abcxyg",
    "hint": "Separate the base motion from the slide motion. What part of each velocity component changes when you adjust the slide?",
    "errors": [
      {
        "expression": "-u*(a+c*y)/(b+c*x+g*(a+c*y))",
        "why": "This follows a contour frozen at the present time. The field continues changing even at a fixed point."
      },
      {
        "expression": "(-d-u*(a+c*y))/(b+c*x)",
        "why": "This would work for a slide parallel to Y. Here the slide also moves the sensor along X."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 5,
          "b": 8,
          "c": 4,
          "d": 0.38,
          "x": 0.3,
          "y": 0.5,
          "u": 0.1,
          "g": 0.25
        },
        "result": -0.0986301369863027
      },
      {
        "values": {
          "a": 13,
          "b": 11,
          "c": 18,
          "d": -0.17,
          "x": 0.12,
          "y": 0.08,
          "u": -0.035,
          "g": 0.67
        },
        "result": 0.029577662164766125
      }
    ],
    "edition": "0d7db9bfd3b2"
  },
  {
    "course": "calc3",
    "week": "09",
    "title": "A pressure map stored on a square grid",
    "prompt": "A rectangular grid in parameters u and v, both running from 0 to 1, describes a tapered pad by x = Lu, y = [a + (b − a)u]v. At each grid point the pressure is p + qu, acting along the same normal. What total normal force acts on the pad? Assume the map covers it once.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Pad length, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Width at the inlet, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Width at the outlet, greater than a"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Pressure at the inlet, positive"
      },
      {
        "name": "q",
        "unit": "Pa",
        "meaning": "Pressure change from inlet to outlet, signed and greater than −p"
      }
    ],
    "quantity": "Total force magnitude",
    "unit": "N",
    "expected": "L*(p*(a+b)/2+q*(a+2*b)/6)",
    "derivation": [
      "The derivative matrix has first row (L, 0). Its lower right entry is the local width a + (b − a)u. Their product is the positive area factor.",
      "Multiply pressure by this factor and integrate over the unit square. Integration in v contributes one because the integrand is independent of v.",
      "The constant pressure contributes pL(a + b)/2. The term proportional to q contributes qL times the integral of au + (b − a)u², giving qL(a + 2b)/6."
    ],
    "check": "With equal end widths the force is area times the mean endpoint pressure. When both width and pressure increase downstream, the wider end gives higher pressures more weight.",
    "positive": "Labp",
    "hint": "Which physical width does a strip of the parameter grid represent at each u? Include that width before averaging pressure.",
    "errors": [
      {
        "expression": "L*(a+b)*(2*p+q)/4",
        "why": "This multiplies the mean width and the mean pressure. The same coordinate changes both, so a mixed term survives the integration."
      },
      {
        "expression": "L*(p*(a+b)/2+q*(2*a+b)/6)",
        "why": "This gives the inlet width more influence over the change in pressure. The pressure increment is zero at the inlet and largest in magnitude at the outlet."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.08,
          "a": 0.02,
          "b": 0.05,
          "p": 22000,
          "q": 4500
        },
        "result": 68.8
      },
      {
        "values": {
          "L": 1,
          "a": 0.18,
          "b": 0.45,
          "p": 330,
          "q": -180
        },
        "result": 71.55000000000001
      }
    ],
    "edition": "7c89aac61e32"
  },
  {
    "course": "calc3",
    "week": "12",
    "title": "Recovering a velocity coefficient from a stepped contour",
    "prompt": "A planar velocity field has components (ay, bx + cx²/L). A survey covers 0 ≤ x ≤ L and 0 ≤ y ≤ H except for a rectangular cutout at the lower right where x > rL and y < sH. The counterclockwise circulation around the six edges of the remaining region is G. What signed value of c fits this measurement?",
    "variables": [
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Signed shear coefficient of the horizontal velocity"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Signed linear coefficient of the vertical velocity"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Horizontal extent, positive"
      },
      {
        "name": "H",
        "unit": "m",
        "meaning": "Vertical extent, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Fraction of the bottom edge retained, strictly between zero and one"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Fraction of the right edge removed, strictly between zero and one"
      },
      {
        "name": "G",
        "unit": "m^2/s",
        "meaning": "Signed counterclockwise circulation"
      }
    ],
    "quantity": "Quadratic velocity coefficient",
    "unit": "1/s",
    "expected": "(G-L*H*(b-a)*(1-s+s*r))/(L*H*(1-s+s*r^2))",
    "derivation": [
      "For a counterclockwise path, Green’s theorem integrates the x derivative of vertical velocity minus the y derivative of horizontal velocity. This gives b − a + 2cx/L.",
      "The constant term acts over area LH[1 − s(1 − r)]. For the other term integrate 2x/L first. Removing the lower-right rectangle subtracts sLH(1 − r²) from the full integral LH.",
      "Subtract the constant contribution from G. Divide the remainder by LH(1 − s + sr²), strictly positive because some of the upper strip always remains."
    ],
    "check": "As r approaches one the cutout disappears and G/(LH) approaches b − a + c. Removing a right-hand strip reduces the contribution per unit area from the x-dependent term.",
    "positive": "LHrs",
    "hint": "Which part of the scalar curl is uniform? When integrating its other part over the cutout, keep both horizontal endpoints.",
    "errors": [
      {
        "expression": "(G-L*H*(a-b)*(1-s+s*r))/(L*H*(1-s+s*r^2))",
        "why": "Counterclockwise traversal gives the x derivative of the vertical velocity minus the y derivative of the horizontal velocity. The linear part contributes b − a."
      },
      {
        "expression": "G/(L*H)-(b-a)",
        "why": "This treats the boundary as a full rectangle. The missing corner lies at high x, so it removes a disproportionately large share of the quadratic term’s circulation."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1.5,
          "b": 3,
          "L": 0.4,
          "H": 0.2,
          "r": 0.4,
          "s": 0.25,
          "G": 0.032
        },
        "result": -1.107594936708861
      },
      {
        "values": {
          "a": -0.8,
          "b": 0.4,
          "L": 1.2,
          "H": 0.8,
          "r": 0.74,
          "s": 0.35,
          "G": -0.9
        },
        "result": -2.4098804743007864
      }
    ],
    "edition": "cbb2b657fc91"
  }
] satisfies Application[]
