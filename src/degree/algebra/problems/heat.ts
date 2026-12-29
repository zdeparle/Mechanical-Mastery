import type {Application} from '../check'

export default [
  {
    "course": "heat",
    "week": "02",
    "title": "Conductivity with unknown fixture contacts",
    "prompt": "Two steady tests use plane samples of the same material, thickness a then b. The fixture temperatures differ by D in both tests. The unknown total area-specific contact resistance is identical. With one-dimensional conduction, constant properties, no generation and heat fluxes u and v from hot to cold, infer the material conductivity.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "First thickness, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Second thickness, greater than a"
      },
      {
        "name": "D",
        "unit": "K",
        "meaning": "Hot fixture minus cold fixture temperature, positive"
      },
      {
        "name": "u",
        "unit": "W/m^2",
        "meaning": "First heat flux, positive"
      },
      {
        "name": "v",
        "unit": "W/m^2",
        "meaning": "Second heat flux, positive with v below u and bv greater than au"
      }
    ],
    "quantity": "Thermal conductivity",
    "unit": "W/m/K",
    "expected": "u*v*(b-a)/(D*(u-v))",
    "derivation": [
      "Call the shared area-specific contact resistance R and the unknown conductivity k. Write D/u = R + a/k and D/v = R + b/k.",
      "Subtract the first equation from the second. The contacts cancel, leaving D(1/v − 1/u) = (b − a)/k.",
      "Solve for k. Since the thicker sample transmits less heat, the denominator D(u − v) is positive. The condition bv > au gives a positive contact resistance."
    ],
    "check": "For negligible contact resistance, heat flux varies inversely with thickness and the result approaches au/D. When the fluxes are almost equal, a small reading error can change the estimate sharply.",
    "positive": "abDuv",
    "hint": "Divide each measured temperature drop by its own heat flux. Which part of the resulting resistance stays the same across tests?",
    "errors": [
      {
        "expression": "a*u/D",
        "why": "This assigns the entire fixture temperature difference to the first slab. A positive contact drop leaves a smaller temperature change across the material."
      },
      {
        "expression": "(b*v-a*u)/D",
        "why": "Subtracting the two apparent conductivities leaves the effects of both contacts. Each test has a different heat flux and therefore a different contact temperature drop."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.005,
          "b": 0.012,
          "D": 40,
          "u": 5600,
          "v": 3200
        },
        "result": 1.3066666666666666
      },
      {
        "values": {
          "a": 0.002,
          "b": 0.008,
          "D": 18,
          "u": 1600,
          "v": 600
        },
        "result": 0.32
      }
    ],
    "edition": "c583772c8936"
  },
  {
    "course": "heat",
    "week": "05",
    "title": "Temperature swing after many heater cycles",
    "prompt": "A lumped body loses heat to fixed ambient through conductance G. A heater alternates between power P and zero. Each on interval retains fraction f of the starting deviation from its own equilibrium. Each off interval similarly retains fraction g. With constant properties and no other heat source, find peak minus trough temperature in the repeating cycle.",
    "variables": [
      {
        "name": "G",
        "unit": "W/K",
        "meaning": "Thermal conductance, positive"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Power during the on interval, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "On-interval retention, strictly between zero and one"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Off-interval retention, strictly between zero and one"
      }
    ],
    "quantity": "Peak-to-trough temperature difference",
    "unit": "K",
    "expected": "P*(1-f)*(1-g)/(G*(1-f*g))",
    "derivation": [
      "Work in temperatures above ambient. Let x be the trough before heating and y the peak after heating. The on equilibrium is P/G, so y = fx + (1 − f)P/G.",
      "The off equilibrium is zero. Repetition requires x = gy. Therefore (1 − fg)y = (1 − f)P/G.",
      "The swing is y − x = (1 − g)y. Both G and 1 − fg are positive."
    ],
    "check": "If the off interval is long enough for a complete return to ambient, g approaches zero and the swing becomes the rise from a single heating interval.",
    "positive": "GPfg",
    "hint": "Give the peak and trough separate names. Which temperature after cooling must match the starting temperature before heating?",
    "errors": [
      {
        "expression": "P*(1-f)/(G*(1-f*g))",
        "why": "This is the peak above ambient. Some heat remains after the off interval, so subtract the trough above ambient as well."
      },
      {
        "expression": "P*(1-f)*(1-g)/G",
        "why": "This is the drop during the first off interval if the body starts at ambient. Later cycles begin warmer because the off interval does not erase the previous rise."
      }
    ],
    "samples": [
      {
        "values": {
          "G": 6,
          "P": 150,
          "f": 0.55,
          "g": 0.39
        },
        "result": 8.736473583704646
      },
      {
        "values": {
          "G": 1.5,
          "P": 18,
          "f": 0.9,
          "g": 0.72
        },
        "result": 0.9545454545454543
      }
    ],
    "edition": "e6f9bf0f1da2"
  },
  {
    "course": "heat",
    "week": "10",
    "title": "Separate emitted flux from reflection",
    "prompt": "An opaque diffuse gray surface stays at fixed temperature and emissivity. Uniform irradiation increases from a to b. The measured total outgoing flux changes from u to v. Assume all fluxes are hemispherical, with unchanged surface properties and no transmission. Infer the part of the outgoing flux supplied by thermal emission alone.",
    "variables": [
      {
        "name": "a",
        "unit": "W/m^2",
        "meaning": "Initial irradiation, positive"
      },
      {
        "name": "b",
        "unit": "W/m^2",
        "meaning": "Final irradiation, greater than a"
      },
      {
        "name": "u",
        "unit": "W/m^2",
        "meaning": "Initial outgoing flux, positive"
      },
      {
        "name": "v",
        "unit": "W/m^2",
        "meaning": "Final flux with 0 < v − u < b − a and bu > av"
      }
    ],
    "quantity": "Emitted flux",
    "unit": "W/m^2",
    "expected": "(b*u-a*v)/(b-a)",
    "derivation": [
      "The measured outgoing flux is the emitted flux E plus the reflected fraction r of irradiation. Thus u = E + ra and v = E + rb.",
      "Only reflection changes. Divide v − u by the positive irradiation increase b − a to infer r, which lies strictly between zero and one.",
      "Subtract ra from u. The resulting flux is positive under the stated consistency condition bu > av."
    ],
    "check": "As the reflected fraction approaches zero, both outgoing measurements converge to the same emission even if the irradiation levels differ strongly.",
    "positive": "abuv",
    "hint": "Imagine extending the straight line through the two measurements back to zero irradiation. What physical process would still produce an outgoing flux?",
    "errors": [
      {
        "expression": "u-a",
        "why": "This is the first net outward radiative flux. Emission is just one contribution to the outward flux, and the incoming radiation is partly reflected."
      },
      {
        "expression": "u-a*(1-(v-u)/(b-a))",
        "why": "The slope of outgoing flux against irradiation measures the reflected fraction. Its complement is the absorbed fraction, which is not the part added to the emitted flux."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 400,
          "b": 800,
          "u": 650,
          "v": 730
        },
        "result": 570
      },
      {
        "values": {
          "a": 120,
          "b": 600,
          "u": 510,
          "v": 798
        },
        "result": 438
      }
    ],
    "edition": "6f5c0050382a"
  },
  {
    "course": "heat",
    "week": "13",
    "title": "Evaporation cools its own driving surface",
    "prompt": "A wet panel draws heat only from a fixed warm backing through conductance G. All heat supplies steady evaporation. At the backing temperature the vapor mass concentration excess over bulk air is c. Each kelvin of surface cooling reduces that excess by s. Use a dilute linear mass transfer law over area A. How far below backing temperature does the surface settle?",
    "variables": [
      {
        "name": "G",
        "unit": "W/K",
        "meaning": "Thermal conductance to backing, positive"
      },
      {
        "name": "c",
        "unit": "kg/m^3",
        "meaning": "Concentration excess without cooling, positive"
      },
      {
        "name": "s",
        "unit": "kg/m^3/K",
        "meaning": "Concentration decrease per kelvin of cooling, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Wetted area, positive"
      },
      {
        "name": "k",
        "unit": "m/s",
        "meaning": "Mass transfer coefficient, positive"
      },
      {
        "name": "L",
        "unit": "J/kg",
        "meaning": "Latent heat per unit mass, positive"
      }
    ],
    "quantity": "Backing minus surface temperature",
    "unit": "K",
    "expected": "A*k*L*c/(G+A*k*L*s)",
    "derivation": [
      "If the temperature drop is x, the mass flow rate is Ak(c − sx). The latent heat demand is this rate times L.",
      "The backing supplies heat at rate Gx. Equate the two rates and collect the terms proportional to x.",
      "The sum G + AkLs is positive and has units of thermal conductance. The resulting drop stays below c/s, keeping the vapor excess positive."
    ],
    "check": "Very fast mass transfer pushes the drop toward c/s. Further cooling would eliminate the vapor driving difference, so increasing transfer cannot cool the surface without bound in this model.",
    "positive": "GcsAkL",
    "hint": "Write the energy supplied and the mass lost using the same unknown temperature drop. Which factor converts a mass rate to a heat rate?",
    "errors": [
      {
        "expression": "A*k*L*c/G",
        "why": "This uses the vapor excess at the warm backing temperature. The surface cools, reducing evaporation and the power needed from the backing."
      },
      {
        "expression": "A*k*L*c/(G+2*A*k*L*s)",
        "why": "This counts the concentration correction twice. Only the surface concentration changes with the temperature drop. The bulk air concentration stays fixed."
      }
    ],
    "samples": [
      {
        "values": {
          "G": 3,
          "c": 0.008,
          "s": 0.001,
          "A": 0.06,
          "k": 0.02,
          "L": 2400000
        },
        "result": 3.9183673469387754
      },
      {
        "values": {
          "G": 8,
          "c": 0.014,
          "s": 0.0008,
          "A": 0.12,
          "k": 0.025,
          "L": 2320000
        },
        "result": 7.1816037735849045
      }
    ],
    "edition": "3488129e9b43"
  }
] satisfies Application[]
