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
      numerical("A uniform tie 800 mm long carries 9 kN. Its elastic modulus is 120 GPa and its permitted tensile stress is 150 MPa. Extension must stay within 0.60 mm. Ignoring joints and local concentrations, find the smallest area meeting both criteria.",
        "Area", "mm²", 100, .01,
        "Calculate separate lower bounds from stress and elongation.", [
          text("Stress requires 9000/150 = 60 mm². For extension, use E = 120,000 N/mm² in FL/(EA)."),
          text("The extension limit requires 9000 × 800/(120000 × 0.60) = 100 mm². The larger lower bound governs."),
        ], "At 100 mm² the stress is 90 MPa. Its elastic strain of 0.00075 gives exactly 0.60 mm extension.",
        [[60, "This meets the stress criterion alone. Its elastic extension would be 1.0 mm."]]),
    ]
  },
  {
    week:"02", anchor:4, objective:"Connect the measured scattering angle to plane spacing using the correct half-angle.",
    checks:[
      numerical("A first-order diffraction peak occurs at a detector reading of 2θ = 60°. The incident wavelength is 0.160 nm. Find the spacing of the reflecting planes.",
        "Plane spacing", "nm", .16, .0001,
        "Which angle is between the beam and the lattice planes?", [
          text("The beam makes θ = 30° with the planes. First-order constructive interference requires 2d sin θ = λ."),
          text("Since 2 sin 30° = 1, the spacing equals the wavelength, 0.160 nm."),
        ], "Substitution gives a one-wavelength path difference for adjacent planes.",
        [[.16/Math.sqrt(3), "Using 60° directly treats the measured scattering angle as the angle to the planes."]]),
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
    week:"03", anchor:4, objective:"Count shared grain-boundary area once and distinguish its density from the number of grains.",
    checks:[
      numerical("A periodic microstructure is modeled as identical cubic grains of edge 20 µm with negligible interface thickness. Counting every internal boundary once, what grain-boundary area per unit volume does this model predict in inverse meters?",
        "Boundary area density", "m⁻¹", 150000, 1,
        "A face between identical grains appears in the area count of both grains.", [
          text("A cube has six faces. Sharing each face leaves three face areas per grain, or 3d²."),
          text("Divide by d³ to obtain 3/d. At 20 × 10⁻⁶ m the result is 150,000 m⁻¹."),
        ], "Area per volume has the dimension of inverse length. Smaller cubes must increase this density.",
        [[300000, "Six faces per cube counts each interior boundary twice. Each of the two grains owns half the shared face."]]),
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
      numerical("For a valid slip system under uniaxial tension, the loading direction makes 60° with the slip-plane normal and 45° with the slip direction. The critical resolved shear stress is 50 MPa. Find the applied tensile stress at first activation of this system.",
        "Activation stress", "MPa", 100*Math.SQRT2, .05,
        "The two specified angles apply to different projections.", [
          text("The Schmid factor is cos 60° cos 45° ≈ 0.3536. The tensile stress times this factor must reach 50 MPa."),
          text("Dividing gives about 141.42 MPa. Other possible systems have not been assessed."),
        ], "The factor is below the uniaxial maximum of 0.5. An axial threshold above 100 MPa is therefore consistent.",
        [[100, "This would use the maximum possible Schmid factor of 0.5. The specified orientation gives a smaller projection."]]),
    ]
  },
  {
    week:"05", anchor:2, objective:"Compare diffusion depths at a fixed concentration threshold using the product of diffusivity and time.",
    checks:[
      numerical("In a constant-surface-concentration half-space test a threshold is reached at 0.45 mm after 4 h. A second condition doubles the uniform diffusivity. Initial and surface concentrations stay the same. How long under the second condition reaches that same threshold at 1.35 mm?",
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
    week:"07", anchor:4, objective:"Read the depth of a hardness threshold separately from the peak hardness.",
    checks:[
      numerical("An idealized end-quench record decreases monotonically. Hardness is 51 HRC at 12 mm from the quenched end and 39 HRC at 30 mm. Using a straight segment between those readings, at what distance does it reach 43 HRC?",
        "Distance", "mm", 24, .005,
        "Find what fraction of the hardness drop has occurred.", [
          text("The requested drop is 51 − 43 = 8 out of a total 12 HRC. This is two thirds of the segment."),
          text("Advance two thirds of 18 mm from the 12 mm station. The crossing lies at 24 mm."),
        ], "Only 4 HRC remains to the far endpoint, corresponding to 6 mm of the fitted segment.",
        [[12, "The crossing is 12 mm beyond the first reading. The coordinate is measured from the quenched end."]]),
      decide("Two steels in comparable end-quench tests have strictly decreasing hardness profiles. At the cooled end A reads 60 HRC and B reads 56 HRC. A reaches 40 HRC at 10 mm and B at 24 mm. Which claim is supported?", [
          ["B retains at least 40 HRC farther from the cooled end.","The threshold crossing lies farther along B’s specimen despite its lower peak."],
          ["A has the greater hardenability by this threshold.","The higher end hardness does not establish retention during slower cooling."],
          ["B must give a 24 mm hardened depth in any finished shaft.","A distance on this test bar does not transfer directly to an arbitrary geometry and cooling history."],
        ], 0, "Which observation reflects hardness retained as cooling becomes less severe?", [
          text("The two end readings compare peak hardness under the fastest cooling. The 40 HRC crossing compares how far a chosen threshold persists."),
          text("B’s crossing at 24 mm supports greater hardenability by this measure. A finished section requires its own cooling analysis."),
        ], "Between 10 and 24 mm the records place B at or above the threshold after A has crossed it."),
    ]
  },
  {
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
    week:"09", anchor:2, objective:"Infer the critical crack size in a specified linear-elastic model and track its stress sensitivity.",
    checks:[
      numerical("A classroom plate model uses K = Yσ√(πa) with a the edge crack depth, Y = 1.20 and remote tension 125 MPa. At what crack depth does the model reach K = 18 MPa·√m? Assume small-scale yielding and constant Y.",
        "Crack depth", "mm", 14.4/Math.PI, .005,
        "Divide by the stress factor before squaring, then convert the length unit.", [
          text("The ratio K/(Yσ) is 18/150 = 0.12 √m. Its square is πa, so a = 0.0144/π m."),
          text("This gives about 4.584 mm. It is a threshold within the given model, with no inspection or design margin included."),
        ], "Substituting the calculated depth in meters recovers 18 MPa·√m.",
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
      numerical("A teaching model accumulates damage linearly. A prior block consumed 18,000 cycles of a 90,000-cycle reference life. The next block’s reference life is 250,000 cycles. How many cycles of the next block bring the model’s total damage index to 0.50?",
        "Cycles in next block", "load cycles", 75000, .5,
        "Subtract the life fraction already consumed from the target index.", [
          text("The first block contributes 18,000/90,000 = 0.20. The second must add 0.30."),
          text("At 250,000 cycles per unit index, 0.30 corresponds to 75,000 cycles."),
        ], "The sum is 0.20 + 0.30 = 0.50. This index is not a measured probability of failure.",
        [[125000, "This assigns the entire target to the second block, overlooking the prior 0.20 contribution."]]),
    ]
  },
  {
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
      decide("A polymer mode has a relaxation time of 2 s at a fixed temperature. A displacement is imposed quickly and then held. Which comparison of this mode’s stress contribution after 0.02 s and after 20 s is justified for exponential relaxation?", [
          ["It contributes equally because the imposed strain is the same.","Relaxation changes stress under a fixed imposed strain."],
          ["It contributes more at 20 s because the hold is longer.","The stored stress contribution decreases during the hold."],
          ["It contributes much more at 0.02 s.","The first hold spans only 0.01 relaxation times. The second spans ten."],
        ], 2, "Compare hold time divided by relaxation time for each reading.", [
          text("An exponential contribution retains a fraction exp(−t/τ). The two fractions are about 0.990 and 0.000045."),
          text("The early reading captures nearly the full mode stiffness, while the late reading sees very little of that mode."),
        ], "Other modes or a long-time elastic contribution may still support stress after this one relaxes."),
      numerical("One polymer relaxation mode has time constant 0.18 s. A manufacturing step lasts 45 ms at the same temperature. Find the ratio of relaxation time to process duration, with relaxation time in the numerator.",
        "Time ratio", "", 4, .001,
        "Convert both times to milliseconds.", [
          text("The mode takes 180 ms for one relaxation time. The process lasts 45 ms."),
          text("Dividing 180 by 45 gives four. The operation ends before one full relaxation time has passed."),
        ], "A process lasting 180 ms would have ratio one. A shorter operation gives a larger ratio.",
        [[.25, "This is process duration divided by relaxation time. The requested ordering is the reciprocal."]]),
    ]
  },
  {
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
    week:"14", anchor:4, objective:"Include joint compliance and verify the displacement budget at assembly level.",
    checks:[
      numerical("An elastic support tie has length 600 mm, modulus 100 GPa and area 120 mm². At 4 kN its connections add a measured 0.070 mm of motion in series. What is the modeled total displacement along the load?",
        "Total displacement", "mm", .27, .0005,
        "Keep joint motion separate from extension of the straight gauge section.", [
          text("The axial stiffness of the tie is 100,000 × 120/600 = 20,000 N/mm. It extends by 4000/20000 = 0.200 mm."),
          text("The series motion is 0.200 + 0.070 = 0.270 mm. A component-only calculation would underpredict the system displacement."),
        ], "The combined stiffness is about 14.8 kN/mm, lower than the straight tie stiffness as required by the extra compliance.",
        [[.2, "This accounts for the tie alone. The connection displacement appears in the same load path."]]),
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
