import figures01 from '../figures/returns/calc3/01'
import figures03 from '../figures/returns/calc3/03'
import figures05 from '../figures/returns/calc3/05'
import figures07 from '../figures/returns/calc3/07'
import figures10 from '../figures/returns/calc3/10'
import figures11 from '../figures/returns/calc3/11'
import figures12 from '../figures/returns/calc3/12'
import figures13 from '../figures/returns/calc3/13'
import figures14 from '../figures/returns/calc3/14'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:1, objective:"Project onto a unit direction while retaining the sign of the chosen axis.",
    checks:[
      numerical("A load cell’s positive axis points from A = (2, 1, 4) to B = (4, 0, 6) in a common Cartesian frame. A force (−8, 5, 3) N acts on the cell. What signed axial component should it report?",
        "Component", "N", -5, .001,
        "Subtract the endpoints before normalizing the direction.", [
          text("The vector from A to B is (2, −1, 2). Its length is 3, giving unit direction (2, −1, 2)/3."),
          text("Dot the force with that direction to obtain (−16 − 5 + 6)/3 = −5 N."),
        ], "The magnitude is smaller than the total force. Reversing the axis would give +5 N.",
        [[-15, "The dot product with the unnormalized direction is −15. Divide by the direction length to get a component."]]),
      decide("Two channels observe the same planar displacement in perpendicular x and y coordinates. One reads +6 mm along +x. The other reads +2.4 mm along the unit direction (0.8, 0.6). What displacement along +y fits the readings?", [
          ["−2.4 mm", "That is the missing contribution along the second channel. Only 0.6 of the vertical displacement enters its reading."],
          ["+4 mm", "At this sign the x and y contributions reinforce one another, giving an oblique reading above 4.8 mm."],
          ["−4 mm", "The x contribution alone is +4.8 mm. The vertical component must lower it by 2.4 mm."],
        ], 2, "Project the horizontal and vertical motions onto the oblique channel. The horizontal motion is known.", [
          text("Write the motion as (6, y) in millimeters. The oblique channel reads 0.8 × 6 + 0.6y = 2.4."),
          text("Thus 0.6y = −2.4, giving y = −4 mm. The second channel measures a mixture of x and y because it points obliquely."),
        ],
        "Project (6, −4) onto the unit direction. Its components give 4.8 − 2.4 = 2.4 mm, while the x channel still reads 6 mm."),
    ]
  },
  {
    week:"02", anchor:4, objective:"Find where a directed ray meets a plane, including the parameter sign and parallel cases.",
    checks:[
      decide("A beam leaves a point P along direction d, for nonnegative ray parameter. Its direction has zero dot product with the nonzero normal of a target plane. The starting point is outside the plane. How many intersections occur?", [
          ["None","Its signed distance from the plane stays constant and nonzero."],
          ["Exactly one behind the source","Even an unrestricted line with this direction has no crossing."],
          ["Every point along the ray","That would require P itself to lie in the plane."],
        ], 0, "How does moving along d affect the plane equation?", [
          text("In the plane equation, substituting P + td adds t times the normal’s dot product with d."),
          text("That coefficient vanishes. The initial nonzero residual never changes, even for negative t."),
        ], "If the source were moved onto the plane, the same direction would lie within it."),
      numerical("A probe ray in meters starts at (1, 2, 7) and follows (1, 0, −2) per unit parameter t ≥ 0. It meets the plane 2x + y + 3z = 9. How far does the ray travel to the plane?",
        "Distance", "m", 4*Math.sqrt(5), .005,
        "The ray direction does not have unit length. First find the intersection parameter.", [
          text("Substitute x = 1 + t, y = 2 and z = 7 − 2t. This gives 25 − 4t = 9, hence t = 4."),
          text("The displacement is (4, 0, −8) m. Its norm is 4√5 ≈ 8.94 m."),
        ], "The point (5, 2, −1) satisfies 10 + 2 − 3 = 9 and is forward along the ray.",
        [[4, "The parameter counts four direction-vector steps, each √5 m long."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:3, objective:"Separate a change in speed from the normal acceleration that determines curvature.",
    checks:[
      numerical("At one point on a smooth planar path a marker has velocity (4, −3) m/s and acceleration (5, 0) m/s² in fixed perpendicular axes. Find the local radius of curvature.",
        "Radius", "m", 8.333333333333334, 0.005,
        "Use a unit normal to the velocity to separate turning from speeding up.", [
          text("Speed is 5 m/s. A unit vector normal to velocity is (3, 4)/5. Its dot product with acceleration is 3 m/s²."),
          text("Only the normal part bends the path.", String.raw`R=\frac{v^2}{a_n}=\frac{25}{3}\,\mathrm m\approx8.33\ \mathrm m`),
        ],
        "The tangential acceleration is 4 m/s². Its square plus 3² recovers the square of the full acceleration magnitude.",
        [[5, "This treats the full acceleration as normal. A nonzero projection along the velocity changes speed too."]]),
      decide("A cutter follows the same smooth track twice. On the second pass the speed at a particular bend doubles. What happens to the curvature and required normal acceleration at that point?", [
          ["Both double.","The curve itself is unchanged. Normal acceleration depends on squared speed."],
          ["Curvature stays fixed and normal acceleration quadruples.","The radius is geometric, and the speed enters twice."],
          ["Curvature halves and normal acceleration doubles.","Faster traversal changes the time parameter without changing the geometry."],
        ], 1, "Which quantity belongs to the path rather than its time history?", [
          text("At a fixed regular point the track determines curvature κ, the reciprocal of its local radius."),
          text("Normal acceleration is κv². Doubling v multiplies the required acceleration by four."),
        ], "On a circular arc the radius stays the same regardless of the time used to trace it."),
    ]
  },
  {
    week:"04", anchor:3, objective:"Use competing paths to disprove a multivariable limit and distinguish a disproof from a partial check.",
    checks:[
      decide("A dimensionless response is zero along both coordinate axes away from the origin. What can be concluded for the following response as the input approaches the origin?", [
          ["The limit is zero because both axis tests agree.","Axis agreement does not bound the function between those paths."],
          ["The limit is one half because y = x² gives that value.","A single path cannot override the zero values on both axes."],
          ["There is no common limit.","The path y = x² and either axis have different limiting values."],
        ], 2, "Try a path that makes the two denominator terms equal.", [
          text("On y = 0 the value is zero. Along y = x² the numerator is x⁴ and the denominator is 2x⁴."),
          text("The two values remain 0 and 1/2 arbitrarily near the origin. No single limit can agree with both."),
        ], "Defining a new value only at the origin cannot repair this mismatch.", String.raw`f(x,y)=\frac{x^2y}{x^4+y^2}`),
      numerical("For the dimensionless function below, what value is approached along the path y = −2x as x tends to zero?",
        "Path limit", "", -1.2, .001,
        "Keep the sign of y in the numerator when substituting.", [
          text("For x different from zero the numerator becomes −6x² and the denominator becomes 5x²."),
          text("The quotient is constantly −6/5 = −1.2 on this path."),
        ], "Approaching on y = 0 gives zero. The requested value describes only the specified path.",
        [[0, "A path on either axis would give zero. Along this line both numerator and denominator shrink at the same order."]], String.raw`g(x,y)=\frac{3xy}{x^2+y^2}`),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:4, objective:"Combine local time variation with the spatial change experienced by a moving probe.",
    checks:[
      decide("A small temperature probe travels along a contour of constant temperature in a steady spatial field. It has no sensor lag. A second probe waits at the same location. Which instantaneous temperature rates do they report?", [
          ["Both report zero.","There is no local time change, and the moving probe’s velocity is tangent to the contour."],
          ["Only the moving probe reports a rise.","A nonzero gradient can be perpendicular to the probe velocity."],
          ["Only the fixed probe reports a rise.","A steady field has zero time derivative at fixed position."],
        ], 0, "Where does the gradient point relative to the contour?", [
          text("In a steady field the reading rate equals the gradient dotted with probe velocity."),
          text("A tangent vector is perpendicular to a nonzero gradient. The stationary probe has zero velocity, so both dot products vanish."),
        ], "Moving across the contours toward warmer points would change the moving reading even in a steady field."),
      numerical("Two ideal probes pass the same point at the same instant. They move at constant velocities (+2, 0) and (−1, 0) m/s. The first reads a pressure rate of −7 Pa/s. At this point and time the pressure gradient is (−4, +3) Pa/m. What signed rate should the second probe read? Assume differentiable pressure and no sensor lag.",
        "Second reading rate", "Pa/s", 5, 0.01,
        "Subtract the two chain rules. Which term is common to both observations?", [
          text("The local time derivative is shared. The second velocity minus the first is (−3, 0) m/s, giving a difference in measured rates of +12 Pa/s."),
          text("Add the difference to the first probe’s reading. The second reports −7 + 12 = +5 Pa/s."),
        ],
        "The first spatial contribution is −8 Pa/s, so a stationary probe reads +1 Pa/s. The second adds +4 Pa/s.",
        [[4, "This is the second probe’s spatial contribution. Use the first reading to recover the local time rate too."]]),
    ]
  },
  {
    week:"06", anchor:3, objective:"Minimize squared distance subject to an equality and verify that the stationary point is a minimum.",
    checks:[
      {...numerical("A dimensionless calibration starts at (x, y) = (2, −1). Choose any real setting on 3x + 4y = 17. What is the least possible squared change (x − 2)² + (y + 1)²?",
        "Minimum squared change", "", 9, 0,
        "Write a constraint on the adjustment from the original setting before minimizing.", [
          text("For the changes u = x − 2 and v = y + 1 the constraint is 3u + 4v = 15. Any feasible change must project to 15/5 = 3 along the unit normal."),
          text("Adding a tangential component only increases the squared length. The least squared change is 3² = 9, attained by (u, v) = (1.8, 2.4)."),
        ],
        "The new setting is (3.8, 1.4). It gives 3 × 3.8 + 4 × 1.4 = 17 and 1.8² + 2.4² = 9.",
        [[3, "That is the distance from the original setting to the line. Square it for the requested cost."]]),context:"specified limit",
        limitFeedback:{
          below:"Even a change parallel to the line normal needs a larger squared length. Project the required correction onto the unit normal.",
          above:"A smaller change can meet the constraint. Remove the component of your adjustment parallel to the feasible line.",
        }},
      decide("An actuator must deliver a positive target force F with two nonnegative force components u and v satisfying u + v = F. The cost is u² + 4v². Which allocation minimizes it?", [
          ["u = v","The second channel carries a higher penalty at the same force."],
          ["u = 4v","The marginal penalties 2u and 8v then match within the feasible interval."],
          ["v = 4u","The more expensive channel would carry the larger force and larger marginal penalty."],
        ], 1, "Consider moving a small amount of force from one channel to the other.", [
          text("Substitute u = F − v. Differentiating the resulting quadratic gives −2F + 10v."),
          text("Its positive second derivative gives the minimum at v = F/5 and u = 4F/5. Both are nonnegative."),
        ], "At F = 5 the chosen split costs 20, below the equal split cost of 31.25."),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:3, objective:"Weight a radial field by physical ring area when averaging over a disk or annulus.",
    checks:[
      decide("A flat circular heater of radius R delivers uniform heat flux per unit area. How much of its total power comes from the outer half of the radius, from R/2 to R?", [
          ["One half","Equal radial widths do not have equal areas."],
          ["One quarter","The inner disk of radius R/2 occupies that fraction."],
          ["Three quarters","Subtract the quarter-area inner disk from the whole disk."],
        ], 2, "Compare annulus area with disk area.", [
          text("A ring of thickness dr has area 2πr dr. Its contribution grows with radius at uniform flux."),
          text("The outer area fraction is [R² − (R/2)²]/R² = 3/4."),
        ], "Two rings of equal small width contribute roughly in proportion to their radii."),
      numerical("A circular coating has thickness 8 + 6(r/R)² µm at radius r between 0 and R. Find the area-average thickness over the flat disk.",
        "Mean thickness", "µm", 11, .005,
        "In normalized radius u = r/R, the area fraction of a ring is 2u du.", [
          text("Weight the thickness by the ring fraction and sum across the disk.", String.raw`\bar h=\int_0^1(8+6u^2)2u\,du`),
          text("The constant contributes 8 µm. The variable part contributes 12/4 = 3 µm. The mean is 11 µm."),
        ], "This exceeds the uniform radial average because the thicker outer rings have larger areas.",
        [[10, "An unweighted radius average gives equal influence to equal widths. Outer rings cover more area."]]),
    ]
  },
  {
    week:"08", anchor:4, objective:"Choose horizontal slices for a curved solid and recover both the cross section and the height bounds.",
    checks:[
      numerical("A mold cavity is bounded below by z = x² + y² and above by z = 4, with all coordinates entered numerically in centimeters. What is its volume?",
        "Volume", "cm³", 8*Math.PI, .005,
        "At a fixed height z, what radius reaches the paraboloid?", [
          text("Each horizontal cross section is a disk of radius √z cm. Its area is πz cm²."),
          text("Integrate from the lowest point z = 0 to the cap at z = 4. The result is 8π ≈ 25.13 cm³."),
        ], "The cross-sectional area grows linearly from zero to 4π cm². The average area is half the top area.",
        [[16*Math.PI, "A cylinder uses the full top area at every height and includes material outside the curved side."]]),
      decide("A solid has 0 ≤ z ≤ 3 and x² + y² ≤ (3 − z)². Which horizontal area belongs in a volume integral over z?", [
          ["π(3 − z)²","The radius shrinks linearly from 3 to zero and the area uses its square."],
          ["π(3 − z)","This treats the radius as if it were the squared radius."],
          ["πz²","These disks grow upward, reversing the given orientation."],
        ], 0, "Check a slice halfway up and another at the base.", [
          text("At height z, distance from the vertical axis cannot exceed 3 − z, which is nonnegative throughout the solid."),
          text("The area is π times that squared radius. The base area is 9π and the top area is zero."),
        ], "Reversing the cone could preserve total volume while giving the wrong area at each specified height."),
    ]
  },
  {
    week:"09", anchor:1, objective:"Convert a coordinate-area scale in the correct direction, retaining positive physical area.",
    checks:[
      decide("A rectangular parameter patch is mapped one-to-one to a plate. The Jacobian determinant from plate coordinates in meters to parameter coordinates is a constant −4 per square meter. What physical area corresponds to one unit of parameter area?", [
          ["4 m²","The stated determinant maps physical area to parameter area. The inverse uses the reciprocal magnitude."],
          ["0.25 m²","A square meter maps to four parameter-area units. The negative sign records orientation."],
          ["−0.25 m²","Reversing orientation changes signed determinants while ordinary surface area stays positive."],
        ], 1, "Which area multiplies the determinant magnitude to give the other?", [
          text("Write the area relation as parameter area = 4 × physical area with the stated units."),
          text("A unit parameter patch therefore covers 1/4 m². The absolute determinant accounts for orientation reversal."),
        ], "Four such patches would cover one square meter in total if their interiors do not overlap."),
      numerical("A stencil in dimensionless coordinates has area 7. The map to coordinates in millimeters is x = 2u + 5v and y = 3u + v. What physical area does it cover?",
        "Area", "mm²", 91, .005,
        "Find the area of the image of one unit square.", [
          text("The signed determinant is 2 × 1 − 5 × 3 = −13. The orientation reverses."),
          text("Each unit of parameter area contributes 13 mm² of positive area. The stencil covers 7 × 13 = 91 mm²."),
        ], "The two mapped edge vectors (2, 3) and (5, 1) span a nonzero area, so the linear map is one-to-one.",
        [[-91, "The negative determinant measures orientation. Use its magnitude for a physical area."]]),
    ]
  },
  {
    drawings:figures10,
    week:"10", anchor:1, objective:"Measure perpendicular distance to the specified axis when evaluating mass moment of inertia.",
    checks:[
      numerical("A test stand carries point sensors of mass 1 kg at (2, 0, 5) m and 3 kg at (−1, 1, 2) m. The vertical rotation axis passes through (1, −2, 0) m and is parallel to z. Find their combined mass moment of inertia about that line.",
        "Mass moment", "kg·m²", 44, 0.005,
        "Translate horizontal coordinates so the rotation line passes through the new origin.", [
          text("Subtract (1, −2) from each horizontal position. The offsets are (1, 2) and (−2, 3) m, with squared lengths 5 and 13 m²."),
          text("The heights do not affect perpendicular distance. Weighting the squared lengths gives 1 × 5 + 3 × 13 = 44 kg·m²."),
        ],
        "The heavier sensor contributes 39 kg·m² on its own. The combined moment must exceed that value.",
        [[10, "This uses the original z axis. The spin line runs parallel to it through a different horizontal position."]]),
      decide("A uniform thin circular hoop spins about its central normal axis. The hoop is translated along that same axis without tilt or change of shape. How does inertia about the original axis change?", [
          ["It increases with the square of the axial shift.","The parallel-axis offset is the perpendicular distance between axes, which is zero."],
          ["It decreases because the center is farther from the reference plane.","Distance from a reference plane does not set rotational radius."],
          ["It stays constant.","Every mass element keeps the same perpendicular distance to the axis."],
        ], 2, "Consider the radius traveled by any material point during a turn.", [
          text("Write each contribution as r² dm where r is distance from the axis. Shifting along the axis changes only the height."),
          text("All r values and masses stay fixed, so the integral stays fixed."),
        ], "A sideways translation would instead separate the parallel axes."),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:5, objective:"Use a potential difference for signed work and distinguish a force potential from potential energy.",
    checks:[
      decide("A conservative force equals minus the gradient of potential energy U. A body travels from A to B on a long curved path, with U(B) exactly 12 J lower than U(A). What work does this force do?", [
          ["+12 J","A loss of potential energy gives positive work by the associated force."],
          ["−12 J","This is the change in potential energy itself."],
          ["The path length is needed.","For this force the line integral is determined by the endpoint energies."],
        ], 0, "Which sign multiplies the gradient in the force law?", [
          text("Work along a displacement is the force dotted with that displacement. Here it is the negative differential of U."),
          text("Integrating gives U(A) − U(B) = +12 J."),
        ], "The reverse path gives −12 J, so the closed excursion contributes zero."),
      numerical("A planar force has components (2xy, x² + 3y²) N, with coordinates entered in meters. Find its signed work from (1, 0) to (2, 2) along the straight segment.",
        "Work", "J", 16, .005,
        "Seek a scalar whose partial derivatives are the two components.", [
          text("Integrating 2xy in x gives x²y plus a function of y. Its y derivative must be x² + 3y², so add y³."),
          text("This scalar has gradient equal to the force. Its value rises from 0 to 2² × 2 + 2³ = 16 J."),
        ], "A route along y = 0 first does zero work. The vertical segment at x = 2 then gives 16 J as well.",
        [[8, "Keeping x²y alone leaves out the 3y² force term along the vertical motion."]]),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:2, objective:"Relate planar circulation to scalar curl, including traversal orientation.",
    checks:[
      numerical("A planar probe traces the rectangle 0 ≤ x ≤ 3, 0 ≤ y ≤ 4 once clockwise. In dimensionless coordinates, find the signed circulation of the field below.",
        "Circulation", "", -12, 0.005,
        "Compute scalar curl as a function of height. Keep track of which orientation Green’s theorem uses.", [
          text("The scalar curl is ∂(xy)/∂x − ∂y/∂y = y − 1. The part below y = 1 contributes with the opposite sign from the part above."),
          text("Green’s theorem uses a counterclockwise boundary. Reverse its sign for this trace.", String.raw`\oint_{\rm CW}\mathbf F\cdot d\mathbf r=-3\int_0^4(y-1)\,dy=-12`),
        ],
        "Clockwise, the top edge contributes +12 and the right edge contributes −24. The other edges contribute zero.",
        [[12, "This is the circulation in the opposite direction. Check the sense of traversal before applying Green’s theorem."]], String.raw`\mathbf F(x,y)=(y,xy)`),
      decide("A smooth planar field is defined on and near a closed annulus. A probe records circulation once clockwise around each circle, giving −19 on the outer circle and −4 on the inner one. Using dimensionless coordinates and positive curl for counterclockwise rotation, what is the area integral of scalar curl over the annulus?", [
          ["+23","Reversing both records counts the hole with the wrong orientation. The inner record already leaves the annulus on the left."],
          ["+15","Reverse the outer record alone. The positively oriented circulation is 19 − 4."],
          ["−15","This gives the circulation with the annulus on the right. Reverse the orientation of that entire boundary."],
        ], 1, "Walk each circle with the retained region on your left. Which record needs a sign change?", [
          text("Green’s theorem uses the outer circle counterclockwise and the inner circle clockwise. The probe traversed both clockwise."),
          text("The outer contribution becomes +19. Keep the inner contribution of −4 and add to obtain +15."),
        ], "Adding an equal clockwise circulation to both records would cancel in this difference. The field inside the hole need not be known."),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:3, objective:"Use the oriented area projected along a uniform flow to calculate signed flux.",
    checks:[
      decide("A planar screen changes tilt and size while keeping the same horizontal projection. The uniform upward flow velocity stays fixed, and the chosen normal has a positive upward component throughout. How does the signed volume flux change?", [
          ["It grows in proportion to the true screen area.","The normal component of velocity decreases as the screen area increases."],
          ["It decreases with the cosine of the tilt.","That would describe a fixed true area. This projection stays fixed instead."],
          ["It stays constant.","The true area times the upward component of the unit normal equals the fixed projected area."],
        ], 2, "Consider the area seen by the stream looking vertically at the screen.", [
          text("For vertical velocity w, the dot product with the area vector is w times its vertical component."),
          text("That component equals the horizontal footprint area. Holding it fixed preserves the flux."),
        ], "A horizontal screen covering that footprint intercepts the same vertical flow."),
      numerical("A plane patch spans the displacement vectors (2, 0, 1) and (0, 3, 0) m as adjacent sides of a parallelogram. Flow velocity is (1, 0, 4) m/s. What is the volume flux with upward orientation?",
        "Volume flux", "m³/s", 21, .005,
        "Use the cross product in an order that gives a positive vertical component.", [
          text("The first side crossed with the second gives an oriented area vector (−3, 0, 6) m²."),
          text("Dotting with the velocity gives −3 × 1 + 6 × 4 = +21 m³/s."),
        ], "The vertical flow alone would contribute 24 m³/s. Rightward flow opposes the chosen normal.",
        [[24, "Counting only the horizontal projection neglects the rightward flow through the sloping surface."]]),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:2, objective:"Recover missing outward flux by closing the boundary and balancing integrated divergence.",
    checks:[
      numerical("A conical volume has its apex at z = 0 and its circular lid at z = 3 m. Its horizontal slice area is 2z² m² with z entered numerically in meters. A smooth velocity field has divergence (0.2z) s⁻¹. Net outward flux across the curved side is +2.1 m³/s. Find the signed outward flux through the lid.",
        "Lid flux", "m³/s", 6, 0.005,
        "Weight each local divergence by the slice volume, then close the surface with the lid.", [
          text("A slice of thickness dz contributes local divergence times area times thickness. Using numerical meter coordinates gives the net outward rate.", String.raw`Q_{\rm total}=\int_0^3 (0.2z)(2z^2)\,dz\ \mathrm{m^3/s}=8.1\ \mathrm{m^3/s}`),
          text("The side already carries 2.1 m³/s outward. Subtract it to get +6.0 m³/s through the lid."),
        ],
        "The cone holds 18 m³ and its volume centroid is at z = 2.25 m. The linear divergence there is 0.45 s⁻¹, which gives the same total outflow.",
        [[3.3, "This uses the unweighted height average of divergence. Near the lid both the slice area and the divergence are larger."]]),
      decide("A smooth vector field has zero divergence everywhere inside and on a closed box. The outward flux through its top face is positive. What follows about the other five faces?", [
          ["Their combined outward flux is equally negative.","The whole closed surface has zero net flux."],
          ["Each face must have a negative outward flux.","The total is constrained, but individual faces may have zero or positive flux."],
          ["Each face must have zero flux.","A divergence-free field can enter through one face and exit through another."],
        ], 0, "Apply the volume balance to the complete boundary.", [
          text("The integral of zero divergence is zero. Write the total flux as top plus the sum from the remaining faces."),
          text("The remaining signed sum must be the negative of the top flux. Its distribution is undetermined."),
        ], "Uniform vertical flow gives equal and opposite top and bottom fluxes and zero side flux."),
    ]
  },
] satisfies RecallPair[]
