import type {Application} from '../check'

export default [
  {
    "course": "calc3",
    "week": "01",
    "title": "How far should the trim screw move?",
    "prompt": "A camera has drifted by (x, y, z). Only its component along (3, 4, 0) spoils the registration. The trim screw moves the camera parallel to (2, −1, 2). Find the signed travel along the screw that removes the offending component. Positive travel follows the stated screw direction. Other components are free to change.",
    "variables": [
      {
        "name": "x",
        "unit": "m",
        "meaning": "Drift along the first axis"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Drift along the second axis"
      }
    ],
    "quantity": "Signed travel",
    "unit": "m",
    "expected": "-3*(3*x+4*y)/2",
    "derivation": [
      "The screw direction has length three. One meter of travel adds two thirds of a meter to the first coordinate and subtracts one third from the second.",
      "A vector has zero projection on the registration axis exactly when their dot product vanishes. There is no need to normalize that axis.",
      "Solve for signed travel. The screw changes registration by only two fifteenths of its travel, so a small error may take a large adjustment."
    ],
    "stepMath": [
      "\\hat{\\mathbf s}=(2,-1,2)/3",
      "3(x+2d/3)+4(y-d/3)=0",
      "d=-\\frac{3}{2}(3x+4y)"
    ],
    "check": "A drift of four units to the right and three down is already perpendicular to the registration axis. The trim should stay put.",
    "positive": "",
    "hint": "Travel is measured along the screw. How long is the vector used to specify its direction?",
    "errors": [
      {
        "expression": "-(3*x+4*y)/2",
        "why": "That coefficient multiplies the entire direction vector. Its length is three, so the physical travel is three times the coefficient."
      },
      {
        "expression": "-3*(3*x+4*y)/10",
        "why": "The second component of the screw motion is negative. Its contribution offsets part of the correction from the first component."
      }
    ],
    "samples": [
      {
        "values": {
          "x": 0.002,
          "y": -0.001
        },
        "result": -0.003000000000000001
      },
      {
        "values": {
          "x": -0.0007,
          "y": 0.0001
        },
        "result": 0.00255
      }
    ],
    "edition": "0f588392b4ce"
  },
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
    "week": "03",
    "title": "What load comes from turning alone?",
    "prompt": "The center of a guide roller follows y = kx². At x = b the drive gives it horizontal speed v. Its horizontal acceleration is changing and has not been logged. Find the square of the acceleration perpendicular to the track at that instant. Treat the roller center as a particle in a fixed plane.",
    "variables": [
      {
        "name": "k",
        "unit": "1/m",
        "meaning": "Positive parabola coefficient"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Horizontal coordinate at the reading"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Positive horizontal speed"
      }
    ],
    "quantity": "Squared normal acceleration",
    "unit": "m^2/s^4",
    "expected": "4*k^2*v^4/(1+4*k^2*b^2)",
    "derivation": [
      "Call the unrecorded horizontal acceleration a. Use the chain rule twice, including the change of the slope as the roller moves.",
      "The tangent direction is (1, 2kb). The coefficient of a drops out when the acceleration is projected on the perpendicular unit vector.",
      "Square the remaining projection. It depends on the horizontal speed even when the speed along the track is not constant."
    ],
    "stepMath": [
      "\\mathbf a=(a,\\,2kba+2kv^2)",
      "a_n=\\mathbf a\\cdot\\frac{(-2kb,1)}{\\sqrt{1+4k^2b^2}}",
      "a_n^2=\\frac{4k^2v^4}{1+4k^2b^2}"
    ],
    "check": "At the vertex the tangent is horizontal. The entire vertical acceleration contributes there, and the answer is the same on either side at equal horizontal speed.",
    "positive": "kv",
    "hint": "Which part of the second time derivative of the position is parallel to the tangent?",
    "errors": [
      {
        "expression": "4*k^2*v^4",
        "why": "The vertical term points along the normal only at the vertex. Project it onto the local unit normal."
      },
      {
        "expression": "4*k^2*v^4/(1+4*k^2*b^2)^3",
        "why": "The speed in the curvature formula is speed along the track. The recorded speed is only its horizontal component."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 0.8,
          "b": 0.4,
          "v": 3
        },
        "result": 147.10556186152104
      },
      {
        "values": {
          "k": 1.5,
          "b": -0.8,
          "v": 1.25
        },
        "result": 3.250392936390532
      }
    ],
    "edition": "e0e512ea4f81"
  },
  {
    "course": "calc3",
    "week": "04",
    "title": "Does reversing both axes remove the error?",
    "prompt": "A force transducer has the response below. The lab estimates its mixed sensitivity at the origin from four readings at the corners (±h, ±d). It adds readings at like signs, subtracts the other two, then divides by 4hd. Find the signed bias of this estimate relative to the true mixed partial at the origin. The constant offset and the two linear gains are unknown.",
    "givenMath": [
      "F(x,y)=F_0+ux+vy+cxy+ax^3y+bxy^3"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "N/m^4",
        "meaning": "Coefficient of x cubed times y"
      },
      {
        "name": "b",
        "unit": "N/m^4",
        "meaning": "Coefficient of x times y cubed"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Positive half step in x"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive half step in y"
      }
    ],
    "quantity": "Estimate minus true mixed partial",
    "unit": "N/m^2",
    "expected": "a*h^2+b*d^2",
    "derivation": [
      "Differentiate the response once in each coordinate. Both quartic terms vanish at the origin.",
      "Each surviving term contributes four copies of its value at the positive corner. Terms independent of either coordinate cancel.",
      "Subtract the true sensitivity. The powers remaining after division describe how quickly the bias falls as each spacing shrinks."
    ],
    "stepMath": [
      "F_{xy}=c+3ax^2+3by^2,\\quad F_{xy}(0,0)=c",
      "\\widehat F_{xy}=\\frac{4(chd+ah^3d+bhd^3)}{4hd}",
      "\\widehat F_{xy}-F_{xy}(0,0)=ah^2+bd^2"
    ],
    "check": "Halving both half steps should leave a quarter of the bias. Halving just one may expose a cancellation that used to hide it.",
    "positive": "hd",
    "hint": "Check each monomial under one sign reversal at a time. A term odd in both coordinates survives the four weights.",
    "errors": [
      {
        "expression": "3*a*h^2+3*b*d^2",
        "why": "Those factors of three come from differentiating at a corner. The instrument estimates an average over a rectangle."
      },
      {
        "expression": "a*d^2+b*h^2",
        "why": "Track which axis has the third power. Division removes only one power from each axis."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 12,
          "b": -8,
          "h": 0.3,
          "d": 0.2
        },
        "result": 0.7599999999999998
      },
      {
        "values": {
          "a": -0.5,
          "b": 2,
          "h": 0.7,
          "d": 0.1
        },
        "result": -0.22499999999999998
      }
    ],
    "edition": "a2371962a6e7"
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
    "week": "06",
    "title": "How much of the stroke goes to the first flexure?",
    "prompt": "A linkage imposes a positive total travel D on two flexures with deflections x and y. A third spring senses the difference x − y. For the stored energy shown, find the value of x at the minimum subject to x + y = D and nonnegative deflections. The mechanism is frictionless and no external force does work during redistribution.",
    "givenMath": [
      "U=\\tfrac12 ax^2+\\tfrac12 by^2+\\tfrac12 c(x-y)^2"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "N/m",
        "meaning": "Positive stiffness at x"
      },
      {
        "name": "b",
        "unit": "N/m",
        "meaning": "Positive stiffness at y"
      },
      {
        "name": "c",
        "unit": "N/m",
        "meaning": "Positive stiffness at the difference input"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Positive imposed travel"
      }
    ],
    "quantity": "Deflection x",
    "unit": "m",
    "expected": "D*(b+2*c)/(a+b+4*c)",
    "derivation": [
      "Substitute the constraint before differentiating. The third spring sees twice the change in x.",
      "Set the derivative along the allowed motion to zero. Its slope is the sum of three positive stiffness contributions.",
      "Solve for x. Its fraction of D lies strictly between zero and one, so the unique unconstrained minimum also satisfies both stops."
    ],
    "stepMath": [
      "2U=ax^2+b(D-x)^2+c(2x-D)^2",
      "U'(x)=ax-b(D-x)+2c(2x-D),\\quad U''=a+b+4c",
      "x=D\\,\\frac{b+2c}{a+b+4c}"
    ],
    "check": "When the difference spring becomes much stiffer than the other two, equal travel should emerge even if the flexures differ.",
    "positive": "abcD",
    "hint": "Trade one unit of y for one of x while holding D fixed. How fast does the difference change?",
    "errors": [
      {
        "expression": "D*b/(a+b)",
        "why": "Equalizing the two flexure forces overlooks work done stretching the third spring during redistribution."
      },
      {
        "expression": "D*(b+c)/(a+b+2*c)",
        "why": "Both ends of the difference spring move in this variation. Changing x by one unit changes its extension by two."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 10,
          "b": 30,
          "c": 4,
          "D": 0.06
        },
        "result": 0.04071428571428571
      },
      {
        "values": {
          "a": 80,
          "b": 15,
          "c": 9,
          "D": 0.08
        },
        "result": 0.020152671755725188
      }
    ],
    "edition": "60aca4c4f300"
  },
  {
    "course": "calc3",
    "week": "07",
    "title": "How much drag comes from one brake shoe?",
    "prompt": "A stationary shoe covers a single annular sector on one face of a rotating disk. The tangential traction opposing motion grows linearly with radius, with magnitude kr. It is uniform around each arc within the shoe. Find the magnitude of the torque exerted on the disk about its axis. Ignore edge effects.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive inner radius"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Outer radius greater than a"
      },
      {
        "name": "q",
        "unit": "rad",
        "meaning": "Sector opening in radians, positive and at most one turn"
      },
      {
        "name": "k",
        "unit": "Pa/m",
        "meaning": "Positive traction increase per meter of radius"
      }
    ],
    "quantity": "Opposing torque magnitude",
    "unit": "N*m",
    "expected": "q*k*(b^4-a^4)/4",
    "derivation": [
      "Slice the shoe into arcs. A strip at radius r has length qr and width dr. Multiplying its area by the traction gives the sum of the force magnitudes.",
      "Every element opposes the same sense of rotation. Its moment arm is its own radius, even though the force direction varies around the arc.",
      "Integrate over just the radii in contact. The inner hole subtracts a fourth power."
    ],
    "stepMath": [
      "dF=(kr)(qr\\,dr)",
      "dM=r\\,dF=kq r^3\\,dr",
      "M=\\int_a^b kq r^3\\,dr=\\frac{kq}{4}(b^4-a^4)"
    ],
    "check": "For a thin strip at the outer edge the added torque per meter of width approaches k times the sector angle times the cube of the outer radius.",
    "positive": "abqk",
    "hint": "There are three factors of radius before integration. One belongs to the traction, one to the lever arm and one to the area.",
    "errors": [
      {
        "expression": "q*k*(b^4-a^4)/2",
        "why": "A constant strip width in radius gives a growing arc length. Count the three radial factors and integrate the cubic."
      },
      {
        "expression": "q*k*(b^2-a^2)^2/4",
        "why": "Subtract the torque carried by the missing inner disk. Subtracting the squared radii first introduces a product of inner and outer areas."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.1,
          "b": 0.16,
          "q": 1.4,
          "k": 800
        },
        "result": 0.15550080000000002
      },
      {
        "values": {
          "a": 0.2,
          "b": 0.7,
          "q": 0.3,
          "k": 40
        },
        "result": 0.7154999999999998
      }
    ],
    "edition": "3a9937bdd69b"
  },
  {
    "course": "calc3",
    "week": "08",
    "title": "How heavy is the graded corner insert?",
    "prompt": "A solid insert occupies the first octant under the plane shown. A vertical density gradient gives a local density p + gz. Find the mass. The three positive intercepts are measured along orthogonal axes. All faces are flat and the insert has no cavity.",
    "givenMath": [
      "\\frac{x}{L}+\\frac{y}{W}+\\frac{z}{H}=1"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive x intercept"
      },
      {
        "name": "W",
        "unit": "m",
        "meaning": "Positive y intercept"
      },
      {
        "name": "H",
        "unit": "m",
        "meaning": "Positive z intercept"
      },
      {
        "name": "p",
        "unit": "kg/m^3",
        "meaning": "Positive density at the base"
      },
      {
        "name": "g",
        "unit": "kg/m^4",
        "meaning": "Positive density gain per meter of height"
      }
    ],
    "quantity": "Mass of the insert",
    "unit": "kg",
    "expected": "L*W*H*(4*p+g*H)/24",
    "derivation": [
      "At height z the plane cuts the horizontal axes of the slice at reduced lengths. The slice has half the area of its bounding rectangle.",
      "Density is uniform within one such slice. Set the integration variable to the fraction of height above the base.",
      "The integrals of the geometric weight and its first moment are one third and one twelfth. The mean density equals the local density one quarter of the way up."
    ],
    "stepMath": [
      "A(z)=\\frac{LW}{2}(1-z/H)^2",
      "m=\\frac{LWH}{2}\\int_0^1(p+gHt)(1-t)^2\\,dt",
      "m=\\frac{LWH}{6}\\left(p+\\frac{gH}{4}\\right)"
    ],
    "check": "With the gradient turned off the mass reduces to base area times height times density divided by three.",
    "positive": "LWHpg",
    "hint": "Cut the insert horizontally. Both legs of each triangular slice shrink with height.",
    "errors": [
      {
        "expression": "L*W*H*(2*p+g*H)/12",
        "why": "The midpoint density would work for a constant area. Most of this volume lies below halfway up."
      },
      {
        "expression": "L*W*H*(4*p+g*H)/12",
        "why": "The horizontal cross section is a triangle. Its area is half the product of its intercepts."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 2,
          "W": 3,
          "H": 1,
          "p": 70,
          "g": 8
        },
        "result": 72
      },
      {
        "values": {
          "L": 0.3,
          "W": 0.6,
          "H": 0.12,
          "p": 850,
          "g": 170
        },
        "result": 3.07836
      }
    ],
    "edition": "4e924d2b6b87"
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
    "week": "10",
    "title": "What inertia does the lead bend add?",
    "prompt": "A thin wire of uniform mass per length on each leg runs from the origin to (L, 0, 0), then straight to (L, B, H). A drive spins the whole wire about the z axis. The mass m of the first segment and the mass n of the second are known separately. Find their combined mass moment of inertia. Ignore bend radius, connectors and wire diameter.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive first length"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Positive lateral reach of the second segment"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive first mass"
      },
      {
        "name": "n",
        "unit": "kg",
        "meaning": "Positive second mass"
      }
    ],
    "quantity": "Inertia about the z axis",
    "unit": "kg*m^2",
    "expected": "m*L^2/3+n*(L^2+B^2/3)",
    "derivation": [
      "Use a parameter t between zero and one on each straight segment. Uniform line mass makes the two mass elements m dt and n dt. The first segment sweeps steadily outward.",
      "On the inclined segment x stays fixed while y grows from zero to B. The z coordinate does not affect distance to the spin axis. The specified mass already accounts for the length of that segment.",
      "Add the two moments about the same axis. Only the changing squared coordinates pick up a factor of one third."
    ],
    "stepMath": [
      "I_1=m\\int_0^1(Lt)^2\\,dt=mL^2/3",
      "I_2=n\\int_0^1(L^2+B^2t^2)\\,dt",
      "I_z=mL^2/3+n(L^2+B^2/3)"
    ],
    "check": "If the second segment points straight up, every gram of it is exactly L from the axis. Its contribution becomes n times L squared.",
    "positive": "LBmn",
    "hint": "Parameterize the second segment by fraction of length. Which coordinates enter distance from a vertical line?",
    "errors": [
      {
        "expression": "m*L^2/3+n*(L^2+B^2)/3",
        "why": "The second segment starts at full reach in x. Its x coordinate never passes through zero."
      },
      {
        "expression": "m*L^2/4+n*(L^2+B^2/4)",
        "why": "Putting each mass at the midpoint discards the inertia about its own center. Average squared distances along each segment."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.4,
          "B": 0.3,
          "m": 0.2,
          "n": 0.5
        },
        "result": 0.10566666666666667
      },
      {
        "values": {
          "L": 1.2,
          "B": 0.55,
          "m": 0.8,
          "n": 0.6
        },
        "result": 1.3084999999999998
      }
    ],
    "edition": "307229590639"
  },
  {
    "course": "calc3",
    "week": "11",
    "title": "How much work survives the return stroke?",
    "prompt": "A tracer moves from the origin to (L, H) along a parabola and returns along the straight chord. A position-dependent force acts throughout the trip as shown. Find the signed work this force does over both strokes. The motion is confined to the plane and the force does not change when the tracer reverses.",
    "givenMath": [
      "\\mathbf F=(axy,bx^2),\\qquad y_{\\rm out}=H(x/L)^2"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "N/m^2",
        "meaning": "Gain in the horizontal force"
      },
      {
        "name": "b",
        "unit": "N/m^2",
        "meaning": "Gain in the vertical force"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive horizontal span"
      },
      {
        "name": "H",
        "unit": "m",
        "meaning": "Positive rise"
      }
    ],
    "quantity": "Net work by the field",
    "unit": "J",
    "expected": "H*L^2*(2*b-a)/12",
    "derivation": [
      "Put x = Lt on the outbound stroke. The vertical differential changes with t, which doubles the coefficient of the vertical contribution.",
      "A chord has constant slope. Its return direction makes the parameter decrease.",
      "Combine the two signed integrals. Reversing the order of the strokes would reverse the result."
    ],
    "stepMath": [
      "y=Ht^2,\\qquad W_1=HL^2\\int_0^1(a+2b)t^3\\,dt",
      "y=Ht,\\qquad W_2=HL^2\\int_1^0(a+b)t^2\\,dt",
      "W=HL^2\\left(\\frac{a+2b}{4}-\\frac{a+b}{3}\\right)=\\frac{HL^2}{12}(2b-a)"
    ],
    "check": "When a equals twice b the field is the gradient of b times x squared times y. The circuit must then give zero work.",
    "positive": "LH",
    "hint": "Parameterize both curves from the origin first. Subtract the work on the chord only after integrating both force components.",
    "errors": [
      {
        "expression": "H*L^2*(a-2*b)/12",
        "why": "This is the sign for the opposite circuit. On the curved leg both coordinates increase."
      },
      {
        "expression": "H*L^2*(a+2*b)/4",
        "why": "This is the work as far as the top corner. The return stroke has nonzero force along its tangent."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 3,
          "b": 5,
          "L": 2,
          "H": 0.4
        },
        "result": 0.9333333333333332
      },
      {
        "values": {
          "a": 5,
          "b": -1,
          "L": 0.3,
          "H": 0.8
        },
        "result": -0.042
      }
    ],
    "edition": "823726990c65"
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
  },
  {
    "course": "calc3",
    "week": "13",
    "title": "Can a sideways draft change the flow reading?",
    "prompt": "A flow meter spans a warped rectangular patch over 0 ≤ x ≤ L and 0 ≤ y ≤ W. One corner rises to H, and the other three stay in the base plane. For the graph and velocity field shown, find the signed volume flow toward the upward side. Include any local reverse flow with its sign.",
    "givenMath": [
      "z=\\frac{Hxy}{LW},\\qquad\\mathbf v=(u,0,w+cz)"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive projected length"
      },
      {
        "name": "W",
        "unit": "m",
        "meaning": "Positive projected width"
      },
      {
        "name": "H",
        "unit": "m",
        "meaning": "Positive rise of the far corner"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Signed horizontal velocity"
      },
      {
        "name": "w",
        "unit": "m/s",
        "meaning": "Signed vertical velocity at the base"
      },
      {
        "name": "c",
        "unit": "1/s",
        "meaning": "Vertical velocity gradient"
      }
    ],
    "quantity": "Net upward volume flow",
    "unit": "m^3/s",
    "expected": "L*W*(w+c*H/4)-u*W*H/2",
    "derivation": [
      "Write the surface as z = f(x, y). The tangent cross product already includes the local area stretch.",
      "Take the velocity at the actual height. Only the x slope contributes to the horizontal part of the dot product.",
      "Over the rectangle the mean of xy is LW divided by four. The mean of y is half the width."
    ],
    "stepMath": [
      "d\\mathbf S=(-Hy/(LW),-Hx/(LW),1)\\,dx\\,dy",
      "Q=\\int_0^W\\!\\!\\int_0^L\\left(w+\\frac{cHxy}{LW}-\\frac{uHy}{LW}\\right)dx\\,dy",
      "Q=LW(w+cH/4)-uWH/2"
    ],
    "check": "With no vertical motion, positive horizontal flow passes toward the underside. The magnitude equals u times the triangular area seen end on.",
    "positive": "LWH",
    "hint": "An upward area vector on a patch that rises to the right points partly to the left. Keep that sign in the dot product.",
    "errors": [
      {
        "expression": "L*W*(w+c*H/4)+u*W*H/2",
        "why": "For an upward normal the horizontal component points against increasing height. Check the sign of the x slope."
      },
      {
        "expression": "L*W*(w+c*H/2)-u*W*H/2",
        "why": "Half the rise is the average along the high edge. Heights also taper to zero toward the opposite edge."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 2,
          "W": 4,
          "H": 0.5,
          "u": 1,
          "w": 2,
          "c": 3
        },
        "result": 18
      },
      {
        "values": {
          "L": 0.6,
          "W": 1.2,
          "H": 0.4,
          "u": 2,
          "w": 0.1,
          "c": -0.5
        },
        "result": -0.444
      }
    ],
    "edition": "6abfaf92b900"
  },
  {
    "course": "calc3",
    "week": "14",
    "title": "Which part of the swirl does a tilted loop see?",
    "prompt": "Three wire corners sit at A = (0, 0, 0), B = (L, 0, H) and C = (0, W, 0). The straight edges form a triangular loop in the velocity field shown. Use Stokes’ theorem to find the circulation along A to B to C to A. The field is smooth throughout the triangle.",
    "givenMath": [
      "\\mathbf v=(0,ax^2,by)"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive x coordinate at B"
      },
      {
        "name": "W",
        "unit": "m",
        "meaning": "Positive y coordinate at C"
      },
      {
        "name": "H",
        "unit": "m",
        "meaning": "Positive rise at B"
      },
      {
        "name": "a",
        "unit": "1/m/s",
        "meaning": "Gain of the quadratic velocity"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Gain of the vertical velocity"
      }
    ],
    "quantity": "Signed circulation",
    "unit": "m^2/s",
    "expected": "a*L^2*W/3-b*H*W/2",
    "derivation": [
      "The curl has one constant component and one that changes with x. The edge order picks a normal pointing up and toward negative x.",
      "The oriented triangle area vector is half this cross product. For an affine curl, the average over a flat triangle equals the value at its centroid.",
      "Dot the mean curl with the oriented area vector. A larger rise changes the contribution of the horizontal curl without changing the horizontal projection."
    ],
    "stepMath": [
      "\\nabla\\times\\mathbf v=(b,0,2ax),\\quad \\overrightarrow{AB}\\times\\overrightarrow{AC}=(-HW,0,LW)",
      "\\bar x=(0+L+0)/3,\\qquad \\overline{\\nabla\\times\\mathbf v}=(b,0,2aL/3)",
      "\\Gamma=\\tfrac12(-bHW+2aL^2W/3)"
    ],
    "check": "If only the vertical component of velocity remains, the descending edge from B to C supplies all the circulation. For positive b the result must be negative.",
    "positive": "LWH",
    "hint": "Check the order of the vertices in horizontal projection. A constant curl in x can contribute even though the projected loop lies in the horizontal plane.",
    "errors": [
      {
        "expression": "a*L^2*W/3+b*H*W/2",
        "why": "Check the horizontal part of the area vector against the rising edge. Its dot product with that edge must vanish."
      },
      {
        "expression": "a*L^2*W/2-b*H*W/2",
        "why": "A triangular projection has more area near x equal to zero. Use its centroid instead of the middle of the span."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 2,
          "W": 1,
          "H": 0.5,
          "a": 1,
          "b": 2
        },
        "result": 0.8333333333333334
      },
      {
        "values": {
          "L": 0.5,
          "W": 0.7,
          "H": 0.6,
          "a": -2,
          "b": 3
        },
        "result": -0.7466666666666666
      }
    ],
    "edition": "7c89b76ac5c4"
  }
] satisfies Application[]
