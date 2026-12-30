import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "shigley",
    "section": "1–3",
    "page": 6,
    "end": 7,
    "viewer": 27,
    "focus": "A requirement needs a measurable output and a time window. Look for the point in the design process where these become grounds for ruling out a concept.",
    "ask": "A tray loader must complete each eight-tray batch within 40 s, including one 3.8 s carrier change. It loads one tray at a time in 4.6 s and no steps overlap. Does it meet the limit? If the carrier change stays fixed, how long can each identical load take?",
    "explain": "Eight loads occupy 36.8 s. The carrier change brings the batch to 40.6 s, a miss of 0.6 s. With that change fixed, loading would have to average at most 4.525 s per tray."
  },
  {
    "week": "02",
    "book": "shigley",
    "section": "1–11",
    "page": 18,
    "end": 18,
    "viewer": 39,
    "focus": "A strength ratio compares stresses at one state. Decide which contributions would scale in a load test.",
    "ask": "A clamped strip has 45 MPa of fixed tensile stress plus 90 MPa from a pull that can be increased proportionally. The two stresses act in the same direction and add linearly. At a 225 MPa threshold, by what factor could the pull increase from its current value?",
    "explain": "The pull can contribute 225 − 45 = 180 MPa, twice its current contribution. The ratio 225/135 ≈ 1.67 would describe scaling both terms. The fixture holds the first one fixed."
  },
  {
    "week": "03",
    "book": "shigley",
    "section": "10–3",
    "page": 528,
    "end": 528,
    "viewer": 549,
    "focus": "Trace the active coil count through the force–deflection law. A rigid platen can impose a common displacement on springs with different rates.",
    "ask": "Two linear compression springs of equal free length stand on a common flat base. A rigid platen stays parallel to the base and the springs carry 250 N together. Both remain clear of solid height. With the same wire, mean diameter and material but 8 and 12 active turns, does either spring exceed 140 N?",
    "explain": "The rate varies inversely with active turns, so the eight-turn spring is 12/8 times as stiff. Equal compression divides the force into 150 N and 100 N. The shorter active winding exceeds the limit by 10 N."
  },
  {
    "week": "04",
    "book": "shigley",
    "section": "10–9",
    "page": 545,
    "end": 545,
    "viewer": 566,
    "focus": "Separate the minimum and maximum forces before forming a fatigue measure. Installing a stop can change just one end of the excursion.",
    "ask": "Two guided spring options cycle from 20 to 120 N and from 60 to 120 N. In both, corrected shear equals 2 MPa per newton. Using the assigned index τₐ/(180 MPa) + τₘ/(420 MPa), which has the lower index?",
    "explain": "The first cycle gives alternating and mean stresses of 100 and 140 MPa, for an index of 0.889. The second gives 60 and 180 MPa, for 0.762. Raising the minimum at fixed maximum lowers the alternating term enough to offset the increase in the mean."
  },
  {
    "week": "05",
    "book": "shigley",
    "section": "8–4",
    "page": 437,
    "end": 437,
    "viewer": 458,
    "focus": "A bolt’s threaded and plain sections carry the same axial force. Use their individual extensions to check an assembly record.",
    "ask": "In a 48 mm grip, effective areas are 60 mm² in the thread and 80 mm² in the shank. An added 5 kN of bolt tension elongates the grip portion alone by 17.5 μm. With E = 200 GPa and uniform elastic stress in each segment, how much of the grip is threaded?",
    "explain": "The measured extension requires the sum of length divided by area to be Eδ/F = 0.700 mm⁻¹. An all-shank grip would give 48/80 = 0.600 mm⁻¹. The excess compliance term divided by (1/60 − 1/80) mm⁻² gives 24 mm of thread."
  },
  {
    "week": "06",
    "book": "shigley",
    "section": "8–7",
    "page": 447,
    "end": 448,
    "viewer": 468,
    "focus": "Trace the force magnitudes in the bolt and plates from the preload point on the diagram. How does the signed member force in the equations relate to the clamp force available for friction?",
    "ask": "A single bolt starts at 16 kN tension. Under a centered separating force of 12 kN its measured tension reaches 19 kN. Assume the only transverse load path is friction on one flat interface with coefficient 0.22 and no prying. Can the joint sustain 1.62 kN of shear without sliding?",
    "explain": "Take tension as positive. The bolt and member forces sum to the applied pull, so the member force is 12 − 19 = −7 kN. The interface stays closed, yet its friction limit is only 0.22 × 7 = 1.54 kN. The shear demand exceeds it by 0.08 kN."
  },
  {
    "week": "07",
    "book": "shigley",
    "section": "9–3",
    "page": 492,
    "end": 492,
    "viewer": 513,
    "focus": "The direct shear in a weld group has one direction. The shear from the applied moment turns with position around the centroid.",
    "ask": "Take +x right and +y up. At two weld throat points a model gives 12 MPa of direct shear along +x plus counterclockwise tangential shear of 0.40 MPa per millimeter of radius. Relative to the group centroid, A is at (40, 0) and B at (0, −25) mm. Which point has the larger resultant?",
    "explain": "At A the 16 MPa tangential component points upward, giving √(12² + 16²) = 20 MPa. At B the 10 MPa tangential component points right and adds to the direct component, giving 22 MPa. B carries more despite its smaller radius."
  },
  {
    "week": "08",
    "book": "shigley",
    "section": "20–3",
    "page": 983,
    "end": 984,
    "viewer": 1004,
    "focus": "Follow the datum reference frame from the locating contacts to the inspection setup. A change in support can turn the same feature into two different readings.",
    "ask": "A sensor bracket locates against a rail in service. A gauge instead rests on a parallel cosmetic face 0.12 mm farther along +x than the rail datum. The measured target lies 24.93 mm along +x from that face. With no other errors, does it meet 25.00 ± 0.06 mm from the rail?",
    "explain": "The target is 0.12 + 24.93 = 25.05 mm from the working datum. It lies inside the upper limit by 0.01 mm. Using the raw face reading would have rejected the part."
  },
  {
    "week": "09",
    "book": "shigley",
    "section": "16–5",
    "page": 850,
    "end": 850,
    "viewer": 871,
    "focus": "Compare clutch designs at a fixed peak pressure. A change in inner radius can affect both axial load capacity and torque arm.",
    "ask": "A single annular contact obeys uniform wear, so pressure times radius is constant. Two linings have the same friction coefficient and outer radius of 60 mm. Each is loaded to the same allowable pressure at its own inner edge. Would moving that edge from 20 to 35 mm increase or decrease torque capacity?",
    "explain": "On a narrow ring of area 2πr dr, friction torque is μp(2πr dr)r. Uniform wear gives p = pₘₐₓ rᵢ/r, so integrating to 60 mm gives πμpₘₐₓ rᵢ(60² − rᵢ²). The geometric factor rises from 64,000 to 83,125 mm³. The narrower lining transmits about 30% more torque at the same peak pressure."
  },
  {
    "week": "10",
    "book": "shigley",
    "section": "16–12",
    "page": 868,
    "end": 869,
    "viewer": 889,
    "focus": "Track stored energy at the speed of each rotating part. Its decrease during a slowdown can have several destinations.",
    "ask": "A motor rotor has inertia 0.012 kg·m² and turns three times as fast as a drum of inertia 0.180 kg·m². During a slowdown from 90 to 60 rad/s at the motor, the drum turns 4 rad against 5 N·m of constant friction. With an ideal gear and no other loads, how much mechanical energy must the motor absorb by braking?",
    "explain": "The drum contributes 0.180/3² = 0.020 kg·m² at motor speed. The combined kinetic energy falls by 0.5 × 0.032 × (90² − 60²) = 72 J. Friction absorbs 5 × 4 = 20 J, leaving 52 J for the motor to absorb."
  },
  {
    "week": "11",
    "book": "shigley",
    "section": "11–12",
    "page": 610,
    "end": 610,
    "viewer": 631,
    "focus": "A bearing seat must accommodate the shaft and housing as their temperatures change. Check relative motion in the direction where travel runs out.",
    "ask": "One bearing locates a shaft axially. The opposite outer ring has 0.11 mm of available outward slide. From the locating end, the shaft and housing would grow freely by 0.27 and 0.12 mm respectively. With no internal clearance, what outward travel is still missing?",
    "explain": "The ring must move 0.27 − 0.12 = 0.15 mm relative to the housing. It runs out of travel 0.04 mm early. Calculating the resulting thrust would also require the axial compliances."
  },
  {
    "week": "12",
    "book": "shigley",
    "section": "1–14",
    "page": 28,
    "end": 29,
    "viewer": 49,
    "focus": "A drawing controls the dimensions it actually specifies. Test the two extreme assemblies that put a functional distance furthest from nominal.",
    "ask": "Two stops must be 36.00 ± 0.08 mm apart. They are located 54.00 ± 0.05 and 90.00 ± 0.05 mm from a common datum along one line, with independent attainable extremes. If only the first tolerance can change, what largest symmetric half-width guarantees the spacing?",
    "explain": "The spacing is the difference between the two positions. Opposite deviations add in magnitude, so the two half-widths together must fit 0.08 mm. The first can retain 0.03 mm, with 0.05 mm already committed to the second."
  },
  {
    "week": "13",
    "book": "shigley",
    "section": "1–12",
    "page": 24,
    "end": 24,
    "viewer": 45,
    "focus": "Find the assumption behind multiplying component reliabilities in a series system. In the latch records below, decide which comparisons need the two outcomes from the same trial.",
    "ask": "In 200 machine trials both latches must engage for a success. The first latch missed six trials and the second missed four. The trial identifiers have been lost. Can these totals alone verify that at least 96% of the recorded trials succeeded?",
    "explain": "If m trials contain both misses, there are 6 + 4 − m failed trials. With m between 0 and 4, observed success can range from 95% to 97%. At least 96% requires two or more joint misses. The separate totals leave that condition unresolved."
  },
  {
    "week": "14",
    "book": "shigley",
    "section": "18–8",
    "page": 948,
    "end": 949,
    "viewer": 969,
    "focus": "Compare the stress and deflection reviews for a transmission shaft. Follow a diameter change through to the displacement at the working point.",
    "ask": "A carriage has 11 μm of predicted error from shaft bending and 13 μm from its support in the same direction. The shaft stress index is 1.20 against a limit of 1.00. Hold load and support motion fixed. The index varies as d⁻³ and shaft error as d⁻⁴ with shaft diameter d. Does increasing d by 10% meet both the index and a 20 μm error cap?",
    "explain": "The index becomes 1.20/1.1³ ≈ 0.902 and passes. Shaft error falls to 11/1.1⁴ ≈ 7.51 μm, but the support contribution stays unchanged. The combined 20.51 μm still exceeds the cap."
  }
] satisfies ReadingCheck[]
