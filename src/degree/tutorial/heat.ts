import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 3, after: 1,
    start: {
      prompt: 'Assume a plane slab with its right face at larger x. If you sketched the heat-flux vector at both faces in one common coordinate system, how would the two arrows point?',
      options: [
        {text: 'They would point outward from the slab on both sides.', feedback: 'That pattern would require an interior temperature maximum or another heat source. The given gradient has the same sign throughout.'},
        {text: 'They would both point toward decreasing x.', feedback: 'Temperature rises in that direction. Passive conduction carries energy toward the cooler side.'},
        {text: 'They would both point toward increasing x.', feedback: 'The negative slope makes the left side hotter at every pair of neighboring positions. The conductive flux points down that temperature gradient.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Each face has area 0.020 m², with no other heat paths. What does summing the outward heat rates tell you?',
      options: [
        {text: 'The total heat loss is 120 W.', feedback: 'Adding two magnitudes disregards that one face admits energy. Use the outward normal at each face.'},
        {text: 'The net heat loss is zero.', feedback: 'The left normal gives a negative outward rate and the right a positive one. The rates cancel in the balance.'},
        {text: 'The net heat loss is 60 W.', feedback: 'This is the through-rate at either section. The net rate also includes the energy entering from the left.'},
      ],
      correct: 1,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'Assume steady radial conduction with no internal source or end losses. What change from plane-wall conduction makes the radial resistance depend on a logarithm?',
      options: [
        {text: 'The heat rate through a cylindrical surface must increase with radius.', feedback: 'At steady state without sources, any increase of total rate between surfaces would leave an energy imbalance.'},
        {text: 'Each thin cylindrical layer has a different area normal to the heat flow.', feedback: 'The available area grows as 2πrL. Integrating resistance through the insulation must account for that change.'},
        {text: 'The temperature must vary linearly because the conductivity stays fixed.', feedback: 'Constant conductivity relates gradient to local flux. The flux can still vary because the area changes with radius.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keeping conductivity and length fixed, which additional shell contributes the same resistance as the original 10 to 20 mm layer?',
      options: [
        {text: 'A layer from 20 to 40 mm.', feedback: 'Each shell doubles its inner radius. The logarithm of that ratio is the same for both, despite the different thicknesses.'},
        {text: 'A layer from 20 to 30 mm.', feedback: 'This repeats the thickness, but at larger circumference. A radius ratio of 1.5 gives less resistance than a ratio of two.'},
        {text: 'A layer from 20 to 25 mm.', feedback: 'This shell is thinner and farther from the axis. Both effects make its resistance smaller.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'Assume one-dimensional conduction, uniform generation and identical cooling on the two broad faces. What sets the heat rate leaving one face per square meter at steady state?',
      options: [
        {text: 'Half the generation per square meter of plate footprint.', feedback: 'Symmetry splits the total equally. With the source fixed, the face temperatures adjust to drive that rate into the air.'},
        {text: 'The full generation per square meter of plate footprint.', feedback: 'That would send all the heat to one face. The two identical faces have equal outward rates.'},
        {text: 'The ratio of the conductivity to half the plate thickness.', feedback: 'That ratio gives a conductance per unit area. The temperature profile must adjust to carry the power released by the source.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Now double only the conductivity while keeping generation and cooling conditions fixed. Which temperatures change?',
      options: [
        {text: 'Both the face rise above air and the internal rise halve.', feedback: 'The same heat must cross the same external conductance. The required temperature drop through the air film is unchanged.'},
        {text: 'Only the face temperature falls.', feedback: 'The outward heat flux and h still specify the same face temperature. The conductivity change acts inside the solid.'},
        {text: 'The face stays fixed and the internal rise halves.', feedback: 'The internal gradient needed for a given flux falls in inverse proportion to conductivity. The external drop stays at 40 K.'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 2, after: 1,
    start: {
      prompt: 'As the insulated-tip fin grows longer at fixed base temperature, why should the added lateral area give progressively smaller heat gains?',
      options: [
        {text: 'The local convection coefficient must fall with distance.', feedback: 'The comparison fixes h. The reason for diminishing returns has to lie in another term of the convection law.'},
        {text: 'Each new section must conduct heat from the insulated tip.', feedback: 'Heat enters at the warm base. The tip has zero conductive flux through its end face, so it cannot supply the new section.'},
        {text: 'More of the added area lies near the air temperature.', feedback: 'A longer conduction path leaves less temperature difference available to drive convection near the end.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Could a fin longer than the proposed 40 mm ever double the heat rate of the 20 mm fin under this same model?',
      options: [
        {text: 'Yes, once the length reaches four times its original value.', feedback: 'The area would quadruple, but the rate approaches a finite limit as the outer surface approaches the air temperature.'},
        {text: 'No, even the infinite-length ratio is only about 1.31.', feedback: 'The hyperbolic tangent approaches one. Relative to the original tanh(1), the limiting ratio is 1/tanh(1).'},
        {text: 'Yes, because the tip has no heat loss.', feedback: 'The insulated end removes one path for heat transfer. It cannot make the lateral temperature difference uniform along an arbitrarily long fin.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 3, after: 1,
    start: {
      prompt: 'Before solving for time, how can you test whether the 40 °C threshold is reachable under this constant-coefficient model?',
      options: [
        {text: 'Compare the stored energy at 40 °C with the energy generated in one second.', feedback: 'The heat capacity affects the time needed to warm up. One arbitrary second does not determine the final temperature.'},
        {text: 'Compare the ongoing generation with the heat loss evaluated at 40 °C.', feedback: 'If generation still exceeds loss there, the package continues warming through the threshold. The loss increases monotonically with temperature.'},
        {text: 'Compare generation with the initial heat loss at 25 °C.', feedback: 'That checks whether warming starts. As temperature rises, the loss can catch up with generation before the threshold is reached.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The internal power is reduced to 60 W, with all other data fixed. When would the ideal model first reach exactly 40 °C?',
      options: [
        {text: 'Only in the limit of infinite time.', feedback: 'At 40 °C the loss would exactly balance 60 W. Starting below this equilibrium leaves a positive, exponentially shrinking temperature gap at every finite time.'},
        {text: 'After three time constants, 180 s.', feedback: 'Three time constants close about 95% of the gap. The last 5% keeps the package below the exact target.'},
        {text: 'After 60 s because 3,600 J raises the package by 15 K.', feedback: 'That calculation uses the full source power to warm the package. As the package heats up, it also loses heat to the air.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 3, after: 1,
    start: {
      prompt: 'In the plane-wall expansion, each mode contains a time factor exp(−λ²Fo). Why might the first mode represent the center well at Fo = 1 but poorly just after cooling begins?',
      options: [
        {text: 'Larger eigenvalues make the higher modes fade faster as time passes.', feedback: 'At very small Fourier number the exponential factors are all near one for any fixed set of modes. Their combined contribution helps recover the initial field.'},
        {text: 'The higher modes vanish at the center for every time.', feedback: 'The symmetric wall modes contain cos(λX), which equals one at X = 0 even for the second mode. Their decay has to come from the time factor.'},
        {text: 'The first coefficient always equals the initial center ratio.', feedback: 'The listed coefficient is greater than one. The complete expansion recovers the original uniform condition.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Suppose your maximum acceptable error in the center temperature ratio is 0.001. Which check uses the available data to assess truncation?',
      options: [
        {text: 'Declare the estimate valid whenever the first term is less than one.', feedback: 'Falling within physical bounds is useful, but it does not measure how much the omitted terms might change the result.'},
        {text: 'Compare the available second-mode magnitude with the required ratio tolerance.', feedback: 'The second coefficient and decay constant let you estimate the next correction. A small second term is useful evidence, though bounding the whole omitted tail requires further analysis.'},
        {text: 'Treat the difference between the first coefficient and one as the current error.', feedback: 'That comparison applies to the initial profile before decay. At Fo = 1 each mode has its own exponential weight.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'The thermal boundary layer starts at the upstream edge of this plate. Which coefficient belongs in a calculation of total heat from the whole face?',
      options: [
        {text: 'The local coefficient at the trailing edge.', feedback: 'The layer has grown along the plate. That downstream value misses the larger gradients closer to the leading edge.'},
        {text: 'The leading-edge coefficient, because this is where fresh air arrives.', feedback: 'The leading-edge estimate is highly localized and can become singular in an ideal model. It cannot represent the full area.'},
        {text: 'The area-averaged coefficient over the flow length.', feedback: 'At uniform surface and stream temperatures, integrating the local heat flux is equivalent to using the area average times the common temperature difference.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose an identical plate is placed alongside this one to double width, with the same flow length and negligible edge effects. Which prediction follows?',
      options: [
        {text: 'The total heat rate doubles while the average coefficient stays fixed.', feedback: 'Each spanwise strip sees the same development length. Doubling the width adds an equal set of such strips.'},
        {text: 'The average coefficient falls and the total rate rises by √2.', feedback: 'That scaling belongs to doubling the streamwise development length. The supplied change affects only the span.'},
        {text: 'The heat rate stays fixed because the Nusselt number is unchanged.', feedback: 'The unchanged Nusselt number preserves the coefficient at fixed length and conductivity. Total area has still doubled.'},
      ],
      correct: 0,
    },
  },
  {
    week: '08', example: 3, after: 1,
    start: {
      prompt: 'At fixed wall temperature, why should equal downstream lengths add progressively less heat to the stream?',
      options: [
        {text: 'The heat-capacity rate falls as the fluid warms.', feedback: 'The given constant C keeps the same energy requirement per kelvin. A different factor reduces the rate of heating.'},
        {text: 'The gap between wall and bulk temperatures shrinks.', feedback: 'Each piece receives heat according to its local temperature gap. At fixed hP a smaller gap reduces the input per unit length.'},
        {text: 'The effective tube perimeter decreases downstream.', feedback: 'The product hP is fixed for this model. The reduction in transfer comes from the thermal driving difference.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A second tube doubles the heat-capacity rate while retaining the same inlet temperature, wall temperature, hP and target outlet. How should its required length change?',
      options: [
        {text: 'It should stay fixed because the same temperature ratio is required.', feedback: 'The target ratio stays fixed, but the length required for each fractional reduction in the gap depends on C.'},
        {text: 'It should halve because the stream transports twice as much energy per kelvin.', feedback: 'Transporting twice the heat for the same rise requires more heat-transfer surface when the local conductance per length is fixed.'},
        {text: 'It should double to keep the same length relative to C/(hP).', feedback: 'The temperature equation scales distance by C/(hP). Doubling C doubles that length for any given inlet-to-outlet ratio.'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 3, after: 1,
    start: {
      prompt: 'The given air motion is upward. In the buoyancy model for air next to a warm vertical panel, how does it interact with the naturally driven motion?',
      options: [
        {text: 'The flow aids the rising layer of warmer, less dense air.', feedback: 'Heating lowers the near-wall air density at the same pressure. The resulting upward buoyancy aligns with the imposed flow.'},
        {text: 'The flow opposes the descending layer of warmer air.', feedback: 'The near-wall air is lighter than its surroundings. Descending natural flow would be associated with a sufficiently cool surface.'},
        {text: 'It eliminates buoyancy because the air is already moving.', feedback: 'An imposed flow can dominate the balance, but the temperature-driven density difference remains present.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If the same fan speeds are directed downward, what does a comparison using only the positive magnitude gβ|ΔT|L/U² miss?',
      options: [
        {text: 'The comparison would still distinguish both directions because U changes sign.', feedback: 'Squaring the signed velocity removes that sign. The magnitude alone is identical in the two orientations.'},
        {text: 'The comparison would now predict zero buoyancy.', feedback: 'The warm wall still tends to drive air upward. Reversing a fan leaves the imposed temperature difference intact.'},
        {text: 'The same ratio magnitudes now describe opposing flow instead of aiding flow.', feedback: 'The squared-speed denominator retains the relative strength of the effects. Direction must enter the interpretation or correlation choice separately.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'With just the two stated surfaces, why can their view factors toward one another differ?',
      options: [
        {text: 'The surfaces must have different temperatures.', feedback: 'View factors depend on geometry and orientation. Temperatures affect the energy exchanged but leave those geometric fractions unchanged.'},
        {text: 'Each fraction is referred to its own emitting area.', feedback: 'Reciprocity equates area times view factor in both directions. The two source areas differ substantially.'},
        {text: 'The object must have a higher emissivity than the wall.', feedback: 'Emissivity influences emitted power per unit area. View factors describe direct geometric exchange regardless of the surface emissivities.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Imagine doubling the object area to 0.20 m² while it remains convex and fully enclosed within the same wall. What happens to the fraction leaving the wall that returns directly to the wall?',
      options: [
        {text: 'It falls to 0.90.', feedback: 'All rays leaving the convex object still strike the wall. Reciprocity makes the reverse fraction 0.20/2.0, leaving the rest for self-view.'},
        {text: 'It stays at 0.95 because the wall area has not changed.', feedback: 'Its area is unchanged, but the enlarged object occupies more of its view. The direct return fraction has to adjust.'},
        {text: 'It becomes zero because a surface cannot see itself.', feedback: 'A concave enclosure wall can see other parts of itself. Convexity rules out direct self-view only for the small object here.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'Assume the mixture stays at the same saturation pressure, with negligible shaft work, speed and elevation changes. Which mass is actually condensed per kilogram of through-flow?',
      options: [
        {text: 'The decrease in vapor mass fraction.', feedback: 'The stream already contains liquid at entry and still contains vapor at exit. Only the drop in vapor content represents new condensate.'},
        {text: 'The full inlet vapor mass fraction.', feedback: 'Some vapor remains in the outlet. Condensing all inlet vapor would call for a larger heat removal.'},
        {text: 'The full outlet liquid mass fraction.', feedback: 'Part of that liquid entered as liquid. Counting all of it would include material with no phase change.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If the same flow left as saturated liquid at this pressure, what extra cooling duty would the condenser need beyond the specified outlet case?',
      options: [
        {text: '0.90 kW.', feedback: 'This uses the liquid fraction present at the inlet. The extra load comes from the vapor still present at the original outlet.'},
        {text: '8.10 kW.', feedback: 'This is the entire duty to condense all inlet vapor. Part of it already goes toward the original quality change.'},
        {text: '1.80 kW.', feedback: 'The remaining vapor flow is 0.20 × 0.050 = 0.010 kg/s. Condensing that additional vapor releases 1.80 kW.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'In true counterflow, which temperature should you compare directly with the 80 °C water outlet to check the local heat-flow direction?',
      options: [
        {text: 'The oil outlet at 40 °C.', feedback: 'The two outlets sit at opposite ends. Comparing them directly would test a different arrangement.'},
        {text: 'The average oil temperature of 70 °C.', feedback: 'An average across the exchanger is not the oil temperature beside the water outlet. Heat transfer depends on the local difference.'},
        {text: 'The oil inlet at 100 °C.', feedback: 'The hottest oil meets the warm departing water at that end. This pairing checks whether heat can still flow toward the water locally.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The two end differences are equal. What driving difference should be used if the usual logarithmic mean appears to give zero divided by zero?',
      options: [
        {text: '20 K, the common difference.', feedback: 'The quotient has a removable limit as the terminal differences approach equality. A constant driving difference averages to itself.'},
        {text: 'Zero, because the terminal differences cancel.', feedback: 'Subtracting equal differences also makes the logarithm vanish. The resulting expression requires its limit, and heat is still crossing the wall.'},
        {text: '40 K, the sum of the differences.', feedback: 'The mean describes the driving difference along the full area. Adding the endpoint values would count it twice.'},
      ],
      correct: 0,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'What conversion connects a measured molar evaporation rate to the supplied latent heat in joules per kilogram?',
      options: [
        {text: 'Divide the molar rate by molar mass.', feedback: 'Dividing leaves squared moles in the numerator. The latent heat needs kilograms of evaporated material per second.'},
        {text: 'Multiply the molar rate by molar mass.', feedback: 'The moles cancel, leaving a mass rate compatible with the stated energy per kilogram.'},
        {text: 'Multiply the molar rate by the surface area again.', feedback: 'A molar rate already includes area. Another area factor would change the quantity without supplying a mass conversion.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Assume only 100 W is available for evaporation, with no additional heat path or storage at steady state. Is the calculated mass rate sustainable?',
      options: [
        {text: 'Yes, the mass-transfer coefficient alone sets the evaporation rate.', feedback: 'The coefficient describes transport for a specified concentration difference. Maintaining that difference at the surface also requires energy.'},
        {text: 'Yes, because at steady state the surface stores no energy.', feedback: 'Zero storage means the input has to cover the entire latent demand. There is no reserve to make up a persistent shortfall.'},
        {text: 'No, the latent duty would exceed the available input.', feedback: 'The calculated rate requires 129.6 W. With 100 W alone, the steady rate cannot exceed about 0.0000417 kg/s under this latent-heat model.'},
      ],
      correct: 2,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'Assume the case sees a large isothermal enclosure and rejects heat only by convection and radiation. At any trial case temperature above 300 K, how should the two paths enter the balance?',
      options: [
        {text: 'Evaluate both losses at that same case temperature, then add their rates.', feedback: 'Both paths leave the same exterior surface. Each contributes to the steady dissipation required from it.'},
        {text: 'Apply the full 50 W to convection first, then send it through radiation.', feedback: 'That would make the air film an intermediate stage in a series path. The surface radiates directly to the walls while also heating air.'},
        {text: 'Use the component hot-spot temperature for radiation and the case temperature for convection.', feedback: 'The enclosure walls see the case exterior. Heat from the internal component must first reach that surface.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Suppose the component-to-case resistance falls by 0.20 K/W, with the 50 W load and all exterior conditions fixed. How should the two steady temperatures respond?',
      options: [
        {text: 'Both fall by 10 K.', feedback: 'The case still has to reject 50 W through the same external paths. Reducing the internal drop does not reduce the case heat load.'},
        {text: 'Only the hot spot falls, by 10 K.', feedback: 'The external root is unchanged. The internal rise drops by 50 W times 0.20 K/W.'},
        {text: 'The case rises because a better internal path releases more heat.', feedback: 'At fixed steady power, both old and new paths transmit the full 50 W. They require different internal temperature differences.'},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
