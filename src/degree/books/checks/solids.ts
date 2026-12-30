import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "hibbeler",
    "section": "1.5",
    "page": 32,
    "end": 32,
    "viewer": 57,
    "focus": "Compare average shear over an interface with the local stress at its edges. Decide which claim an area calculation can support.",
    "ask": "A bonded lap carries 1.8 kN parallel to a single rectangular adhesive layer 20 mm wide. What minimum overlap length meets an average shear limit of 3 MPa, ignoring peel and bending?",
    "explain": "At 3 N/mm² the bond needs 1800/3 = 600 mm². Dividing by the width gives 30 mm of overlap. This average cannot establish the peak stress near either edge."
  },
  {
    "week": "02",
    "book": "hibbeler",
    "section": "3.6",
    "page": 104,
    "end": 104,
    "viewer": 129,
    "focus": "Relate lateral strain to the distance a surface moves toward a bore. Find the side with the least space before testing for contact.",
    "ask": "A 24.000 mm round plug sits parallel to a rigid 24.010 mm bore with its axis held 0.002 mm off center. With free sides the isotropic elastic plug would see uniform axial strain −0.001 under compression. Its Poisson ratio is 0.30. Would contact begin before this target?",
    "explain": "The nominal radial gap is 0.005 mm, leaving only 0.003 mm on the near side. Free transverse strain is +0.00030, so the 12 mm radius would grow by 0.0036 mm. That exceeds the near gap. Contact begins even though the free diameter would still be smaller than the bore."
  },
  {
    "week": "03",
    "book": "hibbeler",
    "section": "4.6",
    "page": 153,
    "end": 153,
    "viewer": 178,
    "focus": "Separate the length change a heated bar would choose freely from the length change its supports actually impose.",
    "ask": "A uniform, linearly elastic 400 mm bar starts unstressed between moving grips. The bar has expansion coefficient 16.5 µm/(m·K). The grips separate by 0.0045 mm per kelvin regardless of force. With E = 110 GPa and no buckling, what stress follows a uniform 40 K rise, taking tension positive?",
    "explain": "The grips separate by 0.0045 × 40 = 0.180 mm. The bar would expand by 0.264 mm if free. Mechanical strain is (0.180 − 0.264)/400 = −0.00021, so the stress is −23.1 MPa. The bar lengthens yet carries compression because the grips lag its free growth."
  },
  {
    "week": "04",
    "book": "hibbeler",
    "section": "4.4",
    "page": 139,
    "end": 139,
    "viewer": 164,
    "focus": "Locate the displacement condition needed in addition to equilibrium. A rigid crosshead can enforce compatibility even on unequal rods.",
    "ask": "A rigid crosshead slides without tilting on frictionless guides. Two initially unstressed parallel rods attach it to a wall with axial stiffnesses 3 and 7 kN/mm. Under a 4 kN axial pull, can the less stiff rod stay within a 1.0 kN force limit?",
    "explain": "Both rods elongate by the same amount, 4/(3 + 7) = 0.40 mm. The less stiff rod carries 3 × 0.40 = 1.2 kN and exceeds the limit. The second rod carries the other 2.8 kN."
  },
  {
    "week": "05",
    "book": "hibbeler",
    "section": "5.2",
    "page": 185,
    "end": 186,
    "viewer": 210,
    "focus": "Compare the radius of a stress reading with the outer radius used in a shaft limit. For elastic torsion the same torque acts across the section.",
    "ask": "A hollow circular shaft has inner radius 12 mm and outer radius 20 mm. The inferred shear stress at the inner wall is 42 MPa in pure elastic torsion of a homogeneous shaft. Is the entire wall below 65 MPa?",
    "explain": "Shear stress scales with distance from the axis, so the outer value is 42 × 20/12 = 70 MPa. The wall exceeds the limit near its outside surface. The absence of material inside the bore does not change this stress ratio."
  },
  {
    "week": "06",
    "book": "hibbeler",
    "section": "6.4",
    "page": 290,
    "end": 290,
    "viewer": 315,
    "focus": "Follow the linear bending stress through the centroidal neutral axis. Distances to both extreme fibers matter on an asymmetric section.",
    "ask": "A homogeneous beam in linear elastic pure bending about a principal axis has top and bottom faces 12 mm above and 28 mm below the neutral axis. The top surface stress at one section is 36 MPa in compression. Does the bottom at that section meet an 80 MPa tensile limit?",
    "explain": "The stress magnitude rises by 36/12 = 3 MPa per millimeter away from the neutral axis. The bottom is in tension at 3 × 28 = 84 MPa. It exceeds the limit even with a modest top reading."
  },
  {
    "week": "07",
    "book": "hibbeler",
    "section": "7.3",
    "page": 382,
    "end": 383,
    "viewer": 407,
    "focus": "Assign each shear connector a length of joint before checking its force. Distinguish the nominal pitch from an actual interval between neighbors.",
    "ask": "A joint transfers uniform shear flow of 25 N/mm through a single row of fasteners every 24 mm. One interior fastener is missing. Model each remaining fastener as carrying the flow halfway to its neighbors on both sides. Can the two next to the gap each meet an 800 N limit?",
    "explain": "A regular station transfers 25 × 24 = 600 N. Each station beside the gap serves half of 24 mm on one side and half of 48 mm on the other. Its force rises to 25 × 36 = 900 N, exceeding the limit. This is a tributary-length estimate of redistribution."
  },
  {
    "week": "08",
    "book": "hibbeler",
    "section": "12.1",
    "page": 576,
    "end": 576,
    "viewer": 601,
    "focus": "Interpret bending rigidity as the link between moment and curvature. Inferring rotation also requires a distance along the beam.",
    "ask": "A small-deflection elastic beam carries a constant 18 N·m bending moment over a 0.40 m segment with EI = 600 N·m². Does the magnitude of the slope change exceed 10 mrad there?",
    "explain": "The curvature magnitude is 18/600 = 0.030 m⁻¹. Over 0.40 m the slope changes by about 0.012 rad or 12 mrad. The segment exceeds the stated limit even if one end is horizontal."
  },
  {
    "week": "09",
    "book": "hibbeler",
    "section": "14.8",
    "page": 775,
    "end": 776,
    "viewer": 800,
    "focus": "In Castigliano’s theorem, note which load is varied to obtain a displacement. Keep the other independent loads fixed during that differentiation.",
    "ask": "A linear elastic frame stores U = 0.002P² + 0.001PQ + 0.003Q² in N·mm for signed loads P and Q entered in newtons. With P = 0 and Q = 100 N, is displacement along the positive P direction necessarily zero?",
    "explain": "The partial derivative with respect to P is 0.004P + 0.001Q in millimeters. It gives +0.10 mm even when P vanishes. Removing P from the formula before differentiating would hide this coupling."
  },
  {
    "week": "10",
    "book": "hibbeler",
    "section": "9.3",
    "page": 450,
    "end": 451,
    "viewer": 475,
    "focus": "Read the qualifier on maximum in-plane shear. First determine which principal values can be reached by rotating axes within the plane.",
    "ask": "A thin sheet carries equal biaxial tension of 70 MPa without in-plane shear. A report says that no plane through this stress state carries shear. Is that claim valid under plane stress?",
    "explain": "Rotations in the sheet leave both in-plane principal values at 70 MPa and in-plane shear at zero. The third principal value is 0 MPa. Tilting a cut halfway between a tensile principal direction and the thickness direction gives shear magnitude (70 − 0)/2 = 35 MPa."
  },
  {
    "week": "11",
    "book": "hibbeler",
    "section": "10.5",
    "page": 508,
    "end": 508,
    "viewer": 533,
    "focus": "Compare two gauge directions at equal and opposite angles to x. Identify the terms that change sign when the angle is reversed.",
    "ask": "Two co-located strain grids at +30° and −30° from x toward y give 180.0 and 93.4 µε respectively. Both include the same unknown additive offset. Under small strain, can you recover signed engineering shear without axial grids, with positive shear increasing the +45° reading?",
    "explain": "At opposite angles the axial terms and offset are identical. The shear terms are ±(γ/2) sin 60°, so subtracting the second reading from the first leaves γ sin 60°. Thus γ = 86.6/sin 60° ≈ +100 µε, independent of the shared offset."
  },
  {
    "week": "12",
    "book": "hibbeler",
    "section": "8.1",
    "page": 410,
    "end": 411,
    "viewer": 435,
    "focus": "Follow the force balance across a hemisphere. Distinguish the area collecting the pressure load from the material area resisting that load.",
    "ask": "In a thin spherical shell model the mean radius stays at 180 mm while the uniform wall thickness falls from 3.6 to 2.4 mm. The internal pressure difference above ambient falls from 0.50 to 0.36 MPa. Does the new membrane stress remain below an illustrative limit of 13 MPa?",
    "explain": "Pressure acts on a projected area πr² and tension acts around the cut on area 2πrt. Thus stress is pr/(2t), rising from 12.5 to 13.5 MPa. The reduction in pressure is too small to offset the thinner wall, so the new state exceeds the model limit."
  },
  {
    "week": "13",
    "book": "hibbeler",
    "section": "10.7",
    "page": 526,
    "end": 527,
    "viewer": 551,
    "focus": "Read the cross term in the plane-stress distortion-energy criterion. The relative signs of the principal stresses matter.",
    "ask": "A ductile plate has uniaxial yield stress 180 MPa. Its in-plane principal stresses are +120 and −100 MPa, with no through-thickness stress. Would comparing the largest principal magnitude with 180 MPa agree with a von Mises yield screen?",
    "explain": "The largest magnitude is only 120 MPa. The von Mises value is √(120² + 120 × 100 + 100²) MPa, about 191 MPa. The opposing signs raise the equivalent stress above yield in this model."
  },
  {
    "week": "14",
    "book": "hibbeler",
    "section": "13.3",
    "page": 671,
    "end": 671,
    "viewer": 696,
    "focus": "Use the end restraints to find the equivalent pin-ended length before comparing ideal elastic buckling loads.",
    "ask": "A pin-ended slender column of length 2.0 m has ideal Euler load 12 kN. A proposed replacement of identical flexural rigidity is 1.2 m long with one end fixed and the other free. Assuming both remain in the Euler regime, does shortening increase the ideal load?",
    "explain": "The replacement has effective length 2(1.2) = 2.4 m, longer than the original effective length. Euler load scales with inverse effective length squared, giving 12(2/2.4)² ≈ 8.33 kN. The new support condition outweighs the reduction in physical length."
  }
] satisfies ReadingCheck[]
