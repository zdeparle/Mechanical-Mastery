import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Senior design II · Integration and verification · Midterm B', minutes:100,
  description:'Bring a rotary shadow projector into a science classroom. Resolve discrepancies between the declared assembly, its event log and independent measurements. All observations are fictional.',
  questions:[
    {week:'01',task:discrete({
      kind:'number',
      prompt:'A projector build log contains 42 synthetic qualification runs. An impact review marks 15 for a changed bearing, 13 for revised shutter firmware and 6 for both. Only traceable runs unaffected by either change may carry forward unchanged. All unmarked runs meet those conditions. How many may be carried forward unchanged under the review rule?',
      label:'Carried runs', unit:'', value:20, abs:0,
      slips:[
        {value:14,feedback:'The two affected lists overlap. Remove a shared run only once.'},
        {value:36,feedback:'Each change alone triggers review as well as their combination.'},
      ],
      hint:'Draw two intersecting lists and count each affected identifier once.',
      solution:[
        {text:'Tag a run by what changed, keeping its identity fixed. A run affected by both changes needs a fresh decision but takes only one place in the set of affected records. Subtract its duplicate appearance once.',math:String.raw`|B\cup S|=|B|+|S|-|B\cap S|`},
        {text:'Find the number requiring a new disposition.',math:String.raw`n_{\rm changed}=15+13-6=22`},
        {text:'Take the complement within the logged runs.',math:String.raw`n_{\rm retained}=42-22=20`},
      ],
      check:'Nine bearing-only, seven firmware-only and six joint records account for all 22 affected runs.',
    },{count:['run', 'runs', 'qualification run', 'qualification runs']})},
    {week:'02',task:{
      kind:'choice',
      prompt:'A projector hub bore reads 18.016 mm with a ±0.004 mm error bound. Its part limit is 18.000 to 18.015 mm inclusive. The assembled clearance is demonstrably in range. Contract rules require both the part and assembly limits and permit no automatic concession. How should the assembly be recorded?',
      correct:1,
      options:[
        {text:'Accept both limits on the strength of the assembly result.',feedback:'A favorable mate can mask a discrepant hub.'},
        {text:'Keep the clearance pass and leave the bore decision open.',feedback:'The bore interval crosses its upper limit and cannot yet resolve the part requirement.'},
        {text:'Reject the bore as oversize on the measured diameter.',feedback:'Values down to 18.012 mm are consistent with the reading.'},
        {text:'Accept the bore because its interval overlaps the part tolerance.',feedback:'An overlap leaves some plausible true dimensions outside the limit.'},
      ],
      hint:'Evaluate the full bore interval against the part limits before considering the mate.',
      solution:[
        {text:'The evidence permits a range of diameters.',math:String.raw`d\in[18.012,18.020]\ \mathrm{mm}`},
        {text:'Some lie above the independent upper limit. Preserve the assembly result, isolate the uncertain part and request a suitable remeasurement or authorized disposition.'},
      ],
      check:'A mating check and a part inspection answer two different questions.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Two projector hub shoulders are measured relative to one datum. Indications are 54.83 mm and 32.15 mm. Each includes the same unknown additive zero offset up to ±0.08 mm, plus its own bounded error of ±0.03 mm. Find the largest possible true separation.',
      label:'Upper separation', unit:'mm', value:22.74, abs:0.001,
      slips:[
        {value:22.9,feedback:'The common additive offset cancels in this difference of indications.'},
        {value:22.68,feedback:'The two individual errors need not coincide even though the zero does.'},
      ],
      hint:'Write the two measurement equations with one common zero and two independent bounded terms.',
      solution:[
        {text:'Subtract the readings using the same zero symbol.',math:String.raw`d=(54.83-z-e_1)-(32.15-z-e_2)=22.68-e_1+e_2`},
        {text:'Choose opposing error signs to maximize the true distance.',math:String.raw`d_{\max}=22.68+0.03+0.03=22.74\ \mathrm{mm}`},
      ],
      check:'A scale error would survive subtraction. Only the common additive term cancels here.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'At the projector controller a shutter trigger is logged at 410.0 ms. The independent light sensor records the optical edge at 423.6 ms on a clock that leads the controller by 3.1 ±0.6 ms. Each timestamp also has ±0.2 ms of bounded error. Find the upper bound on trigger-to-light latency.',
      label:'Maximum latency', unit:'ms', value:11.5, abs:0.01,
      slips:[
        {value:10.5,feedback:'The central clock correction leaves phase uncertainty and two event timestamp errors.'},
        {value:17.7,feedback:'A leading clock makes the sensor event appear later on the raw trace. Correct it toward earlier time.'},
      ],
      hint:'Maximize the aligned end time and minimize the start time.',
      solution:[
        {text:'A later aligned sensor event goes with the smallest permitted clock lead.',math:String.raw`t_{2,\max}=423.6+0.2-(3.1-0.6)=421.3\ \mathrm{ms}`},
        {text:'Subtract the earliest controller trigger.',math:String.raw`\tau_{\max}=421.3-(410.0-0.2)=11.5\ \mathrm{ms}`},
      ],
      check:'The central corrected delay is 10.5 ms. Its three independent bounds sum to 1.0 ms.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A projection sequence must display exactly one registered pattern per request and record one matching completion. The first test shows 50 requests and 50 completions. Which extra check directly tests both parts of the invariant?',
      correct:3,
      options:[
        {text:'Check for equal spacing between successive entries in the completion log.',feedback:'Regular spacing can accompany repetition of the wrong pattern.'},
        {text:'Compare the final visible pattern with the final requested pattern.',feedback:'The final state can hide earlier duplicates.'},
        {text:'Compare the sum of requested angles with the encoder sum.',feedback:'Offsetting errors leave sums unchanged. An encoder position alone does not identify the visible pattern.'},
        {text:'Match each request to one visible result and one corresponding completion.',feedback:'A per-request trace can reveal duplicate completions, dropped requests and wrong displays.'},
      ],
      hint:'Construct two different event lists with the same length.',
      solution:[
        {text:'A duplicate acknowledgement can replace a missing one without changing the total. Require a one-to-one correspondence of identifiers.'},
        {text:'Compare the observed optical result with the requested pattern in the corresponding interval. An electronic completion alone cannot establish visibility.'},
      ],
      check:'Challenge the rule with a missing event and a duplicate in the same sequence.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A projected angle sensor indicates 1.8° at true 0° and 88.2° at true 90°. A controller must stop at a true 62.5°. With a linear calibration over this interval, find the indication to use as its stopping threshold.',
      label:'Indicated threshold', unit:'°', value:61.8, abs:0, context:'specified limit',
      limitFeedback:{
        below:'With this reading the true angle is below target. Apply the offset and the gain to the requested angle.',
        above:'The positive calibration slope puts this indication beyond the target angle. Check the zero offset and the span.',
      },
      slips:[
        {value:60,feedback:'The offset remains present in the indicated value at the stopping point.'},
        {value:(62.5-1.8)/.96,feedback:'That inverse map answers what true angle a given sensor reading represents.'},
      ],
      hint:'The controller compares its reading with a threshold. Map the desired physical angle onto the indication scale.',
      solution:[
        {text:'Find indicated degrees per physical degree.',math:String.raw`g=(88.2-1.8)/90=0.96`},
        {text:'Compute the reading at the target.',math:String.raw`y=1.8+0.96(62.5)=61.8^\circ`},
      ],
      check:'An independent standard near 62.5° can test local linearity before relying on the threshold.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'The first and fourth same-sign peaks of a projector rim oscillation have amplitudes 1.60 and 0.20 mm. Their time separation is 0.75 s. For one linearly damped mode, find its undamped natural angular frequency.',
      label:'Natural angular frequency', unit:'rad/s', value:Math.hypot(8*Math.PI,Math.log(8)/.75), abs:0.025,
      slips:[
        {value:8*Math.PI,feedback:'That is the damped oscillation frequency. The exponential decay supplies a second component.'},
        {value:4,feedback:'Four cycles per second is the damped frequency in hertz.'},
      ],
      hint:'Count full intervals between the marked peaks. The magnitude of the complex pole is the natural angular frequency.',
      solution:[
        {text:'Use three damped periods and the logarithmic loss over all three.',math:String.raw`\omega_d=\frac{2\pi(3)}{0.75}=8\pi,\qquad \sigma=\frac{\ln 8}{0.75}`},
        {text:'Recover the pole magnitude.',math:String.raw`\omega_n=\sqrt{\omega_d^2+\sigma^2}=25.285\ \mathrm{rad/s}`},
      ],
      check:'The natural frequency must slightly exceed the damped angular frequency for this decaying mode.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A projector restarts a sequence after a reset. Its first post-reset pattern request has the same sequence number as a delayed pre-reset completion. What change directly prevents that stale completion from advancing the new job?',
      correct:0,
      options:[
        {text:'Consume one completion matching both the new job ID and request number.',feedback:'Checking both identifiers and clearing the pending request prevents stale and repeated transitions.'},
        {text:'Reset the request counter to one each time the projector restarts.',feedback:'A reused sequence number already caused the ambiguity.'},
        {text:'Allow one mean response interval to pass before starting the next job.',feedback:'A mean supplies no upper bound on delayed completions.'},
        {text:'Queue completions in arrival order until the next request arrives.',feedback:'Arrival order cannot establish which job issued a delayed request.'},
      ],
      hint:'Specify which piece of information distinguishes two uses of sequence number one.',
      solution:[
        {text:'The pair of a fresh job identifier and request number identifies a single pending transition.'},
        {text:'Validate that pair before changing state and consume its pending record once. Inject both old and duplicate completions during the recovery test.'},
      ],
      check:'A valid new completion should still advance the intended request exactly once.',
    }},
    {week:'06',task:{
      kind:'number',unitWords:'v1',
      prompt:'A projector must darken within 46 ms of losing registration. Assume registration stays lost until darkness and every sample detects the loss while it persists. Its state machine requires two consecutive failed samples with nominal spacing T. Each interval may stretch by 1.5 ms. Detection to dark takes at most 16 ms. What is the largest whole-millisecond nominal spacing that satisfies the limit at every sample phase?',
      label:'Nominal interval', unit:'ms', value:13, abs:0, discrete:'milliseconds',
      slips:[
        {value:15,feedback:'The total available monitoring interval must also cover the stretch of each sample period.'},
        {value:14,feedback:'An upper bound on a whole-millisecond setting must be rounded down.'},
      ],
      hint:'Count the possible wait to the first failed sample as well as the confirmation interval.',
      solution:[
        {text:'Consider a loss just after a good sample. One full stretched interval can pass before the first failed sample and another before the second. Reserve the darkening delay separately. Both sample intervals may stretch in the same event.',math:String.raw`t_{\rm detect,max}=2(T+1.5)\ \mathrm{ms}\quad\text{for }T\text{ in ms}`},
        {text:'Use the latest possible sample times after a registration loss.',math:String.raw`2(T+1.5)+16\le 46`},
        {text:'Solve the inequality in milliseconds.',math:String.raw`T\le 13.5,\qquad T_{\max,\rm whole}=13\ \mathrm{ms}`},
      ],
      check:'At 14 ms the worst-case response lasts 47 ms. At 13 ms it lasts 45 ms.',
    }},
    {week:'07',task:discrete({
      kind:'number',
      prompt:'A projector test requires a reference pulse at the start and end of each block of at most eight trials. Each pulse check takes 18 s and cannot serve two blocks. Each trial takes 23 s. There are 540 s available including all checks. Find the maximum number of fully bracketed trials.',
      label:'Completed trials', unit:'', value:18, abs:0,
      slips:[
        {value:20,feedback:'More than sixteen trials require a third pair of pulse checks.'},
        {value:16,feedback:'A partial third block is allowed if both checks fit.'},
      ],
      hint:'Enumerate block counts. Trial capacity and total time both limit each count.',
      solution:[
        {text:'Two complete blocks take 440 s and contain sixteen trials.',math:String.raw`2[2(18)+8(23)]=440\ \mathrm s`},
        {text:'Reserve another pair of checks in the last 100 s.',math:String.raw`\left\lfloor\frac{100-36}{23}\right\rfloor=2,\qquad n=18`},
      ],
      check:'Nineteen trials need at least three blocks and 545 s.',
    },{count:['trial','trials']})},
    {week:'07',task:{
      kind:'choice',
      prompt:'A projector test uses blocks of four trials. Call a trial a pass or failure only when its entire possible interval supports that outcome. For each block, both bracketing reference offsets must lie within ±0.08°. Subtract the initial signed offset from the final signed offset. The absolute value of this difference must be at most 0.04°. A failed bracket quarantines only its block. The offsets before trial 1, after trial 4 and after trial 8 are +0.02°, +0.05° and −0.01°. In a valid block, the total reading error is bounded by ±0.03°. Trial 4 reads +0.06° against a required absolute error of at most 0.08°. What follows?',
      correct:2,
      options:[
        {text:'Keep both blocks and report a confirmed pass for trial 4.',feedback:'All three offsets satisfy the absolute check. The change during the second block exceeds its separate drift limit, and trial 4 still has measurement uncertainty.'},
        {text:'Quarantine both blocks and discard the trial 4 decision.',feedback:'The first bracket meets both conditions. The shared intermediate reading allows the later drift issue to be isolated to trials 5 through 8.'},
        {text:'Keep block 1 with trial 4 undecided. Quarantine block 2.',feedback:'The first change is +0.03° and the second is −0.06°. Only the second exceeds the drift limit in absolute value. The retained trial interval crosses the 0.08° acceptance boundary.'},
        {text:'Keep block 1 with trial 4 failed. Quarantine block 2.',feedback:'A possible value above 0.08° prevents a guaranteed pass. Other values within the same measurement interval meet the requirement, so failure is unproven.'},
      ],
      hint:'Apply both reference conditions to each block. Separately form the interval of possible true errors for trial 4 before judging that result.',
      solution:[
        {text:'Each reference offset is within 0.08°. The first change is +0.03°. The second change is −0.06°, so only the second block loses its bracket.',math:String.raw`|0.05-0.02|\le0.04,\qquad|-0.01-0.05|>0.04`},
        {text:'Trial 4 remains interpretable. Its error interval contains compliant values and values beyond the limit, leaving the trial inconclusive.',math:String.raw`0.06^\circ\pm0.03^\circ=[0.03^\circ,0.09^\circ]`},
      ],
      check:'A reading of +0.05° with the same error bound would place the upper endpoint exactly at +0.08°. It would satisfy the inclusive trial rule without changing either bracket.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A corrected projector encoder reads a fixed 30° check standard five times. Corrected residuals are −0.12°, 0.00°, 0.06°, −0.06° and 0.12°. Treat the repeats as independent and the reference standard uncertainty of 0.035° as common. Estimate the combined standard uncertainty of the mean from sample scatter and reference alone.',
      label:'Combined standard uncertainty', unit:'°', value:Math.sqrt(.036/20+.035**2), abs:0.00015,
      slips:[
        {value:Math.sqrt(.036/20),feedback:'The check standard contributes a common uncertainty even when the residuals average to zero.'},
        {value:Math.sqrt(.036/4+.035**2),feedback:'Use the random uncertainty of the mean rather than the dispersion of single observations.'},
      ],
      hint:'Calculate the sample variance about the sample mean. Only the repeatability variance is divided by five again.',
      solution:[
        {text:'The residuals sum to zero and the squared residuals sum to 0.036 square degrees.',math:String.raw`s^2=0.036/(5-1)=0.009`},
        {text:'Include the common reference variance once.',math:String.raw`u_{\bar r}=\sqrt{0.009/5+0.035^2}=0.055^\circ`},
      ],
      check:'Collecting more repeats can reduce the scatter contribution but leaves a 0.035° floor.',
    }},
  ],
} satisfies Assessment
