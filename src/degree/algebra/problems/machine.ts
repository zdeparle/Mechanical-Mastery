import type {Application} from '../check'

export default [
  {
    "course": "machine",
    "week": "01",
    "title": "Translate an index period into a moving mass limit",
    "prompt": "An indexing table advances one pitch L per period T. It spends time d stationary and uses the rest for one move from rest to rest. Speed rises linearly over fraction p of the moving time, remains constant, then falls linearly over fraction q of the moving time. A constant drag R opposes motion. Ignore rotational inertia and assume separate braking and speed requirements are met. What total moving mass can just meet the forward force ceiling?",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Distance advanced per index, positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Full index period, positive"
      },
      {
        "name": "d",
        "unit": "s",
        "meaning": "Required stationary interval, positive and less than T"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Fraction of moving time spent accelerating, positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Fraction of moving time spent braking, positive with p + q below one"
      },
      {
        "name": "R",
        "unit": "N",
        "meaning": "Drag during the move, positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Forward drive force ceiling, greater than R"
      }
    ],
    "quantity": "Greatest total moving mass under the forward force screen",
    "unit": "kg",
    "expected": "(F-R)*p*(T-d)^2*(2-p-q)/2/L",
    "derivation": [
      "Remove the dwell before allocating either ramp. The two triangles and cruise rectangle must enclose one pitch of travel.",
      "The first ramp sets the largest forward demand. Drag takes part of the force before any is available to accelerate the mass.",
      "Substitute the speed fixed by travel and solve for the total mass of the table and its payload."
    ],
    "stepMath": [
      "t=T-d,\\qquad L=v_{\\max}t\\left(1-\\frac{p+q}{2}\\right)",
      "a=\\frac{v_{\\max}}{pt},\\qquad ma=F-R",
      "m_{\\max}=\\frac{(F-R)p(T-d)^2(2-p-q)}{2L}"
    ],
    "check": "At fixed ramp fractions, cutting the available moving time in half cuts this mass limit to a quarter. Lengthening the braking ramp at fixed moving time and acceleration fraction also raises the peak speed needed to cover one pitch.",
    "positive": "LTdpqRF",
    "hint": "Use the area under the speed history to get the plateau speed. Which fraction of the moving time sets the forward acceleration?",
    "errors": [
      {
        "expression": "(F-R)*p*T^2*(2-p-q)/(2*L)",
        "why": "This lets the table move through the required stationary interval. Both the speed calculation and the ramp duration need the shorter moving time."
      },
      {
        "expression": "(F-R)*p*(T-d)^2/L",
        "why": "This uses the average speed as the plateau speed. During each ramp the average speed is only half the plateau value."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.18,
          "T": 0.76,
          "d": 0.18,
          "p": 0.18,
          "q": 0.27,
          "R": 8,
          "F": 105
        },
        "result": 25.28887
      },
      {
        "values": {
          "L": 0.32,
          "T": 1.2,
          "d": 0.29,
          "p": 0.3,
          "q": 0.2,
          "R": 15,
          "F": 185
        },
        "result": 98.983828125
      }
    ],
    "edition": "2708ab5238db"
  },
  {
    "course": "machine",
    "week": "02",
    "title": "Combine two force channels with opposite thermal drift",
    "prompt": "Two calibrated channels observe the same steady force. A common zero-mean temperature departure raises the first reading and lowers the second. Each channel also has independent zero-mean noise, independent of temperature. Treat the response as linear. For an estimate formed from weight w on channel one and 1 − w on channel two, what weight w minimizes the variance?",
    "givenMath": [
      "X_1=F+a\\Delta T+\\epsilon_1,\\qquad X_2=F-b\\Delta T+\\epsilon_2"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "N/K",
        "meaning": "Positive thermal slope of channel one"
      },
      {
        "name": "b",
        "unit": "N/K",
        "meaning": "Magnitude of the negative thermal slope of channel two, positive"
      },
      {
        "name": "s",
        "unit": "K",
        "meaning": "Standard deviation of the common temperature departure, positive"
      },
      {
        "name": "u",
        "unit": "N",
        "meaning": "Standard deviation of the first independent noise, positive"
      },
      {
        "name": "v",
        "unit": "N",
        "meaning": "Standard deviation of the second independent noise, positive"
      }
    ],
    "quantity": "Minimum-variance weight on channel one",
    "unit": "1",
    "expected": "(v^2+b*(a+b)*s^2)/(u^2+v^2+(a+b)^2*s^2)",
    "derivation": [
      "Combine the two signed thermal sensitivities before squaring. They multiply the same temperature fluctuation.",
      "The variance is a convex quadratic. Its derivative balances sensitivity to the common temperature against the independent noise in each channel.",
      "Set that derivative to zero. Both the result and its complement are positive, so the optimum lies inside the weight interval."
    ],
    "stepMath": [
      "V(w)=[w(a+b)-b]^2s^2+w^2u^2+(1-w)^2v^2",
      "\\frac{V'(w)}2=(a+b)[w(a+b)-b]s^2+wu^2-(1-w)v^2",
      "w=\\frac{v^2+b(a+b)s^2}{u^2+v^2+(a+b)^2s^2}"
    ],
    "check": "When temperature dominates, the weight approaches b divided by a + b, cancelling thermal drift. With negligible drift it approaches the inverse-variance weighting for independent readings.",
    "positive": "absuv",
    "hint": "Write the temperature error once in the combined estimate. How much of that common error remains when the two channels have opposite signs?",
    "errors": [
      {
        "expression": "v^2/(u^2+v^2)",
        "why": "This minimizes independent noise alone. The same temperature departure enters both readings with different signed gains."
      },
      {
        "expression": "b/(a+b)",
        "why": "This cancels temperature exactly. An estimate with a little thermal sensitivity may have lower overall variance when the independent noise levels differ."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.65,
          "b": 0.35,
          "s": 1.6,
          "u": 0.45,
          "v": 0.8
        },
        "result": 0.45143277002204
      },
      {
        "values": {
          "a": 1.2,
          "b": 0.55,
          "s": 0.6,
          "u": 0.74,
          "v": 0.24
        },
        "result": 0.2366340692159
      }
    ],
    "edition": "f16d63884325"
  },
  {
    "course": "machine",
    "week": "03",
    "title": "Extra work in a stepped return spring",
    "prompt": "A guided compression spring has n active turns at mean diameter D followed in series by m turns at mean diameter 3D/2. Both sections use the same round wire of diameter d and shear modulus G. Neglect end and transition compliance, direct shear, coil contact and all losses. Use the linear close-coiled torsion model. Starting from compression x of the complete spring, how much positive work is needed to compress it a further distance y quasistatically?",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Positive integer turn count in the narrow section"
      },
      {
        "name": "m",
        "unit": "1",
        "meaning": "Positive integer turn count in the wider section"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Smaller mean diameter, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Wire diameter with 0 < d < D"
      },
      {
        "name": "G",
        "unit": "Pa",
        "meaning": "Positive shear modulus"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Positive installed compression"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Positive further compression"
      }
    ],
    "quantity": "Additional work",
    "unit": "J",
    "expected": "G*d^4*y*(2*x+y)/(2*D^3*(8*n+27*m))",
    "derivation": [
      "The same axial force passes through both sections. For a section of N active turns and mean diameter H, wire torsion gives compression per unit force 8NH³/(Gd⁴).",
      "Add the two compliances. The wider turns contribute 8m(3/2)³ = 27m to the dimensionless sum. The total compliance is D³(8n + 27m)/(Gd⁴).",
      "Divide the instantaneous total compression by this compliance to find force. Integrate that force from compression x to x + y. The initial preload supplies the term proportional to xy."
    ],
    "check": "At fixed total turn count, moving turns to the wider section increases compliance and reduces the work for a prescribed stroke.",
    "positive": "nmDdGxy",
    "hint": "Use a trial axial force to add the two compressions. What is the area under that force law between the installed and final positions?",
    "errors": [
      {
        "expression": "G*d^4*y^2/(2*D^3*(8*n+27*m))",
        "why": "This starts the integration at the unloaded length. The spring already pushes back at the start of the stroke."
      },
      {
        "expression": "G*d^4*y*(2*x+y)*(1/(8*n)+1/(27*m))/(2*D^3)",
        "why": "Adding the rates describes two parallel load paths. Here each section carries the same force while their compressions add."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 4,
          "m": 3,
          "D": 0.024,
          "d": 0.003,
          "G": 78000000000,
          "x": 0.004,
          "y": 0.008
        },
        "result": 0.2588495575221239
      },
      {
        "values": {
          "n": 7,
          "m": 2,
          "D": 0.04,
          "d": 0.004,
          "G": 81000000000,
          "x": 0.009,
          "y": 0.003
        },
        "result": 0.09278181818181819
      }
    ],
    "edition": "94d6d69d5713"
  },
  {
    "course": "machine",
    "week": "04",
    "title": "Choose a spring rate across the preload spread",
    "prompt": "A follower spring starts each stroke at an installed force within ±e of an adjustable target. Each assembly repeats its own initial force, then compresses a fixed additional travel d. The initial force must always reach F. Corrected shear stress is proportional to spring force with slope s. Apply the given mean and alternating stress screen to every assembly. Assume linear response and adequate peak-stress and solid-height margins. What is the largest feasible spring rate?",
    "givenMath": [
      "\\frac{\\tau_a}{A}+\\frac{\\tau_m}{M}\\le q,\\qquad qM>s(F+2e)"
    ],
    "variables": [
      {
        "name": "F",
        "unit": "N",
        "meaning": "Required minimum initial force, positive"
      },
      {
        "name": "e",
        "unit": "N",
        "meaning": "Half-width of the installed force interval, positive and independent of rate"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Additional compression travel, positive"
      },
      {
        "name": "s",
        "unit": "Pa/N",
        "meaning": "Corrected shear stress per unit force, positive"
      },
      {
        "name": "A",
        "unit": "Pa",
        "meaning": "Alternating shear intercept, positive"
      },
      {
        "name": "M",
        "unit": "Pa",
        "meaning": "Mean shear intercept, positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Maximum permitted usage on the stated line, positive and at most one"
      }
    ],
    "quantity": "Maximum spring rate with an adjustable preload target",
    "unit": "N/m",
    "expected": "2*A*(q*M-s*(F+2*e))/(s*d*(A+M))",
    "derivation": [
      "Choose the lowest target that guarantees contact. It is F + e, so the assembly with the greatest mean stress begins at F + 2e.",
      "Each spring cycles through a force range kd. Variation between assemblies affects the mean without changing that range.",
      "Both stress contributions rise with rate. Set the usage equal to its maximum and collect the terms multiplying k."
    ],
    "stepMath": [
      null,
      "\\tau_a=\\frac{skd}{2},\\qquad \\tau_m=s\\left(F+2e+\\frac{kd}{2}\\right)",
      "k_{\\max}=\\frac{2A[qM-s(F+2e)]}{sd(A+M)}"
    ],
    "check": "As the highest starting stress approaches qM, the permitted rate tends to zero. Even a very large alternating intercept leaves a mean-stress limit on the stroke.",
    "positive": "FedsAMq",
    "hint": "Which assembly sets the minimum target force? Starting with that target, which assembly has the largest mean shear stress?",
    "errors": [
      {
        "expression": "2*A*(q*M-s*(F+e))/(s*d*(A+M))",
        "why": "F + e is the target. The highest installed force lies another e above that target and sets the fatigue screen."
      },
      {
        "expression": "2*A*(q*M-s*(F+2*e))/(s*d*M)",
        "why": "This keeps mean shear fixed while increasing travel force. Half the added range also enters the mean."
      }
    ],
    "samples": [
      {
        "values": {
          "F": 24,
          "e": 2,
          "d": 0.006,
          "s": 1500000,
          "A": 130000000,
          "M": 290000000,
          "q": 0.8
        },
        "result": 13068.783068783
      },
      {
        "values": {
          "F": 42,
          "e": 4,
          "d": 0.009,
          "s": 2100000,
          "A": 160000000,
          "M": 310000000,
          "q": 0.72
        },
        "result": 4258.020938872
      }
    ],
    "edition": "9fe9feedf7d5"
  },
  {
    "course": "machine",
    "week": "05",
    "title": "Infer common settlement with a second bolt length",
    "prompt": "Two ideal joints receive the same axial advance d from snug. Their unknown permanent settlement is identical. Joint B differs only by an additional uniform elastic length L in its bolt. The member compliance and all other bolt compliances match. Both joints retain contact, with no external force. Given their distinct retained preloads, how much of the advance was lost to settlement in each joint?",
    "givenMath": [
      "dEA(P-Q)\\ge PQL"
    ],
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Axial advance from snug, positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Extra bolt length in B, positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Modulus of the additional segment, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Area of the additional segment, positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Retained preload of joint A, positive"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "Retained preload of joint B, positive and less than P"
      }
    ],
    "quantity": "Permanent axial settlement of either joint",
    "unit": "m",
    "expected": "d-P*Q*L/(E*A*(P-Q))",
    "derivation": [
      "Let z be settlement and C the unknown total elastic compliance of joint A. The extra length adds compliance in series in B.",
      "The compliance difference is known. Divide the common elastic advance by each force to isolate that difference.",
      "Recover the elastic share and subtract it from total advance. The supplied consistency condition allows zero settlement."
    ],
    "stepMath": [
      "d-z=PC=Q\\left(C+\\frac{L}{EA}\\right)",
      "(d-z)\\left(\\frac{1}{Q}-\\frac{1}{P}\\right)=\\frac{L}{EA}",
      "z=d-\\frac{PQL}{EA(P-Q)}"
    ],
    "check": "The extra length must lower the retained force for a common positive elastic advance. As the preloads approach one another, small force-reading errors strongly affect the inferred settlement.",
    "positive": "dLEAPQ",
    "hint": "Treat the elastic part of the advance as one unknown shared by both joints. How can dividing by preload expose their compliance difference?",
    "errors": [
      {
        "expression": "P*Q*L/(E*A*(P-Q))",
        "why": "This is the advance still stored in elastic stretch and compression. Settlement is the part missing from the original advance."
      },
      {
        "expression": "d-Q*L/(E*A)",
        "why": "This subtracts only the extension of the added segment. The shared bolt sections and clamped members also deform."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.00012,
          "L": 0.03,
          "E": 200000000000,
          "A": 0.00005,
          "P": 16000,
          "Q": 10500
        },
        "result": 0.000028363636363636
      },
      {
        "values": {
          "d": 0.00018,
          "L": 0.02,
          "E": 190000000000,
          "A": 0.00004,
          "P": 18000,
          "Q": 13200
        },
        "result": 0.000049736842105263
      }
    ],
    "edition": "95847297da3b"
  },
  {
    "course": "machine",
    "week": "06",
    "title": "How wide can the assembly preload range be?",
    "prompt": "One centered bolt clamps a single friction interface. Retained preload can be anywhere between P − d and P + d. You may choose the target P. At service the joint carries separating force A and transverse shear S together. While closed, fraction c of A adds to bolt tension. Friction alone carries shear with coefficient u. Bolt tension may reach B. Assume linear elastic response, no prying and B > A + S/u. Find the largest symmetric preload half-width d that keeps both limits satisfied, allowing equality.",
    "variables": [
      {
        "name": "A",
        "unit": "N",
        "meaning": "Positive separating force"
      },
      {
        "name": "S",
        "unit": "N",
        "meaning": "Positive transverse shear demand"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Bolt share strictly between zero and one"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Positive friction coefficient"
      },
      {
        "name": "B",
        "unit": "N",
        "meaning": "Tension limit greater than A + S/u"
      }
    ],
    "quantity": "Largest retained preload half-width",
    "unit": "N",
    "expected": "(B-A-S/u)/2",
    "derivation": [
      "At the low end, remaining compression is P − d − (1 − c)A. To carry S, the preload P − d must be at least (1 − c)A + S/u. This also guarantees positive compression.",
      "At the high end, P + d + cA must be at most B. Thus P + d cannot exceed B − cA.",
      "The widest centered range touches both boundaries. Its full width is B − A − S/u. Halve this width. The fraction c shifts both boundaries together and drops out of the width."
    ],
    "check": "As B falls toward A + S/u, the feasible range collapses to a single retained preload. Changing c still changes where that preload lies.",
    "positive": "AScuB",
    "hint": "Use a separate free body at each extreme of the retained preload. Which extreme limits friction, and which limits bolt tension?",
    "errors": [
      {
        "expression": "(B-c*A-S/u)/2",
        "why": "This tests shear against the initial clamp. The separating force also unloads the clamped parts, reducing the friction available during service."
      },
      {
        "expression": "B-A-S/u",
        "why": "This is the entire interval between the allowable extreme preloads. The requested tolerance extends only halfway from its center to either boundary."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 9000,
          "S": 1500,
          "c": 0.22,
          "u": 0.3,
          "B": 22000
        },
        "result": 4000
      },
      {
        "values": {
          "A": 2400,
          "S": 900,
          "c": 0.4,
          "u": 0.18,
          "B": 8000
        },
        "result": 300
      }
    ],
    "edition": "1d6ecbf5ef63"
  },
  {
    "course": "machine",
    "week": "07",
    "title": "Cancel a shear component without unloading a pin",
    "prompt": "Four identical bearing pins at the corners of a rectangle transfer a planar load from a rigid bracket. Use the elastic group model with no slip clearance. The specified resultant transmitted into the pin group points right and down. Its point of application has fixed horizontal coordinate x and adjustable signed height y. At what y does the horizontal force component vanish at each lower pin? There is no independent couple.",
    "givenMath": [
      "(x_i,y_i)=(\\pm a,\\pm b),\\qquad \\mathbf F=(P,-Q)"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Half the horizontal pin spacing, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Half the vertical pin spacing, positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Rightward component of the transmitted resultant, positive"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "Magnitude of its downward component, positive"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Horizontal load coordinate to the right of the centroid, positive"
      }
    ],
    "quantity": "Signed load height above the group centroid",
    "unit": "m",
    "expected": "(a^2+b^2)/b-Q*x/P",
    "derivation": [
      "Take counterclockwise moment as positive. Moving the rightward force upward adds a clockwise couple. The downward component also contributes a clockwise moment.",
      "Each lower pin has vertical coordinate −b. Its horizontal rotational share is positive for a positive moment and adds to the direct share.",
      "Set that component to zero. The required negative moment can come from either force component."
    ],
    "stepMath": [
      "M=-Py-Qx,\\qquad J_g=4(a^2+b^2)",
      "F_{x,\\rm lower}=\\frac P4+\\frac{Mb}{J_g}",
      "y=\\frac{a^2+b^2}{b}-\\frac{Qx}{P}"
    ],
    "check": "At this height the two upper pins carry all the horizontal load, P/2 each. The lower pins can still transmit vertical force, so this calculation alone cannot establish their total load.",
    "positive": "abPQx",
    "hint": "Evaluate the horizontal part of the tangential share at vertical coordinate −b. Keep the moment of the downward force as well.",
    "errors": [
      {
        "expression": "(a^2+b^2)/b+Q*x/P",
        "why": "The downward force to the right already contributes clockwise moment. Its contribution reduces the height needed from the horizontal force."
      },
      {
        "expression": "b-Q*x/P",
        "why": "This treats the pins as if they lay on a single vertical line. Their horizontal offsets also contribute to the rotational stiffness of the group."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.04,
          "b": 0.03,
          "P": 700,
          "Q": 400,
          "x": 0.06
        },
        "result": 0.049047619047619
      },
      {
        "values": {
          "a": 0.025,
          "b": 0.035,
          "P": 510,
          "Q": 930,
          "x": 0.055
        },
        "result": -0.047436974789916
      }
    ],
    "edition": "54469e5daa8a"
  },
  {
    "course": "machine",
    "week": "08",
    "title": "How much guide load remains after a sideways pull?",
    "prompt": "A carriage translates transversely without rotating. Guide A acts as a centered linear spring at x = 0. The middle of guide B’s clearance band lies a distance d to the right. Guide B exerts no force within its band and behaves as a linear spring beyond either edge. Apply a rightward force F small enough to keep the left edge engaged. In quasistatic equilibrium, what rightward reaction does B exert on the carriage?",
    "givenMath": [
      "0<F<k(d-c)"
    ],
    "variables": [
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Bilateral stiffness of guide A, positive"
      },
      {
        "name": "h",
        "unit": "N/m",
        "meaning": "Contact stiffness of guide B, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Rightward center offset of B, positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Half-width of B’s clearance band, positive and below d"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Applied rightward force, positive and below the release threshold"
      }
    ],
    "quantity": "Rightward guide B reaction",
    "unit": "N",
    "expected": "h*(k*(d-c)-F)/(k+h)",
    "derivation": [
      "At coordinate x to the left of B’s clearance band, that guide pushes right. Guide A pulls left because the carriage has moved to the right of its center.",
      "The external pull helps take up the mismatch. Use the full equilibrium to find the actual carriage shift.",
      "Substitute the shift into the contact law. The given force range makes the remaining contact reaction positive."
    ],
    "stepMath": [
      "R_B=h(d-c-x),\\qquad kx=F+R_B",
      "x=\\frac{F+h(d-c)}{k+h}",
      "R_B=\\frac{h[k(d-c)-F]}{k+h}"
    ],
    "check": "At F = k(d − c) contact force falls to zero. Further motion into the clearance band leaves B unloaded until the opposite edge engages.",
    "positive": "khdcF",
    "hint": "Imagine removing B first. How far would the force move the carriage, and what distance would still separate it from the left edge of B’s band?",
    "errors": [
      {
        "expression": "h*(k*(d-c)+F)/(k+h)",
        "why": "A pull toward the clearance band relieves this contact. A plus sign would increase the reaction as the carriage approaches release."
      },
      {
        "expression": "h*(k*d-F)/(k+h)",
        "why": "This makes contact begin at the center of B. The first unloaded position is c to the left of that center."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 2400000,
          "h": 1500000,
          "d": 0.00012,
          "c": 0.00005,
          "F": 48
        },
        "result": 46.153846153846
      },
      {
        "values": {
          "k": 6000000,
          "h": 2000000,
          "d": 0.00008,
          "c": 0.000035,
          "F": 160
        },
        "result": 27.5
      }
    ],
    "edition": "321d90f0e73e"
  },
  {
    "course": "machine",
    "week": "09",
    "title": "A lining with pressure that varies across the face",
    "prompt": "A single flat annular friction face extends from radius a to 2a. Test readings support an axisymmetric pressure varying linearly with radius. The pressure is proportional to p at the inner edge and q at the outer edge, with one common scale set by the total axial force F. Assume full sliding, constant friction coefficient u and negligible edge effects. What is the resisting torque magnitude about the center?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive inner radius"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Positive inner pressure weight"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Positive outer pressure weight"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive normal load on this one face"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Positive kinetic friction coefficient"
      }
    ],
    "quantity": "Friction torque magnitude",
    "unit": "N*m",
    "expected": "u*F*a*(11*p+17*q)/(2*(4*p+5*q))",
    "derivation": [
      "Put x = r/a. Between 1 and 2 the relative pressure is w(x) = p(2 − x) + q(x − 1). Ring area is proportional to x dx.",
      "Normalizing by F cancels the unknown pressure scale. The effective radius is a times the integral of x²w divided by the integral of xw.",
      "The two integrals from 1 to 2 are (11p + 17q)/12 and (4p + 5q)/6 respectively. Multiply the resulting radius by uF."
    ],
    "check": "Equal weights give uniform pressure and an effective radius of 14a/9. Increasing the outer weight alone moves the resultant outward.",
    "positive": "apqFu",
    "hint": "Divide the friction moment integral by the normal load integral. Which factor comes from a ring’s area, and which comes from its lever arm?",
    "errors": [
      {
        "expression": "u*F*a*(4*p+5*q)/(3*(p+q))",
        "why": "This averages radius with pressure alone. The outer rings have more area for the same radial increment."
      },
      {
        "expression": "u*F*a*(11*p+17*q)/(4*p+5*q)",
        "why": "The two integrated weights have different denominators. This radius lies beyond the outer edge even though every pressure is positive."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.04,
          "p": 2,
          "q": 0.8,
          "F": 1300,
          "u": 0.25
        },
        "result": 19.283333333333335
      },
      {
        "values": {
          "a": 0.075,
          "p": 0.6,
          "q": 2.7,
          "F": 2200,
          "u": 0.17
        },
        "result": 46.30896226415095
      }
    ],
    "edition": "e468cd10c601"
  },
  {
    "course": "machine",
    "week": "10",
    "title": "Which payload makes two reductions demand equal torque?",
    "prompt": "A motor drives a drum through either of two fixed reductions. In both cases the drum has the same positive angular acceleration while accelerating a horizontal slider against constant resistance. Use no slip and neglect transmission inertia. During forward power flow a common efficiency applies to all torque delivered at the drum, including its acceleration. The motor must accelerate its own rotor upstream of the transmission. At what total slider mass do the two required motor torques coincide?",
    "givenMath": [
      "eJab>I+\\frac{Fr}{w}"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Smaller ratio of motor speed to drum speed, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Larger ratio of motor speed to drum speed, greater than a"
      },
      {
        "name": "J",
        "unit": "kg*m^2",
        "meaning": "Motor rotor inertia, positive"
      },
      {
        "name": "I",
        "unit": "kg*m^2",
        "meaning": "Drum inertia excluding the slider, positive"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Drum radius, positive"
      },
      {
        "name": "w",
        "unit": "rad/s^2",
        "meaning": "Prescribed drum angular acceleration, positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Opposing slider force, positive"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Forward transmission efficiency, positive and below one"
      }
    ],
    "quantity": "Slider mass at equal motor torque",
    "unit": "kg",
    "expected": "(e*J*a*b-I-F*r/w)/r^2",
    "derivation": [
      "The slider acceleration is rw. Include both its tangential force demand and drum inertia in the torque Q at the output.",
      "For ratio g the rotor accelerates at gw. The load contribution at the motor falls with ratio, while rotor torque rises with ratio.",
      "Equate the torques and cancel the nonzero difference of ratios. Recover the mass after allowing for drum inertia and resistance."
    ],
    "stepMath": [
      "Q=(I+mr^2)w+Fr",
      "T(g)=Jgw+\\frac{Q}{eg}",
      "Q=eJwab,\\qquad m=\\frac{eJab-I-Fr/w}{r^2}"
    ],
    "check": "Increasing slider mass above the crossover penalizes the smaller reduction more. The larger reduction also requires more motor speed, which needs a separate check.",
    "positive": "abJIrwFe",
    "hint": "Separate the torque that passes through the transmission from the torque accelerating the rotor. Which grows with the ratio?",
    "errors": [
      {
        "expression": "(J*a*b-I-F*r/w)/r^2",
        "why": "This removes transmission loss from the torque balance. The rotor accelerates upstream while the drum and slider are downstream."
      },
      {
        "expression": "(e*J*a*b-I)/r^2",
        "why": "Even at the comparison instant, the drum must overcome slider resistance. That torque uses part of the load available at the crossover."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 3,
          "b": 7,
          "J": 0.0008,
          "I": 0.002,
          "r": 0.035,
          "w": 85,
          "F": 12,
          "e": 0.91
        },
        "result": 6.8137334933974
      },
      {
        "values": {
          "a": 4,
          "b": 9,
          "J": 0.00025,
          "I": 0.001,
          "r": 0.022,
          "w": 120,
          "F": 6,
          "e": 0.88
        },
        "result": 12.02479338843
      }
    ],
    "edition": "d9d2fc4e8e96"
  },
  {
    "course": "machine",
    "week": "11",
    "title": "Count bearing exposure as a load traverses the shaft",
    "prompt": "A simply supported shaft turns at constant frequency n. A downward point load F travels at uniform speed between x = a and x = b, then returns at the same speed, with no dwell. Use quasistatic reactions, no other loads and the stated ball-bearing rating law. Add fractions of rating life spent at each instantaneous load. In a continuous average over complete traverses, how many seconds give unit usage at the right bearing?",
    "givenMath": [
      "N(P)=10^6\\left(\\frac CP\\right)^3\\ \\mathrm{revolutions}"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Bearing span from x = 0 to x = L, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Leftmost load location, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Rightmost load location, greater than a and below L"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Magnitude of moving force, positive"
      },
      {
        "name": "C",
        "unit": "N",
        "meaning": "Right bearing dynamic load rating, positive"
      },
      {
        "name": "n",
        "unit": "Hz",
        "meaning": "Shaft revolutions per second, positive"
      }
    ],
    "quantity": "Time to unit modeled usage at the right bearing",
    "unit": "s",
    "expected": "4000000*C^3*L^3/(n*F^3*(a+b)*(a^2+b^2))",
    "derivation": [
      "Moments about the left bearing give the instantaneous right reaction. The usage rate is revolutions per second divided by life in revolutions at that reaction.",
      "Uniform travel makes each length interval equally frequent on each pass. Average the cube of position, keeping the reaction inside the cube.",
      "Take the reciprocal of the average usage rate. Return travel repeats the same distribution of positions."
    ],
    "stepMath": [
      "P(x)=\\frac{Fx}{L},\\qquad \\dot D(x)=\\frac{n}{10^6}\\left(\\frac{Fx}{CL}\\right)^3",
      "\\overline{x^3}=\\frac1{b-a}\\int_a^b x^3\\,dx=\\frac{(a+b)(a^2+b^2)}4",
      "t=\\frac{4\\cdot10^6 C^3L^3}{nF^3(a+b)(a^2+b^2)}"
    ],
    "check": "As b approaches a, the expression becomes the fixed-load rating life in seconds. Unit usage under this accumulation rule gives no exact failure time for a particular bearing.",
    "positive": "LabFCn",
    "hint": "Calculate usage per revolution at a given load position first. What function of position needs a time average?",
    "errors": [
      {
        "expression": "8000000*(C*L)^3/(n*F^3*(a+b)^3)",
        "why": "This cubes the average reaction. The high-load part of the traverse carries extra weight in the average of the cubed reaction."
      },
      {
        "expression": "1000000*(C*L)^3/(n*(F*b)^3)",
        "why": "This holds the maximum bearing force for the entire record. The load only reaches that extreme at a turnaround."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.46,
          "a": 0.12,
          "b": 0.36,
          "F": 1800,
          "C": 6200,
          "n": 18
        },
        "result": 12788358.57367
      },
      {
        "values": {
          "L": 0.38,
          "a": 0.05,
          "b": 0.19,
          "F": 2400,
          "C": 4300,
          "n": 24
        },
        "result": 5677702.526723
      }
    ],
    "edition": "59bc0328353f"
  },
  {
    "course": "machine",
    "week": "12",
    "title": "Divide a precision budget between two operations",
    "prompt": "A centered gap has the signed stack A − 2B + C. All tolerance extremes can occur together. Its present worst-case half-width exceeds the allocation by e. Two operations can reduce the half-widths of A and B by x and y respectively. The available reductions exceed e for A and e/2 for B. For nonnegative reductions the extra process cost in points is (x/a)² + (y/b)². How much should the half-width of A be reduced to close the deficit at minimum extra cost?",
    "variables": [
      {
        "name": "e",
        "unit": "m",
        "meaning": "Positive excess of gap half-width"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive reduction in A costing one point by itself"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Positive reduction in B costing one point by itself"
      }
    ],
    "quantity": "Optimal reduction of the A half-width",
    "unit": "m",
    "expected": "e*a^2/(a^2+4*b^2)",
    "derivation": [
      "A reduction y in B cuts the worst-case gap half-width by 2y. Extra tightening costs points, so the optimum satisfies x + 2y = e.",
      "Substitute y = (e − x)/2. The cost slope is 2x/a² − (e − x)/(2b²). Set it to zero.",
      "Rearranging gives x(a² + 4b²) = ea². The slope increases strictly with x and changes sign between zero and e, so this interior point is the unique minimum."
    ],
    "check": "If both operations have the same cost scale, x = e/5 and y = 2e/5. The second operation then supplies four fifths of the required gap reduction.",
    "positive": "eab",
    "hint": "Write the line of reductions that just meets the gap allocation. Along that line, where does the cost stop falling?",
    "errors": [
      {
        "expression": "e*a^2/(a^2+b^2)",
        "why": "This gives both dimensions unit influence. Reducing the B half-width by one unit buys two units of gap precision."
      },
      {
        "expression": "e*a^2/(a^2+2*b^2)",
        "why": "The sensitivity factor enters twice. Substituting the required reduction of B into a squared cost gives a denominator of four."
      }
    ],
    "samples": [
      {
        "values": {
          "e": 0.000045,
          "a": 0.00003,
          "b": 0.00002
        },
        "result": 0.0000162
      },
      {
        "values": {
          "e": 0.000018,
          "a": 0.00001,
          "b": 0.000025
        },
        "result": 6.923076923076924e-7
      }
    ],
    "edition": "83fc63df79bd"
  },
  {
    "course": "machine",
    "week": "13",
    "title": "How long can a repeat repair wait?",
    "prompt": "A repairable model station alternates operating and outage intervals. Each outage begins with one diagnosis. Every repair attempt takes time r followed by verification time v. Each attempt independently restores service with probability p. Failure adds a wait w before the next attempt, with no new diagnosis. Successful verification ends the outage. Assume identical independent renewal cycles and no overlapping work. What maximum wait preserves a specified long-run operating fraction?",
    "givenMath": [
      "p\\left[U\\frac{1-A}{A}-d\\right]>r+v"
    ],
    "variables": [
      {
        "name": "U",
        "unit": "s",
        "meaning": "Mean operating time per renewal cycle, positive"
      },
      {
        "name": "d",
        "unit": "s",
        "meaning": "Time for the single diagnosis, positive"
      },
      {
        "name": "r",
        "unit": "s",
        "meaning": "Duration of each repair attempt, positive"
      },
      {
        "name": "v",
        "unit": "s",
        "meaning": "Duration of each verification, positive"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Restoration probability per attempt, strictly between zero and one"
      },
      {
        "name": "A",
        "unit": "1",
        "meaning": "Minimum long-run operating fraction, strictly between zero and one"
      }
    ],
    "quantity": "Greatest permitted wait after each unsuccessful verification",
    "unit": "s",
    "expected": "(p*(U*(1-A)/A-d)-r-v)/(1-p)",
    "derivation": [
      "The operating fraction uses mean operating time divided by mean cycle time. Deduct the one-time diagnosis from the available outage budget.",
      "Let H be the expected remaining downtime at the start of an attempt. After failure the same process begins again, following the wait.",
      "At the largest permissible wait, H reaches B. Solve the recurrence for w at that boundary."
    ],
    "stepMath": [
      "B=U\\frac{1-A}{A}-d",
      "H=r+v+(1-p)(w+H)",
      "w_{\\max}=\\frac{p[U(1-A)/A-d]-r-v}{1-p}"
    ],
    "check": "At zero wait, repeated attempts still consume an average of (r + v)/p seconds. If the time budget barely covers those attempts, almost no queue delay is available.",
    "positive": "UdrvpA",
    "hint": "After a failed verification, which steps recur? Compare the mean of all those recurring steps with the downtime budget left after diagnosis.",
    "errors": [
      {
        "expression": "p*(U*(1-A)/A-d)-r-v",
        "why": "This charges the wait to every attempt. A successful verification ends the outage immediately, so only failures incur a wait."
      },
      {
        "expression": "(p*U*(1-A)/A-d-r-v)/(1-p)",
        "why": "This charges a fresh diagnosis to each attempt. The problem assigns diagnosis only once per outage."
      }
    ],
    "samples": [
      {
        "values": {
          "U": 36000,
          "d": 220,
          "r": 480,
          "v": 180,
          "p": 0.75,
          "A": 0.94
        },
        "result": 3593.6170212766
      },
      {
        "values": {
          "U": 120000,
          "d": 1200,
          "r": 900,
          "v": 300,
          "p": 0.83,
          "A": 0.95
        },
        "result": 17918.26625387
      }
    ],
    "edition": "293c1c06a08b"
  },
  {
    "course": "machine",
    "week": "14",
    "title": "Identify the return spring from paired drive records",
    "prompt": "A belt carriage passes two stations L apart in both directions. A preloaded spring pulls toward the first station and its force rises linearly with outward travel. The two passes use independent speed profiles. At each sampled station the return velocity and acceleration are the negatives of their outward values. Resistance opposes travel with equal magnitude on both passes at each station, possibly differing between stations. Assume ideal fixed gearing, no slip, constant inertias and one common additive motor torque bias. What spring rate follows from the four signed readings?",
    "givenMath": [
      "C+D>A+B,\\qquad T>0\\ \\text{drives outward}"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Distance from the first station to the second along outward travel, positive"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Drive pulley radius, positive"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Motor revolutions per pulley revolution, positive"
      },
      {
        "name": "A",
        "unit": "N*m",
        "meaning": "First station motor torque on the outward pass, signed"
      },
      {
        "name": "B",
        "unit": "N*m",
        "meaning": "First station motor torque on the return pass, signed"
      },
      {
        "name": "C",
        "unit": "N*m",
        "meaning": "Second station motor torque on the outward pass, signed"
      },
      {
        "name": "D",
        "unit": "N*m",
        "meaning": "Second station motor torque on the return pass, signed"
      }
    ],
    "quantity": "Linear return spring rate",
    "unit": "N/m",
    "expected": "g*(C+D-A-B)/(2*r*L)",
    "derivation": [
      "Take positive motor torque to drive outward on both passes. At one station the inertial and resistance terms change sign. Averaging leaves the spring demand and the common bias z.",
      "Subtract the station averages. The sensor bias and the initial spring preload cancel. The spring force rises by kL.",
      "Convert the signed motor torque difference to a pulley force difference and divide by the station spacing."
    ],
    "stepMath": [
      "\\overline T(x)=z+\\frac{r}{g}F_{\\rm spring}(x)",
      "\\frac{C+D}{2}-\\frac{A+B}{2}=\\frac{r}{g}kL",
      "k=\\frac{g(C+D-A-B)}{2rL}"
    ],
    "check": "A common torque offset leaves the rate unchanged. If the return pass has a different resistance magnitude at a given station, its uncancelled contribution can look like spring force.",
    "positive": "Lrg",
    "hint": "Use one fixed torque sign on both passes. At the same station, which terms change sign with motion and which stay in the same direction?",
    "errors": [
      {
        "expression": "g*(C-D-A+B)/(2*r*L)",
        "why": "Subtracting the two passes at one station removes its spring force. The resulting difference contains the terms that reverse with motion."
      },
      {
        "expression": "(C+D-A-B)/(2*r*L*g)",
        "why": "The readings are at the motor. With g motor turns per pulley turn, the pulley torque difference is g times the motor difference."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.18,
          "r": 0.025,
          "g": 5,
          "A": 0.48,
          "B": -0.12,
          "C": 0.64,
          "D": 0.08
        },
        "result": 200
      },
      {
        "values": {
          "L": 0.11,
          "r": 0.04,
          "g": 3,
          "A": 0.9,
          "B": 0.3,
          "C": 1.38,
          "D": 0.42
        },
        "result": 204.54545454545
      }
    ],
    "edition": "1446eb2a1237"
  }
] satisfies Application[]
