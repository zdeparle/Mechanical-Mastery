import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Senior design II · Integration and verification · Midterm A', minutes:100,
  description:'Audit a tabletop sorter that teaches classification with colored blocks. Use the synthetic build records and observations in each problem to decide what may enter qualification.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'Sorter S4 was tested with firmware 3.1. The approved 3.2 changes only the delay between recognizing a block and driving a gate. The team can trace both versions. Which disposition preserves the strongest defensible evidence for 3.2?',
      correct:2,
      options:[
        {text:'Transfer every result because the mechanical assembly is identical.',feedback:'Recognition timing changes the gate position when a block arrives.'},
        {text:'Transfer the sorting rate after deleting runs with a recorded jam.',feedback:'The modified delay can affect jams. Deleting them would condition the result on success.'},
        {text:'Retain independent pocket measurements and rerun timing, routing and jam checks on 3.2.',feedback:'Pocket geometry is independent of firmware. The other outcomes involve event timing.'},
        {text:'Retire all records for S4, including its inspected pocket widths.',feedback:'Retaining versioned records allows an impact review of each measured property.'},
      ],
      hint:'Trace one observation that could change if a gate command moved earlier.',
      solution:[
        {text:'List the altered paths from recognition to motion, arrival and recovery. Each timing-dependent claim needs fresh evidence.'},
        {text:'Preserve the original run identifiers. Carry the physical inspection forward only with the unchanged assembly identified.'},
      ],
      check:'A software label alone cannot show where a block was when the gate moved.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'The measured clear width of a sorter pocket is 31.04 mm at its entrance and 30.91 mm at its throat. A rigid block reads 30.54 mm. Each width reading has its own bounded error of ±0.04 mm. The requirement is at least 0.32 mm of total lateral play at both sections. Find the signed lower-bound margin over the requirement.',
      label:'Guaranteed margin', unit:'mm', value:-0.03, abs:0.0005,
      slips:[
        {value:0.05,feedback:'The narrowest observed gap still contains both reading errors.'},
        {value:0.01,feedback:'One instrument can understate the block while the other overstates the throat.'},
      ],
      hint:'Use the largest possible block at the narrowest possible section.',
      solution:[
        {text:'The throat controls the guaranteed gap.',math:String.raw`c_{\min}=(30.91-0.04)-(30.54+0.04)=0.29\ \mathrm{mm}`},
        {text:'Subtract the minimum total play.',math:String.raw`m=0.29-0.32=-0.03\ \mathrm{mm}`},
      ],
      check:'The interval overlaps the limit. Improved measurement could resolve the disposition.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'In a block sorter, a queue holds three classification records at the start of a trace. During the trace the classifier creates 84 records, the gate acknowledges 73 unique records, five are explicitly rejected and six remain queued. Each record has exactly one destination and none are in transit. How many records lack a disposition?',
      label:'Missing records', unit:'', value:3, abs:0,
      slips:[
        {value:0,feedback:'Include the opening queue when accounting for every record handled in this interval.'},
        {value:8,feedback:'The five explicit rejects already have a disposition.'},
      ],
      hint:'Balance opening stock and arrivals against all recorded exits and closing stock.',
      solution:[
        {text:'Count records requiring an outcome.',math:String.raw`3+84=87`},
        {text:'Separate acknowledged, rejected and waiting records.',math:String.raw`87-(73+5+6)=3`},
      ],
      check:'A balance deficit identifies a trace discrepancy. It does not locate the failed interface.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'When a yellow block passes the sorter, the central log contains no gate acknowledgement. Which next test can distinguish an omitted electrical acknowledgement from a lost log entry on that same pass?',
      correct:0,
      options:[
        {text:'Capture the acknowledgement line independently and align both records to a unique block trigger.',feedback:'A pulse on the independent recorder can be compared to the matching log entry.'},
        {text:'Use a second dashboard that displays the same central event stream.',feedback:'Both displays depend on the disputed record.'},
        {text:'Check that the block eventually reached the yellow bin.',feedback:'Mechanical success cannot establish whether a digital pulse occurred.'},
        {text:'Increase the logging rate and compare the next batch’s total count.',feedback:'Another batch cannot pair the particular missing event with its boundary signal.'},
      ],
      hint:'Look for a measurement upstream of the disputed logger.',
      solution:[
        {text:'Record trigger identity, time and gate signal with an independent capture chain of adequate bandwidth.'},
        {text:'A pulse present at the logger input with no corresponding record narrows the fault to capture or storage. If absent, investigate the signal path first.'},
      ],
      check:'Check the independent capture with a known short pulse before interpreting a missing signal.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A linear gate sensor indicates 2.08 mm and 22.28 mm at true offsets of 2 and 22 mm. At an independent standard of 12 mm it indicates 12.26 mm. Fit the two endpoints and report corrected indication minus standard at the independent point.',
      label:'Residual', unit:'µm', value:80/1.01, abs:0.15,
      slips:[
        {value:80,feedback:'This is the residual on the indication scale. Divide by sensitivity to return to the reference scale.'},
        {value:260,feedback:'The raw reading includes offset and gain errors.'},
      ],
      hint:'Take the difference from the predicted indication before converting that difference back to displacement.',
      solution:[
        {text:'Fit indication as a function of true position.',math:String.raw`g=\frac{22.28-2.08}{20}=1.01,\qquad y=1.01x+0.06`},
        {text:'Invert at the independent point.',math:String.raw`r=1000\left(\frac{12.26-0.06}{1.01}-12\right)=79.21\ \mu\mathrm m`},
      ],
      check:'The residual is positive because the indicated displacement exceeds the fitted value at 12 mm.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Successive positive peaks in a freely decaying gate error follow one damped mode. The peak at 0.12 s is 2.40 mm and the peak four full cycles later at 0.92 s is 0.60 mm. Starting at the first peak, when does the fitted continuous envelope first reach 0.10 mm?',
      label:'Elapsed time', unit:'s', value:.8*Math.log(24)/Math.log(4), abs:0.003,
      slips:[
        {value:1.6,feedback:'Two intervals reducing the amplitude by a factor of four leave 0.15 mm.'},
        {value:.12+.8*Math.log(24)/Math.log(4),feedback:'Measure elapsed time from the first peak.'},
      ],
      hint:'Use the logarithm of the peak ratio per elapsed second. A continuous envelope can cross between peaks.',
      solution:[
        {text:'Fit the physical decay rate over the full interval.',math:String.raw`\sigma=\frac{\ln(2.40/0.60)}{0.92-0.12}=1.733\ \mathrm{s}^{-1}`},
        {text:'Solve the continuous threshold condition.',math:String.raw`2.40e^{-\sigma t}=0.10,\qquad t=\frac{\ln24}{\sigma}=1.834\ \mathrm s`},
      ],
      check:'After another 0.8 s the predicted peak amplitude is 0.15 mm. More time is needed to reach 0.10 mm.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A gate model fitted on early free-decay peaks predicts constant ratios between successive positive peaks. In verified late measurements these ratios alternate between 0.4 and 0.9, well beyond the uncertainty in peak location or height. What should the team carry into the settling review?',
      correct:3,
      options:[
        {text:'Average the two ratios and retain the original settling guarantee.',feedback:'A mean ratio can hide a persistent slow sequence or a larger late excursion.'},
        {text:'Attribute the variation to Coulomb friction and accept the model after subtracting a constant.',feedback:'Several mechanisms can alter peak ratios. The measurements do not identify one.'},
        {text:'Keep the early fit and declare every later peak a missing-data event.',feedback:'The late observations passed the stated instrumentation check.'},
        {text:'Withhold the one-mode guarantee and test late motion under the intended operating conditions.',feedback:'The late pattern challenges the constant-ratio prediction used to justify the bound.'},
      ],
      hint:'Separate a failed prediction from an explanation of the failure.',
      solution:[
        {text:'Apply the model to peaks that were withheld during fitting. A single constant decay rate gives the same ratio over equal periods.'},
        {text:'Use a validated upper envelope for settling or investigate changes in frequency content and friction before extending the claim.'},
      ],
      check:'The present evidence tests one forecast. Additional measurements are needed to locate the mechanism.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A persistent blocked-pocket signal must be confirmed by three consecutive polls. Poll separation is at most 14 ms. After confirmation the controller needs up to 6 ms to inhibit feed, followed by up to 19 ms of travel before stopping. The stop deadline is 70 ms after blockage begins. Give the signed timing reserve at worst phase.',
      label:'Time reserve', unit:'ms', value:3, abs:0.02,
      slips:[
        {value:17,feedback:'The event may occur immediately after a poll. Include a full delay before the first confirmation sample.'},
        {value:22,feedback:'The deadline ends at rest, after the travel interval.'},
      ],
      hint:'Draw a blockage just after a poll and mark the next three samples.',
      solution:[
        {text:'A full interval may elapse before the first positive sample.',math:String.raw`t_{\rm detect}\le 3(14)=42\ \mathrm{ms}`},
        {text:'Charge both downstream intervals to the same deadline.',math:String.raw`70-(42+6+19)=3\ \mathrm{ms}`},
      ],
      check:'That small reserve applies only if the bounds also cover delays under peak processor load.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A sorter position calibration uses indication y = gx + b, with g = 2.0 V/mm and b = 0.10 V. At y = 5.10 V, independent standard uncertainties in y, b and g are 0.006 V, 0.008 V and 0.004 V/mm. Use first-order propagation for corrected position. Report the standard uncertainty.',
      label:'Standard uncertainty', unit:'µm', value:Math.sqrt(50), abs:0.015,
      slips:[
        {value:5,feedback:'This includes the indication and zero terms but misses the gain sensitivity at nonzero position.'},
        {value:12,feedback:'That linear sum is a bounded-error calculation. The supplied inputs are independent standard uncertainties.'},
      ],
      hint:'Differentiate the inverse relation with respect to each of the three uncertain inputs.',
      solution:[
        {text:'Infer position and evaluate the sensitivities.',math:String.raw`x=2.5\ \mathrm{mm},\quad (x_y,x_b,x_g)=(1/g,-1/g,-x/g)`},
        {text:'The contributions in micrometres combine through their variances.',math:String.raw`u_x=\sqrt{3^2+4^2+5^2}=7.071\ \mu\mathrm m`},
      ],
      check:'The gain contribution grows with travel, so this uncertainty cannot be used at every offset without checking the range.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'Before a sorter qualification series, an independent check standard must read within 0.08 mm of reference and the build identity must be complete. After the morning check passed, a bracket was exchanged without a serial record. The next check differs by 0.11 mm. Which response follows the entry rule?',
      correct:1,
      options:[
        {text:'Qualify the readings after subtracting 0.11 mm from each.',feedback:'A single failed check does not validate a constant correction or identify the bracket.'},
        {text:'Suspend the series, retain the affected trace and restore both the build record and the measurement check.',feedback:'Both entry conditions are open. Trace the affected interval and qualify only after documented recovery.'},
        {text:'Approve tests with errors below 0.08 mm and discard the rest.',feedback:'The 0.08 mm limit belongs to an independent check, not to outcome selection.'},
        {text:'Use the morning result until the day ends and note the exchange at closeout.',feedback:'The physical change invalidates the assumed continuity of that morning check.'},
      ],
      hint:'Identify each prerequisite that changed between the valid and failed checks.',
      solution:[
        {text:'Place the affected series on hold and preserve the actual readings, bracket and time of change.'},
        {text:'Identify the build and recheck the measurement chain. Apply the approved repeat plan to the affected tests, retaining both records.'},
      ],
      check:'The recovered run needs a link to the record it replaces.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A sorter carriage requires total side play of at least 0.45 mm. A fixed guide reads 41.20 mm inside and a cartridge reads 40.88 mm outside, each with a bounded error of ±0.025 mm. A new spacer increases the inside width by an exact multiple of 0.04 mm. Find the fewest increments to guarantee the requirement.',
      label:'Spacer increments', unit:'', value:5, abs:0,
      slips:[
        {value:4,feedback:'Four increments meet the nominal requirement but do not cover both errors.'},
        {value:6,feedback:'Check the smallest gap with five increments before increasing the stack.'},
      ],
      hint:'Guard the initial clearance and count only whole increments.',
      solution:[
        {text:'Bound the unmodified assembly.',math:String.raw`c_{\min}=41.20-40.88-2(0.025)=0.27\ \mathrm{mm}`},
        {text:'Require enough whole increments to cover the shortfall.',math:String.raw`n\ge(0.45-0.27)/0.04=4.5\quad\Longrightarrow\quad n=5`},
      ],
      check:'Four increments give 0.43 mm in the limiting stack. Five give 0.47 mm.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An entry rule requires the expanded positional uncertainty to be at most 0.060 mm. Use coverage factor 2. A reference contributes a standard uncertainty of 0.018 mm common to all trials. Random seating contributes 0.060 mm per independent trial. For a mean position, find the minimum trial count.',
      label:'Trials', unit:'', value:7, abs:0,
      slips:[
        {value:4,feedback:'The common reference consumes part of the allowed variance and persists when trials are averaged.'},
        {value:5,feedback:'Only the random component decreases as the trial count rises.'},
      ],
      hint:'Divide the allowed expanded uncertainty by the coverage factor before allocating variance.',
      solution:[
        {text:'Write the variance budget for the mean.',math:String.raw`0.018^2+\frac{0.060^2}{n}\le(0.060/2)^2`},
        {text:'Solve before rounding to an attainable count.',math:String.raw`n\ge\frac{0.0036}{0.0009-0.000324}=6.25,\qquad n_{\min}=7`},
      ],
      check:'Six trials give about 0.0608 mm expanded uncertainty. Seven give about 0.0579 mm.',
    }},
  ],
} satisfies Assessment
