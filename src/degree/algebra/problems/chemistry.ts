import type {Application} from '../check'

export default [
  {
    "course": "chemistry",
    "week": "01",
    "title": "A powder budget for a recovered element",
    "prompt": "A model feed powder contains X₂Y and an inert filler with no X. The product is a blend of X₃Z and a carrier with no X. Only a fraction r of the X atoms in the feed reach the product. All other ingredients are available in excess. What total feed mass supplies a product blend of mass m at the specified composition?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Required mass of the final blend, positive"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Mass fraction of X₃Z in the product, greater than zero and at most one"
      },
      {
        "name": "w",
        "unit": "1",
        "meaning": "Mass fraction of X₂Y in the feed, greater than zero and at most one"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Fraction of feed X atoms recovered, greater than zero and at most one"
      },
      {
        "name": "a",
        "unit": "kg/mol",
        "meaning": "Molar mass of X₂Y, positive"
      },
      {
        "name": "b",
        "unit": "kg/mol",
        "meaning": "Molar mass of X₃Z, positive"
      }
    ],
    "quantity": "Required mass of feed powder",
    "unit": "kg",
    "expected": "3*p*m*a/(2*b*r*w)",
    "derivation": [
      "The target blend contains pm/b moles of X₃Z. Each mole requires three moles of X atoms.",
      "Divide the required X amount by r to obtain the input inventory. Each mole of X₂Y contributes two moles of X atoms.",
      "Convert the required moles of X₂Y to kilograms with a. Divide by w because the supplier delivers the entire powder, including filler."
    ],
    "check": "Halving recovery at unchanged product composition doubles the feed mass. Doubling the final blend mass has the same effect.",
    "positive": "mpwrab",
    "hint": "Count X atoms on each side before converting back to powder mass. Which fractions apply to chemical species and which to transferred atoms?",
    "errors": [
      {
        "expression": "p*m*a/(b*r*w)",
        "why": "This matches formula units before recovery. A product formula unit requires three X atoms while a feed formula unit supplies only two."
      },
      {
        "expression": "3*p*m*a*r/(2*b*w)",
        "why": "A lower recovery would reduce the required feed here. The target fixes the recovered amount, so the input inventory must grow as recovery falls."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.8,
          "p": 0.35,
          "w": 0.61,
          "r": 0.83,
          "a": 0.104,
          "b": 0.196
        },
        "result": 0.44016816681244875
      },
      {
        "values": {
          "m": 3.2,
          "p": 0.27,
          "w": 0.85,
          "r": 0.72,
          "a": 0.074,
          "b": 0.121
        },
        "result": 1.2950899368011668
      }
    ],
    "edition": "26aba5c25258"
  },
  {
    "course": "chemistry",
    "week": "06",
    "title": "Removing the heat of mixing from a record",
    "prompt": "A constant-pressure calorimeter uses three matched records with a common effective heat capacity. A known electrical input Q alone produces rise a. A blank containing all nonreactive mixing effects produces rise b. The reaction run includes those same effects and gives signed temperature change d. What molar reaction enthalpy follows for extent n? Neglect outside heat exchange and other work by the reaction apart from expansion.",
    "variables": [
      {
        "name": "Q",
        "unit": "J",
        "meaning": "Calibration energy deposited, positive"
      },
      {
        "name": "a",
        "unit": "K",
        "meaning": "Temperature rise in the electrical calibration, positive"
      },
      {
        "name": "b",
        "unit": "K",
        "meaning": "Temperature rise in the mixing blank, positive"
      },
      {
        "name": "d",
        "unit": "K",
        "meaning": "Final minus initial temperature in the reaction run, signed"
      },
      {
        "name": "n",
        "unit": "mol",
        "meaning": "Positive reaction extent for the written process"
      }
    ],
    "quantity": "Reaction enthalpy per mole of extent",
    "unit": "J/mol",
    "expected": "Q*(b-d)/(a*n)",
    "derivation": [
      "The electrical record fixes the combined heat capacity at Q/a. The matched blank assigns an energy transfer of (Q/a)b to nonreactive effects.",
      "The additional energy received by the calorimeter in the reaction run is (Q/a)(d − b). A positive excess means the reacting system released heat.",
      "Reverse the sign to obtain the reaction enthalpy at constant pressure. Divide by the positive extent to report the molar value."
    ],
    "check": "When d equals b, all of the observed warming is explained by mixing. If the run warms less than its blank, the reaction itself absorbed heat.",
    "positive": "Qabn",
    "hint": "Write a separate energy balance for each record using the same heat capacity. Whose heat gain counts as positive reaction enthalpy?",
    "errors": [
      {
        "expression": "-Q*d/(a*n)",
        "why": "This assigns the entire temperature change to the reaction. The blank shows how much warming occurs even without conversion."
      },
      {
        "expression": "Q*(d-b)/(a*n)",
        "why": "This is the energy change of the calorimeter due to reaction, per mole. The reacting system supplies the opposite amount."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 780,
          "a": 1.8,
          "b": 0.22,
          "d": 1.45,
          "n": 0.021
        },
        "result": -25380.952380952374
      },
      {
        "values": {
          "Q": 300,
          "a": 0.75,
          "b": 0.4,
          "d": 0.1,
          "n": 0.009
        },
        "result": 13333.333333333334
      }
    ],
    "edition": "4b0179aaa821"
  },
  {
    "course": "chemistry",
    "week": "10",
    "title": "Infer equilibrium from a conversion report",
    "prompt": "A closed ideal gas mixture reaches equilibrium for 2A + B ⇌ C at one temperature. For each initial mole of B there are r moles of A and i moles of an inert gas. Initially C is absent. Fraction f of the initial B is consumed. Given the final total pressure p, find the dimensionless equilibrium constant using partial pressure divided by standard pressure s as each activity.",
    "variables": [
      {
        "name": "r",
        "unit": "1",
        "meaning": "Initial A to B mole ratio, greater than twice f"
      },
      {
        "name": "i",
        "unit": "1",
        "meaning": "Initial inert to B mole ratio, nonnegative"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Fraction of B consumed, strictly between zero and one"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Final absolute pressure, positive"
      },
      {
        "name": "s",
        "unit": "Pa",
        "meaning": "Reference pressure for the activity convention, positive"
      }
    ],
    "quantity": "Equilibrium constant",
    "unit": "1",
    "expected": "f*(r+1+i-2*f)^2*s^2/((r-2*f)^2*(1-f)*p^2)",
    "derivation": [
      "On a one-mole B basis, the final amounts of A, B and C are r − 2f, 1 − f and f. Each forward reaction consumes three gas molecules and produces one.",
      "The final gas total is r + 1 + i − 2f. Divide every reacting amount by this total and multiply by p/s to form its activity.",
      "Divide the activity of C by the square of that of A and by that of B. Two inverse powers of the common pressure factor remain. The inert affects the mole fractions despite its absence from the reaction."
    ],
    "check": "At fixed pressure, initial ratios and small positive conversion, the inferred constant approaches zero as the product fraction vanishes. The formula requires both reactants to remain.",
    "positive": "rfps",
    "hint": "Keep the inert in the final mole count. How many net powers of the common pressure scale remain after forming the quotient?",
    "errors": [
      {
        "expression": "f*(r+1-2*f)^2*s^2/((r-2*f)^2*(1-f)*p^2)",
        "why": "The final pressure includes the inert gas. Removing it only from the mole total would overstate every reacting partial pressure."
      },
      {
        "expression": "f*(r+1+i)^2*s^2/((r-2*f)^2*(1-f)*p^2)",
        "why": "This retains the initial gas total. Two moles disappear from the gas inventory for each mole of C formed."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 2.1,
          "i": 0.5,
          "f": 0.3,
          "p": 150000,
          "s": 100000
        },
        "result": 0.7619047619047619
      },
      {
        "values": {
          "r": 1.2,
          "i": 0.8,
          "f": 0.47,
          "p": 74000,
          "s": 100000
        },
        "result": 101.65910775882138
      }
    ],
    "edition": "81b5f9f483a1"
  },
  {
    "course": "chemistry",
    "week": "13",
    "title": "Which fraction of the dissolved atoms gave up three electrons?",
    "prompt": "A reference coupon loses mass m under anodic charge P. Every dissolved atom forms a doubly charged positive ion. A second coupon of the same pure metal loses an average thickness d over area A under charge Q. Here some atoms form doubly charged positive ions and the rest form triply charged positive ions. The same unknown fraction of charge goes to metal dissolution in each trial. With no redeposition or later changes of charge state, what fraction of the second coupon’s dissolved atoms formed triply charged ions?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Reference mass lost, positive"
      },
      {
        "name": "P",
        "unit": "C",
        "meaning": "Reference anodic charge, positive"
      },
      {
        "name": "Q",
        "unit": "C",
        "meaning": "Anodic charge in the second trial, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Density of the original metal, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Reference area for the thickness average, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Mean thickness lost, positive with rAd strictly between 2mQ/(3P) and mQ/P"
      }
    ],
    "quantity": "Fraction of dissolved atoms forming triply charged ions",
    "unit": "1",
    "expected": "2*m*Q/(P*r*A*d)-2",
    "derivation": [
      "If the second trial also produced only doubly charged ions, scaling the reference by charge would predict a mass loss mQ/P. The actual loss is rAd.",
      "Let f be the fraction of dissolved atoms giving up three electrons. Each atom in the second trial gives up 2(1 − f) + 3f = 2 + f electrons on average.",
      "At the same dissolution charge, mass times mean electron count is fixed for this metal. Set (2 + f)rAd = 2mQ/P and solve for f. The common charge efficiency cancels."
    ],
    "check": "As rAd approaches two thirds of the reference prediction, the fraction approaches one. A loss above the reference prediction would contradict this model.",
    "positive": "mPQrAd",
    "hint": "First predict how much metal the second charge would remove if all ions were doubly charged. What changes in the electron balance when fewer atoms supply the same charge?",
    "errors": [
      {
        "expression": "3*(1-P*r*A*d/(m*Q))",
        "why": "This is the fraction of the dissolution charge carried by the three-electron process. Those atoms supply more charge apiece than the others."
      },
      {
        "expression": "m*Q/(P*r*A*d)-1",
        "why": "This gives the fractional increase in electrons per atom relative to two. Each substitution adds one electron to a baseline of two."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.000008,
          "P": 38,
          "Q": 76,
          "r": 7800,
          "A": 0.001,
          "d": 0.00000175
        },
        "result": 0.3443223443223441
      },
      {
        "values": {
          "m": 0.000065,
          "P": 250,
          "Q": 80,
          "r": 7900,
          "A": 0.0037,
          "d": 5e-7
        },
        "result": 0.8463906944919601
      }
    ],
    "edition": "aa6b7790fd20"
  }
] satisfies Application[]
