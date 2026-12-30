import figures05 from '../figures/returns/capstone1/05'
import figures08 from '../figures/returns/capstone1/08'
import figures09 from '../figures/returns/capstone1/09'
import figures14 from '../figures/returns/capstone1/14'
import {discrete,reported} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:4, objective:"Translate a service need into a budget per accepted, correctly linked record, including the effort spent on retries.",
    checks:[
      {...numerical("A drawing desk has a 75 min block to deliver 45 distinct checked records. Initial setup consumes 6 min. A trial plan budgets one 30 s retry for every five accepted records, exactly nine retries here. Everything is serial. What largest average time is available for the first pass on each record, including its initial check?",
        "First-pass allowance", "s", 86, 0,
        "Reserve the setup and all planned retry time before dividing by the number of first passes.", [
          text("The block contains 4500 s. After 360 s of setup and 270 s of retries, 3870 s remain for 45 initial attempts."),
          text("Dividing gives 86 s per first pass. This is a planning allowance under the given retry count."),
        ],
        "Forty-five times 86 plus 270 and 360 recovers the entire 4500 s block.",
        [[92, "This removes setup but allocates all remaining time to first passes. The nine planned retries still share the block."]]),context:"specified limit",
        limitFeedback:{
          below:"That schedule leaves some time unassigned. Reserve setup and the full retry block before sharing the rest among first passes.",
          above:"The block would run over. Multiply by the number of records, add setup and all retries, and compare with the block length.",
        }},
      decide("A digitizing pilot records more images per hour after a software change. Operators now spend longer correcting links between images and drawing revisions. Which outcome best tests whether the archive actually receives more usable work?", [
          ["The raw image rate during camera operation","This omits handling, review and the cost of fixing an incorrect link."],
          ["The percent of images that need no crop","Crop quality matters, but it cannot establish revision identity or total service time."],
          ["Distinct accepted records per staffed hour including corrections","This counts the service the archive receives and the labor needed to provide it."],
        ], 2, "Define the completed item at the receiving end of the process.", [
          text("An image without a verified revision link needs more work before it is an accepted archive record."),
          text("Count each completed item once and include setup, checking and correction in the same time boundary across both methods."),
        ], "A faster camera can raise raw image rate while usable records per staffed hour fall."),
    ]
  },
  {
    week:"02", anchor:1, objective:"Distinguish cell counts, sample locations and task evidence in a spatial acquisition requirement.",
    checks:[
      decide("A requirement specifies one sample at each equal-width cell center, with the complete 80 mm strip covered by 800 cells. Which pair gives the first and last sample positions measured from the left edge?", [
          ["0.05 and 79.95 mm","Each sample sits half a 0.10 mm cell inside its adjacent boundary."],
          ["0 and 80 mm","Those are strip boundaries. Including both as sample points changes the sampling convention."],
          ["0.10 and 80 mm","These are the right edges of the first and last cells, shifted half a cell from their centers."],
        ], 0, "Draw the edges and center of just the first cell.", [
          text("The cell width is 80/800 = 0.10 mm. The first center is half this distance from the left edge."),
          text("The last center is half a cell inside the right edge, so its coordinate is 80 − 0.05 = 79.95 mm."),
        ], "The distance between centers spans 799 pitches, even though the cell boundaries span 800."),
      discrete(numerical("Across a 286 mm inspection strip, the specification now places one sample at each boundary and equally spaced samples between. The largest permitted center-to-center gap is 0.12 mm. What minimum total number of samples covers both endpoints?",
        "Total samples", "", 2385, .01,
        "Count intervals first and then recover the number of endpoints.", [
          text("The required interval count is at least 286/0.12 ≈ 2383.33. Round up to 2384 equal intervals."),
          text("With a sample at each endpoint, add one. A total of 2385 samples is required."),
        ], "With only 2384 samples, 2383 gaps at the maximum pitch would cover at most 285.96 mm.",
        [[2384, "This is the interval count. Sampling both boundaries requires one more point than the number of intervals."]]),{count:['sample','samples']}),
    ]
  },
  {
    week:"03", anchor:3, objective:"Separate the timing effect of a new process from learning and job-to-job variation.",
    checks:[
      numerical("For three archive sheets, old and new handling times in seconds are (96, 83), (125, 113) and (88, 94), each listed old first. Each pair covers the same accepted work. Find the signed sample mean time saved per sheet, defined as old minus new.",
        "Mean time saved", "s", 19/3, .005,
        "Keep the sign on the sheet that took longer under the new process.", [
          text("The paired savings are +13, +12 and −6 s. A negative value represents a slower job."),
          text("The total is +19 s over three sheets. The mean is about +6.33 s per sheet."),
        ], "The new process takes 290 s in total against 309 s previously. This small sample does not establish a general improvement.",
        [[31/3, "Using absolute differences counts the slower job as another saving. Preserve the direction of each paired comparison."]]),
      decide("A matched crossover pilot compares two drawing checks. The second pass on a sheet always saves the same number of seconds through familiarity, whichever method goes second. Assume the same underlying method saving in both groups and no other order effect. Mean savings, defined as old time minus new time, are +11 s when the new method goes second and +3 s when it goes first. How much time does the new method itself save?", [
          ["4 s", "Half the difference between order groups measures the benefit of going second. It is distinct from the method saving."],
          ["7 s", "The second-pass benefit enters the two comparisons with opposite signs. Averaging the two means cancels it."],
          ["8 s", "The difference of the group means counts the familiarity benefit twice and removes the method effect."],
        ], 1, "Write the two observed savings as a common method effect plus or minus an order effect.", [
          text("Let the method saving be m and the second-pass benefit be b. Giving the new method the second pass gives m + b = 11 s. Giving the old method that benefit gives m − b = 3 s."),
          text("Adding the comparisons leaves 2m = 14 s. The estimated method saving is 7 s."),
        ],
        "A 4 s familiarity benefit reconstructs both group means. Unequal carryover across methods would require another model."),
    ]
  },
  {
    week:"04", anchor:2, objective:"Size a temporary buffer from the excess arrival rate and check whether it can drain between interruptions.",
    checks:[
      decide("A receiver pauses for one second every ten seconds while an acquisition head continuously sends 6 MB/s. During the other nine seconds the receiver can drain exactly 6 MB/s. The buffer begins empty. What happens over many repeats?", [
          ["The buffer resets to zero during each active interval.","At equal arrival and service rates the active interval cannot clear a backlog."],
          ["Six megabytes of buffer serves any number of repeats.","That capacity covers the first pause. The retained data remain when the second pause starts."],
          ["Backlog grows by 6 MB every ten seconds.","Each pause adds 6 MB. The subsequent active interval only keeps pace with new arrivals."],
        ], 2, "Count all incoming and all serviceable bytes over one complete period.", [
          text("The source sends 60 MB each period. The sink accepts at most 54 MB during that period."),
          text("The remaining 6 MB accumulates on each repeat. Any finite buffer eventually fills under this schedule."),
        ], "To recover the pause in nine seconds the active receiver would need at least 60/9 MB/s, before any extra overhead."),
      {...numerical("A line receiver normally clears queued data between slowdowns. For one 0.30 s slowdown it drains 2.0 MB/s while the head sends 800 lines/s with 3000 samples per line stored in two bytes each. Initially empty, what minimum payload buffer covers this interval? Use decimal MB and continuous rates without overhead.",
        "Buffer size", "MB", 0.84, 0,
        "Subtract the simultaneous drain rate before integrating the deficit.", [
          text("Each line contributes 6000 bytes, so arrival rate is 4.8 MB/s. The backlog grows at 4.8 − 2.0 = 2.8 MB/s."),
          text("Over 0.30 s the backlog reaches 0.84 MB, the maximum during the slowdown."),
        ],
        "Of 1.44 MB received, 0.60 MB has already left. Packet granularity and timing jitter would need separate allowances.",
        [[1.44, "That is the entire incoming volume. This receiver continues to drain while the slowdown lasts."]]),context:"specified limit",
        limitFeedback:{
          below:"The queue would outgrow that capacity before normal service resumes. Integrate arrivals minus departures during the slowdown.",
          above:"The buffer covers more than the maximum backlog. Keep subtracting the receiver’s continued drain through the slowdown.",
        }},
    ]
  },
  {
    drawings:figures05,
    week:"05", anchor:3, objective:"Check mosaic coverage after deducting shared overlaps and distinguish coverage from reliable registration.",
    checks:[
      {...reported(numerical("A proposed document mosaic uses four aligned image tiles, each 175 mm wide along X. Adjacent tiles share the same overlap and there is no cropping. What largest overlap per join still covers a continuous 610 mm width?",
        "Overlap", "mm", 30, 0,
        "Four tiles share three internal joins.", [
          text("Before overlaps their widths sum to 700 mm. Only 90 mm can be counted twice while preserving a 610 mm union."),
          text("Divide that allowance among three joins. Each can share 30 mm."),
        ], "One full tile plus three advances of 145 mm gives exactly 610 mm. This verifies coverage alone.",
        [[22.5, "This divides by the tile count. The first tile covers its full width before any join is made."]]), 'length limit'),limitFeedback:{"below": "That overlap gives more width than required. Count the joins and divide the excess tile width among them.", "above": "The repeated overlaps leave too little unique width. Subtract one shared strip for every adjacent pair."}},
      decide("A tiled image includes overlap bands containing perfectly periodic marks every 5 mm in X. There are several indistinguishable shifts by whole periods inside the search interval. Which addition would most directly resolve the X ambiguity?", [
          ["A unique fiducial shared by the two tiles","Its correspondence can distinguish shifts that place every repeated mark in the same relative position."],
          ["More pixels per period on the same pattern","Finer sampling can refine each candidate shift without telling one identical period from another."],
          ["A brighter exposure of the repeated marks","Higher contrast preserves the same translational ambiguity if the pattern is still periodic."],
        ], 0, "Ask what observation changes under a shift of exactly one period.", [
          text("A repeated band can produce several equally convincing alignments separated by 5 mm."),
          text("A shared feature with a unique identity selects the intended period. Then fine registration can refine the local alignment."),
        ], "A separate position estimate known tightly enough to isolate one period could also resolve the ambiguity."),
    ]
  },
  {
    week:"06", anchor:4, objective:"Track the ranking difference when a fixed amount of preference weight moves between two criteria.",
    checks:[
      decide("Two feasible concepts tie in their weighted score. A leads B by 12 service points and trails B by 8 installation points. All other weights stay fixed. A feasible weight of 0.05 moves from installation to service. Which concept leads now?", [
          ["B by 0.4 points","Decreasing the weight of a criterion favoring B reduces B’s advantage on that criterion."],
          ["A by 0.6 points","This accounts for the extra service weight but misses the reduction in B’s installation advantage."],
          ["A by 1.0 point","The service shift adds 0.60 to the A-minus-B gap and the installation shift adds another 0.40."],
        ], 2, "Use signed A-minus-B differences on both criteria.", [
          text("The gap changes by 12 × 0.05 on service and −8 × (−0.05) on installation."),
          text("These contributions add to +1.0 point. Starting from a tie that places A ahead."),
        ], "The total weight is unchanged. Moving the same amount in the opposite direction would favor B by one point."),
      {...numerical("Concept B trails A by 3.0 total points in a weighted sum. In the two criteria under discussion, B minus A equals +25 points for throughput and −15 for service access. At least 0.20 weight is available on access. What fraction of total weight must move from access to throughput to produce a tie? All scores remain fixed.",
        "Weight transferred", "", 0.075, 0,
        "The transferred share affects two differences in opposite directions.", [
          text("Call the weight transfer δ. The throughput contribution increases by 25δ. Reducing the access weight removes 15δ of disadvantage."),
          text("The gap closes at 40δ = 3, giving δ = 0.075. This fits inside the available weight."),
        ],
        "The two changes add 1.875 and 1.125 points, exactly removing the original deficit.",
        [[0.12, "This uses only the throughput improvement. Reducing the weight on access also moves the total toward B."]]),context:"specified limit",
        limitFeedback:{
          below:"B still trails A. Add the benefit of moving weight away from the criterion that favors A to the gain in throughput.",
          above:"B would lead A. Set the combined change from both shifted weights equal to the original shortfall.",
        }},
    ]
  },
  {
    week:"07", anchor:1, objective:"Time a complete preliminary pass by distinguishing serial closeout from operations that truly overlap.",
    checks:[
      numerical("A scanner starts with a 0.6 s setup. A 12 s image pass follows. A transfer taking 9 s starts exactly 5 s after the image pass begins and overlaps it without interference. A final 2 s verification starts only when both have finished. Find the signed time margin, defined as an 18 s limit minus total duration.",
        "Time margin", "s", 1.4, .005,
        "Put both finish times on a clock starting when the image pass begins.", [
          text("Image acquisition finishes at 12 s on this clock. Transfer finishes at 5 + 9 = 14 s. The final check must wait for the second finish."),
          text("Total time is 0.6 + 14 + 2 = 16.6 s. The signed margin is +1.4 s."),
        ], "Two seconds of transfer extend past image completion. Charging all nine after the image would overstate the duration.",
        [[3.4, "This treats transfer as entirely hidden beneath acquisition. Its delayed start leaves a two-second tail."]]),
      decide("A simulated pass predicts 1.5 s of time margin. It assumes file processing and sensor readout overlap fully, although both use one processor. What evidence most directly tests the claimed overlap?", [
          ["A faster run of each task by itself","Isolated service times cannot show contention when the tasks run together."],
          ["A synchronized concurrent trace with release, completion and queue times","This shows whether both tasks finish under shared-resource demand and whether unfinished work accumulates."],
          ["A sum of both tasks’ average CPU utilization","Average utilization can hide a short interval in which both tasks need the same processor before their deadlines."],
        ], 1, "A feasible schedule depends on when each task needs the shared resource.", [
          text("Full overlap is a timing assumption. A shared processor may serialize work or delay one task during a burst."),
          text("Observe the two tasks concurrently against the required timing markers. Inspect backlog as well as completion times over repeated passes."),
        ], "A positive simulated margin can justify testing the candidate while leaving the overlap claim open."),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:2, objective:"Project angular motion into signed optical error about the measured reference point.",
    checks:[
      decide("A carriage translates with an unknown common X shift and a small in-plane yaw. Two ideal probes read X at equal transverse offsets +b and −b from its center. Which quantity isolates the center’s X translation to first order?", [
          ["The mean of the two readings","The yaw contributions cancel because the offsets are equal and opposite."],
          ["Half their signed difference","Taking the difference removes common translation and retains the rotational contribution."],
          ["The larger absolute reading","A magnitude discards direction and generally includes both translation and yaw."],
        ], 0, "Write each reading as common motion plus a signed lever-arm term.", [
          text("For counterclockwise yaw θ the two shifts are X − bθ and X + bθ. Their mean removes the linear yaw terms."),
          text("The difference instead gives a measure of the angular effect. Use both readings from the same instant and reference."),
        ], "A common calibration bias would remain in the mean and needs an independent check."),
      numerical("A scale reports +9 μm of X translation at its own reference point. The optical center is 160 mm away in the positive Y direction. With X right, Y up and a small +50 μrad counterclockwise yaw about the reference, find the signed combined X shift of the optical center.",
        "Optical X shift", "μm", 1, .002,
        "For a point above the pivot, positive counterclockwise motion initially points left.", [
          text("The rotational X contribution is −yθ. At 160 mm and 50 μrad that is −0.008 mm or −8 μm."),
          text("Add the measured translation to obtain +9 − 8 = +1 μm."),
        ], "If the optical center lay at the opposite transverse offset, the same yaw would add to the translation.",
        [[17, "Adding both magnitudes gives a worst-direction envelope. The signed geometry here causes partial cancellation."]]),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:3, objective:"Schedule a trigger for the spatial midpoint of exposure while reserving enough travel at constant speed.",
    checks:[
      numerical("A scan moves at a constant +80 mm/s. From the trigger edge, integration begins after 0.35 ms and lasts 0.50 ms with uniform illumination. The optical midpoint should be at x = 24.000 mm. What coordinate should initiate the trigger on this constant-speed segment?",
        "Trigger coordinate", "mm", 23.952, .0001,
        "Add the delay to half the integration interval before converting time to position.", [
          text("Exposure midpoint occurs 0.35 + 0.25 = 0.60 ms after the trigger. At 80 mm/s the head advances 0.048 mm in that time."),
          text("Issue the trigger at 24.000 − 0.048 = 23.952 mm."),
        ], "The exposure spans x = 23.980 to 24.020 mm. Those endpoints average to the requested midpoint.",
        [[23.972, "This places the start of integration at the target. Half the exposure still separates its start from its midpoint."]]),
      decide("A reverse pass moves toward smaller X at 50 mm/s. Cruise starts at x = 80.025 mm. The first exposure midpoint should fall at 80.000 mm. From the trigger to that midpoint takes 0.60 ms. Which revision places the midpoint at the target with the entire delay at cruise speed?", [
          ["Trigger at 79.970 mm after the carriage reaches cruise.", "This places the trigger after the target on a decreasing-X pass. The exposure midpoint lies farther along that direction."],
          ["Trigger at 80.025 mm as the carriage reaches cruise.", "Travel during the delay is 0.030 mm. Starting at 80.025 mm would put the midpoint at 79.995 mm."],
          ["Reach cruise by 80.030 mm and trigger at that coordinate.", "The stage must move 0.030 mm toward smaller X after triggering. The original cruise segment begins 0.005 mm too late."],
        ], 2, "Work backward from the desired midpoint along a decreasing coordinate.", [
          text("The signed travel from trigger to midpoint is −50 × 0.00060 = −0.030 mm. The trigger belongs at 80.030 mm."),
          text("That position is reached before the original cruise start at 80.025 mm. Extend cruise toward larger X by at least 0.005 mm."),
        ],
        "At the revised trigger, adding the negative travel recovers the target of 80.000 mm."),
    ]
  },
  {
    week:"10", anchor:4, objective:"Use the thermal mass and time interval that can actually participate in a short exposure.",
    checks:[
      decide("A light pulse deposits energy in one narrow region of a test sheet. During the pulse, thermal spreading outside that region is negligible. An analysis divides the pulse energy by the heat capacity of the whole sheet. With constant specific heat everywhere and all absorbed energy retained, what does this give?", [
          ["The peak rise inside the illuminated spot","The local peak depends on energy distribution and the much smaller participating mass."],
          ["The sheet’s mass-averaged rise","Total stored energy fixes the mass average. A concentrated deposit can produce a much larger local rise."],
          ["No thermal quantity at all","Energy and constant specific heat do constrain the average, even when the field is nonuniform."],
        ], 1, "Compare an integral over the whole sheet with a local temperature maximum.", [
          text("Under these assumptions absorbed energy equals total heat capacity times the mass-averaged temperature change."),
          text("Using the whole sheet gives that average. Check the local footprint and relevant short-time thermal mass separately for a peak claim."),
        ], "Heating the entire sheet uniformly would be a special case where local and average rises coincide."),
      numerical("A fixed spot on a stationary test coupon receives 40 identical pulses. Absorbed power during each pulse is 2.5 W for 0.60 ms. Treat the spot as uniform with heat capacity 0.030 J/K and neglect losses and spreading during the train. Find the predicted spot temperature rise.",
        "Spot rise", "ΔK", 2, .002,
        "Sum only the time during which the spot absorbs the stated pulse power.", [
          text("Forty pulses give 24 ms of total on-time. At 2.5 W the absorbed energy is 0.060 J."),
          text("Divide by the specified spot heat capacity. The model gives a rise of 2.00 K."),
        ], "A single pulse adds 0.050 K. This accumulation presumes the same spot receives every pulse without cooling.",
        [[.05, "The single-pulse rise is only the first increment. This coupon remains stationary through forty pulses."]]),
    ]
  },
  {
    week:"11", anchor:4, objective:"Separate a shared failure mechanism from independent misses conditional on its absence.",
    checks:[
      numerical("An offline fault model has a common event that defeats both monitors with probability 0.004. In every other trial the two misses are conditionally independent, each with probability 0.05. Find the overall joint miss probability as a percentage.",
        "Joint misses", "%", .649, .0001,
        "Partition the trial space by whether the shared event occurs.", [
          text("The common event contributes 0.004 directly. The remaining 0.996 of trials contribute a joint fraction of 0.996 × 0.05²."),
          text("The sum is 0.00649, or 0.649%."),
        ], "Even perfect performance in the independent branch would leave a 0.4% floor under this model. This is a model check, not a hardware qualification.",
        [[.25, "This accounts only for the conditional miss probability. A common event can defeat both monitors at once."]]),
      decide("Two independent displays in a simulation render the same position word from a single upstream encoder. A frozen word remains within limits. Which added test probes a failure that agreement between the displays cannot reveal?", [
          ["Compare against an independently referenced motion record.","A separate observation can show motion even when the common position source is frozen."],
          ["Compare both displays more often.","Both still receive the same stale value. More comparisons can preserve the same false agreement."],
          ["Add another display fed by the same packet.","It reproduces the same vulnerability to the upstream source."],
        ], 0, "Identify where both display paths share their input.", [
          text("A frozen input word can be transmitted and rendered correctly by every downstream device. The display comparison then passes."),
          text("An independent record tied to the actual motion permits a comparison across the shared source boundary."),
        ], "A discrepancy flags an inconsistency. Additional evidence would be needed to isolate which observation failed."),
    ]
  },
  {
    week:"12", anchor:3, objective:"Guard each specification endpoint using the applicable measurement error bound, including asymmetric errors.",
    checks:[
      decide("A part feature must lie between 9.970 and 10.030 mm inclusive. The reported value may differ from true size by up to 0.010 mm either way. A part reads 10.025 mm. Under a rule requiring the entire possible interval inside tolerance, what is supported?", [
          ["Verified compliance","The upper possible true size reaches 10.035 mm, beyond the allowed maximum."],
          ["Verified oversize","Some true sizes consistent with the reading remain below 10.030 mm."],
          ["Compliance remains unresolved","The possible interval includes both conforming and oversized values."],
        ], 2, "Construct the full range of possible true sizes before comparing limits.", [
          text("The reported value allows true sizes from 10.015 to 10.035 mm. The upper specification cuts through this range."),
          text("The measurement cannot verify compliance or prove oversize. A tighter independently justified bound could change the result."),
        ], "A reading of exactly 10.020 mm with the same error bound would meet the inclusive upper guard."),
      {...reported(numerical("The allowed feature deviation is −25 to +35 μm. A gauge’s signed error, defined as reading minus true value, lies between −4 and +7 μm. What is the greatest indicated deviation whose entire true interval stays inside specification?",
        "Maximum indicated deviation", "μm", 31, 0,
        "At what gauge error is the true value largest for a fixed reading?", [
          text("True deviation equals reading minus error. The highest possible true value is the reading plus 4 μm when the gauge reads low."),
          text("Require reading + 4 ≤ 35. At the largest allowed indication of +31 μm the true interval runs from +24 to +35 μm."),
        ], "The +7 μm high-reading error governs the opposite specification edge, where true size may be lower than indicated.",
        [[28, "Subtracting seven protects against a low-reading error of seven. The actual low-reading magnitude is bounded by four."]]), 'length limit'),limitFeedback:{"below": "A larger reading can still guarantee the true upper limit. For the highest feasible reading check the sign of the error that hides a large true deviation.", "above": "The gauge may underread enough to hide an excessive true deviation. Reconstruct the true upper endpoint before accepting the reading."}},
    ]
  },
  {
    week:"13", anchor:1, objective:"Count complete independent verification runs and preserve a separate set after model selection.",
    checks:[
      discrete(numerical("A verification matrix crosses four chart positions, three ambient conditions and two scan directions. Each combination needs three new complete runs after the design is frozen. One earlier exploratory run per combination was used to select a correction and is already logged. How many additional complete runs does the plan require?",
        "New runs", "", 72, .01,
        "Separate the number of combinations from the number of eligible repetitions.", [
          text("There are 4 × 3 × 2 = 24 combinations. The exploratory pass at each one helped select the correction."),
          text("The plan asks for three new runs per combination. That requires 72 additional runs after freezing the design."),
        ], "The final archive contains 96 runs if all 24 exploratory records are retained with their development label.",
        [[48, "This counts each exploratory pass toward a post-freeze requirement. Its evidence already influenced the correction."]]),{count:['run','runs']}),
      decide("A team leaves an entire chart out of coefficient fitting, then compares eight correction formulas on that chart and publishes the lowest error as independent confirmation. What did the chart actually supply?", [
          ["Independent confirmation because coefficients used other charts","The formula itself was chosen using the chart. Selection can favor a low error on this particular chart."],
          ["Selection evidence for the chosen formula","The chart influenced which formula survived. Reserve untouched representative evidence for the final check."],
          ["No usable evidence because it was viewed more than once","It still supports comparison and selection. Its role in the evidence record changes."],
        ], 1, "Trace every decision affected by the nominally reserved observations.", [
          text("Fitting coefficients is only one stage of model selection. The team also used the chart to choose among eight alternatives."),
          text("Describe the result as selection evidence. Lock the formula and check it on a separately reserved case before claiming an independent result."),
        ], "Repeating calculations on the same chart tests reproducibility but cannot restore independence from the selection."),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Reopen the verification rows whose physical input changes when a design revision replaces a qualified part.",
    checks:[
      decide("A camera mount changes only the transverse distance between encoder and optical center. Independent tests confirm the same yaw bound. A checksum test uses a fixed archived bit stream with unchanged software and no mechanical inputs. Which part of the earlier evidence must be recomputed for this revision?", [
          ["The yaw contribution to optical position error.", "The lever arm multiplying the yaw bound changed, so the optical error budget needs a new entry."],
          ["The checksum for the archived stream.", "Software and every input used by that test remain identical. Its recorded result still applies to that stream."],
          ["The measured yaw bound alone.", "The bound is already confirmed. The revision changes how a given rotation shifts the optical center."],
        ], 0, "Follow the changed dimension into each calculation and identify the first quantity that depends on it.", [
          text("For small yaw the transverse offset multiplies the rotation to give the longitudinal error. A new offset changes that prediction at unchanged yaw."),
          text("The archived checksum evaluates a fixed digital input. Its evidence is transferable for that test. It cannot establish the new optical error."),
        ],
        "Halving the transverse offset would halve the modeled yaw contribution for a fixed nonzero yaw."),
      numerical("A revised scan head has an optical point offset 210 mm in Y from the vertical yaw axis. A new configuration test supports an absolute yaw bound of 80 μrad. The total X allowance is 55 μm. Other distinct budget entries already consume 31 μm plus a separate 5 μm measurement reserve. Using worst-case addition and small angles, find the signed remaining margin.",
        "Remaining allowance", "μm", 2.2, .005,
        "Convert the revised lever arm times the yaw angle into micrometers before adding the budget entries.", [
          text("The yaw contribution is 210 mm × 80 × 10⁻⁶ = 0.0168 mm or 16.8 μm."),
          text("Subtract all entries from the allowance. The margin is 55 − 31 − 5 − 16.8 = +2.2 μm."),
        ], "The positive margin is smaller than the measurement reserve. Omitting that reserve would overstate available room.",
        [[7.2, "This margin still includes the 5 μm already assigned to measurement. The review calls for an additional reserve beyond the 31 μm."]]),
    ]
  },
] satisfies RecallPair[]
