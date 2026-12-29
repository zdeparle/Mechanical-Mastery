import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "giancoli",
    "section": "16–7",
    "page": 454,
    "end": 454,
    "viewer": 475,
    "focus": "Separate the field produced by the sources from the force reported by a test charge. Keep the test charge’s sign.",
    "ask": "A probe carrying −2 nC feels a +6 µN force along x with the sources fixed. It is replaced at the same point by a +1 nC probe. Assuming neither disturbs the field, what signed x force should the replacement read?",
    "explain": "The field component is 6 µN divided by −2 nC, or −3000 N/C. The new probe reads −3 µN. The source field stays fixed while the force changes direction and magnitude."
  },
  {
    "week": "02",
    "book": "giancoli",
    "section": "16–12",
    "page": 464,
    "end": 464,
    "viewer": 485,
    "focus": "Read Gauss’s law as a balance over the entire closed surface. Distinguish an enclosed charge measurement from a field measurement at one face.",
    "ask": "A closed sensor box in vacuum measures net outward electric flux of zero. One face contributes +12 N·m²/C. A technician concludes the electric field vanishes everywhere on the box. What must the remaining faces actually contribute?",
    "explain": "Their signed contributions must sum to −12 N·m²/C. Zero total flux establishes zero net enclosed charge. A uniform field crossing an empty box would give exactly this kind of cancellation."
  },
  {
    "week": "03",
    "book": "giancoli",
    "section": "17–1",
    "page": 475,
    "end": 475,
    "viewer": 496,
    "focus": "Track the potential difference between two locations. A shift of the instrument’s voltage reference changes both displayed values.",
    "ask": "A 4 nC particle moves from a pad at −15 V to one at +5 V. The operator adds 30 V to both displayed potentials by changing the reference. Does the electric potential energy change for this move increase?",
    "explain": "The potential rise remains 20 V, whether the readings are −15 and +5 V or +15 and +35 V. The energy gain remains 4 nC × 20 V = 80 nJ. The zero of potential cancels."
  },
  {
    "week": "04",
    "book": "giancoli",
    "section": "17–9",
    "page": 486,
    "end": 486,
    "viewer": 507,
    "focus": "Read stored energy at each endpoint of a discharge. The load can use only the change between those states.",
    "ask": "A 100 µF reservoir supplies a sensor until its voltage falls from 5 V to 3 V. Ignoring losses, can it support a 2 mW load for 0.45 s before that cutoff?",
    "explain": "Available energy is 100 µF × (5² − 3²) V²/2 = 0.80 mJ. The load requires 2 mW × 0.45 s = 0.90 mJ. The 0.45 mJ left on the capacitor at 3 V cannot help without going below cutoff."
  },
  {
    "week": "05",
    "book": "giancoli",
    "section": "18–5",
    "page": 511,
    "end": 511,
    "viewer": 532,
    "focus": "Compare the two resistance forms of the power law. Identify which source variable remains fixed during the change.",
    "ask": "Two identical resistive heaters each rise from 10 to 12 Ω. One uses a constant 2 A source and the other a constant 20 V source. Which one draws more power after the rise than before?",
    "explain": "Both initially dissipate 40 W. Fixed current raises the first to 2² × 12 = 48 W. Fixed voltage lowers the second to 20²/12 ≈ 33.3 W."
  },
  {
    "week": "06",
    "book": "giancoli",
    "section": "19–3",
    "page": 533,
    "end": 533,
    "viewer": 554,
    "focus": "Assign a sign to each branch current before applying the junction rule. A negative result can correct an assumed arrow.",
    "ask": "A steady 35 mA enters a sensor board junction. Two known branches draw 18 and 24 mA away from it. If the only other branch is labeled as an output, what signed current should its meter show, positive outward?",
    "explain": "The two known outputs total 42 mA. Balance requires the third outward current to be 35 − 42 = −7 mA. The branch is feeding the junction despite the output label."
  },
  {
    "week": "07",
    "book": "giancoli",
    "section": "20–3",
    "page": 565,
    "end": 565,
    "viewer": 586,
    "focus": "Keep track of both directions in the magnetic force rule for a wire. Reversing the source of the field is different from reversing the current in the wire.",
    "ask": "A straight 50 mm segment carries 2 A along +x in a uniform 0.30 T field along +z. Both current and field reverse while their magnitudes stay fixed. What force acts on this segment afterward?",
    "explain": "The perpendicular segment experiences 2 × 0.050 × 0.30 = 0.030 N. Initially +x crossed with +z points toward −y. Reversing both factors preserves that direction, so the force is still 0.030 N toward −y."
  },
  {
    "week": "08",
    "book": "giancoli",
    "section": "20–7",
    "page": 572,
    "end": 572,
    "viewer": 593,
    "focus": "Identify the winding density in the long-solenoid field relation. The number of turns and the length can change together.",
    "ask": "A long, tightly wound air-core sensor coil has 800 turns over 0.40 m. A replacement has 1200 turns over 0.50 m. At the same current and far from either end, does the replacement increase field magnitude by 50%?",
    "explain": "The turn densities are 2000 and 2400 turns/m. The ideal field is proportional to this density at fixed current, giving a factor of 1.20. The field increases by only 20%."
  },
  {
    "week": "09",
    "book": "giancoli",
    "section": "21–2",
    "page": 592,
    "end": 592,
    "viewer": 613,
    "focus": "Distinguish the flux through a single loop from the total flux linkage reported for a winding.",
    "ask": "A 200-turn pickup trace is labeled total flux linkage. It rises linearly from 1 to 4 mWb·turn in 6 ms. With positive emf defined by the right-hand circulation for positive flux, what signed emf belongs on the trace?",
    "explain": "The linkage already includes all turns. Faraday’s law gives −0.003/0.006 = −0.50 V. Multiplying by 200 again would count the winding twice."
  },
  {
    "week": "10",
    "book": "giancoli",
    "section": "21–11",
    "page": 610,
    "end": 610,
    "viewer": 631,
    "focus": "Compare energy before and after a current change in an ideal linear inductor. Consider the sign of current separately from its magnitude.",
    "ask": "A 20 mH coil changes current from +3 to −1 A. Ignoring resistance, how much less energy is stored in the magnetic field at the end?",
    "explain": "The initial energy is 0.020 × 3²/2 = 0.090 J. The final energy is 0.010 J because the negative current also enters squared. The net decrease is 0.080 J, even though the field passed through zero."
  },
  {
    "week": "11",
    "book": "giancoli",
    "section": "22–3",
    "page": 629,
    "end": 630,
    "viewer": 650,
    "focus": "Relate phase to the fraction of a wavelength spanned by a known separation along the propagation direction.",
    "ask": "Two synchronized receivers lie 0.40 m apart along the path of a plane wave in vacuum. For frequency 375 MHz and wave speed 300,000,000 m/s, do they record the same signed electric field component when the upstream one sees its positive peak?",
    "explain": "The wavelength is 0.80 m, so the separation is half a cycle. At that instant the downstream receiver sees the negative peak. A comparison of magnitudes alone would miss the phase reversal."
  },
  {
    "week": "12",
    "book": "giancoli",
    "section": "23–5",
    "page": 657,
    "end": 657,
    "viewer": 678,
    "focus": "Check which angle is measured from the surface normal before applying Snell’s law.",
    "ask": "A ray in a fluid of index 1.33 strikes a flat plate of index 1.70 at 40° to the plate surface. A ray tracer reports 30.2° inside, measured from the normal. Is that output consistent with the geometry?",
    "explain": "The incident angle from the normal is 50°. The transmitted sine is 1.33 sin 50°/1.70, giving about 36.8° from the normal. The reported result instead uses 40° as the incident angle from the normal."
  },
  {
    "week": "13",
    "book": "giancoli",
    "section": "24–10",
    "page": 700,
    "end": 700,
    "viewer": 721,
    "focus": "Notice what information a squared projection preserves. A reading of transmitted intensity may not uniquely fix the direction of polarization.",
    "ask": "A lossless analyzer passes 75% of a linearly polarized beam. Is the incident polarization necessarily rotated +30° from its axis if signed angles are restricted to −90° through +90°?",
    "explain": "Both +30° and −30° give cos²θ = 0.75. A second reading with the analyzer turned +30° would give full transmission for the first case and 25% for the second. The original reading alone cannot choose the sign."
  },
  {
    "week": "14",
    "book": "giancoli",
    "section": "25–7",
    "page": 729,
    "end": 729,
    "viewer": 750,
    "focus": "Compare the angular spacing of two sources with the diffraction limit set by a circular aperture. Keep image enlargement separate from physical resolution.",
    "ask": "Two distant, equally bright, mutually incoherent point emitters are 50 µrad apart. A diffraction-limited camera has a circular 10 mm aperture and works at 500 nm. Under the Rayleigh criterion, could digital enlargement alone resolve the pair?",
    "explain": "The minimum angular spacing is about 1.22 × 500 nm / 10 mm = 61 µrad. The pair falls inside that limit. Enlarging the sampled image cannot reduce the optical criterion."
  }
] satisfies ReadingCheck[]
