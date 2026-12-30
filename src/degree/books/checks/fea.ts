import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "shigley",
    "section": "19–7",
    "page": 968,
    "end": 969,
    "viewer": 989,
    "focus": "Identify the output that justifies adding detail. A model may resolve the motion at a station while smoothing away the feature that sets local stress.",
    "ask": "A beam mesh predicts a gripper tip motion of 0.804 mm under a specified force. An independent elastic calculation gives 0.800 mm. The mesh preserves section stiffness but omits a narrow slot for a cable. Which outputs, tip motion and peak stress at the slot, have passed a 1% comparison?",
    "explain": "The tip error relative to the benchmark is 0.004/0.800 = 0.5%, so that output passes this comparison. The model has no slot edge at which to recover the peak. Checking that stress needs a model with the actual slot geometry and its own benchmark."
  },
  {
    "week": "02",
    "book": "shigley",
    "section": "19–3",
    "page": 961,
    "end": 962,
    "viewer": 982,
    "focus": "Track a prescribed displacement back into the original row of the stiffness matrix. That row also includes any load applied directly at the restraint.",
    "ask": "An actuator holds the right node of a spring 0.60 mm to the right of its unloaded position. The left node has moved 0.25 mm right. The rate is 80 N/mm and a separate cable pulls the right node 40 N right. What signed force does the actuator apply to that node, with right positive?",
    "explain": "The spring needs a net external force of 80(0.60 − 0.25) = 28 N at its right node. The cable already supplies 40 N. The actuator contributes −12 N, which means it pushes left while holding a positive displacement."
  },
  {
    "week": "03",
    "book": "shigley",
    "section": "4–7",
    "page": 188,
    "end": 188,
    "viewer": 209,
    "focus": "Compare the area under a linear load curve with the slope of stored energy as a function of displacement. The latter determines first-order virtual work.",
    "ask": "A fixed-base axial element stores 0.12 J at a tip extension of 0.40 mm. It is linear elastic and unloaded at zero extension. For an extra virtual tip extension of 1 μm, how much first-order internal work should the code report?",
    "explain": "Stored energy equals half the current force times extension, so the force is 2(0.12)/0.00040 = 600 N. Its product with the virtual extension is 0.00060 J. Using the average force during loading would halve this result."
  },
  {
    "week": "04",
    "book": "shigley",
    "section": "19–8",
    "page": 970,
    "end": 971,
    "viewer": 991,
    "focus": "Find the temperature assigned to the stress-free state before interpreting a contour. Passing a field from a heat solver leaves that choice to the structural model.",
    "ask": "A short linear elastic bar is fixed axially at both ends and stress-free at 35 °C. Ignore buckling. A solver uses 20 °C instead as its stress-free state. Use E = 100 GPa and α = 16 μm/(m·K). For uniform operation at 50 °C, what is the calculated axial stress minus the correct one, with tension positive?",
    "explain": "The restrained thermal stress is −Eα times the rise. The model uses 30 K instead of 15 K, giving −48 MPa instead of −24 MPa. The calculated stress minus the correct stress is −24 MPa."
  },
  {
    "week": "05",
    "book": "shigley",
    "section": "19–3",
    "page": 961,
    "end": 961,
    "viewer": 982,
    "focus": "Treat an inclined truss member as an axial spring and project the relative displacement onto its axis. Which two signs change if the end labels swap?",
    "ask": "A pin-ended bar points from A to B along (0.8, 0.6). A is fixed and B moves (0.10, −0.05) mm in global coordinates. A preprocessing step reverses the bar’s local numbering. In a small-displacement model with rate 900 N/mm, what axial force should the reversed element report, taking tension positive?",
    "explain": "From B to A the relative motion is (−0.10, 0.05) mm and the unit direction is (−0.8, −0.6). Their dot product is +0.050 mm. The tensile force stays +45 N because both vectors reversed."
  },
  {
    "week": "06",
    "book": "shigley",
    "section": "19–2",
    "page": 959,
    "end": 961,
    "viewer": 980,
    "focus": "Look at which nodal motions a line element accepts. A connection can transmit a couple only through degrees of freedom or force paths that can do the corresponding work.",
    "ask": "A rigid planar arm turns through a small angle about a pin. A horizontal truss tie runs from a fixed wall to the pin center, and the pin center cannot translate. The analyst relies on that tie alone to balance a 30 N·m couple on the arm. Can this model hold static equilibrium?",
    "explain": "The tie’s attachment has zero translation under the free rotation, so the tie does no virtual work. Its force also passes through the pivot and gives zero moment there. A tie attached off the pivot with a 0.20 m perpendicular lever arm could instead balance the couple at 150 N."
  },
  {
    "week": "07",
    "book": "hibbeler",
    "section": "10.1",
    "page": 489,
    "end": 490,
    "viewer": 514,
    "focus": "Trace the Poisson contribution through the thickness. Some in-plane loadings make a suppressed strain component vanish even on free faces.",
    "ask": "A homogeneous isotropic sheet under plane stress has σₓ = +75 MPa, σᵧ = −75 MPa and zero shear. Assume small linear elastic strain, ν = 0.30 and no heating. Would a measured zero thickness strain alone prove that the faces were restrained?",
    "explain": "No. Under plane stress the thickness strain is −ν(σₓ + σᵧ)/E, which vanishes here because the two stresses cancel in the sum. Another loading with a nonzero stress sum would help distinguish the boundary conditions."
  },
  {
    "week": "08",
    "book": "shigley",
    "section": "19–1",
    "page": 958,
    "end": 959,
    "viewer": 979,
    "focus": "Distinguish the straight sides of the mesh from the strain field inside each triangle. If the physical strain varies linearly in bending, which part can a constant-strain element reproduce?",
    "ask": "A straight-sided strip in pure bending has axial strain increasing linearly from −600 με at y = −6 mm to +600 με at y = 6 mm. One constant-strain triangle has vertices at y = −6, −6 and +6 mm. Even if it reproduced the exact area-average strain, what value would it assign at its upper vertex without nodal averaging?",
    "explain": "An affine field averages to its value at the centroid. Here the centroid is at y = −2 mm, giving −200 με. A constant field would carry that compression to the upper vertex where the true strain is tensile."
  },
  {
    "week": "09",
    "book": "kreyszig",
    "section": "19.5",
    "page": 836,
    "end": 837,
    "viewer": 862,
    "focus": "Follow the polynomial degree through the integrand. A simple displacement field can produce a higher power in the work integral.",
    "ask": "On a reference interval from −1 to 1, a load term including the mapping factor is 90ξ⁴ N. A two-point Gauss rule uses ξ = ±1/√3 with weight 1 each. How much load does the rule miss?",
    "explain": "Both samples equal 90/9 = 10 N, giving 20 N. Direct integration gives 90(2/5) = 36 N. The missing 16 N comes from a fourth power beyond the rule’s cubic guarantee."
  },
  {
    "week": "10",
    "book": "shigley",
    "section": "19–4",
    "page": 964,
    "end": 965,
    "viewer": 985,
    "focus": "Read the mesh comparison with the reported location in mind. A fixed instrument samples a physical region even when the mesh changes.",
    "ask": "A 4 mm strain gauge averages along a straight path. A coarse mesh gives constant axial strain of 600 με over its first 1 mm and 200 με over the remaining 3 mm. A fine mesh gives 900 με over the first 0.5 mm and 220 με over the rest. Does the predicted gauge reading change by more than 3% relative to the coarse result?",
    "explain": "The path averages are (600 + 3 × 200)/4 = 300 με and (0.5 × 900 + 3.5 × 220)/4 = 305 με. The gauge change is about 1.67%, within the comparison limit. The 50% rise in the sampled peak concerns a different output."
  },
  {
    "week": "11",
    "book": "bergman",
    "section": "3.1.2",
    "page": 114,
    "end": 115,
    "viewer": 140,
    "focus": "At a boundary node, identify the temperature on each side of a convection resistance. Putting the fluid temperature directly on the surface changes the network.",
    "ask": "A steady insulated-sided slab has a hot face fixed at 80 °C and total through-thickness conductance 6 W/K. Its opposite face loses heat to air at 20 °C through hA = 3 W/K. With no heat generation, by what factor would a model overpredict heat loss if it fixed the opposite face at air temperature?",
    "explain": "The conduction and convection resistances add to 1/6 + 1/3 = 0.50 K/W, so heat leaves at 60/0.50 = 120 W. The exposed surface is at 20 + 120/3 = 60 °C. Setting it to 20 °C removes the film resistance and predicts 6 × 60 = 360 W, three times the physical rate."
  },
  {
    "week": "12",
    "book": "shigley",
    "section": "19–10",
    "page": 973,
    "end": 974,
    "viewer": 994,
    "focus": "Separate the existence of a mode from its participation in forced motion. Inspect how modal analysis uses shape as well as frequency.",
    "ask": "A symmetric frame has a mode with horizontal displacements proportional to (+1, −2, +1) at three ports. In linear uncoupled modal analysis, excitation is the force vector dotted with this shape. If all three forces are 15 N in phase at that natural frequency and the frame starts at rest, will this mode be excited?",
    "explain": "The modal force is 15(1 − 2 + 1) = 0. The two outer contributions cancel the middle one, so this mode stays at rest. A frequency match alone cannot overcome zero projection."
  },
  {
    "week": "13",
    "book": "kreyszig",
    "section": "19.2",
    "page": 801,
    "end": 802,
    "viewer": 827,
    "focus": "At a stiff contact, a tiny Newton correction may correspond to a substantial force imbalance. Read the termination criterion in the units of each quantity.",
    "ask": "A contact iteration has a signed resisting force minus applied force of +180 N and tangent stiffness 90,000 N/mm. A solver proposes to accept the current state before applying its next correction when the correction magnitude is below 0.005 mm. Does that rule ensure the required 10 N maximum residual here?",
    "explain": "The proposed correction is −180/90,000 = −0.002 mm. It satisfies the displacement rule even though the current residual is 18 times the allowed force. The solver needs a force check on the state it will accept."
  },
  {
    "week": "14",
    "book": "shigley",
    "section": "19–5",
    "page": 966,
    "end": 966,
    "viewer": 987,
    "focus": "Check the resultant moment as well as the force when replacing a contact patch by nodal loads. Some elements have no nodal rotation to receive a corrective couple.",
    "ask": "A planar lug needs a 6 kN rightward force whose line passes 2 mm above the bore center. The mesh offers two load nodes 5 mm above and 5 mm below the center, with horizontal forces only. How should the two forces be split to preserve the original force and moment?",
    "explain": "Call the upper and lower rightward forces U and L in kN. Their sum is 6 and matching clockwise moment gives 5(U − L) = 12 in kN·mm. Apply 4.2 kN above and 1.8 kN below. This preserves the resultant while leaving the local pressure distribution unresolved."
  }
] satisfies ReadingCheck[]
