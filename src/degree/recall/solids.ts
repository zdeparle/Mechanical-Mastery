import {withWords} from '../unitWords'
import {reported} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:2, objective:"Infer average shear stress from the load crossing each physical shear plane.",
    checks:[
      numerical("A symmetric fork joint transmits 12 kN through one 8 mm circular pin in two equal shear planes. Ignore bending and local contact concentrations. What is the nominal average shear stress on either plane?",
        "Average shear stress", "MPa", 375/Math.PI, .05,
        "Cut the pin where one outer lug meets the center tongue.", [
          text("Each outer lug carries 6000 N. A transverse section has area π × 8²/4 = 16π mm²."),
          text("The nominal shear stress is 6000/(16π) ≈ 119.37 N/mm², or 119.37 MPa."),
        ], "Twice the area times this stress recovers the 12 kN joint load. The check does not predict peak stress.",
        [[750/Math.PI, "Using all 12 kN on one plane models single shear. The two specified cuts share the load."]]),
      decide("A single pin carries the same transverse force in two redesigns. Design A has one shear plane and diameter d. Design B has two equally loaded shear planes and diameter d/2. Under uniform average shear, how does B compare with A?", [
          ["Its nominal stress is twice as large.","Each plane has a quarter of the previous area. Two planes recover only half of it."],
          ["Its nominal stress is half as large.","That would require retaining the original pin diameter in both planes."],
          ["Its nominal stress is unchanged.","Halving a diameter quarters the area instead of halving it."],
        ], 0, "Compare the total resisting area in both joints.", [
          text("The initial area is πd²/4. The two smaller planes together give 2π(d/2)²/4."),
          text("The resisting area falls by half. Equal force therefore produces twice the average shear stress."),
        ], "Keeping stress fixed would require the two-plane diameter to be d/√2."),
    ]
  },
  {
    week:"02", anchor:2, objective:"Infer lateral distortion from an axial test only when the stress state allows it.",
    checks:[
      decide("A metal specimen extends under axial tension, but a rigid sleeve completely prevents transverse contraction. Can a lateral strain of zero establish that the material’s Poisson ratio is zero?", [
          ["Yes, the strain ratio is zero for any load path.","A strain ratio from a multiaxial test depends on the constraints."],
          ["No, the sleeve can sustain transverse reactions.","The strain ratio used to infer Poisson’s ratio requires uniaxial stress with free sides."],
          ["Yes, provided the axial response is elastic.","Elastic behavior alone does not remove the side reactions."],
        ], 1, "Which stress components can the sleeve supply?", [
          text("The familiar negative transverse-to-axial strain ratio measures Poisson’s ratio in a uniaxial stress test."),
          text("Here a constraint enforces zero transverse strain. The resulting transverse stresses can suppress contraction even for a positive Poisson ratio."),
        ], "Removing the sleeve and repeating a small elastic test with free sides would expose the lateral response."),
      withWords(numerical("An isotropic round coupon under small uniaxial compression has axial strain −0.0012 and Poisson ratio 0.30. The unloaded diameter is 25 mm and the sides are free. What is the signed diameter change in micrometers? Take growth as positive.",
        "Diameter change", "µm", 9, .005,
        "Use the negative ratio of lateral strain to axial strain.", [
          text("The transverse strain is −0.30(−0.0012) = +0.00036. Compression makes the coupon wider here."),
          text("Multiply by 25 mm to get +0.009 mm, or +9 µm."),
        ], "The fractional diameter change is smaller in magnitude than the axial strain by a factor of 0.30.",
        [[-9, "The diameter grows under this compression. The definition of Poisson ratio includes a minus sign."]])),
    ]
  },
  {
    week:"03", anchor:4, objective:"Calculate restraint force only after subtracting the thermal expansion allowed by a gap.",
    checks:[
      numerical("A straight rod fixed at one end would expand 0.42 mm if heated freely. A rigid stop is 0.18 mm beyond its initially unloaded free end. Axial stiffness is 75 kN/mm. With elastic response, no buckling and no other loads, find the final signed axial force, tension positive.",
        "Axial force", "kN", -18, .01,
        "Which part of the free expansion can occur before the stop engages?", [
          text("The stop allows +0.18 mm total extension. Thermal extension alone would be +0.42 mm, so elastic deformation is −0.24 mm."),
          text("Multiply by 75 kN/mm to get −18 kN, a compression."),
        ], "The thermal and elastic contributions add to +0.18 mm, exactly closing the gap.",
        [[-31.5, "This uses complete restraint from the start. The initial gap relieves part of the thermal load."]]),
      decide("A bar fixed at its left end touches an unbonded stop at its right end at zero initial stress. It cools uniformly and has positive thermal expansion coefficient. No preload or other restraint acts. What follows?", [
          ["A tensile force develops to prevent shrinkage.","The right stop can push but cannot pull the contracting end."],
          ["Compression increases as the bar cools.","Cooling shortens the bar and moves its end away from the stop."],
          ["The bar shortens freely and a gap opens.","Cooling needs a tensile restraint to prevent shortening. The unbonded stop cannot supply one."],
        ], 2, "Which sign of contact force is possible at the right end?", [
          text("Free thermal strain is negative. Maintaining the original length would require equal positive elastic strain."),
          text("The stop cannot produce that tensile force. Contact opens and the bar can shorten without axial stress."),
        ], "A bonded right anchor could develop tension under the same cooling."),
    ]
  },
  {
    week:"04", anchor:1, objective:"Use displacement compatibility and a free-length mismatch to distribute a common load.",
    checks:[
      decide("Two elastic ties suspend a rigid plate kept horizontal by a guide carrying no vertical force. Both upper ends are fixed. The first tie is taut at zero load and the second initially has 0.5 mm of slack. The plate settles by 0.3 mm under a downward load. How is the load shared?", [
          ["The first tie carries the entire load.","The drop is smaller than the second tie’s initial slack."],
          ["The ties share in proportion to stiffness.","That rule needs both ties engaged and equal elastic elongations."],
          ["The second tie carries a compressive share.","A slack tie cannot push the plate."],
        ], 0, "Check engagement before applying either stiffness law.", [
          text("The first tie elongates 0.3 mm. The second still has 0.2 mm of slack."),
          text("Only the first tie can exert a vertical force. Its tension balances the full applied load."),
        ], "At exactly 0.5 mm of settlement the second tie just becomes taut and still carries zero tension."),
      numerical("A rigid platen translates without rotation under a centered 32 kN load. Stack A contacts immediately and has stiffness 50 kN/mm. Stack B has a 0.20 mm initial gap and stiffness 30 kN/mm. Both sit on fixed bases. A guide can carry any needed couple but no axial force. Find the final force in B.",
        "Compression magnitude", "kN", 8.25, .005,
        "Compare the load with the force needed to close the gap.", [
          text("A alone carries 50 × 0.20 = 10 kN at engagement. The remaining 22 kN compresses both stacks by 22/80 = 0.275 mm more."),
          text("B carries 30 × 0.275 = 8.25 kN. The first 0.20 mm of motion never compressed B."),
        ], "A carries 50 × 0.475 = 23.75 kN. Together the stacks support 32 kN.",
        [[12, "Proportional sharing from zero load overlooks the initial gap. Only the last 22 kN is shared."]]),
    ]
  },
  {
    week:"05", anchor:4, objective:"Combine signed twists of shaft segments without assuming zero net twist means zero internal stress.",
    checks:[
      numerical("Two uniform circular shaft segments meet at a rigid coupling. From left to right their internal torques are +60 and −72 N·m, where a positive torque produces increasing rotation to the right. The lengths are 0.30 and 0.40 m and the respective torsional rigidities GJ are 900 and 1600 N·m². In linear elastic torsion, find the signed rotation of the right end relative to the left.",
        "Relative rotation", "mrad", 2, .005,
        "Use each segment’s own rigidity. Express both twists about the same positive axis.", [
          text("The junction rotates 60 × 0.30/900 = +0.020 rad relative to the left end."),
          text("From the junction to the right end the added twist is −72 × 0.40/1600 = −0.018 rad. The end-to-end rotation is +0.002 rad, or +2 mrad."),
        ], "The junction turns through +20 mrad. The second segment undoes 90% of that rotation, leaving a small positive angle.",
        [[38, "The segments twist in opposite directions. Adding magnitudes counts both rotations as positive."]]),
      decide("Two uniform solid shaft segments of equal length, diameter and material carry equal and opposite nonzero internal torques. A torque is applied at their junction. Which statement describes small elastic torsion?", [
          ["Both segments are unstressed because the end rotations agree.","The end condition constrains a sum. Both internal torques remain nonzero."],
          ["End-to-end twist is zero but both segments store energy.","Opposite twists cancel. Each elastic energy depends on torque squared."],
          ["The end-to-end twist is twice either twist magnitude.","That would require internal torques of equal sign."],
        ], 1, "Compare the torque dependence of angle and strain energy.", [
          text("With equal lengths and rigidities, the two values of TL/(GJ) have equal magnitude and opposite signs."),
          text("The two energies T²L/(2GJ) are both positive. Zero relative rotation between ends does not remove these local strains."),
        ], "A marker at the junction rotates relative to either end even when the end markers agree."),
    ]
  },
  {
    week:"06", anchor:2, objective:"Locate the elastic neutral axis of a bonded composite section from axial-force balance.",
    checks:[
      decide("A rectangular section has equal-thickness upper and lower layers bonded without slip. The upper layer has a larger elastic modulus. Under pure bending with zero axial resultant and plane sections, where is the neutral axis?", [
          ["At the interface because the areas are equal.","The stiffer layer carries greater stress at equal strain. Area alone does not balance force."],
          ["Toward the lower layer because it deforms more easily.","That shift would give the stiffer upper layer an even larger strain arm."],
          ["Toward the stiffer upper layer.","Its larger stiffness weights its centroid more heavily in the axial balance."],
        ], 2, "For one common curvature, which layer produces more stress at a given distance?", [
          text("The zero-force condition places the neutral axis at the centroid weighted by modulus times area."),
          text("With equal areas the larger modulus pulls the weighted mean above the interface. That reduces the average strain arm of the upper layer."),
        ], "Equal moduli would return the neutral axis to the geometric center."),
      numerical("A perfectly bonded beam in elastic pure bending has two materials. Measured from its base, their centroids are at 4 and 14 mm. Their areas are 300 and 100 mm² and moduli are 70 and 210 GPa, respectively. Assume plane sections and zero axial force. Find the neutral-axis height.",
        "Height", "mm", 9, .001,
        "Compare each area multiplied by its own elastic modulus.", [
          text("The axial weights are 70 × 300 and 210 × 100 in common units. They are equal."),
          text("The neutral axis is halfway between the material centroids, at (4 + 14)/2 = 9 mm."),
        ], "The two centroid arms are ±5 mm. Equal axial weights times these signed arms cancel.",
        [[6.5, "This is the area centroid. The smaller area has three times the elastic modulus and carries equal axial weight."]]),
    ]
  },
  {
    week:"07", anchor:3, objective:"Translate a distributed interface shear flow into the load carried by one connector.",
    checks:[
      numerical("A built-up beam requires 180 N/mm of longitudinal shear transfer across one joint. Two rows of identical connectors share that flow equally. Both rows have a 25 mm pitch. Assume uniform flow and equal sharing. Find the force per connector.",
        "Connector force", "N", 2250, .5,
        "How many connectors transfer the load in one pitch of this joint?", [
          text("The entire interface transfers 180 × 25 = 4500 N in each pitch."),
          text("One connector in each row shares the total, giving 4500/2 = 2250 N per connector."),
        ], "Over 100 mm, four complete pitches contain eight connector shares. Their total is 18 kN.",
        [[4500, "This is the transfer required across the entire joint per pitch. Two connectors share it."]]),
      decide("A uniformly loaded connector row is redesigned with half the pitch. The required interface shear flow stays constant and each fastener’s tributary length equals its pitch. What happens to load per connector?", [
          ["It halves while total transfer per length stays fixed.","Each connector now serves half the length and twice as many act per unit length."],
          ["It stays fixed because the flow is unchanged.","The flow is force per unit length. The length served by each connector has changed."],
          ["It doubles because there are twice as many connectors.","More connectors divide the same transfer over a given length."],
        ], 0, "Multiply force per length by the length served by one connector.", [
          text("A joint carrying constant flow q needs transfer qp over pitch p."),
          text("At pitch p/2 the transfer per connector is qp/2. The density of connectors doubles."),
        ], "Multiplying connector count per meter by force per connector still gives the specified flow."),
    ]
  },
  {
    week:"08", anchor:1, objective:"Accumulate signed curvature to find the change in slope and separate it from absolute displacement.",
    checks:[
      decide("A slender elastic beam has equal lengths of constant curvature +κ and −κ in succession, with κ positive. The first end is horizontal. Under small slopes with upward displacement v and v″ equal to curvature, what holds at the other end?", [
          ["It is horizontal at the original height.","The slope remains positive between the ends, accumulating a height change."],
          ["It is horizontal and above the original height.","Net curvature area is zero, while the slope has positive area."],
          ["It has a positive final slope and zero height change.","The second part removes the slope gained on the first part."],
        ], 1, "Integrate once to get slope and then inspect its sign along the beam.", [
          text("The first interval raises slope from zero to κL for segment length L. The second lowers it back to zero."),
          text("The slope record is a positive triangle of area κL². Thus the final height is greater although the final slope vanishes."),
        ], "Replacing each curvature by its negative would reverse the height change without altering the zero end slope."),
      numerical("A beam interval is 0.8 m long with constant flexural rigidity EI = 50 kN·m². Bending moment rises linearly from −1 to +3 kN·m. With positive curvature M/EI, find the signed change of slope from left to right in milliradians.",
        "Slope change", "mrad", 16, .01,
        "Use the signed integral of the moment diagram.", [
          text("A linear variation has mean moment (−1 + 3)/2 = +1 kN·m. Integrating gives +0.8 kN·m²."),
          text("Divide by 50 kN·m² to get 0.016 rad = +16 mrad."),
        ], "The negative triangular portion is smaller than the positive portion, so the net slope change is positive.",
        [[48, "Using the right-end moment throughout overstates the integral. The left end even has the opposite sign."]]),
    ]
  },
  {
    week:"09", anchor:4, objective:"Enforce displacement compatibility with a flexible support using the released structure’s compliance.",
    checks:[
      numerical("A beam’s support point would move down 3.0 mm if its vertical spring were removed. The released beam moves 0.40 mm per kN applied upward there. The initially unstressed support spring has stiffness 5 kN/mm and touches the beam from the start. Find the upward reaction magnitude in the linear elastic model.",
        "Reaction", "kN", 5, .005,
        "The spring can deflect under the very force that corrects the beam’s displacement.", [
          text("For reaction R in kN, the beam moves down 3.0 − 0.40R mm. The spring compresses R/5 mm."),
          text("Set these movements equal. Thus 3.0 = 0.60R and R = 5.0 kN."),
        ], "The beam point moves 1.0 mm down and the spring compresses 1.0 mm. Their interface remains closed.",
        [[7.5, "This forces zero beam movement, as a perfectly rigid prop would. The spring here compresses."]]),
      decide("A downward load deflects a beam onto an initially touching elastic prop. In a linear model, the released beam compliance is positive. If only the prop stiffness increases, how does the upward prop force change?", [
          ["It decreases as the prop moves less.","Less travel occurs under a stiffer spring, but its force increases."],
          ["It stays fixed by vertical equilibrium.","The other supports can redistribute load as the redundant reaction changes."],
          ["It rises toward the rigid-prop reaction.","The available free displacement divides by a smaller sum of compliances."],
        ], 2, "Write the released deflection as the sum of the beam correction and prop compression.", [
          text("Let d be the downward free deflection and f the released beam compliance. Compatibility gives d = fR + R/k."),
          text("As k increases the denominator in R = d/(f + 1/k) shrinks toward f. Thus the reaction approaches d/f from below."),
        ], "A spring with stiffness tending to zero carries vanishing load."),
    ]
  },
  {
    week:"10", anchor:4, objective:"Include the out-of-plane principal stress when calculating the largest shear at a plane-stress point.",
    checks:[
      decide("The two in-plane principal stresses at a free surface are +70 and +40 MPa. Assume plane stress. Which principal pair controls the absolute maximum shear stress?", [
          ["+70 and 0 MPa","The zero out-of-plane principal stress is the smallest of the three."],
          ["+70 and +40 MPa","This pair gives only the largest shear for rotations confined to the surface plane."],
          ["+40 and 0 MPa","Their difference is smaller than the range from 0 to 70 MPa."],
        ], 0, "List all three principal stresses in descending order.", [
          text("Plane stress supplies the third principal value zero. The full ordered set is 70, 40 and 0 MPa."),
          text("The absolute maximum shear is half the largest difference, or 35 MPa, from 70 and 0."),
        ], "Restricting rotation to the original plane gives only 15 MPa and misses the governing planes."),
      numerical("The in-plane principal stresses in a thin plate are −125 and −50 MPa, with plane stress at the point of interest. Find the absolute maximum shear stress over all planes.",
        "Maximum shear stress", "MPa", 62.5, .005,
        "The absent normal stress is itself a principal value.", [
          text("The ordered principal stresses are 0, −50 and −125 MPa. Zero is the largest signed value here."),
          text("Half the spread from 0 to −125 gives 62.5 MPa."),
        ], "The three principal pairs produce shear radii 25, 37.5 and 62.5 MPa. Only the last spans the entire range.",
        [[37.5, "This is the in-plane maximum. The stress-free direction extends the three-dimensional range."]]),
    ]
  },
  {
    week:"11", anchor:1, objective:"Recover engineering shear from three normal strain readings and keep its factor of two distinct.",
    checks:[
      reported(numerical("A small-strain rectangular rosette reports +160, +290 and −40 microstrain along 0°, +45° and +90° from positive x toward positive y. Find the signed engineering shear strain γ in microstrain.",
        "Engineering shear", "με", 460, .05,
        "Subtract the average of the two axial readings from the diagonal reading.", [
          text("The axial average is (160 − 40)/2 = 60 microstrain. The +45° reading exceeds that by 230 microstrain."),
          text("The diagonal excess equals half the engineering shear. Doubling gives γ = +460 microstrain."),
        ], "A grid at −45° would report 60 − 230 = −170 microstrain. The difference of diagonal readings recovers +460.",
        [[230, "The excess is the tensor shear component. Engineering shear is twice that value."]]),'length ratio'),
      decide("A rosette’s two axial grids report equal strain. Its +45° grid reads less than either axial grid. With positive angles from x toward y and small strains, what follows?", [
          ["Engineering shear is zero.","Equal axial readings make the cosine contribution vanish, leaving the diagonal reading sensitive to shear."],
          ["Engineering shear is negative.","At +45° the signed half-shear adds to the axial mean, which is above the measured value."],
          ["Engineering shear is positive.","This would raise the +45° reading above the axial mean."],
        ], 1, "At +45° the doubled angle has sine +1.", [
          text("The normal strain at +45° equals the mean axial strain plus half the engineering shear."),
          text("To obtain a lower value than that mean, the shear must be negative."),
        ], "The −45° grid would lie equally far above the same mean."),
    ]
  },
  {
    week:"12", anchor:2, objective:"Separate hoop loading from axial membrane stress by tracing where pressure thrust is carried.",
    checks:[
      decide("A thin circular tube contains positive gauge pressure. External ties carry all axial end-cap thrust directly between the caps. The wall is free of imposed axial strain and axial friction. Far from the ends, what membrane stresses does pressure produce in the wall?", [
          ["Both hoop and axial tension at the usual closed-end values.","The axial thrust bypasses the wall through the ties."],
          ["Neither hoop nor axial tension.","The ties do not balance the pressure resultant on a longitudinal split."],
          ["Hoop tension with zero axial membrane stress.","The wall still resists diameter expansion while the ties close the axial load path."],
        ], 2, "Cut the tube across its axis and then along its axis. Which cut includes the ties?", [
          text("A transverse cut balances cap thrust through the ties, leaving no axial force required in the wall."),
          text("A longitudinal split still needs circumferential wall force to balance the pressure across the projected diameter."),
        ], "Zero axial stress can coexist with axial contraction from the hoop stress through Poisson coupling."),
      numerical("A thin closed cylinder has mean radius 90 mm and wall thickness 1.5 mm. Internal gauge pressure is 0.80 MPa. External supports carry 25% of the end thrust and the wall carries the remainder uniformly. Using the mean-radius membrane approximation, find the axial wall stress from pressure.",
        "Axial stress", "MPa", 18, .005,
        "Divide the wall’s share of the cap thrust by the axial wall area.", [
          text("The full cap thrust is pπr². Only 0.75 of it passes through wall area 2πrt."),
          text("The axial stress is 0.75pr/(2t) = 0.75 × 0.80 × 90/3 = 18 MPa."),
        ], "With no bypass the axial value would be 24 MPa. Hoop stress remains approximately 48 MPa.",
        [[24, "This assigns all cap thrust to the wall. The supports carry one quarter in this model."]]),
    ]
  },
  {
    week:"13", anchor:1, objective:"Use principal stress differences to evaluate the von Mises equivalent stress.",
    checks:[
      numerical("At a point in an ideal isotropic ductile specimen the principal stresses are +110, +50 and −10 MPa. Compute the von Mises equivalent stress.",
        "Equivalent stress", "MPa", 60*Math.sqrt(3), .05,
        "Start with all three pairwise stress differences.", [
          text("The principal differences are 60, 60 and −120 MPa. The equivalent stress is the square root of half their squared sum."),
          text("This gives √[(3600 + 3600 + 14400)/2] = 60√3 ≈ 103.92 MPa."),
        ], "Subtracting 50 MPa from all three principal values leaves the same result. The remaining values match pure shear of magnitude 60 MPa.",
        [[120, "This is the largest principal difference, used in a different yield criterion. The stated measure uses all three differences."]]),
      decide("An ideal ductile model uses the von Mises criterion. For an initially nonhydrostatic state, an equal compressive stress of 25 MPa is added to each of the three principal stresses. What happens to the equivalent stress?", [
          ["It remains unchanged.","The common pressure increment cancels from every stress difference."],
          ["It increases by 25 MPa.","A uniform pressure increment is absent from the deviatoric stress."],
          ["It falls to zero.","Only an initially hydrostatic state would have zero stress differences."],
        ], 0, "Compare the principal stress differences before and after the change.", [
          text("Each new principal stress is its old value minus 25 MPa. Subtracting any pair eliminates that common shift."),
          text("The equivalent stress uses only these differences, so the predicted yield measure stays fixed."),
        ], "This criterion alone cannot establish how a pressure-sensitive material or a crack would respond."),
    ]
  },
  {
    week:"14", anchor:4, objective:"Compare elastic buckling loads using both directional stiffness and effective length.",
    checks:[
      decide("An ideal slender column can buckle in two independent planes. Plane B has four times the bending stiffness of A and twice its effective length. Both follow elastic Euler behavior. Which critical load is lower?", [
          ["A, because its bending stiffness is smaller.","The shorter effective length raises A’s critical load relative to B."],
          ["The two loads are equal.","The squared effective length ratio cancels the stiffness ratio."],
          ["B, because its effective length is larger.","The larger stiffness exactly offsets the length penalty here."],
        ], 1, "For each plane compare EI divided by effective length squared.", [
          text("Euler’s critical load scales directly with bending stiffness and inversely with the square of effective length."),
          text("The ratio B/A is 4/2² = 1. The thresholds coincide, so this comparison cannot select a unique buckling direction."),
        ], "A small change in either end restraint could separate these equal ideal loads."),
      numerical("For an ideal slender column, the effective length in one plane is 1.50 m with bending stiffness EI = 1350 N·m². In the other principal plane, effective length is 2.00 m and EI = 2200 N·m². Find the smaller elastic Euler load. Ignore imperfections and material yielding.",
        "Lower critical load", "kN", .55*Math.PI**2, .005,
        "Form each ratio EI/Lₑ² before comparing the two planes.", [
          text("The first ratio is 1350/1.50² = 600 N. The second is 2200/2.00² = 550 N."),
          text("The second plane governs. Multiplying by π² gives about 5428 N, or 5.428 kN."),
        ], "The larger EI cannot offset the longer effective length. The other plane would reach about 5.922 kN. A service load rating would also require checking the assumptions and other failure modes.",
        [[.6*Math.PI**2, "This is the first plane’s load. The second has a larger EI but a still larger squared effective length penalty."]]),
    ]
  },
] satisfies RecallPair[]
