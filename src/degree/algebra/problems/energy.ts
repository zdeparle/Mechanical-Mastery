import type {Application} from '../check'

export default [
  {
    "course": "energy",
    "week": "01",
    "title": "How long should two production runs overlap?",
    "prompt": "Two production lines each require an uninterrupted run of length t. Their constant electrical demands are P and Q. A local generator consumes fuel at rates A or B with just one line running, and C with both running. The lines may overlap for any duration from zero to t. Ignore starts and idle fuel. Find the least overlap needed for the ratio of useful electricity to fuel energy over the full job to reach e.",
    "givenMath": [
      "\\frac{P+Q}{A+B}<e<\\frac{P+Q}{C}"
    ],
    "variables": [
      {
        "name": "t",
        "unit": "s",
        "meaning": "Required run time of each line, positive"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "First line demand, positive"
      },
      {
        "name": "Q",
        "unit": "W",
        "meaning": "Second line demand, positive"
      },
      {
        "name": "A",
        "unit": "W",
        "meaning": "Fuel input rate for first line alone, greater than P"
      },
      {
        "name": "B",
        "unit": "W",
        "meaning": "Fuel input rate for second line alone, greater than Q"
      },
      {
        "name": "C",
        "unit": "W",
        "meaning": "Fuel input rate with both running, between P + Q and A + B"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Target job efficiency strictly between the two endpoint values shown"
      }
    ],
    "quantity": "Minimum simultaneous running time",
    "unit": "s",
    "expected": "t*(A+B-(P+Q)/e)/(A+B-C)",
    "derivation": [
      "Call the overlap x. Each line still produces for t seconds, so useful electricity is fixed. The durations of the two separate operating states both shrink by x.",
      "Every second of overlap saves A + B − C joules. The positive saving makes the efficiency increase with x. At the boundary, fuel just equals output divided by the target efficiency.",
      "Divide the required energy saving by the saving per second. The efficiency bounds put the threshold between zero and t, and every longer feasible overlap also reaches the target."
    ],
    "stepMath": [
      "E_{\\rm out}=(P+Q)t,\\qquad E_f=A(t-x)+B(t-x)+Cx",
      "(A+B-C)x=(A+B)t-\\frac{(P+Q)t}{e}",
      null
    ],
    "check": "At the separate-run efficiency the numerator vanishes. At the simultaneous-run efficiency it becomes (A + B − C)t, requiring complete overlap.",
    "positive": "tPQABCe",
    "hint": "During one second of overlap, how many seconds disappear from the list of single-line operating intervals?",
    "errors": [
      {
        "expression": "t*(A+B-(P+Q)/e)/(A+B)",
        "why": "This removes both separate operating intervals but assigns no fuel to the simultaneous interval. The generator still consumes C watts then."
      },
      {
        "expression": "t*(e-(P+Q)/(A+B))/((P+Q)/C-(P+Q)/(A+B))",
        "why": "This interpolates efficiency linearly with overlap. Fuel energy changes linearly while useful energy stays constant, so the efficiency follows a reciprocal relation."
      }
    ],
    "samples": [
      {
        "values": {
          "t": 7200,
          "P": 50000,
          "Q": 30000,
          "A": 150000,
          "B": 100000,
          "C": 210000,
          "e": 0.35
        },
        "result": 3857.1428571428573
      },
      {
        "values": {
          "t": 5400,
          "P": 20000,
          "Q": 40000,
          "A": 75000,
          "B": 135000,
          "C": 165000,
          "e": 0.33
        },
        "result": 3381.818181818182
      }
    ],
    "edition": "c1f6fcca2a9b"
  },
  {
    "course": "energy",
    "week": "02",
    "title": "Can a dry analyzer reveal the fuel’s hydrogen content?",
    "prompt": "A paper balance covers complete combustion of an unknown hydrocarbon blend in dry air. Dry products contain only carbon dioxide, free oxygen and inert nitrogen. All fuel hydrogen leaves in water that the analyzer removes. The fuel contains no oxygen or nitrogen. Use the exact dry-product fractions and known air composition to find the number of hydrogen atoms per carbon atom in the incoming fuel.",
    "givenMath": [
      "0<\\frac{1-c-o}{n}-c-o\\le c"
    ],
    "variables": [
      {
        "name": "c",
        "unit": "1",
        "meaning": "Dry carbon dioxide mole fraction, positive"
      },
      {
        "name": "o",
        "unit": "1",
        "meaning": "Dry oxygen mole fraction, positive"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Moles of nitrogen per mole of oxygen in the supplied air, positive"
      }
    ],
    "quantity": "Fuel atomic hydrogen-to-carbon ratio",
    "unit": "1",
    "expected": "4*((1-c-o)/n-c-o)/c",
    "derivation": [
      "One mole of dry gas contains c moles of carbon and 1 − c − o moles of nitrogen molecules. Because all nitrogen came from the air, the incoming oxygen amount follows.",
      "Subtract c moles of oxygen consumed by carbon and o moles that remain free. Each remaining mole of oxygen molecules accounts for two moles of water.",
      "Each water molecule contains two hydrogen atoms. Thus multiply the oxygen remainder by four and divide by c to put hydrogen and carbon on the same atomic basis."
    ],
    "stepMath": [
      "N_{\\mathrm{O_2,in}}=\\frac{1-c-o}{n}",
      null,
      "N_{\\rm H}=4(N_{\\mathrm{O_2,in}}-c-o)"
    ],
    "check": "If all supplied oxygen is accounted for by carbon dioxide and free oxygen, the inferred hydrogen content goes to zero. A negative remainder would contradict the stated product model.",
    "positive": "con",
    "hint": "Use one mole of dry exhaust as a basis. Follow the nitrogen backward to find the oxygen supplied and then ask where the unmeasured oxygen atoms went.",
    "errors": [
      {
        "expression": "2*((1-c-o)/n-c-o)/c",
        "why": "This counts water molecules per carbon atom. Each water molecule carries two hydrogen atoms."
      },
      {
        "expression": "4*((1-c-o)/n-c)/c",
        "why": "Residual oxygen reaches the analyzer unchanged. It must be removed from the supplied oxygen before assigning the remainder to water."
      }
    ],
    "samples": [
      {
        "values": {
          "c": 0.1,
          "o": 0.04,
          "n": 3.76
        },
        "result": 3.548936170212766
      },
      {
        "values": {
          "c": 0.112,
          "o": 0.035,
          "n": 3.76
        },
        "result": 2.852203647416413
      }
    ],
    "edition": "5fbe904565d8"
  },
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
    "week": "04",
    "title": "Motor demand at the same corrected compressor point",
    "prompt": "An ideal-gas compressor returns to the same corrected speed and corrected mass flow after inlet conditions change. The actual shaft speed ratio is s and the inlet absolute total-pressure ratio between runs is r. The map therefore gives the same compressor pressure ratio and isentropic efficiency. Assume constant specific heats, the same gas and an additional constant resisting torque from the drive train. Find the second run’s electrical input including this torque.",
    "variables": [
      {
        "name": "W",
        "unit": "W",
        "meaning": "First-run shaft power transferred to the gas, positive"
      },
      {
        "name": "N",
        "unit": "rad/s",
        "meaning": "First-run shaft angular speed, positive"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Second speed divided by first speed, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Second inlet total pressure divided by first, positive"
      },
      {
        "name": "d",
        "unit": "N*m",
        "meaning": "Resisting mechanical torque in both runs, positive"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Second-run motor efficiency, positive and at most one"
      }
    ],
    "quantity": "Second electrical input power",
    "unit": "W",
    "expected": "s*(r*W+N*d)/e",
    "derivation": [
      "Corrected speed is proportional to actual speed divided by the square root of inlet temperature. Holding it fixed makes the temperature ratio s². Equal corrected flow then fixes the mass ratio.",
      "At fixed pressure ratio and efficiency the actual temperature rise is proportional to inlet temperature. Each kilogram needs s² times the original work. Multiplying by the mass-rate ratio gives gas power rsW.",
      "The mechanical loss is torque times the new angular speed, dNs. Add both shaft demands in watts before dividing by the positive motor efficiency."
    ],
    "stepMath": [
      "\\frac{T_2}{T_1}=s^2,\\qquad\\frac{\\dot m_2}{\\dot m_1}=\\frac{r}{s}",
      null,
      null
    ],
    "check": "If speed stays fixed and inlet pressure doubles, gas power doubles but the loss from constant drag torque stays unchanged. This separates a mechanical loss from a map scaling.",
    "positive": "WNsrde",
    "hint": "At this map point, determine the ratio of inlet absolute temperatures first. Track gas throughput and work per kilogram separately.",
    "errors": [
      {
        "expression": "(s^2*W+d*N*s)/e",
        "why": "The s² factor scales specific work. The mass rate also changes because the corrected-flow coordinate holds a temperature and pressure correction."
      },
      {
        "expression": "(s*r*W+d*N)/e",
        "why": "Constant torque does not imply constant shaft power. Each revolution costs the same drag work, but the number of revolutions per second changes."
      }
    ],
    "samples": [
      {
        "values": {
          "W": 72000,
          "N": 1500,
          "s": 1.08,
          "r": 0.94,
          "d": 0.9,
          "e": 0.91
        },
        "result": 81925.71428571429
      },
      {
        "values": {
          "W": 185000,
          "N": 2300,
          "s": 0.86,
          "r": 1.12,
          "d": 1.2,
          "e": 0.95
        },
        "result": 190069.052631579
      }
    ],
    "edition": "276fa994481c"
  },
  {
    "course": "energy",
    "week": "05",
    "title": "When does chilling the turbine intake increase export?",
    "prompt": "An air-standard turbine plant draws a fixed volume rate of ideal gas at fixed absolute compressor inlet pressure. A chiller lowers the intake from T to some lower positive temperature without condensation or pressure loss. Compressor work per kilogram remains proportional to inlet temperature. Gross turbine work per kilogram and generator efficiency stay fixed. All cooled air passes through the compressor and turbine. Find the chiller cooling COP at which the change in net electric export is zero. No other auxiliary load changes.",
    "variables": [
      {
        "name": "T",
        "unit": "K",
        "meaning": "Uncooled air temperature, positive"
      },
      {
        "name": "c",
        "unit": "J/kg/K",
        "meaning": "Constant specific heat at constant pressure, positive"
      },
      {
        "name": "w",
        "unit": "J/kg",
        "meaning": "Gross turbine shaft work per kilogram of air, positive"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Generator efficiency, positive and at most one"
      }
    ],
    "quantity": "Break-even cooling COP",
    "unit": "1",
    "expected": "c*T/(e*w)",
    "derivation": [
      "Write m for the original mass rate. At constant inlet volume rate and pressure, the cooled mass rate is mT/X. Multiplying by specific compressor work proportional to X gives the same total compressor demand as before.",
      "All extra turbine shaft power therefore contributes to the generator gain. Use the full new mass rate for the cooling load.",
      "At break-even, chiller electric input equals the positive generator gain. Divide the cooling load by that gain. The factor m(T − X)/X cancels because X is strictly below T. Both rates are in watts, leaving a dimensionless COP."
    ],
    "stepMath": [
      null,
      "\\Delta P_g=emw(T/X-1),\\qquad \\dot Q_c=(mT/X)c(T-X)",
      null
    ],
    "check": "A higher COP uses less power for the same cooling, increasing export in this model. Halving the available turbine work doubles the break-even COP. A change in compressor or turbine map conditions could break the cancellation.",
    "positive": "Tcwe",
    "hint": "Let the cooled temperature be X. The chiller sees the new mass rate. What happens to total compressor power as that rate rises?",
    "errors": [
      {
        "expression": "c*T/w",
        "why": "This compares the chiller with extra shaft power before electrical conversion. Only fraction e is available as generator output."
      },
      {
        "expression": "e*w/(c*T)",
        "why": "This is the break-even ratio of electric work to heat removed. Cooling COP divides the cooling duty by electrical input."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 320,
          "c": 1005,
          "w": 540000,
          "e": 0.96
        },
        "result": 0.6203703703703703
      },
      {
        "values": {
          "T": 305,
          "c": 1020,
          "w": 365000,
          "e": 0.89
        },
        "result": 0.9576727720486379
      }
    ],
    "edition": "c9ada919961b"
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
    "week": "07",
    "title": "A drain between two heat-recovery sections",
    "prompt": "Steady exhaust heats a recovery boiler. Gas enters the evaporator and superheater block at A, leaves it at B and exits the economizer at C. All feedwater first passes through the economizer. A liquid drain removes part of that heated feed before the remaining flow boils and superheats. Use a constant gas heat-capacity rate, negligible external losses and no other mass branches. What fraction of the feedwater drains off?",
    "givenMath": [
      "a(A-B)<b(B-C)"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "K",
        "meaning": "Exhaust temperature entering the hot block, greater than B"
      },
      {
        "name": "B",
        "unit": "K",
        "meaning": "Exhaust temperature between sections, greater than C"
      },
      {
        "name": "C",
        "unit": "K",
        "meaning": "Stack temperature, positive"
      },
      {
        "name": "a",
        "unit": "J/kg",
        "meaning": "Enthalpy gain per kilogram through the economizer, positive"
      },
      {
        "name": "b",
        "unit": "J/kg",
        "meaning": "Further enthalpy gain per kilogram entering the hot block, positive"
      }
    ],
    "quantity": "Drain mass divided by feed mass",
    "unit": "1",
    "expected": "1-a*(A-B)/(b*(B-C))",
    "derivation": [
      "Call the gas heat-capacity rate G. The economizer processes every kilogram of feed F, including the liquid later removed by the drain.",
      "Only the surviving steam flow S takes the further enthalpy gain. Balance the hot block separately.",
      "Divide the balances to eliminate G. This gives the fraction S/F that becomes steam. Subtract it from one to get the drain fraction. The stated ordering makes both flow rates and the drain positive."
    ],
    "stepMath": [
      "Fa=G(B-C)",
      "Sb=G(A-B)",
      null
    ],
    "check": "When a(A − B) approaches b(B − C) the two section balances give the same flow, leaving no drain. A hotter stack at fixed A and B would imply a smaller feed flow and less drain for the same steam output.",
    "positive": "ABCab",
    "hint": "Give each section its own water-side mass rate. The gas heat-capacity rate is common even though the water flow changes.",
    "errors": [
      {
        "expression": "a*(A-B)/(b*(B-C))",
        "why": "This is the fraction passing through both sections. The drain is the part that receives only the economizer enthalpy gain."
      },
      {
        "expression": "1-a*(A-B)/(b*(A-C))",
        "why": "Using the full exhaust drop for the economizer counts energy already transferred in the hot block. The economizer sees only the gas from B to C."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 780,
          "B": 540,
          "C": 475,
          "a": 600000,
          "b": 2400000
        },
        "result": 0.07692307692307693
      },
      {
        "values": {
          "A": 920,
          "B": 560,
          "C": 470,
          "a": 500000,
          "b": 2300000
        },
        "result": 0.13043478260869565
      }
    ],
    "edition": "6aeb418d1837"
  },
  {
    "course": "energy",
    "week": "08",
    "title": "Should recovered heat drive an absorption chiller?",
    "prompt": "A cogenerator produces a fixed amount of usable heat. One option sends it to a heating load, displacing a boiler. The other powers an absorption chiller and displaces electric cooling, while the boiler supplies the lost heat. Both demands exceed these deliveries. The cogenerator’s fuel use and electrical output stay fixed. Count the absorber’s electric auxiliaries per unit of cooling. Find the absorption cooling COP that gives equal total primary fuel use.",
    "variables": [
      {
        "name": "b",
        "unit": "1",
        "meaning": "Boiler efficiency, greater than zero and at most one"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Fuel-to-delivered-electricity efficiency, greater than zero and at most one"
      },
      {
        "name": "C",
        "unit": "1",
        "meaning": "Electric chiller cooling COP, positive and inclusive of its auxiliaries"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Absorption auxiliary electricity per cooling energy, strictly between zero and 1/C"
      }
    ],
    "quantity": "Absorption cooling per unit recovered heat at break-even",
    "unit": "1",
    "expected": "e*C/(b*(1-p*C))",
    "derivation": [
      "Direct heating saves 1/b joules of boiler fuel per joule recovered. If the absorption COP is x, that same recovered joule could supply x joules of cooling.",
      "The electric chiller would need x/C joules for that cooling. Subtract the absorption auxiliaries and convert the net electric saving to primary fuel.",
      "Equate the two avoided-fuel quantities. The term 1/C − p is positive, so a larger absorption COP favors cooling once the boundary is crossed."
    ],
    "stepMath": [
      null,
      "F_{\\rm avoided}=\\frac{x(1/C-p)}{e}",
      "\\frac{x(1/C-p)}{e}=\\frac1b"
    ],
    "check": "As auxiliary demand approaches the displaced electric input per unit of cooling, each joule of absorption cooling saves almost no electricity. The required COP grows without bound.",
    "positive": "beCp",
    "hint": "Start with one joule of recovered heat. If it drives the absorber, how much electricity does each joule of cooling actually avoid?",
    "errors": [
      {
        "expression": "e*C/b",
        "why": "This assumes the entire electric chiller input disappears. The absorber needs p joules of electricity per joule of cooling supplied."
      },
      {
        "expression": "C/(b*e*(1-p*C))",
        "why": "A saved joule of electricity avoids 1/e joules of fuel. Dividing the avoided electricity by e makes cooling more valuable as generation efficiency falls."
      }
    ],
    "samples": [
      {
        "values": {
          "b": 0.83,
          "e": 0.35,
          "C": 2.15,
          "p": 0.025
        },
        "result": 0.9581257659435629
      },
      {
        "values": {
          "b": 0.91,
          "e": 0.42,
          "C": 2.6,
          "p": 0.04
        },
        "result": 1.3392857142857142
      }
    ],
    "edition": "ddccf27801ce"
  },
  {
    "course": "energy",
    "week": "09",
    "title": "Flash vapor and the two-stage refrigerator COP",
    "prompt": "In a steady refrigerator a valve drops condenser liquid of specific enthalpy a into an insulated flash tank. Its saturated liquid at b throttles again to the evaporator. Vapor at c bypasses the evaporator. The first compressor receives all evaporator vapor. Its discharge mixes with the bypass before the second compressor. The evaporator exit enthalpy is d and the second discharge is h. Both valves, both compressors and the mixer are adiabatic. Use a common enthalpy datum. Neglect speed, height, line losses and auxiliaries. Find useful cooling divided by total shaft input.",
    "variables": [
      {
        "name": "a",
        "unit": "J/kg",
        "meaning": "Condenser outlet specific enthalpy between b and c"
      },
      {
        "name": "b",
        "unit": "J/kg",
        "meaning": "Flash tank saturated liquid specific enthalpy"
      },
      {
        "name": "c",
        "unit": "J/kg",
        "meaning": "Flash tank saturated vapor specific enthalpy, greater than a"
      },
      {
        "name": "d",
        "unit": "J/kg",
        "meaning": "Evaporator exit specific enthalpy, greater than b"
      },
      {
        "name": "h",
        "unit": "J/kg",
        "meaning": "Final discharge specific enthalpy, greater than c and d"
      }
    ],
    "quantity": "Refrigeration COP based on both compressor shafts",
    "unit": "1",
    "expected": "((c-a)/(c-b)*(d-b))/(h-a-(c-a)*(d-b)/(c-b))",
    "derivation": [
      "The first valve preserves a. Let y be the mass entering the second valve per kilogram through the condenser. The flash tank sends 1 − y around the evaporator.",
      "The second valve preserves b. Cooling is therefore y(d − b), while the condenser rejects h − a on the same mass basis.",
      "Across the whole cycle the two shaft inputs sum to rejection minus cooling. This eliminates the unknown mixing state. The work is positive since both the low-stage inlet and the flash vapor have lower enthalpy than the final discharge.",
      "Divide cooling by w. Every enthalpy difference has units of joules per kilogram, so the ratio is dimensionless."
    ],
    "stepMath": [
      "a=yb+(1-y)c,\\qquad y=\\frac{c-a}{c-b}",
      null,
      "w=h-a-y(d-b)=y(h-d)+(1-y)(h-c)",
      null
    ],
    "check": "As a approaches b there is no flash vapor. The entire condenser mass reaches the evaporator and the COP tends to (d − b)/(h − d). Adding a common enthalpy offset leaves every balance unchanged.",
    "positive": "",
    "hint": "Take one kilogram through the condenser. Use the flash tank to find the evaporator share. Can a cycle balance eliminate both intermediate compressor states?",
    "errors": [
      {
        "expression": "(d-b)/(h-d)",
        "why": "This sends every kilogram through the evaporator. The first valve actually produces vapor that bypasses the low-temperature heat exchanger."
      },
      {
        "expression": "(c-a)*(d-b)/((c-b)*(h-a))",
        "why": "The denominator here is condenser rejection per kilogram. Subtract the useful cooling from that rejection to obtain the combined compressor work."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 250000,
          "b": 190000,
          "c": 400000,
          "d": 390000,
          "h": 465000
        },
        "result": 1.9801980198019802
      },
      {
        "values": {
          "a": 258000,
          "b": 200000,
          "c": 420000,
          "d": 410000,
          "h": 477000
        },
        "result": 2.402542372881356
      }
    ],
    "edition": "1ada23867894"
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
    "week": "11",
    "title": "How much air bypassed the wet coil?",
    "prompt": "A meter reports total moist-air mass flow M before a steady splitter. Part bypasses a cooling coil unchanged. The treated stream leaves the coil at a measured state before remixing. All condensed water drains at liquid enthalpy d. The coolant removes power Q. Find the bypass fraction of entering dry air. Use one water enthalpy datum, negligible fan heat and no condensation in the splitter or bypass.",
    "givenMath": [
      "0<Q<\\frac{M}{1+w}[h-k-(w-u)d]"
    ],
    "variables": [
      {
        "name": "M",
        "unit": "kg/s",
        "meaning": "Total entering moist-air mass rate, positive"
      },
      {
        "name": "w",
        "unit": "1",
        "meaning": "Entering water vapor mass per dry-air mass, positive"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Treated humidity ratio, strictly between zero and w"
      },
      {
        "name": "h",
        "unit": "J/kg",
        "meaning": "Inlet moist-air enthalpy per kilogram of dry air"
      },
      {
        "name": "k",
        "unit": "J/kg",
        "meaning": "Treated moist-air enthalpy per kilogram of dry air"
      },
      {
        "name": "d",
        "unit": "J/kg",
        "meaning": "Liquid water enthalpy per kilogram of condensate"
      },
      {
        "name": "Q",
        "unit": "W",
        "meaning": "Heat removal rate from the air-side control volume, positive"
      }
    ],
    "quantity": "Bypass fraction of the incoming dry air",
    "unit": "1",
    "expected": "1-Q*(1+w)/(M*(h-k-(w-u)*d))",
    "derivation": [
      "Each kilogram of dry air brings w kilograms of water vapor. The inlet dry-air rate is M/(1 + w). Let F be the dry-air rate actually crossing the coil.",
      "Condensation removes F(w − u) kilograms of water per second. The drain carries energy away, leaving the rest of the air enthalpy decrease for the coolant.",
      "Divide Q by the positive coolant duty per kilogram of treated dry air to get F. Divide F by total dry-air flow and take the complement. The given bounds ensure an interior split."
    ],
    "stepMath": [
      null,
      "Q=F(h-k)-F(w-u)d",
      "f_{\\rm bypass}=1-\\frac{F}{M/(1+w)}"
    ],
    "check": "As Q approaches the all-treated duty the bypass fraction approaches zero. If no moisture were removed, the liquid enthalpy would drop out even for a nonzero d.",
    "positive": "MwuQ",
    "hint": "Convert the inlet meter to dry-air flow before applying a split. How much of the treated stream’s enthalpy decrease leaves as liquid enthalpy?",
    "errors": [
      {
        "expression": "1-Q/(M*(h-k-(w-u)*d))",
        "why": "The enthalpies refer to dry-air mass while the inlet meter includes water vapor. Divide the meter reading by 1 + w before comparing flow rates."
      },
      {
        "expression": "1-Q*(1+w)/(M*(h-k))",
        "why": "This sends the full moist-air enthalpy decrease into the coolant. The condensate drain also transports energy across the coil boundary."
      }
    ],
    "samples": [
      {
        "values": {
          "M": 2.04,
          "w": 0.02,
          "u": 0.009,
          "h": 78000,
          "k": 37000,
          "d": 48000,
          "Q": 62500
        },
        "result": 0.22786123739869543
      },
      {
        "values": {
          "M": 1.212,
          "w": 0.01,
          "u": 0.006,
          "h": 56000,
          "k": 22000,
          "d": 29000,
          "Q": 24000
        },
        "result": 0.40975091488608184
      }
    ],
    "edition": "be4fb33d2f38"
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
  },
  {
    "course": "energy",
    "week": "13",
    "title": "When does a second heating main save electricity?",
    "prompt": "A district network can use one supply main or two identical mains in parallel. Hold total volume rate Q and customer heat delivery fixed. Each main’s pressure loss scales with its own flow squared. Both arrangements need the same additional differential D. Opening the second main adds electrical auxiliaries P and a net extra thermal loss L across the pair. A heat pump covers that loss at fixed heating COP. Find the largest L that leaves total electricity no higher with both mains open. Ignore pump heat recovery.",
    "givenMath": [
      "Q\\left(\\frac{D+p}{a}-\\frac{D+p/4}{b}\\right)>P"
    ],
    "variables": [
      {
        "name": "Q",
        "unit": "m^3/s",
        "meaning": "Total volume rate, positive"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Pressure loss of one main carrying Q, positive"
      },
      {
        "name": "D",
        "unit": "Pa",
        "meaning": "Additional required differential, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Combined pump efficiency with one main, positive and at most one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Combined pump efficiency with two mains, positive and at most one"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Extra electrical auxiliary demand, positive"
      },
      {
        "name": "C",
        "unit": "1",
        "meaning": "Heating coefficient of performance, greater than one"
      }
    ],
    "quantity": "Maximum extra thermal loss",
    "unit": "W",
    "expected": "C*(Q*((D+p)/a-(D+p/4)/b)-P)",
    "derivation": [
      "With both paths open, symmetry puts Q/2 in each. The common main pressure drop becomes p/4. The additional differential D stays fixed.",
      "Multiply each total pressure requirement by the full flow, then divide by the efficiency for that configuration. Subtract auxiliary demand from the electric saving.",
      "The heat pump uses L/C watts to cover the extra thermal loss. At equality this consumes the entire positive saving S. Multiplying S by the COP converts the electrical allowance into a thermal one."
    ],
    "stepMath": [
      null,
      "S=\\frac{Q(D+p)}{a}-\\frac{Q(D+p/4)}{b}-P",
      null
    ],
    "check": "If the efficiencies match, D drops out of the saving. With unequal efficiencies, both pumps still pay to maintain D but require different electrical inputs to do so.",
    "positive": "QpDabPC",
    "hint": "The parallel paths divide the flow but share a pressure difference. Compare pump power at the meter before paying for the extra thermal loss.",
    "errors": [
      {
        "expression": "C*(Q*((D+p)/a-(D+p)/4/b)-P)",
        "why": "The different flow split lowers only the main loss. D includes requirements that remain even when each main carries half the original flow."
      },
      {
        "expression": "(Q*((D+p)/a-(D+p/4)/b)-P)/C",
        "why": "This divides the available electrical saving by the heating COP. Each saved electric watt can instead pay for C watts of heat delivered."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 0.012,
          "p": 201600,
          "D": 45000,
          "a": 0.7,
          "b": 0.67,
          "P": 300,
          "C": 3.7
        },
        "result": 8209.455863539448
      },
      {
        "values": {
          "Q": 0.021,
          "p": 140000,
          "D": 52000,
          "a": 0.76,
          "b": 0.65,
          "P": 450,
          "C": 4.1
        },
        "result": 8382.425101214574
      }
    ],
    "edition": "bb7a479a8e00"
  },
  {
    "course": "energy",
    "week": "14",
    "title": "How often must a heat source coincide with demand?",
    "prompt": "A district plant can recover otherwise rejected heat at source rate Q through a heat pump whenever the source and a suitable heating load coincide. Demand in those hours exceeds full heat-pump delivery. A boiler covers every remainder. No storage or export is available. The retrofit draws extra power P throughout the entire review period, even when idle. At what coincident fraction of that period would total primary fuel equal boiler-only operation? Use constant efficiencies and adequate equipment capacities.",
    "givenMath": [
      "0<P<\\frac{Q(eC-b)}{b(C-1)}"
    ],
    "variables": [
      {
        "name": "Q",
        "unit": "W",
        "meaning": "Heat absorbed at the heat pump source during operation, positive"
      },
      {
        "name": "C",
        "unit": "1",
        "meaning": "Heating COP based on delivered heat and compressor power, greater than one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Boiler fuel efficiency, greater than zero and at most one"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Fuel-to-delivered-electricity efficiency, greater than zero and at most one"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Continuous additional electrical power excluding the compressor, positive"
      }
    ],
    "quantity": "Coincident operating fraction at break-even",
    "unit": "1",
    "expected": "P/(Q/(C-1)*(e*C/b-1))",
    "derivation": [
      "Let W be compressor input when running. The condenser delivers Q + W and the heating COP is (Q + W)/W.",
      "During an operating hour, the boiler fuel displaced per second is CW/b. Supplying the compressor costs W/e in fuel power. Outside the coincident hours neither term occurs.",
      "Average over the full period. If f is the fraction with both source and load, the net operating saving must recover continuous primary input P/e.",
      "Substitute W and isolate f. The supplied inequality makes the net operating saving positive and larger than the continuous debit. Thus the threshold is between zero and one."
    ],
    "stepMath": [
      "W=Q/(C-1),\\qquad \\dot Q_{\\rm heat}=CW",
      null,
      "fW(C/b-1/e)=P/e",
      null
    ],
    "check": "Higher coincidence saves fuel above the boundary. As P tends to zero the required fraction tends to zero. Separate annual totals for source and demand cannot demonstrate that their hours overlap.",
    "positive": "QCbeP",
    "hint": "The recovered source rate is smaller than the delivered heat rate. Solve for compressor power from that difference before summing operating and idle hours.",
    "errors": [
      {
        "expression": "P*b*C/(Q*(e*C-b))",
        "why": "This treats the available source heat as condenser output. The condenser also delivers the compressor work, so the recovered source equals (C − 1) times that work."
      },
      {
        "expression": "P*b*(C-1)/(Q*e*C)",
        "why": "This charges only the continuous auxiliaries. Compressor electricity still requires primary fuel in every operating hour."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 280000,
          "C": 3.8,
          "b": 0.87,
          "e": 0.42,
          "P": 13000
        },
        "result": 0.15578512396694214
      },
      {
        "values": {
          "Q": 175000,
          "C": 3.1,
          "b": 0.91,
          "e": 0.37,
          "P": 4800
        },
        "result": 0.22116455696202533
      }
    ],
    "edition": "fd8ad5896e0b"
  }
] satisfies Application[]
