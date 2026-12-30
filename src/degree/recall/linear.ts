import {discrete} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:4, objective:"Use elimination to distinguish a redundant observation from a conflicting one.",
    checks:[
      decide("A two-input calibration obeys x + y = 9 and x − y = 3. A third exact row requires 2x + 2y = 19. How many settings satisfy all three rows?", [
          ["One, since the first two rows are independent.","Their unique setting still has to satisfy the last row."],
          ["None, since elimination produces an impossible equality.","Subtract twice the first row from the third and the result is 0 = 1."],
          ["Infinitely many, since the third left side repeats the first up to scale.","The right side must repeat at the same scale for a redundant equation."],
        ], 1, "Compare the first and third rows including their right sides.", [
          text("Scaling the first row by two gives 2x + 2y = 18. The third row requires the same expression to be 19."),
          text("The mismatch rules out an exact solution, regardless of the second observation."),
        ], "Changing 19 to 18 would make the third row redundant and leave the single solution (6, 3)."),
      numerical("A splitter obeys 2a + b = 17 and a − b = 4, with both flows in L/min. A third instrument reports 5a + b. What reading would make the three exact equations consistent?",
        "Reading", "L/min", 38, .005,
        "Form the third left side from a weighted sum of the other two.", [
          text("Twice the first row plus the second gives 5a + b on the left."),
          text("The same combination of readings gives 2 × 17 + 4 = 38 L/min."),
        ], "Solving directly gives a = 7 and b = 3 L/min. These produce 38 L/min at the third instrument.",
        [[34, "Twice the first row gives 4a + 2b. Adding a − b is still needed."]]),
    ]
  },
  {
    week:"02", anchor:3, objective:"Check whether a target lies in the span of available response directions.",
    checks:[
      numerical("Two independently scalable actuators produce response triples (1, 2, 0) and (0, 1, 3) per signed command. A requested response has first component 4 and third component −6. What middle component is achievable with those two requirements?",
        "Middle component", "", 6, .001,
        "Use the first and third coordinates to fix the commands.", [
          text("The first command must be 4. The third component is three times the second command, so that command is −2."),
          text("The middle response is 2 × 4 + (−2) = 6. Both independent command values have now been used."),
        ], "Adding the scaled triples (4, 8, 0) and (0, −2, −6) recovers all three targets.",
        [[8, "The first actuator alone gives 8 in the middle. The command producing the negative third component also affects the middle."]]),
      decide("A scanner can add arbitrary real multiples of (1, 0, 1) and (0, 1, −1). Which target can it produce exactly?", [
          ["(2, 3, 1)","The last coordinate must be the first minus the second, giving −1 here."],
          ["(2, 3, 5)","Adding the first two entries misses the negative sign in the second response."],
          ["(2, 3, −1)","Commands 2 and 3 meet all three components."],
        ], 2, "What relation holds among the coordinates for every possible command pair?", [
          text("For commands a and b the output is (a, b, a − b)."),
          text("The first two coordinates fix a = 2 and b = 3, leaving a unique third component of −1."),
        ], "All reachable targets are orthogonal to (1, −1, −1). The chosen one passes that check."),
    ]
  },
  {
    week:"03", anchor:3, objective:"Apply linear transformations in the physical order and test when the order matters.",
    checks:[
      decide("A display first doubles horizontal coordinates and then rotates points 90° counterclockwise about the origin, using column vectors. Let S be the stretch and R the rotation. Which single map implements this?", [
          ["RS","The rightmost factor applies the stretch first."],
          ["SR","This rotates first and then stretches the already rotated point."],
          ["R + S","This adds two separately transformed points instead of feeding one output into the next."],
        ], 0, "Write the two operations as nested functions on a point.", [
          text("Starting with p, the stretch gives Sp. Rotation acts on that result, giving R(Sp)."),
          text("Associativity gives (RS)p. Reversing the order changes the stretched direction."),
        ], "Starting at (1, 0) gives (0, 2). Rotating first would give (0, 1)."),
      numerical("A planar controller first maps (x, y) to (x + 2y, y), then reflects the result across the vertical axis. Starting at (3, −4) mm, what final horizontal coordinate does it produce?",
        "Horizontal coordinate", "mm", 5, .001,
        "Only the horizontal coordinate changes sign in the reflection.", [
          text("The first map gives (3 − 8, −4) = (−5, −4) mm."),
          text("The reflection sends the horizontal coordinate to its opposite, so the final point is (5, −4) mm."),
        ], "The combined first row is (−1, −2). Dotted with the original coordinates it gives +5 mm.",
        [[-11, "Reflecting first would send 3 to −3 before the shear contributes −8. The specified order reflects the sheared point."]]),
    ]
  },
  {
    week:"04", anchor:1, objective:"Solve a pivoted linear system with the row permutation on the right-hand side.",
    checks:[
      numerical("A two-channel calibration uses PA = LU, with P swapping the two rows. For the data below, what first coordinate solves Ax = b?",
        "First coordinate", "", 1, .001,
        "Apply the row swap to the observations before forward substitution.", [
          text("The permuted vector is (5, 6.5). Solving Ly = Pb gives y = (5, 4)."),
          text("Solve Ux = y from the bottom. The second coordinate is 2 and the first is (5 − 2)/3 = 1."),
        ], "The original matrix has rows (1.5, 2.5) and (3, 1). Multiplying by (1, 2) gives (6.5, 5).",
        [[1.875, "Using the original observation order in Ly = b solves a system with swapped readings."]], String.raw`L=\begin{pmatrix}1&0\\0.5&1\end{pmatrix},\quad U=\begin{pmatrix}3&1\\0&2\end{pmatrix},\quad b=\begin{pmatrix}6.5\\5\end{pmatrix}`),
      decide("A fixed nonsingular matrix has a pivoted factorization PA = LU. A new load vector arrives with the same row convention as the original. What can the solver reuse?", [
          ["Keep U but recompute L for the new load.","The elimination multipliers were determined by the coefficient matrix alone."],
          ["Reuse P, L and U with the new permuted load.","The row swaps and triangular factors all belong to the unchanged matrix."],
          ["Reuse L and U but drop P for later loads.","The factors still describe PA, so each new right side needs the same permutation."],
        ], 1, "Multiply the new equation by P.", [
          text("For a new right side c, the known factors give LUx = Pc."),
          text("Permute c and solve the two triangular systems. No new factorization is required."),
        ], "When P is the identity the permutation has no visible effect. A nontrivial swap exposes an omitted step."),
    ]
  },
  {
    week:"05", anchor:2, objective:"Count independent invisible input directions from rank and distinguish them from redundant readings.",
    checks:[
      decide("A linear instrument maps six adjustable inputs to five readings. Its matrix has rank four. How many independent input directions can be varied without changing any reading?", [
          ["One","Five readings minus rank four counts a left-null direction in reading space."],
          ["Four","The rank counts independent visible response directions."],
          ["Two","Six input dimensions split into four visible dimensions and two null directions."],
        ], 2, "Which dimension counts columns of the matrix?", [
          text("The six-dimensional domain contains the input null space. Rank plus dimension of that null space equals six."),
          text("The nullity is 6 − 4 = 2. Either null direction can be added to any command while preserving the readings."),
        ], "Adding another copy of an existing reading leaves the rank and input nullity unchanged."),
      discrete(numerical("A homogeneous calibration has ten unknown coefficients. Six independent linear constraints are already enforced. Two more rows are added, one a sum of existing rows and the other independent of the original six. How many free coefficients remain?",
        "Free coefficients", "", 3, .001,
        "Count only new pivot directions.", [
          text("The sum row adds no rank. The independent row increases rank from six to seven."),
          text("Each of the seven pivots fixes one coefficient in terms of the others, leaving 10 − 7 = 3 free."),
        ], "The homogeneous system remains consistent because zero is still a solution.",
        [[2, "Counting all eight rows as independent gives one extra pivot. A row formed as a sum is redundant."]]),{count:['coefficient','coefficients','free coefficients']}),
    ]
  },
  {
    week:"06", anchor:3, objective:"Test data compatibility against the entire left null space.",
    checks:[
      numerical("The three readings of an ideal linear instrument are y = Ax. A known left-null vector of A is (1, −3, 2). If the first two readings are 7 and 5 in common units, what third reading is required by this relation?",
        "Third reading", "", 4, .001,
        "The dot product of a left-null vector with every feasible output is zero.", [
          text("Because the given row annihilates A, its dot product with Ax must vanish."),
          text("Write 7 − 3 × 5 + 2y₃ = 0. The required reading is 4."),
        ], "The observed combination is 7 − 15 + 8 = 0. Other independent left-null relations, if any, would still need checking.",
        [[8, "The shortfall is 8, but the third reading enters the sum with coefficient two."]]),
      decide("A matrix with five rows has rank three. A candidate output passes one nonzero left-null dot-product check. What further evidence suffices to certify that output is in the column space?", [
          ["It passes a second independent left-null check.","Two independent vectors span the full left null space here."],
          ["It passes the same check after doubling its coefficients.","Rescaling the first test adds no new condition."],
          ["It is orthogonal to one column of the matrix.","The relevant orthogonality is to directions perpendicular to every column."],
        ], 0, "Find the dimension of the subspace perpendicular to the columns.", [
          text("Rank three in a five-dimensional output space leaves a two-dimensional perpendicular complement."),
          text("A vector orthogonal to a basis of that complement lies in the column space. One additional independent left-null test completes the basis."),
        ], "A failed check would rule out an exact solution even if every other check passed."),
    ]
  },
  {
    week:"07", anchor:3, objective:"Separate determinant sign from area or volume scaling through a sequence of operations.",
    checks:[
      decide("A real 3D linear map has determinant −3. A second stage uniformly doubles all three coordinates. What is the combined signed volume multiplier?", [
          ["−6","Doubling all lengths affects three independent dimensions."],
          ["−24","The second stage multiplies volume by eight and preserves orientation."],
          ["+24","The negative orientation from the first stage survives the positive rescaling."],
        ], 1, "Find the determinant of twice the three-dimensional identity.", [
          text("The rescaling has three diagonal entries equal to 2. Their product is 8."),
          text("The determinant of the composition is 8 times −3, giving −24."),
        ], "Physical volume increases by a factor of 24. The sign means the oriented basis reverses."),
      numerical("A square is mapped by a linear transformation whose matrix has rows (3, 4) and (6, 2). The image has area 162 cm². What was the square’s original area?",
        "Original area", "cm²", 9, .005,
        "Which area is the input to the given map?", [
          text("The determinant is 3 × 2 − 4 × 6 = −18. The unsigned area multiplier is 18."),
          text("The original area is 162/18 = 9 cm². The orientation reversal does not produce negative area."),
        ], "A square of side 3 cm maps to a parallelogram with edge vectors (9, 18) and (12, 6) cm. Their area is 162 cm².",
        [[2916, "Multiplication by 18 takes an original area to its image. Recovering the original requires division."]]),
    ]
  },
  {
    week:"08", anchor:3, objective:"Recover the closest point on a plane by correcting only the normal component.",
    checks:[
      numerical("A fixture reads a tip at (4, −2, 8) mm. The reference plane obeys 2x − y + 2z = 8 with coordinates in millimeters. Of all points on this plane, take the one closest to the reading in Euclidean distance. What is its signed y coordinate?",
        "Projected y", "mm", 0, .002,
        "Keep the two tangential components fixed by moving along the plane normal.", [
          text("The normal is (2, −1, 2). At the measured point the equation’s left side exceeds 8 by 18. A displacement −λ times the normal reduces this excess by 9λ."),
          text("Set λ = 2. The corrected point is (0, 0, 4) mm, so the projected y coordinate is 0 mm."),
        ], "The new point satisfies the plane equation and its difference from the reading is parallel to the normal. No tangential adjustment could shorten that correction.",
        [[-4, "This decreases y by 2 mm. The normal’s y entry is negative, so subtracting twice that vector increases y instead."]]),
      decide("An engineer orthogonally projects a point outside a plane onto it. A colleague writes the identical plane equation multiplied throughout by −7 and projects the same point. What changes?", [
          ["Both the projected point and the distance.","The geometric plane and its perpendicular line through the point are unchanged."],
          ["The distance becomes seven times as large.","The normal length scales by the same factor as the absolute residual."],
          ["The normal reverses, but the point and distance stay fixed.","The corrected point and unsigned length are invariant to rescaling."],
        ], 2, "Trace what happens to the signed residual and the normal together.", [
          text("For normal n and equation n · x = b, the correction subtracted from p is n(n · p − b)/(n · n)."),
          text("Scaling by −7 multiplies numerator and denominator by 49. The correction is unchanged while the oriented normal reverses."),
        ], "A plane described as x = 2 or −7x = −14 still projects (5, 0, 0) onto (2, 0, 0)."),
    ]
  },
  {
    week:"09", anchor:2, objective:"Check a least-squares fit using residual orthogonality to each design column.",
    checks:[
      decide("A least-squares fit uses a straight line with an intercept and a slope. The inputs, in order, are 0, 1 and 3. All observations have equal weight. Which residual vector could remain after fitting?", [
          ["(2, −3, 1)","Its entries sum to zero and their input-weighted sum is also zero."],
          ["(1, −2, 1)","The sum vanishes but the input-weighted sum is −2 + 3 = 1. The slope could still improve the fit."],
          ["(0, −3, 1)","The input-weighted sum vanishes but the residuals sum to −2. The intercept could still improve the fit."],
        ], 0, "Which directions can the predictions move when you adjust the intercept or the slope?", [
          text("The intercept changes all predictions equally. The slope changes them in proportion to (0, 1, 3). The residual must be perpendicular to both design columns."),
          text("For (2, −3, 1), the ordinary sum is 2 − 3 + 1 = 0. The input-weighted sum is 0(2) + 1(−3) + 3(1) = 0."),
        ], "Adding these residuals to any exact straight line leaves its fitted intercept and slope unchanged."),
      numerical("An instrument is modeled by y = gx with no intercept. Its dimensionless observations are (x, y) = (1, 5), (2, 6) and (3, 9). Find the unweighted least-squares gain.",
        "Gain", "", 44/14, .0005,
        "Make the residual vector perpendicular to the input column.", [
          text("The normal equation is 1(5 − g) + 2(6 − 2g) + 3(9 − 3g) = 0."),
          text("This simplifies to 44 − 14g = 0, giving g = 22/7 ≈ 3.143."),
        ], "The last two ratios both equal three. The small-input observation pulls the slope above three only slightly.",
        [[11/3, "Averaging the ratios 5, 3 and 3 weights gain errors equally. Least squares here weights the squared output errors equally."]]),
    ]
  },
  {
    week:"10", anchor:2, objective:"Test a proposed eigenvector by checking a common signed multiplier on every coordinate.",
    checks:[
      numerical("A linear update maps (2, −3, 1) to (−5, 7.5, −2.5). What signed eigenvalue belongs to that input direction?",
        "Eigenvalue", "", -2.5, .001,
        "Compare each signed output with the corresponding input component.", [
          text("The ratios are −5/2, 7.5/(−3) and −2.5/1. Each equals −2.5."),
          text("The common value is the eigenvalue. Each application reverses the vector and multiplies its length by 2.5."),
        ], "Two successive applications give a positive multiple of 6.25 of the original vector.",
        [[2.5, "The ratio of lengths gives the magnitude alone. Here the output points in the opposite direction."]]),
      decide("A nonzero vector q is mapped to zero by a real square matrix A. Which conclusion is forced?", [
          ["q cannot be an eigenvector because the output vanishes.","Only the input eigenvector must be nonzero. Its eigenvalue may vanish."],
          ["A has no other eigenvalues.","A different direction may be stretched or reversed by a nonzero factor."],
          ["q is an eigenvector with eigenvalue zero.","The defining equality holds with Aq = 0q."],
        ], 2, "Substitute a possible multiplier directly in Aq = λq.", [
          text("A nonzero q with Aq equal to the zero vector is a null direction. The multiplier zero reproduces that output."),
          text("It therefore supplies an eigenpair and shows A cannot be invertible."),
        ], "A diagonal matrix with entries 0 and 3 kills the first coordinate and stretches the second."),
    ]
  },
  {
    week:"11", anchor:1, objective:"Propagate each excited eigenmode by its own multiplier before recombining the state.",
    checks:[
      decide("A two-state discrete update has independent eigenvectors u and v with eigenvalues 1.2 and −0.4 respectively. The initial state is exactly 3v. With exact arithmetic and no further inputs, what happens?", [
          ["It grows because one multiplier exceeds one.","The growing mode has zero initial coefficient and no forcing."],
          ["It alternates direction and decays to zero.","Only the negative multiplier of magnitude below one is excited."],
          ["It settles to a nonzero multiple of v.","A nonzero stationary component would need multiplier one."],
        ], 1, "Write the coefficient of u at each step.", [
          text("The initial u coefficient is zero. Multiplying it repeatedly by 1.2 leaves it zero."),
          text("The state after n updates is 3(−0.4)ⁿv. Its sign alternates while its length shrinks."),
        ], "A small perturbation in the u direction could eventually dominate. This one trajectory does not establish overall stability."),
      numerical("A state begins at 4u + 2v, with u = (1, 2), v = (1, −1). Each update multiplies u by 0.5 and v by −1. What is the first coordinate after three updates?",
        "First coordinate", "", -1.5, .001,
        "Keep the sign of the second multiplier through the odd number of steps.", [
          text("After three steps the modal coefficients are 4(0.5)³ = 0.5 and 2(−1)³ = −2."),
          text("Both basis vectors have first component one. Adding the signed coefficients gives −1.5."),
        ], "The second coordinate would be 0.5 × 2 + 2 = 3, so the state need not point along either mode.",
        [[2.5, "Replacing the negative multiplier by its magnitude misses the reversal on the third update."]]),
    ]
  },
  {
    week:"12", anchor:1, objective:"Recover a symmetric quadratic form and decide whether it has a free or unstable direction.",
    checks:[
      numerical("A scaled quadratic calibration law is E = x² + 2bxy + 5y². For the trial (x, y) = (2, −1) its value is 13. In the symmetric matrix representation on (x, y), what is the signed off-diagonal entry b?",
        "Off-diagonal entry", "", -1, .0002,
        "Find the part of the measured response left after the diagonal terms.", [
          text("The known terms contribute 4 + 5 = 9. The cross term must supply 13 − 9 = 4."),
          text("Both off-diagonal entries contribute, so 2b(2)(−1) = 4 gives b = −1."),
        ], "Using the matrix with rows (1, −1) and (−1, 5) gives a product vector of (3, −7). Its dot product with the trial is 13.",
        [[-2, "This would assign the entire cross term to one matrix entry. A symmetric pair contributes twice bxy."]]),
      decide("A normalized elastic energy is E = 4x² + 4xy + y². What does the model predict away from the origin?", [
          ["Positive energy for every nonzero displacement.","The two square terms can be exactly canceled by the mixed term."],
          ["A negative-energy direction exists.","The full expression is a perfect square."],
          ["Zero energy on one nonzero direction, positive off that line.","The square vanishes whenever y = −2x."],
        ], 2, "Can the entire expression be factored into a square?", [
          text("Collect the terms as (2x + y)². This quantity is never negative."),
          text("Every displacement proportional to (1, −2) makes it zero. The model has a free direction."),
        ], "The matrix has determinant zero and trace five. Its eigenvalues are zero and five."),
    ]
  },
  {
    week:"13", anchor:3, objective:"Quantify error amplification along singular directions and distinguish weak from unobservable inputs.",
    checks:[
      decide("A normalized two-input instrument has singular values 4 and 0. A nonzero input lies entirely along the right singular vector of the zero value. What can exact output data recover about its signed magnitude?", [
          ["Nothing about its magnitude from that output alone.","Every multiple of that direction produces the same zero output."],
          ["The magnitude divided by four.","The gain of four belongs to the other singular direction."],
          ["A zero magnitude because a minimum-norm inverse returns zero.","The minimum-norm convention selects one compatible input and cannot prove it was used."],
        ], 0, "Apply the instrument to two different multiples of that vector.", [
          text("For this direction Av = 0. Multiplying v by any real number leaves the output unchanged."),
          text("The instrument loses this component completely. A second measurement sensitive to v could make it observable."),
        ], "A small positive singular value would allow exact inversion in ideal data, with sensitivity to noise."),
      numerical("A normalized full-rank instrument has singular values 3 and 0.025. Its reading error has magnitude 0.004 and lies entirely along the left singular vector for 0.025. Find the input error magnitude when the map is inverted exactly.",
        "Input error", "", .16, .0001,
        "The forward gain acts on the input error to produce the observed output error.", [
          text("The channel gain 0.025 sends a unit input direction to an output of length 0.025."),
          text("Inversion therefore gives 0.004/0.025 = 0.16 in that input direction."),
        ], "Multiplying 0.16 by 0.025 reproduces the measured error.",
        [[.0001, "Multiplying by 0.025 applies the forward gain again. The requested quantity is an input error."]]),
    ]
  },
  {
    week:"14", anchor:3, objective:"Interpret the mass-weighted mode equation and distinguish squared angular frequency from frequency.",
    checks:[
      numerical("In consistent SI units a mode shape has Kφ = (72, −36) and Mφ = (8, −4). The structure is undamped. What is the positive natural angular frequency of this mode?",
        "Angular frequency", "rad/s", 3, .001,
        "Find the common factor between the two vectors before interpreting it.", [
          text("Both component ratios equal 9 s⁻². The free-mode equation is Kφ = ω²Mφ."),
          text("The requested positive angular frequency is √9 = 3 rad/s."),
        ], "The period is 2π/3 s. The value 9 has units of inverse seconds squared.",
        [[9, "The proportionality factor is angular frequency squared. Take its positive square root."]]),
      decide("A supported elastic model keeps the same stiffness matrix but every mass is multiplied by four. What happens to a nonzero undamped natural angular frequency and its mode direction?", [
          ["The frequency falls to one quarter and the direction stays the same.","It is the squared frequency that falls to one quarter."],
          ["The frequency halves and the same direction remains a mode.","A quarter of the original squared frequency cancels the fourfold mass factor."],
          ["The frequency stays fixed because stiffness is unchanged.","Inertia enters the mode equation alongside stiffness."],
        ], 1, "Insert four times the old mass matrix while keeping the same vector.", [
          text("For the old shape, Kφ = ω²Mφ. After the change it must equal the new squared frequency times 4Mφ."),
          text("Thus the new squared frequency is ω²/4 and the positive frequency is ω/2. The same shape satisfies this equation."),
        ], "On a single spring, quadrupling mass doubles the period, consistent with the modal calculation."),
    ]
  },
] satisfies RecallPair[]
