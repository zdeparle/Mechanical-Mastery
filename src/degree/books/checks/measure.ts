import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "white",
    "section": "2.2",
    "page": 68,
    "end": 68,
    "viewer": 89,
    "focus": "Identify the reference port of each pressure instrument. A change in its environment can change a reading even at constant process pressure.",
    "ask": "A pressure source stays at 130 kPa absolute during two visits. Room pressure is 98 kPa and then 103 kPa. A gauge reads +30 kPa both times. Treat the readings as exact. Could one constant additive bias explain this record for a gauge vented to the room?",
    "explain": "The expected readings are 32 kPa and 27 kPa. Subtracting those values from the indications gives biases of −2 kPa and +3 kPa, so a single constant bias fails. A fixed 100 kPa reference could explain both readings. Check the reference connection before assigning a cause."
  },
  {
    "week": "02",
    "book": "nise",
    "section": "2.10",
    "page": 87,
    "end": 87,
    "viewer": 107,
    "focus": "Inspect the portion of an amplifier characteristic where different inputs give the same output. Ask what can still be inferred there from a static calibration.",
    "ask": "A sensor model gives voltage in volts as 0.50 + 0.025F for force F in newtons until the output clips at 4.50 V. The admissible range is 0 to 220 N. With no noise or quantization, what can be reported about a reading of exactly 4.50 V?",
    "explain": "Clipping begins at (4.50 − 0.50)/0.025 = 160 N. Every force from 160 to 220 N fits this reading. Inverting the sloped branch alone would turn a lower bound into an unjustified exact value."
  },
  {
    "week": "03",
    "book": "strang",
    "section": "12.2",
    "page": 548,
    "end": 550,
    "viewer": 558,
    "focus": "Use positive semidefiniteness as a check on a proposed covariance matrix. Consider the variance of a simple combination of its channels.",
    "ask": "Two probes have stated standard uncertainties 2 and 3 µm. A spreadsheet assigns their errors covariance +7 µm². Can this budget describe any pair of real measurement errors?",
    "explain": "The variance of their difference would be 2² + 3² − 2 × 7 = −1 µm². That is impossible. Even perfect positive correlation can produce covariance of only 6 µm² with these standard uncertainties."
  },
  {
    "week": "04",
    "book": "bergman",
    "section": "5.1",
    "page": 282,
    "end": 282,
    "viewer": 308,
    "focus": "Separate the heat capacity of a small sensing element from its conductance to the surroundings. Read how their ratio sets the response time.",
    "ask": "Two solid spherical probes of the same material have diameters 1 and 2 mm. Both are valid lumped bodies with the same constant convection coefficient, negligible lead losses and no radiation. If the smaller follows 90% of a step in 3 s, how long does the larger take?",
    "explain": "At twice the diameter, heat capacity grows by eight and convective conductance by four. The time constant doubles, so the same fractional response takes 6 s. The result would need revisiting if the flow gave different convection coefficients."
  },
  {
    "week": "05",
    "book": "giancoli",
    "section": "19–8",
    "page": 548,
    "end": 548,
    "viewer": 569,
    "focus": "Draw a separate meter resistance for each input leg. Check for unequal loading before blaming the differential amplifier.",
    "ask": "Two outputs each produce 2.000 V open circuit relative to ground, with source resistances 1 and 2 kΩ respectively. A differential reader places 100 kΩ from each input to ground and subtracts the second voltage from the first. Can perfect electronic subtraction still indicate a positive signal?",
    "explain": "The input voltages are 2 × 100/101 and 2 × 100/102 V. Their difference is about +19.4 mV despite zero open-circuit difference. Matching the two source resistances would remove this particular conversion of common voltage into a differential signal."
  },
  {
    "week": "06",
    "book": "giancoli",
    "section": "17–10",
    "page": 488,
    "end": 489,
    "viewer": 509,
    "focus": "Consider how many distinct codes a converter can output. Think about what is gained when a digital record contains many copies of the same code.",
    "ask": "A noiseless 8-bit converter divides 0 to 2.56 V into equal bins, including each lower edge and excluding its upper edge. Code 0 starts at zero. A constant source gives code 100 in 256 consecutive readings. Can averaging justify reporting 1.005 V within ±1 mV?",
    "explain": "The bin width is 2.56/256 = 0.010 V. Any constant input from 1.000 V up to but excluding 1.010 V gives that same record. At the included lower edge, reporting the midpoint overstates the input by 5 mV even after averaging."
  },
  {
    "week": "07",
    "book": "kreyszig",
    "section": "11.9",
    "page": 528,
    "end": 529,
    "viewer": 554,
    "focus": "Check the indexing of one period in the discrete Fourier transform. Decide which sample would also begin the next record.",
    "ask": "A 5 Hz tone is sampled at 100 Hz. An analyst keeps all samples from 0 through 1.00 s inclusive and expects the tone to sit exactly in Fourier bin 5. With a rectangular window, which endpoint should be dropped to restore bin alignment and preserve the original time origin?",
    "explain": "There are 101 samples, so the 5 Hz tone lies at bin coordinate 5 × 101/100 = 5.05. Drop the final point to leave 100 samples and five complete cycles in the periodic record. The omitted value repeats the starting phase."
  },
  {
    "week": "08",
    "book": "hibbeler",
    "section": "10.2",
    "page": 493,
    "end": 493,
    "viewer": 518,
    "focus": "Add the two transformed normal strains for perpendicular directions. Consider a diagnostic check that needs no knowledge of the gauge pair’s angular alignment.",
    "ask": "Two perpendicular surface gauges read +320 and −80 µε in a uniform plane strain field. A second perpendicular pair at the same point is rotated by an unknown angle and reads +210 and +60 µε. Can an angle change alone account for these exact readings?",
    "explain": "For perpendicular directions the angle-dependent terms cancel in the sum. The first sum is 240 µε and the second is 270 µε. Their 30 µε discrepancy requires something besides a rigid rotation of the pair."
  },
  {
    "week": "09",
    "book": "bergman",
    "section": "5.3.4",
    "page": 290,
    "end": 291,
    "viewer": 316,
    "focus": "Read the competing surface exchanges at a thermometer junction. Separate the temperature of the gas from the temperature of the surroundings it sees.",
    "ask": "Two steady beads in the same gas have equal convective conductance 0.020 W/K. One absorbs 0.12 W net by radiation and reads 46 °C. Shielding reduces the other bead’s net absorption to 0.04 W. With no other heat paths, what should the shielded bead read?",
    "explain": "The first bead must lose 0.12 W to the gas, placing it 6 K above a gas temperature of 40 °C. The shielded bead needs only a 2 K excess and should read 42 °C. Smaller bias does not make its reading equal to the gas temperature."
  },
  {
    "week": "10",
    "book": "white",
    "section": "6.12",
    "page": 410,
    "end": 411,
    "viewer": 431,
    "focus": "Locate the point whose speed a Pitot tube measures. When combining readings across a duct, check the order of averaging and conversion.",
    "ask": "A steady incompressible stream of density 1.0 kg/m³ fills a duct. In two equal areas its forward speeds are uniform. Ideal Pitot readings of stagnation minus static pressure are 2 and 18 Pa respectively. Would converting their average pressure to speed give the correct area-mean speed?",
    "explain": "The local speeds are √(2 × 2) = 2 m/s and √(2 × 18) = 6 m/s. Equal areas give a mean of 4 m/s. Converting 10 Pa instead gives √20 ≈ 4.47 m/s, the root mean square speed."
  },
  {
    "week": "11",
    "book": "giancoli",
    "section": "2–8",
    "page": 39,
    "end": 40,
    "viewer": 60,
    "focus": "Compare the slope of a position trace with a speed computed from its endpoints. Look for missing information at a reversal.",
    "ask": "A linear encoder reads 0, 6 and 2 mm at 0, 0.20 and 0.40 s. Motion is monotone within each interval, with no assumption about acceleration. Can a display of +5 mm/s describe the average speed over the full record?",
    "explain": "The signed displacement is +2 mm, so +5 mm/s is the average velocity. Total travel is 6 + 4 = 10 mm and the average speed is 25 mm/s. Without the monotonicity assumption that travel would be only a lower bound."
  },
  {
    "week": "12",
    "book": "kreyszig",
    "section": "25.5",
    "page": 1090,
    "end": 1090,
    "viewer": 1116,
    "focus": "Examine the separate chart for subgroup spread. Decide what could go undetected if only the subgroup center were retained.",
    "ask": "Five repeat readings of a check block give deviations of −6, −3, 0, +3 and +6 µm from its reference. The mean chart accepts ±2 µm and the sample standard deviation chart has an upper limit of 4 µm. Which chart calls for investigation?",
    "explain": "The mean is zero, right on target. The squared deviations sum to 90 µm², giving sample spread √(90/4) ≈ 4.74 µm. Only the spread chart signals, directing attention to repeatability under the observed conditions."
  },
  {
    "week": "13",
    "book": "kreyszig",
    "section": "19.3",
    "page": 808,
    "end": 809,
    "viewer": 834,
    "focus": "Use interpolation to align a comparison in time. Consider which drift histories the two bracketing observations can support.",
    "ask": "Power readings from one instrument are 120 W on setting A at 0 min, 119 W on B at 2 min and 126 W on A at 6 min. Assume repeatable setting effects, no carryover and common additive drift linear in time. What saving for B is consistent with this sequence?",
    "explain": "The two A readings imply a drift of 1 W/min. At minute 2 the interpolated A reading is 122 W, so B saves 3 W. Simply averaging the two A readings would estimate A at minute 3, and a curved drift would call for additional checks."
  },
  {
    "week": "14",
    "book": "white",
    "section": "11.2",
    "page": 763,
    "end": 764,
    "viewer": 784,
    "focus": "Trace hydraulic, volumetric and mechanical losses through the pump. Use their relation to total efficiency to test two independent reductions.",
    "ask": "A steady pump test reports shaft power 500 W and net fluid power 400 W. Independent estimates of volumetric, hydraulic and mechanical efficiency at the same point are 0.95, 0.90 and 0.90. Treat these as exact values using the same boundaries. Can both accounts hold?",
    "explain": "The measured power ratio gives 80%. The three factors multiply to 0.7695, predicting 384.75 W delivered to the fluid. The 15.25 W discrepancy calls for checking the component loss definitions and the two power measurements before accepting either account."
  }
] satisfies ReadingCheck[]
