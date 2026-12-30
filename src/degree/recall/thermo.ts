import figures01 from '../figures/returns/thermo/01'
import figures04 from '../figures/returns/thermo/04'
import figures08 from '../figures/returns/thermo/08'
import figures09 from '../figures/returns/thermo/09'
import figures12 from '../figures/returns/thermo/12'
import figures13 from '../figures/returns/thermo/13'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:1, objective:"Separate a changing pressure reference from a change in the gas state.",
    checks:[
      decide("A rigid sealed capsule contains a fixed amount of ideal gas. A gauge reads internal pressure minus room pressure. During a test the gauge reading rises by 4 kPa while room pressure falls by 7 kPa. How does the gas temperature differ between equilibria?", [
          ["It falls.", "The fall in room pressure exceeds the gain on the gauge. Absolute gas pressure decreases."],
          ["It stays fixed.", "The two changes would need to cancel to keep absolute pressure fixed."],
          ["It rises.", "A rising difference alone cannot establish a rising internal pressure when the reference falls."],
        ], 0, "Express internal pressure as the sum of the gauge reading and its reference before comparing gas states.", [
          text("Absolute pressure changes by +4 − 7 = −3 kPa. A negative change does not mean the final absolute pressure is negative."),
          text("The gas amount and volume are fixed. Absolute temperature changes in the same direction as absolute pressure, so the gas cools."),
        ],
        "For instance, a 20 kPa gauge reading in a 100 kPa room gives 120 kPa absolute. The new readings give 24 + 93 = 117 kPa absolute."),
      numerical("An instrument reads −18 kPa relative to a surrounding chamber. A second instrument says the chamber is +26 kPa relative to local air at 96 kPa absolute. What is the absolute pressure at the first instrument’s process port?",
        "Absolute pressure", "kPa", 104, .01,
        "Trace the pressure references from local air to the chamber and then to the port.", [
          text("The chamber is at 96 + 26 = 122 kPa absolute. The process pressure is 18 kPa lower."),
          text("The process port is at 122 − 18 = 104 kPa absolute."),
        ], "Its pressure is 8 kPa above local air even though the chamber-referenced instrument reads negative.",
        [[78, "This treats the first instrument as referenced to local air. Its reference is the pressurized chamber."]]),
    ]
  },
  {
    week:"02", anchor:1, objective:"Distinguish vapor mass fraction from vapor volume fraction in a saturated mixture.",
    checks:[
      numerical("A two-phase vessel contains liquid and vapor in equilibrium. The vapor occupies half the total volume. Saturated specific volumes are 0.002 m³/kg for liquid and 0.198 m³/kg for vapor. What is the vapor mass percentage?",
        "Vapor mass fraction", "%", 1, .001,
        "Take equal volumes of the phases and divide each by its own specific volume.", [
          text("For each 0.198 m³ of phase volume, vapor mass is 1 kg and liquid mass is 99 kg."),
          text("Vapor therefore supplies 1 kg out of 100 kg, or 1% of total mass."),
        ], "The mixture occupies 0.396/100 = 0.00396 m³/kg. That is nearly twice the liquid value but only 1% of the way from saturated liquid to saturated vapor on a specific-volume scale.",
        [[50, "This is the vapor volume percentage. The much denser liquid accounts for most of the mass."]]),
      decide("A saturated liquid–vapor mixture has quality 0.20. Vapor specific volume is 100 times liquid specific volume. Which phase occupies more space?", [
          ["Liquid because its mass fraction is larger","The smaller liquid specific volume offsets its larger mass."],
          ["Vapor because its volume is 25 times the liquid volume","The vapor-to-liquid mass ratio is one quarter and the specific-volume ratio is 100."],
          ["They occupy equal volumes because the phases are in equilibrium.","Equilibrium fixes common temperature and pressure without requiring equal amounts."],
        ], 1, "Express each phase volume as mass times specific volume.", [
          text("Per kilogram of mixture there are 0.2 kg of vapor and 0.8 kg of liquid."),
          text("The volume ratio is (0.2/0.8) × 100 = 25. Vapor occupies most of the vessel."),
        ], "For equal volumes the quality would have to fall to 1/101."),
    ]
  },
  {
    week:"03", anchor:4, objective:"Use temperature-dependent specific heat to evaluate an ideal gas property change.",
    checks:[
      decide("Two equal masses of the same fixed-composition ideal gas warm by 50 K. Sample A goes from 300 to 350 K at constant pressure. Sample B goes from 400 to 450 K at constant volume. The constant-volume specific heat is positive and increases strictly across this range. Which sample gains more internal energy?", [
          ["A, because it expands while warming.", "Expansion can change the required heat transfer. Ideal-gas internal energy is a function of temperature."],
          ["Both gain the same amount.", "Equal temperature spans would suffice for a constant specific heat. Here the two mean specific heats differ."],
          ["B, because its temperature interval lies higher.", "The constant-volume specific heat is larger at every corresponding temperature in B’s interval."],
        ], 2, "Which property do you integrate to obtain a change of ideal-gas internal energy, even on a constant-pressure path?", [
          text("For each sample, integrate the constant-volume specific heat over its own temperature interval and multiply by mass. The pressure constraint affects work and heat separately."),
          text("Each increment in B is 100 K higher than the corresponding increment in A. Its heat capacity is larger, so the integral and the gain are larger."),
        ],
        "If that heat capacity were constant instead, the two gains would coincide despite the different mechanical constraints."),
      numerical("One kilogram of fixed-composition ideal gas starts at 300 K in a rigid vessel. Its specific heat at constant volume is 0.50 + 0.001T in kJ/(kg·K) for 300–500 K, with T in kelvin. It gains 85 kJ of internal energy. Find the final temperature within this interval.",
        "Final temperature", "K", 400, .02,
        "Integrate the rising heat capacity and choose the temperature root inside the given interval.", [
          text("With θ the numerical rise in kelvins, the heat capacity starts at 0.80 and rises by 0.001 per kelvin. The energy change requires 0.80θ + 0.0005θ² = 85."),
          text("The positive root is θ = 100 K. Adding the initial temperature gives 400 K."),
        ], "The mean heat capacity between the endpoints is 0.85 kJ/(kg·K). Over 100 K for one kilogram it gives the required 85 kJ.",
        [[406.25, "This freezes the heat capacity at its initial value. A rising heat capacity requires a smaller temperature change for the same energy increase."]]),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:2, objective:"Apply one signed closed-system energy balance when heat and several forms of work cross the boundary.",
    checks:[
      numerical("A stationary sealed cylinder loses 5 kJ as heat during compression. A piston does 12 kJ of work on the contents and an internal paddle receives 4 kJ of shaft work from outside. Ignore kinetic and potential changes. What is the signed internal-energy change of the contents including the paddle?",
        "Internal-energy change", "kJ", 11, .005,
        "Label each crossing as into or out of the chosen system.", [
          text("Compression and shaft input both add energy, 12 + 4 = 16 kJ. Heat loss removes 5 kJ."),
          text("The net gain is +11 kJ. Equivalently Q = −5 kJ and net work by the system is −16 kJ."),
        ], "A stationary sealed system stores that net gain as internal energy under the stated assumptions.",
        [[3, "This subtracts the shaft work as an output. The paddle is driven by work entering this system."]]),
      decide("A rigid insulated sealed vessel contains a motor and fluid, both initially at rest. Electrical leads supply 18 kJ from outside. The motor stirs the fluid and stops. Ignore elevation changes and assume no other transfers or final bulk motion. What is the change in total internal energy inside the vessel?", [
          ["It rises by 18 kJ.","The external crossing is electrical work. Motor-to-fluid transfer lies inside the boundary."],
          ["It rises by 36 kJ.","Counting both the electrical input and the paddle drive counts the same input twice."],
          ["It stays fixed because the vessel is rigid and insulated.","Those conditions remove volume work and heat transfer, leaving electrical work possible."],
        ], 0, "Draw one boundary that contains both the motor and fluid.", [
          text("Only the electrical leads carry energy through that boundary. A fixed wall has no volume work and insulation removes heat transfer."),
          text("At the final stationary state all 18 kJ of net input appears as increased total internal energy."),
        ], "A boundary around just the fluid would need different accounting for work and motor heating."),
    ]
  },
  {
    week:"05", anchor:2, objective:"Integrate boundary pressure over a specified path and distinguish work from endpoint state changes.",
    checks:[
      decide("A gas in a closed piston expands from V₁ to a larger V₂ along either of two quasistatic paths between identical endpoint states. Path A has higher boundary pressure than B at every interior volume. Volume increases monotonically. Which path has greater signed work by the gas?", [
          ["Both give the same work because endpoints agree.","The energy stored at each state is fixed. The integral of boundary pressure can still differ."],
          ["Path A","The integral of the positive pressure difference over increasing volume is positive."],
          ["Path B","At every matching incremental expansion, B delivers less work."],
        ], 1, "Compare work in small common volume increments.", [
          text("Subtract the two boundary pressures at each volume and integrate.", String.raw`W_A-W_B=\int_{V_1}^{V_2}(p_A-p_B)\,dV`),
          text("That difference is positive except at the endpoints, so A does greater work. At equal energy change A also needs greater net heat if no other work occurs."),
        ], "Reversing both paths would reverse the work signs and the signed ordering."),
      numerical("A quasistatic closed gas compression follows pV² = constant from 0.20 to 0.10 m³. The initial absolute pressure is 120 kPa. Find signed boundary work by the gas, positive for expansion.",
        "Work by gas", "kJ", -24, .005,
        "Find the constant multiplying the inverse square of volume.", [
          text("The path constant is 120 × 0.20² = 4.8 in consistent kPa and cubic-meter units. Integrate the actual pressure law.", String.raw`W=\int_{0.20}^{0.10}4.8V^{-2}\,dV=\left[-\frac{4.8}{V}\right]_{0.20}^{0.10}`),
          text("The upper evaluation is −48 and the initial value is −24. Their difference gives −24 kJ."),
        ], "Pressure rises from 120 to 480 kPa. The work magnitude lies between 12 and 48 kJ for the 0.10 m³ compression.",
        [[-30, "A straight chord between endpoint pressures gives this trapezoid estimate. The inverse-square path curves below that chord."]]),
    ]
  },
  {
    week:"06", anchor:3, objective:"Account for flow work when mass carries energy into a rigid receiver.",
    checks:[
      numerical("An insulated rigid vessel receives 2.0 kg through one port. Inlet specific internal energy is 220 kJ/kg and inlet pv is 85 kJ/kg. No mass leaves and no shaft work or significant kinetic or potential changes occur. By how much does the total internal energy in the vessel rise?",
        "Energy rise", "kJ", 610, .05,
        "What energy per kilogram crosses the flow boundary?", [
          text("The stream carries internal energy plus the work of pushing fluid across the inlet, giving h = 220 + 85 = 305 kJ/kg."),
          text("Two kilograms deliver 610 kJ. A rigid tank has no moving-wall work, but its incoming stream still carries flow work."),
        ], "The 170 kJ difference from simply counting incoming internal energy is twice the inlet pv term.",
        [[440, "This counts the internal energy in the incoming mass but leaves out the inlet flow work."]]),
      decide("A rigid insulated receiver initially holds 2 kg of stationary gas with specific internal energy 280 kJ/kg. It admits 1 kg of the same gas with specific enthalpy 220 kJ/kg on the same energy reference. Nothing leaves. After filling the gas settles. Neglect wall storage, inlet kinetic energy, elevation and all work except flow work. How do total and mean specific internal energy change?", [
          ["Total energy rises and the mean per kilogram rises.", "The arriving stream adds energy, but it adds less per kilogram than the initial stored amount per kilogram."],
          ["Total energy falls and the mean per kilogram falls.", "The admitted mass brings a positive amount of energy on the stated reference."],
          ["Total energy rises and the mean per kilogram falls.", "There is more stored energy shared among more kilograms, at a lower energy per kilogram."],
        ], 2, "Compare the amount crossing the inlet with the inventory before dividing by final mass.", [
          text("The initial gas stores 2 × 280 = 560 kJ. The inlet enthalpy accounts for flow work, so the incoming kilogram delivers 220 kJ."),
          text("The new total is 780 kJ. Across the final 3 kg, the mean internal energy is 260 kJ/kg, below its original 280 kJ/kg."),
        ],
        "The final mean falls between 220 and 280 kJ/kg. If the tank had started empty it would equal the incoming specific enthalpy."),
    ]
  },
  {
    week:"07", anchor:2, objective:"Trade enthalpy against kinetic energy through an adiabatic flow passage.",
    checks:[
      decide("An insulated steady diffuser slows a single stream. There is no shaft work and elevation is unchanged. What must happen to the stream’s specific enthalpy?", [
          ["It increases by the decrease in kinetic energy per mass.","Specific enthalpy plus speed squared over two is constant here."],
          ["It stays constant because there is no heat transfer.","A change of speed moves energy between two terms in the balance."],
          ["It decreases as the velocity falls.","That would lower the sum of kinetic energy and enthalpy with no energy leaving."],
        ], 0, "Which combination of two energy terms stays fixed through this passage?", [
          text("Under the stated conditions the inlet and outlet values of h + v²/2 match in consistent units."),
          text("The kinetic term drops. The enthalpy must rise by that same amount even if the flow is irreversible."),
        ], "A statement about pressure recovery would need additional property and loss information."),
      numerical("A steady insulated nozzle has no shaft or elevation change. Its inlet speed is 60 m/s and exit speed is 260 m/s. If inlet enthalpy is 410 kJ/kg, find exit enthalpy.",
        "Exit enthalpy", "kJ/kg", 378, .005,
        "Convert the change in speed squared to kilojoules per kilogram.", [
          text("The gain in specific kinetic energy is (260² − 60²)/2000 = 32 kJ/kg."),
          text("Subtract from the inlet enthalpy to obtain 410 − 32 = 378 kJ/kg."),
        ], "The inlet and outlet stagnation enthalpies both equal 411.8 kJ/kg.",
        [[376.2, "Subtracting the full outlet kinetic energy overlooks the inlet’s 1.8 kJ/kg of kinetic energy."]]),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:1, objective:"Use enthalpy flow to infer a mixing ratio and check the resulting temperature bounds.",
    checks:[
      numerical("A steady insulated mixer receives the same liquid at 25 °C and 70 °C. The cooler stream enters at 0.55 kg/s. A shaft supplies 6 kW to the liquid. One stream leaves at 40 °C. Use constant specific heat 4.0 kJ/(kg·K), equal pressures and no phase change. Ignore kinetic and potential effects. What hot inlet mass flow is required?",
        "Hot flow", "kg/s", 0.225, 0.0005,
        "Find how much power the cooler stream needs to reach the outlet temperature. Which inputs supply it?", [
          text("The cooler liquid gains 0.55 × 4.0 × (40 − 25) = 33 kW. The shaft supplies 6 kW, leaving 27 kW for the hot stream to deliver."),
          text("Each hot kilogram loses 4.0 × (70 − 40) = 120 kJ. The required hot flow is 27/120 = 0.225 kg/s."),
        ],
        "Using enthalpies relative to 25 °C, the outlet carries 0.775 × 4 × 15 = 46.5 kW. The incoming hot stream carries 40.5 kW, exactly 6 kW less.",
        [[0.275, "Without shaft input the hot stream would supply all 33 kW. The incoming shaft power reduces the needed hot flow."]]),
      decide("Two vapor streams at a common pressure mix steadily with no heat, work, kinetic or elevation effects. Their inlet enthalpies are 280 and 400 kJ/kg. A report gives the outlet as 420 kJ/kg. What follows if there is one outlet and both inlet flows are positive?", [
          ["It is possible if the 400 kJ/kg stream dominates.","That stream can pull the mixture toward 400 but cannot raise it beyond 400."],
          ["The report conflicts with the stated balance.","A mass-weighted mean of the two inlet values must lie between them."],
          ["It is possible if the mixing is irreversible.","Irreversibility allows entropy generation without creating total energy."],
        ], 1, "Use the steady mass balance to replace the outlet flow by the sum of inlet flows.", [
          text("The outlet enthalpy is the sum of inlet enthalpy flows divided by total mass flow."),
          text("Positive mass fractions make it a weighted mean. A value of 420 kJ/kg requires an unaccounted input or inconsistent data."),
        ], "Even taking the lower-enthalpy flow toward zero only approaches 400 kJ/kg."),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:3, objective:"Distinguish the heating and cooling duties of a cycle and compare them with the correct reversible bound.",
    checks:[
      decide("A cyclic heat pump exchanges heat only with reservoirs at 280 and 320 K. It delivers 7 kW to the warm side using 1 kW of work. What does the reversible limit say?", [
          ["Impossible because delivered heat exceeds work input.","A heat pump also transfers energy from the cooler reservoir."],
          ["Exactly reversible because the cooling coefficient limit is 7.","The stated output is heat supplied to the warm side. The actual cooling duty is 6 kW."],
          ["Below the reversible heating limit and consistent with these balances.","The heating coefficient is 7 while its reversible ceiling is 8."],
        ], 2, "Separate the heating coefficient from the refrigeration coefficient.", [
          text("The warm-side delivery divided by work is 7. The reversible limit is 320/(320 − 280) = 8."),
          text("The cycle takes 6 kW from the cold reservoir, so its cooling coefficient is 6, also below its ceiling of 7."),
        ], "The two coefficients for the same cycle must differ by exactly one."),
      {...numerical("A reversible cyclic refrigerator exchanges heat with only two reservoirs. It removes 9 kW from a 270 K reservoir and rejects heat to a 315 K reservoir. Find the required work input rate.",
        "Input power", "kW", 1.5, 0,
        "Use the cold-side duty as the numerator of the refrigeration coefficient.", [
          text("The reversible cooling coefficient is 270/(315 − 270) = 6."),
          text("Divide the 9 kW cooling duty by 6 to obtain 1.50 kW of input power."),
        ],
        "The warm side receives 10.5 kW. The ratios 9/270 and 10.5/315 match, as reversibility requires.",
        [[1.2857142857142858, "The heating coefficient is seven. The given 9 kW is heat removed from the cold reservoir."]]),context:"specified limit",
        limitFeedback:{
          below:"At this input the heat rejected to the warm side would carry away less entropy than the cooling load draws from the cold side. Recheck both absolute temperatures.",
          above:"This input would produce positive total reservoir entropy change. The specified reversible cycle requires equality of the two entropy transfer magnitudes.",
        }},
    ]
  },
  {
    week:"10", anchor:3, objective:"Use signed entropy transfer and system entropy change to infer irreversibility.",
    checks:[
      numerical("A closed system receives 30 kJ of heat through a boundary held at 400 K. Its entropy increases by 105 J/K. There are no other heat transfers. Find the entropy generated inside the system.",
        "Entropy generated", "J/K", 30, .005,
        "Separate entropy carried through the boundary from entropy produced within it.", [
          text("Heat supplies 30,000/400 = 75 J/K of entropy to the system."),
          text("The entropy balance gives internal generation 105 − 75 = 30 J/K."),
        ], "Generation is positive. A reversible path with the same boundary heat would have supplied only 75 J/K.",
        [[75, "This is entropy transported by the heat. The measured system change also includes internal generation."]]),
      decide("A closed body loses 50 J/K of entropy while transferring 18 kJ of heat outward through a boundary at 300 K. No other entropy crosses. What does the balance imply?", [
          ["The process generates 10 J/K internally.","Losing 60 J/K through heat while storing 50 J/K less leaves 10 J/K generated."],
          ["It violates the second law because the body’s entropy falls.","A closed body can export entropy through heat transfer."],
          ["The process generates 110 J/K internally.","The body’s entropy change and exported entropy enter with different signs."],
        ], 0, "Write entropy entering with heat as a signed quantity.", [
          text("The outward transfer corresponds to −18,000/300 = −60 J/K entering the system."),
          text("The signed change is −50 J/K. Subtracting the transfer gives positive generation of 10 J/K."),
        ], "Adding the body’s −50 J/K to the receiving boundary’s +60 J/K gives the same net increase."),
    ]
  },
  {
    week:"11", anchor:2, objective:"Apply the correct isentropic efficiency ratio for a machine that consumes work.",
    checks:[
      decide("A real compressor and its reversible reference both operate steadily and adiabatically from the same inlet state to the same higher outlet pressure. Both have negligible velocity and height changes. Actual isentropic efficiency is 0.80. Compare the actual work input per kilogram with the reference value.", [
          ["It is 80% of the reference.","That reversal would suggest a smaller input than the minimum reversible requirement."],
          ["It is 125% of the reference.","The compressor ratio is ideal input divided by actual input."],
          ["It is 120% of the reference.","The 20% difference uses the larger actual input as its reference."],
        ], 1, "Write the efficiency using positive work-input magnitudes.", [
          text("An efficiency of 0.80 means the ideal input is 0.80 times the actual input."),
          text("Solve for actual input by dividing the ideal by 0.80. The result is 1.25 times the ideal input."),
        ], "An ideal input of 80 kJ/kg would therefore correspond to 100 kJ/kg actual input."),
      numerical("An adiabatic compressor takes 45 kW at its shaft during steady operation with a mass flow of 0.50 kg/s. Inlet enthalpy is 305 kJ/kg. At this pressure ratio its isentropic efficiency is 0.80. Neglect changes of kinetic and potential energy. Find the outlet specific enthalpy of the isentropic reference compressor.",
        "Reference outlet enthalpy", "kJ/kg", 377, 0.005,
        "Convert shaft power to actual work per kilogram. Which compressor consumes less work at the same pressure ratio?", [
          text("The actual compressor requires 45/0.50 = 90 kJ/kg. The actual enthalpy rise equals this work input."),
          text("The efficiency is reference work divided by actual work. The isentropic rise is 0.80 × 90 = 72 kJ/kg."),
          text("Both compressors start at 305 kJ/kg. The reference therefore exits at 305 + 72 = 377 kJ/kg."),
        ],
        "The actual outlet is at 395 kJ/kg. The extra 18 kJ/kg accounts for 9 kW of shaft power at this flow.",
        [[395, "This would be the actual outlet. Apply the efficiency to the enthalpy rise before adding it to the inlet value."]]),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:4, objective:"Subtract compressor demand from turbine output before calculating a gas cycle’s net performance.",
    checks:[
      numerical("A steady ideal-gas cycle with the same mass flow throughout has temperatures of 300 K before compression, 540 K after compression, 1200 K before expansion and 760 K after expansion. Use constant cₚ = 1.00 kJ/(kg·K), adiabatic machines and no other shaft loads. Neglect mechanical losses and changes in kinetic or potential energy. Find net shaft work output per kilogram.",
        "Net work output", "kJ/kg", 200, .05,
        "Calculate the turbine drop and compressor rise separately.", [
          text("The turbine delivers 1.00(1200 − 760) = 440 kJ/kg. The compressor uses 1.00(540 − 300) = 240 kJ/kg."),
          text("The net output is 440 − 240 = 200 kJ/kg."),
        ], "The heating step supplies 660 kJ/kg and the cooler rejects 460 kJ/kg. Their difference also gives 200 kJ/kg.",
        [[440, "This is the turbine output before paying the compressor demand."]]),
      decide("An idealized gas turbine has a measured gross shaft output of 900 kW and drives its own 570 kW compressor. A proposal increases turbine output by 60 kW and compressor demand by 80 kW. Ignore other loads. How does export change?", [
          ["It falls by 20 kW.","The extra compressor demand exceeds the extra turbine delivery."],
          ["It rises by 60 kW.","The compressor draws from the same shaft power budget."],
          ["It rises by 140 kW.","Compressor power enters as an internal demand, opposite to turbine delivery."],
        ], 0, "Compare the difference of two shaft powers in each configuration.", [
          text("Current export is 900 − 570 = 330 kW. Proposed export is 960 − 650 = 310 kW."),
          text("The shaft sends 20 kW less to external users. More gross output need not increase net output."),
        ], "Without the heat-input rates this comparison cannot establish the change in cycle efficiency."),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:2, objective:"Trace a refrigerant through throttling and the evaporator before computing refrigeration performance.",
    checks:[
      decide("In an idealized steady vapor-compression loop, liquid leaves the condenser at 240 kJ/kg and crosses an insulated expansion valve with no shaft work or appreciable speed or elevation change. What enthalpy should be used at the evaporator inlet?", [
          ["The saturated-liquid enthalpy at the lower pressure","The valve exit may be a mixture. Specifying its pressure alone does not establish saturated liquid."],
          ["The compressor-inlet enthalpy","The evaporator still adds energy between its inlet and the compressor inlet."],
          ["The condenser outlet value of 240 kJ/kg","An adiabatic throttle with no work and negligible kinetic and potential changes preserves enthalpy."],
        ], 2, "Isolate just the valve as a steady-flow component and neglect elevation changes.", [
          text("Inlet and outlet enthalpies match by the steady-flow balance. Pressure can fall and some liquid can vaporize."),
          text("The evaporator inlet is therefore at 240 kJ/kg. Additional property data would locate its phase region."),
        ], "The unchanged enthalpy across the throttle leaves the evaporator duty as the subsequent enthalpy rise."),
      numerical("In a steady refrigerator the adiabatic compressor receives refrigerant at 398 kJ/kg and discharges it at 448 kJ/kg. Liquid at 258 kJ/kg leaves the condenser and throttles at constant enthalpy into the evaporator. After the evaporator, the suction line absorbs 12 kJ/kg from outside the cooled space. Neglect speed and elevation effects. Find the cooling coefficient of performance for the space alone, using compressor shaft work as input.",
        "Cooling coefficient", "", 2.56, 0.001,
        "Work back from the compressor inlet to the evaporator outlet. Where does the suction line get its heat?", [
          text("The suction line adds 12 kJ/kg after the refrigerant leaves the space. At the evaporator outlet the enthalpy is 398 − 12 = 386 kJ/kg."),
          text("The evaporator receives refrigerant at 258 kJ/kg. Useful cooling is 386 − 258 = 128 kJ/kg. Shaft input is 448 − 398 = 50 kJ/kg."),
          text("The useful cooling per unit shaft work is 128/50 = 2.56."),
        ],
        "The condenser rejects 448 − 258 = 190 kJ/kg. Useful cooling, line pickup and shaft input sum to 128 + 12 + 50 = 190 kJ/kg.",
        [[2.8, "This credits all heat up to the compressor inlet. The line absorbs part of that heat outside the space being cooled."]]),
    ]
  },
  {
    week:"14", anchor:4, objective:"Distinguish usable cogeneration heat from recoverable heat when measuring plant utilization.",
    checks:[
      numerical("A plant operates for 3 h with 1000 kW heat input, 280 kW net electricity export and 420 kW of useful process heat. For 1 h at light load it receives 400 kW of heat and exports 100 kW of electricity. All recoverable heat in that hour is dumped. Ignore transitions. What percentage of the full four-hour heat input is delivered as useful energy?",
        "Overall utilization", "%", 64.70588235294117, 0.005,
        "Accumulate useful output and heat input in the same energy units before taking their ratio.", [
          text("Useful delivery totals 3 × (280 + 420) + 1 × 100 = 2200 kWh. The unused heat in the last hour earns no credit."),
          text("The heat supplied totals 3 × 1000 + 400 = 3400 kWh. The useful fraction is 2200/3400 ≈ 0.6471, or 64.71%."),
        ],
        "The two operating fractions are 70% and 25%. The result lies closer to 70% because 3000 of the 3400 kWh arrived during the first period.",
        [[58.75, "Weighting the two percentages by hours gives this value. The heat input per hour changes, so the denominator must also change."]]),
      decide("A plant’s heat recovery unit sends 600 kW across a site boundary. The process uses 420 kW and dumps the remaining heat to air. A new customer could absorb 100 kW of that waste without changing fuel input or electricity export. How would current useful-energy credit change when the new customer connects?", [
          ["No change because the same heat crosses the site boundary","That boundary reading counts energy that is currently dumped without serving a load."],
          ["Useful delivery would rise by 100 kW","The additional customer uses part of the current 180 kW rejection."],
          ["Useful delivery would rise by 180 kW","Only 100 kW of the unused stream is assigned a new use."],
        ], 1, "Which heat flow serves a stated customer demand in each case?", [
          text("Only 420 kW serves the existing process. Recovery equipment capacity and total transfer alone do not establish useful delivery."),
          text("The new demand brings useful heat to 520 kW. Electricity is unchanged, so combined useful delivery rises by 100 kW."),
        ], "The balance still closes. Useful heat of 520 kW and 80 kW rejected add to 600 kW."),
    ]
  },
] satisfies RecallPair[]
