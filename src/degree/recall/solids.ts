import figures01 from '../figures/returns/solids/01'
import figures02 from '../figures/returns/solids/02'
import figures03 from '../figures/returns/solids/03'
import figures04 from '../figures/returns/solids/04'
import figures05 from '../figures/returns/solids/05'
import figures06 from '../figures/returns/solids/06'
import figures07 from '../figures/returns/solids/07'
import figures08 from '../figures/returns/solids/08'
import figures09 from '../figures/returns/solids/09'
import figures11 from '../figures/returns/solids/11'
import figures12 from '../figures/returns/solids/12'
import figures14 from '../figures/returns/solids/14'
import {withWords} from '../unitWords'
import {reported} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:2, objective:"Infer average shear stress from the load crossing each physical shear plane.",
    checks:[
      numerical("A hollow circular pin of outside diameter 12 mm and concentric bore diameter 6 mm carries 15 kN in double shear. Two planes normal to the pin axis share the transverse load equally. Ignore bending and bearing concentrations. What nominal average shear stress acts on each plane?",
        "Average shear", "MPa", 88.41941282883074, 0.05,
        "Remove the bore area from each resisting section, then use the force crossing that section.", [
          text("Each plane carries 7500 N. One annular area is π(12² − 6²)/4 = 27π mm²."),
          text("Dividing the force by this area gives 7500/(27π) N/mm², about 88.42 MPa."),
        ],
        "A solid 12 mm pin has 36π mm² per plane. Removing one quarter of that area increases nominal shear stress by a factor of four thirds.",
        [[66.31455962162306, "This counts the bore as load-bearing material. Use the annular area at the cut."]]),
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
    drawings:figures02,
    week:"02", anchor:2, objective:"Infer lateral distortion from an axial test only when the stress state allows it.",
    checks:[
      decide("A metal coupon extends under axial tension. A rigid sleeve bonded to its sides enforces zero transverse strain while allowing axial extension. Does that reading establish that the material’s Poisson ratio is zero?", [
          ["Yes, the strain ratio is zero for any load path.","A strain ratio from a multiaxial test depends on the constraints."],
          ["No, the sleeve can sustain transverse reactions.","The strain ratio used to infer Poisson’s ratio requires uniaxial stress with free sides."],
          ["Yes, provided the axial response is elastic.","Elastic behavior alone does not remove the side reactions."],
        ], 1, "Which stress components can the sleeve supply?", [
          text("The familiar negative transverse-to-axial strain ratio measures Poisson’s ratio in a uniaxial stress test."),
          text("Here a constraint enforces zero transverse strain. The resulting transverse stresses can suppress contraction even for a positive Poisson ratio."),
        ], "Removing the sleeve and repeating a small elastic test with free sides would expose the lateral response."),
      withWords(numerical("An isotropic round coupon in small, linearly elastic uniaxial compression has axial strain −0.0012 and Poisson ratio 0.30. The unloaded diameter is 25 mm and the sides are free. What is the signed diameter change in micrometers? Take growth as positive.",
        "Diameter change", "µm", 9, .005,
        "Use the negative ratio of lateral strain to axial strain.", [
          text("The transverse strain is −0.30(−0.0012) = +0.00036. Compression makes the coupon wider here."),
          text("Multiply by 25 mm to get +0.009 mm, or +9 µm."),
        ], "The fractional diameter change is smaller in magnitude than the axial strain by a factor of 0.30.",
        [[-9, "The diameter grows under this compression. The definition of Poisson ratio includes a minus sign."]])),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:4, objective:"Calculate restraint force only after subtracting the thermal expansion allowed by a gap.",
    checks:[
      numerical("A rod fixed at the left would grow 0.52 mm to the right if heated freely. The initial gap to a rigid stop on the right is 0.14 mm. During heating the stop moves 0.08 mm left toward the rod. The rod starts stress free and has linear axial stiffness 60 kN/mm. Neglect buckling and all other loads. Find its final axial force, tension positive.",
        "Axial force", "kN", -27.6, 0.01,
        "Find the final position of the stop relative to the initial end of the unloaded rod.", [
          text("The permitted extension shrinks to 0.14 − 0.08 = 0.06 mm. Free growth would be larger, so the stop engages."),
          text("Elastic shortening must offset the excess growth. Its signed value is 0.06 − 0.52 = −0.46 mm. Multiplication by the stiffness gives −27.6 kN."),
        ],
        "The rod extends 0.52 − 27.6/60 = 0.06 mm in total. Its compressive reaction is consistent with a stop that can push only.",
        [[-22.8, "This holds the stop at its starting position. Moving the stop inward blocks more of the free growth."]]),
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
    drawings:figures04,
    week:"04", anchor:1, objective:"Use displacement compatibility and a free-length mismatch to distribute a common load.",
    checks:[
      decide("Two vertical elastic ties with fixed upper ends suspend a rigid plate. A guide allows vertical translation only and carries no vertical force. The first tie is taut at zero load. The second has 0.5 mm slack. The plate settles by 0.3 mm under a downward load. How is the load shared?", [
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
    drawings:figures05,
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
    drawings:figures06,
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
    drawings:figures07,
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
    drawings:figures08,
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
      numerical("In the small-slope model a beam interval is 0.8 m long with constant flexural rigidity EI = 50 kN·m². Bending moment rises linearly from −1 to +3 kN·m. With positive curvature M/EI, find the signed change of slope from left to right in milliradians.",
        "Slope change", "mrad", 16, .01,
        "Use the signed integral of the moment diagram.", [
          text("A linear variation has mean moment (−1 + 3)/2 = +1 kN·m. Integrating gives +0.8 kN·m²."),
          text("Divide by 50 kN·m² to get 0.016 rad = +16 mrad."),
        ], "The negative triangular portion is smaller than the positive portion, so the net slope change is positive.",
        [[48, "Using the right-end moment throughout overstates the integral. The left end even has the opposite sign."]]),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:4, objective:"Enforce displacement compatibility with a flexible support using the released structure’s compliance.",
    checks:[
      numerical("Without the prop a loaded beam point would move 3.2 mm down. Its released compliance is 0.40 mm/kN there. A spring prop of stiffness 5 kN/mm initially touches the point without preload. Under load the prop base settles 0.50 mm down. In the linear elastic model, find the upward force exerted by the prop.",
        "Reaction", "kN", 4.5, 0.005,
        "The beam displacement includes the base settlement and spring compression. The two distances need not be equal.", [
          text("Call the upward force R in kN. The beam moves down 3.2 − 0.40R mm. The top of the prop moves down 0.50 + R/5 mm."),
          text("At contact these displacements agree. Thus 3.2 − 0.50 = 0.60R and R = 4.5 kN."),
        ],
        "The beam moves down 1.4 mm while the base drops 0.50 mm. The 0.90 mm compression reproduces the force and keeps the spring in contact.",
        [[6.75, "This locks the beam to the settling base as if the prop were rigid. Include the extra movement of the top as the spring compresses."]]),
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
      {...numerical("The in-plane principal stresses in a thin plate are −125 and −50 MPa, with plane stress at the point of interest. Find the absolute maximum shear stress over all planes.",
        "Maximum shear stress", "MPa", 62.5, 0,
        "The absent normal stress is itself a principal value.", [
          text("The ordered principal stresses are 0, −50 and −125 MPa. Zero is the largest signed value here."),
          text("Half the spread from 0 to −125 gives 62.5 MPa."),
        ],
        "The three principal pairs produce shear radii 25, 37.5 and 62.5 MPa. Only the last spans the entire range.",
        [[37.5, "This is the in-plane maximum. The stress-free direction extends the three-dimensional range."]]),context:"specified limit",
        limitFeedback:{
          below:"There is a plane with larger shear. Include the stress-free direction when choosing the two most widely separated principal stresses.",
          above:"This exceeds the radius of the outermost Mohr circle. Check whether you used the full principal difference in place of its half.",
        }},
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:1, objective:"Recover engineering shear from three normal strain readings and keep its factor of two distinct.",
    checks:[
      {...numerical("Three grids in a uniform small in-plane strain field read +40, +100 and −80 microstrain along 0°, +30° and +90° respectively. Positive angle runs from x toward y. Find the signed engineering shear strain γxy in microstrain.",
        "Engineering shear", "με", 207.84609690826528, 0.05,
        "Use the directional normal-strain formula. Weight the two axial terms by the squared direction cosines.", [
          text("For engineering shear, the coefficient of γxy at 30° is the product of the two direction cosines.", String.raw`\varepsilon_{30}=\tfrac34\varepsilon_x+\tfrac14\varepsilon_y+\tfrac{\sqrt3}{4}\gamma_{xy}`),
          text("The axial terms contribute 30 − 20 = 10 microstrain. The remaining 90 gives γxy = 360/√3 ≈ +207.85 microstrain."),
        ],
        "A grid at −30° would reverse only the shear contribution. It would read 10 − 90 = −80 microstrain.",
        [[103.92304845413264, "That is the tensor shear component. The engineering shear is twice that value."]]),context:"length ratio"},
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
    drawings:figures12,
    week:"12", anchor:2, objective:"Separate hoop loading from axial membrane stress by tracing where pressure thrust is carried.",
    checks:[
      decide("A thin circular cylinder with closed ends holds positive gauge pressure. In this loaded state external ties pull each cap inward with a total force equal to 120% of the outward pressure thrust on that cap. There is no other external support. Assume uniform membrane action away from the ends and ignore buckling. Which wall stresses result?", [
          ["Hoop tension and axial tension.", "Axial wall tension would pull a cap inward, adding to a tie force already larger than the pressure thrust."],
          ["Hoop compression and axial compression.", "Axial ties act along the cylinder. A longitudinal split still needs circumferential tension to balance the pressure."],
          ["Hoop tension and axial compression.", "The wall pushes the caps outward to make up the axial imbalance. It still holds the diameter against expansion."],
        ], 2, "Draw the forces on one end cap first. Then split the barrel along its length and ask which forces cross that cut.", [
          text("If pressure pushes a cap out with force P, the ties pull inward with 1.20P. The wall must push outward with 0.20P, so the axial wall force is compressive."),
          text("The ties do not oppose the pressure force on a longitudinal split. Hoop tension is still required."),
        ],
        "A tie force of precisely P on each cap would give zero axial membrane force. Extra tension in the ties takes the wall into compression."),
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
    drawings:figures14,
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
      numerical("For an ideal slender column, the effective length in one plane is 1.50 m with bending stiffness EI = 1350 N·m². In the other principal plane, effective length is 2.00 m and EI = 2200 N·m². Estimate the smaller elastic Euler load. Ignore imperfections and material yielding.",
        "Lower critical load", "kN", .55*Math.PI**2, .005,
        "Form each ratio EI/Lₑ² before comparing the two planes.", [
          text("The first ratio is 1350/1.50² = 600 N. The second is 2200/2.00² = 550 N."),
          text("The second plane governs. Multiplying by π² gives about 5428 N, or 5.428 kN."),
        ], "The other plane reaches about 5.922 kN. The smaller exact threshold is 550π² N. In the ideal linear stability test the straight state loses strict stability at equality. Rounding does not establish a permissible load.",
        [[.6*Math.PI**2, "This is the first plane’s load. The second has a larger EI but a still larger squared effective length penalty."]]),
    ]
  },
] satisfies RecallPair[]
