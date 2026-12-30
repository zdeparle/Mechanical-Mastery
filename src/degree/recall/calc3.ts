import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:1, objective:"Project onto a unit direction while retaining the sign of the chosen axis.",
    checks:[
      numerical("A load cell’s positive axis points from A = (2, 1, 4) to B = (4, 0, 6) in a common Cartesian frame. A force (−8, 5, 3) N acts on the cell. What signed axial component should it report?",
        "Component", "N", -5, .001,
        "Subtract the endpoints before normalizing the direction.", [
          text("The vector from A to B is (2, −1, 2). Its length is 3, giving unit direction (2, −1, 2)/3."),
          text("Dot the force with that direction to obtain (−16 − 5 + 6)/3 = −5 N."),
        ], "The magnitude is smaller than the total force. Reversing the axis would give +5 N.",
        [[-15, "The dot product with the unnormalized direction is −15. Divide by the direction length to get a component."]]),
      decide("A camera reports a nonzero signed component of a displacement along a line and the corresponding vector projection in space. The engineer reverses the positive direction of that line. What changes for the same physical displacement?", [
          ["The scalar stays fixed and the projection reverses.","The dot product contains the unit direction once. Reversal negates that nonzero component."],
          ["Both the scalar and vector reverse.","The scalar changes sign, but multiplying it by the reversed unit direction restores the original vector."],
          ["The scalar changes sign and the vector stays fixed.","The two sign changes cancel when reconstructing the vector."],
        ], 2, "Write the vector projection as a scalar times the unit direction.", [
          text("If u is the unit direction, the signed component is d · u. Replacing u by −u negates that number."),
          text("The projected vector (d · u)u has two sign changes and is unchanged."),
        ], "A displacement already on the line must project back onto itself under either convention."),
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
    week:"03", anchor:3, objective:"Separate a change in speed from the normal acceleration that determines curvature.",
    checks:[
      numerical("A marker’s instantaneous velocity is (0, 6, 0) m/s and acceleration is (−4, 3, 0) m/s². What is the local radius of curvature of its smooth path?",
        "Radius", "m", 9, .005,
        "The component parallel to the velocity changes speed alone.", [
          text("Velocity points along positive y. Its perpendicular acceleration has magnitude 4 m/s², while the 3 m/s² component changes speed."),
          text("Use the normal component in the radius formula.", String.raw`R=\frac{v^2}{a_n}=\frac{36}4=9\,\mathrm m`),
        ], "Using the full acceleration would imply a sharper bend because it also counts the forward acceleration.",
        [[7.2, "The full acceleration has magnitude 5 m/s². Only its normal projection turns the velocity."]]),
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
      numerical("At one instant a pressure field has gradient (−6, 8) Pa/m and rises at 5 Pa/s at fixed position. A sensor moves at (2, −1) m/s through that point without lag. Find its signed reading rate.",
        "Reading rate", "Pa/s", -15, .01,
        "Start with the local time change and add a spatial rate for each coordinate.", [
          text("The sensor moves down the spatial gradient at a rate contribution of −6 × 2 + 8 × (−1) = −20 Pa/s."),
          text("Add the local +5 Pa/s. The moving reading falls at a signed rate of −15 Pa/s."),
        ], "A fixed sensor at that point would still record a rise. The motion reverses the observed trend.",
        [[-20, "This accounts for spatial motion alone. The pressure is also changing in time at fixed position."]]),
    ]
  },
  {
    week:"06", anchor:3, objective:"Minimize squared distance subject to an equality and verify that the stationary point is a minimum.",
    checks:[
      numerical("A dimensionless setting must satisfy x + 2y = 15. Find the minimum possible value of x² + y² over all real settings on this line.",
        "Minimum value", "", 45, .01,
        "At the nearest point, the position vector is parallel to the line normal.", [
          text("Write (x, y) = λ(1, 2). The constraint gives 5λ = 15, so the candidate is (3, 6)."),
          text("The squared distance is 9 + 36 = 45. Every other feasible point adds a nonzero vector perpendicular to (3, 6), increasing the square."),
        ], "Substitution gives 5(y − 6)² + 45, which can never fall below 45.",
        [[Math.sqrt(45), "This is the distance. The specified objective is its square."]]),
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
    week:"10", anchor:1, objective:"Measure perpendicular distance to the specified axis when evaluating mass moment of inertia.",
    checks:[
      numerical("Two point sensors have masses 1 kg at (2, 0, 5) m and 3 kg at (−1, 1, 2) m. What is their combined moment of inertia about the z axis?",
        "Mass moment", "kg·m²", 10, .005,
        "Which coordinates measure distance from an entire vertical line?", [
          text("The squared perpendicular distances are 2² + 0² = 4 and (−1)² + 1² = 2 m²."),
          text("Weight by mass and add. The total is 1 × 4 + 3 × 2 = 10 kg·m²."),
        ], "Sliding either point parallel to z leaves the inertia unchanged.",
        [[47, "Using distance from the origin includes axial heights that do not change the radius of rotation."]]),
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
    week:"12", anchor:2, objective:"Relate planar circulation to scalar curl, including traversal orientation.",
    checks:[
      numerical("A planar field is F = (−3y, 2x). A rectangle of width 4 and height 3 is traversed once clockwise. In dimensionless coordinates, find the signed circulation.",
        "Circulation", "", -60, .005,
        "Compute the scalar curl for a counterclockwise boundary first.", [
          text("The curl is the x derivative of 2x minus the y derivative of −3y, giving 5."),
          text("A positive traversal gives 5 × 12 = 60. Clockwise traversal reverses the sign, giving −60."),
        ], "Along a rectangle starting at the origin and rising first, the top and right edges contribute −36 and −24.",
        [[60, "This is the counterclockwise circulation. Reversing the traversal negates a vector line integral."]]),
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
    week:"13", anchor:3, objective:"Use the oriented area projected along a uniform flow to calculate signed flux.",
    checks:[
      decide("A planar screen is tilted while its horizontal projection stays fixed. Uniform flow points vertically upward everywhere. The screen normal always has a positive upward component. How does the signed volume flux change?", [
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
    week:"14", anchor:2, objective:"Recover missing outward flux by closing the boundary and balancing integrated divergence.",
    checks:[
      numerical("A smooth flow has divergence 0.8 s⁻¹ throughout a 15 m³ volume. The outward flux through all faces except a removable lid totals −3 m³/s. Find the outward flux through the lid.",
        "Lid flux", "m³/s", 15, .005,
        "First compute the net outward rate through the whole closed boundary.", [
          text("The volume integral gives 0.8 × 15 = 12 m³/s through all faces combined."),
          text("The lid must satisfy Q − 3 = 12, so Q = +15 m³/s."),
        ], "Inward flow of 3 offsets part of the lid outflow, leaving 12 m³/s net.",
        [[9, "The other faces carry net inward flow. Subtract their signed flux when isolating the lid."]]),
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
