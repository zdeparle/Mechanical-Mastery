import figures01 from '../figures/returns/mechanisms/01'
import figures02 from '../figures/returns/mechanisms/02'
import figures04 from '../figures/returns/mechanisms/04'
import figures06 from '../figures/returns/mechanisms/06'
import figures09 from '../figures/returns/mechanisms/09'
import figures11 from '../figures/returns/mechanisms/11'
import figures12 from '../figures/returns/mechanisms/12'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    drawings:figures01,
    week:"01", anchor:4, objective:"Use circle intersection to distinguish two assembly branches from a limiting pose or an impossible closure.",
    checks:[
      numerical("Two rigid links of lengths 50 and 40 mm are pinned to ground points A and B, respectively. The base AB is horizontal and 70 mm long. Their free ends meet at C above the base. How far right of A is the perpendicular projection of C? Let B lie to the right.",
        "Projected distance", "mm", 290/7, .005,
        "Both squared link lengths contain the same unknown squared height.", [
          text("Write horizontal coordinate x from A. Subtract the two radius equations to remove height.", String.raw`x^2-(x-70)^2=50^2-40^2`),
          text("This gives 140x = 5800, so x ≈ 41.429 mm. The upper and lower assembly branches share this coordinate."),
        ], "The remaining height squared is 50² − x², which is positive. Two mirror poses exist and the question specifies the upper one.",
        [[35, "A midpoint projection would require equal link lengths. The longer left-hand link places C farther to the right."]]),
      decide("Two links of fixed lengths 65 and 35 mm join a common pin to two fixed pivots 30 mm apart. Treat links as ideal lines with no interference. How many distinct positions of the common pin close the chain?", [
          ["Two, one on either side of the pivot line","That needs separation strictly greater than the absolute length difference."],
          ["One collinear position","The circles are internally tangent because the pivot spacing equals the difference in radii."],
          ["None, because one link is longer than the base","The shorter link can fold back along the pivot line at this limiting spacing."],
        ], 1, "Compare pivot spacing with the sum and the absolute difference of the radii.", [
          text("The lower separation limit is 65 − 35 = 30 mm. The upper limit is 100 mm."),
          text("The actual separation equals the lower limit. The two mirror solutions coalesce into one position."),
        ], "At 29 mm there would be no closure. At 31 mm there would be two ideal configurations."),
    ]
  },
  {
    drawings:figures02,
    week:"02", anchor:3, objective:"Evaluate torque transmission from a two-force coupler’s line of action.",
    checks:[
      decide("A two-force coupler exerts a fixed force magnitude on a rocker. The angle between its line and the rocker arm falls from 90° to 30°. What happens to the magnitude of the rocker torque about its pivot?", [
          ["It halves.","The perpendicular lever arm falls from the full arm length to half."],
          ["It stays fixed because the pin radius is unchanged.","Moment uses the perpendicular distance to the force line."],
          ["It grows by a factor of two.","That is the force factor needed to maintain the original torque."],
        ], 0, "What fraction of the coupler force is perpendicular to the rocker?", [
          text("At angle μ the moment magnitude is Fr sin μ. At 90° the entire force contributes tangentially."),
          text("At 30° the sine is one half. Equal force and arm length therefore give half the torque."),
        ], "If the force line passed through the pivot, the torque would vanish regardless of pin radius."),
      numerical("At one pose a two-force coupler must exert a moment of 18 N·m about a rocker pivot. Its coupler pin is 120 mm from the pivot and the perpendicular distance from the pivot to the coupler centerline is 45 mm. What axial force magnitude is required at this pose?",
        "Coupler force", "N", 400, .05,
        "Which given distance is normal to the force line?", [
          text("A two-force link pulls or pushes along its centerline. Its effective moment arm is 0.045 m."),
          text("For a moment magnitude of 18 N·m the required force is 18/0.045 = 400 N."),
        ], "Only 18/0.120 = 150 N acts tangentially. The full force is larger at this oblique pose.",
        [[150, "This is the tangential component at the pin. The coupler itself has the shorter perpendicular lever arm."]]),
    ]
  },
  {
    week:"03", anchor:2, objective:"Infer input torque and slider speed from the local displacement ratio of an ideal slider-crank.",
    checks:[
      numerical("A frictionless slider-crank has a measured local displacement slope dx/dθ = −35 mm/rad at one pose. An external load exerts +240 N along the slider axis. Neglect inertia and gravity. What signed drive torque about the crank is needed for quasistatic balance, positive toward increasing θ?",
        "Drive torque", "N·m", 8.4, .005,
        "Use the external force on the slider and balance virtual work of all external actions.", [
          text("A small positive rotation gives a negative slider movement. The load’s work per radian is 240 × (−0.035) = −8.40 N·m."),
          text("The drive must contribute +8.40 N·m to make the total virtual work zero."),
        ], "For a 0.001 rad virtual rotation the two work terms are approximately +0.0084 and −0.0084 J.",
        [[-8.4, "This is the torque contribution of the external slider load. The balancing drive acts in the opposite sense."]]),
      decide("An ideal in-line slider-crank reaches dead center at nonzero crank speed. The slider sustains a finite axial process force. Ignoring inertia and friction, what is that force’s instantaneous contribution to input torque?", [
          ["It becomes unbounded because mechanical advantage diverges.","The inverse inference of force from torque is singular. A specified finite force has a zero motion ratio here."],
          ["It equals force times crank radius.","The force does no first-order work at this pose because the slider speed vanishes."],
          ["It becomes zero at the dead-center pose.","The derivative of slider position with respect to crank angle vanishes."],
        ], 2, "Use input power and the process force’s instantaneous power.", [
          text("At dead center, the slider reverses and has zero velocity despite the crank turning."),
          text("The finite process force contributes zero power. At nonzero angular speed the corresponding input torque is zero."),
        ], "The connecting rod can still carry substantial compression. Torque alone cannot identify the load at this pose."),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:4, objective:"Check whether a commanded follower acceleration is possible with a cam that can only push.",
    checks:[
      decide("A follower moves along a horizontal guide. At a given pose only a return spring and a one-sided cam can exert force along the guide. The motion law requires an inward force of 70 N, but the spring supplies just 50 N inward. The cam can only push outward. What follows?", [
          ["The cam supplies 20 N inward.","The required sign lies outside the available one-sided contact."],
          ["The modeled contact cannot remain closed.","A further 20 N inward is needed, and the cam cannot pull the follower."],
          ["The cam supplies 120 N outward.","That would leave 70 N outward, opposite the required acceleration."],
        ], 1, "Take outward as positive and solve the signed balance before imposing the contact constraint.", [
          text("Let the cam’s outward component be C. The motion requires C − 50 = −70 in newtons."),
          text("The formal result C = −20 N would require adhesion or a positive-return mechanism. The prescribed contact motion is infeasible here."),
        ], "A stronger inward spring might restore contact, but loads at all other poses would also need checking."),
      numerical("A 0.75 kg follower slides horizontally. A spring pushes it inward with 45 N. At the current pose the prescribed acceleration is 20 m/s² inward. The cam normal points outward at 60° to the guide. Neglect friction and other axial forces. Find the required normal contact force magnitude.",
        "Normal force", "N", 60, .005,
        "The guide carries the transverse component of the contact force.", [
          text("Outward is positive. The required axial resultant is −15 N. The cam must contribute −15 + 45 = 30 N outward."),
          text("Only cos 60° of the normal force acts along the guide. The normal is 30/0.5 = 60 N."),
        ], "A positive normal is consistent with contact at this pose. Its axial component remains less than the return spring force.",
        [[30, "This is the component along the guide. The pressure angle makes the full normal larger."]]),
    ]
  },
  {
    week:"05", anchor:2, objective:"Separate the tangential and radial components of an ideal spur gear tooth load.",
    checks:[
      numerical("A spur gear transmits 24 N·m at operating pitch diameter 120 mm. Its operating pressure angle is 20°. Neglect friction and dynamics. Find the separating force magnitude.",
        "Separating force", "N", 400*Math.tan(Math.PI/9), .05,
        "First find the component that transmits torque at the pitch radius.", [
          text("The tangential component is 24/0.060 = 400 N. The normal tooth force is inclined 20° from the tangent."),
          text("The radial component is 400 tan 20° ≈ 145.59 N. It separates the two shafts."),
        ], "The full normal load is about 426 N. Its components reproduce that magnitude by the right triangle.",
        [[400, "The 400 N component carries torque. The separating component is perpendicular to it."]]),
      decide("An ideal external spur mesh transmits the same torque at the same operating pitch radius after a redesign. Its operating pressure angle rises from 20° to 25°. Which bearing-load change comes from the mesh alone?", [
          ["The tangential force rises at fixed radial force.","Torque and radius already fix the tangential force."],
          ["Both forces stay unchanged.","The changed line of action changes the radial fraction."],
          ["The radial force rises at fixed tangential force.","The radial-to-tangential ratio is the tangent of pressure angle."],
        ], 2, "Resolve the normal tooth force relative to the pitch tangent.", [
          text("The torque requirement fixes the tangential component as T/r. It does not fix the normal force magnitude."),
          text("The separating component is (T/r) tan φ. The tangent increases from 20° to 25°, raising that component."),
        ], "The two meshing gears receive equal and opposite forces, so their support reactions must be checked separately."),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:4, objective:"Solve a planetary speed relation in the carrier frame, keeping signed speeds.",
    checks:[
      decide("A simple planetary set has a sun with 24 teeth and a ring with 72 teeth. Both gears are driven at +120 rpm in the same reference frame. What is the carrier speed?", [
          ["+120 rpm","All members can turn together without relative motion at the meshes."],
          ["+30 rpm","This assumes the ring is held fixed while only the sun turns."],
          ["−40 rpm","This resembles a fixed-carrier relative gear ratio and does not fit equal input speeds."],
        ], 0, "Subtract the carrier speed from both gear speeds.", [
          text("The sun and ring speeds relative to the carrier obey", String.raw`24(\omega_s-\omega_c)+72(\omega_r-\omega_c)=0.`),
          text("Equal absolute speeds leave 96 times their common difference from the carrier speed equal to zero. The carrier also turns at +120 rpm."),
        ], "In the carrier frame the gears are stationary relative to each other, so using a quotient of relative speeds here would give 0/0."),
      numerical("A simple planetary set has a 20-tooth sun and an 80-tooth ring. Sun speed is +900 rpm and carrier speed is +120 rpm. Positive rotation is defined identically for all three shafts. What is the signed ring speed?",
        "Ring speed", "rpm", -75, .005,
        "Compute the ring’s speed relative to the carrier before returning to ground coordinates.", [
          text("The sun moves at +780 rpm in the carrier frame. The ring’s relative speed is −(20/80) × 780 = −195 rpm."),
          text("Add the carrier speed back. The ring turns at −195 + 120 = −75 rpm in the fixed frame."),
        ], "The tooth-weighted average [20(900) + 80(−75)]/100 equals the measured +120 rpm carrier speed.",
        [[-195, "This is the ring speed seen from the carrier. The requested speed uses the fixed reference frame."]]),
    ]
  },
  {
    week:"07", anchor:3, objective:"Separate the face-width sensitivity of tooth-root bending and ideal line-contact stress.",
    checks:[
      numerical("A gear screening model predicts 360 MPa peak contact pressure at effective face width 18 mm. Misalignment leaves only 8 mm of effective width. Hold normal load, curvature and elastic properties fixed and assume a uniform line load over that width. Under Hertz line-contact scaling, find the revised pressure.",
        "Contact pressure", "MPa", 540, .05,
        "The peak pressure follows the square root of load per unit width.", [
          text("The same normal force over 8 mm instead of 18 mm raises line load by a factor of 18/8 = 2.25."),
          text("Pressure therefore rises by √2.25 = 1.5. The new estimate is 360 × 1.5 = 540 MPa."),
        ], "Real edge loading may violate the assumed uniform strip. The result is a width-sensitivity estimate.",
        [[810, "This scales stress directly with line load. That is the simple bending trend, while ideal contact pressure follows its square root."]]),
      decide("Effective width of a spur mesh doubles at fixed tooth load, module, form and elastic geometry. In a simple width-proportional bending section and ideal Hertz line contact, which stress estimate falls by the larger percentage?", [
          ["Contact pressure","Its square-root dependence makes it less sensitive to width."],
          ["Root bending stress","Root stress halves while contact pressure falls by about 29%."],
          ["Both decrease by the same percentage","Their width exponents differ even though both use the same tooth force."],
        ], 1, "Compare inverse width with inverse square root of width.", [
          text("The root screen is proportional to force per unit width. Doubling width therefore leaves half the stress."),
          text("The contact screen falls by the inverse square root of two, leaving about 71% of the old pressure."),
        ], "If only the nominal width increases while misalignment leaves effective width unchanged, neither estimate receives this benefit."),
    ]
  },
  {
    week:"08", anchor:2, objective:"Combine belt traction capacity with torque transmission to recover the minimum tension level.",
    checks:[
      decide("A flat belt on a fixed-radius pulley transmits a known nonzero torque without slipping. The actual tension ratio is below the static limit. If both span tensions rise by the same amount and every other parameter stays fixed, what changes?", [
          ["Torque rises and the ratio stays the same.","An equal addition cancels in the tension difference."],
          ["Torque falls and the ratio rises.","Adding the same positive amount makes the ratio closer to one."],
          ["Torque stays fixed and the ratio decreases.","The tension difference stays fixed while the slack-side denominator increases."],
        ], 2, "Write the ratio as one plus the tension difference divided by the slack tension.", [
          text("Pulley torque depends on the difference between span tensions. That difference is unchanged."),
          text("The tight-to-slack ratio decreases, providing more margin against the same traction limit. Higher span tension can raise support loads."),
        ], "For very large equal additions the ratio approaches one without changing the transmitted torque."),
      {...numerical("A flat belt must transmit 21 N·m on a 0.15 m working radius. The largest permitted tight-to-slack tension ratio is 3.5. Ignoring centrifugal effects, find the smallest slack-side tension that can supply the torque.",
        "Slack tension", "N", 56, 0,
        "Set the required tension difference first, then impose the limiting ratio.", [
          text("The required difference is 21/0.15 = 140 N. At the smallest slack tension S, the tight tension S + 140 equals 3.5S."),
          text("Solving gives S = 140/2.5 = 56 N. The tight tension is 196 N."),
        ],
        "The difference of 140 N times the radius gives 21 N·m. The ratio is 196/56 = 3.5. At the same torque, higher slack tension would reduce the ratio.",
        [[40, "The ratio compares tight tension with slack tension. The torque requirement gives their difference, which is only 2.5 times the limiting slack tension."]]),context:"specified limit",
        limitFeedback:{
          below:"Add the torque-producing difference to this slack tension. The resulting tight-to-slack ratio is too large for the stated traction limit.",
          above:"This slack tension supplies the torque with ratio to spare. To find the minimum, hold the tension difference fixed and reach the permitted ratio.",
        }},
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:2, objective:"Combine orthogonal bending moments at the same shaft section before estimating outer-fiber stress.",
    checks:[
      numerical("A solid circular shaft of diameter 30 mm has simultaneous bending moment components of +54 and −72 N·m about perpendicular centroidal axes at one cut. Ignore torque, axial force and stress concentration. What is the maximum tensile bending stress at that section?",
        "Stress", "MPa", 32*90000/(Math.PI*30**3), .05,
        "Combine the two moments as a vector, then use the circular section modulus.", [
          text("The bending moment magnitude is √(54² + 72²) = 90 N·m. The circular section modulus is πd³/32."),
          text("Using 90,000 N·mm gives 32 × 90000/(π × 30³) ≈ 33.95 MPa."),
        ], "Rotating the transverse axes would change both signed components but leave this maximum unchanged.",
        [[32*126000/(Math.PI*30**3), "Adding moment magnitudes assumes they bend the shaft about the same axis. These components are perpendicular."]]),
      decide("A shaft report lists peak bending moments of 60 and 80 N·m in two perpendicular planes. They occur at different axial stations. Only these two absolute peak values are supplied. What can be said about the maximum resultant along the shaft?", [
          ["It is bounded above by 100 N·m.","At every station both component magnitudes are no larger than their respective peaks."],
          ["It must equal 100 N·m.","That would require both component maxima to occur together."],
          ["It cannot exceed 80 N·m.","A smaller simultaneous component can raise the resultant above the larger individual peak."],
        ], 0, "Use the component bounds at a common cut.", [
          text("At every station the squared resultant is the sum of the two squared components. It cannot exceed 60² + 80²."),
          text("The square root gives 100 N·m as a bound. Locating the actual peak requires the paired moment records."),
        ], "At a cut with components 30 and 80 N·m the resultant would already exceed 85 N·m without reaching 100."),
    ]
  },
  {
    week:"10", anchor:3, objective:"Classify bending at a material point using the moment direction relative to the rotating shaft.",
    checks:[
      decide("A straight circular shaft rotates at constant speed under a nonzero bending moment fixed in the laboratory. Ignore axial load and torque. How does a marked material point on its outer circumference see bending stress over one revolution?", [
          ["It remains steadily tensile.","The material point rotates through the tension and compression sides of the fixed bending field."],
          ["It averages to the peak tensile value.","The compressive half-cycle cancels the tensile contribution to the mean."],
          ["It alternates with zero mean.","The point’s signed distance from the fixed neutral axis reverses every half-turn."],
        ], 2, "Follow the point through half a turn instead of watching one fixed position.", [
          text("The bending moment and neutral axis are steady in space. The marked point’s distance from that axis varies sinusoidally."),
          text("The two extreme stresses have equal magnitude and opposite sign. Their mean is zero and the full cycle repeats each turn."),
        ], "If the moment direction rotated in step with the material, a point could instead see constant stress."),
      numerical("At a marked shaft surface point, a steady tensile component of 35 MPa combines with rotating bending of amplitude 90 MPa and zero mean. Neglect local concentrations. What is the minimum signed stress in a complete revolution? Tension is positive.",
        "Minimum stress", "MPa", -55, .005,
        "Shift both extrema of the pure bending cycle by the steady component.", [
          text("The bending term ranges from −90 to +90 MPa as the point crosses the two sides of the neutral axis."),
          text("Adding 35 MPa gives a range from −55 to +125 MPa. The most compressive value is −55 MPa."),
        ], "The midpoint of the two extrema is +35 MPa, as imposed by the steady term.",
        [[-90, "This is the bending minimum alone. The uniform tensile stress shifts the entire cycle upward."]]),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:2, objective:"Distinguish key shear area from projected flank bearing area when sizing an engagement.",
    checks:[
      {...numerical("A parallel key must transmit 72 N·m at a 30 mm shaft diameter. Its effective loaded flank height is 3 mm, and the nominal bearing-pressure ceiling for this exercise is 80 MPa. Taking the moment arm as the shaft radius and assuming uniform flank pressure, what minimum effective engagement length meets this bearing check alone?",
        "Length", "mm", 20, 0,
        "Convert torque to tangential force at the shaft radius.", [
          text("The tangential force is 72,000 N·mm divided by 15 mm, giving 4800 N. The required projected area is 4800/80 = 60 mm²."),
          text("Dividing by the 3 mm loaded height gives 20 mm of effective length."),
        ],
        "The area calculation does not check key shear, shaft strength or nonuniform pressure at the ends.",
        [[10, "Using shaft diameter as the moment arm halves the required force and length. Force acts near the radius."]]),context:"length limit",
        limitFeedback:{
          below:"The effective flank area is too small. Divide the force at the shaft radius by loaded height times this length to check the pressure.",
          above:"This engagement keeps nominal pressure below the ceiling. For the minimum length, reduce the projected area until the ceiling is reached.",
        }},
      decide("A rectangular key transfers fixed torque at a fixed shaft radius. Its width increases, but effective flank height and engagement length stay fixed. Under elementary uniform-load screening, which stress changes?", [
          ["Nominal bearing pressure falls, shear stays fixed.","Bearing area uses the loaded flank height times length, neither of which changed."],
          ["Nominal shear falls, bearing pressure stays fixed.","The shear plane grows with width. The loaded flank projection does not."],
          ["Both nominal stresses fall.","The two failure checks use different areas and only one increased."],
        ], 1, "Identify the plane that would shear across the key and the face pressed by the hub.", [
          text("The tangential force is unchanged. Nominal shear divides it by width times length."),
          text("Nominal bearing pressure divides it by effective flank height times length. Only the shear denominator increases."),
        ], "Changing engagement length instead would change both nominal stresses."),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:4, objective:"Evaluate how much axial float a bearing arrangement needs from relative seat motion.",
    checks:[
      decide("A shaft’s locating bearing fixes the left end relative to the housing. Both seat spacings grow during operation, but the shaft spacing grows more than the housing spacing. What shaft motion relative to the housing should be checked at the right bearing?", [
          ["Travel toward the right by the difference in growth","The shared motion at the locating end cancels. Only the excess shaft growth reaches the other seat."],
          ["Travel toward the left by the difference in growth","The right shaft seat advances farther to the right than the housing seat."],
          ["Travel toward the right by the sum of both growths","The two seat positions move in the same direction relative to the locating end."],
        ], 0, "Place the origin at the locating bearing and track both right-hand seats separately.", [
          text("The free shaft-seat coordinate increases by its thermal growth. The housing-seat coordinate also increases."),
          text("Subtracting housing growth leaves the relative rightward travel. The floating arrangement must accommodate that sign of motion."),
        ], "If the two spacings expanded equally, this particular thermal motion would vanish."),
      numerical("A left locating bearing fixes the reference end. Under heating the right shaft seat moves right by 0.245 mm and its housing seat by 0.105 mm. A right floating arrangement has 0.200 mm outward travel, of which 0.035 mm is already consumed by assembly offset. How much outward travel remains after heating?",
        "Remaining travel", "mm", .025, .00005,
        "Deduct both the initial offset and the relative thermal movement.", [
          text("The additional relative motion is 0.245 − 0.105 = 0.140 mm. At assembly, 0.200 − 0.035 = 0.165 mm was available."),
          text("The remaining modeled travel is 0.165 − 0.140 = 0.025 mm. This excludes additional tolerance or load effects."),
        ], "The used travel totals 0.175 mm, just below the specified 0.200 mm.",
        [[.06, "This subtracts the thermal demand alone. Part of the outward travel was used during assembly."]]),
    ]
  },
  {
    week:"13", anchor:2, objective:"Weight variable bearing duty by revolutions before applying the appropriate fatigue exponent.",
    checks:[
      numerical("A ball bearing runs one hour at 600 rpm and 2 kN, then two hours at 100 rpm and 4 kN. Each force is the equivalent dynamic load during that interval. Under a cubic life model with linear damage per revolution, find the constant load equivalent over the same total turns.",
        "Equivalent load", "kN", Math.cbrt(22), .005,
        "Use speed times duration for the weights on the cubed loads.", [
          text("The two stages contribute 36,000 and 12,000 revolutions. Their weights are 0.75 and 0.25."),
          text("Average the cubed loads, giving 0.75 × 8 + 0.25 × 64 = 22 kN³. The cube root gives about 2.802 kN."),
        ], "The result lies above the revolution-weighted arithmetic mean 2.5 kN because high loads contribute disproportionately.",
        [[Math.cbrt(136/3), "This weights the cubes by elapsed hours. Each revolution consumes a share of the modeled fatigue life."]]),
      decide("A ball bearing sees equal loads in two rotating intervals. One interval lasts twice as long but runs at half the speed of the other. Ignore environmental differences. How do their fatigue damage contributions compare under the basic life model?", [
          ["The slower interval contributes twice as much.","It runs longer but accumulates fewer revolutions each hour."],
          ["The faster interval contributes twice as much.","It runs half as long, offsetting the increased turn rate."],
          ["They contribute equally.","The revolution counts match and equal load gives equal modeled damage per turn."],
        ], 2, "Compare total revolutions before considering load exponents.", [
          text("Doubling duration while halving rotational speed preserves the product speed times duration."),
          text("With equal load and the same bearing, the basic rating life in revolutions is the same for both intervals. Their fractions consumed are equal."),
        ], "This comparison does not assess a separate stationary load or contamination mechanism."),
    ]
  },
  {
    week:"14", anchor:3, objective:"Choose a shaft change that addresses a stiffness limit and quantify the modeled effect.",
    checks:[
      decide("A reducer gear applies the same nonzero transverse force at midspan to either of two uniform shafts on the same rigid bearings. Both shafts have the same span and material. One is solid, 20 mm in diameter. The other has 25 mm outside diameter and a 15 mm bore. Both fit the housing. In the slender-beam model, which deflects less?", [
          ["The solid shaft, because its center carries extra material.", "There is more material near the center but less at large distances from the neutral axis."],
          ["The hollow shaft, because more material lies farther out.", "The two cross sections have equal area. The hollow section has the larger second moment of area."],
          ["They bend equally, because the cross-sectional areas are equal.", "Equal area at a given length and density fixes mass. Bending depends on how that area is distributed."],
        ], 1, "Compare the diameters first as squares for area and then as fourth powers for bending.", [
          text("The area factors match because 25² − 15² = 20². Both shafts therefore use the same volume of material."),
          text("For a common modulus and loading geometry, deflection varies inversely with the second moment of area. The common factor π/64 cancels.", String.raw`\frac{I_{\rm hollow}}{I_{\rm solid}}=\frac{25^4-15^4}{20^4}=2.125`),
          text("The hollow shaft bends about 47% as much as the solid one under this load."),
        ],
        "For an unchanged outside diameter a bore would reduce stiffness. The larger outside diameter matters here. Joint and bearing interfaces still need separate checks."),
      numerical("At a reducer gear, the measured displacement under a prescribed transverse load is 0.300 mm. The bearings and housing account for 0.044 mm in the load direction, unchanged by a shaft swap. The rest is bending of a uniform solid shaft, initially 18 mm in diameter. With fixed span, load, modulus and linear additive deflections, what diameter would give a total displacement of 0.125 mm?",
        "Shaft diameter", "mm", 24, 0.005,
        "Separate the support displacement at both states. Only the bending contribution follows the diameter law.", [
          text("Shaft bending starts at 0.300 − 0.044 = 0.256 mm. The new bending contribution must be 0.125 − 0.044 = 0.081 mm."),
          text("For the same moment distribution and modulus, bending deflection varies inversely with the fourth power of diameter.", String.raw`d=18\left(\frac{0.256}{0.081}\right)^{1/4}\,\mathrm{mm}=24\,\mathrm{mm}`),
        ],
        "At 24 mm the model returns 0.044 + 0.256(18/24)⁴ = 0.125 mm. Even an infinitely stiff shaft would leave the 0.044 mm support motion.",
        [[22.403987182385222, "That applies the shaft law to the total displacement. The bearings and housing still move by the stated amount."]]),
    ]
  },
] satisfies RecallPair[]
