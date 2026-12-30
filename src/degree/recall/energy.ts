import figures03 from '../figures/returns/energy/03'
import figures05 from '../figures/returns/energy/05'
import figures06 from '../figures/returns/energy/06'
import figures07 from '../figures/returns/energy/07'
import figures09 from '../figures/returns/energy/09'
import figures11 from '../figures/returns/energy/11'
import figures14 from '../figures/returns/energy/14'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:4, objective:"Retain the order of demand blocks when testing whether a source and finite inventory can meet a load.",
    checks:[
      {...numerical("A constant 30 kW supply serves four consecutive one-hour loads of 50, 10, 50 and 10 kW. A lossless store can charge or discharge without a rate limit and can hold 40 kW·h. No other supply is available. What minimum initial stored energy avoids any unmet demand?",
        "Starting inventory", "kW·h", 20, 0,
        "Track the largest cumulative shortfall from the beginning of the record.", [
          text("The hourly deficits relative to supply are +20, −20, +20 and −20 kW·h. Their cumulative totals are 20, 0, 20 and 0 kW·h."),
          text("The largest cumulative draw is 20 kW·h. With that initial inventory the store moves through 0, 20, 0 and 20 kW·h."),
        ],
        "The end inventory matches the start, yet an empty start would fail in the first hour.",
        [[0, "The four-hour sum balances. Later surplus cannot serve the first hour without starting inventory."]]),context:"specified limit",
        limitFeedback:{
          below:"Inventory runs out during the first shortfall. Check each cumulative deficit in time order before crediting later surplus.",
          above:"That quantity is more than the largest cumulative draw. Rebuild the inventory hour by hour from the smallest feasible start.",
        }},
      decide("Two four-hour demand records have the same sorted hourly loads. A constant generator and an initially empty ideal store serve each record. Which result is necessarily identical before considering any dispatch details?", [
          ["Total energy requested by the load","Sorting preserves each power value and its duration. Their energy sum is unchanged."],
          ["The largest stored energy reached","Grouping surplus periods can fill the store before demand arrives. Their order matters."],
          ["The first time any demand is unmet","An early high block may occur before charging in one record and after charging in the other."],
        ], 0, "Identify which calculation is independent of chronology.", [
          text("The integral of requested power is the sum of the four hourly block energies. Permuting equal-length blocks preserves that sum."),
          text("An inventory evolves from the preceding value. Its peaks and shortages depend on the order of surplus and deficit."),
        ], "A duration curve supports energy accounting while concealing the order needed for a storage simulation."),
    ]
  },
  {
    week:"02", anchor:3, objective:"Compare fuel efficiencies only after expressing both useful duty and fuel input on the same heating-value basis.",
    checks:[
      decide("Two reports describe the same useful heat per kilogram of fuel. One divides it by higher heating value and the other by lower heating value. The fuel forms water and HHV exceeds LHV. Which reported efficiency is numerically larger?", [
          ["The HHV-based value","The larger fuel-energy denominator makes this ratio smaller at the same useful duty."],
          ["The LHV-based value","The useful heat is fixed while the lower heating value assigns less input energy per kilogram."],
          ["Both are equal because fuel mass is unchanged","The input convention changes the energy assigned to that same fuel mass."],
        ], 1, "Hold both useful energy and fuel mass fixed in the ratio.", [
          text("Write efficiency as useful heat per kilogram divided by the chosen heating value."),
          text("Dividing by the smaller positive heating value produces the larger number. The convention alone cannot demonstrate a physical improvement."),
        ], "Converting both reports back to useful heat per kilogram must recover the same duty."),
      numerical("A boiler reports 0.86 efficiency on an HHV basis. The same fuel has HHV 50 MJ/kg and LHV 46 MJ/kg. What is the efficiency on an LHV basis at the same operating point? Report a fraction.",
        "LHV efficiency", "", 43/46, .0005,
        "Compute the useful energy for one kilogram before changing the denominator.", [
          text("The useful heat is 0.86 × 50 = 43 MJ per kilogram burned."),
          text("On the lower basis the input is 46 MJ/kg, giving 43/46 ≈ 0.935."),
        ], "The numerical efficiency rises, but the recovered useful heat remains 43 MJ/kg.",
        [[.86*46/50, "This multiplies by the inverse conversion ratio. The smaller denominator must raise the reported fraction."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:1, objective:"Distinguish exergy transferred as heat from energy transferred across two boundaries at different temperatures.",
    checks:[
      numerical("A cyclic classroom model absorbs 84 kW from a 600 K reservoir, rejects 66 kW to a 360 K reservoir and supplies 18 kW of shaft work. These are its only transfers, averaged over a cycle. With a 300 K environment and both reservoir contacts included, find the rate of exergy destruction.",
        "Exergy destruction", "kW", 13, 0.005,
        "Compare the availability carried by each heat transfer. Include the shaft output when closing the exergy balance.", [
          text("The source supplies 84(1 − 300/600) = 42 kW of exergy. The rejected heat carries 66(1 − 300/360) = 11 kW of exergy out."),
          text("The shaft carries another 18 kW out. This leaves 42 − 11 − 18 = 13 kW destroyed inside the boundary."),
        ],
        "A second check uses reservoir entropy rates. Multiplying (66/360 − 84/600) kW/K by 300 K gives 13 kW.",
        [[31, "This is the net exergy arriving through heat transfer. Part leaves as work and retains its full work potential."]]),
      decide("A steady process exports a hot liquid with positive physical exergy across its selected boundary. No downstream recovery is installed. How should the process balance treat this term?", [
          ["As work produced inside the process","Work potential in an outgoing stream is distinct from shaft or electrical work already delivered."],
          ["As irreversibility destroyed inside the process","The outgoing liquid still carries work potential at the boundary, irrespective of later disposal."],
          ["As exergy leaving with matter","Account for the outlet state explicitly. Any later destruction during cooling belongs to the region where that occurs."],
        ], 2, "Place the accounting surface at the process outlet.", [
          text("The flowing liquid crosses that surface with properties different from the reference environment. This produces an outgoing exergy transfer."),
          text("An enlarged boundary including final equilibration might include further destruction. The original process balance ends upstream of that step."),
        ], "Adding an ideal downstream recovery device could extract work from the outgoing liquid without changing its state at the original boundary."),
    ]
  },
  {
    week:"04", anchor:3, objective:"Check that an operating-point intersection is physically admissible and supported by the measured map.",
    checks:[
      decide("A pump curve was fitted over 2 to 8 L/s. A new resistance curve intersects the fitted polynomial at 11 L/s and nowhere within the fitted interval. What conclusion can the model support?", [
          ["The operating point remains unverified.","The apparent intersection is outside the tested range. A suitable extended map or new data are needed."],
          ["The pump must operate at exactly 8 L/s.","The last tested condition is a data boundary, not a physical flow limiter."],
          ["The operating flow is established as 11 L/s.","An extrapolated equality may be useful for a hypothesis, but does not validate the pump curve there."],
        ], 0, "Compare the computed root with the interval on which the curve was established.", [
          text("The operating point must satisfy both head relations at the same flow. The existing pump data cannot confirm the proposed head at 11 L/s."),
          text("Do not clip the root to the map boundary. Verify the map in the new region or revise the proposed duty."),
        ], "A measured continuation could shift the crossing or remove the predicted operating point entirely."),
      {...numerical("A measured pump curve H = 44 − 0.30q² applies for 2 ≤ q ≤ 10, with head in meters and flow q in L/s. A system requires H = z + 0.20q². What largest nonnegative static head z permits at least 8 L/s at the intersection?",
        "Maximum static head", "m", 12, 0,
        "At the limiting flow, subtract the friction head from the available pump head.", [
          text("At 8 L/s the pump supplies 44 − 0.30 × 64 = 24.8 m. Friction requires 0.20 × 64 = 12.8 m."),
          text("The remaining 12.0 m is the maximum static rise. Increasing z reduces the positive intersection flow."),
        ],
        "Both head expressions give 24.8 m at 8 L/s. That point lies inside the measured map.",
        [[24.8, "The total head at 8 L/s must also cover flow-dependent losses. Static rise can use only the remainder."]]),context:"length limit",
        limitFeedback:{
          below:"There is still pump head available at the required flow. Evaluate both curves there and assign the difference to static lift.",
          above:"The system needs more head than the pump supplies at the required flow. Verify that the intersection stays in the stated flow range.",
        }},
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:3, objective:"Form the net turbine plant balance at one operating point and apply generator losses at the correct shaft boundary.",
    checks:[
      numerical("In a steady air-standard plant a common shaft joins the turbine, compressor and generator. The gas rate is 6 kg/s. The actual turbine and compressor works have magnitudes 530 and 350 kJ/kg respectively. The generator is 95% efficient and site auxiliaries consume 60 kW of its electrical output. Neglect other losses. What electrical power is exported?",
        "Net export", "kW", 966, .1,
        "The compressor takes shaft work before any electrical conversion.", [
          text("After the compressor, the remaining shaft work is 180 kJ/kg. At 6 kg/s the generator receives 1080 kW."),
          text("The generator supplies 1026 kW. Subtracting 60 kW for site use leaves 966 kW exported."),
        ], "Export plus auxiliaries plus generator loss gives 966 + 60 + 54 = 1080 kW.",
        [[969, "This discounts the 60 kW auxiliary demand by generator efficiency. Those auxiliaries draw electrical power after conversion."]]),
      decide("At unchanged turbine work and mass rate, off-design compressor work rises from 60% to 70% of turbine work. Ignore other losses. By what fraction does the original net shaft power fall?", [
          ["One quarter","The available share falls from 40% to 30% of the original turbine power, a loss of 10 out of 40."],
          ["One tenth","The net share of turbine power drops by ten percentage points. Measure that loss against the original net shaft power, which was 40% of turbine power."],
          ["One sixth","This divides the compressor increase by the original compressor work, a different reference."],
        ], 0, "Normalize turbine output to 100 units and track power left for the load.", [
          text("Originally 40 units reached the load. The higher compressor demand leaves 30 units."),
          text("The change is 10 units relative to the original 40, so net power falls by 25%."),
        ], "The compressor increase can represent a much larger fraction of net output than of turbine output."),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:2, objective:"Follow the mass remaining after extraction when assigning downstream turbine work.",
    checks:[
      decide("A steady two-stage turbine extracts a fraction y of inlet steam between stages. Assume adiabatic flow and negligible changes in speed and elevation. Keeping inlet flow and both specific enthalpy drops fixed, what happens when y increases?", [
          ["Both stages lose power in proportion to 1 − y.","Every kilogram still crosses the first stage before any extraction."],
          ["Only the second stage loses power.","Its throughflow is reduced. First-stage flow and specific drop are unchanged."],
          ["Only the first stage loses power.","The extraction occurs downstream of the first stage and reduces the second-stage flow."],
        ], 1, "Draw a mass balance on each side of the extraction point.", [
          text("Upstream work rate is total inlet flow times the first enthalpy drop. Downstream work rate uses only the fraction 1 − y."),
          text("Increasing y at fixed state differences leaves the first term unchanged and reduces the second."),
        ], "In the limiting case y = 1 the entire second-stage contribution disappears."),
      numerical("A steady adiabatic steam turbine passes 10 kg/s through a first stage with a 300 kJ/kg enthalpy drop. The unextracted steam then passes a second stage with a 500 kJ/kg drop. Total shaft power is 6.5 MW. No other mass flows occur. Neglect kinetic and potential energy changes. Find the fraction of inlet mass extracted between stages.",
        "Extraction fraction", "", .3, .0005,
        "Subtract full-flow first-stage work before assigning power to the lower stage.", [
          text("The first stage produces 3 MW. The remaining 3.5 MW requires 3500/500 = 7 kg/s in the second stage."),
          text("The extracted flow is 10 − 7 = 3 kg/s. Its share of the inlet is 0.30."),
        ], "With no extraction the turbine would produce 8 MW. Diverting 3 kg/s costs 1.5 MW of downstream work.",
        [[.7, "This is the fraction still flowing through the second stage. Extraction takes the complement."]]),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:2, objective:"Check each heat recovery section at its own minimum approach before accepting an overall heat balance.",
    checks:[
      decide("A hot exhaust stream enters a boiling section at 410 °C and would leave it at 262 °C. The entire cold side of this section boils at 250 °C. Minimum approach is 18 K. A downstream feedwater section satisfies every constraint. What can be said about the boiling section?", [
          ["It passes because the inlet approach is 160 K.","The smallest local gap occurs at the gas outlet of this isothermal boiling section."],
          ["It passes because the gas is hotter everywhere.","The design requires an 18 K margin, which is stronger than a positive temperature gap."],
          ["It falls short by 6 K at the exit.","The exit approach is 12 K against a required 18 K."],
        ], 2, "Locate the coldest gas that still faces a 250 °C stream.", [
          text("With a constant boiling temperature, the gas outlet sets the minimum local difference. That gap is 262 − 250 = 12 K."),
          text("The gas would need to leave this section at 268 °C or warmer. An acceptable downstream section cannot repair the upstream shortfall."),
        ], "At fixed gas inlet and heat-capacity rate, reducing the boiling duty raises this exit temperature."),
      {...numerical("Exhaust enters a heat-recovery train at 480 °C with heat-capacity rate 22 kW/K. A superheater first extracts 880 kW. The next section boils water at 260 °C and requires 20 K minimum approach. Treat exhaust heat capacity as constant and neglect losses. What is the greatest boiling duty permitted by this approach alone?",
        "Boiling duty", "kW", 3520, 0,
        "Find the gas temperature entering the boiling section after the superheater duty.", [
          text("The first section uses 880/22 = 40 K of gas cooling. The boiling section receives gas at 440 °C."),
          text("Gas may cool to 280 °C while boiling. The 160 K interval supplies 22 × 160 = 3520 kW."),
        ],
        "Adding back the superheater gives 4400 kW, equal to the gas capacity rate times its entire 200 K fall.",
        [[4400, "This is the combined available heat above the limiting gas temperature. The superheater has already used 880 kW."]]),context:"specified limit",
        limitFeedback:{
          below:"The section could supply more heat before reaching its minimum approach. Recheck the gas temperature after superheating.",
          above:"The boiling section would violate its minimum approach. Reserve the required gas exit temperature before allocating heat to boiling.",
        }},
    ]
  },
  {
    week:"08", anchor:3, objective:"Evaluate a cogeneration proposal against separate supply of the same electricity and usable heat.",
    checks:[
      numerical("A cogenerator burns 180 MW·h of fuel, exports 50 MW·h of electricity and delivers 48 MW·h of heat to a matched load. Another 20 MW·h of heat is dumped. Separate electricity and heat supplies would have efficiencies 0.40 and 0.80 on the same fuel basis. Find fuel saved, defined as separate fuel minus actual fuel.",
        "Fuel saved", "MW·h", 5, .005,
        "Count only the two delivered services in the separate-supply benchmark.", [
          text("The reference generator would require 50/0.40 = 125 MW·h. The boiler would need 48/0.80 = 60 MW·h."),
          text("Separate supply uses 185 MW·h. The cogenerator therefore saves 5 MW·h of fuel in this comparison."),
        ], "Without a matching duty the dumped 20 MW·h displaces no boiler fuel. The small positive saving depends on the assumed reference efficiencies.",
        [[30, "This assigns a boiler credit to the dumped heat. It would count a service that no customer received."]]),
      decide("A cogeneration plant exports electricity and provides useful heat only when a process is running. The process shuts down for one month. Electric delivery and fuel use stay fixed. What term changes in a fuel-saving comparison against separate provision?", [
          ["The reference boiler fuel falls.","There is less useful heat to supply separately. The electricity reference stays fixed."],
          ["The electricity reference fuel falls.","Delivered electricity and its reference efficiency have not changed."],
          ["Neither reference changes while exhaust heat remains available.","The comparison credits heat used by the process. Availability by itself displaces no fuel."],
        ], 0, "Express the reference as two inputs for two actual services.", [
          text("Separate input equals delivered electricity divided by generator efficiency plus useful heat divided by boiler efficiency."),
          text("The lost heat load reduces only the second term. With actual fuel fixed, the calculated fuel advantage falls."),
        ], "If none of the heat is used over the accounting period, only the delivered electricity remains in this benchmark."),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:3, objective:"Use enthalpy conservation and a saturation interval to identify the state after throttling.",
    checks:[
      decide("A pure refrigerant enters an insulated throttling valve with enthalpy 185 kJ/kg. At the outlet pressure saturated liquid and vapor have enthalpies 195 and 395 kJ/kg. Steady flow has negligible speed and height changes and no shaft work. Assume the refrigerant remains above its freezing point. Which outlet state is consistent after equilibration?", [
          ["A two-phase mixture of quality −0.05","Negative quality is a warning that the state lies outside the mixture interval."],
          ["Saturated liquid of quality zero","That state would require 195 kJ/kg. The valve provides no extra 10 kJ/kg."],
          ["A subcooled liquid","The retained enthalpy falls below the saturated liquid value at the specified subcritical pressure."],
        ], 2, "Compare outlet enthalpy to both saturation endpoints before calculating quality.", [
          text("The steady valve balance makes outlet enthalpy equal to the inlet value of 185 kJ/kg."),
          text("Since 185 is below 195 kJ/kg, use the liquid-region properties at the new pressure. A mixture interpolation would extrapolate beyond its domain."),
        ], "Moving the inlet value up to 195 kJ/kg would put the outlet exactly on the saturated-liquid boundary."),
      numerical("An insulated throttle and separator operate together at steady state. A pure refrigerant leaves as 0.16 kg/s of saturated liquid and 0.04 kg/s of saturated vapor at the same pressure. Their specific enthalpies are 175 and 425 kJ/kg respectively. There is one inlet, no work and negligible kinetic and potential energy changes. What is the inlet specific enthalpy?",
        "Inlet enthalpy", "kJ/kg", 225, 0.01,
        "Draw one accounting boundary around both devices and balance mass before enthalpy flow.", [
          text("All of the inlet leaves in the two stated streams. The inlet mass flow is 0.20 kg/s."),
          text("The two outlet enthalpy rates are 0.16 × 175 = 28 kW and 0.04 × 425 = 17 kW."),
          text("No heat or work crosses the boundary. The inlet must carry 45 kW, so its specific enthalpy is 45/0.20 = 225 kJ/kg."),
        ],
        "At the outlet pressure this enthalpy gives a vapor fraction of (225 − 175)/(425 − 175) = 0.20. One fifth of the inlet leaves as vapor.",
        [[375, "That gives the larger flow the vapor enthalpy. Match each phase to its own measured outlet flow."]]),
    ]
  },
  {
    week:"10", anchor:2, objective:"Combine heat-pump and backup electricity at the same service boundary before calculating performance.",
    checks:[
      numerical("Over a 200 h cold period a building needs 15 kW of heat continuously. The heat pump supplies 9 kW at a heating COP of 3. An ideal resistance heater supplies the remainder. Including both electrical inputs and no other loads, find the period’s delivered heat divided by electricity consumed.",
        "System heat-to-electricity ratio", "", 5/3, .002,
        "Divide total useful heat by total electrical input at the same boundary.", [
          text("The compressor uses 9/3 = 3 kW and the resistance heater uses 6 kW. Together they consume 1800 kW·h."),
          text("The building receives 3000 kW·h. Its period ratio is 3000/1800 = 5/3 ≈ 1.667."),
        ], "The result lies between unity and three. Backing up six kilowatts of heat takes twice the electricity of running the pump in this case.",
        [[2.2, "This weights the equipment COPs by heat delivered. To combine them, sum the electricity each source actually consumed."]]),
      decide("A site receives equal amounts of heat in two seasons. The heat pump operates at COP 2 in the first and COP 6 in the second. No auxiliary power or other equipment is included. Which single COP gives the same total electricity over both seasons?", [
          ["3","The ratio is the total heat divided by the sum of the two electrical inputs."],
          ["4","This is the arithmetic average of the two COPs, appropriate for equal electricity inputs instead of equal heat outputs."],
          ["5","This gives greater weight to the higher COP even though that season uses less electricity for its heat."],
        ], 0, "Assign the same convenient heat total to each season.", [
          text("For 6 kW·h of heat each, the seasons consume 3 and 1 kW·h respectively."),
          text("Together 12 kW·h of heat require 4 kW·h of electricity. The equivalent COP is three."),
        ], "The lower-COP season dominates electricity use even though both deliver the same heat."),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:3, objective:"Apply the humidity ratio to the conserved dry-air stream when counting condensate.",
    checks:[
      decide("An ideal dehumidifier removes liquid water but leaks no air. The humid mixture loses mass as it passes the cooling coil. Which flow rate multiplies the decrease in humidity ratio, expressed as kilograms of vapor per kilogram of dry air, to recover condensate flow?", [
          ["Inlet total moist-air flow","This includes inlet vapor. The humidity ratio has already normalized that vapor to dry air."],
          ["Dry-air flow","The same dry-air mass passes each station and forms the denominator in both humidity ratios."],
          ["Outlet total moist-air flow","The outlet still contains vapor. Its total mass flow is not the dry-air basis."],
        ], 1, "Identify the constituent that has no source or sink in the device.", [
          text("Water entering with the gas equals water leaving as vapor plus collected liquid. The dry-air flow is conserved separately."),
          text("Multiplying each humidity ratio by the common dry-air flow gives its vapor rate. Subtract to obtain liquid collected."),
        ], "As the humidity-ratio difference tends to zero, the predicted condensate rate also vanishes."),
      numerical("A steady cooling coil takes in 2.040 kg/s of moist air at humidity ratio 0.020 kg water per kg dry air. The outlet ratio is 0.008 on the same basis. With no leakage or retained liquid, find the condensate rate in grams per second.",
        "Condensate rate", "g/s", 24, .005,
        "Separate dry-air mass flow from total inlet flow.", [
          text("Each kilogram of dry air arrives with 0.020 kg vapor. The inlet therefore contains 2.040/1.020 = 2.000 kg/s of dry air."),
          text("The vapor rate decreases by 2.000 × (0.020 − 0.008) = 0.024 kg/s, or 24 g/s."),
        ], "The outlet moist-air rate is 2.016 kg/s. Adding 0.024 kg/s liquid closes the inlet mass balance.",
        [[24.48, "The inlet rate includes vapor. Multiplying the humidity-ratio difference by the full mixture flow overcounts water."]]),
    ]
  },
  {
    week:"12", anchor:2, objective:"Close the stored-energy balance across charge, retention and discharge before comparing repeated schedules.",
    checks:[
      numerical("A thermal store starts a day with 40 kW·h internally. Retention leaves 90% of this amount, then it delivers 16 kW·h at 80% discharge efficiency. Charging occurs last with 75% efficiency and adequate capacity. How much charging energy must enter the store boundary to restore the starting inventory?",
        "Input energy", "kW·h", 32, .005,
        "Track energy inside the store until the final charging step.", [
          text("Retention leaves 36 kW·h internally. Delivering 16 kW·h withdraws 16/0.80 = 20 kW·h, leaving 16."),
          text("Restoring the original 40 needs an internal addition of 24 kW·h. At 75% efficiency the external charging input must be 32 kW·h."),
        ], "The 32 kW·h input covers 16 delivered, 4 standing loss, 4 discharge loss and 8 charging loss.",
        [[24, "This replaces the missing internal energy with no charge loss. Only three quarters of boundary input reaches inventory."]]),
      decide("Two dispatch plans meet the same heat demand over a proposed repeating week. Plan A starts and ends with the same stored energy. Plan B starts full and ends half full, with no restoration charged to its costs. What comparison is defensible?", [
          ["Rank B lower in cost using its reported first week.","That week draws down an initial resource which will be missing on later repetitions."],
          ["Ignore both initial inventories because the load is identical.","The supplied heat can come from a store as well as purchased energy. Inventory changes alter the comparison."],
          ["Require a reproducible inventory cycle or price the restoration.","The same next week requires the missing energy back, with the relevant losses and capacity limits."],
        ], 2, "Ask what initial condition would actually be available seven days later.", [
          text("B supplies part of its duty by reducing inventory. Repeating the plan from a full store needs a feasible recharge before the next start."),
          text("Apply a common terminal condition or include restoration under realistic time, efficiency and cost limits."),
        ], "A cheap energy total alone cannot guarantee enough charging power in the available hours."),
    ]
  },
  {
    week:"13", anchor:3, objective:"Distinguish quadratic network friction from a static head that persists when flow changes.",
    checks:[
      decide("A transfer pump lifts water between two open tanks at different elevations through a line with quadratic friction. A speed change halves flow. With positive static lift, positive friction and unchanged efficiency, how does input power compare with its old value?", [
          ["Between one eighth and one half","The static contribution halves and the friction contribution falls to one eighth. Both contributions are positive."],
          ["Exactly one eighth","This requires the entire pressure demand to fall with flow squared. The static lift remains."],
          ["Exactly one half","This would leave the whole pressure difference unchanged. Friction falls as flow decreases."],
        ], 0, "Write input power as the sum of a term proportional to flow and one proportional to flow cubed.", [
          text("Pumping power is flow times pressure rise divided by efficiency. Only the friction part of the pressure rise scales with flow squared."),
          text("At half flow the combined power ratio is a weighted average of one half and one eighth, strictly between them here."),
        ], "As static lift becomes negligible the result approaches the pure cubic law."),
      numerical("At 12 L/s a pump overcomes 100 kPa of fixed static pressure and 180 kPa of friction loss. Friction varies with flow squared. What electrical input is required at 8 L/s if combined efficiency remains 72%?",
        "Input power", "kW", 2, .002,
        "Rescale only the flow-dependent portion of the pressure rise.", [
          text("The flow ratio is 2/3. Friction becomes 180 × (2/3)² = 80 kPa. The total pressure rise is 180 kPa."),
          text("Hydraulic power is 0.008 m³/s × 180 kPa = 1.44 kW. The required input is 1.44/0.72 = 2.00 kW."),
        ], "Multiplying the input by 72% recovers the water power. At reduced flow the static demand still contributes 100 kPa.",
        [[.008*280*4/9/.72, "This scales static pressure along with friction. Elevation difference does not shrink when the flow changes."]]),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Test an energy plant against simultaneous electrical and thermal limits at the design condition.",
    checks:[
      {...numerical("A district customer needs 620 kW of heat. Distribution loses 40 kW between the plant and that customer. The electrical site limit is 240 kW including 30 kW of fixed auxiliaries. A heat pump has COP 3.2 and a 590 kW thermal ceiling at this condition. What minimum additional heat at the plant must a non-electric backup supply?",
        "Backup output", "kW", 70, 0,
        "Compare compressor power times COP with the independent thermal ceiling.", [
          text("The plant must produce 620 + 40 = 660 kW. The remaining electrical allowance is 210 kW, enough for 672 kW of heat by COP alone."),
          text("The thermal ceiling instead limits heat-pump output to 590 kW. Backup must supply 660 − 590 = 70 kW."),
        ],
        "At that duty the compressor plus auxiliaries draws about 214.4 kW. Electrical capacity remains unused because the thermal limit binds.",
        [[0, "The electrical allowance alone could meet demand. The unit’s independent thermal ceiling prevents that operating point."]]),context:"specified limit",
        limitFeedback:{
          below:"This leaves a heat shortfall at the plant. Include distribution losses and check both the electrical and thermal ceilings.",
          above:"The backup would be providing more heat than the minimum needed. Determine the largest permitted heat-pump output before taking the deficit.",
        }},
      decide("A district heat-pump model covers the annual energy total. At one cold hour the unit reaches its electrical limit and delivers 50 kW less than required. A store has 120 kW·h of usable energy present but can discharge only 35 kW. The store can discharge independently of the electrical limit. No other supply is available. Which claim fits this hour?", [
          ["The full 50 kW shortfall can come from storage.","There is enough inventory, but the delivery rate limits output to 35 kW."],
          ["At least 15 kW remains unmet.","Storage can close at most 35 kW of the instantaneous deficit. Annual energy cannot close the remaining rate gap."],
          ["Storage makes no contribution once the pump hits its limit.","The store can discharge independently under the stated schedule. Its output is limited, not necessarily zero."],
        ], 1, "Compare the required power with storage output as well as stored energy.", [
          text("Supplying 50 kW for an hour needs 50 kW·h, which fits the inventory. The maximum discharge rate limits actual delivery to 35 kW."),
          text("Even full-rate discharge leaves 15 kW unmet throughout that condition."),
        ], "To close the gap with this store alone, usable discharge capacity must reach 50 kW as well as having enough energy."),
    ]
  },
] satisfies RecallPair[]
