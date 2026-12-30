import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "moran",
    "section": "1.2.3",
    "page": 5,
    "end": 5,
    "viewer": 19,
    "focus": "Draw a boundary through the actual meters before comparing plant totals. An internal transfer can appear on two operators’ reports.",
    "ask": "During one eight-hour run a power plant generates 720 kW gross on average and exports an average of 640 kW to a mill. With no other transfers, storage changes or distribution losses, how much local electricity remains for other plant loads after cooling uses 320 kWh?",
    "explain": "Gross production minus export is (720 − 640) × 8 = 640 kWh. The cooling crew has already been counted within this boundary. Other loads consumed 320 kWh."
  },
  {
    "week": "02",
    "book": "moran",
    "section": "13.2.3",
    "page": 520,
    "end": 520,
    "viewer": 534,
    "focus": "Follow the product water through the definition of each heating value. For the same fuel stream, changing the accounting basis shifts a reported efficiency.",
    "ask": "Two units deliver the same useful heat from the same grade of fuel. A quotes 90% efficiency on a 44 MJ/kg lower heating value. B quotes 85% on a 48 MJ/kg higher heating value. Which consumes less fuel per unit of useful heat?",
    "explain": "A delivers 0.90 × 44 = 39.6 MJ/kg and B delivers 0.85 × 48 = 40.8 MJ/kg. At equal service the mass ratio B/A is 39.6/40.8 ≈ 0.971. B needs about 2.9% less fuel despite the smaller quoted percentage."
  },
  {
    "week": "03",
    "book": "moran",
    "section": "7.6.1",
    "page": 249,
    "end": 250,
    "viewer": 263,
    "focus": "Compare heat delivery and work potential when heat passes between two temperature levels. Keep the reference environment fixed.",
    "ask": "In a steady device with no shaft work, 120 kW of heat enters from a reservoir at 600 K and all of it reaches a second reservoir at 360 K. At an environmental temperature of 300 K, what fraction of the incoming exergy survives?",
    "explain": "The source supplies 120(1 − 300/600) = 60 kW of exergy. The useful delivery carries 120(1 − 300/360) = 20 kW, or one third of that input. The disappearance of 40 kW of work potential is consistent with complete conservation of energy."
  },
  {
    "week": "04",
    "book": "white",
    "section": "11.2",
    "page": 765,
    "end": 765,
    "viewer": 786,
    "focus": "Check the inlet term in the rotor balance. Changing the direction of the inlet swirl changes the torque even at a fixed exit condition.",
    "ask": "At each of two steady pump settings, 8 kg/s crosses the impeller from radius 0.05 m to 0.12 m. Absolute tangential velocities at inlet and exit are initially +4 and +10 m/s in the rotation sense. Assume uniform flow at each station and no other torque on the fluid between them. If only the inlet swirl reverses, how does the impeller torque on the fluid change?",
    "explain": "Initially the torque is 8(0.12 × 10 − 0.05 × 4) = 8.0 N·m. Reversing the inlet swirl makes the second term additive, giving 11.2 N·m. The required torque increases by 3.2 N·m."
  },
  {
    "week": "05",
    "book": "moran",
    "section": "9.6.3",
    "page": 324,
    "end": 324,
    "viewer": 338,
    "focus": "Inspect which power is spent inside a gas turbine. A change in compressor efficiency acts on the difference between two large quantities.",
    "ask": "A steady gas turbine develops 480 kJ/kg in expansion. Compression would take 240 kJ/kg isentropically. If compressor efficiency slips from 0.80 to 0.75 with both specified works unchanged and no mechanical losses, by what percentage does net specific output fall?",
    "explain": "Compressor work rises from 240/0.80 = 300 to 240/0.75 = 320 kJ/kg. Net output drops from 180 to 160 kJ/kg. The reduction is 20/180 ≈ 11.1% of the original net output."
  },
  {
    "week": "06",
    "book": "moran",
    "section": "8.4.1",
    "page": 284,
    "end": 285,
    "viewer": 298,
    "focus": "Track which portions of the steam flow reach an open heater from each side. Check whether the target enthalpy is compatible with the available extraction.",
    "ask": "A steady insulated open heater delivers 12 kg/s at 620 kJ/kg. Its only inlets are condensate at 220 kJ/kg and bleed steam at 2820 kJ/kg. Ignoring work, speed and elevation changes, can a bleed valve limited to 1.70 kg/s meet the target?",
    "explain": "Relative to condensate the required enthalpy gain is 12(620 − 220) = 4800 kW. Each kilogram of bleed replaces a kilogram of condensate and supplies 2600 kJ of additional enthalpy. The required 1.85 kg/s exceeds the valve limit."
  },
  {
    "week": "07",
    "book": "moran",
    "section": "9.9.1",
    "page": 339,
    "end": 340,
    "viewer": 353,
    "focus": "Locate supplemental firing on the boundary of a combined plant. Compare the incremental yield with the plant efficiency before the change.",
    "ask": "A combined plant exports 54 MW of electricity on 100 MW of external fuel input. Extra firing adds 8 MW of fuel input on the same basis. Gross electrical output from the steam unit rises 4 MW, while plant auxiliaries draw an extra 0.3 MW. Does overall net efficiency improve if nothing else changes?",
    "explain": "The incremental net yield is (4 − 0.3)/8 = 46.25%, below the original 54%. The new efficiency is 57.7/108 ≈ 53.43%. Net power rises even as efficiency falls."
  },
  {
    "week": "08",
    "book": "moran",
    "section": "8.5.2",
    "page": 293,
    "end": 294,
    "viewer": 307,
    "focus": "Identify the link between delivery temperature and turbine back pressure. A thermal customer can impose a constraint on available power.",
    "ask": "A cogeneration plant has two fixed modes. Steam condenses at 95 °C with 510 kW electric output or at 110 °C with 470 kW. Either mode has enough thermal duty. A process needs water leaving at 91 °C with at least 8 K between condensing steam and outlet water. Which electrical output can the plant deliver while serving the process?",
    "explain": "The steam must condense at 91 + 8 = 99 °C or above. Only the 110 °C setting qualifies, so the plant can supply 470 kW electric. The cooler setting misses the approach even with ample thermal duty."
  },
  {
    "week": "09",
    "book": "moran",
    "section": "10.2.1",
    "page": 372,
    "end": 373,
    "viewer": 386,
    "focus": "Follow the heat rejected by a condenser as the refrigeration load changes. A finite heat sink can cap the cooling output.",
    "ask": "A vapor-compression cycle has specific enthalpies in kJ/kg of 410 entering the adiabatic compressor, 455 leaving it and 275 leaving the condenser. The valve throttles ideally and lines are lossless. With a 36 kW rejection limit, what maximum cooling rate can be sustained at those states?",
    "explain": "Condenser duty is 180 kJ/kg, so the flow can reach 36/180 = 0.20 kg/s. The valve passes the 275 kJ/kg enthalpy through to the evaporator. Cooling is then 0.20(410 − 275) = 27 kW."
  },
  {
    "week": "10",
    "book": "moran",
    "section": "10.6.2",
    "page": 387,
    "end": 388,
    "viewer": 401,
    "focus": "Follow the heat flow at the indoor coil when the circuit reverses. During that interval, which energy changes sign and which meter keeps advancing?",
    "ask": "In one cold hour a heat pump heats indoors at 9 kW for 54 minutes and reverses for 6 minutes, extracting 3 kW from indoors. Electrical draw is 3 kW throughout. What effective heating COP applies for this hour without backup heat?",
    "explain": "Useful heat is 9 × 0.9 − 3 × 0.1 = 7.8 kWh. Electricity use is 3 kWh, giving a heating COP of 2.6. Treating the reversed interval as idle would overstate the delivered heat."
  },
  {
    "week": "11",
    "book": "moran",
    "section": "12.8.3",
    "page": 490,
    "end": 491,
    "viewer": 504,
    "focus": "Keep the dry-air flow separate from the inlet moist-air flow. Reheating changes temperature while the drain records water removal.",
    "ask": "A coil receives 2.04 kg/s of moist air at a humidity ratio of 0.020 kg water per kg dry air. It drains 0.024 kg/s of liquid water. In steady operation with no carryover, leaks or added moisture, what humidity ratio should a sensor after a dry reheater report?",
    "explain": "Dry air enters at 2.04/1.020 = 2.00 kg/s. Vapor flow falls from 0.040 to 0.016 kg/s through the coil and stays there through reheat. The sensor should read 0.008 kg/kg dry air, or 8 g/kg dry air."
  },
  {
    "week": "12",
    "book": "bergman",
    "section": "5.1",
    "page": 281,
    "end": 282,
    "viewer": 307,
    "focus": "Use the lumped cooling curve to distinguish heat remaining in a store from heat usable above a delivery threshold.",
    "ask": "A well-mixed thermal store starts at 80 °C in a 20 °C room. With no charge or delivery it cools exponentially toward the room temperature with a time constant of 10 h. How late can a service requiring at least 50 °C begin if there is no exchanger approach penalty?",
    "explain": "The initial excess of 60 K may decay to 30 K. This takes 10 ln 2 ≈ 6.93 h, so that is the latest start at the threshold. Any finite heat withdrawal then requires additional temperature margin."
  },
  {
    "week": "13",
    "book": "white",
    "section": "11.5",
    "page": 786,
    "end": 787,
    "viewer": 807,
    "focus": "Read the system head as a sum of static and flow-dependent terms. Check whether a cubic pumping estimate respects the static contribution.",
    "ask": "A pump sends water to an open elevated tank. At full flow the required head is 12 m of lift plus 8 m of friction. With quadratic friction and constant efficiency, what fraction of full shaft power is needed at half flow if speed is adjusted to match the system?",
    "explain": "At half flow the friction head is 8/4 = 2 m, leaving 14 m total. Power scales with flow times head, giving 0.5 × 14/20 = 0.35. A cubic estimate of 0.125 would discard the lift."
  },
  {
    "week": "14",
    "book": "moran",
    "section": "7.7.2",
    "page": 254,
    "end": 255,
    "viewer": 268,
    "focus": "Compare the annual cost of additional exchanger area with the energy expense it can avoid. Confirm that the assumed hours belong to the same duty.",
    "ask": "Two district heating designs meet the same service and temperature limits. A larger exchanger adds 4800 dollars per year in fixed cost and saves 30 kW of purchased input during full-load operation only. At 0.08 dollars per kWh, is it justified by 1800 full-load hours per year with all other costs equal?",
    "explain": "The saving rate is 30 × 0.08 = 2.40 dollars per hour. Breaking even requires 2000 such hours. At 1800 hours the larger exchanger costs 480 dollars more per year."
  }
] satisfies ReadingCheck[]
