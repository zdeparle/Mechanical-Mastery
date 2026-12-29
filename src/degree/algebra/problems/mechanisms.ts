import type {Application} from '../check'

export default [
  {
    "course": "mechanisms",
    "week": "01",
    "title": "Can a sensor distinguish two assembly branches?",
    "prompt": "A linkage has a pin joined to two fixed pivots by ideal rigid bars of lengths a and b. The pivots are d apart. A camera measures the signed displacement of the pin perpendicular to the line through the pivots. For |a − b| < d < a + b, derive the square of the difference between the two possible camera readings. Keep both assembly modes. Ignore bar thickness and any stops.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Bar length from the first pivot, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Bar length from the second pivot, strictly positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Fixed pivot spacing, strictly positive"
      }
    ],
    "quantity": "Squared separation of the two readings",
    "unit": "m^2",
    "expected": "4*a^2-(a^2+d^2-b^2)^2/d^2",
    "derivation": [
      "With pivots at (0, 0) and (d, 0), impose both distance constraints on the free pin (x, y). The strict triangle inequalities give two distinct intersections.",
      "Subtract the constraints to eliminate the transverse coordinate. Both branches have the same projection along the pivot line.",
      "The two readings are opposite in sign. Their distance is twice the height of one triangle. Square that distance before substituting x."
    ],
    "stepMath": [
      "x^2+y^2=a^2,\\qquad (x-d)^2+y^2=b^2",
      "x=\\frac{a^2+d^2-b^2}{2d},\\qquad y^2=a^2-x^2",
      "(\\Delta y)^2=4y^2"
    ],
    "check": "The separation vanishes at the extended limit d = a + b. With unequal bars it also vanishes at the folded limit d = |a − b|. Two possible assemblies within the strict range do not imply continuous mobility.",
    "positive": "abd",
    "hint": "Place both pivots on the x axis. Which coordinate is the same on the two assembly branches?",
    "errors": [
      {
        "expression": "a^2-(a^2+d^2-b^2)^2/(4*d^2)",
        "why": "This is the squared distance of one branch from the pivot line. The camera must distinguish the two opposite readings from one another."
      },
      {
        "expression": "4*a^2-d^2",
        "why": "This places the free pin above the midpoint of the two pivots. That symmetry holds for equal bars, but the two bar lengths here are independent."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.12,
          "b": 0.09,
          "d": 0.16
        },
        "result": 0.017849609375000002
      },
      {
        "values": {
          "a": 0.065,
          "b": 0.12,
          "d": 0.08
        },
        "result": 0.014673339843750018
      }
    ],
    "edition": "8a23aeb76d39"
  },
  {
    "course": "mechanisms",
    "week": "02",
    "title": "Sensitivity of a rocker pivot to one survey error",
    "prompt": "A planar rocker tip is meant to pass through (−a,0), (a,0) and (0,a) with its fixed pivot at the origin. The first two measurements are exact, but a survey reports the third tip at (0,a + d). Refit the circle through the reported points. What signed vertical pivot shift does that single error imply? Upward is positive.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Nominal radius, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Upward error in the third measurement, positive"
      }
    ],
    "quantity": "Inferred pivot shift",
    "unit": "m",
    "expected": "d*(2*a+d)/(2*(a+d))",
    "derivation": [
      "The two fixed points are symmetric about the vertical axis, so any compatible center lies at (0,y).",
      "Equal squared radii to an unchanged point and the reported point require a² + y² = (a + d − y)².",
      "The y² terms cancel. This leaves 2(a + d)y = 2ad + d². The positive factor on the left guarantees a unique shift."
    ],
    "check": "For a tiny survey error the fitted pivot moves almost as far as the erroneous tip, while the radius to either correct point changes only to second order.",
    "positive": "ad",
    "hint": "Which line must contain the new center? Compare squared distances from a point on that line to two different reported tips.",
    "errors": [
      {
        "expression": "d/2",
        "why": "That would move the midpoint of two opposite endpoints when only one moves. The unchanged points here lie on a horizontal chord whose perpendicular bisector fixes the centerline."
      },
      {
        "expression": "(a+d)/2",
        "why": "This treats the chord midpoint as another point on the circle. The distance from the fitted center to either end of the chord includes a horizontal leg a."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.08,
          "d": 0.0015
        },
        "result": 0.001486196319018405
      },
      {
        "values": {
          "a": 0.04,
          "d": 0.007
        },
        "result": 0.00647872340425532
      }
    ],
    "edition": "a87f8460c4b8"
  },
  {
    "course": "mechanisms",
    "week": "03",
    "title": "Remove ram acceleration at a selected crank pose",
    "prompt": "An ideal slider-crank has a crank pin currently at (p, y) relative to its fixed center. The rod runs h to the right and d down from this pin to a ram in a horizontal guide. Its length stays fixed. The crank speed is w counterclockwise. What signed angular acceleration makes the instantaneous horizontal ram acceleration zero? Use fixed x right and y up. The four lengths describe the current pose, not permanent projections.",
    "variables": [
      {
        "name": "p",
        "unit": "m",
        "meaning": "Crank pin x coordinate, strictly positive"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Crank pin y coordinate, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Horizontal rod projection, strictly positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Vertical drop to the ram, strictly positive"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Current crank speed, strictly positive"
      }
    ],
    "quantity": "Crank angular acceleration, counterclockwise positive",
    "unit": "rad/s^2",
    "expected": "-w^2*(h*p-d*y+p^2*(1+d^2/h^2))/(h*y+d*p)",
    "derivation": [
      "Call the pin A and the ram B. At this instant the rod vector is (h, −d). The relative velocity is perpendicular to that vector. Its vertical component comes from the crank pin alone.",
      "At the target instant the ram acceleration is zero in both directions. The relative acceleration is the negative of the crank-pin acceleration, including its tangential part.",
      "The second derivative of half the squared rod length is zero. Insert both vectors and isolate the term multiplying the unknown acceleration.",
      "The coefficient hy + dp is strictly positive at this pose. The resulting angular acceleration cancels the ram acceleration locally. It does not require the ram to stop."
    ],
    "stepMath": [
      "\\mathbf v_{B/A}=(-dpw/h,-pw),\\qquad |\\mathbf v_{B/A}|^2=p^2w^2(1+d^2/h^2)",
      "\\mathbf a_{B/A}=(pw^2+y\\alpha,\\ yw^2-p\\alpha)",
      "(hy+dp)\\alpha+(hp-dy)w^2=-|\\mathbf v_{B/A}|^2",
      null
    ],
    "check": "In the limit of a horizontal rod, d tends to zero. For a very long horizontal projection the answer then approaches −pw²/y. That is the angular acceleration that cancels the crank pin’s own x acceleration.",
    "positive": "pyhdw",
    "hint": "Differentiate the squared rod length twice. Even with the ram acceleration set to zero, the two rod ends still have relative velocity.",
    "errors": [
      {
        "expression": "-w^2*(h*p-d*y)/(h*y+d*p)",
        "why": "This sets the relative acceleration perpendicular to the rod. The rod is turning, so its ends require a nonzero inward relative acceleration."
      },
      {
        "expression": "-w^2*(h*p-d*y+p^2)/(h*y+d*p)",
        "why": "This keeps only the relative vertical speed. The slope of the rod requires a horizontal relative velocity as well. Both components enter the squared speed."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 0.035,
          "y": 0.028,
          "h": 0.15,
          "d": 0.018,
          "w": 27
        },
        "result": -903.8754784062303
      },
      {
        "values": {
          "p": 0.02,
          "y": 0.042,
          "h": 0.082,
          "d": 0.055,
          "w": 16
        },
        "result": 5.073103715086402
      }
    ],
    "edition": "adfdd31b8ca6"
  },
  {
    "course": "mechanisms",
    "week": "04",
    "title": "Size a return preload over a cubic rise",
    "prompt": "A horizontal follower of mass m rises outward by h in time T under a single-sided cam. A spring pulls inward with force P + ks at lift s. Use the stated time law and assume the normal always has a positive outward projection. Ignore friction and other loads. The design satisfies 0 < kT² < 6m. Find the least preload P that keeps the required normal force nonnegative throughout the rise, including the one-sided acceleration at its end. Treat the motion as prescribed.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Follower mass, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Total lift, strictly positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Rise duration, strictly positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Return spring stiffness, strictly positive"
      }
    ],
    "quantity": "Minimum inward preload",
    "unit": "N",
    "expected": "6*m*h/T^2-k*h",
    "givenMath": [
      "s=h(3u^2-2u^3),\\qquad u=t/T,\\quad 0\\le u\\le 1"
    ],
    "derivation": [
      "Differentiate the lift twice with u = t/T. The required outward force component includes preload, the added spring force and the signed inertia term.",
      "The normal has the same sign as C. The spring contribution grows, but under the given stiffness bound the derivative of C remains negative throughout the interval.",
      "The smallest force occurs just as the rise finishes. The preload is least when that one-sided value is zero. The given stiffness bound ensures the required preload is positive."
    ],
    "stepMath": [
      "C=P+kh(3u^2-2u^3)+\\frac{6mh}{T^2}(1-2u)",
      "\\frac{dC}{du}=6kh\\,u(1-u)-\\frac{12mh}{T^2}\\le \\frac{3kh}{2}-\\frac{12mh}{T^2}<0",
      "C(1^-)=P+kh-6mh/T^2=0"
    ],
    "check": "With a vanishing spring stiffness the preload alone must provide the peak inward acceleration. A following dwell has zero acceleration, so its required normal force can jump upward at the transition.",
    "positive": "mhTk",
    "hint": "Differentiate the required axial cam force with respect to normalized time. Use the largest possible value of u(1 − u) to locate its minimum.",
    "errors": [
      {
        "expression": "6*m*h/T^2",
        "why": "This supplies the full deceleration through preload alone. At full lift the spring also provides inward force kh."
      },
      {
        "expression": "6*m*h/T^2+k*h",
        "why": "Spring force assists deceleration at the end of the rise. Adding kh to the required preload counts the spring as if it acted outward."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.75,
          "h": 0.016,
          "T": 0.05,
          "k": 850
        },
        "result": 15.199999999999983
      },
      {
        "values": {
          "m": 0.25,
          "h": 0.012,
          "T": 0.04,
          "k": 470
        },
        "result": 5.609999999999995
      }
    ],
    "edition": "4400c6c07ce9"
  },
  {
    "course": "mechanisms",
    "week": "05",
    "title": "How much does the separating load change?",
    "prompt": "The same pair of external involute spur gears runs at center distance a and later at a larger distance b. Both settings maintain valid contact. The driven gear has g times as many teeth as the pinion and the steady pinion torque magnitude T is unchanged. Ignore friction and dynamic loads. Find the change in squared separating force, final square minus initial square. The tooth profiles and their base circles are unchanged.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Original center distance, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Larger center distance, strictly positive"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Driven-to-pinion tooth count ratio, strictly positive"
      },
      {
        "name": "T",
        "unit": "N*m",
        "meaning": "Steady pinion torque magnitude, strictly positive"
      }
    ],
    "quantity": "Increase in squared separating force",
    "unit": "N^2",
    "expected": "T^2*(1+g)^2*(1/a^2-1/b^2)",
    "derivation": [
      "The involute line of action is tangent to the pinion base circle. Its radius r fixes the lever arm of the normal force at either setting.",
      "At center distance c the operating pitch radii add to c and have ratio g. The tangential force uses the operating pitch radius rather than the base radius.",
      "Resolve the normal force into perpendicular tangential and separating components. Subtracting the two squared separating loads cancels the common normal term."
    ],
    "stepMath": [
      "F_N=T/r",
      "r_p(c)=\\frac{c}{1+g},\\qquad F_t(c)=\\frac{T(1+g)}{c}",
      "F_s(b)^2-F_s(a)^2=F_t(a)^2-F_t(b)^2"
    ],
    "check": "Increasing separation enlarges the operating pitch radius. The tangential force falls, leaving more of the unchanged normal force in the separating direction. Taking b back to a gives zero change.",
    "positive": "abgT",
    "hint": "What fixed radius gives the moment arm of the normal mesh force? Compare the squared force triangles at the two settings.",
    "errors": [
      {
        "expression": "T^2*(1+g)^2*(1/b^2-1/a^2)",
        "why": "This is the change of squared tangential force. The fixed normal force makes the change in the other squared component equal and opposite."
      },
      {
        "expression": "T^2*(1/a^2-1/b^2)",
        "why": "The center distance includes both pitch radii. The pinion carries its torque through only its own share of that distance."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.12,
          "b": 0.122,
          "g": 3,
          "T": 24
        },
        "result": 20811.60978231662
      },
      {
        "values": {
          "a": 0.082,
          "b": 0.083,
          "g": 1.5,
          "T": 8.5
        },
        "result": 1608.4883638393112
      }
    ],
    "edition": "2da3c6c6eef8"
  },
  {
    "course": "mechanisms",
    "week": "06",
    "title": "Two planetary carriers on a common input",
    "prompt": "Two identical simple planetary stages share a sun shaft at signed angular speed w. Stage one has a fixed internal ring. Its carrier drives the ring of stage two directly, without reversing. Assume compatible gears and no slip. Viewed from the same end, find the signed angular speed of the second carrier relative to the first, second minus first.",
    "variables": [
      {
        "name": "s",
        "unit": "1",
        "meaning": "Positive integer sun tooth count in each stage"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Ring tooth count, greater than s with r − s a positive even integer"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Sun speed in radians per second, counterclockwise positive"
      }
    ],
    "quantity": "Relative carrier angular speed",
    "unit": "1/s",
    "expected": "w*s*r/(s+r)^2",
    "derivation": [
      "For any stage, subtract the carrier speed from both gear speeds before applying the internal train ratio. This gives (s + r) times carrier speed equal to s times sun speed plus r times ring speed.",
      "The first carrier speed is sw/(s + r). In stage two the sun still runs at w, and the ring now runs at the first carrier speed.",
      "Subtract the first relation from the second. Only the ring contribution survives. Both stages have the same positive tooth-count sum."
    ],
    "check": "If the sun reverses, the relative speed reverses. With three times as many ring teeth as sun teeth, the first carrier runs at one quarter of input speed and the second gains another three sixteenths.",
    "positive": "sr",
    "hint": "Write a separate gear relation for each stage. Which input is identical in both and which input is moving only in stage two?",
    "errors": [
      {
        "expression": "w*s*s/(s+r)^2",
        "why": "This compounds two reductions with grounded rings. The first carrier drives the second ring here, while both suns still run at the common input speed."
      },
      {
        "expression": "w*s*(s+2*r)/(s+r)^2",
        "why": "This gives the second carrier’s speed relative to the housing. Subtract the first carrier motion to express the result in the requested rotating frame."
      }
    ],
    "samples": [
      {
        "values": {
          "s": 24,
          "r": 72,
          "w": 48
        },
        "result": 9
      },
      {
        "values": {
          "s": 32,
          "r": 80,
          "w": -67
        },
        "result": -13.673469387755102
      }
    ],
    "edition": "84d7131045d1"
  },
  {
    "course": "mechanisms",
    "week": "07",
    "title": "Where do the root and flank limits exchange priority?",
    "prompt": "A spur mesh uses the two simplified screens below. F is the positive tangential tooth force, B the nominal root stress and p the peak line-contact pressure. The normal force is F/c. The same effective width b applies to both screens. Strength limits are S for root stress and P for pressure. Find the nonzero tangential force at which both fractions of their limits are equal. Keep the load distribution and geometry fixed. This comparison uses no additional load factors.",
    "variables": [
      {
        "name": "b",
        "unit": "m",
        "meaning": "Effective face width, strictly positive"
      },
      {
        "name": "m",
        "unit": "m",
        "meaning": "Gear module, strictly positive"
      },
      {
        "name": "Y",
        "unit": "1",
        "meaning": "Form factor for this bending model, strictly positive"
      },
      {
        "name": "S",
        "unit": "Pa",
        "meaning": "Root stress limit, strictly positive"
      },
      {
        "name": "D",
        "unit": "Pa",
        "meaning": "Effective contact modulus divided by π, strictly positive"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Effective local radius, strictly positive"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Cosine of pressure angle, strictly positive and below one"
      },
      {
        "name": "P",
        "unit": "Pa",
        "meaning": "Peak contact pressure limit, strictly positive"
      }
    ],
    "quantity": "Tangential force at equal utilization",
    "unit": "N",
    "expected": "D*b*m^2*Y^2*S^2/(c*R*P^2)",
    "givenMath": [
      "B=\\frac{F}{bmY},\\qquad p^2=\\frac{D}{bR}\\frac{F}{c}"
    ],
    "derivation": [
      "The contact equation already gives pressure squared. Square the equality of positive utilization fractions. This avoids a square root without introducing a sign ambiguity.",
      "Zero force also makes the fractions equal but lies outside the requested case. Divide by one factor of F and simplify one factor of face width.",
      "The positive solution marks a change in which utilization is larger. Below it the pressure fraction is larger. Above it the bending fraction grows faster. Both limits still need checking."
    ],
    "stepMath": [
      "\\frac{F^2}{b^2m^2Y^2 S^2}=\\frac{D F}{cbR P^2}",
      "F\\,cRP^2=D b m^2Y^2 S^2",
      null
    ],
    "check": "Doubling width while also doubling force leaves both line load and nominal root stress unchanged. The crossover force must therefore grow in direct proportion to width.",
    "positive": "bmYSDRcP",
    "hint": "Write utilization as stress divided by its own limit. Which response is linear in force, and which becomes linear only after squaring?",
    "errors": [
      {
        "expression": "D*b*m^2*Y^2*S^2/(R*P^2)",
        "why": "The contact patch carries normal force. Using the smaller tangential load there suppresses the pressure fraction and moves the predicted crossover too low."
      },
      {
        "expression": "D*b*m^2*Y^2*S/(c*R*P)",
        "why": "Both utilization fractions are squared. Each strength limit must enter that squared relation with its own second power."
      }
    ],
    "samples": [
      {
        "values": {
          "b": 0.025,
          "m": 0.0025,
          "Y": 0.32,
          "S": 160000000,
          "D": 35000000000,
          "R": 0.009,
          "c": 0.94,
          "P": 680000000
        },
        "result": 3664.711608464831
      },
      {
        "values": {
          "b": 0.014,
          "m": 0.0015,
          "Y": 0.38,
          "S": 90000000,
          "D": 28000000000,
          "R": 0.006,
          "c": 0.88,
          "P": 540000000
        },
        "result": 670.0378787878784
      }
    ],
    "edition": "abc892466f42"
  },
  {
    "course": "mechanisms",
    "week": "08",
    "title": "Maximum belt torque at a shaft-load limit",
    "prompt": "A light flat belt pulls on a pulley of radius r. The two span tension vectors make a fixed acute angle with cosine q. Wrap and static friction give an upper bound c on tight tension divided by slack tension, with c > 1. The resultant belt pull on the shaft cannot exceed B. Positive span tensions are adjustable. Ignore centrifugal effects and assume no other load or tension limit. Derive the largest possible squared transmitted torque.",
    "variables": [
      {
        "name": "r",
        "unit": "m",
        "meaning": "Working pulley radius, strictly positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Cosine of the angle between span pulls, strictly positive and below one"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Limiting tension ratio, strictly positive and above one"
      },
      {
        "name": "B",
        "unit": "N",
        "meaning": "Allowed resultant shaft load, strictly positive"
      }
    ],
    "quantity": "Maximum squared belt torque",
    "unit": "N^2*m^2",
    "expected": "r^2*B^2*(c-1)^2/(c^2+2*q*c+1)",
    "derivation": [
      "Let D be the tight-minus-slack difference and S the slack tension. Torque magnitude is rD. The shaft carries the vector sum of S and S + D along their respective span directions.",
      "For a given positive D this squared load grows with S. The lowest feasible slack tension therefore uses the full traction ratio. At that point tight tension equals cS.",
      "The largest difference occurs when this minimum load reaches B. Eliminate S from the two active conditions and square the corresponding torque."
    ],
    "stepMath": [
      "F^2=(S+D)^2+S^2+2qS(S+D)",
      "S\\ge\\frac{D}{c-1},\\qquad F_{\\min}^2=S^2(c^2+1+2qc)\\ \\text{at equality}",
      "S^2=\\frac{B^2}{c^2+1+2qc},\\qquad T^2=r^2(c-1)^2S^2"
    ],
    "check": "As c approaches one, the tensions must match and the torque bound vanishes. As the span directions become parallel, q approaches one and the shaft load becomes the arithmetic sum of the tensions.",
    "positive": "rqcB",
    "hint": "Hold the tension difference fixed. What happens to the resultant pull as both span tensions decrease together?",
    "errors": [
      {
        "expression": "r^2*B^2*(c-1)^2/(c+1)^2",
        "why": "This makes both span pulls parallel. The shaft load is the vector sum, whose squared magnitude contains the angle cosine."
      },
      {
        "expression": "r^2*B^2*(c-1)^2/(c^2+1)",
        "why": "This would be the result for perpendicular span pulls. The acute angle gives a positive cross term, so less torque is available at the given shaft-load limit."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 0.08,
          "q": 0.65,
          "c": 2.8,
          "B": 980
        },
        "result": 1595.7415384615376
      },
      {
        "values": {
          "r": 0.125,
          "q": 0.91,
          "c": 4.2,
          "B": 1450
        },
        "result": 12798.660782224928
      }
    ],
    "edition": "5cda225a03af"
  },
  {
    "course": "mechanisms",
    "week": "09",
    "title": "Deflection hidden by a moving bearing line",
    "prompt": "A gear lies between two simple shaft supports, distance a from the left support and b from the right. A static point load P acts downward there. The bearing seats settle on independent vertical springs L and R. Relative to fixed supports, how much extra downward motion reaches the gear? Use small linear deflections, free bearing rotation and no other loads.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Distance from left bearing to gear, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Distance from gear to right bearing, positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Downward gear load, positive"
      },
      {
        "name": "L",
        "unit": "N/m",
        "meaning": "Left seat stiffness, positive"
      },
      {
        "name": "R",
        "unit": "N/m",
        "meaning": "Right seat stiffness, positive"
      }
    ],
    "quantity": "Extra downward displacement",
    "unit": "m",
    "expected": "P*(b^2/L+a^2/R)/(a+b)^2",
    "derivation": [
      "Equilibrium fixes the reactions at Pb/(a + b) on the left and Pa/(a + b) on the right. Each positive downward seat settlement equals that reaction magnitude divided by its spring stiffness.",
      "The shaft is statically determinate. Bending relative to the line between bearings is unchanged, so the extra displacement is the motion of that line.",
      "Interpolate the left and right settlements with weights b/(a + b) and a/(a + b). Each lever ratio therefore appears twice."
    ],
    "check": "Moving the gear close to the left bearing sends nearly the full load through the left seat. The extra gear motion then approaches P/L.",
    "positive": "abPLR",
    "hint": "First find the seat forces from statics. Then treat the line joining the displaced bearings as a straight ruler and read it at the gear.",
    "errors": [
      {
        "expression": "P*(b/L+a/R)/(2*(a+b))",
        "why": "This averages the two support settlements. The gear lies at the midpoint only for equal spans. Interpolate the moving line at the actual load station."
      },
      {
        "expression": "P/(L+R)",
        "why": "This treats the seats as parallel springs constrained to move together. The shaft can rotate between them, so unequal settlements are allowed."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.14,
          "b": 0.26,
          "P": 620,
          "L": 8000000,
          "R": 13000000
        },
        "result": 0.000038586057692307684
      },
      {
        "values": {
          "a": 0.35,
          "b": 0.09,
          "P": 380,
          "L": 20000000,
          "R": 9000000
        },
        "result": 0.00002751096189164371
      }
    ],
    "edition": "9cdef70ff640"
  },
  {
    "course": "mechanisms",
    "week": "10",
    "title": "Allowance for a second bending direction",
    "prompt": "At a shoulder on a rotating round shaft, a steady bending moment fixed in the housing produces nominal stress amplitude B at a marked surface fiber. An added steady moment about the perpendicular transverse axis would produce amplitude X by itself. The two bending stresses are a quarter turn apart. A separate steady torque contributes a fixed dimensionless mean-stress term u to the specified Goodman screen. Apply the same fatigue concentration factor to both bending directions. Find the greatest X squared that still gives a proportional fatigue multiplier of at least n. The existing shaft passes with positive margin.",
    "variables": [
      {
        "name": "B",
        "unit": "Pa",
        "meaning": "Original nominal bending amplitude, strictly positive"
      },
      {
        "name": "K",
        "unit": "1",
        "meaning": "Elastic bending concentration, strictly positive and above one"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Adjusted mean stress divided by ultimate strength, strictly positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Notch sensitivity, strictly positive and below one"
      },
      {
        "name": "S",
        "unit": "Pa",
        "meaning": "Corrected fully reversed target-life strength, strictly positive"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Required load multiplier, strictly positive and above one"
      }
    ],
    "quantity": "Largest squared added nominal bending amplitude",
    "unit": "Pa^2",
    "expected": "(S*(1/n-u)/(1+q*(K-1)))^2-B^2",
    "givenMath": [
      "n_{\\rm life}=\\frac{1}{K_f A/S+u},\\qquad A=\\text{combined nominal alternating amplitude}"
    ],
    "derivation": [
      "Choose the angle origin at the peak of the first bending stress. The second contribution reaches its peak a quarter turn away. Their sum has a single amplitude A.",
      "Use notch sensitivity to adjust the alternating amplitude. The steady torque contribution is already expressed as its fraction of the mean-stress limit.",
      "The existing positive margin makes the remaining amplitude allowance positive. Solve at equality, square the admissible amplitude and remove the part used by the original bending direction."
    ],
    "stepMath": [
      "\\sigma(\\theta)=B\\cos\\theta+X\\sin\\theta,\\qquad A^2=B^2+X^2",
      "K_f=1+q(K-1),\\qquad \\frac{K_f A}{S}+u\\le\\frac1n",
      "A_{\\max}=\\frac{S(1/n-u)}{K_f},\\qquad X_{\\max}^2=A_{\\max}^2-B^2"
    ],
    "check": "If the original bending amplitude rises to the permitted combined amplitude, no allowance remains in the second direction. Interchanging the two perpendicular bending directions leaves the combined amplitude unchanged.",
    "positive": "BKuqSn",
    "hint": "Represent the two bending histories by cosine and sine of the same shaft angle. Which amplitude enters the mean-stress relation?",
    "errors": [
      {
        "expression": "(S*(1/n-u)/(1+q*(K-1))-B)^2",
        "why": "Subtracting amplitudes treats the two peaks as simultaneous. The steady moments act about perpendicular axes, so their fiber stresses reach peak tension at different angles."
      },
      {
        "expression": "(S/(n*(1+q*(K-1))))^2-B^2",
        "why": "The steady torque already uses some of the Goodman allowance. The alternating term cannot use the full reciprocal multiplier."
      }
    ],
    "samples": [
      {
        "values": {
          "B": 42000000,
          "K": 1.8,
          "u": 0.13,
          "q": 0.7,
          "S": 180000000,
          "n": 1.6
        },
        "result": 1498167159763313
      },
      {
        "values": {
          "B": 26000000,
          "K": 2.3,
          "u": 0.18,
          "q": 0.5,
          "S": 160000000,
          "n": 1.8
        },
        "result": 650234919339296.2
      }
    ],
    "edition": "fa6f12f7867f"
  },
  {
    "course": "mechanisms",
    "week": "11",
    "title": "Separate key clearance from elastic twist",
    "prompt": "A keyed coupling is tested with the output locked. All angular free play comes from a single total flank clearance at effective radius R. Once a flank bears, the entire assembly has the same constant torsional compliance in either direction. A slow reversal from +A to −A requires total input travel x radians. A second reversal from +B to −B requires y radians, with B > A, y > x and Bx > Ay. Ignore friction and seating changes. Find the total circumferential clearance measured as arc length at R.",
    "variables": [
      {
        "name": "R",
        "unit": "m",
        "meaning": "Effective flank radius, strictly positive"
      },
      {
        "name": "A",
        "unit": "N*m",
        "meaning": "First torque magnitude, strictly positive"
      },
      {
        "name": "B",
        "unit": "N*m",
        "meaning": "Larger torque magnitude, strictly positive"
      },
      {
        "name": "x",
        "unit": "rad",
        "meaning": "First complete reversal travel, strictly positive"
      },
      {
        "name": "y",
        "unit": "rad",
        "meaning": "Second complete reversal travel, strictly positive"
      }
    ],
    "quantity": "Total flank clearance along the pitch arc",
    "unit": "m",
    "expected": "R*(B*x-A*y)/(B-A)",
    "derivation": [
      "Let c be the full angle of free play and s the engaged compliance in radians per unit torque. Elastic motion occurs on both sides of zero torque. The clearance is crossed once.",
      "The increase in travel between tests is entirely elastic. Eliminate that contribution by weighting each measurement with the opposite test torque.",
      "The constant angle recovered from these tests is the full free rotation. Convert it to an arc distance using the effective radius."
    ],
    "stepMath": [
      "x=c+2sA,\\qquad y=c+2sB",
      "Bx-Ay=(B-A)c",
      "\\ell=Rc"
    ],
    "check": "When travel is exactly proportional to the applied torque magnitude, the line through the two tests passes through the origin and the inferred clearance is zero. Closer test torques make the intercept more sensitive to measurement error.",
    "positive": "RABxy",
    "hint": "Sketch the travel for one reversal as elastic unloading, free rotation and elastic loading on the opposite flank. Which part stays fixed when the test torque changes?",
    "errors": [
      {
        "expression": "R*(y-x)",
        "why": "The clearance is present in both measurements and cancels when they are subtracted. This difference measures additional elastic travel."
      },
      {
        "expression": "R*(B*x-A*y)/(2*(B-A))",
        "why": "This would assign half the free motion to the requested clearance. One complete reversal crosses the full gap exactly once."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 0.025,
          "A": 25,
          "B": 60,
          "x": 0.006,
          "y": 0.0102
        },
        "result": 0.00007500000000000002
      },
      {
        "values": {
          "R": 0.019,
          "A": 14,
          "B": 34,
          "x": 0.0048,
          "y": 0.0072
        },
        "result": 0.000059279999999999995
      }
    ],
    "edition": "0ceb3097147a"
  },
  {
    "course": "mechanisms",
    "week": "12",
    "title": "Axial load after a floating seat runs out of travel",
    "prompt": "A locating bearing fixes the left end of a shaft. The right bearing can float outward by a remaining distance g before meeting a stop. Over seat spacing L, heating gives the shaft and the housing uniform free expansion strains s and h, respectively, with L(s − h) > g. Once travel is used up, the shaft compresses with axial stiffness k while the housing and stop stretch with combined stiffness K. Neglect bearing friction, local clearance changes and external axial loads. Find the axial reaction magnitude transmitted at the floating end.",
    "variables": [
      {
        "name": "g",
        "unit": "m",
        "meaning": "Remaining free travel before heating, strictly positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Initial seat spacing, strictly positive"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Free thermal strain of the shaft, strictly positive"
      },
      {
        "name": "h",
        "unit": "1",
        "meaning": "Free thermal strain of the housing, strictly positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Axial stiffness of the shaft, strictly positive"
      },
      {
        "name": "K",
        "unit": "N/m",
        "meaning": "Combined housing and stop stiffness, strictly positive"
      }
    ],
    "quantity": "Axial load at the stopped seat",
    "unit": "N",
    "expected": "(L*(s-h)-g)*k*K/(k+K)",
    "derivation": [
      "The floating seat initially moves without generating thrust. Once the stop is reached, the remaining free mismatch must be absorbed elastically.",
      "A common force F shortens the heated shaft by F/k and stretches the support path by F/K. Both displacements reduce the mismatch.",
      "The displacements add under the same force. Divide the excess movement by the sum of the two compliances."
    ],
    "stepMath": [
      "\\delta=L(s-h)-g>0",
      "L s-F/k=L h+g+F/K",
      "F(1/k+1/K)=\\delta"
    ],
    "check": "As the mismatch falls to g the stop force vanishes. For a perfectly rigid housing, all excess growth is absorbed by shaft compression. If the stop is never reached the reaction remains zero.",
    "positive": "gLshkK",
    "hint": "Use free expansion to decide how much movement remains after the gap is consumed. How much of that movement can each elastic path accommodate at the same force?",
    "errors": [
      {
        "expression": "L*(s-h)*k*K/(k+K)",
        "why": "The first part of the differential growth uses the available floating travel. Only the excess can develop a reaction."
      },
      {
        "expression": "(L*(s-h)-g)*(k+K)",
        "why": "Adding stiffnesses would require equal elastic displacements in parallel. The equal and opposite forces here produce two separate displacements that add."
      }
    ],
    "samples": [
      {
        "values": {
          "g": 0.00009,
          "L": 0.52,
          "s": 0.00053,
          "h": 0.00019,
          "k": 55000000,
          "K": 130000000
        },
        "result": 3354.702702702702
      },
      {
        "values": {
          "g": 0.00016,
          "L": 0.74,
          "s": 0.00078,
          "h": 0.00027,
          "k": 95000000,
          "K": 68000000
        },
        "result": 8615.975460122698
      }
    ],
    "edition": "9b282b617469"
  },
  {
    "course": "mechanisms",
    "week": "13",
    "title": "Does the timing of peak load affect bearing usage?",
    "prompt": "Over T seconds a ball bearing’s speed rises linearly from u to v revolutions per second. Compare a linear load ramp from P to Q with the reversed load ramp from Q to P on the same speed schedule. Use linear usage accumulation and basic life of one million times (C/load)³ revolutions. Find the modeled usage difference, rising load minus falling load.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Duration, positive"
      },
      {
        "name": "u",
        "unit": "1/s",
        "meaning": "Start speed in revolutions per second, positive"
      },
      {
        "name": "v",
        "unit": "1/s",
        "meaning": "Final speed in revolutions per second, greater than u"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Low equivalent bearing load, positive"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "High equivalent bearing load, greater than P"
      },
      {
        "name": "C",
        "unit": "N",
        "meaning": "Basic dynamic rating, positive"
      }
    ],
    "quantity": "Difference in usage index",
    "unit": "1",
    "expected": "T*(v-u)*(Q-P)*(3*P^2+4*P*Q+3*Q^2)/(20000000*C^3)",
    "derivation": [
      "Use fractional time x. The rising load is P + (Q − P)x, and usage per unit time equals speed times the cubed load divided by one million times C³.",
      "Replace x by 1 − x in the falling-load integral. The load factors now match and the speed difference becomes (v − u)(2x − 1).",
      "Expand the load cube. Integrating its product with 2x − 1 from 0 to 1 gives (Q − P)(3P² + 4PQ + 3Q²)/20. Multiply by the duration and speed factor, then normalize by the life constant."
    ],
    "check": "If either ramp is flat, the order makes no difference. With both rising, larger loads occur during more revolutions, so the computed difference must be positive.",
    "positive": "TuvPQC",
    "hint": "Reverse the time variable in one integral. Can you make both integrands use the same load function and leave only the speed histories to subtract?",
    "errors": [
      {
        "expression": "T*(v-u)*(Q^3-P^3)/(6000000*C^3)",
        "why": "This interpolates between cubed endpoint loads. The load itself is linear in time, so the intermediate usage per revolution follows a cubic curve."
      },
      {
        "expression": "T*(v-u)*(Q^3-P^3)/(2000000*C^3)",
        "why": "This gives the contrast for a schedule spending half the time at each endpoint. A continuous ramp gives less weight to the extreme combinations."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 180,
          "u": 5,
          "v": 21,
          "P": 800,
          "Q": 2600,
          "C": 12000
        },
        "result": 0.000004578
      },
      {
        "values": {
          "T": 720,
          "u": 9,
          "v": 33,
          "P": 1200,
          "Q": 4900,
          "C": 20000
        },
        "result": 0.000039908052
      }
    ],
    "edition": "7a4c3b948178"
  },
  {
    "course": "mechanisms",
    "week": "14",
    "title": "Does more reduction save the pinion bearings?",
    "prompt": "Compare two ideal single-stage external spur reducers. Both deliver the same constant output torque over the same number of output revolutions. Center distance, pressure angle and pinion bearing ratings are identical. In each case the pinion is centered between identical ball bearings and the mesh supplies the only transverse load. The speed reduction ratios, driven teeth divided by pinion teeth, are g for the candidate and h for the baseline. Assume valid gearing and radial bearing usage proportional to revolutions times load cubed. Derive the candidate-to-baseline usage ratio for one pinion bearing.",
    "variables": [
      {
        "name": "g",
        "unit": "1",
        "meaning": "Candidate tooth count ratio, strictly positive and above one"
      },
      {
        "name": "h",
        "unit": "1",
        "meaning": "Baseline tooth count ratio, strictly positive and above one"
      }
    ],
    "quantity": "Candidate usage divided by baseline usage",
    "unit": "1",
    "expected": "h^2*(1+g)^3/(g^2*(1+h)^3)",
    "derivation": [
      "Call the common center distance c. For ratio z the wheel occupies z parts of the z + 1 total pitch-radius parts. The fixed output torque T sets the tangential force.",
      "The same pressure angle converts tangential to normal force. Centering gives each bearing half of that force. These common factors cancel when comparing the two bearing loads.",
      "For each output turn the pinion completes z turns. The usage ratio includes this change in exposure as well as the cube of the load ratio.",
      "Increasing reduction can lighten the bearing but increase its usage. At large ratios the wheel radius approaches the full center distance while pinion turns continue to grow."
    ],
    "stepMath": [
      "R_w=\\frac{cz}{1+z},\\qquad F_t=\\frac{T(1+z)}{cz}",
      "\\frac{P_g}{P_h}=\\frac{h(1+g)}{g(1+h)}",
      "\\frac{D_g}{D_h}=\\frac gh\\left(\\frac{P_g}{P_h}\\right)^3",
      null
    ],
    "check": "Equal ratios give equal usage. With g = 4 and h = 2 the load ratio is 5/6. Doubling the pinion turns then gives usage 125/108 of the baseline, despite the smaller reaction.",
    "positive": "gh",
    "hint": "Start at the output wheel because its torque is specified. As the ratio changes, track both the wheel pitch radius and the number of pinion turns.",
    "errors": [
      {
        "expression": "(h*(1+g)/(g*(1+h)))^3",
        "why": "This compares the load cubes for equal pinion revolutions. The duty specifies equal output revolutions, so the two pinions do different amounts of rolling."
      },
      {
        "expression": "g*(1+g)^3/(h*(1+h)^3)",
        "why": "This holds pinion torque fixed. The specified torque is at the output wheel, whose pitch radius changes with the reduction ratio."
      }
    ],
    "samples": [
      {
        "values": {
          "g": 4,
          "h": 2
        },
        "result": 1.1574074074074077
      },
      {
        "values": {
          "g": 1.5,
          "h": 3.5
        },
        "result": 0.9335467154397193
      }
    ],
    "edition": "e05b86cca5ef"
  }
] satisfies Application[]
