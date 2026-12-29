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
    "focus": "Track the sign of lateral strain during axial compression. Convert the strain to a size change on the transverse dimension.",
    "ask": "A round plug 25.000 mm in diameter sits in a rigid bore of diameter 25.006 mm. The plug has Poisson ratio 0.30 and would undergo uniform axial strain −0.001 in unrestrained linear compression. Is the free lateral expansion small enough to avoid contact?",
    "explain": "The free transverse strain would be +0.00030, increasing diameter by 0.0075 mm. The available diametral clearance is only 0.006 mm. Contact begins before the target compression, so the unrestrained model cannot predict the final contact stress."
  },
  {
    "week": "03",
    "book": "hibbeler",
    "section": "4.6",
    "page": 153,
    "end": 153,
    "viewer": 178,
    "focus": "Separate the length change a heated bar would choose freely from the length change its supports actually impose.",
    "ask": "An initially unstressed 400 mm bar with thermal expansion coefficient 16.5 µm/(m·K) warms by 40 K. Supports permit just 0.18 mm total growth. With E = 110 GPa and no buckling, what signed elastic stress results, taking tension positive?",
    "explain": "Free expansion would be 0.264 mm. The mechanical strain is (0.18 − 0.264)/400 = −0.00021. Multiplication by E gives −23.1 MPa, compression even though the bar lengthens."
  },
  {
    "week": "04",
    "book": "hibbeler",
    "section": "4.4",
    "page": 139,
    "end": 139,
    "viewer": 164,
    "focus": "Locate the displacement condition needed in addition to equilibrium. A rigid crosshead can enforce compatibility even on unequal rods.",
    "ask": "A crosshead slides without tilting on frictionless guides. Two initially unstressed parallel rods attach it to a wall with axial stiffnesses 3 and 7 kN/mm. Under a 4 kN axial pull, can the weaker rod stay within a 1.0 kN force limit?",
    "explain": "Both rods elongate by the same amount, 4/(3 + 7) = 0.40 mm. The weaker one carries 3 × 0.40 = 1.2 kN and exceeds the limit. The second rod carries the other 2.8 kN."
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
    "ask": "A homogeneous beam bends elastically about a principal axis without axial force. Its top is 12 mm above the neutral axis and its bottom 28 mm below. A top gauge implies 36 MPa compression. Does the bottom meet an 80 MPa tensile limit?",
    "explain": "The stress magnitude rises by 36/12 = 3 MPa per millimeter away from the neutral axis. The bottom is in tension at 3 × 28 = 84 MPa. It exceeds the limit even with a modest top reading."
  },
  {
    "week": "07",
    "book": "hibbeler",
    "section": "7.3",
    "page": 382,
    "end": 383,
    "viewer": 407,
    "focus": "Read shear flow as force per length along a joint. Identify the portion of the joint served by one fastening station.",
    "ask": "A flange must transfer a total uniform shear flow of 45 N/mm to a web. Two identical fasteners share each station equally, each limited to 800 N in shear. Stations repeat every 40 mm. Does this spacing pass the model?",
    "explain": "One station transfers 45 × 40 = 1800 N. Equal sharing still gives 900 N per fastener, above the limit. The model allows spacing at most 1600/45 mm, so a whole-millimeter selection cannot exceed 35 mm."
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
    "focus": "Orient each strain gauge axis before using its reading. A diagonal on the opposite side of the x direction reverses one term in the transformation.",
    "ask": "A rectangular rosette reads 100 µε along x, 60 µε along y and 130 µε at −45° from x. With positive engineering shear defined to increase the +45° normal strain, what signed shear strain do these readings imply?",
    "explain": "The mean of the axial readings is 80 µε. At −45° the measured strain equals that mean minus half the engineering shear. Solving 130 = 80 − γ/2 in microstrain gives γ = −100 µε."
  },
  {
    "week": "12",
    "book": "hibbeler",
    "section": "8.1",
    "page": 410,
    "end": 411,
    "viewer": 435,
    "focus": "Compare the membrane force balances for a cylinder and a sphere. Hold pressure, wall thickness and radius fixed for the comparison.",
    "ask": "A thin cylindrical shell ends in a hemispherical cap of the same 100 mm radius and 2 mm thickness. At 0.80 MPa gauge pressure, is the cap’s membrane stress as large as the cylinder’s hoop stress away from the junction?",
    "explain": "The cylinder hoop stress is pr/t = 40 MPa. The spherical cap carries pr/(2t) = 20 MPa in either tangent direction. The membrane comparison does not resolve local bending at the junction."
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
    "focus": "Identify the distance between effective zero-moment points before comparing ideal elastic buckling loads.",
    "ask": "A pin-ended slender column of length 2.0 m has ideal Euler load 12 kN. A proposed replacement of identical flexural rigidity is 1.2 m long with one end fixed and the other free. Assuming both remain in the Euler regime, does shortening increase the ideal load?",
    "explain": "The replacement has effective length 2(1.2) = 2.4 m, longer than the original effective length. Euler load scales with inverse effective length squared, giving 12(2/2.4)² ≈ 8.33 kN. The new support condition outweighs the reduction in physical length."
  }
] satisfies ReadingCheck[]
