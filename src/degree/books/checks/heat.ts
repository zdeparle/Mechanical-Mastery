import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "bergman",
    "section": "2.4",
    "page": 91,
    "end": 91,
    "viewer": 117,
    "focus": "In the boundary-condition table, distinguish a derivative taken through space from one taken through time.",
    "ask": "An electrically heated isotropic slab has perfectly insulated faces and uniform internal heat generation. A sensor on one face reports a rise of 0.20 K/s. A reviewer says insulation requires that reading to be zero. Is this objection justified?",
    "explain": "Insulation fixes the heat flux normal to the face. With positive conductivity it requires zero normal temperature gradient there. A slab heating uniformly at 0.20 K/s could have zero spatial gradient everywhere while storing the generated energy."
  },
  {
    "week": "02",
    "book": "bergman",
    "section": "3.1.4",
    "page": 117,
    "end": 118,
    "viewer": 143,
    "focus": "Read the interface temperature jump in terms of heat flux. Compare that definition with a resistance calculated from the heat rate of an entire joint.",
    "ask": "Joint A carries 30 W across 30 cm² with a 3 K contact drop. Joint B carries 50 W across 15 cm² with a 5 K drop. Assume steady uniform conduction through each contact. Which joint has the higher conductance per unit area?",
    "explain": "Each whole joint has a thermal resistance of 0.10 K/W. B provides the same conductance through half the area, so its conductance per area doubles. The values are about 3330 and 6670 W/(m²·K) for A and B respectively."
  },
  {
    "week": "03",
    "book": "bergman",
    "section": "4.4.3",
    "page": 243,
    "end": 244,
    "viewer": 269,
    "focus": "Follow the heat paths into a finite volume before assembling a row of temperature coefficients. Keep each contribution signed.",
    "ask": "A steady 62 °C cell connects to a 50 °C neighbor through 2 W/K and to a 70 °C neighbor through 1.5 W/K. A solver lists an 8 W internal source and no other paths. What additional input would close the balance without changing the temperatures?",
    "explain": "The cooler neighbor takes 24 W and the warmer one supplies 12 W. The cell therefore needs 12 W of generation in total. Another 4 W would close the balance, so the displayed row has a genuine residual."
  },
  {
    "week": "04",
    "book": "bergman",
    "section": "3.6.5",
    "page": 170,
    "end": 171,
    "viewer": 196,
    "focus": "Identify which part of a finned surface stays at the base temperature. Watch the area used in each efficiency definition.",
    "ask": "A heat sink has 0.010 m² of exposed isothermal base and 0.050 m² of exposed fins. Each fin root is at the base temperature. At a common h of 30 W/(m²·K) and a base excess of 40 K the assembly removes 54 W by convection alone. Does that demonstrate an area-weighted fin efficiency of 75%?",
    "explain": "The bare portion removes 12 W, leaving 42 W for the fins. Isothermal fins would remove 60 W, so the area-weighted fin efficiency is 70%. The 75% value belongs to the entire surface because 54 W is three quarters of 72 W."
  },
  {
    "week": "05",
    "book": "bergman",
    "section": "5.2",
    "page": 284,
    "end": 285,
    "viewer": 310,
    "focus": "For the lumped temperature screen, identify the area that actually exchanges heat with the fluid. A mounting change can alter that area.",
    "ask": "An 8 mm plate with conductivity 2 W/(m·K) originally cools on both broad faces at h = 30 W/(m²·K). One face is then insulated. Neglect edge effects and require h(V/A)/k ≤ 0.10 with A the cooled area. Does the plate pass after the change?",
    "explain": "Volume divided by cooled area grows from 4 to 8 mm. The screening value rises from 0.060 to 0.120. The new mounting fails this rule, so a spatial temperature calculation may be needed."
  },
  {
    "week": "06",
    "book": "bergman",
    "section": "5.10.1",
    "page": 331,
    "end": 332,
    "viewer": 357,
    "focus": "Check how each neighboring node reduces the weight on the old center temperature. Use the sign test in the reading when the grid spacings differ.",
    "ask": "In a two-dimensional explicit diffusion step, each neighbor at distance d gets weight αΔt/d². The center receives the remainder so the weights sum to one. On a square mesh the four neighbor weights are 0.20 each. If one spacing halves and the other doubles at fixed step and diffusivity, does preserving cell area preserve nonnegative interior weights?",
    "explain": "The square mesh leaves 0.20 on the center. The closer neighbors now get 0.80 each and the farther ones 0.05 each, leaving 1 − 2(0.80 + 0.05) = −0.70. To restore a nonnegative center weight the step must shrink to at most 1/1.70 of its old value. Boundary nodes still need their own check."
  },
  {
    "week": "07",
    "book": "bergman",
    "section": "6.2.1",
    "page": 382,
    "end": 383,
    "viewer": 408,
    "focus": "Find where a uniform surface temperature enters the definition of an average convection coefficient. Ask what to average when the heat flux is fixed instead.",
    "ask": "Two thermally isolated, isothermal patches of 0.020 m² each dissipate 8 W apiece by steady convection alone to the same air. Their coefficients are 20 and 80 W/(m²·K). A report uses the mean coefficient of 50 W/(m²·K) to predict a mean surface rise of 8 K above the air. Is the 10 K limit on mean rise satisfied?",
    "explain": "Each patch loses 400 W/m². Divide that flux by the local coefficient to find rises of 20 K and 5 K. The equal areas give a mean of 12.5 K, above the limit. The same flux divided by this mean rise gives an effective coefficient of 32 W/(m²·K)."
  },
  {
    "week": "08",
    "book": "bergman",
    "section": "8.2.3",
    "page": 525,
    "end": 526,
    "viewer": 551,
    "focus": "Trace the normalization used to test thermal development. Absolute temperatures can change even when the normalized shape stays fixed.",
    "ask": "An isothermal tube wall stays at 90 °C. At two axial stations, bulk temperatures are 30 and 60 °C. One probe at the same radius reads 20 and 55 °C respectively. Is this enough to establish fully developed thermal conditions?",
    "explain": "The wall-to-probe difference divided by the wall-to-bulk difference is 70/60 upstream and 35/30 downstream. These match at the sampled radius. Development requires an unchanged normalized profile across the section, so another radius could still disprove it."
  },
  {
    "week": "09",
    "book": "bergman",
    "section": "9.9",
    "page": 627,
    "end": 628,
    "viewer": 653,
    "focus": "Relate the magnitude of the buoyancy parameter to the direction of the force that drives the near-wall fluid.",
    "ask": "Cold air next to a chilled vertical panel is denser than the surrounding room air. A fan initially drives air horizontally along the panel, then vertically upward. The magnitude of Gr/Re² is near one in both runs. How does the mixed-flow classification change?",
    "explain": "Buoyancy draws the colder fluid downward along the panel. In the first run this direction is transverse to the forced flow. In the second it opposes the fan, so the same magnitude of Gr/Re² alone cannot establish equal heat transfer rates."
  },
  {
    "week": "10",
    "book": "bergman",
    "section": "13.3.1",
    "page": 877,
    "end": 877,
    "viewer": 903,
    "focus": "Follow the energy entering and leaving one surface before combining radiation with convection. Check what an outward radiation detector includes.",
    "ask": "An opaque panel of area 0.10 m² receives 510 W/m² of irradiation. Its measured total outward radiosity is 460 W/m². Air removes 8 W by convection. With no other losses, what heater power holds the panel steady?",
    "explain": "Net radiation supplies (510 − 460) × 0.10 = 5 W to the panel. The heater must provide the remaining 3 W of convective loss. Subtracting a separate reflected component again would upset the balance because radiosity already includes it."
  },
  {
    "week": "11",
    "book": "bergman",
    "section": "10.6",
    "page": 674,
    "end": 674,
    "viewer": 700,
    "focus": "Condensate lies in the heat path between vapor and wall. Compare its thermal resistance with the resistance of the rest of a condenser.",
    "ask": "A local liquid film of conductivity 0.50 W/(m·K) thins from 0.20 to 0.10 mm. Model it as a conducting layer in series with a fixed resistance of 0.00040 m²·K/W. With the same total temperature difference, will the local heat flux double?",
    "explain": "The film resistance falls from 0.00040 to 0.00020 m²·K/W. Total resistance falls from 0.00080 to 0.00060 m²·K/W. The flux rises by a factor of 4/3, since the resistance outside the film has not changed."
  },
  {
    "week": "12",
    "book": "bergman",
    "section": "11.4.1",
    "page": 722,
    "end": 723,
    "viewer": 748,
    "focus": "Locate the smaller heat capacity rate in the definition of maximum duty. Revisit that reference when the flow changes.",
    "ask": "A counterflow exchanger has hot and cold heat capacity rates of 1.20 and 0.90 kW/K. A restriction halves one rate and leaves the other unchanged. With inlets held at 130 and 50 °C the measured duty is 40 kW. Assume steady single-phase flow, constant specific heats and no external loss. Which stream could have been restricted?",
    "explain": "The inlet difference is 80 K. Halving the cold rate gives a maximum duty of 0.45 × 80 = 36 kW, too small. Halving the hot rate permits up to 0.60 × 80 = 48 kW, so only that change fits the bound. The measured duty would then require an effectiveness of 40/48 ≈ 0.833."
  },
  {
    "week": "13",
    "book": "bergman",
    "section": "14.5",
    "page": 954,
    "end": 955,
    "viewer": 980,
    "focus": "Compare how temperature and species concentration behave at a material interface. Pay attention to which side supplies the boundary value for diffusion through a coating.",
    "ask": "A coating at equilibrium with an adjacent gas contains three times the gas concentration at that interface. The gas side reads 1.50 mol/m³ and the far coating face is held at 3.00 mol/m³. With steady one-dimensional diffusion, constant positive diffusivity and no reaction, which way does the species move inside the coating?",
    "explain": "The coating starts at 4.50 mol/m³ next to the gas and falls to 3.00 mol/m³ at the far face. The diffusive flux points away from the gas. Imposing concentration continuity would reverse the inferred direction."
  },
  {
    "week": "14",
    "book": "bergman",
    "section": "1.2.3",
    "page": 10,
    "end": 10,
    "viewer": 36,
    "focus": "Keep air temperature separate from the temperature of surrounding surfaces. Test whether the two outward heat rates have the same sign.",
    "ask": "An isothermal 0.10 m² electronics case must stay at or below 320 K in steady operation. It loses heat only by convection to air at 300 K with h = 12 W/(m²·K) and radiation to a large black shroud that fills its view. Choose a diffuse gray coating of emissivity 0.20 or 0.80. With σ = 5.67 × 10⁻⁸ W/(m²·K⁴), which coating allows more internal power and by how much for shrouds at 300 K and 340 K?",
    "explain": "At 320 K the air removes 24 W with either coating. Raising emissivity adds 0.60 × 0.10 × σ × (320⁴ − T⁴) watts of outward radiation for shroud temperature T in kelvin. With the cooler shroud, 0.80 allows 8.12 W more. With the hotter shroud, radiation enters the case and 0.20 allows 9.79 W more."
  }
] satisfies ReadingCheck[]
