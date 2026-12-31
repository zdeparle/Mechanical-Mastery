import {decide as d,type Guides} from '../teaching'

export default [
{
  id:'12-01',
  objective:'Determine whether all allowed printed tongues clear a machined slot at the service temperature.',
  encounter:'The first printed carriage glides between the rails at room temperature. The next one drags when the enclosure warms up. Both widths were inside their drawing limits when the parts left inspection.',
  prediction:d('To reproduce the smallest unloaded gap, which pair would you put in the heated fixture?','The largest tongue and the smallest slot.','The largest tongue and the largest slot.','The slot provides space and the tongue occupies it. A larger slot gives some of the clearance back.','Start from an opening of fixed width. Push one of its edges inward.'),
  investigate:'Reset the experiment. Read both limits at 20 °C. Select Hot carriage and compare them at 60 °C. Keep the slot fixed and reduce printed width in 0.01 mm steps until the tightest gap first turns positive. What happens to the loosest gap?',
  explain:[
    'A size specification gives an interval of permitted widths. The nominal pair is only one possible assembly. If the slot is narrower or the tongue wider, less room remains for motion.',
    'Heating changes the two widths by different amounts. The slot grows by 23 µm per meter per kelvin and the printed tongue by 80 µm per meter per kelvin. Apply each fractional change to its own dimension.',
    'A negative free gap predicts geometric overlap. After contact the parts deform. To find insertion force or stress you would need the elastic response, surface geometry and friction.'
  ],
  reason:d('Both measured widths increase in the oven, yet clearance falls. Which comparison explains it?','Compare the two increases in width directly.','Compare only the increase in slot width with zero.','The difference between the width changes determines how much room is gained or lost. Both changes can be positive while their difference is negative.','Subtract tongue width from opening width once before heating and again afterward.'),
  example:{
    brief:'At 20 °C the slot measures 40.050 ± 0.025 mm and the tongue 39.860 ± 0.090 mm. What free gap would the tightest allowed pair have at 55 °C?',
    estimate:'The cold gap is about 0.08 mm. The two expansion rates differ by 57 parts per million per kelvin. Over 40 mm and 35 K that consumes about 0.08 mm, so rounding could reverse the decision.',
    model:'The slot and tongue expand freely at a uniform temperature until contact. Use 23 × 10⁻⁶/K for the frame and 80 × 10⁻⁶/K for the print. Dimensional extremes may occur together.',
    steps:[
      'The smallest opening is 40.050 − 0.025 = 40.025 mm. The largest tongue is 39.860 + 0.090 = 39.950 mm.',
      'The starting clearance is 0.075 mm. The temperature rise is 35 K.',
      'Expand the opening. 40.025 × (1 + 23 × 10⁻⁶ × 35) = 40.057220125 mm.',
      'Expand the tongue. 39.950 × (1 + 80 × 10⁻⁶ × 35) = 40.061860 mm. Subtract it from the hot opening.'
    ],
    result:'The free gap is about −0.00464 mm. The tight pair predicts roughly 4.64 µm of interference even though it cleared at room temperature.',
    check:'The tongue grows 0.11186 mm while the slot grows about 0.03222 mm. Their difference consumes 0.07964 mm. The 0.075 mm starting gap closes near 52.96 °C. Enter this example’s two widths and both bounds. Compare Tightest gap at 52 and 53 °C with the replay at 100%.'
  },
  finish:{prompt:'A different pair starts with 0.160 mm total gap. The opening grows 0.035 mm while the insert grows 0.092 mm. What total gap remains?',unit:'mm',answer:.103,tolerance:.0005,hint:'Growth of the opening adds space. Growth of the insert uses it.',solution:'0.160 + 0.035 − 0.092 = 0.103 mm of total clearance.'},
  setup:d('The fit is inspected at 20 °C and used at 5 °C. Both linear expansion coefficients stay positive. How should the dimensions be updated?','Use −15 K for both parts, then subtract their new widths.','Use +15 K for both parts because the coefficients are positive.','The coefficients describe change per kelvin of warming. Cooling gives a negative change in length. With unequal coefficients the cold clearance can differ from the warm one.','Write service temperature minus inspection temperature before using either coefficient.'),
  reflect:'What geometric error could still make a carriage bind along its stroke even if a single width measurement clears?',
  takeaway:'Check the tight and loose combinations separately at the temperatures the assembly will see.',
  glossary:[['Clearance','Available opening minus the occupied width, measured across the entire fit.'],['Interference','Overlap of the unconstrained dimensions before contact deformation.'],['Size limit','One endpoint of the allowed interval for a manufactured dimension.']]
},
{
  id:'12-02',
  objective:'Separate a drawing-wide tolerance decision from the inspection decision for one assembled slide.',
  encounter:'The guide strips bolt inside a frame. A gauge slips into the gap beside the carriage and reports a little more than the minimum. Its calibration certificate says the gauge reads high.',
  prediction:d('After correcting a known high bias, the possible gap still straddles the minimum. What can you conclude from this gauge alone?','The result is inconclusive at that limit.','The part passes if the corrected center value is above the minimum.','Some values consistent with the reading still fall below the limit. A tighter measurement bound could change the decision.','Mark the smallest gap compatible with the gauge reading.'),
  investigate:'Reset the experiment and record both the gauge interval and stack range. Load Finer gauge. Which range changed? Then load Wide production spread and put the residual error bound back at ±0.005 mm. Compare the new stack at the same gauge precision.',
  explain:[
    'Start from the distance between frame datums. Each strip projects into that space. Subtract both strip thicknesses and the carriage width. Two physical strips mean two contributions, even when both carry the same drawing callout.',
    'For a guaranteed size limit, combine the extremes that shrink the gap together. Statistical cancellation would require evidence about the manufacturing process and an accepted probability of an out-of-limit assembly.',
    'For independent measurements with standard uncertainties u₁ and u₂, the standard uncertainty of their difference is √(u₁² + u₂²). That describes spread. The drawing gives hard limits. No constraint rules out the worst combination, so allow all the adverse extremes at once.',
    'A known high gauge bias shifts a reading downward when corrected. The residual error bound surrounds that corrected value. In this exercise the whole interval must fit inside the acceptance limits before a gauge-based pass.'
  ],
  reason:d('The corrected gauge interval sits completely outside the range allowed by the stack. Which action follows?','Recheck the datum, calibration and actual part sizes.','Average the centers of the two intervals and use that value.','No gap satisfies both descriptions. Averaging incompatible evidence conceals a violated assumption.','Is there any single clearance that belongs to both intervals?'),
  example:{
    brief:'A 52.00 ± 0.03 mm frame holds two 6.000 ± 0.015 mm strips and a 39.77 ± 0.07 mm carriage. Can the drawing guarantee 0.10–0.45 mm gap inclusive? Can a 0.115 mm gauge reading establish whether one slide passes?',
    estimate:'The nominal gap is a little under a quarter millimeter. A combined dimensional variation over a tenth of a millimeter may use nearly all the lower allowance.',
    model:'At 20 °C each strip projects inward. Combine simultaneous size extremes. For the separate gauge decision subtract a known +0.005 mm bias and allow ±0.015 mm of residual error.',
    steps:[
      'Nominal gap = 52.00 − 6.00 − 6.00 − 39.77 = 0.230 mm.',
      'The stack can vary by 0.030 + 2 × 0.015 + 0.070 = 0.130 mm either way.',
      'These dimensions give a gap from 0.100 to 0.360 mm. Its lower endpoint lies exactly on the inclusive limit.',
      'Correct the indication. 0.115 − 0.005 = 0.110 mm. With residual error, this gauge supports 0.095 through 0.125 mm.'
    ],
    result:'The size stack fits within the stated limits if every part conforms. The gauge alone cannot confirm this particular slide at the lower boundary. A smaller error bound may separate the inspected interval from the limit.',
    check:'Build the tight stack directly. 51.970 − 2 × 6.015 − 39.840 = 0.100 mm. Both strip errors count.'
  },
  finish:{prompt:'A gauge indicates 0.147 mm and reads 0.007 mm high. After correcting that known bias the remaining error is bounded by ±0.012 mm. Find the smallest gap supported by the gauge.',unit:'mm',answer:.128,tolerance:.0005,hint:'Start at the corrected value, then move downward by the error bound.',solution:'0.147 − 0.007 = 0.140 mm corrected. The lower endpoint is 0.140 − 0.012 = 0.128 mm.'},
  setup:d('A spacer now moves one guide outward, increasing the opening. How does the spacer enter a worst-case minimum-gap calculation?','Add its smallest allowed thickness.','Subtract its largest allowed thickness like an inward strip.','The sign comes from what the spacer does to the opening. The least outward movement gives the smallest clearance benefit.','Follow the guide in the direction it moves when the spacer gets thicker.'),
  reflect:'What evidence would you collect before replacing the worst-case stack by a statistical estimate?',
  takeaway:'The drawing bounds possible assemblies. The calibrated gauge bounds one observed gap under its measurement assumptions.',
  glossary:[['Datum','A reference used to locate or measure a feature.'],['Tolerance stack','The combined effect of several dimensional variations on one requirement.'],['Bias','A systematic shift in an indication relative to its reference.'],['Residual bound','The assumed maximum magnitude of remaining measurement error after correction.']]
},
{
  id:'12-03',
  objective:'Check whether a printed body can fit the slot and leave enough space for full perimeter paths.',
  encounter:'A centered pocket holds the electronics. The narrow side walls have to carry four continuous perimeter paths. The carriage also needs room to move inside a machined guide.',
  prediction:d('The slicer cannot fit the fourth perimeter. If you make the body wider, which other requirement comes under pressure?','Minimum sliding clearance.','Maximum allowed looseness.','A larger body occupies more of the opening. It gives the wall extra material while narrowing the tightest gap.','Keep the frame width fixed and follow the outside face of the carriage.'),
  investigate:'Reset the experiment. Record Wall margin and both clearance limits. Try Narrower paths. Reset again and try Wider CAD body. Each time, compare against the original four-path design with its 36.20 mm pocket.',
  explain:[
    'The CAD dimension is the width sent to the process. We assume the mean printed width equals that width after shrinkage. The print bound limits the variation around that assumed mean. Only measurements could establish the actual mean.',
    'A centered pocket leaves one wall on each side. For the path check, use the smallest printed body and the largest allowed pocket. Half of the leftover width is available on each side.',
    'A cutting process has its own space budget. A straight end mill cutting from one face must reach the pocket floor. Its radius cannot exceed the inside corner radius in plan view. With a symmetric cutting kerf, offset the tool centerline half the cut width toward the scrap on each edge.',
    'Path pitch is the effective space budget for one finished perimeter in this simplified exercise. A real slicer accounts for overlap, corners and variable width. Verify the actual toolpath before accepting a small positive margin.'
  ],
  reason:d('A wall has room for 3.96 of the specified fixed pitches. Can it satisfy a requirement for four complete paths at that pitch?','No. The four-path width exceeds the available wall.','Yes. The count rounds to four.','A continuous fourth path still needs its full width. A variable-width process would change the assumption and needs its own check.','Compare the length occupied by four full pitches with the available wall in millimeters.'),
  example:{
    brief:'Print a 39.94 mm CAD body with 0.60% shrinkage and ±0.06 mm width variation. Allow a 36.10 mm centered pocket and four 0.44 mm pitches. Check clearance in a 40.00 ± 0.02 mm slot against 0.10–0.42 mm. What wall margin remains on each side after all four paths?',
    estimate:'Shrinkage removes roughly 0.24 mm. A finished width near 39.7 mm leaves about 1.8 mm per wall, close to the four-path requirement.',
    model:'The finished pocket dimension is already its permitted maximum. Shrinkage applies to the CAD outside dimension. All checks use the same room temperature.',
    steps:[
      'Mean printed width = 39.94 × 0.994 = 39.70036 mm. The extreme widths are 39.64036 and 39.76036 mm.',
      'Minimum wall = (39.64036 − 36.10) / 2 = 1.77018 mm.',
      'Four pitches consume 4 × 0.44 = 1.76000 mm. The remaining wall margin is 0.01018 mm per side.',
      'The tight gap is 39.98 − 39.76036 = 0.21964 mm. The loose gap is 40.02 − 39.64036 = 0.37964 mm.'
    ],
    result:'The size limits allow all four paths and keep the total gap within bounds. With just over 10 µm of spare wall, inspect the proposed toolpath at the pocket corners.',
    check:'The gap interval spans 2 × (0.02 + 0.06) = 0.160 mm. At the wall limit, 1.77018/4 ≈ 0.4425 mm is available per pitch. Moving up to 0.45 mm would lose the fourth full path.'
  },
  finish:{prompt:'The smallest body is 39.62 mm wide. A centered pocket can reach 36.18 mm. Four equal path pitches must fit in each wall. What is the largest pitch allowed?',unit:'mm',answer:.43,tolerance:.0005,hint:'The spare width is shared by two walls and each wall carries four pitches.',solution:'Divide the available 3.44 mm by eight pitches across the two walls. Each pitch may occupy at most 0.430 mm.'},
  setup:d('The pocket center may drift by 0.08 mm to either side. Which wall check accommodates that position error?','Subtract 0.08 mm from the centered minimum wall.','Subtract 0.04 mm from each wall.','A shift of the whole pocket makes one wall thinner by the full shift and the other thicker by the same amount.','Sketch the left pocket edge before and after a shift to the left.'),
  reflect:'Which dimension would you change first if the wall budget failed while the outer body already used its full clearance allowance?',
  takeaway:'Use the smallest body to check wall space and excessive play. Use the largest body to check binding.',
  glossary:[['CAD width','The outside dimension specified in the digital part.'],['Shrinkage','Fractional reduction in a dimension during the assumed process.'],['Path pitch','Effective space reserved for one perimeter in the wall budget.']]
},
{
  id:'12-04',
  objective:'Reject a suspect expansion model using comparison data, then test a proposed design across its uncertainty bounds.',
  encounter:'Two expansion models match the gap of a reference carriage at room temperature. One assumes the same expansion rate for both parts. The other uses separate rates. You have one more test to distinguish them.',
  prediction:d('Which observation would best separate two expansion models that share the same starting dimensions?','A new gap reading after a known temperature rise.','A more precise gap reading at the starting temperature.','Both models have the same intercept at the reference temperature. Their different slopes become visible after a temperature change.','At a temperature change of zero, what happens to every expansion term?'),
  investigate:'Reset the experiment. Compare Frame coefficient for both and Separate coefficients. Note the largest fixture residual. Now reduce only CAD outside width to 39.90 mm. Does that change the residual or the minimum service gap? In Explain, open Simulated fixture at four temperatures.',
  explain:[
    'Verification asks whether the code implements the intended equations. Here we can use a zero-change check and a hand calculation. In a mesh model, refine the grid and track whether the predicted gap converges. A converged answer can still reflect a poor physical assumption.',
    'The reference fixture uses known starting dimensions. Its residual is the predicted gap change minus the simulated change. Compare the magnitude at each temperature with the stated error bound. Positive and negative misses can cancel in a simple average.',
    'An error bound can leave several coefficients consistent with the data. For each reading, solve for the smallest and largest possible coefficient. Keep the overlap of those intervals. A larger temperature rise narrows each interval when the absolute error bound stays fixed.',
    'The production check asks whether every allowed assembly can run across the service temperatures. It includes variation around your chosen coefficient. The separate sensitivity check also includes uncertainty about which coefficient the fixture supports.',
    'The reference readings are simulated. A miss beyond the error bound can rule out a proposed coefficient under the model assumptions. Agreement leaves several coefficients possible. A release decision still needs independent physical evidence.'
  ],
  reason:d('The engineer chooses a coefficient using all four samples and then claims the same four points independently validated it. What additional evidence would help most?','A held-out carriage tested under a specified temperature program.','More decimal places in the fitted residuals.','A fresh trial tests a prediction whose inputs were fixed before seeing the result. Extra digits on the calibration data add no independent information.','Which evidence was unavailable when the coefficient was chosen?'),
  example:{
    brief:'Test a printed part’s thermal expansion rate of 78 µm/(m·K) against four simulated observations. At 20 °C a 39.74 mm tongue slides in a 40.00 mm slot. The frame’s thermal expansion rate is 23 µm/(m·K). Does a 39.91 mm CAD width guarantee at least 0.10 mm clearance at 60 °C for every allowed assembly?',
    estimate:'The tongue grows about 55 parts per million per kelvin faster than the frame. Over 40 K and almost 40 mm the gap should shrink by roughly 0.088 mm.',
    model:'Use linear free expansion. Fixture changes at 30, 40, 50 and 60 °C are −0.023, −0.046, −0.069 and −0.091 mm, each with a ±0.005 mm bound. Production uses 0.50% shrinkage, ±0.08 mm print size, ±3 µm/(m·K) expansion rate and a 40.00 ± 0.02 mm slot.',
    steps:[
      'Fixture change per kelvin = (40.00 × 23 − 39.74 × 78) × 10⁻⁶ = −0.00217972 mm/K.',
      'For temperature rises of 10, 20, 30 and 40 K, predicted changes are about −0.02180, −0.04359, −0.06539 and −0.08719 mm.',
      'The largest absolute residual is 0.0038112 mm at 60 °C. All four comparisons fit within 0.005 mm.',
      'Invert the fixture calculation. For a rise ΔT in K and gap change g in mm, the tongue coefficient in µm/(m·K) is (40 × 23 − 10⁶g/ΔT)/39.74. Use both ends of each ±0.005 mm interval.',
      'At nominal dimensions and the proposed rate, the hot gap is 40 × 1.00092 − 39.91 × 0.995 × 1.00312 ≈ 0.20245 mm. Check the tightest pair separately.',
      'For production, the largest tongue at room temperature is 39.91 × 0.995 + 0.08 = 39.79045 mm. Use the fastest allowed rate, 78 + 3 = 81 µm/(m·K).',
      'At 60 °C the tight gap is 39.98 × 1.00092 − 39.79045 × 1.00324 ≈ 0.097411 mm.'
    ],
    result:'The fixture check passes and the nominal assembly clears. The tightest allowed assembly falls about 2.59 µm short of the 0.10 mm minimum. The drawing cannot guarantee the gap.',
    check:'The four readings allow about 68.44–93.61, 74.74–87.32, 76.83–85.22 and 77.25–83.54 µm/(m·K) respectively. Their overlap includes 78. Keep the unrounded bounds for decisions. For example, 77.25 is just outside the overlap. Rounding inward to three decimal places gives 77.253–83.543 µm/(m·K). At 20 °C alone, every coefficient predicts the same starting gap.'
  },
  finish:{prompt:'At a held-out temperature a model predicts a gap change of −0.083 mm. The comparison reading is −0.090 mm with a ±0.005 mm bound. Give the signed residual, prediction minus observation.',unit:'mm',answer:.007,tolerance:.0001,hint:'Subtract the whole negative observation. A positive answer means the model left too much room.',solution:'−0.083 − (−0.090) = +0.007 mm. Its magnitude would exceed a ±0.005 mm bound.'},
  setup:d('The new service limit is 75 °C and the existing comparison data stop at 60 °C. What release check addresses the new risk directly?','Predict the tight clearance first, then hot-soak a separate tight pair to 75 °C and measure gap and running force.','Refit the model to the same 60 °C endpoint until its residual is exactly zero.','An extrapolation needs evidence in the new range. A hot test can reveal warping or changing material behavior missing from a linear coefficient.','Which test would expose a change that begins at 65 °C?'),
  reflect:'Which assumption would you challenge if independent hot measurements matched the predicted gap but the carriage still jammed?',
  takeaway:'A model can reproduce a reference test and still predict a failing design. Record both decisions and the limits of the evidence.',
  glossary:[['Residual','The signed difference between a prediction and the comparison reading.'],['Verification','Checking that the intended calculation is implemented and solved correctly.'],['Validation','Assessing how well a model represents the physical behavior needed for a stated use.'],['Extrapolation','Predicting outside the tested range.']]
}
] satisfies Guides
