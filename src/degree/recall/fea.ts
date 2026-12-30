import figures02 from '../figures/returns/fea/02'
import figures03 from '../figures/returns/fea/03'
import figures05 from '../figures/returns/fea/05'
import figures06 from '../figures/returns/fea/06'
import figures08 from '../figures/returns/fea/08'
import figures11 from '../figures/returns/fea/11'
import figures13 from '../figures/returns/fea/13'
import figures14 from '../figures/returns/fea/14'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:4, objective:"Check stored strain energy against external work during proportional linear loading.",
    checks:[
      numerical("A supported linear elastic model is loaded proportionally from zero. The only two nonzero applied force components at full load are +5 kN and −2 kN. Their conjugate displacement components are +0.30 and −0.45 mm. Supports do not move. What elastic strain energy should the solver report?",
        "Stored energy", "J", 1.2, .002,
        "Pair each force with the displacement on its own signed axis.", [
          text("The final force–displacement product is 5 × 0.30 + (−2)(−0.45) = 2.40 kN·mm. Each kN·mm equals one joule."),
          text("For a linear ramp the mean force along the path is half the final force. The stored energy is 1.20 J."),
        ], "Both forces do positive work. Reversing the coordinate convention for either component leaves its product unchanged.",
        [[2.4, "This uses both final forces throughout the motion. Each force actually starts at zero and grows linearly."]]),
      decide("A bracket model has zero externally applied nodal force, but a fixture imposes a nonzero displacement against an elastic restraint. The solver reports positive strain energy. Which work term should the audit include?", [
          ["Only loads at free displacement coordinates","There are no applied forces there. The imposed fixture motion can still supply work."],
          ["Gravity, even when absent from the model","An omitted physical effect cannot explain an energy balance within the equations actually solved."],
          ["Reaction work along the imposed displacement","A prescribed coordinate can carry force while moving. Its force history contributes to the work."],
        ], 2, "Which boundary moves while transmitting a force?", [
          text("A zero-displacement support contributes no work, but a moving displacement boundary is a loading device."),
          text("Integrate the force exerted by that fixture on the model over the imposed motion. In linear proportional loading this gives half the final product."),
        ], "A single stretched spring with one driven end stores positive energy even with no force-controlled degrees of freedom."),
    ]
  },
  {
    drawings:figures02,
    week:"02", anchor:4, objective:"Recover reactions at prescribed degrees of freedom by subtracting any applied load on the same row.",
    checks:[
      decide("Two support reactions in a constrained linear model were recovered as the corresponding entries of Ku. An applied nodal force also acts at one of these prescribed coordinates. What should be reported as the support force on the structure there?", [
          ["The entry of Ku minus the applied nodal force.","The internal equilibrium row balances the total external force at that coordinate."],
          ["The entry of Ku alone.","That would include both the prescribed-coordinate force and the support reaction."],
          ["The applied nodal force minus Ku.","This is the opposite force convention, giving the force exerted on the support."],
        ], 0, "Retain the unmodified equilibrium row at the prescribed coordinate.", [
          text("The complete row satisfies (Ku)ᵢ = Fᵢ + Rᵢ. The applied load is known independently of the support reaction."),
          text("Isolate Rᵢ by subtracting Fᵢ. Replacing the row to enforce displacement destroys the equation needed for this recovery."),
        ], "With no elastic deformation the support must oppose any applied force on that row."),
      numerical("A prescribed node moves +0.20 mm and is linked to two adjacent nodes at −0.10 and +0.50 mm by springs of 40 and 70 N/mm respectively. A +6 N force acts directly at the prescribed node. Find the signed force of the displacement fixture on that node, positive right.",
        "Fixture force", "N", -15, .01,
        "The springs pull toward their neighbors. Add the applied force before balancing the fixture.", [
          text("The left spring pulls with −12 N. The right spring pulls with +21 N. The springs together therefore act with +9 N."),
          text("Balancing +9 N and +6 N requires a fixture force of −15 N."),
        ], "The sum −12 + 21 + 6 − 15 vanishes. A fixture that pulled right would increase the imbalance.",
        [[-9, "This balances just the two springs. The applied +6 N also reaches the prescribed coordinate."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:4, objective:"Use the weak form to distinguish an element’s constant axial force from the varying continuum force.",
    checks:[
      numerical("One linear axial element represents a uniform 0.50 m bar fixed at the left. A rightward end load of 100 N and a uniform rightward line load of 600 N/m act together. Use consistent loading. Find the tensile force computed from EA times the element displacement gradient.",
        "Element force", "N", 250, .02,
        "How much of the line load enters the free endpoint’s equation?", [
          text("The consistent nodal loads split 300 N equally between the two endpoints. Only the free-end equation sets the displacement increment."),
          text("The element force EAΔu/L therefore equals 100 + 150 = 250 N."),
        ], "The exact internal force decreases from 400 N to 100 N. This constant approximation equals the exact midpoint value.",
        [[400, "This is the exact force near the clamp and the magnitude of its reaction. The single linear element stores only a constant strain."]]),
      decide("A two-node axial element with constant EA gives the exact free-end displacement of a fixed-free bar under uniform axial line load and zero end traction. Why can it still report nonzero constant stress at the free end?", [
          ["The solver has added an unreported end force.","Consistent nodal forces represent work of the distributed load. They do not constitute an extra physical traction."],
          ["The linear displacement restricts the stress field.","A constant gradient gives constant constitutive stress while the exact solution requires a gradient varying along the bar."],
          ["Exact end motion implies true stress is constant.","An integral of strain can be exact even when its local distribution differs."],
        ], 1, "Differentiate the permissible element displacement once.", [
          text("The linear shape functions make displacement slope constant over the element. Constant EA then gives a single axial force."),
          text("A uniform nonzero line load requires the exact axial force to vary. Matching net extension cannot also match that field at both ends."),
        ], "Splitting the bar into smaller elements permits a sequence of different slopes, which can approximate the varying field more closely."),
    ]
  },
  {
    week:"04", anchor:2, objective:"Remove the free thermal strain before converting imposed displacement into stress.",
    checks:[
      decide("An unconstrained uniform rod heats uniformly. One axial end is fixed only to remove rigid translation, the other has zero traction. The material expands freely along the bar and E and α are constant and positive. What stress should an exact linear axial element give?", [
          ["Zero","The total strain equals the free thermal strain, leaving no mechanical strain."],
          ["Uniform compression of magnitude EαΔT","That result requires preventing the axial extension at both ends."],
          ["Uniform tension of magnitude EαΔT","Total extension alone does not establish a tensile mechanical strain when the rod heats."],
        ], 0, "Does the chosen reference end prevent an increase in length?", [
          text("The reference sets one displacement to zero. A linear field can still expand by αΔT times the full length."),
          text("Subtract the free strain from the displacement gradient. The resulting stress vanishes, consistent with the zero traction."),
        ], "Restraining the other end also would create compression under this heating condition."),
      numerical("A 400 mm axial rod with E = 100 GPa and α = 15 μm/(m·K) warms by 40 K. Prescribed endpoint motion increases its length by 0.16 mm. With uniform conditions, no distributed force and tension positive, find the signed axial stress.",
        "Stress", "MPa", -20, .01,
        "Compare the imposed extension with the stress-free thermal extension.", [
          text("The total strain is 0.16/400 = 0.00040. The thermal strain is 15 × 10⁻⁶ × 40 = 0.00060."),
          text("The mechanical strain is −0.00020. Multiplying by 100000 MPa gives −20 MPa."),
        ], "The rod grows in length while carrying compression. Its ends allow less than the 0.24 mm free extension.",
        [[40, "This multiplies total strain by E. Free thermal expansion must first be removed."]]),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:2, objective:"Project a prescribed joint displacement onto a truss member and return its axial action to global axes.",
    checks:[
      numerical("A linear truss bar runs from a fixed end toward a joint in unit direction (−0.8, +0.6). The joint is displaced by (+0.20, 0) mm. Axial stiffness is 750 N/mm. Find the signed vertical component of the external force required at that joint to balance this bar alone, positive upward.",
        "External vertical component", "N", -72, .01,
        "Project motion along the bar first, then project the resulting force back to the vertical axis.", [
          text("Axial extension is −0.8 × 0.20 = −0.16 mm. The bar carries −120 N with tension positive."),
          text("The applied vector needed at the moving end is the signed axial force times the unit direction. The vertical component is −120 × 0.6 = −72 N."),
        ], "In compression the bar pushes the joint upward and left. The imposed motion requires a downward and rightward reaction from the loading device.",
        [[72, "This is the vertical force exerted by the bar on the joint. The external balancing action points the other way."]]),
      decide("An unloaded pin-jointed truss is modeled at small displacement. One bar is horizontal. Both endpoints are constrained horizontally and the right endpoint alone receives a tiny vertical displacement. What axial extension appears to first order?", [
          ["Equal to the vertical displacement","The vertical difference is perpendicular to the original bar axis."],
          ["Zero","The first-order projection onto the original axis vanishes. The exact length change is of higher order."],
          ["Equal to half the vertical displacement","Averaging endpoint motions cannot substitute for a relative axial projection."],
        ], 1, "Differentiate the changed length with respect to the vertical displacement at zero.", [
          text("With the other end fixed the new length is the square root of the sum of original length squared and vertical offset squared."),
          text("The derivative at zero vanishes. A linear truss stiffness alone cannot resist this transverse perturbation through axial stretch."),
        ], "A prestressed bar could exhibit transverse geometric stiffness. This bar starts unloaded."),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:4, objective:"Match the beam tip stiffness to the actual rotational constraint at the loaded end.",
    checks:[
      decide("A uniform Euler–Bernoulli beam is clamped at its left end. The right end receives a vertical force. A guide is added that permits vertical translation but now holds the right-end rotation at zero. Compared with a moment-free tip, what happens to vertical stiffness?", [
          ["It falls to one quarter.","Adding this constraint restricts admissible motion and increases the resisting force for a given displacement."],
          ["It stays unchanged.","The guide produces an end moment even though it allows vertical translation."],
          ["It becomes four times as large.","Constraining rotation changes 3EI/L³ to 12EI/L³ for this linear uniform beam."],
        ], 2, "Compare the right-end bending stiffness before and after eliminating a free rotation.", [
          text("With rotation held, the translation entry is 12EI/L³. With zero applied moment, rotation is allowed to adjust."),
          text("Condensing that rotation subtracts 9EI/L³, leaving 3EI/L³. Their ratio is four."),
        ], "The guide can exert a moment while doing no work through rotation, since its rotation remains zero."),
      numerical("A horizontal 1.50 m uniform Euler–Bernoulli element has EI = 22500 N·m². The left end is fixed. The right is displaced 2.0 mm downward with rotation constrained to zero. With no distributed load, what signed external vertical force holds this motion, upward positive?",
        "Holding force", "N", -160, .05,
        "The right-end moment is a reaction. Its rotation is known.", [
          text("Only the right vertical translation is nonzero. The corresponding stiffness coefficient is 12EI/L³ = 80000 N/m."),
          text("Multiplying by −0.0020 m gives a downward force of −160 N."),
        ], "A moment-free tip at the same displacement would need only −40 N. The rotational restraint increases the required load.",
        [[-40, "This uses the freely rotating tip stiffness. The guide holds the rotation fixed here."]]),
    ]
  },
  {
    week:"07", anchor:2, objective:"Distinguish the vanishing out-of-plane quantity in plane stress and plane strain.",
    checks:[
      decide("A thin isotropic sheet carries equal positive in-plane tensile stresses with its faces free. Use plane stress, a positive Poisson ratio and no thermal strain. What is expected through its thickness?", [
          ["A contraction with zero normal stress","Poisson contraction is free to develop because the faces carry no normal traction."],
          ["Zero strain with zero normal stress","Suppressing the contraction would require a restraining stress."],
          ["An expansion with positive normal stress","The faces are traction-free and the transverse strain from in-plane tension is negative."],
        ], 0, "Choose which quantity the free faces constrain.", [
          text("In the plane stress model the thickness stress is zero. Hooke’s law leaves the negative Poisson terms from both in-plane stresses."),
          text("The sheet thins, even though the normal stress through its thickness vanishes."),
        ], "If out-of-plane strain were suppressed instead, a positive out-of-plane stress would be needed."),
      numerical("An isotropic solid in plane strain has σₓ = +48 MPa and σ_z = +20 MPa. With zero thermal strain and ν = 0.25, what signed σᵧ is required? Tension is positive and z is the constrained direction.",
        "In-plane stress", "MPa", 32, .01,
        "Impose zero normal strain in z using all three normal stresses.", [
          text("The isotropic law gives Eε_z = σ_z − ν(σₓ + σᵧ) = 0. The two in-plane stresses must sum to 20/0.25 = 80 MPa."),
          text("Subtract 48 MPa from that sum to recover σᵧ = +32 MPa."),
        ], "The resulting Poisson term exactly cancels the 20 MPa transverse stress in the strain relation.",
        [[-43, "This uses ν times σ_z for the in-plane sum. The plane strain condition instead requires dividing σ_z by ν."]]),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:3, objective:"Use an affine displacement patch to test interpolation and assembled equilibrium separately.",
    checks:[
      withWords(numerical("A constant-strain triangle patch should reproduce u = 0.004x − 0.002y + 0.020 mm with x and y in millimeters. Boundary nodes are prescribed this affine field. A free interior node at (8, 3) mm is solved at u = 0.043 mm. Find computed minus exact displacement there in micrometers.",
        "Signed discrepancy", "μm", -3, .005,
        "Evaluate the full field including the rigid translation at the interior coordinate.", [
          text("At this node the exact horizontal displacement is 0.032 − 0.006 + 0.020 = 0.046 mm."),
          text("The discrepancy is 0.043 − 0.046 = −0.003 mm or −3 μm."),
        ], "Dropping the rigid translation would preserve strain but corrupt this displacement comparison.",
        [[17, "This removes the translation from the reference field alone. It belongs in the exact nodal displacement."]])),
      decide("A plane-stress patch of linear triangles joins two perfectly bonded strips along a vertical interface with a free interior node. The strips have equal thickness, zero Poisson ratio and different Young’s moduli. With no body or interface force, the outside boundary is prescribed u = 0.001x and v = 0. The solved interior departs from that affine field. Which feature explains the discrepancy without an assembly error?", [
          ["Linear triangles cannot represent the proposed boundary field.", "Each component is affine. Linear shape functions reproduce it exactly from consistent nodal values."],
          ["The proposed field gives unequal normal stresses at the bond.", "The proposed strain would give different normal stresses on the two sides. That jump needs an interface load which is absent."],
          ["The bonding condition requires equal strain in both materials.", "Bonding enforces displacement continuity. For different moduli the equilibrated strains can differ."],
        ], 1, "Apply the proposed strain on both sides of the interface and compare normal stresses.", [
          text("The trial field has axial strain 0.001 everywhere. Zero Poisson ratio gives axial stress 0.001E, so the two trial stresses differ."),
          text("The interface carries no applied load. Its two tractions must cancel, which the trial field cannot achieve. Failing this comparison alone does not establish an assembly defect."),
        ],
        "With the same modulus in both strips the proposed field would have continuous traction, restoring the homogeneous patch test."),
    ]
  },
  {
    week:"09", anchor:4, objective:"Screen the whole reference square for a folded bilinear map, including corners missed by interior quadrature.",
    checks:[
      decide("For a planar bilinear quadrilateral, the signed mapping determinant is 1 + ξ + η in mm² on [−1,1]². Its value at the center is positive. Is that sufficient to accept this element?", [
          ["Yes, because the determinant integrates to a positive area.","Positive algebraic area can conceal a patch with reversed orientation."],
          ["Yes, because a bilinear mapping has constant determinant.","The gradients of a bilinear mapping can vary. This determinant plainly does."],
          ["No, the determinant changes sign inside the square.","At (−1,−1) it is −1 mm². A zero separates that corner from the positive center."],
        ], 2, "Evaluate a corner whose two coordinates reduce the determinant.", [
          text("The determinant is negative at the lower left and positive at the center. Continuity forces a zero along that diagonal."),
          text("The map degenerates there. Repair the geometry or connectivity before using its inverse gradients."),
        ], "Replacing the determinant by its absolute value in an area sum would hide the sign reversal without repairing the map."),
      {...numerical("An element family has determinant J = 5 − aξ + 2η in mm² over −1 ≤ ξ, η ≤ 1. The scalar a is a nonnegative numerical parameter in this expression. For a mesh rule requiring J ≥ 0.50 mm² everywhere, find the largest a.",
        "Parameter a", "", 2.5, 0,
        "Choose the corner that minimizes both variable terms together.", [
          text("The worst corner is ξ = +1, η = −1. There the numerical value of J is 3 − a."),
          text("Requiring 3 − a ≥ 0.50 permits at most a = 2.50."),
        ],
        "At the limiting setting the center still reads 5 mm², illustrating why a center-only test can miss a poor corner.",
        [[3, "This makes the determinant zero at a corner. The stated quality rule leaves a positive reserve."]]),context:"specified limit",
        limitFeedback:{
          below:"The determinant at the worst corner still clears the required minimum. Increase the parameter until that corner is just at the floor.",
          above:"The determinant drops below its required floor. Check the sign of each coefficient before choosing the worst parent coordinates.",
        }},
    ]
  },
  {
    week:"10", anchor:2, objective:"Use the assumed error order and actual refinement ratio to estimate a converged scalar result.",
    checks:[
      numerical("The same displacement is 2.10 mm at mesh size h and 2.26 mm at h/3. Assume the only error term is proportional to the square of mesh size. Estimate the limiting displacement.",
        "Limit", "mm", 2.28, .0005,
        "The coarse error is nine times the fine error here.", [
          text("The 0.16 mm change removes eight fine-error magnitudes. The fine solution still lies 0.020 mm below the limit."),
          text("Add that correction to 2.26 mm to estimate 2.28 mm."),
        ], "Subtracting nine times 0.020 mm from this estimate reproduces the coarse result.",
        [[2.26+.16/3, "A denominator of three assumes halving the mesh size for second-order error. Here the refinement factor is three."]]),
      decide("At successive mesh sizes h, h/2 and h/4 a reported stress takes values 110, 121 and 117 MPa. A colleague assumes one leading error C hᵖ with fixed nonzero C and positive p exactly describes these results. Which observation tests that claim?", [
          ["The last change reverses direction.","A single signed power term decreases monotonically in magnitude as the mesh shrinks. The data reverse instead."],
          ["The last change has a smaller magnitude.","Shrinking differences fit many converging sequences. They do not resolve the change of sign."],
          ["The values remain tensile.","The sign of stress and the sign of its discretization error are independent."],
        ], 0, "Examine both signs in the sequence of successive differences.", [
          text("The first change is +11 MPa and the second is −4 MPa. Under one fixed power term their ratio must be positive."),
          text("A direct positive-order estimate under that exact model is unsupported. Check additional meshes and whether the same physical point was sampled."),
        ], "A decreasing absolute change alone does not identify the asymptotic regime."),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:3, objective:"Assemble convection with both a diagonal conductance and an ambient-temperature contribution.",
    checks:[
      numerical("A steady thermal node sits at 52 °C. A link of conductance 1.5 W/K connects it to a block at 88 °C. A heater adds 6 W to the node. A 0.040 m² patch with h = 50 W/(m²·K) rejects heat from the node to air. There are no other paths. What air temperature is consistent with equilibrium?",
        "Ambient temperature", "°C", 22, 0.005,
        "Balance the heat entering the node before solving the convection relation for its ambient term.", [
          text("The block supplies 1.5 × (88 − 52) = 54 W. Including the heater, the patch must reject 60 W."),
          text("The convection conductance is 50 × 0.040 = 2 W/K. A 60 W outflow requires a 30 K drop."),
          text("The air temperature is 52 − 30 = 22 °C."),
        ],
        "The assembled row gives (1.5 + 2) × 52 = 1.5 × 88 + 2 × 22 + 6 = 182 on the same Celsius reference.",
        [[25, "This balances the link alone. The heater raises the heat that the patch must reject at the stated node temperature."]]),
      decide("A convection boundary in a linear thermal model changes its specified ambient from 295 to 305 K. Geometry and constant heat-transfer coefficient are unchanged. How do the assembled convection terms change?", [
          ["Only the conductance matrix changes.","The matrix depends on h and the shape functions, which remain fixed."],
          ["Only the ambient load vector changes.","The imposed ambient multiplies the known part of the flux. The coefficient on unknown temperature stays fixed."],
          ["Both terms increase by the same fraction.","Ambient temperature scales the load term alone in this constant-h model."],
        ], 1, "Expand the flux h(T − T∞) into its unknown and known parts.", [
          text("The matrix weights unknown surface temperature by h. The right-hand term integrates h times the specified ambient against shape functions."),
          text("Raising the ambient changes this known source term. It leaves the coefficient of the unknown temperature unchanged."),
        ], "If the surface were held at 300 K, the signed outward flux would reverse across these two ambient cases."),
    ]
  },
  {
    week:"12", anchor:1, objective:"Compare consistent and lumped inertia after applying the displacement constraint.",
    checks:[
      numerical("A uniform two-node axial element is fixed at one end. For its single free translation use either a consistent mass matrix or equal end lumping. Keep the stiffness unchanged. Find the ratio of the consistent natural frequency to the lumped natural frequency.",
        "Frequency ratio", "", Math.sqrt(1.5), .0005,
        "Integrate the squared free-end shape function to get its generalized mass.", [
          text("The consistent free mass is one third of the total because the linear velocity profile enters kinetic energy squared. Equal lumping places half the total at the free end."),
          text("Frequency is proportional to the inverse square root of the free mass. The ratio is √[(1/2)/(1/3)] = √1.5 ≈ 1.2247."),
        ], "The consistent frequency is higher in this one-element model because its effective mass is lower.",
        [[1.5, "This is the ratio of squared frequencies. Frequency itself contains the square root."]]),
      decide("A uniform linear axial element translates rigidly with both ends at the same velocity. Before applying constraints, how should the standard consistent and equal-end lumped masses compare in kinetic energy?", [
          ["Equal energy for this rigid motion","Both representations carry the full mass at the same velocity in this motion."],
          ["Larger energy for the consistent matrix","Its cross terms contribute, but its smaller diagonal terms compensate here."],
          ["Larger energy for equal-end lumping","The larger lumped diagonal terms do not imply greater total inertia for rigid translation."],
        ], 0, "Use the velocity field implied by equal endpoint velocities.", [
          text("The linear shape functions sum to one, so the consistent element represents constant velocity exactly."),
          text("Both lumps move at that same velocity, each carrying half the mass. Both energies reduce to half the total mass times speed squared."),
        ], "Fixing one end changes the velocity profile. The two inertia models need not agree for that motion."),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:3, objective:"Check the active contact branch, penetration and equilibrium independently in a penalty model.",
    checks:[
      decide("A converged unilateral contact solution reports zero gap and a tensile normal reaction at a frictionless interface with no adhesion. The assembled force residual is tiny. What should the reviewer check first?", [
          ["Raise the penalty until the residual is smaller.","The force balance is already close. Tightening it alone cannot legitimize a tensile contact force."],
          ["Verify the reaction sign and the active contact set.","A unilateral interface can push when closed, and cannot pull. A real tensile reaction would violate this law."],
          ["Accept the result because the surfaces touch.","Zero gap alone permits several possible reactions. Their direction is also constrained."],
        ], 1, "Distinguish equilibrium from the admissibility of the contact law.", [
          text("With gap defined positive on opening and compression defined positive, both gap and contact pressure must be nonnegative."),
          text("At zero gap the product condition is automatic. If tension survives the sign audit, recheck whether the active constraint should release."),
        ], "Two touching surfaces may have zero normal force. An unbonded one cannot pull its partner back."),
      numerical("A slider moves to the right against a 300 N/mm spring, initially unloaded. A stop lies 0.35 mm to the right. Contact adds 2100 N/mm times the positive penetration. A constant 165 N pushes right. With no other horizontal force, what is the magnitude of the stop reaction at equilibrium?",
        "Stop reaction", "N", 52.5, 0.01,
        "First test the open-gap solution. Decide how the two stiffnesses share load after contact.", [
          text("Without the stop the displacement would be 165/300 = 0.55 mm, beyond the available gap. Contact is active."),
          text("At first touch the spring carries 300 × 0.35 = 105 N. The remaining 60 N compresses both elements by 60/(300 + 2100) = 0.025 mm."),
          text("The stop supplies 2100 × 0.025 = 52.5 N to the left. Its requested magnitude is 52.5 N."),
        ],
        "The spring carries 112.5 N at 0.375 mm. Adding 52.5 N restores the applied 165 N and confirms compressive contact.",
        [[60, "The primary spring continues to compress after first touch. Only part of the excess load passes to the stop."]]),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:2, objective:"Integrate the correct component of a bore traction before comparing applied and recovered loads.",
    checks:[
      numerical("A pin model applies uniform radial pressure of 25 MPa outward from the bore center over the right semicircle only. The bore radius is 12 mm and plate thickness is 8 mm. Find the total force component toward the right.",
        "Horizontal force", "kN", 4.8, .002,
        "The horizontal component of the radial direction varies around the semicircle.", [
          text("A strip subtending dθ has area 12 × 8 dθ in mm². The horizontal pressure component is 25 cos θ in N/mm², measuring θ from the rightward axis."),
          text("The cosine integrates to two over the right half. The force is 2 × 25 × 12 × 8 = 4800 N."),
        ], "The vertical components cancel by symmetry. Horizontal force also equals the pressure times the diameter times thickness.",
        [[2.4*Math.PI, "This multiplies pressure by curved area without projecting the changing radial direction onto the load axis."]]),
      decide("A lug model applies uniform outward radial pressure around an entire circular bore. The analyst meant to represent a net rightward bearing force from a pin. Which check exposes the error before stress recovery?", [
          ["Compare peak pressure with the average pressure.","Those magnitudes agree for a uniform distribution, regardless of resultant direction."],
          ["Integrate pressure magnitude around the bore.","The resulting positive scalar counts opposed contributions with the same sign."],
          ["Sum the signed traction vectors around the bore.","Opposite surface elements cancel. The specified field cannot provide the intended net load."],
        ], 2, "Pair each loaded element with the element diametrically opposite.", [
          text("The two equal pressures act along opposite radial directions over equal areas. Each pair adds to a zero force vector."),
          text("The modeled pressure can still deform the bore, while the net horizontal force remains zero."),
        ], "A nonzero vector load requires an asymmetric distribution or a restricted loaded arc."),
    ]
  },
] satisfies RecallPair[]
