import type {Application} from '../check'

export default [
  {
    "course": "energy",
    "week": "03",
    "title": "A thermal refrigerator with a measured exergy loss",
    "prompt": "A steady cyclic refrigerator receives heat rate Q from a reservoir at h times ambient absolute temperature. It removes heat from a cold chamber at c times ambient absolute temperature. All rejected heat goes to the ambient reservoir. There is no shaft work or other energy exchange. A balance attributes fraction f of the incoming hot-side heat exergy to internal destruction. Find the positive heat removal rate from the cold chamber.",
    "variables": [
      {
        "name": "Q",
        "unit": "W",
        "meaning": "Positive hot-side heat input rate"
      },
      {
        "name": "h",
        "unit": "1",
        "meaning": "Hot-to-ambient absolute temperature ratio greater than one"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Cold-to-ambient absolute temperature ratio strictly between zero and one"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Destroyed fraction of input exergy strictly between zero and one"
      }
    ],
    "quantity": "Cold-side cooling rate",
    "unit": "W",
    "expected": "Q*(1-f)*(h-1)*c/(h*(1-c))",
    "derivation": [
      "Heat enters at h times the reference temperature. Its incoming exergy rate is Q(1 − 1/h). Heat crossing the boundary at ambient carries zero exergy relative to that environment.",
      "If the chamber supplies heat rate L to the device, its signed contribution to the device exergy balance is L(1 − 1/c). Since c < 1, maintaining the cooling duty consumes exergy.",
      "After internal destruction, the remaining input exergy rate is (1 − f)Q(1 − 1/h). Equate it to L(1/c − 1) and isolate L."
    ],
    "check": "As the hot-side temperature approaches ambient, the cooling rate tends to zero. Increasing the destroyed fraction also reduces the available cooling.",
    "positive": "Qhcf",
    "hint": "Write signed exergy transfers for the three heat ports. Which port lies below the reference temperature?",
    "errors": [
      {
        "expression": "Q*(1-f)*c/(1-c)",
        "why": "This counts all the input heat as available work. At a finite hot-side temperature only a fraction of that heat is exergy."
      },
      {
        "expression": "Q*f*(h-1)*c/(h*(1-c))",
        "why": "The reported fraction describes destroyed exergy. Only the remaining fraction can support the cooling duty."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 8200,
          "h": 1.45,
          "c": 0.9,
          "f": 0.68
        },
        "result": 7329.103448275862
      },
      {
        "values": {
          "Q": 48000,
          "h": 1.26,
          "c": 0.86,
          "f": 0.42
        },
        "result": 35289.251700680274
      }
    ],
    "edition": "c6e97f5af71a"
  },
  {
    "course": "energy",
    "week": "06",
    "title": "A second bleed downstream of regeneration",
    "prompt": "In a steady regenerative steam cycle an early turbine bleed supplies a high-pressure open heater. A later bleed supplies a low-pressure open heater. All condenser flow passes through the low heater and then the high heater. Each heater mixes only its own bleed with pumped liquid from below. At the high heater the liquid gains specific enthalpy a and the bleed loses b, each relative to its own inlet. At the low heater the respective changes are a gain c and a loss d. Account for pump work in those inlet states. Neglect heater losses, speed and height changes. What fraction of the original turbine inlet flow goes to the low heater as bleed steam?",
    "variables": [
      {
        "name": "a",
        "unit": "J/kg",
        "meaning": "Positive high-heater enthalpy rise of the liquid stream"
      },
      {
        "name": "b",
        "unit": "J/kg",
        "meaning": "Positive high-heater enthalpy drop of the bleed stream"
      },
      {
        "name": "c",
        "unit": "J/kg",
        "meaning": "Positive low-heater enthalpy rise of the liquid stream"
      },
      {
        "name": "d",
        "unit": "J/kg",
        "meaning": "Positive low-heater enthalpy drop of the bleed stream"
      }
    ],
    "quantity": "Low-pressure bleed per unit main flow",
    "unit": "1",
    "expected": "b*c/((a+b)*(c+d))",
    "derivation": [
      "Use one unit of main steam. If the early bleed fraction is x, the high-heater balance is (1 − x)a = xb. Thus 1 − x = b/(a + b) passes through the low heater as mixed outlet flow.",
      "Let y denote the later bleed on the original main-flow basis. The condenser returns 1 − x − y. The low-heater balance is (1 − x − y)c = yd.",
      "Solve for y as the product of the low-heater outlet fraction and its own local bleed fraction c/(c + d)."
    ],
    "check": "When the high heater requires almost no enthalpy increase, nearly the entire flow reaches the low heater. Its local and main-flow fractions then agree.",
    "positive": "abcd",
    "hint": "Normalize all three turbine outlets to one unit entering the first stage. Which fraction bypasses the low-pressure heater entirely?",
    "errors": [
      {
        "expression": "c/(c+d)",
        "why": "This is the fraction of the low heater’s mixed outlet supplied by its bleed. A portion of the main steam has already left through the high-pressure bleed."
      },
      {
        "expression": "a*c/((a+b)*(c+d))",
        "why": "This multiplies the second local fraction by the first bleed fraction. The steam available to the second extraction is the portion that remained in the turbine."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 280000,
          "b": 1780000,
          "c": 380000,
          "d": 2100000
        },
        "result": 0.13239899780770437
      },
      {
        "values": {
          "a": 410000,
          "b": 1640000,
          "c": 215000,
          "d": 2030000
        },
        "result": 0.07661469933184856
      }
    ],
    "edition": "dd952c21308e"
  },
  {
    "course": "energy",
    "week": "10",
    "title": "A load ramp that crosses pump capacity",
    "prompt": "Over duration T the useful heating load rises linearly from C − a to C + b. A heat pump follows the load up to its constant thermal capacity C and operates at fixed heating COP p, including auxiliaries. A resistance heater of unit efficiency supplies the rest. Assume no storage, cycling losses or other loads. What total electrical energy is needed over this interval?",
    "variables": [
      {
        "name": "C",
        "unit": "W",
        "meaning": "Positive rated useful heating power of the pump"
      },
      {
        "name": "a",
        "unit": "W",
        "meaning": "Initial unused capacity, strictly between zero and C"
      },
      {
        "name": "b",
        "unit": "W",
        "meaning": "Positive final heating shortfall at pump capacity"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive interval duration"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Heating COP greater than one"
      }
    ],
    "quantity": "Electrical energy input",
    "unit": "J",
    "expected": "T*((2*C+b-a)*(a+b)+(p-1)*b^2)/(2*p*(a+b))",
    "derivation": [
      "The full ramp requires useful heat T[C + (b − a)/2]. Pump capacity is reached after fraction a/(a + b) of the duration.",
      "The resistance heater sees a triangular demand rising to b over the remaining time Tb/(a + b). Its useful heat is Tb²/[2(a + b)].",
      "Divide total useful heat by p as a first estimate. For each joule supplied by resistance, add the missing electrical input 1 − 1/p joules."
    ],
    "check": "At p approaching one, the split between devices becomes irrelevant. As b approaches zero the resistance contribution vanishes quadratically.",
    "positive": "CabTp",
    "hint": "Locate the capacity crossing in time. Sketch the shortfall after that instant and use its area to calculate the electricity needed for backup.",
    "errors": [
      {
        "expression": "T*(C+(b-a)/2)/p",
        "why": "This assigns the favorable pump COP to the entire load even after the pump reaches capacity."
      },
      {
        "expression": "T*(C+(b-a)/2)/p+T*(p-1)*b/(2*p)",
        "why": "This spreads a triangular backup load over all of T. Resistance heat starts only when the rising load reaches C."
      }
    ],
    "samples": [
      {
        "values": {
          "C": 18000,
          "a": 3000,
          "b": 6000,
          "T": 14400,
          "p": 3
        },
        "result": 112800000
      },
      {
        "values": {
          "C": 7000,
          "a": 4000,
          "b": 1250,
          "T": 7200,
          "p": 2.4
        },
        "result": 17500000
      }
    ],
    "edition": "b5a8d83d7d8e"
  },
  {
    "course": "energy",
    "week": "12",
    "title": "A daily storage cycle with two deliveries",
    "prompt": "A thermal store starts each day at reserve S. An input pulse deposits fraction c of its supplied energy into storage. Before useful delivery A, inventory falls to fraction r of its post-charge value. After that withdrawal, the store retains fraction q of its remaining inventory before useful delivery B. Each withdrawal delivers fraction h of the energy removed. Assume no other losses. Neither the rate limits nor the storage capacity bind in this trial. What input energy returns the store exactly to S just after delivery B?",
    "variables": [
      {
        "name": "S",
        "unit": "J",
        "meaning": "Positive internal reserve"
      },
      {
        "name": "A",
        "unit": "J",
        "meaning": "Positive first useful delivery"
      },
      {
        "name": "B",
        "unit": "J",
        "meaning": "Positive second useful delivery"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Charge efficiency strictly between zero and one"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "First retention fraction strictly between zero and one"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Second retention fraction strictly between zero and one"
      },
      {
        "name": "h",
        "unit": "1",
        "meaning": "Discharge efficiency strictly between zero and one"
      }
    ],
    "quantity": "Required supplied charging energy",
    "unit": "J",
    "expected": "((1-r*q)*S*h+q*A+B)/(c*h*r*q)",
    "derivation": [
      "Work backward from the closing reserve. Just before the last withdrawal the inventory must be S + B/h.",
      "Undo the second hold loss by dividing by q. Add A/h to recover the inventory immediately before the first delivery.",
      "Divide by r to undo the first hold. Subtract the reserve already present at the start and divide by c to recover the energy supplied to the charger."
    ],
    "check": "With retention approaching one in both intervals, the starting reserve cancels. Useful delivery B is more expensive per joule because its supporting inventory experiences both holds.",
    "positive": "SABcrqh",
    "hint": "Start just after the last delivery and reconstruct each earlier inventory. Undo each retention or efficiency factor only when you cross that event.",
    "errors": [
      {
        "expression": "(A+B)/(c*h*r*q)+(1-r*q)*S/(c*r*q)",
        "why": "This charges the first delivery for a second storage interval that takes place after that energy has left."
      },
      {
        "expression": "(q*A+B)/(c*h*r*q)",
        "why": "This replaces the delivered energy but omits losses on the reserve itself. Repeating that schedule would lower the next starting inventory."
      }
    ],
    "samples": [
      {
        "values": {
          "S": 8000000,
          "A": 22000000,
          "B": 12000000,
          "c": 0.94,
          "r": 0.98,
          "q": 0.95,
          "h": 0.89
        },
        "result": 42871188.76389088
      },
      {
        "values": {
          "S": 11000000,
          "A": 15000000,
          "B": 26000000,
          "c": 0.87,
          "r": 0.93,
          "q": 0.96,
          "h": 0.94
        },
        "result": 56850620.29345275
      }
    ],
    "edition": "9ddbc7bdd854"
  }
] satisfies Application[]
