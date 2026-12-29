import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "callister",
    "section": "7.3",
    "page": 222,
    "end": 222,
    "viewer": 250,
    "focus": "Separate a material’s elastic modulus from the stiffness of a member made from it. Follow the units of each.",
    "ask": "A 200 mm long tensile coupon of area 40 mm² has measured load-extension slope 14 kN/mm. If the gauge section accounts for all measured extension and is linearly elastic, does that indicate a 70 or 140 GPa modulus?",
    "explain": "For a uniform coupon the modulus is the load-extension slope multiplied by length and divided by area. That gives 14,000 × 200/40 = 70,000 N/mm² or 70 GPa. Doubling length at fixed section would halve the slope without changing the material."
  },
  {
    "week": "02",
    "book": "callister",
    "section": "3.20",
    "page": 95,
    "end": 96,
    "viewer": 123,
    "focus": "Read Bragg’s condition as a path difference between neighboring planes. Check the range of a sine before searching for a diffraction peak.",
    "ask": "A crystal has reflecting plane spacing 0.20 nm. An instrument uses wavelength 0.25 nm. Even with no structural extinction, can those planes produce a second-order reflection at any angle?",
    "explain": "The second order requires a path difference of 2 × 0.25 = 0.50 nm. The largest available difference is 2 × 0.20 = 0.40 nm. A second-order peak is impossible with this wavelength and spacing."
  },
  {
    "week": "03",
    "book": "callister",
    "section": "5.2",
    "page": 148,
    "end": 148,
    "viewer": 176,
    "focus": "Distinguish the number of available lattice sites from the number of atoms occupying them. Check the denominator in a reported vacancy fraction.",
    "ask": "A simulated crystal contains 999,000 atoms on normal lattice sites and 1,000 vacancies, with no other defects. Does it meet a maximum vacancy fraction of 0.001 inclusive?",
    "explain": "The total number of normal sites is 999,000 + 1,000 = 1,000,000. The vacancy fraction is 1,000/1,000,000 = 0.001, exactly acceptable. Dividing by occupied sites alone would produce an apparent failure."
  },
  {
    "week": "04",
    "book": "callister",
    "section": "8.6",
    "page": 286,
    "end": 287,
    "viewer": 314,
    "focus": "Resolve a uniaxial load into shear on a chosen plane and along one particular direction within it. A favorable plane can still have an unfavorable direction.",
    "ask": "For a crystal in tension, the selected plane has its normal at 45° to the load, but the chosen slip direction is perpendicular to the load. Can a tensile stress of 100 MPa activate this system if its critical resolved shear stress is 20 MPa?",
    "explain": "The resolved shear is 100 cos 45° cos 90° = 0 MPa. It cannot activate this system. The plane may carry shear, but the shear has no component along this slip direction."
  },
  {
    "week": "05",
    "book": "callister",
    "section": "6.4",
    "page": 192,
    "end": 192,
    "viewer": 220,
    "focus": "Identify the similarity variable in the constant-surface-concentration solution. A measured depth depends on time and diffusivity together.",
    "ask": "A concentration threshold lies 0.60 mm below a surface after 4 h. A second process has twice the constant diffusivity but runs for only 1 h. With identical initial and surface concentrations and both solids effectively semi-infinite, will the second threshold reach 0.50 mm?",
    "explain": "The same concentration corresponds to the same x/√(Dt). The depth scales by √(2 × 1/4), giving about 0.424 mm. Faster diffusion does not fully compensate for the shorter time."
  },
  {
    "week": "06",
    "book": "callister",
    "section": "10.8",
    "page": 389,
    "end": 390,
    "viewer": 417,
    "focus": "Check a lever-rule claim by reconstructing the overall composition. Keep each phase composition separate from its abundance.",
    "ask": "An equilibrium alloy is reported as 75% α and 25% β by mass. The tie line gives 8 wt% solute in α and 32 wt% in β. Could that report describe a batch certified at 18 wt% overall with only these two phases?",
    "explain": "The implied solute fraction is 0.75(8) + 0.25(32) = 14 wt%. An 18 wt% batch would need β mass fraction (18 − 8)/(32 − 8) = 5/12. The report and certificate disagree."
  },
  {
    "week": "07",
    "book": "callister",
    "section": "14.6",
    "page": 627,
    "end": 628,
    "viewer": 655,
    "focus": "Distinguish peak hardness from hardness retained farther from a quenched end. Connect the relevant distance to the part’s cooling history.",
    "ask": "The center of a part cools like a 16 mm position in the same end-quench test geometry. Steel A reads 60 HRC at the quenched end and 35 HRC at 16 mm. Steel B reads 55 and 45 HRC respectively. Which passes a 42 HRC center minimum under this mapping?",
    "explain": "Use the readings at 16 mm. B reaches 45 HRC while A falls to 35 HRC. The higher end hardness of A would mislead a selection for this slower-cooling location."
  },
  {
    "week": "08",
    "book": "callister",
    "section": "7.8",
    "page": 239,
    "end": 239,
    "viewer": 267,
    "focus": "On unloading a plastically strained specimen, follow the elastic slope back to zero stress. Determine which part of the extension remains.",
    "ask": "A 100 mm gauge section reaches 0.80% total engineering strain at 300 MPa. Assume unloading is linear at 200 GPa with no further plastic flow. Will the residual extension fit a 0.60 mm allowance?",
    "explain": "The recoverable strain is 300/200,000 = 0.0015. The residual strain is 0.0080 − 0.0015 = 0.0065, leaving 0.65 mm. The specimen exceeds the allowance by 0.05 mm."
  },
  {
    "week": "09",
    "book": "callister",
    "section": "9.5",
    "page": 333,
    "end": 334,
    "viewer": 361,
    "focus": "Identify the conditions attached to a fracture toughness measurement. A change in temperature can affect both the driving load and the resistance to cracking.",
    "ask": "A thick plate with an unchanged sharp flaw has a mode-I intensity of 27 MPa√m and a plane-strain toughness of 40 MPa√m at room temperature. A cold test raises opening stress by 20% and reduces measured toughness to 31 MPa√m. Does the linear-elastic screen still pass?",
    "explain": "With geometry fixed the stress intensity scales with opening stress, becoming 27 × 1.20 = 32.4 MPa√m. It now exceeds 31 MPa√m. Comparing only with the room-temperature toughness would miss this reversal."
  },
  {
    "week": "10",
    "book": "callister",
    "section": "9.9",
    "page": 350,
    "end": 351,
    "viewer": 378,
    "focus": "Distinguish the stress range, half-range and mean of a repeated cycle. Equal ranges alone do not specify the loading history.",
    "ask": "A fatigue record lists stress amplitude 80 MPa and mean stress 50 MPa. An engineer proposes a test cycling between 10 and 90 MPa to reproduce both. Which endpoints are required?",
    "explain": "The proposed endpoints give a range of 80 MPa and amplitude of only 40 MPa. The target endpoints are 50 ± 80 MPa, or −30 and +130 MPa. The intended cycle crosses zero."
  },
  {
    "week": "11",
    "book": "callister",
    "section": "9.15",
    "page": 362,
    "end": 363,
    "viewer": 390,
    "focus": "Use the slope of the secondary stage to estimate extra extension. Keep any deformation accumulated earlier in the test.",
    "ask": "A 250 mm gauge length has already extended 0.70 mm by the start of steady creep. The engineering strain rate then stays at 2 × 10⁻⁶ per hour for 800 h. Will the total extension stay within 1.0 mm during that period?",
    "explain": "The extra strain is 0.0016, giving 0.40 mm of additional extension. Total extension reaches 1.10 mm. The 0.30 mm remaining margin runs out after 600 h at this rate."
  },
  {
    "week": "12",
    "book": "callister",
    "section": "11.16",
    "page": 489,
    "end": 489,
    "viewer": 517,
    "focus": "Locate the transitions associated with the amorphous and crystalline regions of a semicrystalline polymer. Decide which property needs direct evidence.",
    "ask": "A molded clip has glass transition temperature 55 °C and melting temperature 160 °C. Its designer uses a stiffness measurement at 20 °C to predict deflection at 80 °C because the clip remains solid. Does the melting point justify that choice?",
    "explain": "At 80 °C the crystalline regions are still below melting, but the amorphous regions have crossed their glass transition. The stiffness can change appreciably while the part keeps its shape. Use a modulus measured at the relevant temperature and loading duration."
  },
  {
    "week": "13",
    "book": "callister",
    "section": "15.5",
    "page": 676,
    "end": 676,
    "viewer": 704,
    "focus": "Read the longitudinal modulus rule as an equal-strain model. Identify the fraction that weights each constituent.",
    "ask": "An aligned continuous-fiber strap must have axial modulus at least 54 GPa. Fibers have modulus 130 GPa and the matrix 4 GPa. With perfect bonding and no voids, is 38% fiber by volume enough under the equal-strain model?",
    "explain": "The estimate is 4 + (130 − 4)(0.38) = 51.88 GPa. Reaching 54 GPa requires at least 50/126 of the volume in fiber. A whole-percent specification therefore needs at least 40% under this idealization."
  },
  {
    "week": "14",
    "book": "callister",
    "section": "7.20",
    "page": 260,
    "end": 260,
    "viewer": 288,
    "focus": "Separate the material strength used in a screen from the stress allowed in service. Locate where the specified design factor enters.",
    "ask": "A lightweight bracket sees a maximum modeled tensile stress of 126 MPa. A candidate alloy has specified minimum yield strength 240 MPa and typical yield strength 275 MPa. The requirement uses the minimum strength with a factor of 2. Does the candidate pass this yield screen?",
    "explain": "The working limit is 240/2 = 120 MPa, below the modeled stress. A typical-strength calculation would give 137.5 MPa and reverse the decision. It cannot establish the required minimum-strength margin."
  }
] satisfies ReadingCheck[]
