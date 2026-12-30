import figures02 from '../figures/returns/materials/02'
import figures03 from '../figures/returns/materials/03'
import figures04 from '../figures/returns/materials/04'
import figures05 from '../figures/returns/materials/05'
import figures07 from '../figures/returns/materials/07'
import figures08 from '../figures/returns/materials/08'
import figures09 from '../figures/returns/materials/09'
import figures11 from '../figures/returns/materials/11'
import figures13 from '../figures/returns/materials/13'
import figures14 from '../figures/returns/materials/14'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Separate stiffness-limited and strength-limited sizing before ranking materials by mass.",
    checks:[
      decide("Two possible uniform tensile ties have the same length, load and permissible extension. Strength is ample. Material B has twice the modulus and 1.5 times the density of A. At minimum elastic area, how does B’s mass compare?", [
          ["B has three quarters of A’s mass.","The doubled modulus halves required area, then density multiplies mass by 1.5."],
          ["B has 1.5 times A’s mass.","This would hold at equal areas. The two materials need different areas for equal extension."],
          ["B has half of A’s mass.","This includes the area reduction but omits the larger density."],
        ], 0, "What product of modulus and area must be fixed for a given extension?", [
          text("The elastic extension is FL/(EA). The same extension at the same load and length fixes EA."),
          text("The minimum area ratio B/A is 1/2. The mass ratio is 1.5 × 1/2 = 0.75."),
        ], "Under a stress limit alone, the ranking would instead depend on allowable stress and density."),
      {...numerical("A uniform linearly elastic tie 800 mm long carries 9 kN. Its elastic modulus is 120 GPa and its permitted tensile stress is 150 MPa. Extension must stay within 0.60 mm. Ignoring joints and local concentrations, find the smallest area meeting both criteria.",
        "Area", "mm²", 100, 0,
        "Calculate separate lower bounds from stress and elongation.", [
          text("Stress requires 9000/150 = 60 mm². For extension, use E = 120,000 N/mm² in FL/(EA)."),
          text("The extension limit requires 9000 × 800/(120000 × 0.60) = 100 mm². The larger lower bound governs."),
        ],
        "At 100 mm² the stress is 90 MPa. Its elastic strain of 0.00075 gives exactly 0.60 mm extension.",
        [[60, "This meets the stress criterion alone. Its elastic extension would be 1.0 mm."]]),context:"specified limit",
        limitFeedback:{
          below:"The extension would exceed its allowance. Use the larger of the two lower bounds after expressing the modulus in N/mm².",
          above:"This is more material than needed under both checks. Reduce the area until the first constraint just becomes active.",
        }},
    ]
  },
  {
    drawings:figures02,
    week:"02", anchor:4, objective:"Connect the measured scattering angle to plane spacing using the correct half-angle.",
    checks:[
      numerical("A second-order reflection from one family of crystal planes occurs at a detector reading 2θ = 90°. The incident wavelength is 0.140 nm. What is the spacing of this family of planes?",
        "Plane spacing", "nm", 0.19798989873223333, 0.0001,
        "The instrument reports twice the angle to the planes. The path difference for this peak is two wavelengths.", [
          text("The angle to the planes is 45°. The second-order Bragg condition is 2d sin 45° = 2 × 0.140 nm."),
          text("Thus d = 0.140/sin 45° ≈ 0.1980 nm."),
        ],
        "Substitution gives a path difference of 0.280 nm. A third-order peak for this same spacing would require a sine greater than one.",
        [[0.14, "This uses the full detector angle in the sine. The beam meets the planes at half that angle."]]),
      decide("A crystal expands uniformly. An instrument tracks the same plane family and diffraction order at constant wavelength. Which way does its peak move on the usual 2θ scale, with 0° < θ < 90°?", [
          ["Toward larger angles","A larger angle would increase the path difference already increased by expansion."],
          ["Toward smaller angles","The sine must decrease as the spacing grows to keep the path difference fixed."],
          ["It stays fixed because the plane indices are unchanged.","The same indices can correspond to different spacings when the lattice parameter changes."],
        ], 1, "Hold wavelength and order fixed in the diffraction condition.", [
          text("The product d sin θ is fixed. Expansion increases d and decreases the required sine."),
          text("Sine increases with angle on this physical branch, so both θ and 2θ decrease."),
        ], "As the spacing becomes very large compared with the wavelength, the first-order angle becomes small."),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:4, objective:"Count shared grain-boundary area once and distinguish its density from the number of grains.",
    checks:[
      numerical("Model a periodic grain structure by identical aligned rectangular blocks 20 μm by 40 μm by 50 μm. Adjacent blocks share entire faces. Count each internal interface once. What is the boundary area per unit specimen volume in inverse meters?",
        "Interface area density", "m⁻¹", 95000, 1,
        "Count three different pairs of opposite faces. How much of a face belongs to each adjacent block?", [
          text("The six shared faces contribute one face of each size per grain. The area is 20 × 40 + 40 × 50 + 50 × 20 = 3800 μm²."),
          text("The grain volume is 40,000 μm³. Dividing gives 0.095 per micrometer, or 95,000 m⁻¹."),
        ],
        "Count boundary planes along one meter in each direction. The three families contribute 50,000, 25,000 and 20,000 m⁻¹.",
        [[190000, "This counts every face for both neighboring grains. Split each face equally before summing."]]),
      decide("At fixed bulk volume a periodic cubic-grain model changes from edge 30 µm to 10 µm. How does the unique grain-boundary area per volume change?", [
          ["It increases by a factor of 27.","That counts the extra grains without allowing for the smaller individual faces."],
          ["It increases by a factor of nine.","Individual face areas shrink to one ninth, but the number of grains rises by 27."],
          ["It increases by a factor of three.","The product of 27 times as many cells and one ninth the area per cell gives a factor of three."],
        ], 2, "Separate the number of grains from the area assigned to each.", [
          text("The count per volume is proportional to 1/d³. Each cube contributes three whole shared-face areas, proportional to d²."),
          text("Their product scales as 1/d. Reducing the length to a third triples the area density."),
        ], "In a fixed-length line through the repeating cells the number of crossed boundaries also triples."),
    ]
  },
  {
    drawings:figures04,
    week:"04", anchor:2, objective:"Resolve uniaxial stress onto a valid slip direction and identify the first system to reach its critical shear.",
    checks:[
      decide("Two candidate slip systems in a crystal have the same positive critical resolved shear stress. Their absolute Schmid factors for one tensile direction are 0.22 and 0.44. Which activates first as tensile load increases?", [
          ["The 0.44 system, at half the applied stress.","The required axial stress is critical shear divided by the factor."],
          ["The 0.22 system, at half the applied stress.","A smaller projection gives less shear per unit applied stress."],
          ["Both activate at the same stress.","Equal critical shear does not imply equal axial thresholds for different orientations."],
        ], 0, "Which projection gives more shear for one unit of tensile stress?", [
          text("Resolved shear magnitude is the axial stress times the absolute Schmid factor."),
          text("The 0.44 system reaches a common shear threshold with half the axial stress of the 0.22 system."),
        ], "A system with zero factor would never reach a positive threshold under this load orientation alone."),
      numerical("For a valid slip system under uniaxial tension, the loading direction makes 60° with the slip-plane normal and 45° with the slip direction. The critical resolved shear stress is 50 MPa. Estimate the uniform axial stress at which this system would activate, assuming its orientation remains fixed.",
        "Activation stress", "MPa", 100*Math.SQRT2, .05,
        "The two specified angles apply to different projections.", [
          text("The Schmid factor is cos 60° cos 45° ≈ 0.3536. The tensile stress times this factor must reach 50 MPa."),
          text("Dividing gives about 141.42 MPa. Other possible systems have not been assessed."),
        ], "The exact threshold in this model is 100√2 MPa. Below it the projection falls short of 50 MPa. Rounding the onset to 141.42 MPa slightly understates the required stress.",
        [[100, "This would use the maximum possible Schmid factor of 0.5. The specified orientation gives a smaller projection."]]),
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:2, objective:"Compare diffusion depths at a fixed concentration threshold using the product of diffusivity and time.",
    checks:[
      numerical("In a one-dimensional half-space test with uniform initial concentration, fixed surface concentration and constant diffusivity, a threshold is reached at 0.45 mm after 4 h. A second condition doubles the uniform diffusivity. Initial and surface concentrations stay the same. How long under the second condition reaches that same threshold at 1.35 mm?",
        "Time", "h", 18, .005,
        "For a fixed threshold, depth divided by the square root of diffusivity times time is constant.", [
          text("The new depth is three times the old depth. The product Dt must therefore increase ninefold."),
          text("Since D doubles, time increases by 9/2. The required time is 4 × 9/2 = 18 h."),
        ], "The product ratio is 2 × 18/4 = 9. Its square root is the requested factor of three.",
        [[6, "Treating depth as directly proportional to Dt misses the square root. A threefold depth needs nine times the product."]]),
      decide("Two ideal half-space specimens begin at the same uniform concentration and have identical fixed surface concentrations. Run B lasts four times as long as A with one quarter of A’s constant diffusivity. How do their final concentration profiles compare?", [
          ["B penetrates four times as deeply.","Longer time is offset by the simultaneous decrease in diffusivity."],
          ["They coincide at every depth in the model.","The normalized depth x/(2√(Dt)) is unchanged and both concentration endpoints match."],
          ["B penetrates only half as deeply.","That would follow from reducing diffusivity alone at fixed time."],
        ], 1, "Compare the two values of Dt.", [
          text("The solution depends on position through x divided by twice the square root of Dt, with the same initial and surface data."),
          text("The product in B is (D/4)(4t) = Dt. Every physical depth therefore has the same predicted concentration."),
        ], "A finite specimen with a different back-face condition would require checking the half-space assumption."),
    ]
  },
  {
    week:"06", anchor:1, objective:"Recover phase fractions or bulk composition from a two-phase mass balance.",
    checks:[
      decide("At one temperature coexisting α and β contain 8 and 68 wt% B respectively. The overall alloy contains 23 wt% B. In two-phase equilibrium, what is the mass fraction of β?", [
          ["0.75","The longer tie-line segment gives the fraction of α, the phase closest to the bulk composition."],
          ["0.15","Fifteen percentage points is the distance above the α composition, before dividing by the tie-line width."],
          ["0.25","The bulk lies one quarter of the way from α to β."],
        ], 2, "Balance the mass of B in one unit of alloy mass.", [
          text("Writing f for the β mass fraction gives 23 = 8(1 − f) + 68f in percentage points."),
          text("Thus f = (23 − 8)/(68 − 8) = 0.25. The other three quarters is α."),
        ], "The mixture 0.75 × 8 + 0.25 × 68 recovers 23 wt% B."),
      numerical("A two-phase alloy sample contains 1.8 kg of α at 10 wt% solute and 0.6 kg of β at 54 wt% solute. There is no third phase. Find the overall solute mass percentage.",
        "Solute fraction", "%", 21, .005,
        "Calculate solute masses rather than averaging the two endpoint percentages.", [
          text("The α phase contains 0.180 kg solute and β contains 0.324 kg."),
          text("Their sum, 0.504 kg, divided by the 2.4 kg sample gives 0.210 or 21.0%."),
        ], "The result lies closer to 10% than 54% because α accounts for three quarters of the mass.",
        [[32, "An unweighted average treats the two phase masses as equal. The α mass is three times the β mass."]]),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:4, objective:"Read the depth of a hardness threshold separately from the peak hardness.",
    checks:[
      numerical("An 80 mm test bar is quenched at one end. A reading 11 mm from that end gives 51 HRC. A second reading 45 mm from the opposite end gives 39 HRC. Fit a straight line between the readings. At what distance from the quenched end does that line reach 43 HRC?",
        "Distance", "mm", 27, 0.005,
        "Locate both readings on one axis starting at the quenched end. Then interpolate the drop in hardness.", [
          text("The second station lies at 80 − 45 = 35 mm. Hardness falls by 12 HRC across the 24 mm interval from 11 to 35 mm."),
          text("Reaching 43 HRC requires a drop of 8 HRC, two thirds of the total. Advance 16 mm from the first reading to reach 27 mm."),
        ],
        "There are 8 mm left to the second reading. At a drop of 0.5 HRC/mm the remaining hardness change is 4 HRC, bringing 43 down to 39.",
        [[16, "This is the distance traveled from the first reading. Report the coordinate from the quenched end."]]),
      decide("Two matched end-quench tests give continuous, strictly decreasing hardness profiles. Steel A reads 60 HRC at the cooled end and 40 HRC at 10 mm. Steel B reads 56 HRC at the cooled end and 35 HRC at 24 mm. No interpolation law is given. What follows about the distances to 40 HRC?", [
          ["The ranking at 40 HRC is undetermined.", "Steel B crosses 40 HRC somewhere before 24 mm. The readings do not place this crossing relative to 10 mm."],
          ["Steel A must retain 40 HRC farther.", "The higher cooled-end hardness gives no bound on how quickly B falls to 40 HRC."],
          ["Steel B must retain 40 HRC farther.", "The longer reported distance for B uses a lower final hardness. A comparison requires the same threshold."],
        ], 0, "Consider two strictly falling profiles for B. Could they pass on opposite sides of 40 HRC at 10 mm?", [
          text("Steel A reaches 40 HRC at 10 mm. For B only the interval from 0 to 24 mm brackets that threshold."),
          text("At 10 mm B could read 38 HRC or 45 HRC. Both are between 56 and 35 HRC, so each admits a continuous, strictly decreasing profile through all its readings. The first would put B’s crossing earlier than A’s and the second later."),
        ],
        "One more reading of B at 10 mm would settle this ranking, including a possible tie. The actual crossing depth could need more readings."),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:1, objective:"Remove machine compliance before estimating specimen strain and material modulus.",
    checks:[
      decide("A tensile machine’s frame stretches along with a uniform specimen. A student divides crosshead travel by the original specimen gauge length, ignoring frame compliance. Assume no slip and all travel is the sum of gauge extension and frame stretch. How is the elastic modulus estimate biased?", [
          ["High, because the frame carries load.","The frame adds displacement at the same measured force. The inferred strain grows."],
          ["Low, because the apparent strain is too large.","The same stress divided by an inflated elastic strain gives a smaller slope."],
          ["Unchanged, because the force is measured correctly.","Correct force alone cannot correct a displacement contaminated by machine stretch."],
        ], 1, "What is the denominator of the stress-to-strain ratio?", [
          text("Crosshead travel includes two positive elastic extensions in series. Using the full travel overstates gauge strain."),
          text("For the same measured stress this reduces the inferred elastic modulus."),
        ], "A local extensometer spanning the gauge would avoid the modeled frame contribution."),
      numerical("A uniform linear elastic coupon has gauge length 80 mm and area 40 mm². At 8 kN the total extension of frame plus gauge is 0.140 mm. The frame compliance is 0.005 mm/kN. Ignore slip and other compliance. Find the specimen modulus.",
        "Elastic modulus", "GPa", 160, .05,
        "Compute and subtract the frame extension at the measured load.", [
          text("The frame accounts for 8 × 0.005 = 0.040 mm. The gauge therefore extends 0.100 mm, giving strain 0.100/80 = 0.00125."),
          text("The stress is 8000/40 = 200 MPa. Dividing by strain gives 160,000 MPa or 160 GPa."),
        ], "The gauge compliance 0.0125 mm/kN plus the frame compliance recovers the measured total of 0.0175 mm/kN.",
        [[800/7, "Using all crosshead travel as specimen extension gives about 114.3 GPa. The frame also stretches."]]),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:2, objective:"Infer the critical crack size in a specified linear-elastic model and track its stress sensitivity.",
    checks:[
      numerical("A classroom plate model uses K = Yσ√(πa) with a the edge crack depth, Y = 1.20 and remote tension 125 MPa. Estimate the crack depth at which the model reaches K = 18 MPa·√m. Assume small-scale yielding and constant Y.",
        "Crack depth", "mm", 14.4/Math.PI, .005,
        "Divide by the stress factor before squaring, then convert the length unit.", [
          text("The ratio K/(Yσ) is 18/150 = 0.12 √m. Its square is πa, so a = 0.0144/π m."),
          text("This gives about 4.584 mm. It is a threshold within the given model, with no inspection or design margin included."),
        ], "Use 14.4/π mm as the reference depth. Smaller depths give K below the stated value. The rounded 4.584 mm lies slightly above the crossing.",
        [[14.4, "The squared ratio equals π times the crack depth. Divide by π before reporting the depth."]]),
      decide("In an ideal mode-I calculation, the geometry factor and toughness stay fixed. A change reduces remote tensile stress to 80% of its former value. What factor multiplies the modeled critical crack size?", [
          ["0.64","This uses the square of the stress ratio in the wrong direction."],
          ["1.25","That would preserve the product of stress and length, while intensity depends on the square root of length."],
          ["1.5625","A smaller stress must be balanced by a larger square root of crack size."],
        ], 2, "Keep stress times the square root of crack size constant.", [
          text("At equal critical intensity, 0.8 times the new square root must equal the old square root."),
          text("The depth ratio is (1/0.8)² = 1.5625. A varying geometry factor would require recalculation."),
        ], "Multiplying 0.8 by √1.5625 gives one, leaving intensity unchanged."),
    ]
  },
  {
    week:"10", anchor:2, objective:"Combine mixed fatigue blocks as fractions of their corresponding reference lives and identify model limits.",
    checks:[
      decide("A simplified fatigue model sums the cycle count in each block divided by the reference life at that block’s conditions. Two histories contain identical low and high blocks in opposite order. What can this model predict about the difference?", [
          ["Equal modeled damage, with actual sequence effects unresolved.","The sum is unchanged by reordering. The physical material may retain history."],
          ["More damage when the high block comes first.","That could require a mechanism that changes later damage after the high block."],
          ["More damage when the high block comes last.","The stated sum has no term for when a block occurs."],
        ], 0, "What mathematical operation combines the two life fractions?", [
          text("Each block contributes its own count divided by its own fixed reference life."),
          text("Addition gives the same result in either order. Interactions that change crack closure or later response would need further evidence."),
        ], "A zero-count block contributes zero wherever it appears."),
      {...numerical("A teaching model accumulates damage linearly. A prior block consumed 18,000 cycles of a 90,000-cycle reference life. The next block’s reference life is 250,000 cycles. How many complete load cycles in the next block bring the model’s total damage index exactly to 0.50?",
        "Cycles in next block", "load cycles", 75000, 0,
        "Subtract the life fraction already consumed from the target index.", [
          text("The first block contributes 18,000/90,000 = 0.20. The second must add 0.30."),
          text("At 250,000 cycles per unit index, 0.30 corresponds to 75,000 cycles."),
        ],
        "The combined index is 0.50. One cycle less gives 0.499996 and one more gives 0.500004. This index does not measure a probability of failure.",
        [[125000, "This assigns the entire target to the second block, overlooking the prior 0.20 contribution."]]),discrete:{"count": ["cycle", "cycles", "load cycle", "load cycles", "complete cycles", "complete load cycles"]}},
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:2, objective:"Distinguish stress relaxation at fixed strain from creep under sustained stress in a Maxwell model.",
    checks:[
      numerical("An ideal Maxwell spring and dashpot in series have E = 400 MPa and viscosity η = 1200 MPa·s. After a rapid strain step, the total strain stays fixed. The initial stress is 12 MPa. What stress remains 6 s later?",
        "Stress", "MPa", 12*Math.exp(-2), .005,
        "Compute the material time constant η/E.", [
          text("The relaxation time is 1200/400 = 3 s. At fixed total strain, stress falls exponentially as the dashpot deforms."),
          text("After two relaxation times the stress is 12 exp(−2) ≈ 1.62 MPa."),
        ], "The ideal model tends to zero stress at long times, with the same fractional decay in each 3 s interval.",
        [[12/4, "A relaxation time multiplies stress by 1/e. It is not a half-life."]]),
      decide("A spring and viscous dashpot in series are suddenly placed under a constant positive tensile stress and kept there. How does the ideal Maxwell strain evolve after the initial elastic jump?", [
          ["It decays exponentially toward zero.","Exponential stress relaxation occurs under fixed total strain. Here the applied stress stays fixed."],
          ["It grows linearly with time.","The dashpot has a constant positive stress and therefore a constant positive strain rate."],
          ["It stops growing once the spring has extended.","A series dashpot still deforms at the imposed stress."],
        ], 1, "Which quantity is common to both elements in series?", [
          text("Each element carries the same constant tensile stress. The spring strain therefore stays fixed after loading."),
          text("The dashpot strain rate is the applied stress divided by viscosity. Adding its growing strain gives a linear increase in total strain."),
        ], "Holding strain fixed instead would allow the common stress to relax."),
    ]
  },
  {
    week:"12", anchor:1, objective:"Compare a polymer relaxation time with the duration of a measurement before transferring stiffness data.",
    checks:[
      decide("At the start of a fixed-strain hold, a polymer mode contributes positive tensile stress. Its relaxation is exponential with time constant 2 s. Temperature remains fixed. How does this mode contribute after 0.02 s and after 20 s?", [
          ["It contributes equally because the imposed strain is the same.","Relaxation changes stress under a fixed imposed strain."],
          ["It contributes more at 20 s because the hold is longer.","The stored stress contribution decreases during the hold."],
          ["It contributes much more at 0.02 s.","The first hold spans only 0.01 relaxation times. The second spans ten."],
        ], 2, "Compare hold time divided by relaxation time for each reading.", [
          text("An exponential contribution retains a fraction exp(−t/τ). The two fractions are about 0.990 and 0.000045."),
          text("The early reading captures nearly the full mode stiffness, while the late reading sees very little of that mode."),
        ], "Other modes or a long-time elastic contribution may still support stress after this one relaxes."),
      numerical("A polymer mode has relaxation time 0.33 s at the test temperature. A platen advances 8 mm at a uniform 160 mm/s and then stays in place for 60 ms. Using the entire interval from the start of travel through the end of the hold, find the ratio of relaxation time to process duration.",
        "Time ratio", "", 3, 0.001,
        "Build a clock for the entire operation before forming the ratio. The hold matters even though the platen is stationary.", [
          text("Travel takes 8/160 = 0.050 s. Add the 0.060 s hold for a process duration of 0.110 s."),
          text("The requested ratio is 0.33/0.110 = 3. The operation lasts one third of a relaxation time."),
        ],
        "Three successive intervals of the same duration would fill 0.33 s. This time ratio alone does not determine stress during the moving portion.",
        [[6.6, "This uses travel time alone. Relaxation can continue during the hold."]]),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:2, objective:"Choose the correct stiffness average for a bonded composite with common strain.",
    checks:[
      numerical("A straight bar contains two continuous, perfectly bonded materials loaded along their common length. Material A occupies 40% of the cross section and has E = 150 GPa. The remainder has E = 10 GPa. Under common axial strain, find the effective axial modulus.",
        "Effective modulus", "GPa", 66, .01,
        "Add forces from the two areas at a common imposed strain.", [
          text("Each constituent stress equals its modulus times the same strain. Average stress weights those stresses by area fraction."),
          text("Dividing by the common strain gives 0.40 × 150 + 0.60 × 10 = 66 GPa."),
        ], "The modulus lies between 10 and 150 GPa. Most of the axial force goes through the stiffer constituent.",
        [[1/(.4/150+.6/10), "This compliance average assumes common stress. The bonded parallel arrangement enforces common strain."]]),
      decide("Equal-area elastic strips with moduli 20 and 80 GPa are bonded side by side along the load direction and kept at the same uniform axial strain. Which fraction of the tensile force acts in the stiffer strip?", [
          ["80%","The strip forces are in the ratio 80 to 20 at equal area and strain."],
          ["50%","Equal area alone does not imply equal stress."],
          ["20%","The more compliant strip carries this smaller fraction under equal strain."],
        ], 0, "Use force = modulus times area times strain in each strip.", [
          text("The area and strain factors cancel from the force ratio. The stiffer strip carries four times the force of its neighbor."),
          text("Four out of five equal force shares give 80%."),
        ], "Connecting the same strips in series would instead make the axial force common to both."),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Include joint compliance and verify the displacement budget at assembly level.",
    checks:[
      numerical("A support uses a uniform tie of area 100 mm² and modulus 100 GPa. Under a tensile load of 3 kN a test assembly with a 400 mm tie extends 0.180 mm including both joints. Replace the tie by one 900 mm long with the same modulus and area. The load is unchanged and each joint retains its previous displacement. In linear axial elasticity, find the total displacement of the new assembly.",
        "Total extension", "mm", 0.33, 0.0005,
        "At fixed force the additional extension comes only from the added tie length. The two joints do not get longer.", [
          text("The uniform tie strain is 3000/(100 × 100,000) = 0.00030. Its original extension was 0.120 mm, leaving 0.060 mm for both joints."),
          text("The new tie extends 900 × 0.00030 = 0.270 mm. Including both joints gives 0.270 + 0.060 = 0.330 mm."),
        ],
        "The extra 500 mm of material adds 0.150 mm. Adding this increment to the measured 0.180 mm gives the same result.",
        [[0.405, "This scales the entire original extension by the length ratio. At the same load only the tie extension scales that way."]]),
      decide("A lightweight tie must keep the complete attachment motion below 0.10 mm at a stated load. Its joints alone move 0.12 mm in the load direction at that load. Joint behavior stays unchanged with tie sizing. Which response is defensible?", [
          ["Increase tie area until the total motion is below 0.10 mm.","Even a perfectly rigid tie would leave 0.12 mm of joint motion."],
          ["Revisit the joints or load path before selecting a new tie.","The joint contribution already exceeds the full assembly limit."],
          ["Select a higher tensile strength at the same stiffness.","Strength alone leaves the elastic displacement budget unchanged."],
        ], 1, "Consider the limit of an infinitely stiff tie.", [
          text("In series the total motion equals joint motion plus the positive tie extension."),
          text("The smallest conceivable total under the stated assumptions is bounded below by 0.12 mm. The joint design or load path must change."),
        ], "An assembly test should measure both contributions so that the revised model can be checked."),
    ]
  },
] satisfies RecallPair[]
