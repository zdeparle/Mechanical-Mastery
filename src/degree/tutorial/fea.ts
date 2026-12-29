import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 1, after: 1,
    start: {
      prompt: "Suppose both grips and the active bar behave as linearly elastic elements in a single tensile load path. Which quantity should the bar and each grip share?",
      options: [
        {text: "The same extension", feedback: "Equal extension would follow for elements spanning the same two moving nodes. These components occupy successive parts of the path."},
        {text: "The same transmitted force", feedback: "With no other force introduced between the grips and bar, equilibrium passes the same tension through each part."},
        {text: "The same axial strain", feedback: "Strain also depends on the modulus and local area. Series loading does not make those equal."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "The bar calculation gives 0.120 mm. Which comparison best tests whether unmodeled motion lies outside this gauge length?",
      options: [
        {text: "Plot grip travel against force at twenty more loads.", feedback: "A linear slope can confirm combined compliance yet still leave its division among the parts unresolved."},
        {text: "Compare the total grip work with the nominal bar stress.", feedback: "Work and stress have different dimensions, and the grip work includes every deforming component."},
        {text: "Compare bar and grip travel under the same load.", feedback: "Subtracting those two measurements isolates motion outside the gauge. It also tests whether the active bar extension agrees with the model."},
      ],
      correct: 2,
    },
  },
  {
    week: "02", example: 2, after: 1,
    start: {
      prompt: "Change the applied load at the prescribed right end while holding its displacement at +2 mm. Under linear displacement control, which input to the free-node equation changes?",
      options: [
        {text: "Neither the displacement nor the free-node force", feedback: "The fixture can supply a different reaction. Its prescribed motion stays the same, so the free-node balance is unchanged."},
        {text: "The right displacement must change with the applied load", feedback: "That would treat a prescribed motion as an additional unknown. Here the fixture enforces its position."},
        {text: "The new end force must be added to the free-node load", feedback: "The force acts on a different equilibrium row. The right spring transfers force only through endpoint separation."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "The free node has also moved +2 mm. If both right positions were now increased by the same 0.10 mm, what would be true of the right spring and the left spring’s extension?",
      options: [
        {text: "Both extensions would increase by 0.10 mm.", feedback: "Only the left spring has one stationary end. The right spring’s two motions cancel in its extension."},
        {text: "Only the left extension would increase.", feedback: "The right spring translates without stretching. The left spring spans the fixed end and the moving middle node."},
        {text: "Both extensions would stay fixed.", feedback: "A common shift of all three nodes would preserve both lengths. The left boundary remains fixed here."},
      ],
      correct: 1,
    },
  },
  {
    week: "03", example: 2, after: 1,
    start: {
      prompt: "Before solving the element equations, which feature of the continuum force field must a single linear displacement interpolation miss here?",
      options: [
        {text: "Continuity of displacement along the bar", feedback: "A linear field is continuous. It can also satisfy the fixed displacement at the left."},
        {text: "The mean axial strain over the length", feedback: "A constant strain can match a mean even when local strain varies along the bar."},
        {text: "Axial force variation under the line load", feedback: "Equilibrium gives a nonzero force gradient under the line load. A constant displacement slope with constant EA gives one force value."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "The one-element displacement is now known. Why retain the 100 N equivalent load at the fixed node if its virtual displacement is zero?",
      options: [
        {text: "Its force still enters the support balance.", feedback: "The fixed coordinate contributes no virtual work to the free solve. The constrained row still records the force required for equilibrium."},
        {text: "It must be added a second time to the free end.", feedback: "This would double the free-node loading and change the displacement. The two equivalent forces already occupy distinct nodes."},
        {text: "It changes the element’s displacement slope.", feedback: "A force placed only on the prescribed row cannot change the free solution when the constrained displacement remains fixed."},
      ],
      correct: 0,
    },
  },
  {
    week: "04", example: 1, after: 1,
    start: {
      prompt: "Let the end where the load vanishes be the left node. For a virtual translation in which both endpoints move by the same amount, could an equal split of the total force pass the work check?",
      options: [
        {text: "No, the heavier right side always exposes the split.", feedback: "A rigid translation gives every portion of the load the same virtual movement. This test cannot see how the resultant was split."},
        {text: "Yes, only the force sum enters that motion.", feedback: "The common virtual displacement factors out of the nodal sum and distributed integral. Any split preserving the sum passes this one test."},
        {text: "No, a rigid translation must give zero external work.", feedback: "Rigid translation gives zero strain. A nonzero external resultant can still do work through it."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "A programmer swaps the two nodal loads already calculated. For the specified right-only motion, what happens to the external virtual work relative to the correct assignment?",
      options: [
        {text: "It is unchanged.", feedback: "The force sum stays fixed, but this displacement field gives different weights to the two ends."},
        {text: "It doubles.", feedback: "The right node would receive the smaller force after the swap. The left node does not move."},
        {text: "It halves.", feedback: "Only the right load contributes. Assigning it 180 N in place of 360 N halves the product with its displacement."},
      ],
      correct: 2,
    },
  },
  {
    week: "05", example: 2, after: 1,
    start: {
      prompt: "Keep the same two support directions, but imagine a small pure horizontal displacement of the pin. What axial changes should the bars experience?",
      options: [
        {text: "Equal and opposite axial changes", feedback: "The horizontal projections of the two unit directions have equal magnitudes and opposite signs."},
        {text: "Equal extension of both bars", feedback: "That response would come from a small upward pin motion, since both vertical projections are positive."},
        {text: "Zero first-order axial change in both bars", feedback: "A horizontal displacement has a nonzero projection along each inclined member."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "For a separate test, apply 360 N horizontally instead of vertically. With the two stiffnesses just obtained and the same linear model, how does the displacement magnitude compare with that for the vertical test?",
      options: [
        {text: "It is larger by a factor of about 1.78.", feedback: "That is the ratio of horizontal to vertical stiffness. Displacement for a fixed force uses the reciprocal ratio."},
        {text: "It is 56.25% as large.", feedback: "The uncoupled displacements scale inversely with the directional stiffnesses. Their ratio is 720/1280."},
        {text: "It is 75% as large.", feedback: "The direction cosine ratio is 0.6/0.8. Projection of both motion and force squares that ratio in the stiffness."},
      ],
      correct: 1,
    },
  },
  {
    week: "06", example: 2, after: 1,
    start: {
      prompt: "For an ordinary cubic bending element using only the two end displacements and two end slopes, how many adjustable bending coordinates remain after these supports are imposed?",
      options: [
        {text: "Two, the end slopes", feedback: "A fixed end restrains rotation as well as transverse translation."},
        {text: "One, the midspan displacement", feedback: "This element has no separate midspan coordinate. Its interior displacement is determined by the end values."},
        {text: "None, all four are prescribed", feedback: "Each fixed end supplies two conditions. The solver can still recover reactions at the restrained coordinates."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Suppose the code deletes the two moment entries from this load vector while keeping the two vertical forces. Which audit could still pass even though the support moments would be wrong?",
      options: [
        {text: "A comparison of each fixed-end moment with the uniform-load benchmark", feedback: "That local comparison would expose the missing moment immediately."},
        {text: "Global force and moment equilibrium", feedback: "The deleted entries are equal and opposite couples. Their net force and total moment both vanish, even though each changes a support row."},
        {text: "A work check on the element using a virtual rotation at the left end only", feedback: "A virtual rotation before applying constraints pairs with the left moment entry directly. Deleting that entry changes the computed work."},
      ],
      correct: 1,
    },
  },
  {
    week: "07", example: 1, after: 2,
    start: {
      prompt: "For either homogeneous isotropic model, does the assigned zero strain in y by itself force zero stress in y?",
      options: [
        {text: "No, suppressing lateral contraction requires a transverse stress.", feedback: "Positive axial stretching tends to contract the material laterally for positive Poisson ratio. Holding y strain at zero changes the stress state."},
        {text: "Yes, Hooke’s law always acts independently on each normal component.", feedback: "The isotropic normal equations include transverse stresses through Poisson coupling."},
        {text: "Yes in plane stress, since all transverse stresses vanish.", feedback: "Plane stress eliminates components acting across the thickness. The in-plane y stress is still available to enforce the prescribed y strain."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "For the plane-strain case, which symmetry check should the third normal stress satisfy in these axes?",
      options: [
        {text: "It must vanish because the out-of-plane strain vanishes.", feedback: "Zero strain is a constraint. The stress needed to enforce it need not vanish."},
        {text: "It must equal the largest normal stress.", feedback: "The x direction has a different imposed strain. It cannot be interchanged with z under this loading."},
        {text: "It must equal the in-plane y stress.", feedback: "The y and z directions both have zero strain and the material is isotropic. Swapping those directions leaves the state unchanged."},
      ],
      correct: 2,
    },
  },
  {
    week: "08", example: 2, after: 1,
    start: {
      prompt: "The requested number is a diagonal entry for one element. Why hold all the other displacement components at zero for a unit-motion test?",
      options: [
        {text: "Zeroing them models free lateral expansion.", feedback: "A free displacement is solved from balance. Prescribing zero motion can create a reaction."},
        {text: "It isolates the selected stiffness column.", feedback: "With only one nonzero entry in the displacement vector, each force is the corresponding entry in that stiffness column times the imposed motion."},
        {text: "The element would have no shear modulus otherwise.", feedback: "The constitutive law supplies shear stiffness independently of the way a stiffness coefficient is extracted."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Suppose this triangle had the same in-plane coordinates and material but twice the thickness. For the same prescribed nodal displacement vector, what changes?",
      options: [
        {text: "The strains stay fixed and the nodal forces double.", feedback: "Shape gradients depend on the in-plane geometry. Doubling thickness doubles the volume carrying each stress."},
        {text: "The strains and stresses double while nodal forces stay fixed.", feedback: "The same nodal motion over unchanged in-plane distances produces the same strain field."},
        {text: "The strain energy stays fixed because strain stays fixed.", feedback: "The energy density is unchanged. Integrating it over twice the volume doubles the stored energy."},
      ],
      correct: 0,
    },
  },
  {
    week: "09", example: 2, after: 1,
    start: {
      prompt: "Consider two different ξ values at the same η. What geometric feature would indicate that the transformation cannot be inverted locally along that row?",
      options: [
        {text: "Their horizontal separation collapses to zero.", feedback: "Both have the same y coordinate. If the separation in x also vanishes, distinct reference points map to the same physical point."},
        {text: "Their y coordinates are equal.", feedback: "The definition of y makes every row horizontal. The two points can still have different x values."},
        {text: "Their horizontal spacing varies between adjacent rows.", feedback: "A tapered but valid element can have different widths on different rows. A zero width is a stronger condition."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "With the determinant now written as a function of η, why can the two-point Gauss locations miss a reversal near an edge?",
      options: [
        {text: "The quadrature rule rounds small negative determinants upward.", feedback: "Quadrature locations prescribe where to evaluate the mapping. They do not round a negative determinant into a positive one."},
        {text: "Neither point reaches the edge minimum.", feedback: "The determinant decreases as η increases. Positive interior samples do not constrain it to stay positive on the remaining strip."},
        {text: "The minimum must occur at an interior stationary point.", feedback: "This determinant has constant negative slope with respect to η. No interior stationary point exists."},
      ],
      correct: 1,
    },
  },
  {
    week: "10", example: 1, after: 2,
    start: {
      prompt: "If a single error term C hᵖ with p positive is adequate, which pattern should these successive changes show as the mesh size halves?",
      options: [
        {text: "Their magnitudes should be equal.", feedback: "Equal changes at successive halvings would give a ratio of one, unlike a decreasing positive power of h."},
        {text: "They should alternate signs around the limit.", feedback: "The sign of C hᵖ is fixed for positive h. Alternation would challenge this error model."},
        {text: "Same sign, fixed reduction ratio.", feedback: "Subtract successive estimates. The limit cancels and each new difference carries the same factor 2 to the power −p."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Suppose a further mesh uses h = 0.8 mm instead of halving h again. Which value would support the same leading error term?",
      options: [
        {text: "0.5200 mm", feedback: "This is the extrapolated limit. The single-term model still predicts a small finite error on the new mesh."},
        {text: "0.5196 mm", feedback: "The 0.0025 mm remaining gap scales by (0.8/2)² = 0.16. Subtract 0.0004 mm from the extrapolated limit."},
        {text: "0.5250 mm", feedback: "This repeats the previous full increment and overshoots the proposed limit. It would challenge monotone second-order behavior."},
      ],
      correct: 1,
    },
  },
  {
    week: "11", example: 2, after: 2,
    start: {
      prompt: "In the stated uniform material model, double the conductivity and leave every heat source and boundary temperature fixed. How should the steady heat rejected at the two ends change?",
      options: [
        {text: "It doubles at each end.", feedback: "The flux law contains conductivity, but the gradients can change in response. The heat source has stayed fixed."},
        {text: "It stays the same at each end.", feedback: "Symmetry fixes equal heat shares. Conservation fixes their total at the unchanged rate of generation."},
        {text: "It halves at each end.", feedback: "That would leave unbalanced generation in this steady problem. It is the temperature rise that can fall."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "The center receives 40 W in the two-element system. With the original properties, what would happen if a program instead put the entire 80 W at the midpoint and no generation at the ends?",
      options: [
        {text: "The predicted center rise would double.", feedback: "Both conductances are unchanged. Doubling the source in the only free equation doubles the temperature rise above the prescribed ends."},
        {text: "The predicted center temperature would double in °C.", feedback: "The source scales the excess over 30 °C, not a temperature measured from an arbitrary scale zero."},
        {text: "The center rise would stay fixed because total generation matches.", feedback: "The total heat can be correct while the distribution of nodal source terms changes the interior solution."},
      ],
      correct: 0,
    },
  },
  {
    week: "12", example: 2, after: 1,
    start: {
      prompt: "For a pinned column whose axis runs left to right, imagine a first-mode bow with a single positive bulge between the supports. What should the end slopes do in this common coordinate system?",
      options: [
        {text: "Both vanish at the supports.", feedback: "Pinned ends fix transverse position while allowing rotation. Zero slope would impose extra restraint."},
        {text: "Both have the same positive sign.", feedback: "The deflection has to rise away from the left support and fall back to zero at the right."},
        {text: "They should have opposite signs.", feedback: "The left tangent rises toward the interior. The right tangent falls as x approaches the second support."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Suppose the same end-slope shape is multiplied throughout by five. What should happen to the generalized buckling load calculated from the two matrix actions?",
      options: [
        {text: "It becomes five times larger.", feedback: "Each matrix action becomes five times larger. One cannot scale the elastic action alone."},
        {text: "It stays unchanged.", feedback: "A common scale factor multiplies both sides of the eigenvalue equation and cancels from the load ratio."},
        {text: "It becomes twenty-five times larger.", feedback: "Each quadratic form in the quotient does scale by twenty-five. Their quotient stays fixed."},
      ],
      correct: 1,
    },
  },
  {
    week: "13", example: 2, after: 1,
    start: {
      prompt: "Before adding a contact reaction, how can the direction of any constraint violation be checked?",
      options: [
        {text: "Compare spring force at the stop with applied force.", feedback: "If the applied force still pushes past the stop at that position, the free equilibrium lies beyond the permitted travel."},
        {text: "Compare the applied force numerically with the penalty stiffness.", feedback: "Force and stiffness have different units. A displacement is needed to connect them."},
        {text: "Require positive contact force in every load case.", feedback: "A one-sided stop exerts no force while the gap is open. Engagement must first be established."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "For the finite penalty model, after contact starts how much incremental stiffness resists an additional millimeter of motion in the same direction within the linear model?",
      options: [
        {text: "900 N/mm", feedback: "The penalty adds this much, but the original spring keeps extending as well."},
        {text: "800 N/mm", feedback: "Both restoring contributions oppose increasing penetration. Their stiffnesses add rather than subtract."},
        {text: "1000 N/mm", feedback: "A further increment extends the 100 N/mm spring and compresses the 900 N/mm penalty by the same increment."},
      ],
      correct: 2,
    },
  },
  {
    week: "14", example: 2, after: 1,
    start: {
      prompt: "Suppose the three positive nodal forces are replaced by their sum for an energy comparison. Which condition should determine the single displacement paired with it?",
      options: [
        {text: "It should be the largest nodal motion.", feedback: "Using the maximum would apply that motion to every share of the load, including those that moved less."},
        {text: "It should be the ordinary average of the motions.", feedback: "An unweighted average ignores how much of the resultant was attached to each displacement."},
        {text: "It should preserve total work.", feedback: "A work-equivalent representation must retain the contribution of each actual force to the work calculation."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "As a data check, temporarily swap the 2 and 3 kN weights in the dot product while retaining the reported displacements. What happens to the computed product?",
      options: [
        {text: "It decreases by 0.020 J.", feedback: "One kilonewton of weight moves from 0.060 to 0.040 mm. Their difference times that weight is −0.020 kN·mm."},
        {text: "It increases by 0.020 J.", feedback: "The larger force now multiplies the smaller displacement. That reduces the weighted sum."},
        {text: "It stays fixed because total force is unchanged.", feedback: "The displacement field differs between the two force locations. A permutation can change their dot product."},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
