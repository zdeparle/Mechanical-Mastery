import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Senior design II · Integration and verification · Final A', minutes:160,
  description:'Examine the classroom sorter from incoming inspection through a proposed release. The synthetic records describe separate tests. Use only the evidence and acceptance rules in each question.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A classroom block sorter must place each block within 0.30 mm of its pocket center. At three field positions its recorded signed errors in mm are given below. Every trial has a bounded positional error of ±0.045 mm. Find the signed reserve after guarding every trial against the limit.',
      math:String.raw`L=(-0.16,-0.22,-0.19),\quad M=(0.05,-0.02,0.03),\quad R=(0.21,0.28,0.20)`,
      label:'Guarded reserve', unit:'mm', value:-0.025, abs:0.0005,
      slips:[
        {value:0.02,feedback:'This reserve uses only the observed extreme and leaves no allowance for its measurement.'},
        {value:0.035,feedback:'The largest observed magnitude occurs on the right side of the field.'},
      ],
      hint:'Identify the largest absolute reading before assigning the adverse measurement error.',
      solution:[
        {text:'Take the maximum within each field position.',math:String.raw`e_{\max}=\max(0.22,0.05,0.28)=0.28\ \mathrm{mm}`},
        {text:'Guard the full individual error.',math:String.raw`m=0.30-(0.28+0.045)=-0.025\ \mathrm{mm}`},
      ],
      check:'The result cannot assure a pass. A true error below 0.30 mm remains possible.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'The sorter specification times the interval from accepting a block until its correct bin is verified and a permanent record is written. A bin sensor asserts at 1.32 s, the record enters a volatile buffer at 1.34 s and durable storage confirms at 1.48 s after acceptance. The next block can enter at 1.38 s. Which value tests the specified interval?',
      correct:2,
      options:[
        {text:'1.32 s when the bin sensor asserts.',feedback:'The record is still pending at the sensor event.'},
        {text:'1.34 s when the buffer accepts the record.',feedback:'An enqueued write can still be lost before commitment.'},
        {text:'1.48 s when storage confirms the write.',feedback:'Both routing verification and durable recording have occurred by this event.'},
        {text:'1.38 s when the input becomes available.',feedback:'Readiness for the next block measures a different boundary.'},
      ],
      hint:'Find the first timestamp by which both required conditions have been observed.',
      solution:[
        {text:'Receiving a block starts the stated interval. The verified-bin event alone closes only the mechanical portion.'},
        {text:'The later durable acknowledgement completes the remaining obligation. Overlap with the next cycle does not shorten that block’s latency.'},
      ],
      check:'Measure throughput separately with accepted-block counts and full elapsed service time.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A sorter is tested with light and heavy blocks at low and high feed rates. Correctly routed fractions are 0.99 and 0.96 at low rate, and 0.95 and 0.83 at high rate, in light then heavy order. Find the signed change, high rate minus low rate, in the heavy-minus-light effect. Give percentage points.',
      label:'Interaction', unit:'percentage points', value:-9, abs:0.02,
      slips:[
        {value:9,feedback:'Keep the heavy-minus-light effect in that order at both rates.'},
        {value:-12,feedback:'The high-rate difference includes the weight effect already present at low rate.'},
      ],
      hint:'Compute two weight contrasts before comparing rates.',
      solution:[
        {text:'Obtain the conditional differences in percentage points.',math:String.raw`d_{\rm low}=96-99=-3,\quad d_{\rm high}=83-95=-12`},
        {text:'Subtract the low-rate contrast.',math:String.raw`d_{\rm high}-d_{\rm low}=-12-(-3)=-9`},
      ],
      check:'A nonzero sample contrast justifies a follow-up test. It does not estimate repeat-to-repeat variability.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A simulated sorter rail has a lateral shift that is affine in height over 0–120 mm. At 20 mm the shift reads +0.05 mm. At 100 mm it reads +0.29 mm. A separate channel measures the block at the 80 mm contact and reads +0.19 mm. The block can shift relative to the rail. All three readings include the same unknown additive reference offset. Ignore other measurement error. Compute the signed discrepancy at the contact, channel reading minus the prediction based on the two rail readings.',
      label:'Contact discrepancy', unit:'mm', value:-0.04, abs:0.0005,
      slips:[
        {value:0.04, feedback:'Use channel reading minus prediction. This reverses the requested sign.'},
        {value:0.23, feedback:'This is the prediction at 80 mm, including the reference offset. Compare it with the channel.'},
        {value:-0.1, feedback:'This compares the contact with the upper probe directly. Their heights differ by 20 mm.'},
      ],
      hint:'Interpolate at the contact height. Follow the coefficient of the common offset through interpolation and subtraction.',
      solution:[
        {text:'The contact lies three quarters of the distance between the two measured heights.', math:'\\hat y=0.25(0.05)+0.75(0.29)=0.23\\ \\mathrm{mm}'},
        {text:'The interpolation weights sum to one. This carries the same reference offset into the prediction as into the channel reading, so their difference cancels it.', math:'e=0.19-0.23=-0.04\\ \\mathrm{mm}'},
      ],
      check:'Adding 0.10 mm to all three readings gives 0.29 − 0.33 mm, the same discrepancy. This disagreement alone does not identify a cause.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two sorter records carry the same assembly drawing revision. Test photographs show a metal gate in one series and a polymer gate in the other. The proposed claim concerns stopping distance. Which record must be resolved before pooling results?',
      correct:0,
      options:[
        {text:'Which gate, mass and drive settings each series used.',feedback:'These define the inertial load and commanded motion behind a stopping-distance result.'},
        {text:'When each drawing copy for the two series was printed.',feedback:'A print date does not identify installed hardware.'},
        {text:'Which block colors and bin names each series used.',feedback:'Classification labels cannot establish the gate dynamics.'},
        {text:'How many supervisors observed each of the two series.',feedback:'Observation count cannot replace the missing article identity.'},
      ],
      hint:'Identify the physical quantities whose change could alter the claimed outcome.',
      solution:[
        {text:'A different material can change the gate’s inertia even at identical drawing dimensions. Drive and friction conditions can also change the deceleration.'},
        {text:'Recover the as-tested configuration and document an equivalence argument or keep separate results and retest the target build.'},
      ],
      check:'An identical drawing revision alone cannot establish a shared stopping response.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A sorting-station study uses equal group sizes and all trials succeed. The group using the original design first averages 75 s on the original and 56 s on the revision. In the reverse order, the original averages 68 s when used second. Allow a common additive period effect, a group offset and no carryover. What is the largest revised-first group mean that gives an estimated saving of at least 14 s, using equally weighted within-group differences of original minus revised?',
      label:'Largest revised-first mean', unit:'s', value:75-56+68-2*14, abs:0, context:'specified limit',
      limitFeedback:{
        below:'The paired mean saving exceeds the target at this time. Find the longest time that still achieves 14 s.',
        above:'This time makes the average of the two within-group savings smaller than 14 s.',
      },
      slips:[
        {value:54,feedback:'This requires the reverse order alone to save 14 s. The target applies to the combined comparison.'},
        {value:61,feedback:'Subtracting 14 s from 75 s compares different groups in the first period. A group offset can shift that contrast.'},
        {value:73,feedback:'This sets the sum of the two contrasts to 14 s. The rule divides that sum by two.'},
      ],
      hint:'Call the missing mean x. Subtract revised time from original time in each group, even when the revision came first.',
      solution:[
        {text:'In original-first order the saving estimate is 19 s. In reverse order it is 68 − x. A common second-period shift enters the two estimates with opposite signs.',math:String.raw`\widehat S=\tfrac12[(75-56)+(68-x)]`},
        {text:'As x increases, the combined saving falls. The largest admissible mean makes the inequality tight.',math:String.raw`19+68-x\ge28\quad\Rightarrow\quad x\le59\ \mathrm s`},
      ],
      check:'A revised-first mean of 59 s gives contrasts of 19 and 9 s. Their mean is 14 s. A further second in that group lowers the estimate by half a second.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A sorter guide uses two replaceable liners inside a 36.10 mm channel. Each liner is nominally 1.20 mm thick with independent bounded variation of ±0.04 mm. Channel width varies by ±0.06 mm. The largest block is 33.45 mm wide. Find the least total free play across the block.',
      label:'Minimum total play', unit:'mm', value:0.11, abs:0, context:'length limit',
      limitFeedback:{
        below:"Even the tightest fit leaves more total play. Start with the narrowest channel and subtract the maximum thickness of each liner and the widest block.",
        above:"That much play is not guaranteed. Place the widest block between two maximum-thickness liners and compare their combined width with the minimum channel width."
      },
      slips:[
        {value:0.25,feedback:'Nominal dimensions omit the limiting channel and liner sizes.'},
        {value:0.15,feedback:'Both liners may simultaneously be at their upper thickness limit.'},
      ],
      hint:'Minimize the inside width and maximize everything that occupies it.',
      solution:[
        {text:'Determine the minimum lined width.',math:String.raw`w_{\min}=36.10-0.06-2(1.20+0.04)=33.56\ \mathrm{mm}`},
        {text:'Place the widest block between the liners.',math:String.raw`c_{\min}=33.56-33.45=0.11\ \mathrm{mm}`},
      ],
      check:'This is the sum of the gaps. An off-center block need not split it evenly.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A sorter gate needs replacement after a jam. After a like-for-like replacement, the service plan requires routing and recovery checks before the unit may return to service. Which entry would allow another team to reconstruct that decision?',
      correct:3,
      options:[
        {text:'Catalog number of the replacement and video of the latest successful demonstration.',feedback:'These omit the installed identity, failure and recovery evidence.'},
        {text:'Prior run count and the technician’s assessment of improved gate smoothness.',feedback:'A tactile comparison does not exercise routing and recovery.'},
        {text:'Updated assembly drawing with the original jam removed from the service history.',feedback:'The failure and original configuration are part of the service history.'},
        {text:'Unit and gate identifiers, jam, repair, required checks and return decision.',feedback:'That chain links the physical change to the exact evidence supporting renewed service.'},
      ],
      hint:'Follow the failure record to the decision that returned the same unit to use.',
      solution:[
        {text:'Preserve the as-found build and its operating history. Identify the replacement, installation and any changed settings.'},
        {text:'Link the prescribed independent routing and recovery observations to the service decision and retain the prior evidence.'},
      ],
      check:'A later reviewer should be able to tell which gate was present in any particular run.',
    }},
    {week:'03',task:discrete({
      kind:'number',
      prompt:'A sorter inspection camera generates one record every 20 ms starting at t = 0. The independent classifier removes its first record at 55 ms and one every 25 ms thereafter. The queue starts empty and holds all records until removal. At a simultaneous event, enqueue first. Find the least capacity avoiding overflow through and including t = 200 ms.',
      label:'Queue capacity in records', unit:'', value:5, abs:0,
      slips:[
        {value:4,feedback:'Include the record produced at 200 ms. The most recent removal occurs at 180 ms.'},
        {value:6,feedback:'There are six removals by the end of the window. Reconstruct both streams.'},
      ],
      hint:'List arrivals and removals through each arrival instant and inspect peak occupancy.',
      solution:[
        {text:'There are eleven arrivals. Removal times are 55, 80, 105, 130, 155 and 180 ms.',math:String.raw`n(200)=11-6=5`},
        {text:'Inspect occupancy immediately after each enqueue, counting any simultaneous removal second.',math:String.raw`1,2,3,3,4,4,4,4,4,5,5`},
      ],
      check:'The short observation window does not prove indefinite operation. This source produces records faster than they leave.',
    },{count:['record','records']})},
    {week:'14',task:{
      kind:'choice',
      prompt:'Three mandatory sorter checks are frozen. Routing and recovery pass on the target build. The guarded clearance interval straddles its minimum, and no concession is allowed. Which release conclusion follows?',
      correct:1,
      options:[
        {text:'Authorize release on the two favorable checks.',feedback:'The three conditions form a conjunction, so votes have no meaning here.'},
        {text:'Hold release until the clearance limit is demonstrated.',feedback:'The covered evidence allows values on either side of the required minimum.'},
        {text:'Declare clearance failed and discard the two passing records.',feedback:'The interval still contains acceptable values. Keep the independent valid evidence.'},
        {text:'Keep the claim but specify the best observed clearance.',feedback:'An observed value cannot replace a minimum bound across the stated scope.'},
      ],
      hint:'Classify each result as demonstrated, contradicted or unresolved before combining them.',
      solution:[
        {text:'The routing and recovery claims have evidence. The lower clearance bound cannot establish the required minimum and its upper bound cannot prove failure.'},
        {text:'Record the open comparison and an owner for remeasurement or corrective action. Release needs all mandatory claims closed.'},
      ],
      check:'Keep the intersecting interval and the prescribed minimum in the decision record.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'At a sorter station two equal readings of 4.02 V occur before and after a session. Independent two-point calibrations give y = 0.20 + 0.40x before and y = 0.26 + 0.41x after, with x in mm. Calculate the change in inferred position for that same indication, after minus before.',
      label:'Position change', unit:'mm', value:3.76/.41-3.82/.40, abs:0.001,
      slips:[
        {value:-0.15,feedback:'The calibration slope changed as well as its intercept.'},
        {value:3.82/.40-3.76/.41,feedback:'Subtract the initial inferred position from the final one.'},
      ],
      hint:'Invert each calibration independently before forming a difference.',
      solution:[
        {text:'Correct the common indication using the map valid for each session.',math:String.raw`x_1=3.82/0.40=9.55,\qquad x_2=3.76/0.41=9.17073\ \mathrm{mm}`},
        {text:'Compute the signed change.',math:String.raw`\Delta x=x_2-x_1=-0.37927\ \mathrm{mm}`},
      ],
      check:'An unchanged voltage can map to a different physical position when the measurement chain drifts.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A team uses repeated readings with a block clamped once to certify repeatability after students replace the block. The true requirement concerns replacement. Which revision best isolates the additional variation caused by reseating?',
      correct:0,
      options:[
        {text:'Group repeat readings by independent seating at one target.',feedback:'Within-seat scatter and changes of seat means can be compared separately.'},
        {text:'Increase the number of readings from the original clamp position.',feedback:'A single seat cannot reveal variation among different seats.'},
        {text:'Use one new seat per different field position and combine all readings.',feedback:'Position and reseating effects would be inseparable.'},
        {text:'Replace the block repeatedly and store only the largest absolute error.',feedback:'A maximum cannot decompose within-seat and between-seat variation.'},
      ],
      hint:'Identify a repeated observation at each level of the operation.',
      solution:[
        {text:'Keep one fixed target, use a controlled replacement procedure and record multiple readings per seat.'},
        {text:'Estimate measurement scatter within seats and inspect between-seat variation after accounting for that scatter. Extend the design across field positions separately.'},
      ],
      check:'Record the seat identifier with every reading so the analysis can preserve the grouping.',
    }},
    {week:'05',task:{
      kind:'number',unitWords:'v1',
      prompt:'The error envelope of a sorter gate measured from its latest timing edge is 0.9 exp(−8t) mm with t in seconds. Release must wait until the envelope is at most 0.04 mm. The timer can fire up to 7 ms early and its setting uses whole milliseconds. Find the smallest admissible setting.',
      label:'Timer setting', unit:'ms', value:397, abs:0, discrete:'milliseconds',
      slips:[
        {value:390,feedback:'The setting must cover possible early firing as well as nominal decay.'},
        {value:396,feedback:'The earliest actual time lies just before the calculated crossing at this setting.'},
      ],
      hint:'Apply the envelope to the earliest possible release and round the setting upward.',
      solution:[
        {text:'Solve the continuous threshold condition.',math:String.raw`t_{\min}=\ln(0.9/0.04)/8=0.389189\ \mathrm s`},
        {text:'Budget early firing and command resolution.',math:String.raw`T_{\min}=\lceil 389.189+7\rceil=397\ \mathrm{ms}`},
      ],
      check:'At the minimum setting an early release happens after 390 ms, which is beyond the fitted crossing.',
    }},
    {week:'09',task:{
      kind:'number',unitWords:'v1',
      prompt:'A classroom sorter makes 180 primary attempts at 1.3 s each. Exactly twelve of the blocks require a 2.1 s retry. The other blocks pass on the first attempt. Three retries fail and those blocks are rejected. Include 38 s of setup and 20 s of cleanup. There is no overlap. Find accepted blocks per minute over the complete service interval.',
      label:'Accepted block rate', unit:'blocks/min', value:177*60/(180*1.3+12*2.1+58), abs:0.015,
      slips:[
        {value:180*60/(180*1.3+12*2.1+58),feedback:'Three blocks still lack an accepted outcome after the retries.'},
        {value:177*60/(180*1.3+12*2.1),feedback:'Setup and cleanup occupy the station as well as the block attempts.'},
      ],
      hint:'Count distinct completed blocks and charge all occupied time, including failed efforts.',
      solution:[
        {text:'Sum time spent on the entire batch.',math:String.raw`T=180(1.3)+12(2.1)+38+20=317.2\ \mathrm s`},
        {text:'Count delivered blocks and attempts in different columns. Of 180 blocks, 168 pass immediately and nine more pass on retry. Three rejected blocks still consume service time. Their failed attempts stay in the denominator.',math:String.raw`N_{\rm accepted}=(180-12)+(12-3)=177`},
        {text:'Convert the accepted count to a rate.',math:String.raw`q=\frac{60(180-3)}{317.2}\approx33.48\ \text{blocks/min}`},
      ],
      check:'A successful retry restores a block to the accepted set. It never creates a second accepted block.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'The sorter pauses with a block between bins. A saved request is valid, but the sensor cannot say whether the block fell into a bin during the hold. Recovery must account for that block, verify any accepted delivery and prevent duplicate acceptance. Which rule meets all three conditions?',
      correct:3,
      options:[
        {text:'Reissue the command and credit the next completion to the pending ID.',feedback:'A completed action could be repeated with a later block present.'},
        {text:'Credit the pending ID if the log shows a prior gate command.',feedback:'A command establishes intent. It supplies no evidence of actual delivery.'},
        {text:'Discard the pending ID and reset the counter for the next block.',feedback:'Discarding identity prevents detection of duplicate or missing outcomes.'},
        {text:'Verify delivery against the bin and log before crediting the pending ID once.',feedback:'Physical evidence and a unique commit rule address both delivery and duplication.'},
      ],
      hint:'Consider a power interruption immediately after physical delivery but before recording it.',
      solution:[
        {text:'A pending request can represent several physical states. Hold further feed until a direct observation or supervised reconciliation distinguishes them.'},
        {text:'Use the original identity when completing the verified transaction. Reject duplicate completions and explicitly disposition unresolved blocks.'},
      ],
      check:'Challenge the rule at both sides of the commit instant.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Sorter routing error is measured in a two-by-two test. Cell means in mm for slow-light, slow-heavy, fast-light and fast-heavy are 0.10, 0.14, 0.16 and 0.29. Each mean comes from four independent trials with a known individual standard deviation of 0.04 mm. Assume independent cells. How many standard deviations above zero is the fast-minus-slow change in the heavy-minus-light effect?',
      label:'Standardized contrast', unit:'', value:2.25, abs:0.005,
      slips:[
        {value:4.5,feedback:'The standard uncertainty of one cell mean is only one term in the four-cell contrast.'},
        {value:1.125,feedback:'The deviations given are for single trials. Use the variance of a four-trial mean for each cell.'},
      ],
      hint:'Find the signed interaction and add the four mean variances.',
      solution:[
        {text:'The heavy penalty grows with rate.',math:String.raw`D=(0.29-0.16)-(0.14-0.10)=0.09\ \mathrm{mm}`},
        {text:'One mean has standard deviation 0.04/√4 = 0.02 mm. The four means enter the contrast with signs +1 or −1. Those signs set the direction of the effect, but their squares are all one in the independent variance sum.',math:String.raw`\operatorname{Var}(D)=\sum_{i=1}^{4}a_i^2\operatorname{Var}(\bar y_i),\qquad a_i=\pm1`},
        {text:'Each signed mean contributes the same variance.',math:String.raw`u_D=\sqrt{4(0.04^2/4)}=0.04\ \mathrm{mm},\qquad D/u_D=2.25`},
      ],
      check:'The standardized contrast alone cannot identify the mechanism behind the observed change.',
    }},
    {week:'07',task:discrete({
      kind:'number',
      prompt:'A sorter qualification plan allows a reference drift rate bounded by 0.004 mm/min in either direction. Each check establishes an initial deviation no larger than 0.012 mm in magnitude. The absolute deviation must stay at or below 0.050 mm. Each whole trial occupies 90 s with no gaps. Find the maximum trials before a fresh check.',
      label:'Trials per interval', unit:'', value:6, abs:0,
      slips:[
        {value:8,feedback:'Part of the deviation allowance has already been used at the opening check.'},
        {value:7,feedback:'The last trial must finish while the drift bound still holds.'},
      ],
      hint:'Use the initial deviation and drift in the same adverse direction.',
      solution:[
        {text:'Determine the allowable unchecked time.',math:String.raw`t\le (0.050-0.012)/0.004=9.5\ \mathrm{min}`},
        {text:'Count complete trials.',math:String.raw`n=\lfloor9.5/1.5\rfloor=6`},
      ],
      check:'The sixth trial ends at 0.048 mm worst case. A seventh could end at 0.054 mm.',
    },{count:['trial', 'trials', 'trials/interval', 'trial/interval', 'trial per interval', 'trials per interval']})},
    {week:'11',task:{
      kind:'choice',
      prompt:'A sorter gate missed a bin. During repair the team both stiffened its mounting plate and reduced gate speed. The next six runs passed. Which follow-up would best discriminate the plate explanation from the speed explanation?',
      correct:1,
      options:[
        {text:'Repeat six combined-change runs and credit any improvement to the plate.',feedback:'Both candidate causes still change together.'},
        {text:'Compare all four combinations of plate and speed under matched loads.',feedback:'The separate and joint interventions can test the predicted mechanism and its consequence.'},
        {text:'Compare the new assembly to its target after retiring the original.',feedback:'Performance against a target cannot isolate which intervention mattered.'},
        {text:'Predict missed bins from free vibration of the new plate alone.',feedback:'An isolated mode measurement cannot establish routing under the original conditions.'},
      ],
      hint:'Look for the two combinations that the existing record never tested.',
      solution:[
        {text:'Repeat baseline and modified conditions together with the two single-change cases in balanced order. Keep load and initialization comparable.'},
        {text:'A stiffness explanation predicts a change in deflection at matched speed. Relate that measurement to routing and retain evidence of any interaction.'},
      ],
      check:'An improved combined design can pass a requirement before the root cause is fully isolated.',
    }},
    {week:'13',task:discrete({
      kind:'number',
      prompt:'A sorter retains raw records for 30 operating days. Each day has 720 jobs. All keep 12 kB of summary data. Exactly 5% also keep a 1.8 MB trace. There are two complete copies including the original. Find the steady storage load in decimal GB, excluding indexes and compression.',
      label:'Storage', unit:'GB', value:4.4064, abs:0.0001,
      slips:[
        {value:2.2032,feedback:'Account for both complete copies of the retained records.'},
        {value:3.888,feedback:'Summary data are retained for successful and traced jobs alike.'},
      ],
      hint:'Use a single unit for the summary and trace before applying retention and replication.',
      solution:[
        {text:'Compute one day in decimal megabytes.',math:String.raw`720(0.012)+36(1.8)=73.44\ \mathrm{MB}`},
        {text:'Apply the retention window and copy count.',math:String.raw`S=73.44(30)(2)/1000=4.4064\ \mathrm{GB}`},
      ],
      check:'The trace fraction dominates this estimate. A change in the capture policy changes the required storage.',
    },'bytes')},
    {week:'14',task:discrete({
      kind:'number',
      prompt:'A sorter may be released at a fixed integer feed speed between 20 and 50 mm/s only when two validated conservative bounds hold. With speed v in mm/s, the worst error in mm is 0.04 + 0.005v and the longest service time in seconds is 120/v + 0.8. Limits are 0.24 mm and 4.2 s inclusive. How many integer settings satisfy both?',
      label:'Qualified settings', unit:'', value:5, abs:0,
      slips:[
        {value:4,feedback:'Check whether both integer endpoints satisfy their respective inclusive limits.'},
        {value:6,feedback:'The lowest allowed speed must round upward because slowing increases time.'},
      ],
      hint:'Solve one inequality for a maximum speed and the other for a minimum speed.',
      solution:[
        {text:'Error limits the upper endpoint.',math:String.raw`v\le(0.24-0.04)/0.005=40`},
        {text:'Service time limits the lower endpoint.',math:String.raw`v\ge120/(4.2-0.8)=35.294\ldots,\quad n=40-36+1=5`},
        {text:'Test the adjacent excluded settings. At 35 mm/s the time is about 4.23 s, just over its limit. At 41 mm/s the error reaches 0.245 mm. The integer endpoints 36 and 40 both count, including equality at the error limit.'},
      ],
      check:'The evidence covers speeds 36 through 40 mm/s only within the stated model and operating domain.',
    },{count:['setting','settings']})},
  ],
} satisfies Assessment
