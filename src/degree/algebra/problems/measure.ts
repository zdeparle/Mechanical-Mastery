import type {Application} from '../check'

export default [
  {
    "course": "measure",
    "week": "02",
    "title": "How much drift survives a reversed sequence?",
    "prompt": "A linear force sensor has sensitivity S. Record its voltage under a constant test force at times −a and +a, and under zero force at −b and +b on the same clock. Subtract the mean zero reading from the mean test reading and divide by S. Additive voltage drift is quadratic in time with coefficient c on time squared. What signed force bias remains, estimate minus truth? Ignore noise and hysteresis.",
    "variables": [
      {
        "name": "S",
        "unit": "V/N",
        "meaning": "Calibration sensitivity, positive"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Outer reading time from the midpoint, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Inner reading time, positive and less than a"
      },
      {
        "name": "c",
        "unit": "V/s^2",
        "meaning": "Signed quadratic coefficient of the drift"
      }
    ],
    "quantity": "Residual force bias",
    "unit": "N",
    "expected": "c*(a^2-b^2)/S",
    "derivation": [
      "The two members of each pair have opposite times. Averaging each pair removes any linear drift term.",
      "A common constant offset cancels between pair means. Their quadratic contributions remain ca² and cb² because squaring preserves each time magnitude.",
      "Subtract the inner contribution from the outer and divide the remaining voltage by the positive sensitivity."
    ],
    "check": "Pure linear drift leaves no bias. If all time offsets are halved, the bias from the quadratic term falls to one quarter.",
    "positive": "Sab",
    "hint": "Apply the drift law to each signed time before averaging. Which powers of time survive inside a symmetric pair?",
    "errors": [
      {
        "expression": "c*(a-b)^2/S",
        "why": "The drift law acts on the original reading times. Subtract the two squared offsets after applying the law to each pair."
      },
      {
        "expression": "c*(a^2+b^2)/S",
        "why": "Both pairs contain quadratic drift of the same sign. The zero-pair mean is subtracted from the test-pair mean."
      }
    ],
    "samples": [
      {
        "values": {
          "S": 0.02,
          "a": 6,
          "b": 2,
          "c": 0.00004
        },
        "result": 0.064
      },
      {
        "values": {
          "S": 0.008,
          "a": 5,
          "b": 1.5,
          "c": -0.00003
        },
        "result": -0.0853125
      }
    ],
    "edition": "7b96a4ada8fe"
  },
  {
    "course": "measure",
    "week": "05",
    "title": "Recover a sensor’s source resistance",
    "prompt": "Model a steady sensor as an ideal DC source in series with a resistance. Both the source voltage and resistance are positive and unknown. Two meters are used one at a time. The meter of input resistance a reads u. The meter of larger input resistance b reads v. Assume no instrument errors or change in the sensor. Find the source resistance without measuring its open-circuit voltage.",
    "variables": [
      {
        "name": "a",
        "unit": "ohm",
        "meaning": "First meter resistance, positive"
      },
      {
        "name": "b",
        "unit": "ohm",
        "meaning": "Second meter resistance, greater than a"
      },
      {
        "name": "u",
        "unit": "V",
        "meaning": "First positive voltage reading"
      },
      {
        "name": "v",
        "unit": "V",
        "meaning": "Second reading, greater than u with v/b less than u/a"
      }
    ],
    "quantity": "Sensor source resistance",
    "unit": "ohm",
    "expected": "a*b*(v-u)/(b*u-a*v)",
    "derivation": [
      "Let R be the source resistance. Currents in the two tests are u/a and v/b. Reconstruct the same open-circuit voltage as u + Ru/a and as v + Rv/b.",
      "Subtract the lower reading from the higher. Its increase equals R times the decrease in current.",
      "Divide v − u by u/a − v/b and clear the meter resistances. The stated current ordering makes the denominator strictly positive."
    ],
    "check": "When the two readings approach each other at distinct, fixed resistances and a common positive voltage, the inferred source resistance approaches zero.",
    "positive": "abuv",
    "hint": "Each meter gives both a terminal voltage and the current leaving the source. What voltage would the same source have at zero current?",
    "errors": [
      {
        "expression": "a*(v-u)/u",
        "why": "This assumes that the second meter reads the open-circuit voltage. Its finite input also draws current, so v still falls below that voltage."
      },
      {
        "expression": "a*b*(v-u)/(b*u+a*v)",
        "why": "The drop across the source resistance decreases when the second meter replaces the first. Use the difference of the test currents to explain the change in terminal voltage."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1000,
          "b": 4000,
          "u": 1,
          "v": 2
        },
        "result": 2000
      },
      {
        "values": {
          "a": 20000,
          "b": 80000,
          "u": 2.8,
          "v": 3.5
        },
        "result": 7272.727272727274
      }
    ],
    "edition": "f352a776c473"
  },
  {
    "course": "measure",
    "week": "09",
    "title": "Separate airflow error from a surface change",
    "prompt": "A passive temperature probe is coupled to a fixed warm surface by conductance G and to cooler air by conductance H. Only the air-side conductance changes when a fan starts. The probe’s steady temperature above the same air temperature falls from u to v. Assume just these two linear paths and no internal heating. By how much did air-side conductance increase?",
    "variables": [
      {
        "name": "G",
        "unit": "W/K",
        "meaning": "Surface contact conductance, positive"
      },
      {
        "name": "H",
        "unit": "W/K",
        "meaning": "Initial air conductance, positive"
      },
      {
        "name": "u",
        "unit": "K",
        "meaning": "Initial excess above air, positive"
      },
      {
        "name": "v",
        "unit": "K",
        "meaning": "Final excess above air, strictly between zero and u"
      }
    ],
    "quantity": "Increase in air conductance",
    "unit": "W/K",
    "expected": "(G+H)*(u-v)/v",
    "derivation": [
      "Call the fixed surface temperature above air D. Initially heat balance gives G(D − u) = Hu, so GD = (G + H)u.",
      "At the new equilibrium with conductance increase x, the same GD equals (G + H + x)v.",
      "Subtract (G + H)v from the first expression and divide by the positive final excess v. No absolute surface temperature is needed."
    ],
    "check": "If airflow leaves the reading unchanged, the inferred increase vanishes. Halving the excess requires doubling the total conductance away from the sensing element.",
    "positive": "GHuv",
    "hint": "Keep the surface temperature as one unknown common to both steady balances. Can the two equations remove it?",
    "errors": [
      {
        "expression": "H*(u-v)/v",
        "why": "This would fit a fixed heat input to the probe. A colder probe receives more heat through the same surface contact, so that path also enters the balance."
      },
      {
        "expression": "(G+H)*(u-v)/u",
        "why": "The added path carries heat at the new probe-to-air difference. Dividing by the original, larger excess understates the required increase."
      }
    ],
    "samples": [
      {
        "values": {
          "G": 0.12,
          "H": 0.03,
          "u": 32,
          "v": 20
        },
        "result": 0.09
      },
      {
        "values": {
          "G": 0.27,
          "H": 0.04,
          "u": 17,
          "v": 13
        },
        "result": 0.09538461538461539
      }
    ],
    "edition": "61fab206a1c6"
  },
  {
    "course": "measure",
    "week": "14",
    "title": "One flow bias in two parts of a pump calculation",
    "prompt": "A steady pump test uses equal-elevation taps, uniform inlet and outlet velocity profiles and a positive static pressure rise p. True volume flow is Q. The analyst mistakenly uses gQ for throughput and to infer the two section speeds. Density r and shaft power W are correct. Find the signed bias in hydraulic efficiency, reported minus true. Express efficiency as a ratio.",
    "variables": [
      {
        "name": "Q",
        "unit": "m^3/s",
        "meaning": "True volume flow, positive"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Flow scale multiplier, positive"
      },
      {
        "name": "a",
        "unit": "m^2",
        "meaning": "Inlet area, positive"
      },
      {
        "name": "b",
        "unit": "m^2",
        "meaning": "Outlet area, positive and less than a"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Fluid density, positive"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Static outlet pressure minus inlet pressure, positive"
      },
      {
        "name": "W",
        "unit": "W",
        "meaning": "Shaft power entering the pump, positive"
      }
    ],
    "quantity": "Signed efficiency bias",
    "unit": "1",
    "expected": "Q*((g-1)*p+r*Q^2*(g^3-1)*(1/b^2-1/a^2)/2)/W",
    "derivation": [
      "At volume rate x the inlet and outlet speeds are x/a and x/b. Hydraulic power is x times the static rise plus the change in kinetic energy flow.",
      "The static contribution is px. The kinetic contribution is rx³(1/b² − 1/a²)/2 because the inferred speeds are squared before multiplying by throughput.",
      "Evaluate at gQ and at Q. Subtract the true power from the reported one and divide by the same positive shaft power."
    ],
    "check": "Equal section areas eliminate the kinetic contribution to the bias. With a smaller outlet, an overread inflates both contributions and the kinetic part grows cubically.",
    "positive": "QgabrpW",
    "hint": "Separate hydraulic power into pressure work and transported kinetic energy. How many times does the indicated flow appear in each part?",
    "errors": [
      {
        "expression": "(g-1)*Q*(p+r*Q^2*(1/b^2-1/a^2)/2)/W",
        "why": "This changes only throughput while keeping both section speeds exact. The same erroneous rate was also used to compute the velocities."
      },
      {
        "expression": "Q*((g-1)*p+r*Q^2*(g^2-1)*(1/b^2-1/a^2)/2)/W",
        "why": "The velocity correction scales as flow squared in a pressure balance. To convert that pressure into power the reduction also multiplies it by the reported flow."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 0.003,
          "g": 1.04,
          "a": 0.002,
          "b": 0.0009,
          "r": 998,
          "p": 165000,
          "W": 900
        },
        "result": 0.023840368183703723
      },
      {
        "values": {
          "Q": 0.005,
          "g": 0.97,
          "a": 0.0015,
          "b": 0.00075,
          "r": 950,
          "p": 121000,
          "W": 1000
        },
        "result": -0.02506338750000002
      }
    ],
    "edition": "8459809027f3"
  }
] satisfies Application[]
