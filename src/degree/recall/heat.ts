import figures02 from '../figures/returns/heat/02'
import figures03 from '../figures/returns/heat/03'
import figures04 from '../figures/returns/heat/04'
import figures08 from '../figures/returns/heat/08'
import figures12 from '../figures/returns/heat/12'
import figures13 from '../figures/returns/heat/13'
import figures14 from '../figures/returns/heat/14'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:4, objective:"Use a surface heat flux and a whole-body balance without confusing rate with stored energy.",
    checks:[
      decide("A component generates 24 W continuously and is insulated on every surface. It has finite positive heat capacity, no phase change and no other energy transfer. Which claim fits the energy balance?", [
          ["It must reach a uniform steady temperature.","Insulation removes the exit path. Internal conduction alone cannot carry energy out."],
          ["Stored thermal energy increases at 24 J/s.","The source remains active while the boundary transfers zero heat."],
          ["The generation rate must fall to zero at the insulated surface.","The boundary condition specifies normal heat flux. It does not set the volumetric source."],
        ], 1, "Enclose the entire component in the balance.", [
          text("The net outward surface flux is zero. The integrated generation rate remains positive."),
          text("The storage rate therefore equals 24 W. A finite steady state would require an energy sink or a change in generation."),
        ], "After 10 s the component has gained 240 J regardless of how temperature varies internally."),
      numerical("A body generates 36 W. At one instant its only exposed area of 0.040 m² transfers 650 W/m² uniformly outward. Other surfaces are insulated. With no additional energy terms, what is the signed rate of thermal energy storage? Positive means accumulation.",
        "Storage rate", "W", 10, .005,
        "Convert the loss per unit area to a rate for the entire boundary.", [
          text("The outward heat rate is 650 × 0.040 = 26 W. This term leaves the body."),
          text("Subtracting it from 36 W generation leaves +10 W in storage."),
        ], "To reach zero storage at the same generation and area, the outward flux would need to rise to 900 W/m².",
        [[26, "This is the heat rate leaving the body. Storage is the remainder after that loss."]]),
    ]
  },
  {
    drawings:figures02,
    week:"02", anchor:4, objective:"Use the changing conduction area of a cylinder when comparing thermal resistances.",
    checks:[
      numerical("A 1.0 m pipe section has two concentric insulation layers. The inner layer spans radii 8 to 16 mm and has conductivity 0.08 W/(m·K). The outer spans 16 to 32 mm at 0.04 W/(m·K). The innermost surface is 45 K hotter than the outermost. Assume steady radial conduction, perfect contact, no generation and insulated ends. Find the outward heat rate.",
        "Heat rate", "W", 10.877664340385266, 0.01,
        "The same heat rate passes through both layers. Compare their radius ratios before deciding where the given temperature drop occurs.", [
          text("Each layer doubles the radius. The logarithms match, but the outer conductivity is half the inner value.", String.raw`R_1=\frac{\ln 2}{2\pi(1.0)(0.08)},\qquad R_2=2R_1`),
          text("The same rate passes through both layers, so the outer drop is twice the inner drop. The 45 K total splits into 15 K inside and 30 K outside."),
          text("Use the inner layer alone with its 15 K drop. The rate is 2π × 1.0 × 0.08 × 15/ln 2 ≈ 10.878 W."),
        ],
        "Across the outer layer, 2π × 1.0 × 0.04 × 30/ln 2 gives the same heat rate. A different result would imply storage or an unmodeled heat path.",
        [[32.6329930211558, "That gives the inner layer the entire temperature drop. The outer layer also has a finite resistance."]]),
      decide("Two concentric layers have equal conductivity and length. One spans radii 5 to 10 mm and the other 10 to 20 mm. Under steady outward radial heat flow with no generation or contact resistance, which layer has the larger temperature drop?", [
          ["The outer layer, because it is twice as thick","The area available to conduction also increases outward."],
          ["The inner layer, because its area is smaller","The inner layer is also thinner. The radius ratio controls the integrated resistance."],
          ["The drops are equal","Each layer has a radius ratio of two and carries the same rate."],
        ], 2, "Compare the logarithms of the outer-to-inner radius ratios.", [
          text("Radial resistance for each layer is proportional to ln(r₂/r₁) for the same length and conductivity."),
          text("Both radii double within their respective layers. Equal series heat rates and equal resistances give equal drops."),
        ], "Heat flux per area still decreases outward even though the total heat rate is constant."),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:2, objective:"Identify the correct conduction length and surface heat flux in a symmetric heat-generating wall.",
    checks:[
      decide("A very wide slab of full thickness 2L has constant thermal conductivity and generates heat uniformly at rate q per unit volume. Both faces are at the same fixed temperature. In steady one-dimensional conduction, what heat flux leaves each face?", [
          ["qL","Each side removes half of the heat generated per unit face area."],
          ["2qL","That is the total produced per unit area across the full slab, shared by both faces."],
          ["qL/2","This would remove only half the total generation once both faces are counted."],
        ], 0, "Locate the plane with zero heat flux by symmetry.", [
          text("Uniform generation, uniform conductivity and equal face temperatures make the profile symmetric. No heat crosses the center plane."),
          text("Each half-slab has volume L per unit surface area and generates qL per unit area. All of it exits the neighboring face."),
        ], "Summing the two face fluxes gives 2qL, the generation integrated through the full thickness."),
      numerical("A wide wall 30 mm thick generates heat at 4.0 MW/m³. Both faces stay at 45 °C. Conductivity is 15 W/(m·K). For steady one-dimensional conduction with constant properties, find the center temperature.",
        "Center temperature", "°C", 75, .005,
        "The conduction distance to either face is half the thickness.", [
          text("From the symmetry plane the flux rises linearly from zero to 4.0 × 10⁶ × 0.015 = 60,000 W/m² at the face."),
          text("The average heat flux over this half is 30,000 W/m². The temperature drop is 30,000 × 0.015/15 = 30 K, placing the center at 75 °C."),
        ], "The center must be the maximum because it generates heat and has zero temperature slope by symmetry.",
        [[165, "Using the full thickness in the half-slab temperature rise multiplies that rise by four."]]),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:3, objective:"Separate a fin’s efficiency from its effectiveness relative to the bare base area it replaces.",
    checks:[
      numerical("A straight insulated-tip fin has 0.012 m² of active surface, occupies 0.00060 m² of base and operates at efficiency 0.65. Use the same convection coefficient and base-to-air temperature difference for the original bare patch. Find fin effectiveness, the ratio of actual fin heat rate to that of the replaced patch.",
        "Effectiveness", "", 13, .005,
        "The reference area for efficiency differs from the footprint used for effectiveness.", [
          text("Actual heat rate equals 0.65 times the ideal isothermal-fin rate. The footprint without a fin transfers heat over only 0.00060 m²."),
          text("The ratio is 0.65 × 0.012/0.00060 = 13. Common convection and temperature factors cancel."),
        ], "The ratio is below the isothermal area ratio of 20. It can still exceed one by a wide margin.",
        [[.65, "This is the fraction of the ideal fin rate. The requested reference is the much smaller bare footprint."]]),
      decide("A fin has efficiency below one and effectiveness above one at a specified base temperature. Which interpretation is consistent?", [
          ["It violates energy conservation because effectiveness exceeds one.","The effectiveness compares two different surface configurations, not output energy divided by input energy."],
          ["It transfers more heat than the replaced patch but less than an isothermal fin.","The two ratios use different comparison heat rates."],
          ["It transfers less than the bare patch because efficiency is below one.","The efficiency denominator assumes the entire fin is at base temperature."],
        ], 1, "Write the denominator for each ratio explicitly.", [
          text("Efficiency below one means actual fin heat transfer is less than the ideal rate over its full active area."),
          text("Effectiveness above one means that same actual rate exceeds what the covered base patch would transfer alone."),
        ], "A fin of twice the bare area and 75% efficiency gives effectiveness 1.5 under equal h and temperature difference."),
    ]
  },
  {
    week:"05", anchor:4, objective:"Find the actual equilibrium of a powered lumped body before predicting its transient.",
    checks:[
      decide("A small uniform enclosure dissipates 15 W and loses heat to 20 °C air through a fixed total conductance of 3 W/K. It starts at 40 °C, and the power stays on. Where does its temperature tend?", [
          ["20 °C","At ambient temperature the model removes no heat, so the 15 W source would still warm the enclosure."],
          ["35 °C","The 15 W generation must be divided by conductance to obtain a temperature rise."],
          ["25 °C","A 5 K rise drives exactly 15 W of heat loss."],
        ], 2, "Set the storage rate equal to zero while retaining the internal source.", [
          text("At equilibrium the loss 3(T − 20) watts must balance 15 W. That places equilibrium at 25 °C."),
          text("The initial temperature is higher, so the body cools toward 25 °C. Positive heat capacity makes that equilibrium attracting."),
        ], "At the initial 40 °C, loss is 60 W and storage is −45 W, consistent with cooling."),
      numerical("A lumped controller with constant heat capacity loses heat to 20 °C air through a fixed 4 W/K conductance. At 55 °C its internal dissipation drops to 40 W and stays there. After 45 s its temperature is 45 °C. With no other heat paths, how long from the power change does it take to cool to 35 °C?",
        "Elapsed time", "s", 141.77970463892055, 0.05,
        "Find the temperature at which the reduced source balances heat loss. What fraction of the initial excess remains after 45 s?", [
          text("The controller settles 40/4 = 10 K above the room, at 30 °C. Its initial 25 K excess above equilibrium falls to 15 K in 45 s."),
          text("Use the observed decay ratio to determine the time constant. The target leaves 5 K of the original 25 K excess.", String.raw`e^{-45\,\mathrm{s}/\tau}=\frac{15}{25},\qquad \tau=\frac{45\,\mathrm{s}}{\ln(25/15)}`),
          text("The total elapsed time is τ ln 5 ≈ 141.78 s."),
        ],
        "Over two intervals of 45 s the excess falls to 25 × 0.6² = 9 K. A third leaves 5.4 K. The target should be reached shortly after 135 s.",
        [[90, "That assumes a constant cooling rate. The reduced loss as temperature falls makes the next 10 K drop take longer."]]),
    ]
  },
  {
    week:"06", anchor:2, objective:"Scale a diffusion transient by penetration distance relative to the solid’s dimensions.",
    checks:[
      numerical("A sudden surface temperature change acts on a thick solid with constant diffusivity 6.25 × 10⁻⁶ m²/s. Define the comparison length as 2√(αt). When does this length first equal 30 mm?",
        "Time", "s", 36, .005,
        "The factor two is outside the square root.", [
          text("Set √(αt) equal to half the requested length, 0.015 m."),
          text("Then t = 0.015²/(6.25 × 10⁻⁶) = 36 s. This length is a scaling measure, not a sharp thermal front."),
        ], "At four times this time the comparison length would double.",
        [[144, "This equates √(αt) alone to 30 mm. The specified length includes a factor of two."]]),
      decide("A slab is initially uniform. One face undergoes a sudden temperature change and the opposite face stays at its starting temperature. A semi-infinite estimate was suitable at early times. What change most directly calls that approximation into question?", [
          ["The diffusion length grows comparable to the slab thickness.","The distant boundary can then influence the predicted profile."],
          ["The first few depth measurements differ from each other.","A spatial gradient is expected in a transient half-space problem."],
          ["The initial surface step is made smaller with the same constant properties.","Changing step size scales the temperature departure but leaves the normalized diffusion length unchanged."],
        ], 0, "Which physical boundary was discarded in the approximation?", [
          text("A semi-infinite treatment omits the boundary at finite depth. Its validity depends on observation depth, elapsed time and the error allowed."),
          text("Once the diffusion length is comparable with thickness, compare against a finite-slab solution with the actual back-face condition."),
        ], "Doubling thickness at the same diffusivity multiplies the time to a given length ratio by four."),
    ]
  },
  {
    week:"07", anchor:3, objective:"Integrate a spatially varying convective coefficient over the actual heated area.",
    checks:[
      decide("A theoretical flat-plate correlation gives local h proportional to 1/√x from the leading edge to L. The width is constant and the wall is warmer than the stream by a fixed amount. Which half transfers more heat to the stream?", [
          ["The downstream half because more flow has contacted the wall","The local heat flux is lower over that entire half."],
          ["The two halves transfer equal heat because their areas match","Their local coefficients differ, so equal areas do not imply equal heat rates."],
          ["The upstream half because the local coefficient is larger","The integrable leading-edge peak gives the first half about 71% of the total."],
        ], 2, "Compare the two integrals of x raised to −1/2.", [
          text("For constant width and temperature difference the heat up to x is proportional to 2√x."),
          text("The fraction up to L/2 is √(1/2) ≈ 0.707. The downstream half transfers the remaining 0.293."),
        ], "Although the ideal local law diverges at the edge, its integral is finite."),
      numerical("Over a 1 m long isothermal surface of width 0.40 m, a model gives h(x) = 18 + 12x W/(m²·K), with x entered in meters. Air is uniformly 25 K cooler. Ignoring edge and back losses, find the total front-face heat transfer rate.",
        "Heat rate", "W", 240, .05,
        "The local value moves linearly between the endpoint values.", [
          text("The area-average coefficient is (18 + 30)/2 = 24 W/(m²·K) because width is uniform."),
          text("Multiply by area 0.40 m² and temperature difference 25 K. The heat rate is 240 W."),
        ], "Using the two extreme coefficients everywhere would bound the rate between 180 and 300 W.",
        [[300, "The 30 W/(m²·K) coefficient applies only at the trailing edge. Earlier strips have lower values."]]),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:3, objective:"Use the exponential bulk-temperature approach to a constant wall, including the diminishing return of added area.",
    checks:[
      numerical("A single-phase stream enters an isothermal tube at 20 °C. The wall is at 80 °C. At steady operation the outlet is 50 °C. A second identical tube in series has the same wall temperature, mass flow, heat capacity and constant heat-transfer coefficient. Find the second outlet temperature, neglecting losses.",
        "Second outlet", "°C", 65, .005,
        "What fraction of the wall-to-bulk gap survives each tube?", [
          text("The first tube reduces the gap from 60 K to 30 K. Under constant wall temperature each identical stage multiplies that gap by the same exponential factor."),
          text("The second tube leaves 15 K, placing the outlet at 80 − 15 = 65 °C."),
        ], "The second rise is 15 K, only half the first. The wall-to-stream driving difference has diminished.",
        [[80, "Adding another 30 K assumes constant heat input per tube. The specified wall temperature fixes a diminishing driving force."]]),
      decide("A uniform tube is heated with a prescribed constant positive wall heat flux. Mass flow and specific heat stay constant. With steady single-phase flow and no external losses, how does bulk temperature vary along the heated length?", [
          ["It rises linearly with distance.","Equal lengths add equal heat to the same heat-capacity rate."],
          ["It approaches a fixed wall temperature exponentially.","That result assumes a specified uniform wall temperature, a different boundary condition."],
          ["It stays fixed after the velocity profile develops.","A developed velocity profile does not eliminate the ongoing heat input."],
        ], 0, "Balance an incremental tube length with constant wetted perimeter.", [
          text("Heat input per length is wall heat flux times perimeter. The bulk enthalpy rate changes by this amount per length."),
          text("Dividing by mass flow times specific heat gives a constant positive bulk temperature gradient."),
        ], "A second identical length gives the same additional rise while the assumed single-phase conditions hold."),
    ]
  },
  {
    week:"09", anchor:1, objective:"Screen for buoyancy with a consistent length and keep the direction of the imposed flow in view.",
    checks:[
      decide("A heated vertical channel carries a downward air stream. At the operating point the magnitude of Gr/Re² is about one, with both groups based on the channel height. Which starting model best captures the wall flow?", [
          ["Forced flow with negligible buoyancy","The competing accelerations have comparable scales here."],
          ["Mixed flow with aiding buoyancy","Air rising beside the warm wall travels against the imposed stream."],
          ["Mixed flow with opposing buoyancy","The warmed air tends to rise as the fan drives air down."],
        ], 2, "Compare the tendency of a warm parcel with the fan direction.", [
          text("The ratio compares a buoyancy acceleration with the inertia scale. A value near one leaves both in the balance."),
          text("The wall heats adjacent air and reduces its density. Its upward tendency opposes the downward throughflow."),
        ], "Reversing the fan changes the interaction even if the magnitude of the ratio stays fixed."),
      numerical("A fan cools a vertical panel. At 0.60 m/s the panel has Gr/Re² = 0.45. For the same positive temperature excess, fixed properties and unchanged length, what speed gives Gr/Re² = 0.050?",
        "Speed", "m/s", 1.8, .002,
        "Only the Reynolds number changes with fan speed in this test.", [
          text("At fixed Gr the target requires a ninefold increase in Re². Reynolds number itself grows in proportion to speed."),
          text("Multiply 0.60 m/s by √9 to get 1.80 m/s."),
        ], "Three times the speed gives nine times the inertia scale, reducing 0.45 to 0.050.",
        [[5.4, "Multiplying speed by nine would cut the ratio by a factor of 81. The speed appears squared."]]),
    ]
  },
  {
    week:"10", anchor:2, objective:"Apply view-factor reciprocity to the areas actually exchanging diffuse radiation.",
    checks:[
      numerical("A convex probe of total surface area 0.018 m² hangs alone inside a closed diffuse chamber with 2.4 m² of inner wall. Take the space between them as transparent and free of obstructions. What fraction of radiation leaving the wall reaches the probe directly, averaged over uniformly emitting wall area?",
        "Direct fraction", "", .0075, .00002,
        "Ask what fraction reaches the wall when leaving the convex probe.", [
          text("The probe sees no part of itself. All radiation leaving it reaches the wall on the first pass."),
          text("Reciprocity sets the two products of area and view factor equal.", String.raw`F_{w p}=\frac{A_p F_{p w}}{A_w}=\frac{0.018}{2.4}=0.0075`),
        ], "Only 0.75% of uniform wall emission reaches the probe directly, even though the probe sees wall in every outward direction.",
        [[1, "Unity is the factor in the other direction. The wall can also illuminate itself."]]),
      decide("A small flat diffuse emitter sends one quarter of its radiation directly to a receiver with twice the emitting area. A coating halves the receiver’s absorptivity while geometry and diffuse emission remain unchanged. What is the reverse view factor after coating?", [
          ["One eighth","The reverse fraction uses the larger area in the denominator. The coating leaves the rays’ geometry unchanged."],
          ["One sixteenth","Absorptivity can change deposited heat after arrival, without changing the fraction of rays reaching a surface."],
          ["One half","Reciprocity divides the forward factor by the receiver-to-emitter area ratio here."],
        ], 0, "Separate arrival at a surface from absorption by that surface.", [
          text("Geometric reciprocity gives one area times 0.25 equal to two areas times the reverse fraction."),
          text("The missing factor is 0.125. The new absorptivity changes the absorbed share of the incident radiation."),
        ], "Equal-area surfaces would have equal forward and reverse view factors, including after a coating change."),
    ]
  },
  {
    week:"11", anchor:2, objective:"Use the change in vapor mass fraction to account for latent heat in a saturated stream.",
    checks:[
      numerical("A condenser removes 9.0 kW from a steady 0.060 kg/s stream that enters with vapor quality 0.80. At the constant pressure the latent enthalpy is 300 kJ/kg. Neglect motion, height and shaft work. Find the outlet quality.",
        "Vapor mass fraction", "", .30, .001,
        "Find the mass of vapor condensed each second.", [
          text("Removing 9 kJ/s condenses 9/300 = 0.030 kg/s. The inlet carries 0.048 kg/s of vapor."),
          text("The remaining vapor flow is 0.018 kg/s. Divide by total flow to get 0.30."),
        ], "The quality has fallen by 0.50 and remains inside the two-phase interval.",
        [[.50, "Half the stream condenses. The inlet already contained liquid, so the condensed fraction differs from the remaining vapor fraction."]]),
      decide("In a steady evaporator, a pure-fluid inlet mixture of quality 0.40 receives 0.75 times the latent enthalpy per kilogram from a heater. Pressure stays fixed below critical. With negligible mechanical energy changes and no shaft work, what exits at equilibrium?", [
          ["A saturated mixture at quality 1.15","A mass fraction above one is impossible. The saturated-mixture enthalpy rule has ended."],
          ["Superheated vapor","Only 0.60 of a latent enthalpy is needed to reach dry saturation. Energy remains to raise vapor temperature."],
          ["Dry saturated vapor at unchanged temperature","Dry saturation occurs before the full heat input has been absorbed."],
        ], 1, "Compare input per kilogram with the liquid fraction still present.", [
          text("Choose saturated liquid as the reference enthalpy at this pressure. The outlet lies 1.15 latent enthalpies above that reference."),
          text("Saturated vapor lies exactly one latent enthalpy above it. Use single-phase vapor properties for the remaining increment."),
        ], "Reducing the input to 0.60 latent enthalpies puts the endpoint exactly on the saturation boundary."),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:1, objective:"Find the smaller heat-capacity rate and distinguish thermal effectiveness from a single stream’s temperature fraction.",
    checks:[
      decide("A steady insulated counterflow unit cools a stream from 90 to 60 °C. The cold stream warms from 20 to 80 °C. Both heat-capacity rates are constant. What thermal effectiveness follows?", [
          ["30/70","The hot stream has the larger capacity rate and undergoes the smaller change."],
          ["60/70","The cold stream has the smaller capacity rate. Its actual temperature rise is 60 K out of a possible 70 K."],
          ["60/30","The ratio of the stream temperature changes gives a capacity-rate ratio, which can exceed one."],
        ], 1, "Which side changes temperature more for the same heat rate?", [
          text("The two stream duties match. Warming by 60 K takes half the capacity rate required for cooling by 30 K."),
          text("Use that smaller cold-side rate in both actual and maximum duties. It cancels, leaving 60/70."),
        ], "Both terminal gaps are positive in counterflow. The cold outlet can be warmer than the hot outlet."),
      numerical("An insulated counterflow exchanger uses a hot stream at 110 °C with heat-capacity rate 0.9 kW/K. The cold inlet is at 30 °C and its rate is 1.5 kW/K. At steady effectiveness 0.75 with no phase change, find the cold outlet temperature.",
        "Cold outlet", "°C", 66, .02,
        "Compute the actual heat rate before converting to the cold-side temperature rise.", [
          text("Use the smaller rate to bound the duty. The maximum is 0.9 × 80 = 72 kW. The actual duty is 54 kW."),
          text("The cold stream rises 54/1.5 = 36 K, from 30 to 66 °C."),
        ], "The implied hot outlet is 50 °C. These outlets are feasible in counterflow with positive temperature differences at both ends.",
        [[90, "A 60 K rise applies to the lower-capacity side in magnitude. The cold stream here has a larger heat-capacity rate."]]),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:4, objective:"Determine an interface concentration by requiring one steady flux through resistances in series.",
    checks:[
      decide("Two plane layers in series carry the same nonzero steady diffusive flux of a dilute species. Assume one-dimensional diffusion alone. There is no reaction, no partition jump and no accumulation. The second layer is twice as thick with twice the constant diffusivity. How does the concentration drop split across the layers?", [
          ["Twice as much across the first","The lower diffusivity in the first layer increases its gradient, but its shorter length compensates."],
          ["Twice as much across the second","This would follow from thickness alone if both diffusivities were equal."],
          ["Equal drops across the two layers","Each layer has the same thickness-to-diffusivity ratio and carries the same flux."],
        ], 2, "Compare the drop needed to sustain the same molar flux through each layer.", [
          text("For a plane layer the concentration drop equals the steady diffusive flux times thickness divided by diffusivity."),
          text("Doubling both thickness and diffusivity preserves that product. With a continuous concentration at the interface, each layer takes half the drop."),
        ], "The second gradient is half as steep over twice the distance."),
      numerical("A gas film and a porous layer carry the same steady molar flux per area. Resistances on a common concentration basis are 40 and 120 s/m respectively. The outer gas concentration is 11 mol/m³ and the inner boundary is at 3 mol/m³. With no interface jump or reaction, find the concentration just after the gas film.",
        "Interface concentration", "mol/m³", 9, .003,
        "Which resistance lies between the high concentration and the interface?", [
          text("Define inward flux as positive. Total resistance is 160 s/m, giving an inward flux of 8/160 = 0.050 mol/(m²·s)."),
          text("The gas-film drop is 40 × 0.050 = 2 mol/m³. Subtract it from the gas value to get 9 mol/m³."),
        ], "The porous layer then takes the remaining 6 mol/m³, three times the gas-film drop.",
        [[5, "Subtracting the larger drop from 11 puts the larger resistance on the gas side. Follow the stated order."]]),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Carry bounded measurement and thermal-path errors through to the hottest component before judging a limit.",
    checks:[
      {...numerical("A sealed case reads 61 °C with an absolute error bounded by 1.5 K. A component sends its full 12 W through a steady component-to-case resistance between 0.40 and 0.55 K/W. The case reading refers to the cold end of this path. If all bounds can coincide, find the smallest upper bound on component temperature.",
        "Upper bound", "°C", 69.1, 0,
        "Consider a thermometer reading low and a path with the greatest temperature drop.", [
          text("The warmest case consistent with the reading is 62.5 °C. The largest component rise is 12 × 0.55 = 6.60 K."),
          text("Add the rise to the case temperature. The largest allowed component value is 69.1 °C."),
        ],
        "At zero dissipation this bound would collapse to 62.5 °C. Resistance uncertainty contributes only under load.",
        [[66.1, "This uses the coolest possible case with the largest path resistance. A low-reading sensor allows a warmer case."]]),context:"specified limit",
        limitFeedback:{
          below:"This would miss the warmest permitted combination. Start from the highest case temperature the reading allows and add the largest possible thermal rise.",
          above:"This bound goes above the warmest possible component temperature. Combine the warm case endpoint and the largest resistance once each.",
        }},
      decide("A test rule requires a chip to stay at or below 85 °C throughout a loaded run. The hottest sample consistent with the logged readings and all stated thermal corrections lies between 81 and 84 °C. Samples are 30 s apart and short power bursts can fall between them. What does the record establish?", [
          ["The sampled points meet the limit.","The bounds cover samples. Without a bound on the intervening peaks they leave the full run unresolved."],
          ["The whole run meets the limit.","A burst between samples might produce a peak beyond the largest recorded value."],
          ["An excursion above 85 °C occurred.","The gaps make an excursion possible. They do not require one."],
        ], 0, "Compare the times covered by the uncertainty statement with the times covered by the rule.", [
          text("At the logged instants even the upper bound is below the limit. A temperature history with a narrow peak could produce those same samples."),
          text("To assess the full run, bound the intervening rise from the power history and thermal response or resolve it directly in time."),
        ], "A documented intersample rise of at most 1 K above the warmer adjacent sample would close this gap for a run bounded by samples."),
    ]
  },
] satisfies RecallPair[]
