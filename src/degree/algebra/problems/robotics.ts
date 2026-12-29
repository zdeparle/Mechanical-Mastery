import type {Application} from '../check'

export default [
  {
    "course": "robotics",
    "week": "01",
    "title": "How much of a ring can the inspection arm cover?",
    "prompt": "A planar two-link arm sits at the center of an annular inspection sheet. Its shoulder can sweep one continuous fraction f of a full turn. Its relative elbow angle ranges over one interval strictly between zero and π, with endpoint cosines u and v in decreasing order. The reachable radial band lies entirely inside the sheet. With unrestricted tool heading, a point tip and no collisions, find the fraction of the sheet area reachable in at least one allowed posture. Count each location once.",
    "givenMath": [
      "-1<v<u<1,\\qquad d^2\\le a^2+b^2+2abv<a^2+b^2+2abu\\le D^2"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Length of the first link, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Length of the second link, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Positive shoulder sweep fraction, at most one"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Cosine at the smaller elbow angle"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Cosine at the larger elbow angle"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Inner sheet radius, positive"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Outer sheet radius, greater than d"
      }
    ],
    "quantity": "Reachable fraction of sheet area",
    "unit": "1",
    "expected": "2*f*a*b*(u-v)/(D^2-d^2)",
    "derivation": [
      "The squared tip radius decreases strictly over this elbow interval. Every reachable radius therefore comes from one elbow angle.",
      "At that fixed elbow angle a shoulder rotation turns the entire tip vector by the same angle. Each thin reachable ring contributes the same fraction f of its area.",
      "Divide by the full annular sheet area. The area units and π cancel. Neither radial endpoint needs clipping under the stated containment condition."
    ],
    "stepMath": [
      "\\rho^2=a^2+b^2+2ab\\cos q_2,\\qquad \\rho_{\\max}^2-\\rho_{\\min}^2=2ab(u-v)",
      "A_{\\rm reach}=\\int_{\\rho_{\\min}}^{\\rho_{\\max}}2\\pi f\\rho\\,d\\rho",
      "A_{\\rm sheet}=\\pi(D^2-d^2)"
    ],
    "check": "If the sheet boundaries coincide with the two reach radii, the fraction reduces to f. As the elbow interval shrinks toward one angle, the tip can still sweep an arc but covers vanishing area.",
    "positive": "abfdD",
    "hint": "Fix the elbow and sweep the shoulder. The fingertip follows an arc. As the elbow changes, the arc can shift around the ring, but what fraction of each circumference does it cover?",
    "errors": [
      {
        "expression": "2*a*b*(u-v)/(D^2-d^2)",
        "why": "This counts the whole circumference at each radius. Only the allowed shoulder sweep is available, even though the starting azimuth changes between radii."
      },
      {
        "expression": "2*f*a*b*(u-v)/D^2",
        "why": "This normalizes by a solid disk. The inspection sheet excludes the central hole."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.36,
          "b": 0.24,
          "f": 0.75,
          "u": 0.8,
          "v": -0.5,
          "d": 0.25,
          "D": 0.65
        },
        "result": 0.4679999999999999
      },
      {
        "values": {
          "a": 0.45,
          "b": 0.2,
          "f": 0.6,
          "u": 0.5,
          "v": -0.9,
          "d": 0.2,
          "D": 0.7
        },
        "result": 0.336
      }
    ],
    "edition": "8c88d3f24826"
  },
  {
    "course": "robotics",
    "week": "02",
    "title": "Correct a pickup target after a camera scale change",
    "prompt": "A rectified camera reports planar distances in nominal meters. A lens change leaves one unknown positive scale factor, a proper planar rotation and a translation between its coordinates and robot-base meters. Two exact fiducials define the displacement from the first to the second as (a,b) in the camera and (c,d) in the base. A new pickup appears at camera displacement (x,y) from the first fiducial. A stop line lies S meters along base +y from that fiducial. Find the pickup’s signed base y coordinate relative to the line, positive above it.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive camera x component of fiducial displacement"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Signed camera y component of fiducial displacement"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Signed base x component of fiducial displacement"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive base y component of fiducial displacement"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Signed camera x component of pickup displacement"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Signed camera y component of pickup displacement"
      },
      {
        "name": "S",
        "unit": "m",
        "meaning": "Stop-line offset in base coordinates, positive"
      }
    ],
    "quantity": "Pickup height relative to the stop line",
    "unit": "m",
    "expected": "((a*d-b*c)*x+(a*c+b*d)*y)/(a^2+b^2)-S",
    "derivation": [
      "The second column is the first turned counterclockwise by a quarter turn. The two measured displacements give a linear system for both components.",
      "The determinant is the square of the nominal fiducial spacing. Solve for the coefficients including scale.",
      "Use the second row of the scaled rotation on the pickup displacement. Subtract the stop offset after the conversion to base meters."
    ],
    "stepMath": [
      "\\begin{bmatrix}a&-b\\\\ b&a\\end{bmatrix}\\begin{bmatrix}u\\\\v\\end{bmatrix}=\\begin{bmatrix}c\\\\d\\end{bmatrix}",
      "u=\\frac{ac+bd}{a^2+b^2},\\qquad v=\\frac{ad-bc}{a^2+b^2}",
      "y_{\\rm rel}=vx+uy-S"
    ],
    "check": "A pickup coincident with the second fiducial must give d − S. Repeat this test at nonzero rotation with unequal spacings to expose an inverse scale or rotation even when both systems report meters.",
    "positive": "adS",
    "hint": "Use displacements so the unknown translation drops out. A positive scale times a proper rotation has perpendicular columns of equal length. Write the first column as (u,v).",
    "errors": [
      {
        "expression": "((b*c-a*d)*x+(a*c+b*d)*y)/(a^2+b^2)-S",
        "why": "This changes the sign of the rotation. The map must carry the camera displacement (a,b) into the base displacement (c,d)."
      },
      {
        "expression": "((a*d-b*c)*x+(a*c+b*d)*y)/(c^2+d^2)-S",
        "why": "Using the base spacing in the denominator replaces the forward scale by the reciprocal scale. Check with a camera that reports half the true distance and has zero rotation."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.12,
          "b": 0.09,
          "c": 0.084,
          "d": 0.288,
          "x": 0.03,
          "y": 0.01,
          "S": 0.024
        },
        "result": 0.027999999999999997
      },
      {
        "values": {
          "a": 0.06,
          "b": -0.08,
          "c": -0.04,
          "d": 0.03,
          "x": 0.021,
          "y": -0.018,
          "S": 0.012
        },
        "result": -0.006300000000000001
      }
    ],
    "edition": "51ac6fb2d2f7"
  },
  {
    "course": "robotics",
    "week": "03",
    "title": "Locate the height of an instantaneous screw axis",
    "prompt": "In a fixed right-handed Cartesian frame a rigid tool has angular velocity (a,b,0). At this instant its marked point passing through the coordinate origin has velocity (u,v,w). Assume rigid motion throughout the tool, with an arbitrary translational component along the screw axis. Find the signed z coordinate of that instantaneous axis. Positive z follows the frame convention.",
    "variables": [
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Positive x component of angular velocity in rad/s"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Positive y component of angular velocity in rad/s"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Signed x velocity at the origin"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed y velocity at the origin"
      },
      {
        "name": "w",
        "unit": "m/s",
        "meaning": "Signed z velocity at the origin"
      }
    ],
    "quantity": "Signed screw-axis height",
    "unit": "m",
    "expected": "(a*v-b*u)/(a^2+b^2)",
    "derivation": [
      "At a location (x,y,z), the rigid velocity is the origin velocity plus the angular velocity crossed into the position. Its first two components are u + bz and v − az.",
      "On the instantaneous screw axis the velocity is parallel to (a,b,0). The projection along (−b,a,0) must therefore vanish.",
      "Expand −b(u + bz) + a(v − az) = 0. This determines z uniquely. The third component w + ay − bx fixes the horizontal placement of the axis and leaves its height unchanged."
    ],
    "check": "Adding an arbitrary velocity along the axis replaces u and v by u + λa and v + λb. Their two added contributions cancel from the height.",
    "positive": "ab",
    "hint": "Write the velocity of a point at unknown height. Which horizontal direction is perpendicular to the angular velocity?",
    "errors": [
      {
        "expression": "(b*u-a*v)/(a^2+b^2)",
        "why": "Reversing the order of the cross product inverts the height. At a point directly above the origin, positive rotation about x contributes velocity toward negative y."
      },
      {
        "expression": "(a*u+b*v)/(a^2+b^2)",
        "why": "This projection gives screw pitch. It retains the velocity along the axis, while locating the axis requires canceling the transverse velocity."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 3,
          "b": 4,
          "u": 0.4,
          "v": -0.1,
          "w": 0.22
        },
        "result": -0.07600000000000001
      },
      {
        "values": {
          "a": 1.2,
          "b": 0.5,
          "u": -0.16,
          "v": 0.32,
          "w": -0.28
        },
        "result": 0.2745562130177515
      }
    ],
    "edition": "d93562d4be21"
  },
  {
    "course": "robotics",
    "week": "04",
    "title": "A telescoping link keeps a side pin on one datum",
    "prompt": "An assembly arm starts with its first link along base +x and its telescoping second link along +y. A pin sits t to the left of the second link’s endpoint when looking along that link. The shoulder turns counterclockwise by θ while the relative elbow angle decreases by 2θ. Use the supplied half-angle parameter p for this motion. What signed change in the second-link length keeps the pin’s final base x coordinate equal to its initial value? Positive change extends the telescope. Assume unrestricted positive length.",
    "givenMath": [
      "0<\\theta<\\pi/2,\\quad p=\\tan(\\theta/2),\\quad \\cos\\theta=\\frac{1-p^2}{1+p^2},\\quad \\sin\\theta=\\frac{2p}{1+p^2}"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Shoulder to elbow length, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Initial telescoping length, positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Pin offset along the second link’s local +y, strictly between zero and a"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Positive tangent of half the shoulder rotation, less than one"
      }
    ],
    "quantity": "Signed change in telescoping length",
    "unit": "m",
    "expected": "(a-t)*p-b",
    "derivation": [
      "Initially the pin is at x = a − t. After the two rotations, the second link points at π/2 − θ and its left normal points at π − θ.",
      "Write L for the final length. Both the first link and the transverse offset now have x projections proportional to the same cosine.",
      "Set this expression equal to the datum. The positive sine permits division. Use the supplied identities, then subtract b to obtain the requested change."
    ],
    "stepMath": [
      "\\psi=\\theta+\\frac{\\pi}{2}-2\\theta,\\quad \\cos\\psi=\\sin\\theta,\\quad -\\sin\\psi=-\\cos\\theta",
      "x_{\\rm final}=(a-t)\\cos\\theta+L\\sin\\theta",
      "L=(a-t)\\frac{1-\\cos\\theta}{\\sin\\theta}"
    ],
    "check": "As θ approaches a quarter turn, the first link and transverse offset contribute almost no x displacement. The final telescope length then approaches a − t. At exactly zero rotation, the datum would leave length undetermined.",
    "positive": "abtp",
    "hint": "The elbow increment is relative. First recover the second link’s absolute final heading. Carry the offset along the rotating local +y axis.",
    "errors": [
      {
        "expression": "a*p-b",
        "why": "This keeps the transverse pin offset fixed in the base frame. Its x projection rotates with the second link and changes between the two postures."
      },
      {
        "expression": "(a-t)*p",
        "why": "This gives the final length. A retraction requires a negative answer, so compare that length with the initial b."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.45,
          "b": 0.25,
          "t": 0.04,
          "p": 0.5
        },
        "result": -0.044999999999999984
      },
      {
        "values": {
          "a": 0.35,
          "b": 0.09,
          "t": 0.035,
          "p": 0.6
        },
        "result": 0.099
      }
    ],
    "edition": "ce897ad92e17"
  },
  {
    "course": "robotics",
    "week": "05",
    "title": "Can one elbow reading distinguish the two inverse branches?",
    "prompt": "An unrestricted planar arm with two revolute joints must place its tip at distance r from the shoulder. The target is strictly between the two reach boundaries, so there are two distinct elbow positions. A tracker reports the elbow center with an unknown planar error of Euclidean norm at most E. Assume exact geometry and tip position. Find the critical value of E squared at which the two sets of possible tracker readings first touch. Unique identification for every reading requires a smaller bound.",
    "givenMath": [
      "|a-b|<r<a+b"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Shoulder-to-elbow link length, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Elbow-to-tip link length, positive"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Positive shoulder-to-target distance strictly between the reach limits"
      }
    ],
    "quantity": "Squared tracker error at first ambiguity",
    "unit": "m^2",
    "expected": "a^2-(a^2+r^2-b^2)^2/(4*r^2)",
    "derivation": [
      "Let (x,y) be an elbow position. The elbow lies on a circle about the shoulder and on another about the tip. Subtract their equations to find a shared x coordinate.",
      "The two y coordinates have opposite signs and equal magnitude. The separation of the two possible tracker centers is twice that magnitude.",
      "Two closed disks of radius E touch when their center separation is 2E. Equate the squared error bound to y² and substitute the shared x. At equality the midpoint reading belongs to both branches."
    ],
    "stepMath": [
      "x^2+y^2=a^2,\\qquad (x-r)^2+y^2=b^2,\\qquad 2rx=a^2+r^2-b^2",
      "y^2=a^2-x^2",
      null
    ],
    "check": "As the arm approaches straight extension the two elbows approach one another, and the tolerable error tends to zero. A complete path also needs a separate check of joint limits.",
    "positive": "abr",
    "hint": "Place the target on the positive x axis. The two possible elbows lie at the intersections of two circles. How far is either elbow from the line through their centers?",
    "errors": [
      {
        "expression": "4*a^2-(a^2+r^2-b^2)^2/r^2",
        "why": "That is the squared separation of the elbows. A reading can move away from either center by E, so ambiguity starts at half their separation."
      },
      {
        "expression": "a^2-r^2/4",
        "why": "This places the common elbow projection halfway to the target. That symmetry requires equal link lengths."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.4,
          "b": 0.3,
          "r": 0.5
        },
        "result": 0.05760000000000001
      },
      {
        "values": {
          "a": 0.55,
          "b": 0.2,
          "r": 0.62
        },
        "result": 0.0303358415712799
      }
    ],
    "edition": "a915ee356497"
  },
  {
    "course": "robotics",
    "week": "06",
    "title": "Place a marker for equal uncertainty in every direction",
    "prompt": "At one calibration pose a planar arm has its shoulder at the origin and its elbow at (a,0). A marker on a plate rigidly attached to the second link can be placed at any nominal base coordinates (x,y) with y positive. Independent zero-mean errors affect the shoulder angle and relative elbow angle. In the first-order position model, choose the marker so that the covariance of its planar position error is a scalar multiple of the identity. Find the required base y coordinate.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Shoulder-to-elbow distance, positive"
      },
      {
        "name": "s",
        "unit": "rad",
        "meaning": "RMS shoulder angle error, positive"
      },
      {
        "name": "t",
        "unit": "rad",
        "meaning": "RMS relative elbow angle error, positive"
      }
    ],
    "quantity": "Marker height above the shoulder line",
    "unit": "m",
    "expected": "a*s*t/(s^2+t^2)",
    "derivation": [
      "Small positive rotations about shoulder and elbow act on different radius vectors. Their separate Jacobian columns multiply independent angle errors.",
      "Set the off-diagonal entry to zero. Because y is positive, this fixes the horizontal coordinate uniquely.",
      "Match the two diagonal entries. Substitute the horizontal coordinate and take the positive solution for y. The angular scale cancels, leaving a length."
    ],
    "stepMath": [
      "J=\\begin{bmatrix}-y&-y\\\\x&x-a\\end{bmatrix},\\qquad \\Sigma=J\\operatorname{diag}(s^2,t^2)J^{\\mathsf T}",
      "s^2x+t^2(x-a)=0,\\qquad x=\\frac{at^2}{s^2+t^2}",
      "(s^2+t^2)y^2=s^2x^2+t^2(x-a)^2"
    ],
    "check": "Equal angular noise places the marker at (a/2, a/2). As the elbow sensor becomes much noisier, the marker moves closer to the elbow, shortening the lever arm of that error.",
    "positive": "ast",
    "hint": "Each joint’s position-error direction is a quarter turn of the vector from its center to the marker. Use zero cross covariance first, then require equal coordinate variances.",
    "errors": [
      {
        "expression": "a/2",
        "why": "This is the symmetric construction for equal angle errors. Changing the noise ratio changes the length of the lever arm each joint should have."
      },
      {
        "expression": "a*t^2/(s^2+t^2)",
        "why": "This determines the horizontal location that removes correlation. Equal horizontal and vertical variances impose a second condition for the height."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.4,
          "s": 0.0002,
          "t": 0.0005
        },
        "result": 0.13793103448275865
      },
      {
        "values": {
          "a": 0.32,
          "s": 0.0012,
          "t": 0.0004
        },
        "result": 0.09600000000000002
      }
    ],
    "edition": "8369d01de611"
  },
  {
    "course": "robotics",
    "week": "07",
    "title": "A redundant axis with an unequal rate penalty",
    "prompt": "At one robot pose three revolute joint rates x, y and z must deliver the two signed tool velocities U and V. The calibrated instantaneous map is U = ax + cz and V = by + cz. A secondary objective minimizes x² + y² + 2z² while satisfying both velocity equations exactly. Ignore bounds and finite-step changes of the map. What signed rate should be assigned to the shared third joint?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive first-joint x gain in meters per radian"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Positive second-joint y gain in meters per radian"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Positive third-joint gain in each coordinate, meters per radian"
      },
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Signed requested horizontal velocity"
      },
      {
        "name": "V",
        "unit": "m/s",
        "meaning": "Signed requested vertical velocity"
      }
    ],
    "quantity": "Third joint rate in rad/s",
    "unit": "1/s",
    "expected": "c*(U*b^2+V*a^2)/(2*a^2*b^2+c^2*(a^2+b^2))",
    "derivation": [
      "For each candidate z the exact task fixes x = (U − cz)/a and y = (V − cz)/b. Every z describes a feasible instantaneous solution.",
      "Insert these rates in the penalty and differentiate. After division by two the stationary equation is 2z = c(U − cz)/a² + c(V − cz)/b².",
      "Collect the z terms. The denominator 2 + c²/a² + c²/b² is strictly positive and the cost is strictly convex, so this selects the unique minimum."
    ],
    "check": "If a and b are equal and the requested components are opposite, the shared joint stays still. Its motion would improve one component at the expense of the other.",
    "positive": "abc",
    "hint": "Keep the third rate free. Express both other rates in terms of it before minimizing the cost.",
    "errors": [
      {
        "expression": "c*(U*b^2+V*a^2)/(a^2*b^2+c^2*(a^2+b^2))",
        "why": "This minimizes an equal-weight rate norm. The third joint costs twice as much as either of the others for the same squared speed."
      },
      {
        "expression": "(U+V)/(2*c)",
        "why": "This makes the shared axis alone fit the average requested component. The other two axes are also available, with different gains and a different rate penalty."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.28,
          "b": 0.17,
          "c": 0.11,
          "U": 0.13,
          "V": -0.02
        },
        "result": 0.04130294947554397
      },
      {
        "values": {
          "a": 0.16,
          "b": 0.25,
          "c": 0.2,
          "U": -0.09,
          "V": 0.035
        },
        "result": -0.1406603212373587
      }
    ],
    "edition": "55e60a097b54"
  },
  {
    "course": "robotics",
    "week": "08",
    "title": "Where should a gripper center a load on unequal pads?",
    "prompt": "Two point contacts lie at horizontal positions −a and +a on the same level. The left and right pads have different friction coefficients u and v and share the same horizontal squeeze magnitude N. A downward load W acts at adjustable horizontal coordinate x relative to the pad midpoint. The part also receives a clockwise couple M. Choose x between the contacts to minimize the squeeze needed for static equilibrium. Positive x points right. Assume Coulomb friction, vertical tangential forces and no local contact moments.",
    "givenMath": [
      "0<M<\\frac{2aWv}{u+v}"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Half the pad spacing, positive"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Downward load magnitude, positive"
      },
      {
        "name": "M",
        "unit": "N*m",
        "meaning": "Clockwise couple magnitude, positive and within the stated placement range"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Left friction coefficient, positive"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Right friction coefficient, positive and different from u"
      }
    ],
    "quantity": "Optimal signed load coordinate",
    "unit": "m",
    "expected": "a*(v-u)/(u+v)-M/W",
    "derivation": [
      "Take counterclockwise moments about the pad midpoint. The normal forces contribute no moment. Positive upward tangential forces at the right pad counter a positive x offset.",
      "The sum of upward capacities is (u + v)N. Reaching the least possible N requires each pad to deliver its full upward capacity.",
      "Insert these two forces in the moment balance and solve for x. The bound on M puts this optimum strictly between the pads. It is a limiting equilibrium with zero spare friction capacity."
    ],
    "stepMath": [
      "f_L+f_R=W,\\qquad a(f_R-f_L)=Wx+M",
      "N\\ge\\frac{W}{u+v},\\qquad f_L=uN,\\quad f_R=vN\\quad\\text{at equality}",
      null
    ],
    "check": "For matched pads the limiting placement shifts the load left by M/W to cancel the clockwise couple. A stronger right pad allows a shift back toward the right.",
    "positive": "aWMuv",
    "hint": "Add the two upward friction capacities to obtain a lower bound on squeeze. Then choose the load position that lets both pads reach those capacities together.",
    "errors": [
      {
        "expression": "a*(v-u)/(u+v)+M/W",
        "why": "A positive clockwise couple adds to the moment of a load placed right of center. To preserve the desired force split, shift the load left as M grows."
      },
      {
        "expression": "-M/W",
        "why": "This cancels the applied moment and splits W equally. With unequal friction coefficients, the weaker pad would then limit the grasp while spare capacity remained at the stronger pad."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.05,
          "W": 40,
          "M": 0.4,
          "u": 0.3,
          "v": 0.6
        },
        "result": 0.006666666666666666
      },
      {
        "values": {
          "a": 0.07,
          "W": 25,
          "M": 0.2,
          "u": 0.52,
          "v": 0.24
        },
        "result": -0.033789473684210536
      }
    ],
    "edition": "9d5ac73deb6b"
  },
  {
    "course": "robotics",
    "week": "09",
    "title": "Torque while a payload slides along a rotating rail",
    "prompt": "A horizontal radial rail turns about a fixed vertical axis. Rail and hub contribute constant inertia J about that axis. A point carriage of mass m slides on the rail at radius r with signed outward speed v. At the instant of interest angular speed is w and angular acceleration is a, both signed positive counterclockwise from above. Bearing torque is −bw. The radial actuator acts along the rail. Assume no other external axial moment. Find the signed drive torque at the hub.",
    "variables": [
      {
        "name": "J",
        "unit": "kg*m^2",
        "meaning": "Positive rail and hub inertia, excluding the carriage"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive carriage mass"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Positive distance from the fixed axis"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed outward carriage speed"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Signed angular speed in rad/s"
      },
      {
        "name": "a",
        "unit": "1/s^2",
        "meaning": "Signed angular acceleration in rad/s²"
      },
      {
        "name": "b",
        "unit": "N*m*s",
        "meaning": "Positive viscous torque coefficient"
      }
    ],
    "quantity": "Signed motor torque",
    "unit": "N*m",
    "expected": "(J+m*r^2)*a+2*m*r*v*w+b*w",
    "derivation": [
      "Treat the carriage and rail as one system. Their angular momentum about the fixed axis is (J + mr²)w. Radial motion alone contributes no angular momentum about this axis.",
      "Differentiate the full product. The inertia changes at rate 2mrv, adding 2mrvw to the angular momentum rate even at constant angular speed.",
      "The motor torque and the signed bearing torque −bw sum to that rate. Move the bearing term to the other side to obtain the motor demand."
    ],
    "check": "When w is positive and v is negative, drawing the payload inward can reduce the required motor torque. Holding r fixed removes that coupling.",
    "positive": "Jmrb",
    "hint": "Write angular momentum about the fixed bearing before differentiating anything. Which factor changes as the carriage moves?",
    "errors": [
      {
        "expression": "(J+m*r^2)*a+b*w",
        "why": "This treats the axial inertia as constant. Sliding changes the angular momentum even at a fixed rotation rate."
      },
      {
        "expression": "(J+m*r^2)*a+m*r*v*w+b*w",
        "why": "One contribution comes from the changing tangential speed and a second from the rotating radial direction. Both enter the tangential acceleration."
      }
    ],
    "samples": [
      {
        "values": {
          "J": 0.014,
          "m": 1.2,
          "r": 0.35,
          "v": 0.08,
          "w": 4,
          "a": 1.8,
          "b": 0.012
        },
        "result": 0.6066
      },
      {
        "values": {
          "J": 0.026,
          "m": 0.8,
          "r": 0.24,
          "v": -0.13,
          "w": 6,
          "a": -0.4,
          "b": 0.018
        },
        "result": -0.22035200000000005
      }
    ],
    "edition": "b293b98bd391"
  },
  {
    "course": "robotics",
    "week": "10",
    "title": "When two torque limits squeeze out every timing choice",
    "prompt": "At one point of a robot transfer, the two joint torques have the local forms below in terms of dimensionless path progress s. The coefficients of progress acceleration have opposite signs. Both torque limits are symmetric and inclusive. Allow any instantaneous acceleration, with no separate speed cap. Find the greatest squared forward progress rate admitting at least one common acceleration. This is a local feasibility test at the given configuration.",
    "givenMath": [
      "\\tau_1=A\\ddot s+B\\dot s^2+G,\\qquad \\tau_2=-C\\ddot s+D\\dot s^2+H",
      "|\\tau_1|\\le P,\\quad |\\tau_2|\\le Q,\\qquad \\dot s\\ge0"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "kg*m^2",
        "meaning": "First positive acceleration coefficient"
      },
      {
        "name": "B",
        "unit": "kg*m^2",
        "meaning": "First positive squared-rate coefficient"
      },
      {
        "name": "C",
        "unit": "kg*m^2",
        "meaning": "Positive magnitude of the second acceleration coefficient"
      },
      {
        "name": "D",
        "unit": "kg*m^2",
        "meaning": "Second positive squared-rate coefficient"
      },
      {
        "name": "G",
        "unit": "N*m",
        "meaning": "First positive static torque, below P"
      },
      {
        "name": "H",
        "unit": "N*m",
        "meaning": "Second positive static torque, below Q"
      },
      {
        "name": "P",
        "unit": "N*m",
        "meaning": "First torque magnitude limit, positive"
      },
      {
        "name": "Q",
        "unit": "N*m",
        "meaning": "Second torque magnitude limit, positive"
      }
    ],
    "quantity": "Greatest squared forward progress rate",
    "unit": "1/s^2",
    "expected": "(C*(P-G)+A*(Q-H))/(C*B+A*D)",
    "derivation": [
      "Write x for squared progress rate. At fixed x, the first upper torque limit sets an upper bound on acceleration and the second sets a lower bound.",
      "The lower endpoint increases with x and the upper decreases. They coincide at the largest possible x allowed by these two constraints.",
      "At coincidence the respective torques are exactly +P and +Q, so both negative limits also hold. The positive solution is attainable at this instant and has units of inverse seconds squared."
    ],
    "stepMath": [
      "\\frac{Dx+H-Q}{C}\\le\\ddot s\\le\\frac{P-G-Bx}{A}",
      "(AD+CB)x=C(P-G)+A(Q-H)",
      null
    ],
    "check": "If the two zero-acceleration ceilings coincide, the limiting acceleration is zero. Otherwise a nonzero acceleration shares the available torque. Neighboring poses and the required final stop may impose a lower speed.",
    "positive": "ABCDGHPQ",
    "hint": "A positive progress acceleration consumes room at one joint and creates room at the other. Combine the two upper bounds with positive weights that remove acceleration.",
    "errors": [
      {
        "expression": "(P-G)/B",
        "why": "This is the first joint’s ceiling at zero acceleration. A nonzero acceleration can redistribute torque, and the second joint must agree on that same acceleration."
      },
      {
        "expression": "(C*P+A*Q)/(C*B+A*D)",
        "why": "This allocates the entire torque rating to motion. The positive static terms already consume part of each allowance."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.6,
          "B": 0.3,
          "C": 0.35,
          "D": 0.45,
          "G": 0.6,
          "H": 0.25,
          "P": 3,
          "Q": 2
        },
        "result": 5.04
      },
      {
        "values": {
          "A": 0.2,
          "B": 0.4,
          "C": 0.5,
          "D": 0.3,
          "G": 0.7,
          "H": 0.3,
          "P": 1.2,
          "Q": 2.7
        },
        "result": 2.8076923076923075
      }
    ],
    "edition": "b2c1f846154b"
  },
  {
    "course": "robotics",
    "week": "11",
    "title": "Check the bow of a curved planner edge",
    "prompt": "A round tool follows the parabolic center path shown, from parameter −1 through zero to +1. A fixed round post is centered at the origin. Require at least c meters of surface separation, counting equality as passing. The planner reports the minimum squared center distance minus the squared required center distance as its signed test value. Find that value over the entire continuous edge. Assume exact planar tracking.",
    "givenMath": [
      "x(t)=at,\\qquad y(t)=h(1-t^2),\\qquad -1\\le t\\le1,\\quad a^2<2h^2"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive horizontal half span with a² less than 2h²"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Positive bow height at the midpoint"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Tool radius, positive"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Post radius, positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Additional surface separation, positive"
      }
    ],
    "quantity": "Minimum squared-distance margin",
    "unit": "m^2",
    "expected": "a^2-a^4/(4*h^2)-(r+R+c)^2",
    "derivation": [
      "Inflate the post by the tool radius and the required surface separation. The signed test compares squared center distances, so square the entire inflated radius.",
      "With z = t², the squared distance is a convex quadratic on the interval from zero to one. The stated proportions put the vertex strictly inside that interval.",
      "Both signs of the square root of the vertex give the same closest approach. Substitute the vertex and subtract the threshold. A negative result signals insufficient clearance. The test value is in square meters."
    ],
    "stepMath": [
      "\\rho_{\\rm req}^2=(R+r+c)^2",
      "\\rho^2(z)=a^2z+h^2(1-z)^2,\\qquad z_*=1-\\frac{a^2}{2h^2}",
      null
    ],
    "check": "As a² approaches 2h² from below, the two closest points merge at the midpoint. For the specified range, a path can pass the checks at both ends and the midpoint yet fail between those samples.",
    "positive": "ahrRc",
    "hint": "The squared distance contains only even powers of the path parameter. Use the square of the parameter as the variable. Where is the resulting quadratic smallest?",
    "errors": [
      {
        "expression": "h^2-(r+R+c)^2",
        "why": "The midpoint lies above the post and is a stationary point by symmetry. Here the two off-center minima lie closer to the post."
      },
      {
        "expression": "a^2-a^4/(4*h^2)-r^2-R^2-c^2",
        "why": "Radii and separation add as lengths before squaring. Squaring each part separately understates the required center distance."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.32,
          "h": 0.26,
          "r": 0.025,
          "R": 0.21,
          "c": 0.02
        },
        "result": -0.0014036982248520555
      },
      {
        "values": {
          "a": 0.2,
          "h": 0.25,
          "r": 0.04,
          "R": 0.09,
          "c": 0.02
        },
        "result": 0.011100000000000011
      }
    ],
    "edition": "ea85ebc26386"
  },
  {
    "course": "robotics",
    "week": "12",
    "title": "Alternating surface height under sampled force control",
    "prompt": "A teaching robot samples force after its normal contact has settled. Robot and surface have linear stiffnesses k and h in series. On an unchanged surface each controller update would leave fraction r of the preceding signed force error, defined as measured minus target. After each update the next patch adds d to the overlap, then the following patch subtracts d, repeating in alternation. Contact is always maintained. Assume no inertia or delay beyond this update order. In the limiting two-step cycle, what signed force error is measured just after the patch that adds overlap?",
    "variables": [
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive robot stiffness"
      },
      {
        "name": "h",
        "unit": "N/m",
        "meaning": "Positive surface stiffness"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Remaining error fraction with 0 < r < 1"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive magnitude of each overlap change"
      }
    ],
    "quantity": "Force error at the higher patch",
    "unit": "N",
    "expected": "k*h*d/((k+h)*(1+r))",
    "derivation": [
      "The series stiffness is K = kh/(k + h). A change in overlap of ±d changes the settled force by ±Kd after the controller update.",
      "Let A be the force error at the higher patch and B at the lower one. The specified order gives A = rB + Kd and B = rA − Kd.",
      "Adding gives A + B = 0 because r < 1. Substitute B = −A to obtain A(1 + r) = Kd. The two-step error multiplier r² is below one, so the cycle attracts nearby states while contact holds."
    ],
    "check": "With a perfect correction at every update, each new patch still introduces its full force disturbance. For positive r part of the previous opposite error remains.",
    "positive": "khrd",
    "hint": "Name the two alternating errors separately. Write the controller update first and apply the surface change afterward.",
    "errors": [
      {
        "expression": "k*h*d/((k+h)*(1-r))",
        "why": "This accumulates a disturbance of the same sign every step. The change to the lower patch removes overlap."
      },
      {
        "expression": "r*k*h*d/((k+h)*(1+r))",
        "why": "This lets the controller reduce the new patch disturbance before the measurement. The specified measurement sees that disturbance before the next correction."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 35000,
          "h": 92000,
          "r": 0.42,
          "d": 0.00012
        },
        "result": 2.1426194965065988
      },
      {
        "values": {
          "k": 48000,
          "h": 15000,
          "r": 0.75,
          "d": 0.0003
        },
        "result": 1.9591836734693875
      }
    ],
    "edition": "e667bbe056ae"
  },
  {
    "course": "robotics",
    "week": "13",
    "title": "Identify wheel spacing from a marker chord",
    "prompt": "A differential-drive base rolls without slip in a left turn at constant curvature. The ratio p of right to left forward wheel travel is known, but neither distance nor yaw change is recorded. In the initial body frame, +x points forward and +y left. A marker starts a meters ahead of the axle midpoint on the centerline. An external tracker measures its displacement (x,y) in that same initial frame. Recover the distance between the wheel contact lines. Both wheels move forward throughout.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Marker offset ahead of the axle, positive"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Right travel divided by left travel, greater than one"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Positive forward component of the marker displacement"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Positive leftward component of the marker displacement"
      }
    ],
    "quantity": "Wheel track width",
    "unit": "m",
    "expected": "(x^2+y^2+2*a*x)*(p-1)/(y*(p+1))",
    "derivation": [
      "Put the initial axle midpoint at the origin. Write the turn center as (0,R). The marker travels on a circle from (a,0) to (a + x,y).",
      "Cancel the squared turn radius and solve for R. The offset contributes a cross term because the measured vector is a displacement from the marker’s own start.",
      "Both wheels sweep the same angle. With wheel spacing b, their distances are proportional to their radii. Solve the ratio for b and substitute R."
    ],
    "stepMath": [
      "a^2+R^2=(a+x)^2+(y-R)^2",
      "2Ry=2ax+x^2+y^2",
      "p=\\frac{R+b/2}{R-b/2}"
    ],
    "check": "A marker at the axle midpoint removes the offset term. With a marker farther forward, using the midpoint formula on the same chord would underestimate the turning radius and the inferred track width.",
    "positive": "apxy",
    "hint": "The fixed center of the turn lies on the initial axle line. Equate squared distances from it to the initial and final marker positions before using the wheel ratio.",
    "errors": [
      {
        "expression": "(x^2+y^2)*(p-1)/(y*(p+1))",
        "why": "This starts the chord at the axle midpoint. The tracked marker starts ahead of that point, so its final forward coordinate is a + x."
      },
      {
        "expression": "(x^2+y^2+2*a*x)*(p-1)/(2*y*(p+1))",
        "why": "This gives the distance from one wheel to the centerline. The requested spacing runs from one wheel to the other."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.2,
          "p": 1.6,
          "x": 0.44,
          "y": 0.28
        },
        "result": 0.3692307692307694
      },
      {
        "values": {
          "a": 0.4,
          "p": 3,
          "x": 0.11,
          "y": 0.13
        },
        "result": 0.45000000000000007
      }
    ],
    "edition": "ab6df4907859"
  },
  {
    "course": "robotics",
    "week": "14",
    "title": "Choose a forearm for the weakest posture of a transfer",
    "prompt": "A planar transfer arm has a fixed first link a and a selectable positive forearm length b. The point tip follows a continuous path whose distance from the shoulder covers exactly the interval from r to s. Both joints have full rotation and tool heading is free. Ignore obstacles and actuator limits for this geometry screen. Among lengths that reach the whole path, choose b to maximize the minimum squared determinant of the tip position Jacobian. Give the optimal length squared. The specified inequalities ensure that both extremes matter.",
    "givenMath": [
      "0<r<s,\\qquad s-r<2a,\\qquad s^2-r^2>4a^2",
      "\\rho^2=a^2+b^2+2ab\\cos q_2,\\qquad \\det J=ab\\sin q_2"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "First link length, positive"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Minimum positive tip radius"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Maximum tip radius, greater than r under the stated conditions"
      }
    ],
    "quantity": "Optimal squared forearm length",
    "unit": "m^2",
    "expected": "(r^2+s^2)/2-a^2",
    "derivation": [
      "Let z = b² and u be the squared tip radius. The squared determinant is a concave quadratic in u. Its minimum on this interval occurs at an endpoint.",
      "The two endpoint values agree when a² + z sits halfway between the two squared radii. Below that choice the outer radius is worse. Above it the inner radius is worse.",
      "At the crossing the outer value still increases with z, while the inner value decreases because the squared-radius span exceeds 4a². Concavity in z makes this crossing optimal.",
      "The reach span is shorter than 2a, so some b strictly between s − a and r + a reaches both extremes without a singularity. The optimum does at least as well. Return the crossing value of z in square meters."
    ],
    "stepMath": [
      "F(u,z)=a^2b^2\\sin^2 q_2=a^2z-\\tfrac14(u-a^2-z)^2",
      "F(s^2,z)-F(r^2,z)=\\frac{s^2-r^2}{2}\\left(a^2+z-\\frac{r^2+s^2}{2}\\right)",
      "\\frac{\\partial F}{\\partial z}=\\frac{a^2+u-z}{2}",
      null
    ],
    "check": "At the optimum both extreme radii have the same determinant magnitude and every intermediate radius has a larger one. The two inverse branches give opposite determinant signs. Joint limits, clearance and torque still need independent checks.",
    "positive": "ars",
    "hint": "Use the cosine law to remove the elbow angle from the determinant squared. Regard it first as a function of squared radius and then as a function of squared forearm length.",
    "errors": [
      {
        "expression": "a^2+r^2",
        "why": "This optimizes the inner radius alone. In the specified regime the outer radius is still weaker there, and increasing the forearm length improves the worst posture."
      },
      {
        "expression": "(r+s)^2/4-a^2",
        "why": "This centers the ordinary radius. The determinant penalty is quadratic in the difference of squared radii, so balance those two squared-radius deviations instead."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.2,
          "r": 0.3,
          "s": 0.58
        },
        "result": 0.1732
      },
      {
        "values": {
          "a": 0.16,
          "r": 0.5,
          "s": 0.73
        },
        "result": 0.36584999999999995
      }
    ],
    "edition": "fcc6ac8519e3"
  }
] satisfies Application[]
