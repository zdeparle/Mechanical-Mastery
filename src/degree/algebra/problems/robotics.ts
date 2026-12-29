import type {Application} from '../check'

export default [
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
  }
] satisfies Application[]
