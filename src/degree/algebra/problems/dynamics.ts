import type {Application} from '../check'

export default [
  {
    "course": "dynamics",
    "week": "01",
    "title": "Acceleration at a moving template",
    "prompt": "A point follower runs in a curved template that translates horizontally without rotating. The guide maintains contact on either side. In fixed coordinates with y upward, the template imposes the relation below. Its vertex has fixed height H and changing horizontal coordinate X. The follower has horizontal coordinate x. At the instant of interest its signed offset is d = x − X. Given the independent horizontal motions of the follower and the template, derive the absolute vertical acceleration of the follower.",
    "variables": [
      {
        "name": "R",
        "unit": "m",
        "meaning": "Radius of curvature at the template vertex, strictly positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Signed offset of the follower from the vertex, positive rightward"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed follower velocity along x"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Signed template velocity along x"
      },
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Signed follower acceleration along x"
      },
      {
        "name": "b",
        "unit": "m/s^2",
        "meaning": "Signed template acceleration along x"
      }
    ],
    "quantity": "Vertical acceleration, upward positive",
    "unit": "m/s^2",
    "expected": "-((v-u)^2+d*(a-b))/R",
    "givenMath": [
      "y=H-\\frac{(x-X)^2}{2R}"
    ],
    "derivation": [
      "Treat the offset as a function of time. Use the two horizontal records in the same fixed coordinate system.",
      "Differentiate the shape once. The vertical velocity combines the local slope with the horizontal velocity relative to the template.",
      "Apply the product rule. The change of slope creates a term that is nonzero even at the vertex when the follower crosses it with relative speed."
    ],
    "stepMath": [
      "\\dot d=v-u,\\qquad\\ddot d=a-b",
      "\\dot y=-\\frac{d\\dot d}{R}",
      "\\ddot y=-\\frac{\\dot d^2+d\\ddot d}{R}"
    ],
    "check": "When the horizontal velocities and accelerations match, the follower stays at a fixed height to second order. At the vertex any nonzero relative speed produces downward acceleration, regardless of crossing direction.",
    "positive": "R",
    "hint": "Differentiate the separation from the moving vertex first. Even if the relative acceleration vanishes, the slope sampled by the moving follower can still change.",
    "errors": [
      {
        "expression": "-(v^2+d*(a-b))/R",
        "why": "The slope changes as the follower moves relative to the template. A common translation of both bodies cannot by itself produce vertical acceleration."
      },
      {
        "expression": "-d*(a-b)/R",
        "why": "This differentiates the relative speed but holds the local slope fixed. At the vertex the slope vanishes, yet its time derivative can remain nonzero."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 0.3,
          "d": 0.12,
          "v": 0.8,
          "u": 0.3,
          "a": -0.2,
          "b": 0.4
        },
        "result": -0.5933333333333789
      },
      {
        "values": {
          "R": 0.45,
          "d": -0.1,
          "v": -0.2,
          "u": 0.32,
          "a": 3,
          "b": -0.5
        },
        "result": 0.17688888888887086
      }
    ],
    "edition": "21ed141b00b2"
  },
  {
    "course": "dynamics",
    "week": "02",
    "title": "Hold the side load through a tightening bend",
    "prompt": "A carrier runs forward on a level curve. Its radius of curvature decreases linearly with arc length from R at entry to r at exit over length L, with R > r. A smooth guide supplies the full inward normal force N, which must remain constant. A separate resistance D opposes the motion tangentially. Assuming the entry speed already meets the side-load requirement, derive the signed tangential force that a reversible drive must apply throughout the bend. Ignore other in-plane forces.",
    "variables": [
      {
        "name": "R",
        "unit": "m",
        "meaning": "Entry radius, strictly positive"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Exit radius below R, strictly positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Length of the bend, strictly positive"
      },
      {
        "name": "N",
        "unit": "N",
        "meaning": "Required inward force, strictly positive"
      },
      {
        "name": "D",
        "unit": "N",
        "meaning": "Constant opposing force, strictly positive"
      }
    ],
    "quantity": "Tangential drive force, forward positive",
    "unit": "N",
    "expected": "D+N*(r-R)/(2*L)",
    "derivation": [
      "Let s be distance from entry and m the carrier mass. The inward force fixes a speed profile. Radius is linear in s, so speed squared is linear too.",
      "Since ds/dt is v, differentiating the squared speed with respect to s gives twice the tangential acceleration. Mass cancels from the required net force.",
      "The existing resistance already supplies some or all of the required deceleration. Include it when solving for the drive force. A negative force means the drive must brake."
    ],
    "stepMath": [
      "\\rho(s)=R+(r-R)s/L,\\qquad mv^2=N\\rho(s)",
      "ma_t=\\frac{m}{2}\\frac{d(v^2)}{ds}=\\frac{N(r-R)}{2L}",
      "F-D=ma_t"
    ],
    "check": "If the radii coincide, speed stays constant and the drive simply offsets D. If D alone supplies the required deceleration, the carrier can coast through the bend at the prescribed side load.",
    "positive": "RrLND",
    "hint": "Express speed squared in terms of the local radius. Which derivative with respect to arc length gives tangential acceleration?",
    "errors": [
      {
        "expression": "D+N*(R-r)/(2*L)",
        "why": "This speeds the carrier up as the bend tightens. A smaller radius needs a lower speed when the guide force must remain fixed."
      },
      {
        "expression": "D+N*(r-R)/L",
        "why": "Differentiate v squared carefully. The spatial derivative of v² is twice the tangential acceleration."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 6,
          "r": 2,
          "L": 10,
          "N": 300,
          "D": 25
        },
        "result": -35.00000000000002
      },
      {
        "values": {
          "R": 8,
          "r": 5,
          "L": 15,
          "N": 220,
          "D": 40
        },
        "result": 18.000000000000007
      }
    ],
    "edition": "fa7de51e0f93"
  },
  {
    "course": "dynamics",
    "week": "03",
    "title": "A coasting arm with a sliding mass",
    "prompt": "A horizontal arm can turn freely about a fixed vertical axis. A point slider moves outward in its smooth radial slot. The actuator applies only radial force and there is no external moment about the shaft. Find the signed transverse force of the slot on the slider, positive in the counterclockwise direction viewed from above.",
    "variables": [
      {
        "name": "I",
        "unit": "kg*m^2",
        "meaning": "Arm inertia about the shaft, positive and constant"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Slider mass, positive"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Instantaneous radius, positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Outward speed, positive"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Signed arm angular speed in radians per second, counterclockwise positive"
      }
    ],
    "quantity": "Transverse slot force",
    "unit": "N",
    "expected": "2*m*u*w*I/(I+m*r^2)",
    "derivation": [
      "Call the transverse force F and the arm’s signed angular acceleration α. The opposite force acts on the arm at radius r, giving Iα = −rF.",
      "The slider accelerates transversely at rα + 2uw. Its balance is F = m(rα + 2uw).",
      "Eliminate α. Moving the recoil term to the left gives F(1 + mr²/I) = 2muw. The positive total inertia makes the result unique."
    ],
    "check": "If the arm has very large inertia, its angular speed barely changes and the force approaches 2muw. A lighter arm slows more readily and needs less transverse force.",
    "positive": "Imru",
    "hint": "Write one transverse force equation for the slider and one moment equation for the bare arm. Which signs go with the action and reaction?",
    "errors": [
      {
        "expression": "2*m*u*w",
        "why": "This would hold at fixed angular speed. Here the slot transmits a reaction moment to a free arm, so part of the transverse acceleration disappears as the arm slows."
      },
      {
        "expression": "2*m*u*w*I/(I+m*r^2)*(-1)",
        "why": "That is the slider’s force on the arm. The force on the outward slider points along the rotation because it must gain angular momentum as the arm gives some up."
      }
    ],
    "samples": [
      {
        "values": {
          "I": 0.15,
          "m": 2,
          "r": 0.25,
          "u": 0.4,
          "w": 8
        },
        "result": 6.981818181818181
      },
      {
        "values": {
          "I": 1.2,
          "m": 4,
          "r": 0.3,
          "u": 0.65,
          "w": -5
        },
        "result": -20
      }
    ],
    "edition": "de9b924026fc"
  },
  {
    "course": "dynamics",
    "week": "04",
    "title": "Keep a shuttle moving through a force reversal",
    "prompt": "A shuttle on a level track moves from x = 0 to x = 2L. Its calibrated net force along increasing x is given below and all losses are included in that record. Speed must stay at least u everywhere, including between the endpoints. With constant mass m, derive the least possible squared entry speed. Assume a point mass and forward motion.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Distance to the force reversal, strictly positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Scale length in the force law, strictly positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Force gradient scale, strictly positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Minimum permitted forward speed, strictly positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Shuttle mass, strictly positive"
      }
    ],
    "quantity": "Minimum squared entry speed",
    "unit": "m^2/s^2",
    "expected": "u^2+k*L^2*(3*a+L)/(3*a*m)",
    "givenMath": [
      "F(x)=k(x-L)(1+x/a)"
    ],
    "derivation": [
      "The second force factor stays positive. The shuttle loses kinetic energy until x = L and then regains energy. Its smallest speed occurs at the interior force reversal.",
      "The entry energy must cover the work deficit to that point. Integrate the resisting force only over the interval where it opposes the motion.",
      "Set the speed at the minimum to u. A smaller entry speed would violate the limit there even if the exit speed were high enough."
    ],
    "stepMath": [
      "\\frac{d}{dx}\\left(\\tfrac12 mv^2\\right)=F(x)",
      "-\\int_0^L F(x)\\,dx=k\\int_0^L (L-x)(1+x/a)\\,dx=k\\left(\\frac{L^2}{2}+\\frac{L^3}{6a}\\right)",
      "\\tfrac12 m(v_0^2-u^2)=-\\int_0^L F(x)\\,dx"
    ],
    "check": "As a grows large the resisting force approaches a triangle from kL to zero. Its area is kL²/2, which raises the required squared entry speed by kL²/m.",
    "positive": "Lakum",
    "hint": "Identify where cumulative work is smallest. Would work over the entire trip detect the most severe drop in speed?",
    "errors": [
      {
        "expression": "u^2-4*k*L^3/(3*a*m)",
        "why": "This matches the exit speed to u using net work over the whole stroke. The assisting force after the reversal arrives too late to maintain the minimum speed earlier."
      },
      {
        "expression": "u^2+k*L^2/m",
        "why": "The triangular part of the force law is only the first term. The factor that grows with x adds resistance before the shuttle reaches L."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.6,
          "a": 0.3,
          "k": 120,
          "u": 3.4,
          "m": 12
        },
        "result": 17.56
      },
      {
        "values": {
          "L": 0.16,
          "a": 0.8,
          "k": 240,
          "u": 1.2,
          "m": 8
        },
        "result": 2.2592000000000003
      }
    ],
    "edition": "96ce9b361fd8"
  },
  {
    "course": "dynamics",
    "week": "05",
    "title": "Size a spring after two different impacts",
    "prompt": "On a smooth level track a striker of mass m moving at speed u hits a stationary shuttle of mass M directly with normal restitution e. Assume m < eM so the striker rebounds clear. The shuttle later strikes and latches to a stationary buffer carriage of mass B attached to an initially relaxed spring. Treat each impact as brief, with negligible spring impulse. The latched pair then compresses the spring without losses. Find the square of the maximum compression. All motion is along the track and rotation is negligible.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Striker mass, strictly positive"
      },
      {
        "name": "M",
        "unit": "kg",
        "meaning": "Shuttle mass, strictly positive"
      },
      {
        "name": "B",
        "unit": "kg",
        "meaning": "Buffer carriage mass, strictly positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Incoming striker speed, strictly positive"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "First restitution coefficient, strictly positive and below one"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Spring stiffness, strictly positive"
      }
    ],
    "quantity": "Squared peak spring compression",
    "unit": "m^2",
    "expected": "M^2*m^2*(1+e)^2*u^2/(k*(M+B)*(m+M)^2)",
    "derivation": [
      "Write v for the speed gained by the shuttle and z for the signed striker velocity after the first impact. Use momentum and restitution together.",
      "The buffer catches the shuttle. Combine them for the short second impulse. Their shared speed V follows from momentum conservation during latching.",
      "After the latch engages the two masses move together. At maximum compression x both stop momentarily, so the spring holds their post-latch kinetic energy."
    ],
    "stepMath": [
      "mu=mz+Mv,\\qquad v-z=eu,\\qquad v=\\frac{(1+e)mu}{m+M}",
      "(M+B)V=Mv",
      "kx^2=(M+B)V^2"
    ],
    "check": "For a very heavy buffer the same incoming shuttle momentum gives a much smaller shared speed. The squared compression falls in inverse proportion to the combined moving mass.",
    "positive": "mMBuek",
    "hint": "Separate the two impacts from the later compression. Which velocities enter restitution, and which bodies share the speed when the spring starts doing appreciable work?",
    "errors": [
      {
        "expression": "M*m^2*(1+e)^2*u^2/(k*(m+M)^2)",
        "why": "This sends the shuttle’s entire kinetic energy into the spring. Latching the stationary buffer reduces the energy available for compression."
      },
      {
        "expression": "M^2*m^2*e^2*u^2/(k*(M+B)*(m+M)^2)",
        "why": "Restitution relates relative speeds. The shuttle speed depends on the incoming momentum as well as the separation speed. It would still move if e were zero."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.25,
          "M": 1.2,
          "B": 1.8,
          "u": 4.5,
          "e": 0.62,
          "k": 1800
        },
        "result": 0.00042127705112960756
      },
      {
        "values": {
          "m": 0.6,
          "M": 1.6,
          "B": 0.55,
          "u": 1.9,
          "e": 0.8,
          "k": 2600
        },
        "result": 0.0003984166767693195
      }
    ],
    "edition": "3152edc6c181"
  },
  {
    "course": "dynamics",
    "week": "06",
    "title": "Reconstruct a hidden marker speed",
    "prompt": "In a fixed right-handed xy frame a plate moves in its plane. Two probes read signed x velocities u at (0,−h) and v at (0,h). At (a,0) another reads signed velocity p projected onto the unit direction (3/5,4/5). Find the signed y velocity at (b,0) at this same instant. All four locations are material points of the rigid plate.",
    "variables": [
      {
        "name": "h",
        "unit": "m",
        "meaning": "Half the vertical probe spacing, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Horizontal coordinate of the diagonal probe, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Horizontal coordinate of the hidden point, greater than a"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Lower probe reading along +x"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Upper probe reading along +x"
      },
      {
        "name": "p",
        "unit": "m/s",
        "meaning": "Reading along the specified diagonal"
      }
    ],
    "quantity": "Hidden point velocity along +y",
    "unit": "m/s",
    "expected": "(5*p-3*(u+v)/2)/4+(b-a)*(u-v)/(2*h)",
    "derivation": [
      "Write U for the x velocity at the origin. The lower and upper probe readings are U + wh and U − wh for counterclockwise angular speed w. Their mean gives U and their difference gives 2wh.",
      "All points on the x axis have horizontal velocity U. The projection at (a,0) therefore gives vertical velocity (5p − 3U)/4 there.",
      "Moving from a to b increases the signed y velocity by w(b − a). Only the nonzero vertical spacing is needed to recover w."
    ],
    "check": "For equal horizontal readings the plate is translating at that instant. Then a and b drop out, yet the diagonal probe still distinguishes upward from downward travel.",
    "positive": "hab",
    "hint": "Average the two horizontal readings. Which part of the diagonal reading can you explain using that average alone?",
    "errors": [
      {
        "expression": "(5*p-3*(u+v)/2)/4+(b-a)*(v-u)/(2*h)",
        "why": "The speed difference has the wrong sign. A positive counterclockwise spin adds x velocity at the lower point and subtracts it at the upper point."
      },
      {
        "expression": "5*p/4+(b-a)*(u-v)/(2*h)",
        "why": "This treats the diagonal reading as if only vertical motion contributes. Even pure horizontal translation gives a nonzero reading on the diagonal probe."
      }
    ],
    "samples": [
      {
        "values": {
          "h": 0.05,
          "a": 0.08,
          "b": 0.22,
          "u": 0.4,
          "v": -0.2,
          "p": 0.3
        },
        "result": 1.1400000000000001
      },
      {
        "values": {
          "h": 0.22,
          "a": 0.04,
          "b": 0.3,
          "u": -1,
          "v": 0.2,
          "p": -0.1
        },
        "result": -0.5340909090909091
      }
    ],
    "edition": "56fde6200b7b"
  },
  {
    "course": "dynamics",
    "week": "07",
    "title": "Find rail rotation without measuring base motion",
    "prompt": "Two independent sleeves slide on one straight rail in planar motion. At this instant the rail lies along +x, the second sleeve is d to the right of the first and the rail has signed angular velocity w. Their velocities relative to the rail are u and v along x. Cameras report absolute y accelerations A and B. The support translation and the two sliding accelerations are unknown. Find the signed angular acceleration of the rail. Take y up and counterclockwise positive.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Separation of the two sleeves, strictly positive"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Signed rail angular velocity"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "First sleeve speed relative to the rail, signed along x"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Second sleeve speed relative to the rail, signed along x"
      },
      {
        "name": "A",
        "unit": "m/s^2",
        "meaning": "Signed y acceleration of the first sleeve"
      },
      {
        "name": "B",
        "unit": "m/s^2",
        "meaning": "Signed y acceleration of the second sleeve"
      }
    ],
    "quantity": "Rail angular acceleration, counterclockwise positive",
    "unit": "rad/s^2",
    "expected": "(B-A-2*w*(v-u))/d",
    "derivation": [
      "Write the relative position as the changing separation times a unit vector along the rail. Translation drops out. The separation rate is the difference of the two sliding velocities.",
      "Differentiate twice. Along the normal, angular acceleration contributes through the current separation. Two product-rule terms contribute through its rate of change.",
      "At this pose the normal points along +y. Subtract the sliding contribution before dividing by separation. Neither unknown sliding acceleration enters that component."
    ],
    "stepMath": [
      "\\mathbf r_{21}=d\\,\\mathbf e,\\qquad\\dot d=v-u",
      "\\ddot{\\mathbf r}_{21}=(\\ddot d-dw^2)\\mathbf e+(d\\alpha+2w\\dot d)\\mathbf n",
      "B-A=d\\alpha+2w(v-u)"
    ],
    "check": "If both sleeves move along the rail at the same speed the angular acceleration is just the measured normal acceleration difference divided by d, even if their common sliding speed is large.",
    "positive": "d",
    "hint": "Track the vector from one sleeve to the other. Its length and direction both change. Which second-derivative terms point along y at this pose?",
    "errors": [
      {
        "expression": "(B-A)/d",
        "why": "The sleeves need not keep a fixed separation. Different sliding speeds give different Coriolis accelerations at the same angular velocity."
      },
      {
        "expression": "(B-A-w*(v-u))/d",
        "why": "The rate of separation contributes twice. It changes both the relative sliding term and the radius multiplying the rotational velocity."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.34,
          "w": 4,
          "u": -0.18,
          "v": 0.4,
          "A": 1.3,
          "B": 5.2
        },
        "result": -2.1764705882579243
      },
      {
        "values": {
          "d": 0.45,
          "w": -3,
          "u": 0.24,
          "v": -0.13,
          "A": -2.2,
          "B": 0.9
        },
        "result": 1.9555555555363524
      }
    ],
    "edition": "cf6deede0fbc"
  },
  {
    "course": "dynamics",
    "week": "08",
    "title": "A graded target wheel on an eccentric pivot",
    "prompt": "A thin circular target of mass M and radius R has axisymmetric mass per area D[1 + b(r/R)²] at distance r from the geometric center. The central density D is positive but has not been measured. The target turns about a light pivot through its rim, with the axis normal to the disk. Find the mass moment of inertia about this pivot using the measured mass and the grading coefficient b.",
    "variables": [
      {
        "name": "M",
        "unit": "kg",
        "meaning": "Measured disk mass, strictly positive"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Outer radius, strictly positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Fractional density increase at the rim, strictly positive"
      }
    ],
    "quantity": "Mass moment of inertia about the rim pivot",
    "unit": "kg*m^2",
    "expected": "M*R^2*(9+5*b)/(3*(2+b))",
    "derivation": [
      "Circular symmetry places the mass center at the geometric center. With u = r/R, a thin ring carries mass proportional to u times the local area density.",
      "Weight each ring by its squared radius to obtain the central inertia. Dividing by the mass equation eliminates D.",
      "The rim axis is parallel to the central axis. Add the translation term for the measured total mass."
    ],
    "stepMath": [
      "M=2\\pi DR^2\\int_0^1 u(1+bu^2)\\,du=2\\pi DR^2(1/2+b/4)",
      "I_G=2\\pi DR^4(1/4+b/6),\\qquad \\frac{I_G}{MR^2}=\\frac{1/4+b/6}{1/2+b/4}",
      "I_{\\rm rim}=I_G+MR^2"
    ],
    "check": "As b approaches zero, a uniform disk gives 1.5MR² about the rim. For very large b the factor tends to 5/3. It remains below the factor 2 of a thin ring with the same rim pivot.",
    "positive": "MRb",
    "hint": "Normalize the ring masses to the known total. Which axis passes through the mass center, and how far is the pivot from it?",
    "errors": [
      {
        "expression": "M*R^2*(3+2*b)/(3*(2+b))",
        "why": "This gives the central inertia. The requested pivot passes through the rim, one radius from the mass center."
      },
      {
        "expression": "M*R^2*(1.5+b/3)",
        "why": "This retains the central density of a uniform disk when adding the graded material. The measured mass already includes that material. Normalize the profile first."
      }
    ],
    "samples": [
      {
        "values": {
          "M": 2.6,
          "R": 0.19,
          "b": 0.8
        },
        "result": 0.14525952381116852
      },
      {
        "values": {
          "M": 0.45,
          "R": 0.085,
          "b": 3.5
        },
        "result": 0.005221704545581417
      }
    ],
    "edition": "f55798ffc7c2"
  },
  {
    "course": "dynamics",
    "week": "09",
    "title": "Aim the force to quiet one acceleration channel",
    "prompt": "A free rigid test plate moves in a horizontal plane. At this instant a marker lies a to the right and b above the mass center in a plan view with x right and y up. The plate has signed angular speed w. A rightward force F is the only in-plane load. Its line can be shifted to a signed height h from the mass center. What h makes the marker’s absolute x acceleration zero at this instant? Positive height is along +y. Use the central mass moment of inertia I.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Marker x offset, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Marker y offset, strictly positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Rightward force, strictly positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Plate mass, strictly positive"
      },
      {
        "name": "I",
        "unit": "kg*m^2",
        "meaning": "Mass moment about the normal through the mass center, strictly positive"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Signed angular speed, counterclockwise positive"
      }
    ],
    "quantity": "Force-line height relative to the mass center",
    "unit": "m",
    "expected": "I*(m*w^2*a-F)/(m*F*b)",
    "derivation": [
      "Take moments at the mass center G. A positive force-line height produces clockwise angular acceleration.",
      "The marker also has a tangential contribution from angular acceleration and a centripetal contribution from spin. Both project onto x.",
      "Set this component to zero. The nonzero product bF makes the height identifiable. The result controls this one component only at the specified instant."
    ],
    "stepMath": [
      "a_{Gx}=F/m,\\qquad \\alpha=-hF/I",
      "a_{Px}=a_{Gx}-b\\alpha-aw^2",
      "\\frac{bF}{I}h=aw^2-\\frac Fm"
    ],
    "check": "When F/m equals aw², applying the force through the center already cancels the marker’s x acceleration. Reversing the spin alone cannot alter the answer because the centripetal term depends on w².",
    "positive": "abFmI",
    "hint": "Moving the force line leaves center acceleration unchanged. Which component of the marker acceleration changes with its moment arm?",
    "errors": [
      {
        "expression": "-I/(m*b)",
        "why": "This cancels the center acceleration with the angular acceleration term alone. The plate is already spinning, so the marker also accelerates toward the center."
      },
      {
        "expression": "I*(F-m*w^2*a)/(m*F*b)",
        "why": "Check the sense of the force moment. A rightward force above the center turns the plate clockwise and adds a rightward contribution at this marker."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.09,
          "b": 0.14,
          "F": 30,
          "m": 4,
          "I": 0.085,
          "w": 5
        },
        "result": -0.10624999999999998
      },
      {
        "values": {
          "a": 0.16,
          "b": 0.1,
          "F": 24,
          "m": 3,
          "I": 0.074,
          "w": -8
        },
        "result": 0.06906666666666668
      }
    ],
    "edition": "0d6a71bae345"
  },
  {
    "course": "dynamics",
    "week": "10",
    "title": "Traction between two moving belts",
    "prompt": "A free circular roller with its mass center on its axis touches a horizontal belt above and another below. The center stays at fixed height. Both contacts roll without slip and can supply the required traction. The top and bottom belt accelerations are a and b. With no other horizontal force or applied couple, find the horizontal force the top belt exerts on the roller. Rightward is positive.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Roller mass, positive"
      },
      {
        "name": "I",
        "unit": "kg*m^2",
        "meaning": "Axial inertia about the center of mass, positive and at most mR²"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Outer radius, positive"
      },
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Signed acceleration of the top belt"
      },
      {
        "name": "b",
        "unit": "m/s^2",
        "meaning": "Signed acceleration of the bottom belt"
      }
    ],
    "quantity": "Horizontal force at the top",
    "unit": "N",
    "expected": "(m*(a+b)+I*(a-b)/R^2)/4",
    "derivation": [
      "For center acceleration c and counterclockwise angular acceleration α, tangential compatibility gives a = c − Rα and b = c + Rα. Thus c = (a + b)/2 and α = (b − a)/(2R).",
      "Let F and G be the signed forces on the roller from the top and bottom. Linear momentum gives F + G = mc. Taking moments about the center gives R(G − F) = Iα.",
      "Subtract the moment balance divided by R from the force balance. This leaves twice the top force."
    ],
    "check": "If both belts accelerate equally, the roller translates without angular acceleration. Each contact must supply half of the total horizontal force regardless of inertia.",
    "positive": "mIR",
    "hint": "Form the sum and difference of the two tangential acceleration constraints. Then ask which combination of the two contact forces changes the spin.",
    "errors": [
      {
        "expression": "(m*(a+b)+I*(b-a)/R^2)/4",
        "why": "This gives the lower contact force. Rightward traction on top produces a clockwise moment and rightward traction below produces a counterclockwise moment."
      },
      {
        "expression": "m*(a+b)/4",
        "why": "Sharing the translational demand equally omits the moment. Unequal belt accelerations require a change in spin, which equal tractions cannot provide."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 2,
          "I": 0.01,
          "R": 0.1,
          "a": 3,
          "b": 1
        },
        "result": 2.5
      },
      {
        "values": {
          "m": 5,
          "I": 0.12,
          "R": 0.2,
          "a": -2,
          "b": 4
        },
        "result": -1.9999999999999991
      }
    ],
    "edition": "97af820a0d37"
  },
  {
    "course": "dynamics",
    "week": "11",
    "title": "Start rolling in one short push",
    "prompt": "A wheel slides to the right on a smooth level rail at speed v without spin. A short rightward impulse J acts on the wheel along a line h above its center. Ignore any horizontal rail impulse and any change in orientation during the push. The wheel must leave the push with its lowest material point instantaneously at rest relative to the rail. Let the central inertia I satisfy I < mRh and take 0 < h ≤ R. Derive the required impulse. The wheel is balanced about its center.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Wheel mass, strictly positive"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Rolling radius, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Impulse height above the center, strictly positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Initial center speed, strictly positive"
      },
      {
        "name": "I",
        "unit": "kg*m^2",
        "meaning": "Central mass moment, strictly positive"
      }
    ],
    "quantity": "Rightward impulse required for rolling",
    "unit": "N*s",
    "expected": "m*I*v/(m*R*h-I)",
    "derivation": [
      "Write V for the center speed just after the push and take counterclockwise spin positive. The impulse through the offset line produces a clockwise angular impulse.",
      "The lowest point has radius vector (0, −R) from the center. Its rotational velocity along x is Rω. A zero ground velocity requires the entire updated center speed to be canceled.",
      "Substitute both impulse equations. The coefficient of J is positive under the stated inertia bound, so a rightward push can meet the target."
    ],
    "stepMath": [
      "m(V-v)=J,\\qquad I\\omega=-hJ",
      "V+R\\omega=0",
      "v=J\\left(\\frac{Rh}{I}-\\frac{1}{m}\\right)"
    ],
    "check": "As h decreases to I/(mR), each increment of forward speed is exactly offset by the rotational speed change at the bottom. The initial slip then survives any finite impulse.",
    "positive": "mRhvI",
    "hint": "The impulse changes the translation and the spin at once. How does each change affect the horizontal velocity of the bottom point?",
    "errors": [
      {
        "expression": "I*v/(R*h)",
        "why": "This spins up the wheel just enough to match the old center speed. The same impulse has also increased that speed."
      },
      {
        "expression": "m*I*v/(m*R*h+I)",
        "why": "The forward speed change and the clockwise rim contribution act in opposite directions at the bottom point. Their slip effects subtract."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 4,
          "R": 0.24,
          "h": 0.18,
          "v": 1.8,
          "I": 0.095
        },
        "result": 8.791773778920314
      },
      {
        "values": {
          "m": 1.5,
          "R": 0.12,
          "h": 0.1,
          "v": 0.65,
          "I": 0.01
        },
        "result": 1.2187499999999991
      }
    ],
    "edition": "22e6e21dd3f8"
  },
  {
    "course": "dynamics",
    "week": "12",
    "title": "Hold the difference of two rotating rate channels",
    "prompt": "A test body has its mass center fixed and uses right-handed principal axes attached to the body. Three gyros report the instantaneous angular velocity components u, v and w. A mount supplies the only external moment about the center, with body components (T, −T, 0). Find the signed first torque component T that makes the time derivative of u − v zero at this instant. The principal inertias A, B and C correspond to the three channels. The individual rates need not stay constant.",
    "variables": [
      {
        "name": "A",
        "unit": "kg*m^2",
        "meaning": "First principal mass moment, strictly positive"
      },
      {
        "name": "B",
        "unit": "kg*m^2",
        "meaning": "Second principal mass moment, strictly positive"
      },
      {
        "name": "C",
        "unit": "kg*m^2",
        "meaning": "Third principal mass moment, strictly positive"
      },
      {
        "name": "u",
        "unit": "rad/s",
        "meaning": "Signed first angular velocity component"
      },
      {
        "name": "v",
        "unit": "rad/s",
        "meaning": "Signed second angular velocity component"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Signed third angular velocity component"
      }
    ],
    "quantity": "First body-axis torque component",
    "unit": "N*m",
    "expected": "w*(A*(C-A)*u+B*(C-B)*v)/(A+B)",
    "derivation": [
      "The components of angular momentum are Au, Bv and Cw. The inertial derivative includes the angular velocity crossed into this vector.",
      "Write d for the common value of the first two rate derivatives. Apply the first two Euler equations in body axes.",
      "Multiply the first equation by B and the second by A. Subtract to eliminate d. The third equation determines the remaining rate derivative independently at this instant."
    ],
    "stepMath": [
      "\\mathbf M=\\left(\\frac{d\\mathbf H}{dt}\\right)_{\\rm body}+\\boldsymbol\\omega\\times\\mathbf H",
      "T=Ad+(C-B)vw,\\qquad -T=Bd+(A-C)wu",
      "(A+B)T=B(C-B)vw-A(A-C)wu"
    ],
    "check": "For a spherical inertia tensor the angular momentum is parallel to angular velocity and the required correction is zero. With A = B but C different, equal first and second inertias alone do not remove the coupling.",
    "positive": "ABC",
    "hint": "Set the two body-component derivatives equal. Before solving for the common derivative, account for the moving basis in the momentum balance.",
    "errors": [
      {
        "expression": "w*(A*(A-C)*u+B*(B-C)*v)/(A+B)",
        "why": "The moving-basis contribution uses angular velocity crossed with angular momentum. Reversing the order changes both signs."
      },
      {
        "expression": "w*(A*(C-A)*v+B*(C-B)*u)/(A+B)",
        "why": "The first moment equation couples v and w. The second couples w and u. Use the two components transverse to the axis in each equation."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.16,
          "B": 0.21,
          "C": 0.29,
          "u": 5,
          "v": -2,
          "w": 8
        },
        "result": 1.5221621621621617
      },
      {
        "values": {
          "A": 0.32,
          "B": 0.24,
          "C": 0.28,
          "u": -4,
          "v": 7,
          "w": 3
        },
        "result": 0.6342857142857152
      }
    ],
    "edition": "bd8c0a01ef7c"
  },
  {
    "course": "dynamics",
    "week": "13",
    "title": "A preloaded spring on a curved cam",
    "prompt": "A horizontal mechanism has one angle q in radians. Its rotor carries inertia I. A mass m has signed displacement d times q from equilibrium, and a separate spring of stiffness k has extension e + aq + bq²/2. A constant applied torque balances the spring at q = 0. Neglect friction and other inertia. Find the squared natural angular frequency for small oscillations there.",
    "variables": [
      {
        "name": "I",
        "unit": "kg*m^2",
        "meaning": "Constant rotor inertia, positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Slider mass, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Slider travel per radian, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Spring stiffness, positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Spring extension at equilibrium, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Spring travel per radian at equilibrium, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Curvature of extension versus angle, signed with a² + eb positive"
      }
    ],
    "quantity": "Squared natural angular frequency",
    "unit": "1/s^2",
    "expected": "k*(a^2+e*b)/(I+m*d^2)",
    "derivation": [
      "Slider speed is d times angular speed. Its kinetic energy adds md² to the rotor inertia.",
      "For extension x(q) the spring contributes potential kx²/2. The constant torque cancels the first derivative at zero and adds no curvature.",
      "Differentiate the spring potential twice. At zero the curvature is k[(x′)² + xx″] = k(a² + eb). Divide this positive stiffness by the total inertia."
    ],
    "check": "At zero preload the geometry term eb vanishes. With preload, negative curvature can soften the mechanism even though the spring itself stays linear.",
    "positive": "Imdkea",
    "hint": "Differentiate the product of spring force and local spring travel per radian. Which factor is already nonzero before the motion begins?",
    "errors": [
      {
        "expression": "k*a^2/(I+m*d^2)",
        "why": "This retains the local motion ratio but drops the change of that ratio under the existing spring force. The preload acts through a changing leverage."
      },
      {
        "expression": "k*(a^2+e*b)/I",
        "why": "The rotor shares its coordinate with a moving mass. The slider contributes kinetic energy even when the spring’s travel law differs from the slider’s."
      }
    ],
    "samples": [
      {
        "values": {
          "I": 0.04,
          "m": 1,
          "d": 0.12,
          "k": 200,
          "e": 0.03,
          "a": 0.15,
          "b": 0.1
        },
        "result": 93.74999999999999
      },
      {
        "values": {
          "I": 0.1,
          "m": 2,
          "d": 0.2,
          "k": 85,
          "e": 0.05,
          "a": 0.08,
          "b": -0.09
        },
        "result": 0.8972222222222225
      }
    ],
    "edition": "299ce1beabeb"
  },
  {
    "course": "dynamics",
    "week": "14",
    "title": "Motor heating with a load on one stroke only",
    "prompt": "A balanced crank of radius r drives a horizontal yoke of mass m with displacement x = r cos θ at constant positive speed w. A spring centered at x = 0 exerts −kx. A process load acts only during motion to the right, with constant force −P while active. Assume ideal guides, a frictionless transverse slot and no other losses. Estimate winding heating using the mean of squared drive torque over one full turn. Derive that mean square, without taking its square root.",
    "variables": [
      {
        "name": "r",
        "unit": "m",
        "meaning": "Crank radius, strictly positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Yoke mass, strictly positive"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Crank speed, strictly positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Centering spring stiffness, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "One-way work force magnitude, strictly positive"
      }
    ],
    "quantity": "Cycle mean of squared motor torque",
    "unit": "N^2*m^2",
    "expected": "r^4*(k-m*w^2)^2/8+r^2*P^2/4",
    "derivation": [
      "Let p equal P on the working stroke and zero otherwise. Since x decreases on the first half-turn, only the second half has p = P. The motor supplies the pin power through the ideal slot.",
      "Constant angular speed gives equal time per equal angle. The spring and inertia term contributes over both strokes. Its trigonometric factor has full-cycle mean square one eighth.",
      "The cross term integrates to zero over the working stroke because sine cubed returns to zero. The process term alone uses only half the turn. Keep the full-cycle normalization.",
      "Multiply these two nonzero averages by the squared torque amplitudes. Add their contributions before using the result in a heating estimate."
    ],
    "stepMath": [
      "F=(k-mw^2)r\\cos\\theta+p,\\qquad T=-rF\\sin\\theta",
      "\\frac{1}{2\\pi}\\int_0^{2\\pi}\\sin^2\\theta\\cos^2\\theta\\,d\\theta=\\frac18",
      "\\int_\\pi^{2\\pi}\\sin^2\\theta\\cos\\theta\\,d\\theta=0,\\qquad\\frac{1}{2\\pi}\\int_\\pi^{2\\pi}\\sin^2\\theta\\,d\\theta=\\frac14",
      null
    ],
    "check": "When k = mw² the spring supplies the entire yoke acceleration. Only the process term remains. A sinusoidal torque of peak rP during half the turn and zero otherwise has RMS rP/2.",
    "positive": "rmwkP",
    "hint": "Write the required pin force first. Which half-turn has positive slider velocity? Examine the mixed term when you square the torque.",
    "errors": [
      {
        "expression": "r^4*(k-m*w^2)^2/8+r^2*P^2/2",
        "why": "The process force acts on just one stroke. Its squared contribution must be averaged over the entire turn, including the unloaded return."
      },
      {
        "expression": "r^4*(k+m*w^2)^2/8+r^2*P^2/4",
        "why": "The inward spring force already provides some or all of the required acceleration. Its torque demand and the inertial contribution can cancel."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 0.075,
          "m": 3.5,
          "w": 16,
          "k": 1350,
          "P": 55
        },
        "result": 5.069111132812504
      },
      {
        "values": {
          "r": 0.032,
          "m": 1.6,
          "w": 52,
          "k": 1850,
          "P": 38
        },
        "result": 1.17347050586112
      }
    ],
    "edition": "7dcf3e1a64b4"
  }
] satisfies Application[]
