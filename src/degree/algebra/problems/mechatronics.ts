import type {Application} from '../check'

export default [
  {
    "course": "mechatronics",
    "week": "03",
    "title": "Velocity at the middle encoder edge",
    "prompt": "A calibrated encoder gives one positive edge per distance d. Three successive positive edges arrive at times −a, 0 and b. The carriage has constant acceleration and moves forward throughout the two intervals. Assume exact timing, uniform pitch and no missed edges. Find the instantaneous carriage velocity at the middle edge. The ratio a/b is between 0.75 and 1.25.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive displacement per edge"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Positive duration of the earlier interval"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Positive duration of the later interval"
      }
    ],
    "quantity": "Velocity at the middle edge",
    "unit": "m/s",
    "expected": "d*(a^2+b^2)/(a*b*(a+b))",
    "derivation": [
      "Velocity is linear in time, so each interval mean equals the velocity at that interval’s midpoint. The two known points are (−a/2, d/a) and (b/2, d/b).",
      "Interpolate this line at time zero. Weight the earlier velocity by b/(a + b) and the later one by a/(a + b).",
      "Combine the two weighted contributions. The larger weight belongs to the velocity measured closer in time to the middle edge."
    ],
    "check": "Equal durations give d/a. When the later interval is shorter, the estimate at zero lies closer to its higher measured speed.",
    "positive": "dab",
    "hint": "For constant acceleration, where in each time interval does the instantaneous speed equal the interval mean?",
    "errors": [
      {
        "expression": "2*d/(a+b)",
        "why": "This is the mean speed over both intervals. Its time is the midpoint between the first and last edges, which need not coincide with the middle edge."
      },
      {
        "expression": "(d/a+d/b)/2",
        "why": "Equal weights interpolate halfway between the two interval midpoints. Those times are generally unequal distances from zero."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.000005,
          "a": 0.00042,
          "b": 0.00036
        },
        "result": 0.012973137973137972
      },
      {
        "values": {
          "d": 0.000012,
          "a": 0.0031,
          "b": 0.0038
        },
        "result": 0.0035506016092123724
      }
    ],
    "edition": "fff591b7e174"
  },
  {
    "course": "mechatronics",
    "week": "07",
    "title": "Peak DC-link energy during a decaying return",
    "prompt": "During a simulated braking pulse the motor drive returns electrical power P(1 − t/T) to a DC link from t = 0 to T. A separate load draws constant power B throughout, with 0 < B < P. There is no other power flow. Assume the link capacitor can supply the late deficit and the stated powers stay valid. What is the greatest increase in capacitor energy above its value at t = 0 during this pulse?",
    "variables": [
      {
        "name": "P",
        "unit": "W",
        "meaning": "Positive initial drive return power"
      },
      {
        "name": "B",
        "unit": "W",
        "meaning": "Constant load power strictly between zero and P"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive pulse duration"
      }
    ],
    "quantity": "Peak increase of stored energy",
    "unit": "J",
    "expected": "T*(P-B)^2/(2*P)",
    "derivation": [
      "The capacitor sees the net power P(1 − t/T) − B. It starts positive and ends negative.",
      "Its single zero at time T(1 − B/P) marks the peak of accumulated energy. The later portion of the pulse draws some energy back out.",
      "The positive part of the net-power plot is a triangle of height P − B. Multiply its base by its height and divide by two."
    ],
    "check": "When B exceeds P/2 the final stored energy is below its initial value, yet the capacitor still experiences an earlier positive peak.",
    "positive": "PBT",
    "hint": "The time of maximum stored energy can be inside the pulse. What must be true of the two powers at that instant?",
    "errors": [
      {
        "expression": "T*(P/2-B)",
        "why": "This integrates all the way to the end. The capacitor starts discharging as soon as the load overtakes the returned power."
      },
      {
        "expression": "P*T/2",
        "why": "This integrates the motor return alone. The concurrent load removes energy even during the rising portion of the capacitor record."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 250,
          "B": 80,
          "T": 0.028
        },
        "result": 1.6184
      },
      {
        "values": {
          "P": 120,
          "B": 89,
          "T": 0.12
        },
        "result": 0.4805
      }
    ],
    "edition": "d3e7ce69b457"
  },
  {
    "course": "mechatronics",
    "week": "09",
    "title": "Infer resisting torque without a torque sensor",
    "prompt": "A rotor coasts down with no motor torque. At one chosen positive angular speed its deceleration magnitude is a. A second test adds a balanced coaxial disk of known inertia J and measures deceleration magnitude b at the same speed. The disk rotates rigidly with the rotor. Assume the total resisting torque is unchanged at that speed, including bearing losses. The original inertia is unknown. Find the resisting torque magnitude.",
    "variables": [
      {
        "name": "a",
        "unit": "1/s^2",
        "meaning": "Original positive deceleration magnitude in rad/s²"
      },
      {
        "name": "b",
        "unit": "1/s^2",
        "meaning": "Loaded deceleration magnitude with 0 < b < a"
      },
      {
        "name": "J",
        "unit": "kg*m^2",
        "meaning": "Positive added disk inertia"
      }
    ],
    "quantity": "Resisting torque magnitude",
    "unit": "N*m",
    "expected": "J*a*b/(a-b)",
    "derivation": [
      "Let I be the unknown original inertia. The two torque magnitudes at the selected speed are Ia and (I + J)b.",
      "Set the two values equal. The measured reduction in deceleration gives I(a − b) = Jb.",
      "Eliminate I by multiplying the recovered inertia by the original deceleration a. The torque direction is opposite the positive spin."
    ],
    "check": "As the two readings approach one another, uncertainty in their difference becomes important. The experiment needs a resolvable change of deceleration.",
    "positive": "abJ",
    "hint": "At the chosen speed, write one torque balance for each run. Which term has the same value in both balances?",
    "errors": [
      {
        "expression": "J*b/(a-b)",
        "why": "This is the inertia of the original rotor. A torque needs an additional factor of angular acceleration."
      },
      {
        "expression": "J*b",
        "why": "This accounts only for slowing the added disk. The original rotor slows at the same rate during the second test."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 26,
          "b": 14,
          "J": 0.0028
        },
        "result": 0.08493333333333335
      },
      {
        "values": {
          "a": 2.75,
          "b": 2.1,
          "J": 0.04
        },
        "result": 0.35538461538461547
      }
    ],
    "edition": "33fa129ec7e2"
  },
  {
    "course": "mechatronics",
    "week": "14",
    "title": "A heating check for a qualification stroke",
    "prompt": "A direct-drive carriage follows x = d(10z³ − 15z⁴ + 6z⁵), with z = t/T from zero to one. Against positive travel a constant process resistance F and viscous force of magnitude b times speed act together. The only other horizontal force is the actuator thrust. Ignore losses beyond those specified and assume exact tracking. Current is proportional to signed thrust, with either sign available. A simulation compares winding heating with a reference trial holding thrust H for the same duration. With constant winding resistance and no idle time included, find the stroke’s copper loss energy divided by the reference loss energy.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive stroke"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive duration"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive constant resisting force"
      },
      {
        "name": "b",
        "unit": "N*s/m",
        "meaning": "Positive viscous coefficient"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive translating mass"
      },
      {
        "name": "H",
        "unit": "N",
        "meaning": "Positive reference thrust"
      }
    ],
    "quantity": "Stroke to reference copper loss ratio",
    "unit": "1",
    "expected": "(F^2+2*F*b*d/T+(10*(b*d/T)^2+120*(m*d/T^2)^2)/7)/H^2",
    "derivation": [
      "Write q for the polynomial in z. The signed thrust is F + (bd/T)q′ + (md/T²)q″. Loss power is proportional to thrust squared. Since dt = T dz, divide its mean over 0 ≤ z ≤ 1 by H² to get the energy ratio.",
      "Both ends are at rest. Integrating q″ gives zero, and integrating q′q″ gives the zero change in (q′)²/2. The term containing F times q′ remains because the integral of q′ is one.",
      "Use q′ = 30z²(1 − z)² and q″ = 60z(1 − z)(1 − 2z). Squaring and integrating the polynomials gives 10/7 and 120/7 respectively. Combine the surviving terms before dividing by H²."
    ],
    "check": "At very long stroke times the loss ratio approaches (F/H)². With pure inertia the mean square varies inversely with the fourth power of duration.",
    "positive": "dTFbmH",
    "hint": "Square the instantaneous force balance before averaging. Look for cross terms whose integrals depend only on endpoint velocities or displacement.",
    "errors": [
      {
        "expression": "(F+b*d/T)^2/H^2",
        "why": "This squares the average thrust. A zero mean acceleration can still produce substantial current of both signs and increase heating."
      },
      {
        "expression": "(F^2+(10*(b*d/T)^2+120*(m*d/T^2)^2)/7)/H^2",
        "why": "The constant resistance and viscous terms reinforce one another over a net forward displacement. Their cross term survives the integration."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.24,
          "T": 0.72,
          "F": 7,
          "b": 8,
          "m": 2.5,
          "H": 14
        },
        "result": 0.6094719192791755
      },
      {
        "values": {
          "d": 0.055,
          "T": 0.18,
          "F": 2.8,
          "b": 14,
          "m": 0.7,
          "H": 6
        },
        "result": 2.281751765482904
      }
    ],
    "edition": "07631f8d7473"
  }
] satisfies Application[]
