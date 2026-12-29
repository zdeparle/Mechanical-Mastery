import type {Application} from '../check'

export default [
  {
    "course": "thermo",
    "week": "02",
    "title": "The liquid below the sight window",
    "prompt": "A vessel contains one saturated liquid and its vapor in equilibrium. A uniform window covers a region of volume V, of which fraction f is vapor by volume. A connected pocket of volume D below the window is entirely liquid. These two regions account for all the contents. Neglect hydrostatic property differences. Find the vapor mass fraction of the entire charge.",
    "variables": [
      {
        "name": "V",
        "unit": "m^3",
        "meaning": "Volume represented by the window, positive"
      },
      {
        "name": "D",
        "unit": "m^3",
        "meaning": "Hidden liquid volume, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Visible vapor volume fraction, strictly between zero and one"
      },
      {
        "name": "g",
        "unit": "kg/m^3",
        "meaning": "Saturated vapor density, positive"
      },
      {
        "name": "l",
        "unit": "kg/m^3",
        "meaning": "Saturated liquid density, greater than g"
      }
    ],
    "quantity": "Vapor mass fraction",
    "unit": "1",
    "expected": "g*f*V/(g*f*V+l*(D+V*(1-f)))",
    "derivation": [
      "Only the window region holds vapor. Its mass is g times fV.",
      "The liquid occupies D plus the remaining window volume. Its total mass is l[D + V(1 − f)].",
      "Quality is vapor mass divided by the sum of both masses. All volumes and densities are positive, so the sum stays positive."
    ],
    "check": "As the window fills with vapor, liquid remains in the pocket. Even f approaching one leaves quality below one for any fixed positive D.",
    "positive": "VDfgl",
    "hint": "List the vapor volume and the two liquid volumes separately. What does the denominator count when reporting quality?",
    "errors": [
      {
        "expression": "g*f/(g*f+l*(1-f))",
        "why": "This uses the masses inside the window alone. Every kilogram below the window belongs in the denominator even though that region contributes no vapor."
      },
      {
        "expression": "f*V/(V+D)",
        "why": "This is a volume fraction for the complete vessel. A cubic metre of liquid contributes more mass than a cubic metre of vapor."
      }
    ],
    "samples": [
      {
        "values": {
          "V": 0.03,
          "D": 0.004,
          "f": 0.83,
          "g": 5,
          "l": 890
        },
        "result": 0.015139539125676414
      },
      {
        "values": {
          "V": 0.011,
          "D": 0.001,
          "f": 0.35,
          "g": 25,
          "l": 720
        },
        "result": 0.016137821184557987
      }
    ],
    "edition": "1bfd5e0770a5"
  },
  {
    "course": "thermo",
    "week": "05",
    "title": "A pressure sensor misses the middle of a stroke",
    "prompt": "A sealed ideal gas expands quasistatically from volume V to 2V. At fractional stroke x from 0 to 1, volume is V(1 + x) and absolute pressure is p[1 + sx + bx(1 − x)]. The endpoint readings determine p and s. A heat meter records Q entering the gas. Neglect mechanical energy changes and all work except boundary work. Infer the positive bow coefficient b.",
    "variables": [
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Initial absolute pressure, positive"
      },
      {
        "name": "V",
        "unit": "m^3",
        "meaning": "Initial volume, positive"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Fractional pressure rise from start to finish, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive ratio of constant-volume specific heat to specific gas constant, fixed"
      },
      {
        "name": "Q",
        "unit": "J",
        "meaning": "Heat input, greater than pV[r(1 + 2s) + 1 + s/2]"
      }
    ],
    "quantity": "Pressure bow coefficient",
    "unit": "1",
    "expected": "6*(Q/(p*V)-r*(1+2*s)-1-s/2)",
    "derivation": [
      "For a fixed mass of this ideal gas, the internal energy change is r times the change in the product of pressure and volume. The endpoint products are pV and 2pV(1 + s).",
      "Work done by the gas is the integral of pressure against volume. Since volume changes by V per unit x, the work is pV(1 + s/2 + b/6).",
      "Use heat in equal to internal energy rise plus work out. Divide by positive pV and subtract the endpoint and straight-line contributions to isolate b/6."
    ],
    "check": "With the same endpoints, extra heat goes entirely into work. An extra pV/6 of input raises the midpoint pressure by p/4 without changing either endpoint.",
    "positive": "pVsrQ",
    "hint": "Subtract the change in stored energy from the meter reading. How much of the remaining area lies above the straight line joining the endpoints?",
    "errors": [
      {
        "expression": "6*(Q/(p*V)-1-s/2)",
        "why": "This assigns the full heat input to expansion work. The endpoint products differ, so this ideal gas also stores energy."
      },
      {
        "expression": "4*(Q/(p*V)-r*(1+2*s)-1-s/2)",
        "why": "The pressure bow reaches one quarter of its coefficient at midstroke. Its average over the stroke is smaller. Integrate x(1 − x) over the entire interval."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 100000,
          "V": 0.002,
          "s": 0.1,
          "r": 2.5,
          "Q": 820
        },
        "result": 0.2999999999999978
      },
      {
        "values": {
          "p": 80000,
          "V": 0.015,
          "s": 0.25,
          "r": 1.5,
          "Q": 4200
        },
        "result": 0.75
      }
    ],
    "edition": "792119c81148"
  },
  {
    "course": "thermo",
    "week": "08",
    "title": "Recover a hidden bypass fraction",
    "prompt": "A steady insulated exchanger cools a hot stream by u kelvin. A fraction of the cold feed bypasses the exchanger unchanged and rejoins the heated branch in an insulated mixer. That branch exits d kelvin hotter than the final mixture. Find the bypassed share of the total cold mass flow. Assume constant specific heats, single phases, no work and negligible mechanical energy changes.",
    "variables": [
      {
        "name": "m",
        "unit": "kg/s",
        "meaning": "Hot stream mass flow, positive"
      },
      {
        "name": "c",
        "unit": "J/kg/K",
        "meaning": "Hot stream specific heat, positive"
      },
      {
        "name": "u",
        "unit": "K",
        "meaning": "Drop in hot stream temperature, positive"
      },
      {
        "name": "n",
        "unit": "kg/s",
        "meaning": "Total cold feed mass flow, positive"
      },
      {
        "name": "k",
        "unit": "J/kg/K",
        "meaning": "Cold stream specific heat, positive"
      },
      {
        "name": "d",
        "unit": "K",
        "meaning": "Heated branch temperature minus mixed temperature, positive"
      }
    ],
    "quantity": "Cold bypass fraction",
    "unit": "1",
    "expected": "n*k*d/(m*c*u+n*k*d)",
    "derivation": [
      "The hot stream releases heat at rate mcu. Apply the balance to the entire unit including the mixer. The mixed cold stream rises by mcu/(nk) above its inlet.",
      "The branch going through the exchanger rises by that amount plus d. Only fraction 1 − f of the cold flow sees this rise, where f is the bypass fraction.",
      "Balance the exchanger alone. Its heat transfer rate is (1 − f)nk[mcu/(nk) + d]. Equate this to mcu and solve for f."
    ],
    "check": "With a vanishing branch-to-mixture difference the inferred bypass vanishes. When d equals the mixed temperature rise, the heated branch carries half the cold flow.",
    "positive": "mcunkd",
    "hint": "Draw a mental boundary around both the exchanger and mixer. Which cold-side temperature rise follows from the hot duty without knowing the flow split?",
    "errors": [
      {
        "expression": "m*c*u/(m*c*u+n*k*d)",
        "why": "That fraction passes through the exchanger. The requested portion misses the exchanger and enters the mixer at the original feed temperature."
      },
      {
        "expression": "n*k*d/(m*c*u)",
        "why": "This is the bypass mass flow divided by the heated mass flow. The requested fraction uses the sum of those two flows in its denominator."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.75,
          "c": 2000,
          "u": 20,
          "n": 1,
          "k": 4000,
          "d": 3
        },
        "result": 0.2857142857142857
      },
      {
        "values": {
          "m": 0.36,
          "c": 3800,
          "u": 30,
          "n": 0.8,
          "k": 2500,
          "d": 16
        },
        "result": 0.43811610076670315
      }
    ],
    "edition": "d6724065321c"
  },
  {
    "course": "thermo",
    "week": "13",
    "title": "How much exhaust enthalpy can reheat add?",
    "prompt": "A steam cycle produces net specific work w from heat input q. Reheat adds h of heat per kilogram between two turbine stages. Main boiler heat, first stage and pump are unchanged. Every kilogram follows both stages. Assume steady adiabatic turbines, no pressure losses and negligible changes in speed and elevation. Find the increase in final turbine exhaust enthalpy that would leave thermal efficiency unchanged.",
    "variables": [
      {
        "name": "w",
        "unit": "J/kg",
        "meaning": "Original net cycle work delivered per kilogram, positive"
      },
      {
        "name": "q",
        "unit": "J/kg",
        "meaning": "Original heat input per kilogram, greater than w"
      },
      {
        "name": "h",
        "unit": "J/kg",
        "meaning": "Added reheat per kilogram, positive"
      }
    ],
    "quantity": "Break-even exhaust enthalpy rise",
    "unit": "J/kg",
    "expected": "h*(q-w)/q",
    "derivation": [
      "The second turbine receives h more enthalpy per kilogram. If its exhaust enthalpy increases by x, the turbine work gain is h − x.",
      "Pump work and first-stage work are fixed. The new net specific work is w + h − x, and the new heat input is q + h.",
      "Set the new efficiency equal to w/q. The work gain must be wh/q, leaving the rest of h as the break-even exhaust enthalpy rise."
    ],
    "check": "A smaller exhaust rise sends more of the added energy to the shaft, so efficiency improves. If the entire reheat increment leaves in the exhaust, work stays fixed and efficiency falls.",
    "positive": "wqh",
    "hint": "Track the second stage alone first. How does its extra enthalpy input split between work and energy leaving with the exhaust?",
    "errors": [
      {
        "expression": "w*h/q",
        "why": "This is the added work required to hold efficiency constant. Energy retained in the exhaust is the part of reheat left over after that work."
      },
      {
        "expression": "h",
        "why": "If exhaust enthalpy increases by the full reheat input, the turbine produces no extra work. The larger heat input then reduces efficiency."
      }
    ],
    "samples": [
      {
        "values": {
          "w": 950000,
          "q": 2800000,
          "h": 330000
        },
        "result": 218035.7142857143
      },
      {
        "values": {
          "w": 1100000,
          "q": 3100000,
          "h": 420000
        },
        "result": 270967.7419354839
      }
    ],
    "edition": "d5dffdbc7722"
  }
] satisfies Application[]
