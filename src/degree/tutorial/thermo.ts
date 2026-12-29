import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 1, after: 1,
    start: {
      prompt: 'Before using the gauge reading, which pressure reference do you need for the piston’s net pressure force?',
      options: [
        {text: 'Vacuum on the outside face.', feedback: 'The outer face is exposed to local air. Treating it as evacuated would leave out an opposing force.'},
        {text: 'The pressure acting on the other face.', feedback: 'Equal face areas turn the opposing pressure forces into one pressure difference times area.'},
        {text: 'Standard sea-level atmospheric pressure.', feedback: 'A vented instrument uses the actual surrounding pressure, which can differ from the standard atmosphere.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Imagine raising the outside pressure by 10 kPa while the trapped gas stays at the same absolute pressure. What changes immediately?',
      options: [
        {text: 'The outward force drops by 40 N.', feedback: 'The external face gains 10,000 Pa on 0.004 m², opposing the original outward direction.'},
        {text: 'The outward force rises by 40 N.', feedback: 'A higher external pressure increases the inward contribution. Only the outer face is changing.'},
        {text: 'The outward force is unchanged.', feedback: 'The absolute gas pressure stays fixed, but the gauge pressure and net force both respond to the surroundings.'},
      ],
      correct: 0,
    },
  },
  {
    week: '02', example: 1, after: 1,
    start: {
      prompt: 'Suppose exactly half the tank volume were vapor at this same pressure. How would the vapor mass compare with the liquid mass?',
      options: [
        {text: 'The vapor mass would be far smaller.', feedback: 'For equal volumes, mass varies inversely with specific volume. A kilogram of this vapor occupies far more space.'},
        {text: 'The masses would be equal.', feedback: 'Equal volumes imply equal masses only if the phase densities match. Those densities differ considerably here.'},
        {text: 'The vapor mass would be far greater.', feedback: 'A large vapor specific volume means each kilogram fills more space. Fewer kilograms fill a given volume.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The two phase volumes are now known. Which expression converts them into the share of all available volume filled by vapor, assuming no other contents?',
      options: [
        {text: 'Vapor volume divided by liquid volume.', feedback: 'That compares the phases directly. Its value can exceed one, so it cannot give the requested fraction of the whole tank.'},
        {text: 'Vapor mass divided by the total mass.', feedback: 'That returns the quality already given. The two phase densities are still needed for a volume comparison.'},
        {text: 'Vapor volume divided by the sum of the phase volumes.', feedback: 'Each phase contributes to the tank volume. This ratio approaches one as the liquid volume tends to zero.'},
      ],
      correct: 2,
    },
  },
  {
    week: '03', example: 3, after: 1,
    start: {
      prompt: 'Which single temperature would let you replace the varying cp by one constant and still integrate this fit exactly over the stated interval?',
      options: [
        {text: 'The geometric mean of the endpoint temperatures.', feedback: 'The geometric mean falls below the arithmetic midpoint here. For an increasing straight line that would underestimate the area.'},
        {text: 'The upper endpoint at 600 K.', feedback: 'The given heat capacity rises with temperature. Using its largest value everywhere gives an upper estimate.'},
        {text: 'The arithmetic midpoint at 450 K.', feedback: 'For a straight line, areas above and below its midpoint value cancel over the symmetric interval.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Someone argues that converting Δh to Δu must require the volume history. Which extra relation settles that claim for this gas?',
      options: [
        {text: 'Pressure must have stayed constant because cp was integrated.', feedback: 'For an ideal gas h depends only on temperature. Using cp for the enthalpy change leaves pressure history unspecified.'},
        {text: 'The product pv is RT at either endpoint.', feedback: 'Specific enthalpy is u + pv. The change in pv therefore follows from the two temperatures and the supplied gas constant.'},
        {text: 'Internal energy equals heat transfer in every ideal-gas process.', feedback: 'A gas may also exchange work. An energy-property difference does not identify the heat transfer alone.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 3, after: 1,
    start: {
      prompt: 'Which pressure belongs in a calculation of all work transmitted across the gas boundary?',
      options: [
        {text: 'Only the excess above the room pressure.', feedback: 'That excess accounts for the share going to the other load. The surroundings also resist the piston.'},
        {text: 'The absolute gas pressure at the moving face.', feedback: 'The gas pushes against everything resisting its boundary motion. The absolute pressure includes the atmospheric contribution.'},
        {text: 'Only the pressure of the room air.', feedback: 'This accounts for displacement of the atmosphere, leaving out the force transmitted to the load.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keep gas pressure and stroke fixed. If room pressure rose to 120 kPa and the load were adjusted to maintain the same quasistatic motion, which work would change?',
      options: [
        {text: 'Total gas work would rise by 0.40 kJ.', feedback: 'The moving face still experiences the same gas pressure throughout the same volume change.'},
        {text: 'Work delivered to the load would rise by 0.40 kJ.', feedback: 'The atmosphere would absorb a larger share of the available work. The load’s share must fall.'},
        {text: 'Work delivered to the load would fall by 0.40 kJ.', feedback: 'The added atmospheric cost is 20 kPa multiplied by 0.020 m³. The total boundary work stays fixed.'},
      ],
      correct: 2,
    },
  },
  {
    week: '05', example: 1, after: 1,
    start: {
      prompt: 'Before calculating any work, how can you test whether the proposed isothermal path is possible for this fixed mass?',
      options: [
        {text: 'Compare the two absolute pressure–volume products.', feedback: 'For this ideal gas a common temperature requires the same pV. Equal products also define an isotherm connecting the two states.'},
        {text: 'Compare the two pressure changes during expansion.', feedback: 'The two routes can have different pressure histories while sharing the endpoint temperatures.'},
        {text: 'Check whether the heat input vanishes at both endpoints.', feedback: 'Heat is exchanged along a path. A constant temperature can require continual heat input during expansion.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Both routes give zero net change of internal energy. Which feature of the pressure–volume diagram now tells you which route receives more net heat?',
      options: [
        {text: 'The route with the longer constant-volume segment.', feedback: 'Zero volume change gives zero boundary work. Length along a vertical line cannot rank the net work.'},
        {text: 'The larger area under the expansion curve.', feedback: 'With zero net stored-energy change, the route delivering more net work must receive more net heat. Compare the pressures over the common volume interval.'},
        {text: 'The shared rectangle defined by the final pressure and volume.', feedback: 'That rectangle depends on one endpoint. Work depends on the pressure along every increment of the path.'},
      ],
      correct: 1,
    },
  },
  {
    week: '06', example: 3, after: 1,
    start: {
      prompt: 'For a quick check, imagine collecting the two outlet streams together without further heat loss or work. How should their combined specific enthalpy compare with 500 kJ/kg?',
      options: [
        {text: 'Above 500 kJ/kg because one stream has less mass.', feedback: 'The two streams together carry the full inlet mass rate. The split by itself supplies no energy.'},
        {text: 'Exactly 500 kJ/kg because both streams came from one inlet.', feedback: 'That would require the separator to retain the whole incoming enthalpy rate. Heat escapes through the housing.'},
        {text: 'Below 500 kJ/kg because heat leaves the separator.', feedback: 'The lost heat reduces the enthalpy available per kilogram of total discharge, regardless of how the streams divide it.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose a repair cuts the heat loss in half. If all mass rates and the specified inlet and first exit states hold, how must the second exit enthalpy respond?',
      options: [
        {text: 'It increases by 5 kJ/kg.', feedback: 'This spreads the saved heat over all three kilograms per second. The first stream already has a fixed enthalpy.'},
        {text: 'It increases by 15 kJ/kg.', feedback: 'The extra 15 kW must leave in the only stream whose state is free to change. That stream carries 1 kg/s.'},
        {text: 'It decreases by 15 kJ/kg.', feedback: 'Reducing heat rejection leaves more energy for the outlet streams. Check the sign of the heat crossing the boundary.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 3, after: 1,
    start: {
      prompt: 'For a steady flow through the valve with no shaft connection, which energy terms should the inlet and exit pressure forces contribute?',
      options: [
        {text: 'Include the work of pushing each stream across the boundary.', feedback: 'Each mass element brings internal energy and occupies volume against pressure. The stream energy includes both contributions.'},
        {text: 'Omit pressure work because the valve body is fixed.', feedback: 'A stationary housing rules out moving-wall work. The fluid still has to enter and leave through the ports.'},
        {text: 'Subtract the full pressure drop as a specific energy loss.', feedback: 'A pressure drop alone has units of energy per volume. It does not represent energy leaving through the insulated housing.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'At the same outlet pressure, a second feed has 20 kJ/kg more enthalpy. Which change follows for equilibrium vapor mass fraction?',
      options: [
        {text: 'It rises by 0.05.', feedback: 'Dividing by the vapor endpoint of 400 includes an arbitrary energy reference. Both phases share that reference.'},
        {text: 'It falls by 0.10.', feedback: 'A higher mixture enthalpy at this pressure moves the state toward saturated vapor.'},
        {text: 'It rises by 0.10.', feedback: 'Each unit increase of vapor fraction requires the 200 kJ/kg difference between the phase endpoints. Both feeds remain in the two-phase interval.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 3, after: 1,
    start: {
      prompt: 'Take the receiver interior as the control volume, with a single inlet and no discharge. What distinguishes the mass already inside from the incoming gas?',
      options: [
        {text: 'Both groups bring enthalpy through the inlet during filling.', feedback: 'The original kilogram never crosses the inlet. Its initial internal energy belongs in storage.'},
        {text: 'Only the entering gas brings pressure work across the port.', feedback: 'The initial contents have stored internal energy. The supply also pushes the entering gas through the control surface.'},
        {text: 'Neither group involves pressure work because the walls are rigid.', feedback: 'Rigidity removes wall displacement. A pressurized stream can still carry work into a fixed receiver.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'If the receiver started with 2 kg at 300 K and still finished with 3 kg, what would happen to the final temperature?',
      options: [
        {text: 'It would rise because the initial internal energy doubles.', feedback: 'The new initial kilogram replaces a kilogram of inflow, which would have carried more energy with it.'},
        {text: 'It would stay the same because all three kilograms start at 300 K.', feedback: 'Equal temperature gives equal internal energy per kilogram here. Each entering kilogram also carries flow work.'},
        {text: 'It would fall because less mass crosses the inlet.', feedback: 'The extra initial kilogram contributes only its stored energy. It replaces an entering kilogram carrying enthalpy.'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 1, after: 1,
    start: {
      prompt: 'Assume a complete cycle with only the stated interactions. Why does the energy balance have no stored-energy correction?',
      options: [
        {text: 'The working substance returns to its initial state.', feedback: 'Energy can accumulate during part of a cycle. The net storage change over a full return is zero.'},
        {text: 'The reservoirs each recover their initial energy.', feedback: 'Each reservoir exchanges heat with the engine. Constant reservoir temperature can coexist with a net change in reservoir energy.'},
        {text: 'The heat added equals the heat rejected over a cycle.', feedback: 'Equal heat magnitudes would leave no net work output. Returning to the initial state permits unequal heat transfers.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'An engineer keeps the same supply rate and temperatures but proposes 35 kW of work and 65 kW rejected. What would those checks establish?',
      options: [
        {text: 'The two laws admit the rates, but no particular engine is established.', feedback: 'The energy rates close, and 35% lies below the 40% reversible limit. Device details and losses still matter.'},
        {text: 'The engine must be reversible because the energy rates close.', feedback: 'Irreversible cycles also conserve energy. A reversible cycle between these reservoirs would extract more work.'},
        {text: 'The rates remain impossible because less than 100 kW is rejected.', feedback: 'Returning the entire heat input to the sink would preclude any work output. The sink must receive at least 60 kW for these conditions.'},
      ],
      correct: 0,
    },
  },
  {
    week: '10', example: 3, after: 1,
    start: {
      prompt: 'The stream gains entropy even at steady state. Which interpretation of the control volume makes that possible?',
      options: [
        {text: 'The control volume stores entropy continuously.', feedback: 'Steady operation keeps the entropy inventory fixed. Individual parcels can change as they travel through.'},
        {text: 'The whole increase must have been generated within the stream.', feedback: 'Heat crosses a boundary at finite temperature. It transports entropy into the control volume.'},
        {text: 'The outlet can carry away both imported and newly generated entropy.', feedback: 'The flux leaving can exceed the flux entering with mass while the amount stored inside stays constant.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the reference environment alone changes from 300 K to 320 K, what happens to the calculated loss of work potential?',
      options: [
        {text: 'It stays constant because heat input is unchanged.', feedback: 'The same heat and entropy rates give the same generation, but converting that generation to work potential requires a reference temperature.'},
        {text: 'It rises by 3 kW.', feedback: 'The physical process still generates 0.15 kW/K. Raising the reference by 20 K increases the corresponding work loss by 20 × 0.15 kW.'},
        {text: 'It falls because the boundary is closer to the environment in temperature.', feedback: 'A smaller thermal contrast changes the work potential of incoming heat. Here the loss due to generation scales directly with the reference temperature.'},
      ],
      correct: 1,
    },
  },
  {
    week: '11', example: 3, after: 1,
    start: {
      prompt: 'Imagine the available kinetic energy gain fell to zero while the inlet speed stayed fixed. Which interpretation of 80% recovery has the right limit as the gain vanishes?',
      options: [
        {text: 'Recover 80% of the ideal exit speed.', feedback: 'With an ideal exit approaching the inlet speed, this would still remove a fifth of the inlet speed.'},
        {text: 'Recover 80% of the increase in speed squared.', feedback: 'The factor of one half cancels between the two gains. A vanishing ideal gain leaves the inlet kinetic energy intact.'},
        {text: 'Recover 80% of the entire ideal exit kinetic energy.', feedback: 'This also discounts the kinetic energy that the fluid brought in, even in the limit of a vanishing gain.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A test log reports an exit speed of 400 m/s. Does that give the specified recovery?',
      options: [
        {text: 'Yes, because 400 is 80% of 500.', feedback: 'Speed is proportional to the square root of specific kinetic energy. A ratio of exit speeds also leaves out the common inlet state.'},
        {text: 'No, it gives 75% recovery.', feedback: 'This compares changes in speed. Compare the changes in speed squared to recover the ratio of kinetic energy gains.'},
        {text: 'No, it gives 62.5% recovery.', feedback: 'The measured gain in speed squared is 150,000 m²/s² against an ideal gain of 240,000 m²/s².'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 3, after: 1,
    start: {
      prompt: 'For the ideal Brayton cycle with the given constant properties, why can the two adiabatic devices use reciprocal temperature ratios?',
      options: [
        {text: 'Both exchange the same work per kilogram.', feedback: 'Equal work magnitudes would leave nothing for a useful net output. The inlet temperatures differ.'},
        {text: 'Both undergo the same absolute temperature change.', feedback: 'Equal temperature changes at fixed cp would also imply equal work magnitudes. Pressure ratios constrain temperature ratios.'},
        {text: 'They reverse the pressure ratio at the same k along isentropic paths.', feedback: 'With the same exponent, inverting the pressure ratio inverts the temperature ratio. The temperature changes still depend on where each path begins.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'An insulated internal regenerator preheats compressed air with turbine exhaust. Keep both device inlet temperatures and pressure ratios fixed and neglect pressure losses. What happens to net shaft work and external heat input?',
      options: [
        {text: 'Both rise.', feedback: 'The compressor and turbine states remain fixed. Recovered exhaust heat replaces some energy formerly supplied from outside.'},
        {text: 'Net shaft work stays fixed and external heat input falls.', feedback: 'The exhaust is hotter than the compressed air. Its heat can raise the air temperature before the heater without altering either shaft contribution.'},
        {text: 'Net shaft work falls and heat input stays fixed.', feedback: 'Heat recovery happens downstream of the turbine. With the specified inlet and pressure ratios the turbine sees the same expansion.'},
      ],
      correct: 1,
    },
  },
  {
    week: '13', example: 3, after: 1,
    start: {
      prompt: 'For a steady single-loop refrigerator with negligible line losses, which path through the four stated values traces the heat taken from the cooled space?',
      options: [
        {text: 'From the fourth value back to the first.', feedback: 'The fluid leaves the expansion device at state 4 and returns to the compressor at state 1 after absorbing heat.'},
        {text: 'From the first value to the second.', feedback: 'The compressor enlarges the incoming vapor’s enthalpy using shaft work. That increase has a different source.'},
        {text: 'From the second value to the third.', feedback: 'This large enthalpy drop occurs in the condenser, where the refrigerant sheds heat to the warmer surroundings.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Suppose extra cooling before throttling lowers both 250 kJ/kg readings to 230 kJ/kg, with compressor states fixed. How would the required mass flow change for the same load?',
      options: [
        {text: 'It stays fixed because the valve has no enthalpy drop.', feedback: 'The inlet enthalpy to the evaporator still changes, so each kilogram absorbs a different amount there.'},
        {text: 'It falls by about 11%.', feedback: 'Each kilogram now takes up 180 kJ. The flow ratio is 160/180 because the cooling duty stays fixed.'},
        {text: 'It rises by 12.5%.', feedback: 'The cooling effect per kilogram rises by that fraction. The required mass flow changes in the opposite direction.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 3, after: 1,
    start: {
      prompt: 'The ± values are hard bounds. Which combination would push the residual, defined as input minus all outputs, as far positive as possible?',
      options: [
        {text: 'Raise all four readings to their upper limits.', feedback: 'Increasing an output works against the increase in input because each output is subtracted.'},
        {text: 'Raise the input and lower only the largest output.', feedback: 'Even a smaller output enters the balance with coefficient −1. Lowering either of the other readings also increases the residual.'},
        {text: 'Raise the input and lower all three outputs.', feedback: 'With independent allowable intervals, each of these changes moves the residual in the same direction.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A reference check now fixes the heat input at exactly 4000 kW. Can the three remaining output bounds still close the balance?',
      options: [
        {text: 'Yes, but only at the three lower limits.', feedback: 'The residual needs a 50 kW increase. The output bounds together offer exactly 50 kW when all three fall as far as allowed.'},
        {text: 'Yes, using only the useful-heat adjustment.', feedback: 'The useful-heat reading can drop by 30 kW, leaving 20 kW to recover elsewhere.'},
        {text: 'No, because the largest single output bound is 30 kW.', feedback: 'Several outputs can vary simultaneously. The relevant limit is the combined change available across the three readings.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
