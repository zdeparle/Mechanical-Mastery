import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "moran",
    "section": "1.2.3",
    "page": 5,
    "end": 5,
    "viewer": 19,
    "focus": "Draw the system boundary twice around a mixer. Label the power meter that belongs on each drawing.",
    "ask": "A motor draws 90 W and turns a shaft delivering 63 W to a sealed liquid bath. For 20 s the motor and bath exchange no heat with one another or outside, and shaft speed is steady. How much energy storage would a balance on the bath alone miss?",
    "explain": "The bath gains 63 × 20 = 1260 J through the shaft. The whole assembly gains 90 × 20 = 1800 J through the wires. The missing 540 J stays in the motor, and the shaft transfer is internal to the larger boundary."
  },
  {
    "week": "02",
    "book": "moran",
    "section": "3.5.2",
    "page": 68,
    "end": 69,
    "viewer": 82,
    "focus": "Trace how a saturation table assigns volume to each phase. Notice which mass multiplies each tabulated volume.",
    "ask": "A sealed 9.0 L receiver holds 2.0 kg of an equilibrium mixture. At its pressure the saturated liquid and vapor occupy 0.0010 and 0.071 m³/kg respectively. Does the receiver contain at least 0.15 kg of vapor before any withdrawal?",
    "explain": "All liquid would occupy 2.0 L. Replacing a kilogram of liquid by vapor adds 70 L, so the extra 7.0 L accounts for 0.10 kg of vapor. Although that vapor fills 7.1 L, its mass falls short."
  },
  {
    "week": "03",
    "book": "moran",
    "section": "3.13.1",
    "page": 92,
    "end": 93,
    "viewer": 106,
    "focus": "Compare the two specific heat integrals for an ideal gas. Look for the constraint that even a temperature-dependent fit must satisfy.",
    "ask": "A property export for one ideal gas gives rises of 112 kJ/kg in enthalpy and 88 kJ/kg in internal energy across 90 K. Its gas constant is 0.300 kJ/(kg·K). Could the pair be consistent simply because the specific heats vary?",
    "explain": "For fixed composition the two heat capacities differ by the same gas constant throughout. The changes must differ by 0.300 × 90 = 27 kJ/kg. The reported gap is 24 kJ/kg, leaving a 3 kJ/kg discrepancy regardless of the fitted curves."
  },
  {
    "week": "04",
    "book": "moran",
    "section": "2.2.3",
    "page": 30,
    "end": 31,
    "viewer": 44,
    "focus": "Follow the force from the piston face through its displacement. Check which variable supplies the increments in the work integral.",
    "ask": "A piston expands by 4.0 L at a uniform face pressure of 160 kPa absolute. A clamp holds it briefly at 220 kPa before it retracts through 4.0 L at 120 kPa. All other pressure changes occur at fixed volume. What net boundary work does the gas deliver?",
    "explain": "The clamp takes force but undergoes no displacement. The outward stroke delivers 640 J and the return costs 480 J, leaving 160 J. Taking an average over time would make the result depend on the length of the pause."
  },
  {
    "week": "05",
    "book": "moran",
    "section": "3.15",
    "page": 100,
    "end": 101,
    "viewer": 114,
    "focus": "The special exponent in the polytropic work formula has its own integral. Use a process record to check whether that branch could apply.",
    "ask": "A closed gas undergoes a quasistatic polytropic compression. Absolute pressure times volume rises from 24 to 28 kJ as the piston delivers 12 kJ to the gas. Which exponent fits this work record?",
    "explain": "An exponent of one would keep the pressure-volume product fixed. Work by the gas is −12 kJ, so −12 = (28 − 24) ÷ (1 − n) gives n = 4/3. The product rises during compression, consistent with an exponent above one."
  },
  {
    "week": "06",
    "book": "moran",
    "section": "4.4.3",
    "page": 114,
    "end": 114,
    "viewer": 128,
    "focus": "Follow a stream across one control surface. Locate each contribution from the fluid state and from its motion.",
    "ask": "A uniform inlet carries 98.32 kW at 0.20 kg/s and 80 m/s. On the same energy datum, specific internal energy is 396 kJ/kg and elevation is zero. Specific volume is 0.330 m³/kg. A pressure channel records 180 kPa with local atmosphere at 100 kPa. Does this balance require a gauge or absolute reading?",
    "explain": "The stream carries 491.6 kJ/kg, including 80²/2000 = 3.2 kJ/kg of kinetic energy. Subtracting this and the internal energy leaves 92.4 kJ/kg of flow work. Dividing by 0.330 m³/kg gives 280 kPa absolute. The recorded 180 kPa must be gauge pressure."
  },
  {
    "week": "07",
    "book": "moran",
    "section": "4.6.1",
    "page": 118,
    "end": 118,
    "viewer": 132,
    "focus": "Identify the terms removed from a nozzle balance before the insulation assumption is made. Keep the speed units separate from the property table units.",
    "ask": "A steady nozzle accelerates gas from 20 to 220 m/s while its enthalpy falls by 26 kJ/kg. Treat readings as exact, with no shaft work or elevation change. Is the insulated model consistent with these data?",
    "explain": "The kinetic energy gain is (220² − 20²) ÷ 2 = 24,000 J/kg. Enthalpy falls by 2 kJ/kg more than this gain. The balance requires heat rejection of 2 kJ/kg, so the insulation assumption fails."
  },
  {
    "week": "08",
    "book": "moran",
    "section": "4.9.1",
    "page": 127,
    "end": 127,
    "viewer": 141,
    "focus": "Draw one boundary around two exchangers in series and another around just the first. Which stream temperatures enter each balance?",
    "ask": "A coolant at 20 °C passes steadily through two heat exchangers in series. A adds 4 kW and B adds 8 kW. The coolant flows at 0.20 kg/s with constant specific heat 4.0 kJ/(kg·K). Ignore other energy transfers and pressure, speed and elevation changes. Can readings at the inlet and final outlet alone identify which exchanger comes first?",
    "explain": "The coolant carries 0.20 × 4.0 = 0.80 kW per kelvin of rise. Either order gives 20 + 12/0.80 = 35 °C at the outlet. A probe between the exchangers would read 25 °C with A first and 30 °C with B first."
  },
  {
    "week": "09",
    "book": "moran",
    "section": "5.9.2",
    "page": 168,
    "end": 169,
    "viewer": 182,
    "focus": "Follow the reversible refrigerator limit as the cold temperature changes. Keep work and cooling duty separate when several loads share a supply.",
    "ask": "Two independent cyclic refrigerators reject to the same 300 K reservoir. One must remove 6 kW at 250 K and the other 12 kW at 270 K. Could a 2.50 kW drive run both, even with perfect power distribution?",
    "explain": "Their reversible cooling coefficients are 250 ÷ 50 = 5 and 270 ÷ 30 = 9. The least combined input is 6/5 + 12/9 ≈ 2.53 kW. Even this lower bound exceeds the available power."
  },
  {
    "week": "10",
    "book": "moran",
    "section": "6.7.1",
    "page": 191,
    "end": 191,
    "viewer": 205,
    "focus": "Separate the entropy carried through a boundary from entropy generated inside it. Follow both terms around one complete cycle.",
    "ask": "A closed cyclic machine receives 180 J through a boundary at 450 K and rejects 120 J at 300 K. It delivers 60 J of work and has no other transfers. If these values are exact, can the cycle include internal frictional dissipation?",
    "explain": "The energy balance closes. Entropy transfer is 180/450 − 120/300 = 0 J/K, and the system returns to its initial entropy. Internal generation must vanish, which rules out frictional dissipation inside this boundary."
  },
  {
    "week": "11",
    "book": "moran",
    "section": "6.12.1",
    "page": 212,
    "end": 213,
    "viewer": 226,
    "focus": "Identify the two quantities held fixed when defining ideal turbine work. Then distinguish the efficiency ratio from the output of the whole stream.",
    "ask": "Two steady adiabatic turbines receive the same vapor state and discharge at the same pressure. Turbine A takes 14 kg/s at isentropic efficiency 0.72 and B takes 11 kg/s at 0.90. Ignore speed and elevation changes. Which delivers more shaft power?",
    "explain": "Both have the same positive ideal enthalpy drop per kilogram. Multiplying that drop by the efficiency and mass flow gives factors of 10.08 kg/s for A and 9.90 kg/s for B. A delivers about 1.8% more power despite its lower efficiency."
  },
  {
    "week": "12",
    "book": "moran",
    "section": "9.6.3",
    "page": 324,
    "end": 325,
    "viewer": 338,
    "focus": "Check where each isentropic efficiency appears in a Brayton shaft balance. A proposed upgrade changes one component at a time.",
    "ask": "At fixed inlet states and pressure ratios, an adiabatic compressor ideally requires 180 kJ/kg and a turbine ideally delivers 360 kJ/kg. Which upgrade adds more net work per kilogram, raising compressor efficiency from 0.75 to 0.80 or turbine efficiency from 0.85 to 0.89?",
    "explain": "Actual compressor work falls from 180/0.75 to 180/0.80, saving 15 kJ/kg. The turbine gain is 360 × 0.04 = 14.4 kJ/kg. The compressor change wins by 0.6 kJ/kg with the ideal reference states held fixed."
  },
  {
    "week": "13",
    "book": "moran",
    "section": "10.2.3",
    "page": 375,
    "end": 375,
    "viewer": 389,
    "focus": "Keep the two refrigerant temperatures distinct from the temperatures of the spaces they serve. Each heat exchanger requires a finite temperature difference.",
    "ask": "A cooler serves a 275 K space and rejects heat to a 300 K sink. Its refrigerant evaporates at 260 K and condenses at 310 K. One redesign raises the evaporating temperature by 5 K. Another lowers the condensing temperature by 5 K. Both achieve the same fraction of the reversible cooling coefficient, the evaporating temperature in kelvin divided by the temperature lift. Which uses less work at fixed cooling duty?",
    "explain": "Each lift drops to 45 K. Raising the evaporating temperature gives a reversible coefficient of 265/45, against 260/45 for the condenser change. The first design has the larger coefficient and therefore draws less work under the common performance assumption."
  },
  {
    "week": "14",
    "book": "moran",
    "section": "8.5.2",
    "page": 293,
    "end": 293,
    "viewer": 307,
    "focus": "Identify the two useful products of cogeneration. Compare alternatives only after matching both customer demands.",
    "ask": "A plant consumes 540 kW of fuel energy to deliver 190 kW of electricity and 220 kW of useful heat simultaneously. Separate supplies would deliver electricity at 40% efficiency and heat at 88%, on the same fuel basis. How much fuel power does the integrated plant save?",
    "explain": "Separate delivery requires 190/0.40 = 475 kW and 220/0.88 = 250 kW. The combined demand is 725 kW, giving a saving of 185 kW. The comparison depends on a real customer for the heat at the required temperature."
  }
] satisfies ReadingCheck[]
