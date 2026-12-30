import {reported} from '../discrete'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Translate a functional displacement limit to the actual point of use.",
    checks:[
      numerical("A sensor tip lies 240 mm to the right of a mount. Under load the mount moves down 0.030 mm and tilts clockwise by 0.25 mrad. The arm remains rigid and starts horizontal. Using small-angle geometry, how far does the tip move downward?",
        "Tip drop", "mm", .09, .0001,
        "Does the indicated rotation raise or lower the right-hand end?", [
          text("Clockwise tilt lowers the right end by 240 × 0.00025 = 0.060 mm relative to the mount."),
          text("Both motions are downward, so total drop is 0.030 + 0.060 = 0.090 mm."),
        ], "A point over the mount would move only 0.030 mm. The longer reach amplifies the angular error.",
        [[.06, "This is the rotational contribution alone. The entire mount also translates."]]),
      decide("A horizontal rigid optical bar passes through a pivot. Two targets are the same distance to the left and right. Both drop by the same amount under a small planar movement. What does that establish for this load case?", [
          ["The pivot stayed fixed and only rotated.","A rotation about the pivot moves opposite targets vertically in opposite directions."],
          ["The pivot translated down without a measurable tilt.","Equal drops cancel the opposite contributions from rotation."],
          ["The support transmitted no moment.","Displacement data alone cannot determine the transmitted moment."],
        ], 1, "Subtract the two drop readings before averaging them.", [
          text("For a horizontal bar the two small drops have the form d + rθ and d − rθ."),
          text("Equal drops give θ = 0 in this model. Their average is the pivot drop d."),
        ], "A pure rotation gives zero average and nonzero difference, the reverse pattern."),
    ]
  },
  {
    week:"02", anchor:4, objective:"Recover a true distance from orthographic projections without counting a shared component twice.",
    checks:[
      decide("A straight edge appears 18 mm long in the front view. Its two endpoints have equal depth in the top view. Both views show model dimensions. What follows about its true length?", [
          ["It exceeds 18 mm unless the edge is horizontal.","An inclined edge can lie parallel to the front plane."],
          ["It cannot be known without the end view.","Equal endpoint depths supply the missing component."],
          ["It equals 18 mm even if it rises in the front view.","The front projection loses no component because the depth change is zero."],
        ], 2, "Name the coordinate suppressed by the front view.", [
          text("True length squared is the front-view length squared plus the squared change in depth."),
          text("The depth term vanishes. A rise visible in front is already included in the 18 mm."),
        ], "Turning the part so one endpoint comes closer to the viewer would shorten that projection."),
      numerical("Two hole centers differ by 12 mm horizontally and 9 mm vertically in front view. The top view shows the same 12 mm horizontal difference and a 20 mm depth difference. Find the true straight-line distance between the centers.",
        "Distance", "mm", 25, .005,
        "Build a three-component displacement from the two views.", [
          text("The front projection is √(12² + 9²) = 15 mm. The only remaining perpendicular component is depth."),
          text("Combine 15 mm with 20 mm to get 25 mm."),
        ], "The distance exceeds both projected lengths but is less than their sum.",
        [[Math.sqrt(12**2+9**2+12**2+20**2), "Combining both full view lengths counts the common 12 mm horizontal difference twice."]]),
    ]
  },
  {
    week:"03", anchor:2, objective:"Read a section from a common reference face to check whether recessed hardware protrudes.",
    checks:[
      numerical("A sectional view shows a counterbore floor 7.4 mm below the top face. A 0.45 mm spacer supports a 6.6 mm tall screw head on that floor. With rigid flat parts and no other layers, what is the signed height of the head above the top face? Use positive for protrusion.",
        "Head height", "mm", -.35, .001,
        "Start at the floor below the zero reference and move upward through each part.", [
          text("The floor is at −7.4 mm. The spacer brings the seating surface to −6.95 mm."),
          text("Add 6.6 mm for the head to reach −0.35 mm. The head is recessed."),
        ], "A spacer 0.35 mm thicker would bring the head exactly flush.",
        [[-.8, "The head alone would clear the top face by 0.8 mm. The spacer raises it."]]),
      decide("A plug rests on the flat shoulder of a stepped hole. Its top is flush with the part face. A revision deepens only the narrower passage below the shoulder. The plug never touches its bottom. How does the plug top move?", [
          ["It stays flush.","The shoulder that sets the plug’s position has not moved."],
          ["It recedes by the added depth.","That would require the plug to seat against the passage bottom."],
          ["It rises because the remaining wall is thinner.","Wall thickness does not move the seating surface in rigid geometry."],
        ], 0, "Trace the physical seating contact in the section.", [
          text("The plug height above the face equals its seated height minus the depth of the shoulder."),
          text("Neither of those dimensions changes with the narrower passage depth. The top remains at zero offset."),
        ], "Changing the shoulder depth would change the result one for one."),
    ]
  },
  {
    week:"04", anchor:4, objective:"Compute a worst-case dimension from independent limits and recognize a shared reference error.",
    checks:[
      decide("Two holes are drilled 35 mm apart in one rigid fixture. A setup translation moves the entire fixture left or right by up to 0.08 mm. There is no rotation or other error. What contribution does this shift make to their spacing error?", [
          ["Up to 0.16 mm","That would require opposite shifts of the two hole centers."],
          ["Zero","The same translation appears in both coordinates and cancels in their difference."],
          ["Up to 0.08 mm","This bounds either coordinate relative to the plate edge. The spacing is a difference."],
        ], 1, "Write the two final positions using a single signed shift.", [
          text("The final centers are x₁ + e and x₂ + e with one common e."),
          text("Subtracting gives x₂ − x₁, the original 35 mm. Individual edge distances can still change."),
        ], "A shift from −0.08 to +0.08 mm moves both centers by 0.16 mm without changing their separation."),
      numerical("Two slot centerlines are dimensioned from the same datum at 15.00 ± 0.06 mm and 46.00 ± 0.09 mm. Their actual positions may vary independently within these bands. What is the smallest possible center spacing?",
        "Smallest spacing", "mm", 30.85, .001,
        "Move the two centers toward each other.", [
          text("The farther center can move to 45.91 mm and the nearer one to 15.06 mm."),
          text("Their difference is 45.91 − 15.06 = 30.85 mm."),
        ], "The opposite extremes give 31.15 mm. The two limits bracket the nominal 31.00 mm symmetrically.",
        [[30.97, "Moving both to their low limits misses the smaller spacing obtained with the nearer center at its high limit."]]),
    ]
  },
  {
    week:"05", anchor:3, objective:"Relate a locating pair’s spacing to angular error and the resulting shift at a remote feature.",
    checks:[
      numerical("Two side locators set a rigid part’s yaw. The first is fixed and the second, 160 mm along the baseline, is offset 0.032 mm sideways. Using small-angle geometry, find the magnitude of the transverse error 400 mm from the fixed locator along this line.",
        "Transverse error", "mm", .08, .0001,
        "The line through the two locating points fixes the part’s direction.", [
          text("The small yaw angle is approximately 0.032/160 = 0.0002 rad."),
          text("The point 400 mm from the first locator shifts by approximately 400 × 0.0002 = 0.080 mm."),
        ], "The target is 2.5 locator spacings away. Its shift is 2.5 times the locator error.",
        [[.032, "That is the shift at the second locator. The target lies farther from the fixed one."]]),
      decide("A fixture controls yaw with two side contacts. The first remains fixed. A designer doubles the distance to the second while keeping its small sideways error unchanged. What happens to the angular error to first order?", [
          ["It stays the same.","The same error produces different slopes across different contact spacings."],
          ["It doubles.","A longer spacing increases the denominator in the slope estimate."],
          ["It halves.","The same transverse error is now spread over twice the baseline."],
        ], 2, "Think of the two contacts as defining a straight line.", [
          text("For a small offset e and spacing L, the angular error is approximately e/L radians."),
          text("Replacing L with 2L gives e/(2L). A target at a fixed reach also sees half the rotation-induced shift."),
        ], "In the limiting case of nearly coincident contacts the direction would be poorly determined."),
    ]
  },
  {
    week:"06", anchor:3, objective:"Convert a diameter difference into the available one-sided offset of parallel cylindrical features.",
    checks:[
      decide("A pin moves from contact on one side of a circular bore to contact on the opposite side, keeping its axis parallel to the bore. Its center travels 0.072 mm along a diameter. How far from the centered position can the axis move before first contact?", [
          ["0.036 mm","The measured motion covers two equal excursions from the center."],
          ["0.072 mm","That is the full excursion between opposite contacts."],
          ["0.144 mm","The observed side-to-side motion already equals the diametral clearance."],
        ], 0, "Place the centered position midway between the extreme positions.", [
          text("For rigid circular features the center of the pin can move within a disk of radius equal to the difference of radii."),
          text("A full sweep across that disk measures its diameter. Half of 0.072 mm gives 0.036 mm."),
        ], "A centered pin has equal surface gaps of 0.036 mm on opposite sides."),
      withWords(numerical("A rigid guide hole ranges from 16.040 to 16.070 mm in diameter. An ideal circular shaft ranges from 15.990 to 16.010 mm. With perfectly parallel axes and no other errors, find the smallest one-sided gap when centered, in micrometers.",
        "Minimum gap", "µm", 15, .01,
        "Choose the tightest diameter combination before converting to a radius.", [
          text("The smallest bore and largest shaft leave 16.040 − 16.010 = 0.030 mm across both sides."),
          text("Half the difference is 0.015 mm, or 15 µm, on each side."),
        ], "A 15 µm sideways move at this limiting size pair would close one gap exactly.",
        [[30, "This is the minimum diameter difference. There are two equal gaps across the section."]])),
    ]
  },
  {
    week:"07", anchor:3, objective:"Separate a candidate form-zone width from the best possible width and from full-surface evidence.",
    checks:[
      decide("An inspector encloses all measured points of a face between two parallel planes 12 µm apart. A sampled flatness limit is 10 µm. The orientation was chosen for convenience and has not been optimized. What follows about the best enclosure of these points?", [
          ["The sampled points definitely fail.","Another orientation may enclose the same points more tightly."],
          ["The current check alone is inconclusive.","One candidate provides an upper bound on the minimum required width."],
          ["The sampled points definitely pass.","A 12 µm enclosure does not exhibit any acceptable 10 µm enclosure."],
        ], 1, "Which direction does a candidate bound a minimum?", [
          text("A best pair of parallel planes is free to rotate for flatness. Its width cannot exceed the demonstrated 12 µm."),
          text("The optimum might be either side of 10 µm. Seek a narrower enclosure or a lower bound before deciding."),
        ], "A perfectly planar tilted face could have a wide height range in table coordinates and zero flatness error."),
      numerical("A chosen plane gives signed perpendicular residuals −7, +3, −2 and +11 µm at four sampled points. With orientation fixed but offset free, what is the minimum separation of parallel planes enclosing these samples?",
        "Separation", "µm", 18, .01,
        "Only the two extreme signed residuals determine the required separation.", [
          text("One boundary passes through the point at −7 µm. The opposite boundary must reach +11 µm."),
          text("The separation is 11 − (−7) = 18 µm. Shifting the reference changes neither difference nor width."),
        ], "A centered zone about +2 µm extends 9 µm in either direction. These samples alone cannot certify the entire surface.",
        [[11, "The largest absolute residual locates one extreme. The other extreme lies beyond the reference on the opposite side."]]),
    ]
  },
  {
    week:"08", anchor:2, objective:"Convert allowable positional variation at maximum material into a radial axis limit.",
    checks:[
      reported(numerical("An ideal round hole must be 14.000 to 14.080 mm in diameter. Its position specification allows a Ø0.060 mm zone at maximum material condition. Actual diameter is 14.050 mm. In a fixed datum frame, how far radially may its parallel axis miss the basic target?",
        "Maximum offset", "mm", .055, 0,
        "Find the smallest permitted hole before calculating extra diameter.", [
          text("The hole has 0.050 mm more diameter than at maximum material. Its permitted position-zone diameter is 0.060 + 0.050 = 0.110 mm."),
          text("The radius of this zone is 0.055 mm. This is the largest allowed axis offset."),
        ], "Actual hole diameter minus the available zone diameter equals 13.940 mm, the same boundary obtained at minimum hole size.",
        [[.11, "The available zone diameter is twice the allowed distance from the target axis."]]), 'length limit'),
      decide("A straight ideal hole is at its smallest permitted diameter. Its position allowance is Ø0.10 mm at maximum material condition in a fixed datum frame. The parallel axis misses its target by +0.04 mm in each of two perpendicular directions. Does it pass this position check?", [
          ["Yes, both components are below 0.05 mm.","That test would accept the corners of a square outside the circular zone."],
          ["Yes, an internal feature gains bonus at its smallest diameter.","The smallest hole contains the most material and has no size bonus."],
          ["No, the radial miss exceeds 0.05 mm.","The diagonal offset is approximately 0.0566 mm."],
        ], 2, "Compare the length of the offset vector with the zone radius.", [
          text("At the minimum hole size the only available diameter is 0.10 mm. Its radius is 0.05 mm."),
          text("The actual radial miss is √(0.04² + 0.04²) mm, requiring approximately Ø0.113 mm."),
        ], "A miss of 0.04 mm in just one direction would pass."),
    ]
  },
  {
    week:"09", anchor:4, objective:"Preserve symmetry and fixed pitch when a parametric sketch changes width.",
    checks:[
      decide("A plate grows only at its right edge. Two holes must remain centered as a pair across the plate, with their center spacing fixed. Which sketch rule maintains this requirement?", [
          ["Fix their midpoint to the plate midline and dimension their pitch.","The midpoint moves with plate width and the spacing remains fixed."],
          ["Dimension each center from its nearest edge by the same fixed distance.","The pitch then grows by the plate width change."],
          ["Fix the left hole from the left edge and dimension the pitch.","The pair would stay in place while the plate midline moves."],
        ], 0, "Write two relations for the horizontal coordinates, one for the midpoint and one for the difference.", [
          text("With width W and pitch p, the requirements are x₁ + x₂ = W and x₂ − x₁ = p."),
          text("The two coordinates are (W − p)/2 and (W + p)/2. Neither edge margin is fixed during a width change."),
        ], "Increasing width by 10 mm must shift both hole centers 5 mm to the right."),
      numerical("A sketch centers a pair of slots between x = 0 and the variable right edge. The center pitch remains 34 mm. Initially the right center is at x = 61 mm. If the width increases by 12 mm with the left edge fixed, where is the new left center?",
        "Left center", "mm", 33, .005,
        "Find the previous left center and the motion of the midpoint.", [
          text("The initial left center was 61 − 34 = 27 mm. Both centers share the same motion because pitch stays fixed."),
          text("The midpoint shifts 12/2 = 6 mm. Thus the new left center is at 33 mm."),
        ], "The new right center lies at 67 mm, so the pair centers on the new 100 mm width.",
        [[39, "Moving the pair the full 12 mm follows the right edge. The midline advances only half as far."]]),
    ]
  },
  {
    week:"10", anchor:3, objective:"Account for intersecting features when computing the net material removed.",
    checks:[
      numerical("A blank occupies 32,000 mm³. Two pockets, each measured against the uncut blank, remove 6400 and 5100 mm³. Their overlapping region inside the blank is 1300 mm³. What finished volume remains after both cuts?",
        "Remaining volume", "mm³", 21800, .5,
        "How much of the second pocket remains to be cut after the first operation?", [
          text("The second cut reaches only 5100 − 1300 = 3800 mm³ of new material."),
          text("Subtract 6400 and 3800 from 32,000 mm³. The final volume is 21,800 mm³."),
        ], "Cut the other pocket first. Removing 5100 then 5100 mm³ gives the same result.",
        [[20500, "Subtracting the full volume of each pocket counts the common material twice."]]),
      decide("A blind recess lies wholly inside the volume removed by a later through cut. Treat both cuts as exact material removal with no dependent features. What happens to the final solid if the recess is suppressed?", [
          ["The solid gains the entire recess volume.","The through cut still removes every point of that recess."],
          ["The solid loses the recess volume a second time.","Removing the same material twice cannot deepen a through cut."],
          ["The finished geometry stays the same.","The recess contributes no unique removed volume."],
        ], 2, "Ask whether any point disappears only because of the recess.", [
          text("The union of a region and a contained subset is the larger region."),
          text("The through cut alone therefore removes the same material as both cuts. This says nothing about process time."),
        ], "Extending the recess beyond the walls of the through cut would change the result."),
    ]
  },
  {
    week:"11", anchor:3, objective:"Check a swept clearance over the entire motion, including interior extrema.",
    checks:[
      numerical("A lever pivots at the origin. The center of a circular pad of radius 5 mm lies 60 mm from the pivot. Its arm swings from −60° to +60° measured from the positive x axis. A wall occupies x ≥ 68 mm. Find the smallest horizontal clearance over the full swing.",
        "Minimum clearance", "mm", 3, .001,
        "When does the center project farthest toward the wall?", [
          text("The pad’s outermost x coordinate is 60 cos θ + 5 mm. Its maximum occurs at 0° inside the swing."),
          text("The farthest point reaches x = 65 mm. The wall starts at 68 mm, leaving 3 mm."),
        ], "At either end of travel the clearance is 33 mm. An endpoint-only check would greatly overstate the minimum.",
        [[33, "This is the clearance at a stop. The pad passes closest to the wall between the stops."]]),
      decide("A circular pin slides in a straight line between two clear endpoints. A fixed circular boss lies off that line. All geometry is planar. Which extra position must be checked if it falls inside the stroke?", [
          ["The midpoint of the travel","The boss need not lie opposite the midpoint."],
          ["The perpendicular projection of the boss center onto the path of the pin center","The projection gives the shortest center distance on the line."],
          ["The first point where the two projected diameter intervals touch along the travel axis","Touching projections can occur far from the minimum center distance."],
        ], 1, "Separate the fixed cross-track distance from the varying along-track distance.", [
          text("The squared center distance is a fixed perpendicular offset squared plus the squared distance from the projected point."),
          text("The latter term is smallest at zero. Subtracting two fixed radii leaves the same minimizing position."),
        ], "If that projection lies outside the stroke, a travel endpoint is closest instead."),
    ]
  },
  {
    week:"12", anchor:3, objective:"Recheck a revised fit against the controlling release and the relevant mating part.",
    checks:[
      decide("A signed drawing revision narrows a slot. An older assembly still shows generous clearance. The drawing governs this release. What should the reviewer use to decide whether the current mating tab fits?", [
          ["Compare the released minimum slot with the applicable maximum tab.","The smallest permitted opening and largest permitted tab bound the least width clearance."],
          ["Take the earlier assembly gap as the release value.","The earlier assembly does not contain the revised slot limits."],
          ["Compare both revised nominal widths only.","Nominal clearance does not cover permitted size extremes."],
        ], 0, "Which records define the sizes that can reach production?", [
          text("Confirm the applicable part revisions and limiting sizes. A change to one side of a fit can invalidate a previous check."),
          text("For a straight aligned fit, subtract maximum tab width from minimum slot width. Compare the result with the required gap."),
        ], "A zero size margin leaves no allowance for an additional alignment error."),
      numerical("A released slot formerly measured 18.30 ± 0.05 mm. Its replacement is 18.22 ± 0.04 mm. The aligned mating tab still has a maximum width of 18.10 mm. How much has the guaranteed minimum total width clearance decreased?",
        "Decrease", "mm", .07, .0001,
        "Compare the two lower slot limits using the same largest tab.", [
          text("The old minimum clearance was 18.25 − 18.10 = 0.15 mm. The new minimum is 18.18 − 18.10 = 0.08 mm."),
          text("Subtract new from old to obtain a 0.07 mm decrease."),
        ], "The nominal width falls by 0.08 mm, offset by a 0.01 mm reduction in the lower tolerance allowance.",
        [[.08, "This is both the nominal width change and the new minimum gap. The requested value is the change in the minimum gap."]]),
    ]
  },
  {
    week:"13", anchor:3, objective:"Distinguish the uncertainty of a sample mean from scatter in individual readings or a shared bias.",
    checks:[
      numerical("A probe repeats the same dimension 25 times under stable conditions. The readings are independent with sample standard deviation 14 µm. Estimate the standard uncertainty of the mean from repeatability alone.",
        "Standard uncertainty", "µm", 2.8, .001,
        "Independent variances add before taking the square root.", [
          text("The mean divides the sum by 25. Its estimated variance is 25 × 14² / 25² = 7.84 µm²."),
          text("Taking the square root gives 2.8 µm. This component describes the average of repeated readings."),
        ], "At the same scatter, 100 independent readings would halve this contribution to 1.4 µm.",
        [[.56, "Dividing the standard deviation by the sample count ignores the increasing spread of the sum."]]),
      decide("Every reading in one inspection run shares the same unknown probe zero offset. Independent repeatability noise is also present. What improves if the team averages more readings at the same setting?", [
          ["Both uncertainty contributions fall with the square root of the count.","A common offset survives in every average."],
          ["Only the zero-offset contribution falls.","Repeating the observation supplies no independent zero reference."],
          ["Only the contribution from independent noise falls.","Independent fluctuations average down while the same offset remains."],
        ], 2, "Write each reading as true length plus a common offset plus a random deviation.", [
          text("Averaging n copies of the same offset returns that offset. Independent fluctuations of common variance contribute variance divided by n."),
          text("Extra repeats improve the random component. Investigating the offset requires separate calibration evidence."),
        ], "A constant +4 µm offset remains +4 µm even in the mean of a thousand readings."),
    ]
  },
  {
    week:"14", anchor:2, objective:"Combine the tightest radial clearance and possible axis offset before claiming a fit margin.",
    checks:[
      decide("A rigid parallel pin and bore pair has 0.10 mm minimum diametral clearance. Each axis can miss its target by 0.03 mm radially in any direction. The nominal targets coincide. Is positive wall clearance guaranteed by these limits?", [
          ["Yes, because 0.06 mm is less than 0.10 mm.","The 0.10 mm allowance is spread across both sides of the pin."],
          ["No, opposite axis offsets can exceed the radial allowance.","The worst center separation is 0.06 mm against 0.05 mm available."],
          ["Yes, because the two offsets cancel.","They cancel only when equal and directed the same way."],
        ], 1, "Place both axis errors on one line pointing in opposite directions.", [
          text("The centered one-sided gap is half the diametral clearance, or 0.05 mm."),
          text("A possible separation of 0.03 + 0.03 = 0.06 mm consumes that gap and adds 0.01 mm of overlap."),
        ], "With coincident axes this size pair clears. The calculation rejects a guarantee across all allowed combinations."),
      numerical("A fixture has a minimum circular bore of 9.180 mm and a maximum locating pin of 9.020 mm. Their straight parallel axes may be separated by up to 0.055 mm after assembly. With ideal rigid features and independent limits, what minimum one-sided surface gap remains?",
        "Remaining gap", "mm", .025, .0001,
        "Center the pin first, then move it toward one wall.", [
          text("The diameter difference is 0.160 mm. The centered radial gap is therefore 0.080 mm."),
          text("The adverse axis shift consumes 0.055 mm on one side. That leaves 0.025 mm."),
        ], "The opposite gap grows to 0.135 mm. The two gaps still sum to 0.160 mm.",
        [[.105, "Subtracting the shift from the full diameter difference gives too much room on one side."]]),
    ]
  },
] satisfies RecallPair[]
