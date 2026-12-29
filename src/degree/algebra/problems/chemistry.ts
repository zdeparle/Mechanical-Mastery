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
    "week": "02",
    "title": "How many counts came from the shorter line?",
    "prompt": "A spectrometer loses the wavelength tag on every count. Its other channels still give total optical energy E and total photon count N. Only the two known vacuum wavelengths a and b are present. Ignore background and missed photons. Assuming exact, consistent totals, what fraction of the counts belongs to a?",
    "givenMath": [
      "\\frac{hc}{b}<\\frac EN<\\frac{hc}{a}"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Shorter wavelength, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Longer wavelength, greater than a"
      },
      {
        "name": "E",
        "unit": "J",
        "meaning": "Energy of all photons, positive"
      },
      {
        "name": "N",
        "unit": "1",
        "meaning": "Total count, a positive integer"
      },
      {
        "name": "h",
        "unit": "J*s",
        "meaning": "Planck constant, positive"
      },
      {
        "name": "c",
        "unit": "m/s",
        "meaning": "Speed of light in vacuum, positive"
      }
    ],
    "quantity": "Count fraction at the shorter wavelength",
    "unit": "1",
    "expected": "(E/N-h*c/b)/(h*c/a-h*c/b)",
    "derivation": [
      "A photon at the shorter wavelength carries more energy. Start by assigning the lower photon energy to every count.",
      "Replacing one long-wave photon by one short-wave photon adds a fixed energy. Match the excess with a fraction f of all the counts.",
      "Divide the excess per count by the full difference between line energies."
    ],
    "stepMath": [
      "e_b=\\frac{hc}{b},\\qquad E_0=Ne_b",
      "E-E_0=Nf\\left(\\frac{hc}{a}-e_b\\right)",
      "f=\\frac{E/N-hc/b}{hc/a-hc/b}"
    ],
    "check": "Halfway between the two photon energies, the lines contribute equal numbers of photons. The shorter line then carries more than half the energy.",
    "positive": "abENhc",
    "hint": "What would the total energy be if every photon belonged to line b? Count the energy increments needed to reach the actual total.",
    "errors": [
      {
        "expression": "(E-N*h*c/b)/(E*(1-a/b))",
        "why": "This gives the energy share of the short line. A short-wave photon contributes more energy but still only one count."
      },
      {
        "expression": "(h*c/a-E/N)/(h*c/a-h*c/b)",
        "why": "This fraction rises as the mean photon energy falls. It counts photons at the longer wavelength."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 4e-7,
          "b": 6e-7,
          "E": 3.972891714297857e-7,
          "N": 1000000000000,
          "h": 6.62607015e-34,
          "c": 299792458
        },
        "result": 0.4
      },
      {
        "values": {
          "a": 5e-7,
          "b": 8e-7,
          "E": 6.902899353592527e-7,
          "N": 2000000000000,
          "h": 6.62607015e-34,
          "c": 299792458
        },
        "result": 0.65
      }
    ],
    "edition": "e32ffb2e143c"
  },
  {
    "course": "chemistry",
    "week": "03",
    "title": "Cancel the axial dipole of a fixed molecule",
    "prompt": "In a model dielectric, a molecule cannot rotate. Two bond dipoles of magnitude p have identical positive axial direction cosine c and opposite transverse projections. A third dipole of magnitude q points along the negative axis. A signed axial field induces a dipole proportional to that field. Assume linear response throughout. What signed field makes the total dipole vanish?",
    "givenMath": [
      "p_{\\mathrm{ind}}=aE"
    ],
    "variables": [
      {
        "name": "p",
        "unit": "C*m",
        "meaning": "Magnitude of each paired bond dipole, positive"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Axial direction cosine of each paired dipole, strictly between zero and one"
      },
      {
        "name": "q",
        "unit": "C*m",
        "meaning": "Magnitude of the opposing dipole, positive"
      },
      {
        "name": "a",
        "unit": "C*m^2/V",
        "meaning": "Axial polarizability, positive"
      }
    ],
    "quantity": "Signed cancelling field along the axis",
    "unit": "V/m",
    "expected": "(q-2*p*c)/a",
    "derivation": [
      "The transverse components cancel by symmetry. Both axial components of the pair point in the same direction.",
      "With a positive polarizability the induced dipole follows the signed field. Add it to the permanent dipole.",
      "The required field points against the permanent resultant. Retain its sign when solving."
    ],
    "stepMath": [
      "p_{\\parallel}=pc+pc-q",
      "p_{\\parallel}+aE=0",
      "E=\\frac{q-2pc}{a}"
    ],
    "check": "At q = 2pc the permanent dipole already vanishes. Increasing q from there requires a positive field.",
    "positive": "pcqa",
    "hint": "Project the pair first. Which parts cancel when the molecule is held in this orientation?",
    "errors": [
      {
        "expression": "(2*p*c-q)/a",
        "why": "This field reinforces the permanent resultant. The induced dipole must oppose that resultant."
      },
      {
        "expression": "(q-2*p)/a",
        "why": "This adds both full bond magnitudes along the axis. Each bond contributes only its projection."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 2.4e-30,
          "c": 0.42,
          "q": 2.05e-30,
          "a": 2.5e-39
        },
        "result": 13600000
      },
      {
        "values": {
          "p": 1.8e-30,
          "c": 0.65,
          "q": 2.3e-30,
          "a": 4.1e-39
        },
        "result": -9756097.5609757
      }
    ],
    "edition": "94940166f65f"
  },
  {
    "course": "chemistry",
    "week": "04",
    "title": "Two products in one inventory",
    "prompt": "A closed model conversion starts with only A and B. Two balanced reactions can occur, each producing its own product. The final inventory reports the unreacted amounts x and y. Both products formed and all remain in the vessel. Of the total moles of products P and Q, what fraction is P?",
    "givenMath": [
      "\\mathrm A+2\\mathrm B\\to\\mathrm P,\\qquad 2\\mathrm A+\\mathrm B\\to\\mathrm Q",
      "\\tfrac12(b-y)<a-x<2(b-y)"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "mol",
        "meaning": "Initial amount of A, positive"
      },
      {
        "name": "b",
        "unit": "mol",
        "meaning": "Initial amount of B, positive"
      },
      {
        "name": "x",
        "unit": "mol",
        "meaning": "Remaining A, at least zero and less than a"
      },
      {
        "name": "y",
        "unit": "mol",
        "meaning": "Remaining B, at least zero and less than b"
      }
    ],
    "quantity": "Mole fraction of P among the products",
    "unit": "1",
    "expected": "(2*(b-y)-(a-x))/(a+b-x-y)",
    "derivation": [
      "Write u and v for the moles of P and Q formed. Each reaction takes a different share of the A and B inventories.",
      "Adding the balances counts three reactant moles for every product mole. Twice the B balance less the A balance isolates P.",
      "The common factor of three cancels when the numerator and denominator both refer to products."
    ],
    "stepMath": [
      "u+2v=a-x,\\qquad 2u+v=b-y",
      "3(u+v)=a+b-x-y,\\qquad 3u=2(b-y)-(a-x)",
      "\\frac{u}{u+v}=\\frac{2(b-y)-(a-x)}{a+b-x-y}"
    ],
    "check": "Equal consumption of A and B gives equal product amounts. As B consumption approaches twice A consumption, the share of P approaches one.",
    "positive": "ab",
    "hint": "Each product takes three reactant moles in total. Which product uses more B than A?",
    "errors": [
      {
        "expression": "(2*(a-x)-(b-y))/(a+b-x-y)",
        "why": "This isolates the product that consumes two moles of A per mole formed. That product is Q."
      },
      {
        "expression": "(2*(b-y)-(a-x))/(3*(a+b-x-y))",
        "why": "The numerator counts P in moles, while the denominator still counts consumed reactants. Three reactant moles make one product mole."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 7,
          "b": 9,
          "x": 2,
          "y": 1
        },
        "result": 0.84615384615385
      },
      {
        "values": {
          "a": 1.6,
          "b": 1.1,
          "x": 0.3,
          "y": 0.25
        },
        "result": 0.18604651162791
      }
    ],
    "edition": "9fd00db1d0d6"
  },
  {
    "course": "chemistry",
    "week": "05",
    "title": "A tracer reading on a dry basis",
    "prompt": "One compartment holds pure tracer gas. Another holds a different carrier gas mixed with water vapor. They start at different temperatures. An idealized analyzer combines the inventories and reports composition after excluding all water. The ideal gases do not react, and the analyzer retains all tracer and carrier. What tracer mole fraction does it report?",
    "variables": [
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Absolute tracer pressure, positive"
      },
      {
        "name": "a",
        "unit": "m^3",
        "meaning": "Tracer compartment volume, positive"
      },
      {
        "name": "t",
        "unit": "K",
        "meaning": "Initial tracer temperature, positive"
      },
      {
        "name": "q",
        "unit": "Pa",
        "meaning": "Absolute pressure of the wet mixture, positive"
      },
      {
        "name": "b",
        "unit": "m^3",
        "meaning": "Wet compartment volume, positive"
      },
      {
        "name": "u",
        "unit": "K",
        "meaning": "Initial wet mixture temperature, positive"
      },
      {
        "name": "w",
        "unit": "Pa",
        "meaning": "Initial water partial pressure, positive and less than q"
      }
    ],
    "quantity": "Dry tracer mole fraction",
    "unit": "1",
    "expected": "p*a*u/(p*a*u+(q-w)*b*t)",
    "derivation": [
      "Water shares the wet compartment with the carrier. Subtract its partial pressure before counting carrier molecules.",
      "Apply the ideal gas law in each initial state. A common gas constant R cancels in the mole fraction.",
      "Divide the tracer inventory by the sum of the two dry inventories. Clear the temperature denominators together."
    ],
    "stepMath": [
      "p_{\\rm carrier}=q-w",
      "Rn_{\\rm tracer}=\\frac{pa}{t},\\qquad Rn_{\\rm carrier}=\\frac{(q-w)b}{u}",
      "x_{\\rm tracer}=\\frac{pau}{pau+(q-w)bt}"
    ],
    "check": "If both initial volumes and temperatures match and p = q − w, the analyzer reports one half. Subsequent cooling can condense water without changing either dry inventory.",
    "positive": "patqbuw",
    "hint": "Count dry moles at the two initial temperatures. How much of the total pressure in the wet compartment belongs to the carrier?",
    "errors": [
      {
        "expression": "p*a*u/(p*a*u+q*b*t)",
        "why": "The denominator includes vapor. A dry reading excludes its initial moles even if some of the water later condenses."
      },
      {
        "expression": "p*a*t/(p*a*u+(q-w)*b*t)",
        "why": "The tracer term must be identical in the numerator and the dry total. Clearing both temperature denominators cancels t from the tracer term and leaves u."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 98000,
          "a": 0.012,
          "t": 298,
          "q": 122000,
          "b": 0.017,
          "u": 315,
          "w": 4100
        },
        "result": 0.38279612293373
      },
      {
        "values": {
          "p": 85000,
          "a": 0.003,
          "t": 340,
          "q": 106000,
          "b": 0.004,
          "u": 300,
          "w": 1600
        },
        "result": 0.35014005602241
      }
    ],
    "edition": "562e8dad0632"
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
    "week": "07",
    "title": "Use two melting times to remove a heat leak",
    "prompt": "Two identical samples melt completely at the same fixed pressure. A record gives two different constant heater powers and the corresponding plateau durations. During each plateau only fusion and a constant heat leak draw energy. The leak power is identical in the two runs and may be zero. What is the specific enthalpy of fusion?",
    "givenMath": [
      "Pt\\le Qu"
    ],
    "variables": [
      {
        "name": "P",
        "unit": "W",
        "meaning": "Larger heater power, positive"
      },
      {
        "name": "Q",
        "unit": "W",
        "meaning": "Smaller heater power, positive and below P"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Plateau duration at P, positive"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "Plateau duration at Q, greater than t"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Mass of each sample, positive"
      }
    ],
    "quantity": "Specific enthalpy of fusion",
    "unit": "J/kg",
    "expected": "(P-Q)*t*u/(m*(u-t))",
    "derivation": [
      "Each plateau requires the same fusion energy. A fixed loss power H reduces the power reaching the sample.",
      "Subtract powers rather than energies. The common leak disappears because the two loss rates are equal.",
      "The reciprocal time difference is positive. Divide by it and by one sample mass."
    ],
    "stepMath": [
      "(P-H)t=mL,\\qquad (Q-H)u=mL",
      "P-Q=mL\\left(\\frac1t-\\frac1u\\right)",
      "L=\\frac{(P-Q)tu}{m(u-t)}"
    ],
    "check": "If Pt equals Qu, the total heater energies agree despite unequal times. That implies zero loss power, and the result becomes Pt divided by m.",
    "positive": "PQtum",
    "hint": "Divide each energy balance by its plateau duration. Which unknown then appears identically in both equations?",
    "errors": [
      {
        "expression": "P*t/m",
        "why": "This assigns every joule from the faster heater to melting. The two times let you remove a possible heat loss."
      },
      {
        "expression": "(Q*u-P*t)/m",
        "why": "The difference of supplied energies measures the extra loss during the slower run. The shared fusion energy cancels in that subtraction."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 260,
          "Q": 180,
          "t": 120,
          "u": 180,
          "m": 0.24
        },
        "result": 120000
      },
      {
        "values": {
          "P": 145,
          "Q": 80,
          "t": 210,
          "u": 420,
          "m": 0.16
        },
        "result": 170625
      }
    ],
    "edition": "e4addc9269db"
  },
  {
    "course": "chemistry",
    "week": "08",
    "title": "Separate two sources of freezing-point depression",
    "prompt": "A dilute model solution contains a dissolved neutral marker and a salt. Marker molecules remain intact. Each salt formula unit either remains intact or dissociates completely into three ions. Assume the ideal freezing-point law, no other solutes and a depression strictly between the intact and fully dissociated limits. What fraction of the salt dissociated?",
    "givenMath": [
      "d=k\\frac{n_{\\rm particles}}{m}"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Solvent mass, positive"
      },
      {
        "name": "n",
        "unit": "mol",
        "meaning": "Amount of neutral marker, positive"
      },
      {
        "name": "s",
        "unit": "kg",
        "meaning": "Mass of salt added, positive"
      },
      {
        "name": "M",
        "unit": "kg/mol",
        "meaning": "Molar mass of intact salt, positive"
      },
      {
        "name": "k",
        "unit": "K*kg/mol",
        "meaning": "Solvent freezing-point constant, positive"
      },
      {
        "name": "d",
        "unit": "K",
        "meaning": "Magnitude of freezing-point depression, positive"
      }
    ],
    "quantity": "Dissociated fraction of salt formula units",
    "unit": "1",
    "expected": "((d*m/k-n)*M/s-1)/2",
    "derivation": [
      "Count moles of dissolved particles using solvent mass as the basis. Remove the neutral marker’s contribution.",
      "Let f be the dissociated fraction. Dissociation replaces one particle with three, for a net increase of two per converted formula unit.",
      "Divide by the initial amount of salt and subtract the one-particle baseline before solving for f."
    ],
    "stepMath": [
      "n_{\\rm particles}=\\frac{dm}{k},\\qquad n_{\\rm salt\\ particles}=\\frac{dm}{k}-n",
      "n_{\\rm salt\\ particles}=\\frac{s}{M}\\big[(1-f)+3f\\big]",
      "f=\\frac12\\left[\\frac{M}{s}\\left(\\frac{dm}{k}-n\\right)-1\\right]"
    ],
    "check": "A salt contribution of two moles of particles per mole added lies halfway between one and three. It implies half the salt dissociated.",
    "positive": "mnsMkd",
    "hint": "Count the marker separately. How many additional particles appear when one intact formula unit splits into three?",
    "errors": [
      {
        "expression": "(d*m*M/(k*s)-1)/2",
        "why": "This attributes the marker’s depression to the salt. The marker already contributes n moles of particles."
      },
      {
        "expression": "((d*m/k-n)*M/s-1)/3",
        "why": "Splitting one formula unit creates three ions and removes the original intact particle. The net count increases by two."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 1,
          "n": 0.02,
          "s": 0.005,
          "M": 0.1,
          "k": 1.86,
          "d": 0.2046
        },
        "result": 0.4
      },
      {
        "values": {
          "m": 0.4,
          "n": 0.002,
          "s": 0.0012,
          "M": 0.12,
          "k": 1.8,
          "d": 0.117
        },
        "result": 0.7
      }
    ],
    "edition": "225df9ae8926"
  },
  {
    "course": "chemistry",
    "week": "09",
    "title": "Where do the two loss mechanisms contribute equally?",
    "prompt": "A model coating loses a dissolved marker through simultaneous first-order and second-order channels. Two initial rates were recorded at a common temperature with the same positive rate constants. Treat the rates as exact positive loss magnitudes. At what positive concentration would the channels contribute equally?",
    "givenMath": [
      "R(c)=k_1c+k_2c^2,\\qquad \\frac{s}{y}>\\frac{r}{x},\\quad\\frac{r}{x^2}>\\frac{s}{y^2}"
    ],
    "variables": [
      {
        "name": "x",
        "unit": "mol/m^3",
        "meaning": "Lower initial concentration, positive"
      },
      {
        "name": "y",
        "unit": "mol/m^3",
        "meaning": "Higher initial concentration, greater than x"
      },
      {
        "name": "r",
        "unit": "mol/m^3/s",
        "meaning": "Initial loss rate at x, positive"
      },
      {
        "name": "s",
        "unit": "mol/m^3/s",
        "meaning": "Initial loss rate at y, positive"
      }
    ],
    "quantity": "Concentration of equal loss rates",
    "unit": "mol/m^3",
    "expected": "(y*r/x-x*s/y)/(s/y-r/x)",
    "derivation": [
      "Divide each rate by its concentration. The normalized rate is a straight line whose intercept is the first-order coefficient.",
      "Two distinct concentrations determine the slope and intercept. A positive slope alone would leave the sign of the intercept open.",
      "At equal contributions the positive concentration cancels once. The common spacing of the data then drops out of the coefficient ratio."
    ],
    "stepMath": [
      "\\frac rx=k_1+k_2x,\\qquad\\frac sy=k_1+k_2y",
      "k_2=\\frac{s/y-r/x}{y-x},\\qquad k_1=\\frac{yr/x-xs/y}{y-x}",
      "k_1c=k_2c^2\\quad\\Rightarrow\\quad c=\\frac{k_1}{k_2}=\\frac{yr/x-xs/y}{s/y-r/x}"
    ],
    "check": "Doubling both rates keeps the crossover concentration fixed. At twice the crossover concentration, the quadratic channel contributes twice the linear loss.",
    "positive": "xyrs",
    "hint": "Plot loss rate divided by concentration against concentration on paper. What do the intercept and slope represent?",
    "errors": [
      {
        "expression": "(y-x)*r/x/(s/y-r/x)",
        "why": "This uses the normalized reading at x as the intercept. That reading already includes a quadratic contribution after normalization."
      },
      {
        "expression": "(y*r/x-x*s/y)/(2*(s/y-r/x))",
        "why": "The factor of two equates the slopes of the two rate laws. The question compares the rates themselves."
      }
    ],
    "samples": [
      {
        "values": {
          "x": 2,
          "y": 5,
          "r": 0.06,
          "s": 0.225
        },
        "result": 4
      },
      {
        "values": {
          "x": 4,
          "y": 8,
          "r": 0.064,
          "s": 0.16
        },
        "result": 12
      }
    ],
    "edition": "c4fc89c20ba0"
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
    "week": "11",
    "title": "Recover a missing entry in a buffer balance",
    "prompt": "A model buffer contains HA and its conjugate base A⁻. The ledger omits the volume of a base solution whose hydroxide converts HA to A⁻ one for one. A later entry gives the A⁻ to HA amount ratio immediately after neutralization, with both forms still present. Ignore any further equilibration or side reactions. What incoming volume accounts for the change?",
    "variables": [
      {
        "name": "h",
        "unit": "mol",
        "meaning": "Initial amount of HA, positive"
      },
      {
        "name": "a",
        "unit": "mol",
        "meaning": "Initial amount of A⁻, positive"
      },
      {
        "name": "b",
        "unit": "mol/m^3",
        "meaning": "Hydroxide concentration of the incoming solution, positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Final amount ratio of A⁻ to HA, greater than a divided by h"
      }
    ],
    "quantity": "Incoming volume of base solution",
    "unit": "m^3",
    "expected": "(q*h-a)/(b*(1+q))",
    "derivation": [
      "The total amount of the two buffer forms stays constant. Each mole of hydroxide transfers one mole from the acid column to the base column.",
      "Both amounts refer to the same final solution. Its volume cancels even if the reported ratio came from concentrations.",
      "Keep the volume terms from both columns. The finite target leaves some acid unconverted."
    ],
    "stepMath": [
      "n_{\\rm HA}=h-bV,\\qquad n_{\\rm A^-}=a+bV",
      "q(h-bV)=a+bV",
      "V=\\frac{qh-a}{b(1+q)},\\qquad h-bV=\\frac{h+a}{1+q}>0"
    ],
    "check": "If the target approaches the starting ratio, the missing volume approaches zero. For a very large target it approaches the acid exhaustion volume from below.",
    "positive": "habq",
    "hint": "Write two inventory entries for one incoming mole of hydroxide. Which amount falls while the other rises?",
    "errors": [
      {
        "expression": "(q*h-a)/b",
        "why": "This adds to the conjugate base while keeping HA unchanged. Every transferred mole also leaves the acid inventory."
      },
      {
        "expression": "(h-a/q)/b",
        "why": "This reduces only HA. Ignoring the rise in A⁻ overstates the amount of hydroxide needed."
      }
    ],
    "samples": [
      {
        "values": {
          "h": 0.015,
          "a": 0.006,
          "b": 85,
          "q": 1.4
        },
        "result": 0.000073529411764706
      },
      {
        "values": {
          "h": 0.022,
          "a": 0.03,
          "b": 55,
          "q": 2.1
        },
        "result": 0.000095014662756598
      }
    ],
    "edition": "3ab1953fc228"
  },
  {
    "course": "chemistry",
    "week": "12",
    "title": "The heat cost of entropy production",
    "prompt": "A cyclic model device draws heat from a hot reservoir, rejects heat to a cold reservoir and delivers net work W. Only those two reservoirs exchange heat with the device. A calculation gives the total entropy produced per cycle, including transfers across both interfaces. At fixed work output, how much heat must the hot reservoir supply per cycle?",
    "variables": [
      {
        "name": "H",
        "unit": "K",
        "meaning": "Absolute hot reservoir temperature, positive"
      },
      {
        "name": "C",
        "unit": "K",
        "meaning": "Absolute cold reservoir temperature, positive and below H"
      },
      {
        "name": "W",
        "unit": "J",
        "meaning": "Work delivered per cycle, positive"
      },
      {
        "name": "s",
        "unit": "J/K",
        "meaning": "Total entropy produced per cycle, nonnegative"
      }
    ],
    "quantity": "Heat supplied by the hot reservoir per cycle",
    "unit": "J",
    "expected": "H*(W+C*s)/(H-C)",
    "derivation": [
      "Call the heat drawn Q and the heat rejected R, both positive magnitudes. The device stores no net energy over a cycle.",
      "The device also returns to its initial entropy. The hot reservoir loses entropy and the cold one gains it.",
      "Eliminate the rejected heat. Part of the available work per joule of input is lost to entropy production."
    ],
    "stepMath": [
      "Q-R=W",
      "s=\\frac RC-\\frac QH",
      "Q\\left(1-\\frac CH\\right)=W+Cs,\\qquad Q=\\frac{H(W+Cs)}{H-C}"
    ],
    "check": "With zero entropy production the efficiency becomes 1 − C/H. Increasing entropy production at fixed work requires more heat input.",
    "positive": "HCW",
    "hint": "Follow the sign of each reservoir’s heat change. Which body returns to the same entropy after a complete cycle?",
    "errors": [
      {
        "expression": "H*(W-C*s)/(H-C)",
        "why": "The negative correction would let irreversibility reduce the required heat input. The cold reservoir gains entropy as it receives rejected heat."
      },
      {
        "expression": "H*W/(H-C)",
        "why": "This describes a reversible cycle. It gives the minimum heat input at the specified temperatures and work."
      }
    ],
    "samples": [
      {
        "values": {
          "H": 580,
          "C": 310,
          "W": 320,
          "s": 0.15
        },
        "result": 787.2962962963
      },
      {
        "values": {
          "H": 760,
          "C": 290,
          "W": 1800,
          "s": 1.2
        },
        "result": 3473.3617021277
      }
    ],
    "edition": "3dea9d2cbeac"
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
  },
  {
    "course": "chemistry",
    "week": "14",
    "title": "Can the coating hide a porous core?",
    "prompt": "An ideal test coupon has a porous core and two identical dense films, one on each broad face. The core solid is a fully occupied monatomic face-centered cubic crystal wherever material is present. Pores have negligible mass. Ignore edge films, roughness and penetration into the pores. Given a core mass strictly between zero and that of a fully dense core, what fraction of the core’s geometric volume is void?",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Total coupon mass including both films, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Area of one broad face, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Core thickness excluding both films, positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Thickness of each film, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Film mass density, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Conventional cubic cell edge of the core solid, positive"
      },
      {
        "name": "M",
        "unit": "kg/mol",
        "meaning": "Molar mass of the core element, positive"
      },
      {
        "name": "N",
        "unit": "1/mol",
        "meaning": "Avogadro constant, positive"
      }
    ],
    "quantity": "Void volume divided by geometric core volume",
    "unit": "1",
    "expected": "1-(m-2*r*A*t)*N*a^3/(4*M*A*h)",
    "derivation": [
      "Eight corners supply one effective atom and six face centers supply three. The dense solid has four atoms per conventional cell.",
      "Remove both film masses from the scale reading. Divide the remainder by the solid density to recover only the material volume.",
      "The geometric core volume includes the voids. Its unfilled fraction follows by subtraction."
    ],
    "stepMath": [
      "\\rho_s=\\frac{4M}{Na^3}",
      "V_s=\\frac{m-2rAt}{\\rho_s}",
      "\\phi=1-\\frac{V_s}{Ah}=1-\\frac{(m-2rAt)Na^3}{4MAh}"
    ],
    "check": "A thicker film increases the measured mass by twice the added thickness times area and film density. The inferred porosity must stay fixed for the same underlying core.",
    "positive": "mAhtraMN",
    "hint": "What part of the scale reading belongs to the crystal? Count the atoms shared across adjacent cells before converting that mass to volume.",
    "errors": [
      {
        "expression": "1-m*N*a^3/(4*M*A*h)",
        "why": "This assigns the entire scale reading to the core. The extra film mass would make the core appear too dense."
      },
      {
        "expression": "1-(m-2*r*A*t)*N*a^3/(2*M*A*h)",
        "why": "Two effective atoms would fit a body-centered cell. The six face-center sites here contribute three atoms in addition to the shared corners."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.046,
          "A": 0.01,
          "h": 0.002,
          "t": 0.00002,
          "r": 3000,
          "a": 4.05e-10,
          "M": 0.027,
          "N": 6.02214076e+23
        },
        "result": 0.17026342394644
      },
      {
        "values": {
          "m": 0.031,
          "A": 0.004,
          "h": 0.001,
          "t": 0.000012,
          "r": 2400,
          "a": 3.61e-10,
          "M": 0.0635,
          "N": 6.02214076e+23
        },
        "result": 0.14197359974797
      }
    ],
    "edition": "7734a88774e4"
  }
] satisfies Application[]
