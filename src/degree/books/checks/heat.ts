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
    "ask": "An electrically heated slab has perfectly insulated faces and uniform internal heat generation. A sensor on one face reports a rise of 0.20 K/s. A reviewer says insulation requires that reading to be zero. Is this objection justified?",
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
    "ask": "A heat sink has 0.010 m² of exposed isothermal base and 0.050 m² of exposed fins. At a common h of 30 W/(m²·K) and base excess of 40 K it removes 54 W by convection alone. Does that demonstrate a fin efficiency of 75%?",
    "explain": "The bare portion removes 12 W, leaving 42 W for the fins. Isothermal fins would remove 60 W, so the fin efficiency is 70%. The 75% value belongs to the entire surface because 54 W is three quarters of 72 W."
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
    "focus": "Look at the weight on the old center temperature in explicit conduction. Check how many neighboring nodes share that weight in two dimensions.",
    "ask": "A source-free square grid uses the standard four-neighbor explicit diffusion update. At a 16 ms step the Fourier number αΔt/Δx² is 0.16. Both spatial spacings are halved at fixed diffusivity. What is the largest new step that keeps every interior weight nonnegative?",
    "explain": "At the old step the refined Fourier number would be 0.64. The four neighbors each receive this coefficient, so the center requires 1 − 4Fo ≥ 0. The step can be at most 16 × 0.25/0.64 = 6.25 ms, with accuracy still to assess."
  },
  {
    "week": "07",
    "book": "bergman",
    "section": "6.2.1",
    "page": 382,
    "end": 383,
    "viewer": 408,
    "focus": "Find where uniform surface temperature enters the definition of a whole-plate coefficient. Consider a plate whose hotter patch sees less flow.",
    "ask": "Two patches of 0.030 m² each face the same air stream. Their local coefficients are 40 and 10 W/(m²·K), paired with uniform surface excesses of 10 and 40 K respectively. Does multiplying the two area means by total area recover convective loss?",
    "explain": "Each patch loses 12 W, giving 24 W in total. Multiplying the means predicts 25 × 25 × 0.060 = 37.5 W. That overestimate comes from pairing high temperatures with convection coefficients that occur elsewhere."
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
    "ask": "A heat exchanger transfers 48 kW with a smaller stream heat capacity rate of 0.80 kW/K. After throttling, the smaller rate is 0.50 kW/K and duty falls to 36 kW. Both steady trials have inlet temperatures of 110 and 30 °C and negligible external loss. Can effectiveness have increased?",
    "explain": "The reference maximum falls from 64 to 40 kW. The first effectiveness is 48/64 = 0.75 and the second is 36/40 = 0.90. At the second operating point the exchanger transfers a larger fraction of a smaller available duty."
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
    "ask": "A 0.10 m² electronics box at 310 K faces a large black enclosure at 330 K. Air at 290 K gives h = 5 W/(m²·K). The box is diffuse gray with emissivity 0.80 and view factor one to the enclosure. With σ = 5.67 × 10⁻⁸ W/(m²·K⁴) and no other heat paths, could it run steadily at 310 K with positive internal dissipation?",
    "explain": "Air removes 10 W. Radiation supplies 0.80 × 0.10 × σ × (330⁴ − 310⁴) ≈ 11.90 W to the box. The surroundings alone add a net 1.90 W, so positive internal power would take the box above 310 K."
  }
] satisfies ReadingCheck[]
