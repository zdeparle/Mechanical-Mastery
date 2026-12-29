import type {Application} from '../check'

export default [
  {
    "course": "thermo",
    "week": "01",
    "title": "Which piston area feels the vacuum?",
    "prompt": "A vertical test cylinder holds a frictionless piston at rest. The gas under the full piston face has unknown absolute pressure. Above it, a chamber surrounds the rod and reads a vacuum of v relative to the room. The exposed top of the rod sees room pressure. Find the gas pressure with the piston and rod treated as a single body. Neglect pressure variation with height.",
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Piston face area, positive"
      },
      {
        "name": "B",
        "unit": "m^2",
        "meaning": "Rod area, strictly between zero and A"
      },
      {
        "name": "P",
        "unit": "Pa",
        "meaning": "Absolute room pressure, positive"
      },
      {
        "name": "v",
        "unit": "Pa",
        "meaning": "Room pressure minus upper chamber pressure, strictly between zero and P"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Total downward mechanical load including weight, positive and excluding pressure forces"
      }
    ],
    "quantity": "Absolute pressure below the piston",
    "unit": "Pa",
    "expected": "P+(F-v*(A-B))/A",
    "derivation": [
      "Use absolute pressures on all three surfaces. The upper chamber acts on the annulus. Room air acts directly on the rod end.",
      "Balance the gas force below the piston against these two pressure forces and the mechanical load.",
      "Divide by the positive full face area. Evacuating the chamber lightens the load by a force v times the exposed annulus. Each force divided by A contributes a pressure."
    ],
    "stepMath": [
      "F_{\\rm above}=(P-v)(A-B)+PB",
      "pA=F+PA-v(A-B)",
      null
    ],
    "check": "As the rod area approaches the piston area, the chamber loses its influence. The required pressure approaches room pressure plus mechanical load per full face area.",
    "positive": "ABPvF",
    "hint": "Mark the area in the upper chamber and the area still in room air. Which downward force disappears if the chamber reaches a perfect vacuum?",
    "errors": [
      {
        "expression": "(F+(P-v)*(A-B))/A",
        "why": "This leaves the exposed rod end in a vacuum. Its top face is still in the room and receives a downward force PB."
      },
      {
        "expression": "P+F/A-v",
        "why": "The vacuum acts over the annulus. Subtracting v from the full-face pressure credits the vacuum with acting on the rod area too."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.012,
          "B": 0.002,
          "P": 99500,
          "v": 31000,
          "F": 510
        },
        "result": 116166.66666666667
      },
      {
        "values": {
          "A": 0.008,
          "B": 0.003,
          "P": 101000,
          "v": 45000,
          "F": 140
        },
        "result": 90375
      }
    ],
    "edition": "934846609149"
  },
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
    "week": "03",
    "title": "Three heat-capacity measurements in a gas calorimeter",
    "prompt": "A sealed rigid calorimeter contains an ideal gas of fixed composition. Its specific heat at constant pressure is quadratic in temperature over a measured interval. Readings at the beginning, midpoint and end of a temperature rise D are a, b and c. The fitted curve stays above the gas constant throughout. Recover the change in the gas’s total internal energy.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Gas mass, positive"
      },
      {
        "name": "D",
        "unit": "K",
        "meaning": "Final minus initial temperature, positive"
      },
      {
        "name": "a",
        "unit": "J/kg/K",
        "meaning": "Initial specific heat at constant pressure, positive"
      },
      {
        "name": "b",
        "unit": "J/kg/K",
        "meaning": "Value at the midpoint temperature, positive"
      },
      {
        "name": "c",
        "unit": "J/kg/K",
        "meaning": "Value at the final temperature, positive"
      },
      {
        "name": "R",
        "unit": "J/kg/K",
        "meaning": "Specific gas constant, positive"
      }
    ],
    "quantity": "Internal energy increase",
    "unit": "J",
    "expected": "m*D*((a+4*b+c)/6-R)",
    "derivation": [
      "Write the heat capacity as a quadratic in a centered coordinate x. The central value fixes the constant. Adding the two endpoint readings isolates the even part.",
      "The linear term integrates to zero. The mean of the squared coordinate over this interval is one third, so the average heat capacity follows directly.",
      "For an ideal gas subtract R at every temperature to obtain the heat capacity for internal energy. Multiplying its mean by D gives joules per kilogram. Multiply by the gas mass for the total."
    ],
    "stepMath": [
      "c_p(x)=b+Bx+Cx^2,\\qquad C=\\tfrac12(a+c)-b",
      "\\overline{c_p}=\\tfrac12\\int_{-1}^1 c_p(x)\\,dx=b+\\frac C3=\\frac{a+4b+c}{6}",
      "\\Delta U=mD(\\overline{c_p}-R)"
    ],
    "check": "If the readings lie on a straight line then a + c = 2b. The quadratic contribution vanishes and the midpoint reading alone gives the exact mean.",
    "positive": "mDabcR",
    "hint": "Use a coordinate running from −1 to +1 about the middle temperature. Which part of the fitted quadratic integrates to zero?",
    "errors": [
      {
        "expression": "m*D*(a+4*b+c)/6",
        "why": "Integrating the supplied constant-pressure heat capacity gives the enthalpy change. The difference from the internal energy change is mRD for this gas."
      },
      {
        "expression": "m*D*((a+c)/2-R)",
        "why": "The endpoint average integrates a straight line exactly. It misses the independent curvature information in the midpoint reading."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.4,
          "D": 180,
          "a": 1010,
          "b": 1030,
          "c": 1070,
          "R": 287
        },
        "result": 53736
      },
      {
        "values": {
          "m": 0.12,
          "D": 310,
          "a": 960,
          "b": 1030,
          "c": 1060,
          "R": 260
        },
        "result": 28396
      }
    ],
    "edition": "6a2393fe22c9"
  },
  {
    "course": "thermo",
    "week": "04",
    "title": "A spring engages after the piston takes up clearance",
    "prompt": "Gas expands in a closed frictionless cylinder through a positive stroke x. The initial resisting pressure P, including atmosphere and piston weight per area, acts throughout. After a clearance d the piston also compresses an initially relaxed linear spring. Motion is quasistatic. The gas gains internal energy U with no change of bulk speed or height. Find the heat entering the gas if boundary work is the only work.",
    "variables": [
      {
        "name": "P",
        "unit": "Pa",
        "meaning": "Constant part of absolute resisting pressure, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Piston area, positive"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Total outward stroke, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Initial clearance, strictly between zero and x"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Spring stiffness, positive"
      },
      {
        "name": "U",
        "unit": "J",
        "meaning": "Increase in gas internal energy, positive"
      }
    ],
    "quantity": "Heat entering the gas",
    "unit": "J",
    "expected": "U+P*A*x+k*(x-d)^2/2",
    "derivation": [
      "Use y for piston travel. The baseline pressure contributes force PA at every position. The spring contributes only after contact.",
      "The added force rises from zero over travel x − d. The triangular area in force versus travel is the energy stored in the spring.",
      "The expanding gas does positive work. Heat entering the gas must supply that energy as well as the measured increase in internal energy. Both areas have units of force times distance."
    ],
    "stepMath": [
      "W_b=\\int_0^x PA\\,dy+\\int_d^x k(y-d)\\,dy",
      "W_b=PAx+\\tfrac12 k(x-d)^2",
      "\\Delta U=Q-W_b"
    ],
    "check": "As the clearance approaches the entire stroke the spring contribution falls quadratically to zero. With no clearance, the spring stores half its final force times the full travel.",
    "positive": "PAxdkU",
    "hint": "Split the work integral where the spring first touches. How far does the spring itself move?",
    "errors": [
      {
        "expression": "U+P*A*x+k*x*(x-d)/2",
        "why": "This spreads the rise in spring force over the full stroke. No spring work occurs before the piston closes the clearance."
      },
      {
        "expression": "U-P*A*x-k*(x-d)^2/2",
        "why": "Positive outward work carries energy away from the gas. Add that loss to the stored energy increase when recovering the incoming heat."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 110000,
          "A": 0.003,
          "x": 0.18,
          "d": 0.045,
          "k": 3400,
          "U": 42
        },
        "result": 132.38250000000002
      },
      {
        "values": {
          "P": 215000,
          "A": 0.006,
          "x": 0.06,
          "d": 0.035,
          "k": 25000,
          "U": 105
        },
        "result": 190.21249999999998
      }
    ],
    "edition": "d21ea13e8702"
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
    "week": "06",
    "title": "Is the gas in a receiver gaining energy per kilogram?",
    "prompt": "A well-mixed rigid receiver fills and vents simultaneously. At one instant it holds mass M with specific internal energy u. Incoming gas has enthalpy h per unit mass. Gas leaving at the tank state crosses the outlet before any regulator. Rates a and b enter and leave, and heat escapes at rate Q. Find the signed instantaneous rate of change of u. Use a common energy reference and neglect shaft work, kinetic and potential energy.",
    "variables": [
      {
        "name": "M",
        "unit": "kg",
        "meaning": "Mass currently inside, positive"
      },
      {
        "name": "u",
        "unit": "J/kg",
        "meaning": "Tank specific internal energy on the chosen datum"
      },
      {
        "name": "h",
        "unit": "J/kg",
        "meaning": "Inlet specific enthalpy on the same datum"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Absolute pressure inside, positive"
      },
      {
        "name": "v",
        "unit": "m^3/kg",
        "meaning": "Tank specific volume, positive"
      },
      {
        "name": "a",
        "unit": "kg/s",
        "meaning": "Inlet mass rate, positive"
      },
      {
        "name": "b",
        "unit": "kg/s",
        "meaning": "Outlet mass rate, positive"
      },
      {
        "name": "Q",
        "unit": "W",
        "meaning": "Heat loss rate, positive"
      }
    ],
    "quantity": "Rate of change of specific internal energy",
    "unit": "W/kg",
    "expected": "(a*(h-u)-b*p*v-Q)/M",
    "derivation": [
      "Use the same boundary for mass and energy. The gas crossing the outlet carries its specific enthalpy, while the stationary contents store internal energy.",
      "The rate of change of Mu includes gas added at the current specific energy. Retain that term before balancing the flows and heat loss.",
      "The two terms containing bu cancel. The outlet flow work remains. Divide the net rate in watts by the positive mass M to obtain the rate per kilogram."
    ],
    "stepMath": [
      "\\dot M=a-b,\\qquad h_{\\rm out}=u+pv",
      "M\\dot u+u(a-b)=ah-b(u+pv)-Q",
      null
    ],
    "check": "Shift both u and h by the same reference offset. The predicted rate stays fixed. With equal inlet and outlet mass rates, it also reduces to the usual enthalpy difference times mass rate, less heat loss, divided by inventory.",
    "positive": "MpvabQ",
    "hint": "Differentiate the total stored energy as a product. At the outlet, what energy does the fluid carry in addition to u?",
    "errors": [
      {
        "expression": "(a*h-b*(u+p*v)-Q)/M",
        "why": "This gives the rate of change of total stored energy divided by current mass. Part of that storage change comes from changing the inventory itself."
      },
      {
        "expression": "(a*(h-u)-Q)/M",
        "why": "The vented gas leaves with flow work pv per kilogram as well as internal energy. That pressure work survives cancellation of the stored-energy terms."
      }
    ],
    "samples": [
      {
        "values": {
          "M": 3,
          "u": 220000,
          "h": 330000,
          "p": 240000,
          "v": 0.35,
          "a": 0.42,
          "b": 0.26,
          "Q": 1200
        },
        "result": 7720
      },
      {
        "values": {
          "M": 1.6,
          "u": 180000,
          "h": 263000,
          "p": 180000,
          "v": 0.46,
          "a": 0.12,
          "b": 0.21,
          "Q": 750
        },
        "result": -5111.25
      }
    ],
    "edition": "431f65c9fa8d"
  },
  {
    "course": "thermo",
    "week": "07",
    "title": "How much condensate leaves a flash separator?",
    "prompt": "A steady insulated valve and separator together take in a liquid stream at specific enthalpy h. Saturated liquid drains slowly while saturated vapor leaves through a narrow exit at speed V. Their static specific enthalpies at the measured outlet pressure are a and b. Use a common datum. Ignore inlet and drain speeds, elevation changes and shaft work. Determine the mass rate at the liquid drain.",
    "variables": [
      {
        "name": "m",
        "unit": "kg/s",
        "meaning": "Total inlet mass flow, positive"
      },
      {
        "name": "h",
        "unit": "J/kg",
        "meaning": "Inlet specific enthalpy, strictly between a and b"
      },
      {
        "name": "a",
        "unit": "J/kg",
        "meaning": "Saturated liquid specific enthalpy"
      },
      {
        "name": "b",
        "unit": "J/kg",
        "meaning": "Saturated vapor specific enthalpy, greater than a"
      },
      {
        "name": "V",
        "unit": "m/s",
        "meaning": "Uniform vapor exit speed, positive"
      }
    ],
    "quantity": "Liquid drain mass flow",
    "unit": "kg/s",
    "expected": "m*(b+V^2/2-h)/(b+V^2/2-a)",
    "derivation": [
      "Let j be the vapor flow. The liquid flow is m − j. Only the vapor transports appreciable kinetic energy. Each stream contributes power to the steady energy balance.",
      "Subtract the energy rate the whole stream would carry as liquid. Each kilogram of vapor needs both a latent enthalpy increase and kinetic energy.",
      "The denominator is positive because b exceeds a. Subtract j from the inlet flow to obtain the drain rate. Since h is below b, both outlet rates are positive."
    ],
    "stepMath": [
      "mh=(m-j)a+j(b+V^2/2)",
      "j=\\frac{m(h-a)}{b-a+V^2/2}",
      null
    ],
    "check": "As exit speed tends to zero, the vapor fraction returns to (h − a)/(b − a). At fixed inlet energy, a faster vapor stream leaves more liquid because each kilogram of vapor carries extra energy.",
    "positive": "mV",
    "hint": "Call the vapor flow unknown and eliminate the liquid flow by conservation of mass. Which exit carries appreciable kinetic energy?",
    "errors": [
      {
        "expression": "m*(b-h)/(b-a)",
        "why": "This is the drain rate for negligible exit kinetic energy. A vapor jet carries additional energy through the chosen boundary."
      },
      {
        "expression": "m*(h-a)/(b-a+V^2/2)",
        "why": "This expression vanishes as h approaches the saturated liquid value. It describes the vapor flow. The drain carries the remainder."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.8,
          "h": 810000,
          "a": 460000,
          "b": 2680000,
          "V": 160
        },
        "result": 0.6745969186671444
      },
      {
        "values": {
          "m": 1.7,
          "h": 1170000,
          "a": 640000,
          "b": 2745000,
          "V": 95
        },
        "result": 1.2728871006926956
      }
    ],
    "edition": "d7215a4df3ec"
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
    "week": "09",
    "title": "The hidden load on the warmer refrigerator",
    "prompt": "Two steady refrigerators cool a test chamber in cascade. The cold stage removes heat at rate Q from a reservoir at C. It rejects all its heat to an intermediate reservoir at M. A warm stage removes that entire load and rejects heat to H. Each stage achieves a stated fraction of its own reversible refrigeration COP. The intermediate reservoir has no other exchange or storage. Find the combined input power.",
    "variables": [
      {
        "name": "Q",
        "unit": "W",
        "meaning": "Required cold-stage heat removal, positive"
      },
      {
        "name": "C",
        "unit": "K",
        "meaning": "Cold absolute temperature, positive"
      },
      {
        "name": "M",
        "unit": "K",
        "meaning": "Intermediate temperature, strictly between C and H"
      },
      {
        "name": "H",
        "unit": "K",
        "meaning": "Hot reservoir temperature, greater than M"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Cold-stage COP fraction, greater than zero and at most one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Warm-stage COP fraction, greater than zero and at most one"
      }
    ],
    "quantity": "Total work input rate",
    "unit": "W",
    "expected": "Q*((1+(M-C)/(a*C))*(1+(H-M)/(b*M))-1)",
    "derivation": [
      "Let X and Y be the respective work rates. For the first refrigerator, divide the chamber load by its actual COP.",
      "The cold stage rejects Q + X. The second refrigerator therefore needs work on a larger heat rate and operates between different reservoirs.",
      "Add X and Y. Equivalently, multiply the two factors that convert each cooling load to its rejection rate and subtract the original load. Each factor is dimensionless and both temperature lifts are positive."
    ],
    "stepMath": [
      "X=\\frac{Q(M-C)}{aC}",
      "Y=\\frac{(Q+X)(H-M)}{bM}",
      null
    ],
    "check": "Set a = b = 1. The two factors reduce to M/C and H/M. The intermediate temperature drops out, giving the reversible work Q(H − C)/C across the entire lift.",
    "positive": "QCMHab",
    "hint": "Trace the energy leaving the cold stage. It includes both the chamber load and one other input.",
    "errors": [
      {
        "expression": "Q*((M-C)/(a*C)+(H-M)/(b*M))",
        "why": "This assigns both stages the same cooling load. The first stage’s electrical work also reaches the intermediate reservoir as heat."
      },
      {
        "expression": "Q*(1+(M-C)/(a*C))*(1+(H-M)/(b*M))",
        "why": "This is the heat rejection rate into the hottest reservoir. That total includes the heat originally removed from the test chamber."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 900,
          "C": 225,
          "M": 262,
          "H": 308,
          "a": 0.52,
          "b": 0.68
        },
        "result": 590.4770128838381
      },
      {
        "values": {
          "Q": 130,
          "C": 195,
          "M": 241,
          "H": 295,
          "a": 0.6,
          "b": 0.45
        },
        "result": 141.29091747349008
      }
    ],
    "edition": "a5d00c02119a"
  },
  {
    "course": "thermo",
    "week": "10",
    "title": "Locate a temperature from the lost-work split",
    "prompt": "A steady heat leak passes from a hot reservoir at H through two layers in series to a cold reservoir at C. Their common interface is isothermal with perfect thermal contact. There are no side losses, other energy transfers or entropy sources outside the two layers. A model attributes fraction f of the total lost work to the hot-side layer. With the same positive reference temperature for both losses, determine the interface temperature.",
    "variables": [
      {
        "name": "H",
        "unit": "K",
        "meaning": "Hot reservoir temperature, greater than C"
      },
      {
        "name": "C",
        "unit": "K",
        "meaning": "Cold reservoir temperature, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Hot-side share of lost work, strictly between zero and one"
      }
    ],
    "quantity": "Interface temperature",
    "unit": "K",
    "expected": "H*C/(C+f*(H-C))",
    "derivation": [
      "Call the unknown interface temperature T and the common heat rate q. At steady state each layer exports more entropy with heat than it receives.",
      "Lost work equals entropy generation times the common reference temperature. Form the hot-side fraction and cancel both the reference temperature and q.",
      "The inverse temperatures combine linearly. Invert their weighted mean to obtain kelvins. Both weights are positive, so the answer lies strictly between C and H."
    ],
    "stepMath": [
      "\\dot S_h=q(1/T-1/H),\\qquad\\dot S_c=q(1/C-1/T)",
      "\\frac1T-\\frac1H=f\\left(\\frac1C-\\frac1H\\right)",
      null
    ],
    "check": "Equal lost work puts the interface at the harmonic mean of the absolute temperatures. As the hot layer’s share tends to zero the interface approaches H.",
    "positive": "HCf",
    "hint": "Express the entropy production in each layer using its boundary temperatures. Which common factors cancel in the ratio of lost-work rates?",
    "errors": [
      {
        "expression": "H-f*(H-C)",
        "why": "This apportions the ordinary temperature drop. Heat carries entropy at a rate proportional to the reciprocal of the boundary temperature."
      },
      {
        "expression": "H*C/(H-f*(H-C))",
        "why": "This assigns f to the cold layer. Let f shrink toward zero. With negligible hot-side production the interface should approach H."
      }
    ],
    "samples": [
      {
        "values": {
          "H": 560,
          "C": 300,
          "f": 0.35
        },
        "result": 429.6675191815857
      },
      {
        "values": {
          "H": 365,
          "C": 270,
          "f": 0.72
        },
        "result": 291.22340425531917
      }
    ],
    "edition": "6a6f5ce7b3e8"
  },
  {
    "course": "thermo",
    "week": "11",
    "title": "Intercooling to meet a compressor shaft budget",
    "prompt": "Two adiabatic compressor stages in series carry an ideal gas with constant heat capacity. A cooler between them has negligible pressure drop. Each fixed pressure ratio gives a known isentropic outlet-to-inlet temperature ratio for that stage. Combined shaft power P lies strictly between the demand with cooling back to T and the demand with no cooling. Find the cooling rate needed to use exactly P. Neglect speed and height changes.",
    "variables": [
      {
        "name": "T",
        "unit": "K",
        "meaning": "First inlet temperature, positive"
      },
      {
        "name": "m",
        "unit": "kg/s",
        "meaning": "Mass flow, positive"
      },
      {
        "name": "c",
        "unit": "J/kg/K",
        "meaning": "Specific heat at constant pressure, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "First isentropic temperature ratio, greater than one"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Second isentropic temperature ratio, greater than one"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "First compressor isentropic efficiency, positive and at most one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Second compressor isentropic efficiency, positive and at most one"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Available shaft power, positive and within the stated bounds"
      }
    ],
    "quantity": "Heat removal rate between stages",
    "unit": "W",
    "expected": "m*c*T*(1+(r-1)/a)-b*(P-m*c*T*(r-1)/a)/(s-1)",
    "derivation": [
      "Compressor efficiency divides the isentropic temperature rise to give the actual rise. The first stage determines both its own power and the temperature entering the cooler.",
      "Let X be the cooler outlet temperature. The second compressor spends the remaining power raising temperature from X. Solve that relation for X.",
      "The cooler removes enthalpy at rate mc times the drop from T₂ to X. The power bounds keep X strictly between T and T₂, making the heat removal positive."
    ],
    "stepMath": [
      "W_1=mcT(r-1)/a,\\qquad T_2=T+W_1/(mc)",
      "P-W_1=mcX(s-1)/b,\\qquad X=\\frac{b(P-W_1)}{mc(s-1)}",
      "\\dot Q_{\\rm out}=mc(T_2-X)"
    ],
    "check": "At the no-cooling shaft demand, solving for X gives the first stage outlet temperature and zero cooler duty. At the other boundary, returning the gas to T removes precisely the first compressor’s enthalpy rise.",
    "positive": "TmcrsabP",
    "hint": "The first stage sees a fixed inlet. Spend its share of the power first, then infer the inlet temperature that the second stage can afford.",
    "errors": [
      {
        "expression": "m*c*T-b*(P-m*c*T*(r-1)/a)/(s-1)",
        "why": "The cooler receives gas already warmed by stage one. Starting its balance at T omits the first stage’s entire enthalpy rise."
      },
      {
        "expression": "m*c*T*(1+(r-1)/a)-(P-m*c*T*(r-1)/a)/(b*(s-1))",
        "why": "Efficiency divides the second stage’s ideal work to obtain shaft demand. When solving backward for its inlet temperature, multiply the available shaft work by b."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 300,
          "m": 0.6,
          "c": 1000,
          "r": 1.4,
          "s": 1.25,
          "a": 0.8,
          "b": 0.75,
          "P": 165000
        },
        "result": 44999.99999999999
      },
      {
        "values": {
          "T": 320,
          "m": 1.2,
          "c": 1050,
          "r": 1.3,
          "s": 1.42,
          "a": 0.75,
          "b": 0.84,
          "P": 400000
        },
        "result": 87040.00000000006
      }
    ],
    "edition": "f116e11411f0"
  },
  {
    "course": "thermo",
    "week": "12",
    "title": "How much cycle work fits below the pressure limit?",
    "prompt": "A cold-air-standard Otto cycle has a fixed initial state and compression ratio r. Heat addition at minimum volume brings the absolute pressure exactly to H. Use constant specific heats, isentropic compression and expansion, and a supplied isentropic compression temperature ratio a consistent with r and k. Find net cycle work divided by swept volume, the ideal mean effective pressure. Exclude friction and gas exchange.",
    "givenMath": [
      "a=r^{k-1}"
    ],
    "variables": [
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Initial absolute pressure, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Maximum divided by minimum volume, greater than one"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Specific heat ratio, greater than one"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Compression temperature ratio, greater than one as in the given relation"
      },
      {
        "name": "H",
        "unit": "Pa",
        "meaning": "Peak pressure, greater than p times r times a"
      }
    ],
    "quantity": "Ideal mean effective pressure",
    "unit": "Pa",
    "expected": "(H-p*r*a)*(a-1)/(a*(k-1)*(r-1))",
    "derivation": [
      "Write V for the minimum cylinder volume. By the ideal gas law the initial volume rV and temperature multiplier a set the pressure immediately before heat addition.",
      "At fixed volume, convert the pressure rise to a temperature rise. The identity R = (k − 1)cᵥ eliminates gas mass and the specific heat from the heat input.",
      "The ideal Otto efficiency is 1 − 1/a. Multiply by heat input for net work, then divide by the swept volume (r − 1)V. The common volume cancels, leaving pressure units."
    ],
    "stepMath": [
      "p_2=pra",
      "Q_{\\rm in}=mc_v(T_3-T_2)=\\frac{(H-p_2)V}{k-1}",
      null
    ],
    "check": "As H approaches the compression pressure from above, the heat-addition process disappears. The return expansion retraces compression, leaving zero net work per swept volume.",
    "positive": "prkaH",
    "hint": "Write the constant-volume heat input using the pressure rise and minimum volume. Which volume difference belongs in the mean effective pressure?",
    "errors": [
      {
        "expression": "(H-p*r*a)*(a-1)/(a*(k-1)*r)",
        "why": "Dividing by the maximum cylinder volume includes the clearance volume. Mean effective pressure uses the volume displaced by the piston."
      },
      {
        "expression": "(H-p)*(a-1)/(a*(k-1)*(r-1))",
        "why": "This counts pressure built up during compression as heat addition. Start the constant-volume pressure rise at the compressed state."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 95000,
          "r": 7.59375,
          "k": 1.4,
          "a": 2.25,
          "H": 5600000
        },
        "result": 837669.497103739
      },
      {
        "values": {
          "p": 101000,
          "r": 4,
          "k": 1.5,
          "a": 2,
          "H": 3200000
        },
        "result": 797333.3333333334
      }
    ],
    "edition": "1a89b23a6877"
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
  },
  {
    "course": "thermo",
    "week": "14",
    "title": "How large a heat order justifies steam extraction?",
    "prompt": "At fixed fuel input a plant can divert steam for a process at absolute temperature H. Every watt of heat diverted reduces electric export by a watts before pump demand. Fraction b of diverted heat reaches the isothermal process and the rest loses its work value at ambient temperature C. A dedicated pump consumes constant power P whenever extraction runs. Size the delivered process duty where combined useful work potential just equals electricity-only operation. Assume sufficient capacity and no other changes.",
    "givenMath": [
      "b(1-C/H)>a"
    ],
    "variables": [
      {
        "name": "H",
        "unit": "K",
        "meaning": "Process reservoir temperature, greater than C"
      },
      {
        "name": "C",
        "unit": "K",
        "meaning": "Reference environment temperature, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Electric power lost per unit diverted heat, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Fraction delivered, greater than zero and at most one"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Additional pump power while operating, positive"
      }
    ],
    "quantity": "Delivered heat rate at break-even",
    "unit": "W",
    "expected": "P*b*H/(b*(H-C)-a*H)",
    "derivation": [
      "The plant must divert D/b to deliver D. That reduces electric export by aD/b. Add P for the running pump.",
      "The delivered heat is worth only its reversible work potential relative to the environment. Compare the gain with both electric costs.",
      "Collect the terms proportional to D. The stated inequality leaves a positive dimensionless gain per delivered watt. Dividing the pump power by that gain gives a heat rate in watts."
    ],
    "stepMath": [
      null,
      "D(1-C/H)=aD/b+P",
      null
    ],
    "check": "Above the boundary, each additional delivered watt increases total useful work potential. As the gain per watt tends to zero from above, the duty needed to recover a fixed pump cost grows without bound in the unconstrained model.",
    "positive": "HCabP",
    "hint": "Call the delivered heat rate D. Work backward through the delivery loss to value the electric power sacrificed at the plant.",
    "errors": [
      {
        "expression": "P*b/(b-a)",
        "why": "This credits every watt of heat like a watt of electricity. Only a fraction of heat delivered at H could become work relative to C."
      },
      {
        "expression": "P*H/(H-C-a*H)",
        "why": "This values lost electric export against delivered heat alone. Losses in delivery require additional diversion, so the plant gives up more electricity."
      }
    ],
    "samples": [
      {
        "values": {
          "H": 450,
          "C": 300,
          "a": 0.14,
          "b": 0.86,
          "P": 1800
        },
        "result": 10554.545454545454
      },
      {
        "values": {
          "H": 390,
          "C": 290,
          "a": 0.11,
          "b": 0.72,
          "P": 640
        },
        "result": 6175.670103092777
      }
    ],
    "edition": "e33053cdbcee"
  }
] satisfies Application[]
