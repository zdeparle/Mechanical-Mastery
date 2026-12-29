import type {Application} from '../check'

export default [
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
  }
] satisfies Application[]
