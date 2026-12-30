import figures01 from '../figures/returns/graphics/01'
import figures02 from '../figures/returns/graphics/02'
import figures03 from '../figures/returns/graphics/03'
import figures04 from '../figures/returns/graphics/04'
import figures05 from '../figures/returns/graphics/05'
import figures06 from '../figures/returns/graphics/06'
import figures07 from '../figures/returns/graphics/07'
import figures08 from '../figures/returns/graphics/08'
import figures09 from '../figures/returns/graphics/09'
import figures11 from '../figures/returns/graphics/11'
import figures13 from '../figures/returns/graphics/13'
import figures14 from '../figures/returns/graphics/14'
import {reported} from '../discrete'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:3, objective:"Translate a functional displacement limit to the actual point of use.",
    checks:[
      numerical("A rigid horizontal instrument bar extends 160 mm left from its mount to a stylus. Under load the mount drops 0.070 mm and turns clockwise by 0.20 mrad in side view. Using first-order geometry, find the signed vertical shift of the stylus, downward positive.",
        "Stylus shift", "mm", 0.038, 0.0001,
        "Sketch a clockwise rotation about the mount. Does the left end move up or down relative to the mount?", [
          text("A clockwise turn raises the left end. The relative rise is approximately 160 × 0.00020 = 0.032 mm."),
          text("Subtract that rise from the common drop. The signed shift is 0.070 − 0.032 = +0.038 mm."),
        ],
        "With zero rotation the stylus would drop 0.070 mm. This tilt recovers less than half that amount.",
        [[0.102, "Adding both magnitudes would describe a stylus on the right. This stylus rises relative to its support."]]),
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
    drawings:figures02,
    week:"02", anchor:4, objective:"Recover a true distance from orthographic projections without counting a shared component twice.",
    checks:[
      decide("A rising straight edge measures 28 mm on a front drawing enlarged at 2:1. The top view gives identical depth coordinates for its endpoints. Both views are orthographic. Which conclusion follows about its true length?", [
          ["More than 14 mm because its rise shortens the projection.", "The rise is visible in the front view. Only a depth change could shorten that projection at model scale."],
          ["Exactly 28 mm because this view captures the entire edge.", "The projection retains length at model scale, but the drawing enlarges the projection."],
          ["Exactly 14 mm because the edge has no depth change.", "The edge is parallel to the front plane. Removing the twofold enlargement recovers its true length."],
        ], 2, "Remove the drawing enlargement. Which coordinate is missing from a front view?", [
          text("Undoing the scale gives a front projection of 28/2 = 14 mm on the part. That projection already includes the rise."),
          text("True length squared equals the squared front projection plus the squared depth change. The latter vanishes, so the true length is 14 mm."),
        ],
        "A depth difference of 1 mm with the same front drawing would make the length √197 mm, just over 14 mm."),
      numerical("On a full-scale orthographic front view a link spans 16 mm across and 12 mm up. On a half-scale top view it spans 8 mm across and 10.5 mm in depth on the sheet. What is its true end-to-end length?",
        "True length", "mm", 29, 0.005,
        "Restore only the reduced view. Which physical span appears on both sheets?", [
          text("In the top view the true spans are 16 and 21 mm. The 16 mm width agrees with the front view and enters the calculation once."),
          text("The front projection is √(16² + 12²) = 20 mm. Combining this with the 21 mm depth gives √(20² + 21²) = 29 mm."),
        ],
        "Subtracting the depth square from the true length square leaves 400 mm², the square of the front projection.",
        [[33.12099032335839, "Combining both restored projections in full counts the same width twice."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:2, objective:"Read a section from a common reference face to check whether recessed hardware protrudes.",
    checks:[
      numerical("In section, a screw head 6.6 mm tall sits on a 0.45 mm washer on a flat counterbore floor. The floor lies 7.4 mm below the bare top face. A 0.12 mm coating covers only that top face and leaves the seat bare. Assume full rigid seating. What is the signed height of the head above the finished face, positive for protrusion?",
        "Signed height", "mm", -0.47, 0.001,
        "Measure both top surfaces from the same bare face before comparing them.", [
          text("Use the bare face as zero. The washer and head bring the top of the screw to −7.40 + 0.45 + 6.60 = −0.35 mm."),
          text("The finished face is at +0.12 mm. The screw is recessed by 0.47 mm, so its signed height is −0.47 mm."),
        ],
        "The finished depth to the floor is 7.52 mm. The stack occupies 7.05 mm, leaving its top short of the face.",
        [[-0.35, "This measures from the original bare face. The coating moves the reference without lifting the screw."]]),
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
    drawings:figures04,
    week:"04", anchor:4, objective:"Compute a worst-case dimension from independent limits and recognize a shared reference error.",
    checks:[
      decide("Two holes are drilled 35 mm apart in one rigid fixture. A setup translation moves the entire fixture left or right by up to 0.08 mm. There is no rotation or other error. What is the greatest spacing error due to this shift alone?", [
          ["0.16 mm","That would require opposite shifts of the two hole centers."],
          ["Zero","The same translation appears in both coordinates and cancels in their difference."],
          ["0.08 mm","This bounds either coordinate relative to the plate edge. The spacing is a difference."],
        ], 1, "Write the two final positions using a single signed shift.", [
          text("The final centers are x₁ + e and x₂ + e with one common e."),
          text("Subtracting gives x₂ − x₁, the original 35 mm. Individual edge distances can still change."),
        ], "A shift from −0.08 to +0.08 mm moves both centers by 0.16 mm without changing their separation."),
      {...numerical("Two parallel slot centerlines are dimensioned from the same datum at 15.00 ± 0.06 mm and 46.00 ± 0.09 mm. Their actual positions may vary independently within these bands. What is the smallest possible center spacing?",
        "Smallest spacing", "mm", 30.85, 0,
        "Move the two centers toward each other.", [
          text("The farther center can move to 45.91 mm and the nearer one to 15.06 mm."),
          text("Their difference is 45.91 − 15.06 = 30.85 mm."),
        ],
        "The opposite extremes give 31.15 mm. The two limits bracket the nominal 31.00 mm symmetrically.",
        [[30.97, "Moving both to their low limits misses the smaller spacing obtained with the nearer center at its high limit."]]),context:"length limit",
        limitFeedback:{
          below:"The centerlines cannot approach any closer than the two facing interval endpoints permit. Recheck the signs of their independent offsets.",
          above:"Move the lower coordinate up and the upper coordinate down. This proposal leaves room for the two slots to approach more closely.",
        }},
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:3, objective:"Relate a locating pair’s spacing to angular error and the resulting shift at a remote feature.",
    checks:[
      numerical("Two side locators define a rigid fence. The first at x = 0 stays fixed. The second at x = 200 mm is offset 0.044 mm sideways. Under small-angle geometry, what is the magnitude of the difference in sideways shifts at x = +340 mm and x = −110 mm on that fence?",
        "Difference in shifts", "mm", 0.099, 0.0001,
        "The two targets are on opposite sides of the fixed locator. Give their shifts signs before taking the difference.", [
          text("The realized slope is 0.044/200 = 0.00022. The target shifts are +0.0748 and −0.0242 mm if the offset is positive."),
          text("Subtract the signed shifts before taking the magnitude. They differ by 0.099 mm."),
        ],
        "Their spacing is 450 mm, or 2.25 times the locator pitch. Multiplying the original sideways error by 2.25 agrees.",
        [[0.0506, "Subtracting magnitudes puts both targets on the same side of the stationary contact."]]),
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
    drawings:figures06,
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
      {...withWords(numerical("A rigid guide hole ranges from 16.040 to 16.070 mm in diameter. An ideal circular shaft ranges from 15.990 to 16.010 mm. With independent size limits, perfectly parallel axes and no other errors, find the smallest one-sided gap when centered, in micrometers.",
        "Minimum gap", "μm", 15, 0,
        "Choose the tightest diameter combination before converting to a radius.", [
          text("The smallest bore and largest shaft leave 16.040 − 16.010 = 0.030 mm across both sides."),
          text("Half the difference is 0.015 mm, or 15 μm, on each side."),
        ],
        "A 15 µm sideways move at this limiting size pair would close one gap exactly.",
        [[30, "This is the minimum diameter difference. There are two equal gaps across the section."]])),context:"length limit",
        limitFeedback:{
          below:"Even the largest shaft in the smallest bore leaves more than this centered gap. Divide the diameter difference across two opposite sides.",
          above:"The smallest bore and largest shaft together leave less space than this. Compare diameters at the tightest permissible fit before taking half.",
        }},
    ]
  },
  {
    drawings:figures07,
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
      {...numerical("Two scans use parallel reference planes with the same positive normal. Relative to plane A the first sample gives −7 and +3 μm. Relative to plane B the second gives −2 and +11 μm. B is displaced +5 μm from A along that normal. Treat the samples as exact. With orientation fixed, what minimum plane separation encloses all four points?",
        "Sampled width", "μm", 23, 0,
        "Express every point in a single coordinate using the stated positive normal.", [
          text("Relative to A, the second sample is at 5 − 2 = +3 and 5 + 11 = +16 μm."),
          text("Move the parallel planes to the lowest and highest readings. They must be separated by 16 − (−7) = 23 μm."),
        ],
        "Relative to B the four readings are −12, −2, −2 and +11 μm. The same width encloses them. This result applies only to these samples and orientation.",
        [[18, "This combines values measured from different zeros. Shift the second scan into the frame of the first."]]),context:"length limit",
        limitFeedback:{
          below:"On a common reference the low point of the first scan and high point of the second lie farther apart than this.",
          above:"The two boundary planes may pass exactly through the extreme points. Recheck the translation of the second scan before using its highest reading.",
        }},
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:2, objective:"Convert allowable positional variation at maximum material into a radial axis limit.",
    checks:[
      {...reported(numerical("An ideal round hole must be 14.000 to 14.080 mm in diameter. Its position specification allows a Ø0.060 mm zone at maximum material condition. Actual diameter is 14.050 mm. In a fixed datum frame, how far radially may its parallel axis miss the basic target?",
        "Maximum offset", "mm", .055, 0,
        "Find the smallest permitted hole before calculating extra diameter.", [
          text("The hole has 0.050 mm more diameter than at maximum material. Its permitted position-zone diameter is 0.060 + 0.050 = 0.110 mm."),
          text("The radius of this zone is 0.055 mm. This is the largest allowed axis offset."),
        ], "Actual hole diameter minus the available zone diameter equals 13.940 mm, the same boundary obtained at minimum hole size.",
        [[.11, "The available zone diameter is twice the allowed distance from the target axis."]]), 'length limit'),limitFeedback:{"below": "The axis can move farther within the position zone. Check how much larger the actual hole is than the smallest permitted one.", "above": "This offset puts the axis outside its zone. Compare twice the proposed radial offset with the available position-zone diameter."}},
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
    drawings:figures09,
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
      numerical("A blank holds 32 000 mm³ of material. Two modeled cuts would remove 6400 and 5100 mm³ if each acted alone. Applying both leaves 22 200 mm³. No other features change. How much of the original material lies inside both proposed cuts?",
        "Common volume", "mm³", 1700, 0.5,
        "Compare the volume actually removed with the sum of the two individual cuts.", [
          text("The finished volume implies 32 000 − 22 200 = 9800 mm³ removed."),
          text("Summing the separate cuts gives 11 500 mm³. This counts the common region twice. Subtract the actual removal to obtain 1700 mm³ of overlap."),
        ],
        "Perform the 6400 mm³ cut first. Only 3400 mm³ remains to be removed by the other cut, giving the stated finished volume.",
        [[9800, "This is the union of the two removed regions. Count only what both cuts would remove."]]),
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
    drawings:figures11,
    week:"11", anchor:3, objective:"Check a swept clearance over the entire motion, including interior extrema.",
    checks:[
      {...numerical("A round pad of radius 4 mm has its center 42 mm from a pivot. In plan the arm angle runs from −90° to +90° measured counterclockwise from +x. A straight wall extends across the entire sweep. From the pivot the perpendicular to the wall runs 53 mm at +30°. Find the minimum gap from pad to wall during travel.",
        "Minimum gap", "mm", 7, 0,
        "Project the arm on the line perpendicular to the wall. Is full reach along that line possible?", [
          text("At arm angle θ the center advances toward the wall by the projection of the 42 mm arm. The disk adds 4 mm along any normal.", String.raw`g(\theta)=[53-42\cos(\theta-30^\circ)-4]\,\mathrm{mm}`),
          text("The arm passes through +30°, where the projected reach is the full 42 mm. The smallest gap is 53 − 42 − 4 = 7 mm."),
        ],
        "At the +90° stop the angle to the normal is 60°, so the gap is 28 mm. The pad gets much closer between the stops.",
        [[28, "That gap belongs to the nearer travel stop. The arm reaches a larger projection on the wall normal before the stop."]]),context:"length limit",
        limitFeedback:{
          below:"Even with the arm pointing directly toward the wall, its reach plus the pad radius leaves a wider gap. Check the perpendicular reference distance.",
          above:"The arm can point directly along the wall normal during the sweep. Check that interior position before relying on either stop.",
        }},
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
      {...numerical("The old release pairs a slot 18.30 ± 0.05 mm wide with a tab at most 18.10 mm wide. The replacement pairs an 18.22 ± 0.04 mm slot with a tab at most 18.09 mm wide. Assume ideal alignment and independent size limits within each release. By how much does the guaranteed minimum total width clearance decrease?",
        "Loss of clearance", "mm", 0.06, 0,
        "Match the slot to the tab from its own release before comparing clearances.", [
          text("For each release the tightest fit uses the narrowest slot and the widest tab. The old gap is 18.25 − 18.10 = 0.15 mm."),
          text("The new gap is 18.18 − 18.09 = 0.09 mm. The guaranteed clearance decreases by 0.06 mm."),
        ],
        "In micrometers the minimum slot width decreases by 70 and the maximum tab width decreases by 10. Their difference gives the same loss.",
        [[0.07, "This counts only the change in the narrowest slot. The widest allowed tab has also changed."]]),context:"length limit",
        limitFeedback:{
          below:"Pair each slot at its low limit with the widest tab from that same release. The guaranteed clearance fell by more than this value.",
          above:"The revised tab is also narrower. Include that change before attributing the entire slot reduction to lost clearance.",
        }},
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:3, objective:"Distinguish the uncertainty of a sample mean from scatter in individual readings or a shared bias.",
    checks:[
      numerical("An inspector reports a step height as the difference of two sample means. On the first face 16 readings have sample standard deviation 12 μm. On the second, 25 readings have sample standard deviation 5 μm. Each face is stable and all readings are independent. Estimate the standard uncertainty of the reported height from repeatability alone.",
        "Standard uncertainty", "µm", 3.1622776601683795, 0.001,
        "First reduce the scatter of each face to the uncertainty of its own mean. How do independent variances combine under subtraction?", [
          text("The first mean contributes 12/√16 = 3 μm. The second contributes 5/√25 = 1 μm."),
          text("The sign of the second sensitivity is negative, but its square is positive. The standard uncertainty is √(3² + 1²) μm ≈ 3.162 μm."),
        ],
        "The result exceeds the larger contribution of 3 μm yet remains below their arithmetic sum of 4 μm.",
        [[2, "The heights subtract, but the variance of either independent error contributes positively."]]),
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
    drawings:figures14,
    week:"14", anchor:2, objective:"Combine the tightest radial clearance and possible axis offset before claiming a fit margin.",
    checks:[
      decide("An ideal rigid round pin and bore with parallel axes have a minimum diametral clearance of 0.10 mm. Independently of size and of each other, their axes can each miss the same target by up to 0.03 mm radially in any direction. Do these limits guarantee positive wall clearance?", [
          ["Yes, because 0.06 mm is less than 0.10 mm.","The 0.10 mm allowance is spread across both sides of the pin."],
          ["No, opposite axis offsets can exceed the radial allowance.","The worst center separation is 0.06 mm against 0.05 mm available."],
          ["Yes, because the two offsets cancel.","They cancel only when equal and directed the same way."],
        ], 1, "Place both axis errors on one line pointing in opposite directions.", [
          text("The centered one-sided gap is half the diametral clearance, or 0.05 mm."),
          text("A possible separation of 0.03 + 0.03 = 0.06 mm consumes that gap and adds 0.01 mm of overlap."),
        ], "With coincident axes this size pair clears. The calculation rejects a guarantee across all allowed combinations."),
      {...numerical("A round bore has minimum diameter 9.180 mm and a parallel pin maximum diameter 9.020 mm. Their common target shifts right 0.012 mm. Relative to that target, the bore and pin axes may shift horizontally by up to 0.017 and 0.021 mm respectively in either direction. Assume ideal rigid cylinders and independent limits. What minimum one-sided surface gap is guaranteed?",
        "Minimum gap", "mm", 0.042, 0,
        "Use a coordinate system moving with the shared target. How far apart can the two axes get there?", [
          text("The centered radial gap is at least (9.180 − 9.020)/2 = 0.080 mm. The shared shift cancels in the center difference."),
          text("The axes can separate by 0.017 + 0.021 = 0.038 mm when they shift in opposite directions. The least gap is 0.080 − 0.038 = 0.042 mm."),
        ],
        "In micrometers the bore could be at 12 − 17 = −5 and the pin at 12 + 21 = 33. The gap on the other side grows to 118 μm. The two gaps sum to the 160 μm diameter difference.",
        [[0.03, "The shared shift has been charged against clearance. Subtract the two axis coordinates to see which terms survive."]]),context:"length limit",
        limitFeedback:{
          below:"A translation common to the two axes moves neither closer to the other. Compare the largest relative offset with the least centered radial gap.",
          above:"The two individual offsets can point in opposite directions. Apply their full separation at the tightest permitted size pair.",
        }},
    ]
  },
] satisfies RecallPair[]
