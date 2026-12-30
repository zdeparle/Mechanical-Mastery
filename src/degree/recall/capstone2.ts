import figures09 from '../figures/returns/capstone2/09'
import figures11 from '../figures/returns/capstone2/11'
import {discrete} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:4, objective:"Trace a build change to the union of affected evidence and preserve records for the configuration that produced them.",
    checks:[
      decide("A scan run names the software and mount but omits which of two incompatible distortion maps was active. The raw image survives. Which action can support a registration claim for a known map without rewriting the history of that run?", [
          ["Label the run with the newer map because it is preferred now.","A present preference cannot identify a setting used earlier."],
          ["Use the map that gives the smaller error and call it the original.","Choosing a map after seeing the result changes the analysis and provides no evidence of the original setting."],
          ["Retain the unknown setting and issue a separate traceable reduction.","The new analysis can use a documented map if the raw data permit. The historical configuration stays unresolved."],
        ], 2, "Separate reproducing a calculation on preserved data from identifying a past device setting.", [
          text("A new computation can document its own input, map, software and residual checks. It cannot establish which map the device used previously."),
          text("Preserve the original run and record the new result under its actual conditions. Review any acquisition effects that reprocessing cannot recover."),
        ], "If the missing map changed acquisition itself, a new controlled run could be necessary even when the old file survives."),
      discrete(numerical("An archive build has 48 verification cases. A firmware revision affects 19 and a camera change affects 14. Eight cases appear on both lists. If the lists are complete, how many cases fall outside this combined change scope?",
        "Unaffected cases", "", 23, .01,
        "Count the union of the two lists before taking its complement.", [
          text("Adding list sizes gives 33 entries but counts the eight shared cases twice. The union contains 25 distinct cases."),
          text("Subtracting from the 48 total leaves 23 outside the two lists."),
        ], "The partition contains 11 firmware-only, 6 camera-only, 8 shared and 23 outside. Their sum is 48.",
        [[15, "This subtracts both list totals from 48 without restoring the cases counted twice."]]),{count:['case','cases','test','tests']}),
    ]
  },
  {
    week:"02", anchor:1, objective:"Distinguish common measurement error from independent contributions in a matched-part inspection.",
    checks:[
      {...numerical("Two support pads read +11 and +2 μm relative to one reference. Each indication includes the same unknown additive reference shift bounded by ±5 μm and its own independent residual bounded by ±2 μm. What largest absolute height mismatch fits these readings?",
        "Mismatch bound", "μm", 13, 0,
        "Write each indication as true deviation plus the same shift plus its own error.", [
          text("Subtract the two readings. The 9 μm indicated mismatch contains no common shift, since it enters both measurements equally."),
          text("The separate residuals can differ by as much as 4 μm. The largest true absolute mismatch is 9 + 4 = 13 μm."),
        ],
        "Opposite residuals of −2 and +2 μm attain the upper bound. The reference shift can still matter for individual heights.",
        [[23, "This charges the same additive reference shift twice with opposite signs. The difference cancels it exactly."]]),context:"length limit",
        limitFeedback:{
          below:"A larger mismatch is possible. Assign the independent residuals opposite signs while keeping the common reference shift identical.",
          above:"Those readings cannot support such a large mismatch. Cancel the shared shift before combining independent residual bounds.",
        }},
      decide("Two supports give an acceptable difference on a common gauge, but the gauge’s absolute zero has shifted by an unknown amount. Both individual support heights also have mandatory absolute limits. Which conclusion survives a common additive shift?", [
          ["The height difference can remain valid.","A common zero error cancels in the difference, while individual height decisions may still change."],
          ["Both individual heights must pass if they match.","Two equally high supports can match each other while exceeding an absolute limit."],
          ["The difference must be wrong by twice the zero shift.","That would require opposite errors, rather than a common additive zero."],
        ], 0, "Apply the same hypothetical offset to both readings.", [
          text("Subtracting the shifted readings removes the common term. This preserves the comparison if the remaining errors are controlled."),
          text("An absolute height still includes the unknown offset. Restore an independent reference before issuing those individual decisions."),
        ], "Even a perfect zero difference is compatible with two identical out-of-tolerance heights."),
    ]
  },
  {
    week:"03", anchor:1, objective:"Audit the identity and multiplicity of stored rows separately from file length.",
    checks:[
      decide("A receiver must store exactly the integer row identities 0 through 999 once each, in ascending order. The file length and first and last identities match. Which test is sufficient for that identity and order requirement?", [
          ["Verify the sum of all stored row identities.","A duplicate and an omission can be balanced by another pair, preserving the sum."],
          ["Compare each row’s decoded identity to its zero-based position.","Together with the known length, this checks every expected identity exactly once and in order."],
          ["Sample ten central rows and verify their identities.","An error in an unexamined interval can leave the sample unchanged."],
        ], 1, "State the exact invariant for the row occupying position j.", [
          text("At every position j, the required identity is j. The file has the right length, so a check at all positions tests all expected identities."),
          text("A sum can conceal permutations as well as certain paired losses and repeats. A partial sample leaves gaps in coverage."),
        ], "This test validates the identity sequence. Independent content checks are still needed for correct image data."),
      discrete(numerical("A test file contains 2400 rows, each labeled with a valid identity from a required set of 2400. Exactly four distinct identities occur twice and one other occurs three times. All other observed identities occur once. How many required identities are missing?",
        "Missing identities", "", 6, .01,
        "A repeated identity occupies one valid slot and some extra slots.", [
          text("Each of the four double occurrences takes one extra slot. The triple occurrence takes two extra slots."),
          text("The six extra slots leave room for only 2394 distinct identities, so 6 required identities are absent."),
        ], "Replacing just one excess copy from the triple group would still leave a duplicate behind.",
        [[5, "Five different identities repeat, but the triple occurrence contributes two extra copies."]]),{count:['identity','identities','identifier','identifiers']}),
    ]
  },
  {
    week:"04", anchor:1, objective:"Correct a fresh observation by inverting the calibrated relation and keep validation evidence outside the fit.",
    checks:[
      numerical("A coordinate calibration gives an indication of 0.040 mm at a 0 mm standard and 200.140 mm at a 200 mm standard. Assume indication is affine in true position. What corrected position belongs to a new indication of 80.080 mm?",
        "Corrected position", "mm", 80, .0002,
        "Use the two standards to infer gain and offset before inverting the map.", [
          text("The offset is 0.040 mm. The gain is (200.140 − 0.040)/200 = 1.0005."),
          text("Subtract the offset and divide by the gain. The corrected coordinate is 80.040/1.0005 = 80.000 mm."),
        ], "Applying the forward relation returns 80.080 mm. Independent standards are still needed to test the affine assumption.",
        [[80.04, "This subtracts the zero error but leaves the scale factor in the reading."]]),
      decide("A two-mark linear correction matches both fitting marks. A separate middle mark shows a repeatable error above the comparison bound. What is the strongest immediate inference?", [
          ["The first two marks prove linearity over the entire field.","A two-parameter line fits two distinct coordinates exactly. That leaves no interior check."],
          ["The middle mark must have the wrong reference value.","A reference problem is one hypothesis. The correction model or measurement process could also explain the discrepancy."],
          ["The corrected chain has failed the independent check.","Preserve the result and investigate the reference, setup and mapping before making a full-field claim."],
        ], 2, "Separate an observed discrepancy from a diagnosis of its cause.", [
          text("The fitted endpoints are constraints used to choose the correction. They cannot test its adequacy between those coordinates."),
          text("The separate mark challenges the full chain at a new position. The mismatch requires investigation before accepting the current result."),
        ], "Adding the middle mark to a new fit changes its role. A new independent check would still be required."),
    ]
  },
  {
    week:"05", anchor:4, objective:"Use an independently checked decay envelope to set a settling interval and distinguish it from a zero crossing.",
    checks:[
      numerical("A fitted mode’s absolute error envelope falls from 96 μm to 24 μm in 0.18 s, measured from the start of the record. Assume a constant exponential decay rate valid through the planned observation. When will the fitted envelope first reach 3 μm after the start?",
        "Time from start", "s", .45, .001,
        "Express both reductions as counts of amplitude halvings.", [
          text("A factor of four in 0.18 s means a half-life of 0.09 s. The required factor from 96 to 3 is 32, or five halvings."),
          text("Five half-lives take 0.45 s from the start."),
        ], "Only 0.27 s is needed after the second observation. A separate trace should test the envelope prediction before using it as a wait time.",
        [[.27, "This is the additional duration after reaching 24 μm. The requested clock begins at 96 μm."]]),
      decide("A scan head’s measured error first crosses zero at 40 ms, then reaches an opposite peak of 22 μm at 51 ms. The requirement is to remain inside ±10 μm from the declared settling time onward. Which conclusion follows?", [
          ["The 40 ms crossing is too early to count as settling.","The later 22 μm peak exceeds the permitted band and directly contradicts the claimed settling time."],
          ["The first crossing confirms settling at 40 ms.","One point inside the band cannot establish what happens afterward."],
          ["The later peak confirms settling at 51 ms.","The peak still exceeds the band, and the later record is needed to locate permanent entry."],
        ], 0, "Search for a violation after the proposed settling time.", [
          text("The definition requires every subsequent error to stay inside the band. The 51 ms point is a counterexample for a claim at 40 ms."),
          text("It also prevents claiming settlement at 51 ms itself. Continue observing the decay or justify an upper envelope."),
        ], "A later crossing qualifies only if the subsequent motion remains bounded within tolerance for the required interval."),
    ]
  },
  {
    week:"06", anchor:1, objective:"Bound fault-response latency from an arbitrary event phase, counting the wait before the first observation.",
    checks:[
      decide("A simulated fault stays asserted. It must appear at four consecutive 5 ms polls before a latch sets immediately at the fourth detection. From the first detection alone, how much time passes to the latch?", [
          ["20 ms","This includes one polling period before the first detection. The stated clock begins at the first detection."],
          ["15 ms","There are three complete polling intervals between four observations."],
          ["10 ms","This reaches only the third qualifying observation."],
        ], 1, "Label the first detection as time zero.", [
          text("The four qualifying samples arrive at 0, 5, 10 and 15 ms on this clock."),
          text("The fourth sample sets the latch 15 ms after the first. A clock started at physical fault onset could include another partial interval."),
        ], "For a rule requiring just one detection, this particular delay would be zero."),
      {...numerical("A simulated persistent fault begins at an unknown phase of a 3 ms polling schedule. Two consecutive detections are required. After the second detection, command dispatch takes at most 4 ms and modeled actuator response a further 7 ms. Find the least uniform upper bound on total delay from onset, allowing worst cases together.",
        "Delay bound", "ms", 17, 0,
        "A fault can appear just after a poll. Include that initial wait.", [
          text("The first detection can take nearly 3 ms. The next needs another 3 ms. The two downstream delays total at most 11 ms."),
          text("The sum gives a 17 ms bound on this modeled response."),
        ],
        "A fault arriving just before a poll may need only about 14 ms with the same downstream delays. The bound covers both phases.",
        [[14, "This starts the clock at first detection. The physical event may occur almost a full polling period earlier."]]),context:"specified limit",
        limitFeedback:{
          below:"A fault just after a poll can take longer than this. Reserve time for both detections, then add dispatch and response.",
          above:"This covers more delay than the model allows. Start just after a poll and count the intervals to the second detection.",
        }},
    ]
  },
  {
    week:"07", anchor:3, objective:"Bracket a block of qualification data with reference checks and identify which observations lose traceability.",
    checks:[
      discrete(numerical("A rehearsal completes 48 runs. The reference passes before run 1 and immediately after runs 12 and 24. It fails immediately after run 36. A documented restoration and passing check precede run 37, and the final reference passes after run 48. The rule quarantines every run between the last good check and the failed check. How many runs remain outside quarantine?",
        "Runs outside quarantine", "", 36, .01,
        "Identify the exact sequence numbers inside the suspect interval.", [
          text("The check after run 24 was good. Runs 25 through 36 lie in the failed bracket. The restored reference begins a new bracket before run 37."),
          text("Twelve runs are quarantined, leaving 48 − 12 = 36 outside that interval."),
        ], "The 24 earlier runs and 12 later runs add to 36. They still need their ordinary test criteria checked.",
        [[12, "This counts the suspect runs. The requested number is the complement in the 48-run record."]]),{count:['run','runs']}),
      decide("A position gauge fails its closing reference check after a qualification block. There is no evidence of when the drift began. An independent clock passed its own checks. It timed each cycle between hardware pulses generated without the position gauge. The plan qualifies duration and position separately. Which use of the block is defensible?", [
          ["Apply the closing gauge offset to each position and retain both claims.", "The closing error alone cannot establish the offset during each earlier run."],
          ["Invalidate the timing results because they share the same run numbers.", "A shared run number links records. The timing chain has separate triggers, a clock and its own reference evidence."],
          ["Retain the timing evidence and hold the position claim for resolution.", "The failed check affects only one measurement chain under the stated plan. The timing data retain independent support."],
        ], 2, "Trace each claim to its sensor, trigger and reference checks.", [
          text("The position history can include measurements affected by drift. Bracketing checks cannot recover the error at each instant."),
          text("The clock and trigger records have no dependency on the suspect gauge. Preserve them for the duration review while withholding the position conclusion."),
        ],
        "If the clock stopped on a threshold from the drifting gauge, the timing evidence would also need review."),
    ]
  },
  {
    week:"08", anchor:2, objective:"Distinguish repeatability about a mean from absolute deviation at a fixed field location.",
    checks:[
      decide("A fixed fiducial produces signed residuals of +32, +33 and +34 μm on three independent passes. A second location gives −1, 0 and +1 μm. Which comparison is supported by these samples?", [
          ["The first location repeats less closely because every value is larger.","Subtracting each location’s own mean leaves the same set of deviations."],
          ["The sample spreads match but the means differ.","The first location is translated by 33 μm relative to the second. This changes the mean while preserving spread."],
          ["The locations have matching absolute accuracy.","Their signed offsets differ substantially despite equal sample spread."],
        ], 1, "Compare what changes under the addition of one constant to every observation.", [
          text("The two means are +33 and 0 μm. Relative to those means each sample has deviations −1, 0 and +1 μm."),
          text("Both sample standard deviations are 1 μm. The first location has a substantial observed offset that a repeatability metric alone would miss."),
        ], "A software correction for that offset would need a defined fitting method and independent verification."),
      numerical("A scanner repeats a fiducial check. Five independent forward passes give signed residuals of +3, +6, +8, +10 and +13 μm. One reverse pass gives +20 μm. Estimate forward-pass repeatability as the sample standard deviation about the forward mean, using divisor n − 1.",
        "Forward standard deviation", "μm", 3.8078865529319543, 0.005,
        "Which passes reproduce the direction named in the repeatability claim?", [
          text("Keep the five forward passes. Their mean is +8 μm. The reverse pass samples a different operating condition."),
          text("The forward deviations are −5, −2, 0, +2 and +5 μm. Their squared sum is 58 μm²."),
          text("Divide by the four remaining degrees of freedom before taking the square root.", String.raw`s=\sqrt{58/4}\ \mathrm{\mu m}\approx 3.808\ \mathrm{\mu m}`),
        ],
        "Subtracting a common zero correction would move the mean but preserve this spread. A separate set of reverse passes could test for a direction effect.",
        [[5.966573556070519, "Including the reverse pass changes both the mean and the spread. The requested population consists only of forward passes."]]),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:3, objective:"Distinguish exposure motion from signed end-to-end displacement during a transient.",
    checks:[
      numerical("An optical head moves at +40 mm/s for the first 0.30 ms of an exposure and −20 mm/s for the final 0.20 ms in an idealized trace. The review metric is the span between the largest and smallest positions reached while open. Find that span.",
        "Position span", "μm", 12, .01,
        "Track position at the start, reversal and finish separately.", [
          text("Taking the start as zero, forward travel reaches +12 μm. The return then removes 4 μm, ending at +8 μm."),
          text("The smallest position is zero and the largest is +12 μm. The full span is 12 μm."),
        ], "Net displacement is 8 μm and total path length is 16 μm. Neither equals the position span for this reversal.",
        [[8, "The closing coordinate misses the earlier turning point. The metric compares the two extreme positions."]]),
      decide("Two samples give the same opening and closing position of a moving head. During the 0.50 ms interval an independent bound limits speed magnitude to 60 mm/s. Assume a velocity jump is permitted at a reversal. What is the greatest possible absolute excursion from the starting position?", [
          ["15 μm","Any excursion must be followed by a return. Half the available path length is the largest one-sided reach."],
          ["30 μm","Using the entire time to move away leaves no time to return to the original position."],
          ["Zero","Equal endpoints permit an out-and-back path."],
        ], 0, "At the farthest point the head still needs to cover the same distance home.", [
          text("At most 60 × 0.50 = 30 μm of path can be traveled. An excursion d requires at least 2d of path."),
          text("An ideal symmetric out-and-back motion attains 15 μm with an instantaneous change of direction in this bounded-speed model."),
        ], "A finite acceleration bound could lower the attainable peak. The endpoint data alone would supply no finite bound."),
    ]
  },
  {
    week:"10", anchor:1, objective:"Use a difference of effects to test additivity across load and temperature conditions.",
    checks:[
      decide("At one location, heavier load adds 14 μm to signed error when cool and 14 μm when warm. Warming shifts both readings by −9 μm. What interaction contrast, defined as warm load effect minus cool load effect, follows?", [
          ["−9 μm","That is the thermal main effect. It shifts both load conditions equally."],
          ["+14 μm","That is the common load effect, present at both temperatures."],
          ["Zero","The difference between the load effects vanishes even though each factor changes the result."],
        ], 2, "Compare the load changes within each temperature first.", [
          text("The two load effects are each +14 μm. Their contrast is 14 − 14 = 0 μm."),
          text("These four means fit an additive pattern at the observed settings. They do not establish additivity throughout an untested range."),
        ], "A change in only the warm heavy point would change this contrast by the same signed amount."),
      numerical("At a fixed chart corner signed errors are +12 μm for cool-light, +30 μm for cool-heavy and −4 μm for warm-light. The warm load effect minus the cool load effect equals +9 μm. Recover the signed warm-heavy error.",
        "Warm-heavy residual", "μm", 23, .01,
        "Use the given interaction to reconstruct the effect of load under warm conditions.", [
          text("The cool load effect is 30 − 12 = 18 μm. The warm load effect must therefore be 18 + 9 = 27 μm."),
          text("Add this effect to the warm-light baseline of −4 μm. The missing point is +23 μm."),
        ], "The warm-minus-cool change is −16 μm for light and −7 μm for heavy. Their difference is again +9 μm.",
        [[14, "This imposes equal load effects at both temperatures. The supplied contrast explicitly adds 9 μm in the warm condition."]]),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:1, objective:"Separate a uniform alignment shift from a small rotation using changes at two distinct offsets.",
    checks:[
      numerical("For a fixture revision, signed lateral change in μm follows d = t + bθ, where t is a uniform shift in μm, b is offset in millimeters and θ is small rotation in milliradians. Measurements give +5 μm at 20 mm and +17 μm at 100 mm. Estimate the uniform shift t.",
        "Uniform shift", "μm", 2, .01,
        "Infer the slope from the change between the two measurements, then extrapolate to zero offset.", [
          text("The slope is (17 − 5)/(100 − 20) = 0.15 μm/mm, equivalent to 0.15 mrad."),
          text("Subtract the rotation term at 20 mm. The common shift is 5 − 20 × 0.15 = +2 μm."),
        ], "At 100 mm the model predicts 2 + 100 × 0.15 = 17 μm. A third location could test the rigid-motion assumption.",
        [[5, "The nearer reading is still 20 mm from the chosen origin. It includes a rotational contribution."]]),
      decide("A team suspects a load-dependent rigid translation and a small yaw. It can measure a signed lateral shift repeatedly, always at the same nonzero offset. Assuming no other information, what test would separate the two contributions?", [
          ["Repeat at that one offset until random scatter is negligible.","More repetitions improve precision of a single combination. They add no independent geometric information."],
          ["Measure a second distinct offset under the same load change.","Two lever arms provide different sensitivities to the same rotation while preserving the shared translation."],
          ["Use the same offset and discard negative shifts.","Discarding signs loses evidence and leaves the same geometric ambiguity."],
        ], 1, "Write one linear equation per measurement location.", [
          text("At one offset b, every repeat estimates t + bθ. Many pairs of t and θ give exactly that value."),
          text("A different offset supplies a second equation. Their difference isolates rotation and then either equation gives translation."),
        ], "Symmetric offsets are useful because the mean estimates translation and the difference estimates the rotational contribution."),
    ]
  },
  {
    week:"12", anchor:1, objective:"Separate first-pass success, final accepted output and the workload caused by retries.",
    checks:[
      decide("A workflow pilot completes 24 distinct jobs. Six need a second attempt before acceptance. The other 18 pass immediately. Each retry is successful. Which fraction is the first-pass yield?", [
          ["18/24","Eighteen distinct jobs passed on their first attempt out of the 24 that started."],
          ["24/30","This uses all attempts, so it mixes initial work with recovery attempts."],
          ["24/24","This is final acceptance after rework. It does not describe success on the first try."],
        ], 0, "Assign one first-attempt outcome to each original job.", [
          text("The six recovered jobs count as first-attempt misses and later successes. The 18 immediate acceptances form the numerator."),
          text("The denominator remains 24 distinct starts. First-pass yield is 75%."),
        ], "A 100% final yield can coexist with a substantial retry burden."),
      numerical("A pilot starts 50 unique records. Exactly 80% pass on the first attempt. Every remaining record receives one retry, and eight of those retries succeed. Across all first attempts and retries, what is the elapsed time per accepted unique record if the complete block lasts 64 min?",
        "Time per accepted record", "s", 80, .02,
        "Count the distinct records that reach final acceptance, including successful retries only once.", [
          text("Forty jobs pass initially and eight more succeed on retry. The complete block therefore delivers 48 accepted records."),
          text("Divide the full 3840 s by 48 to obtain 80 s per accepted record."),
        ], "The two unresolved records consumed time but add nothing to accepted output. The average over all 60 attempts would answer another question.",
        [[64, "This divides elapsed time by 60 attempts. The denominator for delivered service is 48 accepted unique records."]]),
    ]
  },
  {
    week:"13", anchor:2, objective:"Calculate observed service availability from the union of outage intervals within the required window.",
    checks:[
      numerical("A station is required for 360 min. Service is unavailable from minute 50 to 78 and from minute 68 to 92 for separate faults. A later 12 min outage occurs within the same window without overlap. Find the observed percentage of required time available.",
        "Observed availability", "%", 85, .005,
        "Merge overlapping intervals before adding unavailable minutes.", [
          text("The first two faults form one continuous outage from minute 50 to 92, or 42 min. The later outage brings total downtime to 54 min."),
          text("The station is available for 306 of the required 360 min. That is 85%."),
        ], "A minute with two unresolved faults remains one unavailable minute. Summing repair durations alone would count ten minutes twice.",
        [[100*(360-28-24-12)/360, "This sums all fault durations separately. The period from minute 68 to 78 contributes to both fault records but only once to downtime."]]),
      decide("A one-shift availability report excludes a 30 min wait for a replacement cable even though the station was required and could not operate. The stated metric counts every unavailable minute inside the required shift. What should be revised?", [
          ["Change the required window to begin after the repair.","That would remove required service time from the denominator after seeing the result."],
          ["Keep the wait outside the record because no technician was working.","A service interruption can continue while no repair labor is active."],
          ["Include the wait in downtime and identify its cause separately.","The station was unavailable during required time. A separate cause code can preserve the distinction between repair and waiting."],
        ], 2, "Decide whether the metric describes customer access or technician workload.", [
          text("The defined availability uses time ready for required service. The user cannot obtain that service during the wait."),
          text("Count the wait once in downtime. Label waiting and active work separately so the service team can evaluate both."),
        ], "A planned exclusion outside the required window would be a different case and should be documented before the observation."),
    ]
  },
  {
    week:"14", anchor:3, objective:"Separate a missing proof of compliance from a demonstrated violation when a guarded margin is negative.",
    checks:[
      decide("A release rule requires actual duration at most 18.00 s. The longest reported run is 17.98 s and absolute measurement error can reach 0.05 s. The entire admissible interval must meet the limit for approval. What status is supported for this run?", [
          ["Approve because the indication is below the limit.","The upper possible duration exceeds 18.00 s under the declared error bound."],
          ["Withhold approval because the result straddles the limit.","Both passing and failing true durations remain possible. The rule requires full containment."],
          ["Declare a proven physical exceedance.","The actual duration could also lie below the limit. A failed guard does not establish which side it occupied."],
        ], 1, "Compare both ends of the possible true-duration interval with the rule.", [
          text("The duration lies between 17.93 and 18.03 s. The upper endpoint prevents approval under the stated decision rule."),
          text("The lower endpoint still allows physical compliance. Resolve the uncertainty without rewriting the original result."),
        ], "An independently justified error bound of 0.02 s would put the upper endpoint exactly on the inclusive limit."),
      {...numerical("A release review requires the guarded upper bound on peak rise to stay at or below 2.00 K on every pass. Pass A reports 1.83 K with comparison allowance 0.09 K. Pass B reports 1.78 K with comparison allowance 0.17 K. Each also needs a common additive allowance for missing a local peak. What is the largest common missed-peak allowance that leaves both passes inside the rule?",
        "Allowable missed peak", "ΔK", 0.05, 0,
        "The highest reading may have a smaller uncertainty than another reading. Compute each guarded margin first.", [
          text("Before the local-peak term, A has 2.00 − 1.83 − 0.09 = 0.08 K left. B has 2.00 − 1.78 − 0.17 = 0.05 K left."),
          text("The shared allowance must fit the tighter margin. At 0.05 K, B reaches 2.00 K and A reaches 1.97 K."),
        ],
        "A larger allowance would leave B unverified. This calculation sets a target for the measurement method. Its actual peak error still needs evidence.",
        [[0.08, "This uses only the highest indicated rise. The other run has a larger comparison allowance and controls the common bound."]]),context:"specified limit",
        limitFeedback:{
          below:"Both passes still have thermal reserve. Subtract each guarded result from the cap and inspect the smaller remainder.",
          above:"One guarded result would exceed the cap. Apply the proposed allowance to each pass individually and check both.",
        }},
    ]
  },
] satisfies RecallPair[]
