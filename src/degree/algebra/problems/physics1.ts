import type {Application} from '../check'

export default [
  {
    "course": "physics1",
    "week": "01",
    "title": "Recover an initial acceleration",
    "prompt": "During a straight run of duration T, acceleration varies linearly with elapsed time. The encoder reports signed displacement d. Independent readings give initial and final signed velocities u and v in the same fixed frame. Find the acceleration at the start of the run. A reversal during the run is allowed.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive elapsed time"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Signed displacement"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Signed initial velocity"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed final velocity"
      }
    ],
    "quantity": "Signed initial acceleration",
    "unit": "m/s^2",
    "expected": "6*d/T^2-(4*u+2*v)/T",
    "derivation": [
      "Write the initial acceleration as a and the constant rate of change of acceleration as j. Integrate the acceleration over the run to obtain the change in velocity.",
      "Integrate the velocity once more. Displacement counts motion in the reverse direction with a negative sign.",
      "Scale the equations so both contain jT. Subtract the velocity equation from the displacement equation in these scaled forms. The slope cancels and one copy of the initial acceleration remains."
    ],
    "check": "For constant acceleration the measured displacement is (u + v)T/2. The formula reduces to (v − u)/T.",
    "positive": "T",
    "hint": "Give acceleration an unknown intercept and slope. Integrate once for velocity and once more for signed displacement.",
    "errors": [
      {
        "expression": "(v-u)/T",
        "why": "This is the mean acceleration over the run. A linear acceleration reaches that value halfway through, even when its initial value is quite different."
      },
      {
        "expression": "2*(d-u*T)/T^2",
        "why": "This recovers the constant acceleration that would reproduce the measured displacement. A changing acceleration must also reproduce the measured final velocity."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 3,
          "d": 8,
          "u": -2,
          "v": 5
        },
        "result": 4.666666666666666
      },
      {
        "values": {
          "T": 2,
          "d": -6,
          "u": 1,
          "v": -4
        },
        "result": -7
      }
    ],
    "edition": "37ee61062490",
    "stepMath": [
      "v-u=aT+\\frac{jT^2}{2}",
      "d-uT=\\frac{aT^2}{2}+\\frac{jT^3}{6}",
      "\\begin{aligned}\\frac{6(d-uT)}{T^2}&=3a+jT\\\\[4pt]\\frac{2(v-u)}{T}&=2a+jT\\end{aligned}"
    ]
  },
  {
    "course": "physics1",
    "week": "02",
    "title": "A moving height gate",
    "prompt": "A bead leaves the origin moving right with horizontal component u and an unknown upward component. A gate starts a distance d to the right and moves right at constant speed v. Its opening stays at height h above the origin. The bead passes through the opening in free flight. Under uniform downward gravity g, find its signed vertical velocity there. Take up positive and neglect air resistance.",
    "variables": [
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Horizontal bead speed, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Gate speed, 0 < v < u"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive initial horizontal separation"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Positive opening height"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Positive gravitational acceleration magnitude"
      }
    ],
    "quantity": "Signed vertical crossing velocity",
    "unit": "m/s",
    "expected": "h*(u-v)/d-g*d/(2*(u-v))",
    "derivation": [
      "The bead closes the horizontal gap at a positive relative speed. The gate’s motion increases the time to reach it.",
      "The vertical acceleration is constant. The mean vertical velocity lies halfway between the initial and final values.",
      "The final velocity is half the total velocity change below the mean. Substitute the flight time. A negative result means the bead is descending at the gate."
    ],
    "check": "At h = gt²/2 the opening lies at the apex. A lower opening for the same crossing time is reached on descent.",
    "positive": "uvdhg",
    "hint": "Use horizontal relative motion to obtain a common arrival time. How does vertical velocity at arrival compare with its mean over that time?",
    "errors": [
      {
        "expression": "h*(u-v)/d+g*d/(2*(u-v))",
        "why": "This is the vertical launch speed. Gravity lowers it during the flight, so the crossing component lies below the time average."
      },
      {
        "expression": "h*u/d-g*d/(2*u)",
        "why": "This predicts arrival at the gate’s starting position. The opening moves right throughout the flight."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 5,
          "v": 2,
          "d": 6,
          "h": 8,
          "g": 10
        },
        "result": -6
      },
      {
        "values": {
          "u": 9,
          "v": 3,
          "d": 6,
          "h": 20,
          "g": 9.8
        },
        "result": 15.1
      }
    ],
    "edition": "f2453f2e56c0",
    "stepMath": [
      "t=\\frac{d}{u-v}",
      "\\frac ht=\\frac{v_{y,0}+v_{y,f}}2,\\qquad v_{y,f}-v_{y,0}=-gt",
      "v_{y,f}=\\frac ht-\\frac{gt}{2}"
    ]
  },
  {
    "course": "physics1",
    "week": "03",
    "title": "Read a cut through a hanging cable",
    "prompt": "A straight vertical cable of length L lifts a point mass m. Measure x upward from the load. The cable’s mass per unit length varies as shown. Every point accelerates upward at a. The cable stays taut and stretches negligibly. Find the tension at x = s under downward gravity. Ignore drag.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Total length, positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Load mass, positive"
      },
      {
        "name": "q",
        "unit": "kg/m",
        "meaning": "Positive mass per length at the bottom"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Nonnegative density gradient parameter"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Section coordinate with 0 < s < L"
      },
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Positive upward acceleration"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Positive gravitational acceleration magnitude"
      }
    ],
    "quantity": "Tension at the section",
    "unit": "N",
    "expected": "(m+q*s+q*k*s^2/(2*L))*(g+a)",
    "derivation": [
      "Cut the free-body diagram at s. The section pulls up on the point mass and the portion of cable below the cut. Only that group belongs in this balance.",
      "Integrate the density. Using the value at the cut for the whole segment would overcount the extra cable mass when k is positive.",
      "The cable and the point mass share the same acceleration. The tension has to support their combined weight and provide the upward net force."
    ],
    "check": "For uniform cable k = 0, tension increases by q(g + a) per metre up the cable. For negligible cable mass the same tension m(g + a) acts throughout.",
    "positive": "Lmqsag",
    "hint": "Isolate everything below the cut. Find that mass before balancing the external forces on it.",
    "errors": [
      {
        "expression": "m*(g+a)",
        "why": "This is the pull on the point load alone. At a section above it, the cable must support and accelerate the intervening length as well."
      },
      {
        "expression": "(m+q*s*(1+k*s/L))*(g+a)",
        "why": "The density at the section applies only there. For positive k this overestimates the mass below the cut by assigning the highest density to every slice."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 5,
          "m": 4,
          "q": 1,
          "k": 2,
          "s": 3,
          "a": 1,
          "g": 9.8
        },
        "result": 95.04000000000002
      },
      {
        "values": {
          "L": 3,
          "m": 0.75,
          "q": 0.2,
          "k": 0.8,
          "s": 2,
          "a": 2,
          "g": 8
        },
        "result": 12.566666666666666
      }
    ],
    "edition": "28351535cb45",
    "givenMath": [
      "\\lambda(x)=q(1+kx/L),\\qquad 0\\le x\\le L"
    ],
    "stepMath": [
      "M=m+\\int_0^s\\lambda(x)\\,dx",
      "M=m+qs+\\frac{qks^2}{2L}",
      "F-Mg=Ma"
    ]
  },
  {
    "course": "physics1",
    "week": "04",
    "title": "Friction on the inside of a rotating drum",
    "prompt": "A point marker sticks to the inside vertical wall of a drum with a fixed vertical axis. At the instant in question it follows a horizontal circle of radius R with speed v and signed tangential acceleration a. Only gravity, the inward wall normal and isotropic static friction act. What is the square of the least static friction coefficient that permits sticking at this instant?",
    "variables": [
      {
        "name": "R",
        "unit": "m",
        "meaning": "Positive path radius"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Positive instantaneous speed"
      },
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Tangential acceleration along the motion, signed"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Positive downward gravity magnitude"
      }
    ],
    "quantity": "Minimum coefficient squared",
    "unit": "1",
    "expected": "R^2*(g^2+a^2)/v^4",
    "derivation": [
      "Call the marker mass m. The wall normal supplies all the radial force because the contact surface is vertical.",
      "Friction has a vertical component that balances gravity and a tangential component that changes the speed. Use their vector sum to find the contact demand.",
      "The smallest admissible coefficient puts the resultant at the friction limit. Divide by the squared normal force. The marker mass cancels."
    ],
    "check": "At steady speed the unsquared coefficient is gR/v². A change of speed in either direction raises the demand.",
    "positive": "Rvg",
    "hint": "Which force supplies the inward acceleration? Resolve the remaining contact force in the plane of the wall.",
    "errors": [
      {
        "expression": "g^2*R^2/v^4",
        "why": "This is sufficient at constant speed. A change in speed also needs a tangential friction component."
      },
      {
        "expression": "R^2*(g+a)^2/v^4",
        "why": "Vertical support and tangential acceleration require perpendicular friction components. Tangential deceleration cannot cancel the need for upward support."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 1.5,
          "v": 10,
          "a": -2,
          "g": 10
        },
        "result": 0.0234
      },
      {
        "values": {
          "R": 1,
          "v": 4,
          "a": 5,
          "g": 9.8
        },
        "result": 0.4728125000000001
      }
    ],
    "edition": "5f8a320bab1b",
    "stepMath": [
      "N=\\frac{mv^2}{R}",
      "|\\mathbf f|^2=(mg)^2+(ma)^2",
      "\\mu_{\\min}^2=\\frac{|\\mathbf f|^2}{N^2}"
    ]
  },
  {
    "course": "physics1",
    "week": "05",
    "title": "Average power from two synchronized records",
    "prompt": "During a run of duration T, a force acts at a point that follows the path below. Position and force components use the same fixed axes. Find the signed average mechanical power delivered by the force. Positive power adds energy to the moving body.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive horizontal advance"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Positive rise"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive duration"
      },
      {
        "name": "p",
        "unit": "N",
        "meaning": "Final positive horizontal component"
      },
      {
        "name": "q",
        "unit": "N",
        "meaning": "Positive magnitude of the downward component"
      }
    ],
    "quantity": "Mean mechanical power",
    "unit": "W",
    "expected": "(2*p*L/3-q*h)/T",
    "derivation": [
      "Differentiate both position components with respect to the common parameter. This gives the displacement of the point of application.",
      "Take the dot product before integrating. The downward component does negative work throughout the rise.",
      "Integrate over the whole trajectory, then divide the signed work by the duration of the run."
    ],
    "check": "The horizontal work is larger than pL/2 because the horizontal speed is largest when the force is largest. The vertical force always removes energy.",
    "positive": "LhTpq",
    "hint": "Pair each force component with its simultaneous velocity component before averaging.",
    "errors": [
      {
        "expression": "(p*L/2-q*h)/T",
        "why": "This uses the time-average horizontal force throughout the stroke. More horizontal displacement occurs late, when that force is larger."
      },
      {
        "expression": "2*p*L/3-q*h",
        "why": "This gives the signed work in joules. Average power compares that energy transfer with the elapsed time."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 2,
          "h": 1,
          "T": 3,
          "p": 4,
          "q": 9
        },
        "result": -1.2222222222222223
      },
      {
        "values": {
          "L": 5,
          "h": 1,
          "T": 1.2,
          "p": 2,
          "q": 1
        },
        "result": 4.722222222222222
      }
    ],
    "edition": "5372b89946aa",
    "givenMath": [
      "u=t/T,\\qquad 0\\le u\\le1",
      "\\mathbf r=(Lu^2,hu),\\qquad\\mathbf F=(pu,-q)"
    ],
    "stepMath": [
      "d\\mathbf r=(2Lu,h)\\,du",
      "dW=\\mathbf F\\cdot d\\mathbf r=(2pLu^2-qh)\\,du",
      "\\bar P=\\frac1T\\int_0^1(2pLu^2-qh)\\,du"
    ]
  },
  {
    "course": "physics1",
    "week": "06",
    "title": "Speed at a measured balance point",
    "prompt": "A mass on a straight horizontal guide starts from rest at x = 0. A constant rightward force acts against the restoring force shown below. The measured equilibrium lies at x = d. Ignore all losses. Find the speed squared at the first passage through equilibrium. Eliminate the unknown applied force from your answer.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive mass"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive linear coefficient"
      },
      {
        "name": "c",
        "unit": "N/m^2",
        "meaning": "Positive quadratic coefficient"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive equilibrium position"
      }
    ],
    "quantity": "Speed squared",
    "unit": "m^2/s^2",
    "expected": "(k*d^2+4*c*d^3/3)/m",
    "derivation": [
      "At equilibrium the forces cancel. Before the mass reaches d the resistance is smaller, so it continues gaining speed.",
      "The constant force supplies work equal to its magnitude times d. To find the energy stored in the spring, integrate the changing resistance.",
      "The difference becomes kinetic energy. Acceleration vanishes at the equilibrium point while speed reaches a maximum."
    ],
    "check": "As c tends to zero the result is kd²/m. Zero net force at equilibrium occurs at the fastest point of this pass.",
    "positive": "mkcd",
    "hint": "The measured balance fixes the unknown constant force. Integrate the net force from release to that position.",
    "errors": [
      {
        "expression": "(k*d^2+2*c*d^3/3)/m",
        "why": "This equates kinetic energy to the energy stored in the restoring element. The kinetic energy equals the work of the constant force minus that stored energy."
      },
      {
        "expression": "(k*d^2+c*d^3)/m",
        "why": "This replaces the net force curve with a straight line between its endpoints. The quadratic restoring term changes the area under that curve."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 1,
          "k": 23,
          "c": 7,
          "d": 0.2
        },
        "result": 0.9946666666666668
      },
      {
        "values": {
          "m": 0.4,
          "k": 7,
          "c": 90,
          "d": 2
        },
        "result": 2470
      }
    ],
    "edition": "c66d12d1d005",
    "givenMath": [
      "F_{\\rm restore}=-kx-cx^2,\\qquad x\\ge0"
    ],
    "stepMath": [
      "F_{\\rm applied}=kd+cd^2",
      "U=\\int_0^d(kx+cx^2)\\,dx=\\frac{kd^2}{2}+\\frac{cd^3}{3}",
      "\\frac12 mv^2=(kd+cd^2)d-U"
    ]
  },
  {
    "course": "physics1",
    "week": "07",
    "title": "Oblique impulse between two smooth pucks",
    "prompt": "Two smooth circular pucks of masses m and n collide on a frictionless horizontal plane. At contact the unit normal points from the first center to the second. Their incoming velocities and the normal are shown below. Use restitution coefficient e along this normal. Neglect external horizontal impulse and take the normal as fixed during contact. Find the signed x component of the impulse on the second puck.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "First puck mass, positive"
      },
      {
        "name": "n",
        "unit": "kg",
        "meaning": "Second puck mass, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Positive initial x speed of the first puck"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Positive initial y speed of the second puck with 4u < 3v"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Normal restitution coefficient, 0 ≤ e ≤ 1"
      }
    ],
    "quantity": "Impulse on puck two along positive x",
    "unit": "N*s",
    "expected": "3*(1+e)*m*n*(3*v-4*u)/(25*(m+n))",
    "derivation": [
      "Project the relative incoming velocity along the line of centers. The condition on u and v makes the closing speed positive.",
      "The normal impulse J pushes the second puck forward along the normal and the first backward. Their relative separation speed rises from −C to eC.",
      "Smooth contact leaves both tangential velocities unchanged. Project the normal impulse once more to obtain its x component on the second puck."
    ],
    "check": "At the grazing limit 3v = 4u the impulse tends to zero. With e = 0 the pucks leave with equal normal velocities, while their tangential velocities may still differ.",
    "positive": "mnvu",
    "hint": "Project the incoming relative velocity onto the line of centers. After applying restitution, project the impulse back onto x.",
    "errors": [
      {
        "expression": "(1+e)*m*n*(3*v-4*u)/(5*(m+n))",
        "why": "This gives the normal impulse magnitude. The requested x component uses the horizontal projection of that impulse."
      },
      {
        "expression": "3*(1+e)*m*n*(3*v+4*u)/(25*(m+n))",
        "why": "The second puck already moves partly away along the normal. Its projected speed reduces the rate at which the gap closes."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 3,
          "n": 4,
          "v": 5,
          "u": 0.8,
          "e": 0.75
        },
        "result": 4.248
      },
      {
        "values": {
          "m": 1,
          "n": 1,
          "v": 3,
          "u": 2,
          "e": 1
        },
        "result": 0.12
      }
    ],
    "edition": "6b9b7a4e79a5",
    "givenMath": [
      "\\mathbf v_1=(v,0),\\quad\\mathbf v_2=(0,u)",
      "\\hat{\\mathbf n}=(3/5,4/5)"
    ],
    "stepMath": [
      "C=(\\mathbf v_1-\\mathbf v_2)\\cdot\\hat{\\mathbf n}=\\frac{3v-4u}{5}",
      "J\\left(\\frac1m+\\frac1n\\right)=(1+e)C",
      "J_{2x}=\\frac35J"
    ]
  },
  {
    "course": "physics1",
    "week": "08",
    "title": "A disk with an offset opening",
    "prompt": "A uniform thin disk had mass M and radius R before a circular opening of radius r was cut through it. The opening center is distance d from the original center. An ideal fixed axis still passes through the original center perpendicular to the disk. Find the remaining mass moment of inertia about that axis. Neglect the shaft.",
    "variables": [
      {
        "name": "M",
        "unit": "kg",
        "meaning": "Positive mass before the cut"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Original radius, positive"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Hole radius, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Offset, with r < d and d + r < R"
      }
    ],
    "quantity": "Inertia about the fixed axis",
    "unit": "kg*m^2",
    "expected": "M*R^2/2-M*r^2*(d^2+r^2/2)/R^2",
    "derivation": [
      "Treat the removed material as a second disk of the original areal density. Its mass fraction is the ratio of the two circular areas.",
      "The missing disk has a known inertia about its center. Shift that inertia to the original shaft using the parallel-axis theorem.",
      "Subtract the missing inertia about that same fixed shaft. The mass center has shifted, but the axis in the question has stayed in place."
    ],
    "check": "For a given hole size, moving the hole farther from the original center removes a larger moment of inertia.",
    "positive": "MRrd",
    "hint": "First recover the mass of the missing disk from its area. Evaluate both disks about the same fixed axis before subtracting.",
    "errors": [
      {
        "expression": "M*R^2/2-M*r^4/(2*R^2)",
        "why": "This removes a concentric hole. The material actually removed also has inertia from the offset of its center."
      },
      {
        "expression": "M*R^2/2-M*r^2*d^2/R^2",
        "why": "This treats the removed material as a point at the hole center. Its spread about that center contributes an additional moment."
      }
    ],
    "samples": [
      {
        "values": {
          "M": 3,
          "R": 0.2,
          "r": 0.05,
          "d": 0.09
        },
        "result": 0.05824687500000001
      },
      {
        "values": {
          "M": 5,
          "R": 0.6,
          "r": 0.025,
          "d": 0.4
        },
        "result": 0.8986083984375
      }
    ],
    "edition": "a5e9e99d9888",
    "stepMath": [
      "m=M\\frac{r^2}{R^2}",
      "I_{\\rm hole}=\\frac{mr^2}{2}+md^2",
      "I_{\\rm left}=\\frac{MR^2}{2}-I_{\\rm hole}"
    ]
  },
  {
    "course": "physics1",
    "week": "09",
    "title": "Heat generated as a spinning wheel catches a belt",
    "prompt": "A balanced wheel with central inertia b m R² is free to translate on a horizontal belt held at constant signed speed u. Rightward translation and counterclockwise rotation are positive. Initially the center velocity is v and the spin is w. The wheel stays upright. Sliding friction acts until the rim matches the belt, with no other horizontal force, external couple or loss. Find the mechanical energy dissipated at the interface, including heat generated in both bodies.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive wheel mass"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Positive rolling radius"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive inertia factor, at most one"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Signed belt velocity"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial center velocity"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Signed initial spin in radians per second"
      }
    ],
    "quantity": "Total contact dissipation",
    "unit": "J",
    "expected": "m*b*(v+R*w-u)^2/(2*(1+b))",
    "derivation": [
      "Work in the inertial frame of the belt. A positive counterclockwise spin moves the bottom of the wheel to the right. A signed horizontal impulse J changes both translation and spin.",
      "Set the final slip to zero. Both changes in rim velocity contribute with the same sign, so the impulse opposes the initial slip.",
      "The belt surface is stationary in this frame. Expand the change of kinetic energy using the two velocity increments. Substitute J and change the sign of the result to find the energy dissipated at the interface."
    ],
    "check": "When the starting contact velocity matches the belt, no heat is generated. Reversing all three velocities preserves the predicted loss.",
    "positive": "mRb",
    "hint": "Work in the frame moving with the belt. The same horizontal impulse changes both the center velocity and the angular velocity.",
    "errors": [
      {
        "expression": "m*b*(v-R*w-u)^2/(2*(1+b))",
        "why": "At the bottom of a wheel, positive counterclockwise spin moves the rim right relative to the center. Check the sign of that contribution before subtracting belt speed."
      },
      {
        "expression": "m*(v+R*w-u)^2/2",
        "why": "This allows friction to change the center speed alone. Its torque also changes the spin, so less impulse is needed to end slip."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 2,
          "R": 0.4,
          "b": 0.5,
          "u": 2,
          "v": 1,
          "w": 10
        },
        "result": 3
      },
      {
        "values": {
          "m": 3,
          "R": 0.35,
          "b": 0.8,
          "u": 1,
          "v": 0.5,
          "w": -3
        },
        "result": 1.6016666666666663
      }
    ],
    "edition": "f97648ac6799",
    "stepMath": [
      "\\begin{aligned}s&=v+Rw-u\\\\\\Delta v&=J/m,\\quad \\Delta w=JR/(bmR^2)\\end{aligned}",
      "0=s+\\frac Jm+\\frac{J}{bm}",
      "\\Delta K=Js+\\frac{J^2}{2m}\\left(1+\\frac1b\\right)"
    ]
  },
  {
    "course": "physics1",
    "week": "10",
    "title": "A tapered tie in a compliant fixture",
    "prompt": "A tapered axial tie of length L and Young’s modulus E connects in series with a fixture of stiffness k. The area varies as shown. Assume small linear strains, constant tension through both parts and negligible joint and end effects. Find the effective axial stiffness of the pair.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive tie length"
      },
      {
        "name": "a",
        "unit": "m^2",
        "meaning": "Positive area at the narrow end"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive fixture stiffness"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Positive Young’s modulus"
      }
    ],
    "quantity": "Effective axial stiffness",
    "unit": "N/m",
    "expected": "2*k*E*a/(2*E*a+k*L)",
    "derivation": [
      "Apply a tensile force P. Each slice carries the same force, so its strain increases where the cross section is smaller. Integrate the local strain over the original length.",
      "Let u = 1 + x/L. The range becomes one to two, and dx contributes a factor L.",
      "The fixture extends under the same force. Add the extensions, then divide the load by the total extension."
    ],
    "check": "For a very stiff fixture the pair approaches the tie stiffness 2Ea/L. At finite positive stiffness the pair is softer than either component.",
    "positive": "LakE",
    "hint": "Apply a trial tension to both parts. Integrate the strain over the original length, then include the fixture extension.",
    "errors": [
      {
        "expression": "2*E*a/L+k",
        "why": "This adds stiffnesses as for parallel paths sharing one extension. In the given series connection both parts carry the same force and their extensions add."
      },
      {
        "expression": "k*E*a/(E*a+k*L)",
        "why": "This uses the narrow-end area over the whole tie. The larger sections farther along extend less under the same force."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 1,
          "a": 0.0001,
          "k": 2000000,
          "E": 70000000000
        },
        "result": 1750000
      },
      {
        "values": {
          "L": 1.5,
          "a": 0.0005,
          "k": 300000,
          "E": 200000000000
        },
        "result": 299326.5153404839
      }
    ],
    "edition": "d4a295f6ea7c",
    "givenMath": [
      "A(x)=a(1+x/L)^2,\\qquad 0\\le x\\le L"
    ],
    "stepMath": [
      "\\delta_{\\rm tie}=\\int_0^L\\frac{P}{EA(x)}\\,dx",
      "\\delta_{\\rm tie}=\\frac{PL}{Ea}\\int_1^2u^{-2}du=\\frac{PL}{2Ea}",
      "k_{\\rm eff}=\\frac{P}{\\delta_{\\rm tie}+P/k}"
    ]
  },
  {
    "course": "physics1",
    "week": "11",
    "title": "Area swept by an orbital radius",
    "prompt": "A small satellite follows a noncircular bound orbit under the gravity of a fixed spherical body. Its nearest and farthest center distances are p and q. Both lie outside the body. The gravitational parameter is u. Determine the square of the instantaneous area swept per unit time by the radius to the satellite. Ignore all other forces.",
    "variables": [
      {
        "name": "u",
        "unit": "m^3/s^2",
        "meaning": "Positive gravitational parameter"
      },
      {
        "name": "p",
        "unit": "m",
        "meaning": "Positive nearest center distance"
      },
      {
        "name": "q",
        "unit": "m",
        "meaning": "Farthest center distance, strictly greater than p"
      }
    ],
    "quantity": "Areal speed squared",
    "unit": "m^4/s^2",
    "expected": "u*p*q/(2*(p+q))",
    "derivation": [
      "Let j denote angular momentum per unit mass. At the nearest and farthest points the radial velocity is zero. Conservation of angular momentum determines the two transverse speeds.",
      "Equate mechanical energy per unit mass at the two turning points. Factor the difference of squares. The two radii differ, so their reciprocal difference can be canceled.",
      "During a short interval the swept area approaches that of a triangle with height equal to the transverse displacement. Its area rate is one half of j. Square the entire rate."
    ],
    "check": "As q approaches p the result approaches up/4, consistent with circular speed squared u/p and area rate equal to half the radius times speed.",
    "positive": "upq",
    "hint": "At both turning radii the velocity is transverse. Write the same specific energy using one conserved angular momentum per unit mass.",
    "errors": [
      {
        "expression": "2*u*p*q/(p+q)",
        "why": "This is the square of specific angular momentum. The area swept in a short time is a triangle, giving a factor of one half before squaring."
      },
      {
        "expression": "u*(p+q)/8",
        "why": "This is the circular-orbit answer at the mean turning radius. A circle of that radius and the specified ellipse have different areas even though their periods agree."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 2000000000000,
          "p": 1000000,
          "q": 3000000
        },
        "result": 750000000000000000
      },
      {
        "values": {
          "u": 4000,
          "p": 3,
          "q": 4
        },
        "result": 3428.5714285714284
      }
    ],
    "edition": "450f90f69a5d",
    "stepMath": [
      "v_p=j/p,\\qquad v_q=j/q",
      "\\frac{j^2}{2}\\left(\\frac1{p^2}-\\frac1{q^2}\\right)=u\\left(\\frac1p-\\frac1q\\right)",
      "\\left(\\frac{dA}{dt}\\right)^2=\\frac{j^2}{4}"
    ]
  },
  {
    "course": "physics1",
    "week": "12",
    "title": "What a moving spring support changes",
    "prompt": "A horizontal mass is connected to a moving base by a spring and a viscous damper in parallel. Both forces depend on motion relative to the base. These are the only horizontal forces. For the linear system with the prescribed base motion below, find the square of the steady oscillation amplitude of the mass relative to the base.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive moving mass"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive spring stiffness"
      },
      {
        "name": "c",
        "unit": "N*s/m",
        "meaning": "Positive damping coefficient"
      },
      {
        "name": "A",
        "unit": "m",
        "meaning": "Positive amplitude of base motion"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Positive angular frequency in radians per second"
      }
    ],
    "quantity": "Relative amplitude squared",
    "unit": "m^2",
    "expected": "m^2*w^4*A^2/((k-m*w^2)^2+c^2*w^2)",
    "derivation": [
      "Let z be the mass displacement minus the base displacement. Newton’s law uses the absolute acceleration of the mass, while the spring and damper respond to relative motion.",
      "Collect the terms in z on the left. The imposed base acceleration becomes an equivalent harmonic force on the right.",
      "The stiffness and inertia components are in phase opposition. The damping component is a quarter cycle away. Add their squared amplitudes to relate the peak relative displacement Z to the applied force."
    ],
    "check": "When the base moves very slowly the mass follows it and relative amplitude tends to zero. At very high frequency the relative amplitude approaches A.",
    "positive": "mkcAw",
    "hint": "Write absolute displacement as base displacement plus relative displacement. Which term comes from differentiating the base motion twice?",
    "errors": [
      {
        "expression": "A^2*(k^2+c^2*w^2)/((k-m*w^2)^2+c^2*w^2)",
        "why": "This gives the absolute displacement amplitude squared. At very low frequency the mass moves with the support, leaving almost no relative displacement."
      },
      {
        "expression": "m^2*w^2*A^2/((k-m*w^2)^2+c^2*w^2)",
        "why": "The input uses the base velocity amplitude here. Changing to relative motion introduces base acceleration, which carries one more factor of angular frequency before squaring."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 1,
          "k": 100,
          "c": 2,
          "A": 0.05,
          "w": 10
        },
        "result": 0.06250000000000001
      },
      {
        "values": {
          "m": 3,
          "k": 25,
          "c": 4,
          "A": 0.1,
          "w": 40
        },
        "result": 0.010093653243144676
      }
    ],
    "edition": "88147e4435fe",
    "givenMath": [
      "y(t)=A\\cos(wt)"
    ],
    "stepMath": [
      "m(\\ddot z+\\ddot y)=-kz-c\\dot z",
      "m\\ddot z+c\\dot z+kz=mw^2A\\cos(wt)",
      "Z^2[(k-mw^2)^2+(cw)^2]=(mw^2A)^2"
    ]
  },
  {
    "course": "physics1",
    "week": "13",
    "title": "Energy of a compact polynomial pulse",
    "prompt": "A single small pulse travels to the right on a lossless string of impedance Z. The transverse displacement at a fixed station follows the profile below and is zero outside the stated interval. What total energy passes the station?",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Positive peak displacement"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive pulse duration"
      },
      {
        "name": "Z",
        "unit": "kg/s",
        "meaning": "Positive characteristic impedance"
      }
    ],
    "quantity": "Energy crossing the station",
    "unit": "J",
    "expected": "512*Z*A^2/(105*T)",
    "derivation": [
      "Differentiate at the fixed station. The factor from the time variable gives velocity units. The velocity vanishes at the ends and changes sign at the center.",
      "For a wave traveling in one direction the power flux is impedance times transverse velocity squared. Substitute dt = T du.",
      "Expand the polynomial and integrate term by term. The positive and negative portions of the velocity both transmit energy in the same direction."
    ],
    "check": "Both halves transport energy in the same direction even though the transverse velocity reverses. At fixed height a longer pulse carries less energy.",
    "positive": "ATZ",
    "hint": "Differentiate the displacement at the station with respect to physical time. What happens to the sign of transverse velocity when power is formed?",
    "errors": [
      {
        "expression": "256*Z*A^2/(105*T)",
        "why": "This counts only half of the symmetric pulse. The transverse velocity reverses, but the second half transports the same positive energy as the first."
      },
      {
        "expression": "512*Z*A^2/105",
        "why": "Velocity contributes two inverse time factors when squared. Integration over passage time restores only one, leaving one inverse duration in the energy."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.0005,
          "T": 0.05,
          "Z": 0.5
        },
        "result": 0.00001219047619047619
      },
      {
        "values": {
          "A": 0.003,
          "T": 0.02,
          "Z": 1.5
        },
        "result": 0.003291428571428571
      }
    ],
    "edition": "627b8efee843",
    "givenMath": [
      "y(t)=16A u^2(1-u)^2",
      "u=t/T,\\quad 0\\le u\\le1"
    ],
    "stepMath": [
      "\\dot y=\\frac{32A}{T}u(1-u)(1-2u)",
      "E=\\frac{1024ZA^2}{T}\\int_0^1 u^2(1-u)^2(1-2u)^2\\,du",
      "\\frac13-\\frac64+\\frac{13}{5}-\\frac{12}{6}+\\frac47=\\frac1{210}"
    ]
  },
  {
    "course": "physics1",
    "week": "14",
    "title": "A tone reflected by a moving wall",
    "prompt": "A stationary microphone lies between a stationary source and a large flat wall, all on the same normal line. The wall approaches them head-on at constant speed u through still air. The source emits a continuous tone f. Assume normal incidence, one reflection and no other paths. The wall returns a wave at the incident frequency measured in its own frame. What positive beat frequency does the microphone measure between the direct tone and the echo?",
    "variables": [
      {
        "name": "f",
        "unit": "1/s",
        "meaning": "Emitted frequency in hertz, positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Approach speed, 0 < u < c and small compared with c"
      },
      {
        "name": "c",
        "unit": "m/s",
        "meaning": "Positive sound speed in the air"
      }
    ],
    "quantity": "Beat frequency",
    "unit": "1/s",
    "expected": "2*f*u/(c-u)",
    "derivation": [
      "On the outward trip the moving wall is a receiver. It meets successive crests faster than a stationary receiver does.",
      "On the return trip the wall acts as a source approaching the microphone. The wall emits the reflected crests at the rate it measured.",
      "The returning frequency is higher than the direct frequency. The microphone measures their difference as the beat rate."
    ],
    "check": "As the wall speed tends to zero the beat disappears. For small speeds the fractional shift is nearly twice the one-way value.",
    "positive": "fuc",
    "hint": "Treat the wall first as a moving receiver and then as a moving source. Choose the propagation direction afresh on the return leg.",
    "errors": [
      {
        "expression": "f*u/c",
        "why": "This is the frequency increase experienced by the moving wall as a receiver. The reflected crests are also emitted from successively closer positions."
      },
      {
        "expression": "2*f*u/c",
        "why": "This is the leading approximation at very small approach speed. The exact return path includes the motion of the reflecting surface between crests."
      }
    ],
    "samples": [
      {
        "values": {
          "f": 440,
          "u": 2,
          "c": 340
        },
        "result": 5.207100591715976
      },
      {
        "values": {
          "f": 128,
          "u": 0.5,
          "c": 320
        },
        "result": 0.40062597809076683
      }
    ],
    "edition": "d4b63de828ee",
    "stepMath": [
      "f_{\\rm wall}=f\\frac{c+u}{c}",
      "f_{\\rm echo}=f_{\\rm wall}\\frac c{c-u}",
      "f_{\\rm beat}=f_{\\rm echo}-f"
    ]
  }
] satisfies Application[]
