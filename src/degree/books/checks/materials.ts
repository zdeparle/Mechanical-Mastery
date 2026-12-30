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
    "ask": "A uniform tensile gauge section has length 200 mm and area 40 mm². Its measured load-extension slope is 14 kN/mm. If the section accounts for all measured extension and is linearly elastic, does that indicate a 70 or 140 GPa modulus?",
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
    "focus": "After resolving a tensile load onto a plane, distinguish the total shear on the plane from its projection onto one slip direction.",
    "ask": "A single crystal carries 100 MPa in uniaxial tension. A plane has its normal at 45° to the loading axis. An analysis reports resolved shear magnitudes of 40 and 35 MPa along two perpendicular directions in that same plane. Can both be correct?",
    "explain": "The shear traction has magnitude 100 cos 45° sin 45° = 50 MPa. The two perpendicular components would give √(40² + 35²) ≈ 53.2 MPa, which is too large. If the first component has magnitude 40 MPa, the other must have magnitude 30 MPa."
  },
  {
    "week": "05",
    "book": "callister",
    "section": "6.4",
    "page": 192,
    "end": 192,
    "viewer": 220,
    "focus": "Under constant surface conditions, track the position of one concentration threshold over time. Consider how a biased surface reference would affect the measurements.",
    "ask": "A uniform half-space with constant diffusivity has its surface concentration stepped to a fixed higher value. The same interior concentration threshold is recorded at depths of 0.45 mm after 1 h and 0.75 mm after 4 h. If each depth includes the same additive zero error, what is that error, reported minus true?",
    "explain": "At fixed threshold the depth divided by √t is constant. The true depth must double between 1 and 4 h. The 0.30 mm difference survives the common offset, so the true depths are 0.30 and 0.60 mm. Both readings are high by 0.15 mm."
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
    "focus": "Connect each possible cooling history to a position on a hardenability record. Identify the reading that controls a minimum hardness guarantee.",
    "ask": "The cooling rate at the center of a part could match any position from 13 to 19 mm on matched end-quench tests. Hardness decreases monotonically there. At 13 and 19 mm steel A reads 49 and 40 HRC, while B reads 45 and 43 HRC. Which steel meets a 41 HRC center minimum throughout that range?",
    "explain": "Hardness is lowest at the 19 mm position. A drops to 40 HRC and cannot guarantee the requirement. B stays at or above 43 HRC. Monotonicity makes interpolation unnecessary for this decision."
  },
  {
    "week": "08",
    "book": "callister",
    "section": "7.8",
    "page": 239,
    "end": 239,
    "viewer": 267,
    "focus": "In an unloading test, mark the stress at the last recorded displacement. Decide how much of that displacement is still recoverable.",
    "ask": "A 100 mm tensile gauge is still 0.61 mm longer than its original length when unloading stops at a seating stress of 40 MPa. The limit on permanent extension at zero load is 0.60 mm. If unloading continues linearly at 200 GPa without further plastic flow, does this specimen pass?",
    "explain": "At the last reading the recoverable strain is 40/200,000 = 0.00020. Full unloading would recover another 0.020 mm over the gauge. Permanent extension is 0.61 − 0.020 = 0.59 mm, within the limit. Treating the last reading as permanent would reverse the decision."
  },
  {
    "week": "09",
    "book": "callister",
    "section": "9.5",
    "page": 333,
    "end": 334,
    "viewer": 361,
    "focus": "Identify the conditions attached to a fracture toughness measurement. A change in temperature can affect both the driving load and the resistance to cracking.",
    "ask": "A thick plate with a sharp flaw has mode-I intensity 27 MPa√m and plane-strain toughness 40 MPa√m at room temperature. At a lower temperature the entire opening stress distribution scales up by 20%, geometry is unchanged and plane-strain toughness falls to 31 MPa√m. Does the linear-elastic screen still pass?",
    "explain": "With geometry fixed the stress intensity scales with opening stress, becoming 27 × 1.20 = 32.4 MPa√m. It now exceeds 31 MPa√m. Comparing only with the room-temperature toughness would miss this reversal."
  },
  {
    "week": "10",
    "book": "callister",
    "section": "9.9",
    "page": 350,
    "end": 351,
    "viewer": 378,
    "focus": "Identify the lowest and highest stress in a fatigue specification. Changing the mean can leave the amplitude fixed while changing the test.",
    "ask": "A fatigue request specifies a mean stress of 65 MPa and a full stress range of 156 MPa. The test frame can apply any tensile stress up to 200 MPa or zero, but no compression. Can it run that cycle, and what is the smallest mean it could reach while preserving the requested range?",
    "explain": "The amplitude is 156/2 = 78 MPa. The requested low stress is 65 − 78 = −13 MPa, outside the frame’s capability. With the low end set to zero, the cycle runs from 0 to 156 MPa and has mean 78 MPa. This would be a different fatigue test."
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
    "focus": "Identify the volume weights in the equal-strain modulus estimate. Distinguish a nominal prediction from a guarantee over an allowed range.",
    "ask": "A void-free strip with perfectly bonded continuous axial fibers must have a longitudinal modulus of at least 54 GPa. The fiber volume fraction is 0.40 ± 0.02 and the fiber modulus is 130 ± 5 GPa. Any pairing is allowed. The matrix modulus is 4 GPa. Does the equal-strain model guarantee compliance?",
    "explain": "The nominal estimate is 4 + (130 − 4) × 0.40 = 54.4 GPa. Both greater fiber modulus and a larger fiber fraction raise the estimate here. At the lowest permitted pair it becomes 4 + (125 − 4) × 0.38 = 49.98 GPa. The nominal pass does not cover that case."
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
