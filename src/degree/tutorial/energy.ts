import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 3, after: 1,
    start: {
      prompt: "An extra hour is added to the shift. Which extra service would narrow A’s input disadvantage if A uses more energy over the original shift?",
      options: [
        {text: "An hour at 20 kW.", feedback: "At 20 kW the less efficient A consumes more input each hour."},
        {text: "An hour at 100 kW.", feedback: "At peak service A supplies the same output with less input, offsetting some of its part-load penalty."},
        {text: "An hour stopped.", feedback: "Standby input is excluded, so the gap would be unchanged."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "A used 1150 kWh. A second report quotes shift efficiency for A. Which weighting of its two point efficiencies reproduces that report?",
      options: [
        {text: "Weight by operating hours.", feedback: "Each hour at the peak requires more input than an hour at part load."},
        {text: "Weight by delivered energy.", feedback: "Useful output weights work for averaging reciprocal efficiency to obtain input per unit output."},
        {text: "Weight by input energy.", feedback: "Multiplying each point efficiency by its input gives its output. The summed output divided by summed input is the shift efficiency."},
      ],
      correct: 2,
    },
  },
  {
    week: "02", example: 3, after: 1,
    start: {
      prompt: "If only the fuel reporting convention changes from LHV to HHV, what happens to the meter reading for delivered heat and the quoted efficiency?",
      options: [
        {text: "Same heat, lower efficiency.", feedback: "The higher reference includes more heat per kilogram. A larger denominator reduces the reported fraction."},
        {text: "Higher heat, same efficiency.", feedback: "A change of convention cannot add heat at the meter."},
        {text: "Same heat, higher efficiency.", feedback: "A larger denominator reduces a ratio with fixed output."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "If a second unit rejects the water as vapor under the LHV reference conditions, with no external heat input, what happens to its upper useful-heat limit at the same flow?",
      options: [
        {text: "It retains all 500 kW as useful heat.", feedback: "That bound would count the condensation energy even though the water leaves as vapor."},
        {text: "It can deliver at most 450 kW.", feedback: "The vapor carries the latent contribution away. Other unrecovered losses would reduce useful heat further."},
        {text: "It must deliver exactly 450 kW.", feedback: "A reference heating value gives an upper limit here. It does not eliminate other losses."},
      ],
      correct: 1,
    },
  },
  {
    week: "03", example: 3, after: 1,
    start: {
      prompt: "Compare the first and last small equal amounts of heat removed. Which can yield more reversible work against the same environment?",
      options: [
        {text: "The last, because it leaves less energy in the stream.", feedback: "Total energy left in the liquid does not set the conversion fraction for this increment."},
        {text: "Both, equally, because heat capacity is constant.", feedback: "Equal heat corresponds to equal temperature drops, but the temperatures at which heat crosses differ."},
        {text: "The first, because the source is hotter.", feedback: "For each unit of heat removed at a higher absolute temperature, less entropy must be exported to the environment."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Suppose T₀ falls to 280 K and the two liquid states stay fixed. What happens to the maximum work rate?",
      options: [
        {text: "It rises by about 10 kW.", feedback: "The entropy decrease is fixed. A 20 K reduction cuts the required heat rejection by 20 times the entropy rate."},
        {text: "It falls by about 10 kW.", feedback: "A colder sink requires less heat to receive the same entropy."},
        {text: "It rises by 40 kW.", feedback: "The liquid endpoints have not moved. Multiplying 20 K by the stream heat capacity rate would shift an endpoint."},
      ],
      correct: 0,
    },
  },
  {
    week: "04", example: 1, after: 1,
    start: {
      prompt: "Take both blade speeds and both whirl velocities as positive in the direction of rotation. If inlet whirl alone is reversed, how does the rotor’s required input change?",
      options: [
        {text: "It increases.", feedback: "The rotor must first cancel the incoming negative angular momentum before delivering positive whirl."},
        {text: "It decreases.", feedback: "Opposite inlet whirl requires a larger change in angular momentum, even at fixed flow rate."},
        {text: "It stays fixed.", feedback: "Whirl direction matters because the rotor acts through torque."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Using the specific input just found, suppose mass flow falls by a third with all velocities fixed. How much power reaches the fluid?",
      options: [
        {text: "16 kW.", feedback: "Specific input is energy per kilogram. Two kilograms pass each second after the change."},
        {text: "32 MW.", feedback: "The numerical velocity product is in J/kg, so 32,000 is in watts."},
        {text: "32 kW.", feedback: "A mass flow of 2 kg/s carries twice the numerical specific input each second."},
      ],
      correct: 2,
    },
  },
  {
    week: "05", example: 3, after: 1,
    start: {
      prompt: "Treat the intake as an ideal gas with fixed composition. With volumetric intake fixed, how does the hot day affect the two factors in net shaft power?",
      options: [
        {text: "Mass flow rises and specific net work falls.", feedback: "Hotter air at the same pressure contains less mass in each cubic metre."},
        {text: "Mass flow falls and specific net work rises.", feedback: "The turbine delivers the same work per kilogram, while the compressor takes more."},
        {text: "Mass flow and specific net work both fall.", feedback: "Density falls with rising absolute temperature. The compressor temperature rise grows while turbine work stays fixed."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "A different control would preserve 20 kg/s by changing inlet volume flow. Under the same component assumptions, how much net power would that recover relative to the hot day with fixed volume flow?",
      options: [
        {text: "175 kW.", feedback: "That values the recovered air at the cooler day’s 140 kJ/kg. The hot compressor still costs more."},
        {text: "145 kW.", feedback: "The extra 1.25 kg/s delivers 116 kJ/kg of net work in the hot state."},
        {text: "480 kW.", feedback: "That is the compressor-work penalty across the full 20 kg/s. Restoring flow alone cannot remove it."},
      ],
      correct: 1,
    },
  },
  {
    week: "06", example: 3, after: 1,
    start: {
      prompt: "If the condensate arrives warmer, still below the target and with unchanged steam enthalpy, how must the split move?",
      options: [
        {text: "Send a larger fraction through the heater extraction.", feedback: "This adds more hot steam to a mixture that already needs less heating."},
        {text: "Extract a smaller fraction of the main flow.", feedback: "A kilogram of warmer condensate needs less steam to reach the same target."},
        {text: "Hold the extraction fraction constant.", feedback: "At the old split a warmer condensate stream would raise the outlet enthalpy."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "With the 0.20 split, a meter reports extracted flow per kilogram of condensate entering the heater. Which reading is consistent?",
      options: [
        {text: "0.25 kg/kg.", feedback: "Each kilogram of mixed outlet contains 0.20 kg of extraction and 0.80 kg of condensate."},
        {text: "0.20 kg/kg.", feedback: "That is the fraction of mixed outlet mass contributed by extraction."},
        {text: "0.167 kg/kg.", feedback: "Adding the extraction to a full kilogram of condensate changes the original mass basis."},
      ],
      correct: 0,
    },
  },
  {
    week: "07", example: 2, after: 1,
    start: {
      prompt: "Which part of the water-side enthalpy rise must be supplied before the gas cools to the evaporator pinch in this counterflow model?",
      options: [
        {text: "From saturated liquid through final steam.", feedback: "The boiling and superheating duties use the hotter gas. Colder gas can still preheat the entering water."},
        {text: "From the cold inlet through final steam.", feedback: "That would put the entire preheater above the evaporator pinch and overstate the needed hot duty."},
        {text: "Only from the cold inlet to saturated liquid.", feedback: "The liquid preheat belongs on the cooler end of the gas path."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "If a revised stack minimum is 200 °C and every other value holds, which condition limits flow now?",
      options: [
        {text: "The evaporator pinch at 4.95 kg/s.", feedback: "The new stack rule permits only 400 K of total gas cooling. At 4.95 kg/s the gas would cool farther."},
        {text: "Both limits at 4.95 kg/s.", feedback: "The stack ceiling changes with the new minimum while the evaporator ceiling stays fixed."},
        {text: "The stack minimum at 4.80 kg/s.", feedback: "Total recoverable heat is 12,000 kW. Divide by the full 2500 kJ/kg to obtain the new ceiling."},
      ],
      correct: 2,
    },
  },
  {
    week: "08", example: 3, after: 1,
    start: {
      prompt: "A manager calls the 20 kWh fall in electric output a saving. How does that change enter a comparison at equal service?",
      options: [
        {text: "It reduces the required boiler heat.", feedback: "The process still requires the same heat. Electrical delivery is a separate service."},
        {text: "It counts as 20 kWh of extra primary input.", feedback: "That would replace the missing electricity with perfect conversion."},
        {text: "It creates a replacement electricity demand.", feedback: "The customer must still receive those 20 kWh. Use the reference generator to price that loss in fuel."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "If only 40 of the 100 kWh of extracted heat can serve the process and the other penalties stay fixed, how does extraction compare?",
      options: [
        {text: "It saves 10 kWh of fuel.", feedback: "Avoided boiler fuel now just offsets replacement generation, leaving an extra fuel charge."},
        {text: "It consumes 10 kWh more fuel.", feedback: "Only 50 kWh of boiler fuel is avoided. That covers replacement generation but leaves the added plant demand."},
        {text: "It breaks even on fuel.", feedback: "That omits the extra fuel feeding the extraction plant."},
      ],
      correct: 1,
    },
  },
  {
    week: "09", example: 3, after: 1,
    start: {
      prompt: "Which pair of enthalpies encloses only the heat taken from the cabinet, with no shaft work or storage inside it?",
      options: [
        {text: "235 and 385 kJ/kg.", feedback: "This extends through the suction line after the refrigerant leaves the cabinet."},
        {text: "235 and 375 kJ/kg.", feedback: "The cabinet boundary runs from valve outlet to cabinet outlet in the direction of refrigerant flow."},
        {text: "375 and 430 kJ/kg.", feedback: "That interval starts after the cabinet and includes compressor work."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Suppose the entire suction line is now inside the cooled space. Keep all states fixed and take the compressor as adiabatic, with negligible kinetic and potential terms. What becomes the useful COP?",
      options: [
        {text: "28/9.", feedback: "This leaves the line heat outside the useful load even after the boundary moves."},
        {text: "30/11.", feedback: "The compressor still starts at 385 kJ/kg. Moving a line into the cooled space does not add to shaft power."},
        {text: "30/9.", feedback: "The useful load now includes 2 kW from the line. The compressor state change and mass flow have stayed fixed."},
      ],
      correct: 2,
    },
  },
  {
    week: "10", example: 3, after: 1,
    start: {
      prompt: "A new installation has identical combined COPs in each bin, but shifts a fixed amount of delivered heat from the second bin to the first. What happens to seasonal electricity use?",
      options: [
        {text: "It falls.", feedback: "Each unit shifted from the lower-COP bin to the higher-COP bin requires less electrical input."},
        {text: "It stays constant.", feedback: "Equal heat delivery fixes the numerator. Different bin efficiencies still alter electricity use."},
        {text: "It rises.", feedback: "The higher COP supplies more heat per unit of electricity, so the new allocation saves input."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "An audit finds the entire 20 kWh control load was already in the second bin’s COP. Retain both bin readings. How should the 820 kWh denominator change?",
      options: [
        {text: "Add 20 kWh.", feedback: "An extra charge would duplicate a load already covered by a reported efficiency."},
        {text: "Subtract 20 kWh.", feedback: "The second bin already pays for this load. Remove the separately added copy."},
        {text: "Keep 820 kWh.", feedback: "That sum was built on the premise that both COPs excluded the control load."},
      ],
      correct: 1,
    },
  },
  {
    week: "11", example: 2, after: 1,
    start: {
      prompt: "Assume steady adiabatic mixing with no work, negligible speed changes and no condensation. Why can one set of weights be used for both outlet properties?",
      options: [
        {text: "The two streams have the same pressure.", feedback: "Pressure alone says nothing about the amounts of dry air or vapor entering each second."},
        {text: "Equal volumes transport equal mass.", feedback: "Moist air density varies with composition and temperature. The two volumes are not specified."},
        {text: "Both properties refer to dry-air mass.", feedback: "Multiply each by its dry-air flow to recover an energy or vapor flow. Each total is conserved here."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "At 100 kPa the mixed humidity ratio is 0.0105. Which pressure test checks the assumed vapor state?",
      options: [
        {text: "Compare water partial pressure with 3.4 kPa.", feedback: "At the estimated outlet temperature, a water partial pressure below saturation supports the assumed vapor state."},
        {text: "Compare total pressure with 3.4 kPa.", feedback: "Most of that total comes from dry air. Condensation depends on the water vapor contribution."},
        {text: "Compare dry-air pressure with 3.4 kPa.", feedback: "The saturation value describes water. Dry air can contribute much more pressure without causing condensation."},
      ],
      correct: 0,
    },
  },
  {
    week: "12", example: 3, after: 1,
    start: {
      prompt: "The 50 kW limit is at the load side. If the same peak lasts only 15 minutes, can a full tank at the stated inventory cover all of it?",
      options: [
        {text: "Yes, because the peak needs only 20 kWh.", feedback: "The 20 kWh must pass through the exchanger in a quarter hour. A large inventory cannot raise its rate."},
        {text: "No, because the load still calls for 80 kW.", feedback: "Shortening the interval reduces both requested and transferable energies by the same factor."},
        {text: "Yes, because efficiency increases at short times.", feedback: "The stipulated efficiency is fixed. In any case the load-side power ceiling still applies."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "If the load stays above 50 kW for long enough, when would the tank first be empty under these assumptions?",
      options: [
        {text: "After 3.0 hours.", feedback: "This treats stored and delivered energy as equal throughout discharge."},
        {text: "After 3.33 hours.", feedback: "A discharge loss reduces the energy available at the load. It cannot extend the run time at a fixed output."},
        {text: "After 2.7 hours.", feedback: "The available delivered energy is 135 kWh. Dividing by 50 kW gives its duration."},
      ],
      correct: 2,
    },
  },
  {
    week: "13", example: 3, after: 1,
    start: {
      prompt: "With the quoted losses in the distribution lines and pumping electricity outside each COP, where does the pump meter enter a whole-system comparison?",
      options: [
        {text: "Add it to the source electricity.", feedback: "Source COP converts thermal demand to electrical demand. Pumping then adds a separate electrical load."},
        {text: "Add it to the heat demand before division.", feedback: "That would discount an electrical meter reading by the heat-source COP."},
        {text: "Subtract it from the useful building heat.", feedback: "The calculation neglects useful pump heat, so the building load cannot receive that credit."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "B still requires 150 kW at its heat source. Could reducing only B’s pumping power to zero let B beat A?",
      options: [
        {text: "Yes, because all 12 kW of A’s pumping disappears.", feedback: "B can save only its own 4 kW by this change. A’s meter is unchanged."},
        {text: "No, because B’s source alone exceeds A’s total.", feedback: "Even a free pump would leave 150 kW against A’s 142 kW."},
        {text: "No, because their source inputs would become equal.", feedback: "The source terms stay at 150 and 130 kW with heat losses and COPs fixed."},
      ],
      correct: 1,
    },
  },
  {
    week: "14", example: 3, after: 1,
    start: {
      prompt: "At a fixed electricity tariff the fuel price increases by 1 per MWh. How does the annual cost difference, new option minus original, change?",
      options: [
        {text: "It increases by 700.", feedback: "The new option avoids that fuel. Higher fuel prices increase its credit relative to the original."},
        {text: "It decreases by 200.", feedback: "The 200 MWh belongs to extra electricity purchases. Only the fuel price moved."},
        {text: "It decreases by 700.", feedback: "The same avoided fuel quantity is now worth 700 more per year, reducing the incremental cost."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "The boundary was 110 per MWh. If the new option’s annual fixed cost premium falls by 1000, which tariff now balances the options?",
      options: [
        {text: "115 per MWh.", feedback: "The new option can pay 1000 more across its 200 MWh of additional purchases, a rise of 5 per MWh."},
        {text: "105 per MWh.", feedback: "A lower fixed premium permits a higher break-even tariff, because the new option buys more grid energy."},
        {text: "135 per MWh.", feedback: "Dividing by the fuel price yields a fuel quantity, not a change in electricity tariff."},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
