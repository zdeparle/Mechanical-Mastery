import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "white",
    "section": "1.9",
    "page": 26,
    "end": 27,
    "viewer": 47,
    "focus": "A viscosity value needs its units before it can enter a stress calculation. Trace the role of density in converting between the two common labels.",
    "ask": "Two Newtonian oils each have kinematic viscosity 10 mm²/s. Their densities are 800 and 1200 kg/m³. At the same local velocity gradient of 2000 s⁻¹, would a shear sensor report identical stresses?",
    "explain": "The dynamic viscosities are density times 0.000010 m²/s, giving 0.008 and 0.012 Pa·s. The corresponding stresses are 16 and 24 Pa. The denser oil needs 50% more stress at this shear rate."
  },
  {
    "week": "02",
    "book": "white",
    "section": "2.4",
    "page": 75,
    "end": 75,
    "viewer": 96,
    "focus": "Trace a static pressure measurement vertically through each fluid. Assign the weight of a separate column to each interval.",
    "ask": "A pressure port sits 0.40 m above a transmitter. Software subtracts the head of 0.40 m of water from the transmitter reading. A trapped gas pocket with negligible weight replaces 0.10 m of vertical water column. With water at 1000 kg/m³, g = 9.81 m/s² and negligible capillary effects, which way is the inferred port pressure biased?",
    "explain": "The transmitter gains pressure from only 0.30 m of water. Subtracting the full height removes an extra 1000 × 9.81 × 0.10 = 981 Pa. The inferred port pressure is 981 Pa too low."
  },
  {
    "week": "03",
    "book": "white",
    "section": "2.5",
    "page": 79,
    "end": 80,
    "viewer": 100,
    "focus": "Separate the net pressure on a gate into a constant part and a part growing with depth. Locate the force from each before combining moments.",
    "ask": "A vertical rectangular gate is 1.50 m high. Net pressure increases linearly from zero at the top to 12 kPa at the bottom. A sealed headspace then adds 6 kPa uniformly. Does the resultant still act 1.00 m below the top?",
    "explain": "The original triangular pressure distribution averages 6 kPa and acts at 1.00 m. The added distribution also averages 6 kPa but acts at 0.75 m. Equal forces give a new line of action at 0.875 m, closer to the top."
  },
  {
    "week": "04",
    "book": "white",
    "section": "4.1",
    "page": 230,
    "end": 230,
    "viewer": 251,
    "focus": "Read the two ways a parcel can experience a changing velocity component. A fixed probe captures only one of them.",
    "ask": "At a point on a duct centerline the axial speed is 3 m/s. The probe there registers a rise at 6 m/s² while the axial velocity gradient is −2 s⁻¹. Cross-stream velocities vanish there. At that instant is a passing parcel speeding up?",
    "explain": "The parcel enters slower fluid at a rate of 3 × (−2) = −6 m/s². This cancels the local rise, giving zero axial acceleration and zero instantaneous rate of change of speed. The cancellation need not persist farther down the duct."
  },
  {
    "week": "05",
    "book": "white",
    "section": "3.3",
    "page": 152,
    "end": 152,
    "viewer": 173,
    "focus": "Separate the averaging of instrument readings from the averaging of a transported quantity. Ask which two readings belong at the same point.",
    "ask": "Equal halves of a 0.20 m² duct carry uniform outward streams. One has density 1.5 kg/m³ and speed 4 m/s, the other 0.75 kg/m³ and 8 m/s. Does multiplying the two area means by total area overstate or understate mass flow?",
    "explain": "Each half carries 0.60 kg/s, so the total is 1.20 kg/s. The product of the means gives 1.125 × 6 × 0.20 = 1.35 kg/s. It overstates flow because the higher density accompanies the lower speed."
  },
  {
    "week": "06",
    "book": "white",
    "section": "3.4",
    "page": 156,
    "end": 156,
    "viewer": 177,
    "focus": "Trace the direction of each momentum flux across a splitter. Keep track of which body receives the force.",
    "ask": "A stationary guide splits a horizontal jet of 3 kg/s traveling at 6 m/s along +x into equal streams at 8 m/s angled 60° to either side of +x. All ports discharge or enter at ambient pressure. Neglect body forces in the horizontal plane. What horizontal force does the fluid exert on the guide?",
    "explain": "Each exit carries an x velocity of 8 cos 60° = 4 m/s, and the transverse fluxes cancel. The guide exerts 3 × (4 − 6) = −6 N on the fluid. The fluid therefore pushes the guide with 6 N along +x even though both exit speeds exceed the inlet speed."
  },
  {
    "week": "07",
    "book": "white",
    "section": "3.7",
    "page": 188,
    "end": 189,
    "viewer": 209,
    "focus": "Account for mechanical energy between two pressure taps. A drop in head can have several destinations.",
    "ask": "A steady incompressible stream loses 9.2 m of pressure head between equal-elevation, equal-bore taps with identical velocity profiles. A turbine between them extracts 7.6 m of head. A contractor also claims 2.4 m of pipe loss in that span. Can both claims hold with no pump?",
    "explain": "The velocity and elevation terms cancel. After the turbine takes 7.6 m, the pressure drop leaves only 1.6 m for loss. The claimed total exceeds the available head by 0.8 m."
  },
  {
    "week": "08",
    "book": "white",
    "section": "6.4",
    "page": 357,
    "end": 357,
    "viewer": 378,
    "focus": "Read the fully developed circular-tube law once in terms of mean speed and again in terms of total flow. Check the contribution from the section area.",
    "ask": "A replacement capillary has the same length and 10% larger internal diameter. A new Newtonian oil has three times the dynamic viscosity. At fixed pressure drop in a horizontal tube, will the replacement deliver at least half the original flow if both runs remain fully developed and laminar?",
    "explain": "The diameter contributes two powers through mean speed and two through area. The flow ratio is 1.10⁴/3 ≈ 0.488, just below one half. The larger bore recovers much of the flow lost to viscosity but misses the target."
  },
  {
    "week": "09",
    "book": "white",
    "section": "5.5",
    "page": 322,
    "end": 323,
    "viewer": 343,
    "focus": "Check similarity at a feature where the flow changes direction. A global scale on a drawing gives only part of the comparison.",
    "ask": "A grille is modeled at one third of full width in the same fluid. Speed is tripled to match the width-based Reynolds number. The model’s slots are 5 mm wide because the intended copies of the 12 mm slots are too small to produce. Using stream speed for both Reynolds numbers, are both scales matched?",
    "explain": "A geometrically similar slot would measure 4 mm. The actual slot Reynolds number relative to the original is 3 × 5/12 = 1.25. It is 25% high even though the width-based match is exact."
  },
  {
    "week": "10",
    "book": "white",
    "section": "7.5",
    "page": 476,
    "end": 477,
    "viewer": 497,
    "focus": "Follow the near-wall fluid in a diffuser where pressure rises downstream. Compare the pressure gradient with the local wall shear as evidence of reversal.",
    "ask": "On a smooth, stationary diffuser wall, the downstream velocity gradient measured normal to the wall into the liquid is +350, +50 and −20 s⁻¹ at three successive stations. Pressure rises throughout. Assume steady two-dimensional Newtonian flow, no slip and one continuous change from attached to reversed flow. Which stations bracket separation?",
    "explain": "Wall shear has the sign of the measured gradient. It stays positive through station two and becomes negative at station three, placing the zero between them. The pressure rises over both intervals and by itself cannot locate the reversal."
  },
  {
    "week": "11",
    "book": "white",
    "section": "6.9",
    "page": 389,
    "end": 389,
    "viewer": 410,
    "focus": "Put straight-duct and fitting losses on one velocity basis. Compare the reductions from two changes at the same delivered flow.",
    "ask": "A line of uniform bore has Darcy factor 0.022 and length equal to 150 diameters. Four elbows each have a loss coefficient of 0.55. With other losses unchanged, which saves more head at fixed flow, shortening the line by 40% or halving every elbow coefficient?",
    "explain": "The original straight-pipe coefficient is 0.022 × 150 = 3.30. Shortening saves 1.32 velocity heads, while improving the elbows saves 4 × 0.55/2 = 1.10. The shorter route saves 0.22 velocity heads more."
  },
  {
    "week": "12",
    "book": "white",
    "section": "11.5",
    "page": 787,
    "end": 787,
    "viewer": 808,
    "focus": "Compare a pump at zero delivery with the same pump operating in a resistive line. Look for what selects the actual flow.",
    "ask": "With flow q measured in L/s, a line requires 5 + q² meters of head. Pump A supplies 20 − 2q² meters and pump B supplies 25 − 4q² meters. Both curves apply at the operating points. Will switching to the pump with higher shutoff head increase steady delivery?",
    "explain": "For A the balance gives 3q² = 15 and q ≈ 2.24 L/s. B reaches the required head at 5q² = 20, or 2.00 L/s. B has the higher shutoff head but loses head more rapidly as flow rises."
  },
  {
    "week": "13",
    "book": "white",
    "section": "9.4",
    "page": 624,
    "end": 625,
    "viewer": 645,
    "focus": "Read the critical-area ratio in terms of mass flux. Distinguish a flux measurement from identification of the local flow regime.",
    "ask": "For a perfect gas with fixed stagnation state, critical mass flux is 540 kg/(m²·s). At one section of an isentropic duct it is 405 kg/(m²·s). Does this prove that section is subsonic?",
    "explain": "The flux ratio is 0.75, so the section area is 4/3 of the critical area. A subsonic and a supersonic state can each give that flux at the same stagnation state. An independent static pressure measurement could distinguish the branches."
  },
  {
    "week": "14",
    "book": "white",
    "section": "6.10",
    "page": 400,
    "end": 400,
    "viewer": 421,
    "focus": "Read a parallel network from the common end pressures. A control valve in one path can redistribute flow through several others.",
    "ask": "Three cooling branches share two headers. A pump holds their total flow at 4.00 L/s. B takes 1.50 L/s. At any common positive pressure drop C passes twice as much as A. Can A and C still receive their required minima of 0.86 and 1.60 L/s respectively?",
    "explain": "A and C share 2.50 L/s in the ratio 1 to 2. Their flows are about 0.833 and 1.667 L/s, so A falls short while C passes. Their combined minimum of 2.46 L/s fits the flow budget, but meeting it requires a different split."
  }
] satisfies ReadingCheck[]
