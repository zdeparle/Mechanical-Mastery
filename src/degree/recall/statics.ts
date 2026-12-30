import figures01 from '../figures/returns/statics/01'
import figures02 from '../figures/returns/statics/02'
import figures03 from '../figures/returns/statics/03'
import figures04 from '../figures/returns/statics/04'
import figures05 from '../figures/returns/statics/05'
import figures06 from '../figures/returns/statics/06'
import figures07 from '../figures/returns/statics/07'
import figures08 from '../figures/returns/statics/08'
import figures09 from '../figures/returns/statics/09'
import figures11 from '../figures/returns/statics/11'
import figures12 from '../figures/returns/statics/12'
import figures13 from '../figures/returns/statics/13'
import figures14 from '../figures/returns/statics/14'
import {reported} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:3, objective:"Decide whether changing a force’s point of application preserves the line of action on a rigid body.",
    checks:[
      decide("A rigid casting carries a force in direction (2, −1, 2). Its magnitude and direction must stay fixed. Which shift of the application point in millimeters preserves every external moment without adding a couple?", [
          ["(4, −2, −4)","The last coordinate reverses the required ratio. The shift leaves the force line."],
          ["(−6, 3, −6)","This moves the application point backward along the same line of action."],
          ["(1, 2, 0)","This shift is perpendicular to the force and creates a nonzero moment change."],
        ], 1, "Which displacement has zero cross product with the force?", [
          text("The moment change is the displacement crossed with the force. It vanishes for any displacement parallel or antiparallel to that force."),
          text("The vector (−6, 3, −6) is −3 times the direction. Every external moment is therefore unchanged."),
        ], "The new point could still change local stresses. This equivalence concerns only the rigid-body result."),
      numerical("A taut straight cable pulls on a rigid frame at A = (45, 10, 56) mm toward B = (105, 70, 20) mm. Extend the force line beyond B to the plane x = 125 mm. What is the z coordinate of the intersection?",
        "Height coordinate", "mm", 8, 0.005,
        "Write the line as A plus a multiple of B − A. A point beyond B needs a multiple greater than one.", [
          text("The x coordinate increases by 60 mm through the cable segment. Reaching the plane takes a total change of 80 mm, so the line parameter is 4/3."),
          text("From A to B the height falls by 36 mm. At the plane it is 56 − 36 × 4/3 = 8 mm."),
        ],
        "From B to the plane, x increases by another 20 mm. At a slope of −36/60 this lowers z by 12 mm from the 20 mm height at B.",
        [[-48, "The signed change in z is measured from A. Restore the starting coordinate to report the height at the plane."]]),
    ]
  },
  {
    drawings:figures02,
    week:"02", anchor:2, objective:"Check whether a proposed equilibrium can be sustained by tension-only cables.",
    checks:[
      numerical("A weightless ring supports 312 N downward. A cord runs up to the right, rising 12 units for every 5 across. A horizontal tie runs left. An actuator pushes the ring 45 N to the left. With no other loads, find the tie tension at equilibrium.",
        "Tie tension", "N", 85, 0.05,
        "Balance vertically first. The actuator and the tie then share the balancing horizontal force.", [
          text("The inclined cord carries 312 N vertically and 312 × 5/12 = 130 N horizontally to the right."),
          text("The 45 N actuator already opposes part of this pull. The tie supplies 130 − 45 = 85 N to the left."),
        ],
        "The inclined tension is 338 N. Its horizontal component balances 45 + 85 N, and the tie can supply its share in tension.",
        [[130, "That is the entire horizontal component of the inclined cord. The actuator already supplies part of the opposing force."]]),
      decide("A weightless ring supports a downward load. Both of its only two supporting cables run upward and strictly to the right toward fixed anchors. Is static equilibrium possible at this position?", [
          ["Yes, if the steeper cable carries more tension.","Its rightward force remains positive for any positive tension."],
          ["Yes, if one cable becomes slack.","The other still pulls right while supporting the weight."],
          ["No, an additional leftward force is needed.","Every taut support contributes rightward force. The load contributes none."],
        ], 2, "Inspect horizontal components before solving for magnitudes.", [
          text("Supporting the load requires at least one positive tension. Each allowed positive tension has a positive horizontal component."),
          text("The horizontal sum therefore cannot vanish. A negative calculated tension would call for a push that a cable cannot supply."),
        ], "Moving an anchor to the left could allow cancellation. That would be a different geometry."),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:2, objective:"Transfer a force to another line with the compensating couple of the correct sign.",
    checks:[
      decide("A downward force acts to the right of a mounting bolt. Replace it by the same force applied at the bolt plus a couple. Viewed in the plane with up drawn upward, what sense must the couple have?", [
          ["Clockwise","The original downward force to the right turns the body clockwise about the bolt."],
          ["Counterclockwise","This would cancel the original turning effect rather than reproduce it."],
          ["No couple is required","The shift is sideways across force lines, so the lever arm changes."],
        ], 0, "Use the bolt as the moment center in both descriptions.", [
          text("The original moment is negative for a counterclockwise-positive convention. Moving the force to the bolt removes its arm."),
          text("The added couple must carry the entire original clockwise moment."),
        ], "If the displacement were vertical along the force line, no couple would be necessary."),
      numerical("Take x right and y up. A horizontal +x force of 420 N originally acts at y = +60 mm. A revised planar model applies it at y = −20 mm. What signed free couple must the model add to preserve external effects? Use counterclockwise positive.",
        "Added couple", "N·m", -33.6, .005,
        "Find the difference between the original moment and the moment of the relocated force.", [
          text("About the origin the original moment is −0.060 × 420 = −25.2 N·m. The new force alone gives +0.020 × 420 = +8.4 N·m."),
          text("The required couple is −25.2 − 8.4 = −33.6 N·m."),
        ], "Adding it back to +8.4 N·m restores the old moment. The resultant force remains unchanged.",
        [[33.6, "This is the change caused by relocating the force. The compensating couple must reverse that change."]]),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:4, objective:"Test one-sided support reactions against equilibrium when a load acts outside the span.",
    checks:[
      {...reported(numerical("A horizontal bench rests freely on pads at x = 0 and x = 1.2 m. The bench weighs 240 N acting at x = 0.50 m. A downward point load P is added at x = 1.50 m. The pads can push upward only. Find the largest P admitting static equilibrium, including a just-unloaded pad.",
        "Limiting load", "N", 560, 0,
        "About the right pad the bench weight and the added load create opposite moments.", [
          text("At the limit the left reaction reaches zero. The bench weight acts 0.70 m to the left of the right pad, while P acts 0.30 m to its right."),
          text("Moment balance gives P = 240 × 0.70/0.30 = 560 N. The right pad alone then carries 800 N."),
        ], "The combined load acts at x = 1.2 m. A larger P would move it beyond the right pad and demand a downward force at the left.",
        [[400, "This uses the weight’s distance from the left pad while taking moments about the right. Both lever arms must refer to the same point."]]),'specified limit'),limitFeedback:{"below": "The left pad still carries an upward reaction. Increase the load until the two opposing moments about the right pad balance.", "above": "The left pad would need to pull downward. Compare the moments at the right pad when the left reaction first reaches zero."}},
      decide("A horizontal plank rests on two unbonded, upward-only pads 0.80 m apart. Its 80 N weight acts midway between them. A 40 N·m counterclockwise couple is applied, with no other loading. Can the plank remain at rest on both pads?", [
          ["Yes, the reactions stay equal because the couple adds no force.", "The sum of the reactions stays fixed. Their difference must also account for the applied couple."],
          ["No, the right pad would have to pull downward.", "About the left pad the weight supplies too little clockwise moment, even with the right pad unloaded."],
          ["No, the left pad would have to pull downward.", "An upward left reaction produces the clockwise moment needed about the right pad. It must increase."],
        ], 1, "Compare the applied couple with the moment of the weight about the left pad.", [
          text("The weight supplies 80 × 0.40 = 32 N·m clockwise about the left pad. The applied couple leaves 8 N·m counterclockwise to balance."),
          text("This calls for 8/0.80 = 10 N downward at the right pad. Contact there can only push upward, so the two-pad state cannot persist."),
        ],
        "At an applied couple of exactly 32 N·m the right reaction first reaches zero and the left pad carries 80 N."),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:4, objective:"Project moments onto a free hinge axis to determine what the support cannot balance.",
    checks:[
      decide("An ideal spatial hinge permits rotation only about x and restrains the other rigid-body motions. The only applied load is a couple (8, −3, 2) N·m. Which addition makes equilibrium possible?", [
          ["A couple of (0, 3, −2) N·m","This cancels the transverse terms while leaving the free-axis couple unchanged."],
          ["A force applied on the hinge axis","A force through any point on that line has no moment component along it."],
          ["A couple of (−8, 0, 0) N·m","This cancels the x component and leaves only couples the hinge can react."],
        ], 2, "Which rotation is unrestricted by the support?", [
          text("The hinge supplies no axial couple. Projecting the moment balance onto x therefore leaves the applied +8 N·m to cancel."),
          text("An added −8 N·m about x restores that balance. The hinge can supply the remaining transverse couple components."),
        ], "A clamped support could supply all three couple components. The free hinge cannot."),
      numerical("An ideal hinge runs along the x axis. A force (40, 30, −50) N acts at (0.60, 0.20, 0.10) m on the hinged body. The hinge can react every component except torque about its own axis. What signed couple about positive x must an actuator apply for equilibrium? Use right-handed axes.",
        "Actuator couple", "N·m", 13, .005,
        "Only the perpendicular coordinates y and z enter the x component of moment.", [
          text("Project the force moment onto the free hinge axis.", String.raw`M_x=yF_z-zF_y=0.20(-50)-0.10(30)=-13\,\mathrm{N\,m}`),
          text("Equilibrium requires the actuator to supply +13 N·m about x, opposite the applied moment."),
        ], "Sliding the force point parallel to the hinge leaves this projected moment unchanged.",
        [[-13, "The force produces a negative axial moment. The actuator’s balancing couple must have the opposite sign."]]),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:3, objective:"Use both force and first moment to reconstruct a linearly varying distributed load.",
    checks:[
      numerical("A rail rests on simple supports 0.60 m apart. After tare, the left reaction is 90 N and the right reaction 150 N, both upward. The only applied load is a downward line load varying linearly over exactly that span. What is its intensity at the right end?",
        "Right-end intensity", "N/m", 700, .05,
        "Name the two endpoint intensities and use the measured right reaction to find a first moment.", [
          text("For end intensities a and b and span L, the total is L(a + b)/2. Its moment magnitude about the left is L²(a + 2b)/6. With L = 0.60 m, the measured force and moment give a + b = 800 and a + 2b = 1500 in N/m."),
          text("Subtracting gives b = 700 N/m and a = 100 N/m. A uniform average alone would miss the measured imbalance."),
        ], "A 60 N rectangle at 0.30 m plus a 180 N triangle at 0.40 m gives 90 N·m, exactly the moment of the right reaction.",
        [[400, "Dividing the total load by the span gives the average intensity. A uniform load of that intensity would produce equal reactions."]]),
      decide("A tray spans two simple end supports a known distance apart. A downward load varies linearly across this span. A clamp applies an unknown pure couple. Ignore tray weight and any other loading. You measure both vertical reactions. Which property of the distributed load is fixed by the readings?", [
          ["The average intensity, with the end-to-end gradient undetermined","The couple affects the moment balance but adds no vertical force."],
          ["Both endpoint intensities","The unknown couple can offset changes in the load’s first moment."],
          ["The gradient alone, with the total unknown","Vertical balance still gives the sum of the applied forces."],
        ], 0, "Count the independent information available from vertical and moment balance.", [
          text("The reaction sum fixes the total downward load. Dividing by span gives the mean intensity."),
          text("A uniform profile and a sloped profile can have that same mean. An unknown couple can compensate their different moments, so the slope is unresolved."),
        ], "Measuring the clamp couple would restore the second equation for the two endpoints."),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:2, objective:"Use transverse equilibrium at a truss joint to distinguish a zero-force member from a loaded one.",
    checks:[
      decide("Three ideal two-force bars meet at a pin. Two lie on the same straight line and a third is oblique to it. A nonzero external force at the pin acts exactly along the straight pair. No support reaction acts there. Which statement follows?", [
          ["The oblique bar must carry the applied force.","It would introduce a transverse component with no opposing force."],
          ["The oblique bar has zero axial force.","All other forces lie along the common line, leaving its transverse component unopposed."],
          ["The collinear bars carry equal magnitudes.","The external force changes their axial balance. Equality cannot be assumed."],
        ], 1, "Project every joint force perpendicular to the straight pair.", [
          text("The applied load and collinear bars each give zero in this projection."),
          text("The oblique bar has a nonzero transverse direction cosine. Its axial force must vanish to satisfy equilibrium."),
        ], "A transverse load at this same joint would invalidate the zero-force conclusion."),
      numerical("A planar pin joint connects two horizontal truss bars and a diagonal running 5 units left and 12 up. A 360 N downward load acts at the joint with no other external force. Find the diagonal’s signed axial force, tension positive.",
        "Diagonal force", "N", 390, .05,
        "Only the diagonal contributes a vertical component.", [
          text("An assumed tensile diagonal pulls up and left. Its upward component is 12/13 of the bar force."),
          text("Equilibrium requires (12/13)T = 360 N, hence T = +390 N in tension."),
        ], "Its horizontal component is 150 N left, which the horizontal bars together must balance.",
        [[360, "The diagonal must provide 360 N vertically. Its total axial force is larger because it is inclined."]]),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:4, objective:"Isolate the pin itself to distinguish a two-member hinge from a joint carrying several forces.",
    checks:[
      numerical("At a massless planar pin, link A exerts (+240, −80) N on the pin and link B exerts (−90, +160) N. Only one other link C acts. Find the signed horizontal force of the pin on C, with right positive.",
        "Horizontal force", "N", 150, .05,
        "Balance the pin first, then check which body the question asks about.", [
          text("The first two forces sum to (+150, +80) N. Link C must exert (−150, −80) N on the pin."),
          text("The pin exerts the opposite force on C. Its horizontal component is +150 N."),
        ], "The vertical component on C is +80 N. Together the components give a 170 N resultant.",
        [[-150, "This is the force of C on the pin. The requested force acts on C."]]),
      decide("Two frame members meet at a massless pin. A cable also pulls directly on this pin with nonzero tension. What is true of the forces the two members exert on the pin?", [
          ["They must be equal and opposite.","That would leave the cable pull unbalanced on the isolated pin."],
          ["Each must oppose half of the cable force.","Equal sharing requires extra geometry or symmetry."],
          ["Their vector sum must oppose the cable force.","The pin balances three forces, including the external cable pull."],
        ], 2, "Isolate just the pin and include every attached body.", [
          text("Let the member forces be A and B and the cable pull T. Equilibrium gives A + B + T = 0."),
          text("The member sum is −T. Individual member forces depend on the surrounding frame."),
        ], "Removing the cable would restore equal and opposite member forces at this otherwise unloaded pin."),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:2, objective:"Carry signed section resultants across a concentrated force and couple.",
    checks:[
      decide("At one beam station a bracket applies a clockwise couple with no point force. Positive internal moment acts counterclockwise on a retained left segment and positive shear acts downward there. Crossing to the right, what happens?", [
          ["Internal moment steps up and shear stays continuous.","The added clockwise action requires a larger counterclockwise section moment."],
          ["Internal moment steps down and shear stays continuous.","A downward step would balance a counterclockwise external couple."],
          ["Shear steps down while moment stays continuous.","This would describe a downward point force without an applied couple."],
        ], 0, "Compare two left segments cut just before and just after the bracket.", [
          text("Including the bracket adds no vertical force. The vertical balance and thus the one-sided shear remain unchanged."),
          text("Its clockwise couple is negative in the given convention. The internal moment must increase to preserve equilibrium."),
        ], "Shrinking the interval makes ordinary distributed-force contributions vanish. The couple still contributes its full value."),
      numerical("Just left of a beam attachment the signed shear is −1.2 kN. At the attachment the beam receives a 2.7 kN upward point force and a 0.4 kN·m counterclockwise couple. Positive shear acts downward on a retained left segment. Find the shear immediately to the right.",
        "Right-side shear", "kN", 1.5, .001,
        "Keep only terms that enter vertical force balance.", [
          text("The extra upward 2.7 kN must be offset by increasing the downward-positive cut shear by 2.7 kN."),
          text("Add the jump to the incoming value. The outgoing shear is −1.2 + 2.7 = +1.5 kN."),
        ], "The applied couple changes the moment jump. It cannot change the vertical force sum.",
        [[-3.9, "Subtracting 2.7 kN corresponds to a downward point load on the beam."]]),
    ]
  },
  {
    week:"10", anchor:2, objective:"Find the largest absolute bending moment by comparing interior candidates with endpoints.",
    checks:[
      {...numerical("On a 5 m beam interval with no concentrated actions, dM/dx = V. The shear in kN is 8 − 4x, with x measured in meters from the left. The left moment is −5 kN·m. Find the largest absolute moment on the interval.",
        "Largest magnitude", "kN·m", 15, 0,
        "Compare both endpoints with the station where moment stops rising.", [
          text("Shear vanishes at x = 2 m. The first triangular shear area adds 8 kN·m, so the largest signed moment is +3 kN·m."),
          text("At x = 5 m the shear is −12 kN. The second triangle subtracts 3 × 12/2 = 18 kN·m. The right moment is −15 kN·m."),
          text("The three candidate magnitudes are 5, 3 and 15 kN·m. The largest is 15 kN·m at the right end."),
        ],
        "Over the full span, mean shear is (8 − 12)/2 = −2 kN. Multiplying by 5 m reproduces the net moment change of −10 kN·m.",
        [[3, "This is the highest signed moment. A negative endpoint can have a larger absolute value."]]),context:"specified limit",
        limitFeedback:{
          below:"At least one section has a larger moment magnitude. Include both end stations after adding the signed shear areas.",
          above:"No section attains this magnitude. Compare the two end moments with the moment where shear changes sign. Keep the sign of the shear area.",
        }},
      decide("A beam segment has positive shear immediately before a downward point force and negative shear immediately after it. There is no applied couple or hinge there. With dM/dx = V on either side, what happens at the force?", [
          ["The moment must jump downward.","A point force jumps shear. A moment jump would require a concentrated couple."],
          ["The moment has a local maximum even if neither one-sided shear is zero.","The moment rises into the station and falls away from it while remaining continuous."],
          ["The moment must vanish.","The point force changes slope without imposing a zero-moment boundary."],
        ], 1, "Track the sign of the moment slope on either side.", [
          text("The point force supplies no finite moment over a vanishing interval, so the internal moment is continuous."),
          text("Positive left slope followed by negative right slope creates a corner at a local maximum. Smooth stationary-point tests miss it."),
        ], "Adding a constant to the entire moment curve preserves this local maximum while changing its value."),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:4, objective:"Compare the thresholds for frictional sliding and loss of contact at a base edge.",
    checks:[
      decide("A rigid crate on a level floor has centered weight W, half-width 0.30 m in the push direction and static friction coefficient 0.40. A horizontal force increases slowly at height 1.00 m. What occurs first?", [
          ["Sliding when the push reaches 0.40W","That threshold exceeds the available tipping moment at this height."],
          ["Simultaneous sliding and tipping","Equality would require the push height to be 0.75 m."],
          ["Tipping when the push reaches 0.30W","The normal resultant reaches the edge before friction is exhausted."],
        ], 2, "Find the edge moment limit and the friction limit independently.", [
          text("The tipping threshold balances the applied moment with the weight moment, giving F = 0.30W."),
          text("Sliding requires 0.40W. At the lower threshold static friction is sufficient, so tipping controls."),
        ], "Lowering the push toward the base increases the force needed to tip while leaving the sliding limit unchanged."),
      {...numerical("In side view a rigid cabinet stands 1.4 m tall on a 0.60 m base. Its 640 N weight acts 100 mm to the right of the base midpoint. The level floor has a static friction coefficient of 0.50. A horizontal push to the right increases slowly. At what height above the floor would sliding and tipping both be impending?",
        "Height", "m", 0.4, 0,
        "Locate the loaded edge and the weight line. Their horizontal separation sets the restoring moment.", [
          text("The weight acts 0.300 − 0.100 = 0.200 m from the right edge. Its restoring moment is 640 × 0.200 = 128 N·m."),
          text("The sliding threshold is 0.50 × 640 = 320 N. Simultaneous tipping requires 320h = 128 in N·m, giving h = 0.400 m."),
        ],
        "At a height of 0.50 m, tipping would require 128/0.50 = 256 N, less than the sliding threshold. Raising the push favors tipping.",
        [[0.6, "This treats the cabinet as centered. Its weight line has shifted toward the tipping edge, reducing the restoring moment."]]),context:"length limit",
        limitFeedback:{
          below:"At this height the limiting friction force cannot yet shift the normal force to the edge. Compare its moment with the restoring moment.",
          above:"A push this high would reach the tipping threshold before friction runs out. Equate the two thresholds for the same applied force.",
        }},
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:4, objective:"Use the belt friction inequality as a capacity bound and convert wrap angles to radians.",
    checks:[
      numerical("A flexible belt rests on a fixed drum through 120°. End tensions are 90 and 180 N. Neglect belt weight and bending stiffness. Estimate the uniform static friction coefficient at impending slip.",
        "Friction coefficient", "", 3*Math.log(2)/(2*Math.PI), .0005,
        "At the minimum required coefficient, the tension ratio just reaches the slip limit.", [
          text("The tension ratio is 2 and the wrap is 2π/3 rad. At the limiting ratio the belt obeys", String.raw`T_{\rm high}/T_{\rm low}=e^{\mu\theta}`),
          text("Solve for μ = ln 2/(2π/3) ≈ 0.331."),
        ], "Equilibrium requires μ ≥ ln 2/(2π/3). A rounded estimate below that boundary does not guarantee grip. Increasing wrap would lower the required coefficient.",
        [[Math.log(2)/120, "The angle in the exponential must be in radians. Using the degree count understates the required coefficient."]]),
      decide("A stationary belt on a fixed drum can support a maximum tight-to-slack tension ratio of 3 before slip. The slack side carries 80 N and the tight side carries 180 N. Which conclusion follows under the ideal flexible-belt model?", [
          ["The tensions must redistribute to 240 and 80 N.","The maximum ratio describes impending slip. Actual static friction can be smaller."],
          ["Static equilibrium is possible below the limiting ratio.","The required ratio is 2.25, within the available capacity."],
          ["The belt must slip because the tensions differ.","Static friction allows unequal end tensions without relative motion."],
        ], 1, "Compare the actual ratio with the upper bound.", [
          text("The maximum tight-side tension at 80 N slack tension is 3 × 80 = 240 N."),
          text("The applied 180 N is below this limit. The belt can balance without mobilizing the full available friction."),
        ], "Equal end tensions also meet the inequality and would require no tangential traction."),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:2, objective:"Transfer an area moment from the centroid using a perpendicular axis offset.",
    checks:[
      decide("Two parallel axes are 4 and 7 mm from a section’s centroid on the same side. Its area is A mm². What is the increase in second moment of area from the nearer to the farther axis, in mm⁴?", [
          ["9A","The squared separation rule needs a centroidal starting axis. The nearer one is already offset."],
          ["121A","Adding the two offsets does not give the change in their squared distances."],
          ["33A","Both moments contain the same centroidal contribution, leaving A times 49 − 16."],
        ], 2, "Write both moments relative to one common centroidal axis.", [
          text("For offset d, the moment is the centroidal value plus Ad²."),
          text("Subtracting cancels that central value. The increase is A(7² − 4²) = 33A in the stated units."),
        ], "The same 3 mm shift starting at the centroid would add just 9A. The starting location matters."),
      numerical("A solid rectangular web is 12 mm wide and 30 mm tall. Find its second moment of area about a horizontal line 5 mm below the bottom edge.",
        "Area moment", "mm⁴", 171000, .5,
        "Measure the axis offset from the web center.", [
          text("The centroidal area moment is 12 × 30³/12 = 27,000 mm⁴. The new axis is 15 + 5 = 20 mm from the centroid."),
          text("The shift adds (12 × 30) × 20² = 144,000 mm⁴, giving 171,000 mm⁴ in total."),
        ], "About the bottom edge alone the value is 108,000 mm⁴. Moving farther away increases it.",
        [[36000, "Using 5 mm as the offset ignores the distance from the centroid to the bottom edge."]]),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:1, objective:"Use compatible signed displacements to balance ideal mechanism work.",
    checks:[
      numerical("A frictionless linkage at rest has one degree of freedom. In a compatible virtual motion the input moves 5 mm right, a 600 N weight rises 2 mm and a 150 N counterweight drops 1 mm. No other forces do work. Find the horizontal input force, rightward positive.",
        "Input force", "N", 210, 0.05,
        "For each weight, decide whether its force and compatible motion point in the same direction.", [
          text("The rising weight contributes −600 × 2 = −1200 N·mm. The descending counterweight adds +150 N·mm."),
          text("Zero total virtual work requires 5F − 1200 + 150 = 0, using newtons and millimeters. The input is +210 N."),
        ],
        "Without the counterweight the input would be 240 N. Its downward motion helps lift the main weight, saving 30 N at the input.",
        [[270, "This treats both weights as opposing the motion. The descending counterweight does positive virtual work."]]),
      decide("A smooth fixed guide constrains a slider. A proposed virtual displacement is tangent to the guide, and its normal reaction is nonzero. How does the guide reaction enter a virtual-work balance?", [
          ["Its work is zero because the permitted motion is perpendicular to the reaction.","The dot product with the compatible displacement vanishes."],
          ["Its work is negative because a constraint resists motion.","A frictionless normal reaction does not oppose the allowed tangent displacement."],
          ["Its work equals force magnitude times travel.","That product assumes the force is aligned with the displacement."],
        ], 0, "Identify the component of reaction along the virtual motion.", [
          text("The slider can move tangentially. The ideal guide force acts only along the normal."),
          text("Their dot product vanishes even though the reaction can be large. The guide contributes no virtual work."),
        ], "A tangential friction force or an imposed guide movement would require a fresh work calculation."),
    ]
  },
] satisfies RecallPair[]
