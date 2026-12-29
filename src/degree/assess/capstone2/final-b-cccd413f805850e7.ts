import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Senior design II · Integration and verification · Final B', minutes:160,
  description:'Review projector qualification for a science exhibit. Follow each synthetic record from the measured result to the strongest claim it can support. Treat each question independently.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A science projector has a signed mean angle error of +0.01° in a clockwise sweep and −0.01° over the reverse sweep. Each displayed angle must lie within ±0.05° of its target in either approach direction. The review must allow for a known measurement error bound at each reading. What analysis can determine compliance?',
      correct:3,
      options:[
        {text:'Average the two sweep means to cancel the direction effect.',feedback:'Opposing signed errors at individual angles also cancel in that average.'},
        {text:'Deduct each sweep mean from the measurements and compare the remaining scatter.',feedback:'An unapplied numerical correction cannot change the delivered display.'},
        {text:'Use the 0.02° difference between means as the acceptance test.',feedback:'The mean difference is a directional contrast, not an individual error bound.'},
        {text:'Bound the absolute error of each angle in both directions, including reading error.',feedback:'The requirement applies to local delivered positions in both sweeps.'},
      ],
      hint:'Imagine one large positive error and an equally large negative one in the same sweep.',
      solution:[
        {text:'Match each delivered position to its reference and preserve the approach direction. Apply the prescribed uncertainty guard at every required point.'},
        {text:'Use the sweep means separately to study systematic bias. The maximum guarded deviation addresses the given requirement.'},
      ],
      check:'Small signed means can coexist with a large local indexing error.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A rotating projection mask is illuminated for 12 ms. Its angular velocity at the first, middle and last instants is 12, 30 and 24°/s. Assume linear variation between these samples. The projected edge is 250 mm from the projected center and the projected image rotates by the same angle. Find the arc length swept by that edge during illumination.',
      label:'Projected travel', unit:'mm', value:250*Math.PI/180*.288, abs:0.002,
      slips:[
        {value:250*Math.PI/180*.216,feedback:'A straight interpolation between endpoints ignores the higher midpoint velocity.'},
        {value:250*Math.PI/180*.36,feedback:'The midpoint velocity is not sustained over the full pulse.'},
      ],
      hint:'Integrate the two ramps and convert the total angle to radians.',
      solution:[
        {text:'Find the sum of the two velocity-time trapezoids.',math:String.raw`\Delta\theta=0.006(12+30)/2+0.006(30+24)/2=0.288^\circ`},
        {text:'Use radians in arc length.',math:String.raw`s=250(0.288)\pi/180=1.257\ \mathrm{mm}`},
      ],
      check:'The average speed is 24°/s, between the measured minimum and maximum.',
    }},
    {week:'01',task:discrete({
      kind:'number',
      prompt:'A projector release matrix links requirements to test records. Six claims depend on record P, four on Q, and three on R. Exactly two claims use P and Q, exactly one uses Q and R, and no claim uses both P and R. All three records become inapplicable after a lens change. How many distinct claims need a new disposition?',
      label:'Affected claims', unit:'', value:10, abs:0,
      slips:[
        {value:13,feedback:'Two of the pairs overlap. Each affected claim counts once.'},
        {value:7,feedback:'A claim shared by two records remains affected and belongs in the result once.'},
      ],
      hint:'Count inclusive list sizes, then remove duplicate counts for shared claims.',
      solution:[
        {text:'The absence of P-and-R claims rules out triple overlap.',math:String.raw`|P\cap Q\cap R|=0`},
        {text:'Subtract the two duplicate contributions.',math:String.raw`|P\cup Q\cup R|=6+4+3-2-1=10`},
      ],
      check:'Four P-only, one Q-only, two R-only and three shared claims require review.',
    },{count:['claim','claims']})},
    {week:'10',task:{
      kind:'number',
      prompt:'During a projector challenge, the cold and warm angle errors under low lamp power are 0.03° and 0.11°. At high power they are 0.05° and 0.20°. Each mean has an independent bounded error of ±0.012°. Find the lowest possible high-minus-low change in the warm-minus-cold effect.',
      label:'Lower interaction bound', unit:'°', value:0.022, abs:0.0002,
      slips:[
        {value:0.07,feedback:'The measured contrast still contains the four uncertain means.'},
        {value:0.046,feedback:'All four cells can contribute adverse signed deviations to the contrast.'},
      ],
      hint:'Assign a minus sign to error bounds on positive terms and the opposite sign on subtracted terms.',
      solution:[
        {text:'Compute the indicated difference of effects.',math:String.raw`D=(0.20-0.05)-(0.11-0.03)=0.07^\circ`},
        {text:'Guard all four means under the bounded model.',math:String.raw`D_{\min}=0.07-4(0.012)=0.022^\circ`},
      ],
      check:'The calculated sign is robust to the stated bounds. Unmodeled time trends could still bias interpretation.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Three marks on a vertical line on a projector head shift sideways. The proposed cause is a small rigid rotation in the vertical plane of the marks and shifts, plus a common translation. Which observation contradicts that model after allowing for measurement uncertainty at all three heights?',
      correct:0,
      options:[
        {text:'No straight shift profile fits the three measured intervals.',feedback:'Rotation plus translation predicts a straight displacement profile with height.'},
        {text:'All shifts have the same sign.',feedback:'A translated or rotated array can move to the same side at all three heights.'},
        {text:'The highest mark moves twice as far as the lowest.',feedback:'A line can have that ratio for suitable slope and intercept.'},
        {text:'A repeat run after reseating gives a different constant offset.',feedback:'A changed offset can coexist with a straight profile within each run.'},
      ],
      hint:'Write the profile using one intercept and one slope. Determine how many observations can fix those two parameters.',
      solution:[
        {text:'Two measured shifts set a candidate line. Propagate their uncertainties to predict displacement at the interior height.'},
        {text:'An inconsistent third shift falsifies that two-parameter profile under the stated uncertainty model. Investigate bending or alignment artifacts separately.'},
      ],
      check:'Failure of a straight-line prediction does not by itself identify what bent or moved.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A projector spindle center is measured 0.09 mm east and 0.12 mm north of its datum. The admissible center zone is a circle of diameter 0.34 mm. The entire radial measurement error vector is bounded in magnitude by 0.025 mm. Find the signed guarded radial margin.',
      label:'Radial margin', unit:'mm', value:-0.005, abs:0.0001,
      slips:[
        {value:0.015,feedback:'Guard the measured radial offset against the full error-vector bound.'},
        {value:0.165,feedback:'The admissible radius is half the stated zone diameter.'},
      ],
      hint:'Use the farthest possible true center from the datum.',
      solution:[
        {text:'Combine measured components before applying the vector uncertainty.',math:String.raw`r=\sqrt{0.09^2+0.12^2}=0.15\ \mathrm{mm}`},
        {text:'A bound on a vector length permits a 0.025 mm move in any one direction. The greatest distance occurs if that whole move points away from the datum. Adding 0.025 mm to each coordinate would exceed the stated bound.',math:String.raw`\max_{\|\delta\|\le0.025}\|\mathbf r+\delta\|=\|\mathbf r\|+0.025\quad\text{in mm}`},
        {text:'The adverse error vector points outward.',math:String.raw`m=0.34/2-(0.15+0.025)=-0.005\ \mathrm{mm}`},
      ],
      check:'The observed center fits the zone. The bounded evidence leaves a 5 µm shortfall in assurance.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A projected-pattern exercise is attempted by 40 students. Thirty-two finish without help, of whom 29 identify the pattern correctly. Six others finish correctly with help and two abandon. The validation target is at least 80% correct without help over all assigned students. Find the signed margin above target in percentage points.',
      label:'Margin', unit:'percentage points', value:-7.5, abs:0.01,
      slips:[
        {value:7.5,feedback:'The numerator counts only unassisted correct outcomes.'},
        {value:10.625,feedback:'The denominator includes all assigned students, including those who abandoned.'},
      ],
      hint:'Identify the qualifying outcome first. Preserve the planned cohort in the denominator.',
      solution:[
        {text:'The observed qualifying fraction uses 29 successes out of 40 assignments.',math:String.raw`p=29/40=0.725`},
        {text:'Subtract the criterion on a percentage-point scale.',math:String.raw`100(0.725-0.80)=-7.5`},
      ],
      check:'Report assisted success and abandonment separately when diagnosing the unmet service objective.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A projector reports a correct pattern identity for each step, but an observer sometimes sees a flash of the preceding mask. What interface measurement most directly tests whether illumination overlaps motion?',
      correct:1,
      options:[
        {text:'Compare the commanded mask names against the final display sequence.',feedback:'Correct final names do not resolve the transition interval.'},
        {text:'Record actual transmitted light and actual mask motion on one sufficiently fast time base.',feedback:'Overlapping measured intervals directly challenge the required isolation.'},
        {text:'Read the lamp current once after each mask settles.',feedback:'An after-settling sample can miss a brief light pulse.'},
        {text:'Measure motor command duration and infer illumination from the program order.',feedback:'A programmed delay cannot reveal actual mechanical or optical lag.'},
      ],
      hint:'The disputed event is shorter than the complete transition. Identify both physical boundaries in time.',
      solution:[
        {text:'Use an independent motion reading and a light sensor with bandwidth sufficient for the shortest flash of interest.'},
        {text:'Quantify timing uncertainty and compare observed light intervals against measured motion. Preserve repeated transitions and the mask identities.'},
      ],
      check:'A common clock avoids mistaking an unknown recorder offset for physical overlap.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A science projector serves for 240 scheduled exhibit hours per term. It needs 14 min for each of 18 routine services and 52 min for each of three fault interventions. All downtime is inside scheduled hours, with no overlap. Restoration checks consume an extra 6 min after every intervention including routine service. Find the realized availability percentage.',
      label:'Availability', unit:'%', value:100*(1-(18*20+3*58)/(240*60)), abs:0.005,
      slips:[
        {value:100*(1-(18*14+3*52)/(240*60)),feedback:'Post-service checks also prevent scheduled displays.'},
        {value:100*(1-3*58/(240*60)),feedback:'Scheduled routine downtime is explicitly inside the exhibit window.'},
      ],
      hint:'Count every unavailable minute within the stated observation boundary.',
      solution:[
        {text:'An intervention ends only after the restoration check. There are 21 interventions, so checks alone remove 126 minutes. Keep the whole scheduled interval as the reference, including time unavailable for use.',math:String.raw`t_{\rm scheduled}=240(60)=14\,400\ \mathrm{min},\qquad t_{\rm checks}=(18+3)6=126\ \mathrm{min}`},
        {text:'Routine service and fault interventions have different durations but both require restoration checks.',math:String.raw`D=18(14+6)+3(52+6)=534\ \mathrm{min}`},
        {text:'Divide available time by scheduled time.',math:String.raw`A=100\left(1-\frac{534}{240(60)}\right)=96.292\%`},
      ],
      check:'This is the observed availability for a specified term. Predicting another term requires a model for service and failures.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A projection model meets every frozen requirement in a dry indoor exhibit. Its proposed catalog claim also covers outdoor displays, where condensation tests have never been run. The original indoor scope remains an acceptable release option. Which decision is supported?',
      correct:2,
      options:[
        {text:'Approve both uses because indoor success establishes optical performance.',feedback:'Outdoor condensation introduces an untested environment.'},
        {text:'Declare the outdoor model a confirmed technical failure.',feedback:'Missing observations leave the comparison open.'},
        {text:'Limit release to indoor use pending evidence for outdoor displays.',feedback:'The original scope is supported and the proposed extension lacks evidence.'},
        {text:'Withdraw the indoor evidence because outdoor qualification remains incomplete.',feedback:'The untested extension does not erase valid tests in the original environment.'},
      ],
      hint:'Separate the frozen use case from the newly proposed use case.',
      solution:[
        {text:'Check each valid record against its build, environment and claimed function. The indoor evidence closes the original requirements.'},
        {text:'Keep any release label inside that boundary. Identify the environmental conditions, exposure profile and performance checks needed to extend it.'},
      ],
      check:'The user-facing claim and the release matrix should describe the same environment.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A projector encoder has a repeatable scale error. At physical −40° and +40° it reads −40.6° and +41.0°. With an affine calibration, find physical angle minus raw reading for a raw reading of +20.6°.',
      label:'Correction to add', unit:'°', value:-0.6, abs:0.002,
      slips:[
        {value:0.6,feedback:'The requested correction is added to the indication to obtain physical angle.'},
        {value:-0.2,feedback:'The midpoint reveals an offset but the endpoint span also shows a gain error.'},
      ],
      hint:'Obtain the indication at zero by averaging the symmetric reference readings, then infer gain from their span.',
      solution:[
        {text:'Fit the encoder response.',math:String.raw`y=0.2+1.02x,\quad x=(20.6-0.2)/1.02=20^\circ`},
        {text:'Compare the corrected physical angle with its indication.',math:String.raw`c=20-20.6=-0.6^\circ`},
      ],
      check:'Adding the correction to the raw reading yields a physical angle whose predicted indication is 20.6°.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'At one exhibit angle a projector is seated four times. Each seat gives a mean angle error from five repeated readings. The four means have a sample standard deviation of 0.09°. Independent within-seat readings have an estimated common standard deviation of 0.10°. Assume additive independent seating and reading effects. Estimate the between-seat standard deviation by subtracting the variance contribution of each five-reading mean.',
      label:'Seating standard deviation', unit:'°', value:Math.sqrt(.09**2-.10**2/5), abs:0.0002,
      slips:[
        {value:0.09,feedback:'Those mean errors retain some reading noise.'},
        {value:.09-.10/Math.sqrt(5),feedback:'Independent effects combine through variances before conversion back to standard deviations.'},
      ],
      hint:'Determine the standard uncertainty of a single seat mean before examining the scatter among seats.',
      solution:[
        {text:'In a single seating, five readings share one seating shift. Taking their mean leaves that entire shift in place. Only the independent reading noise shrinks, with its standard deviation divided by the square root of five.',math:String.raw`\bar y_j=\mu+s_j+\tfrac15\sum_{i=1}^5 e_{ji}`},
        {text:'A seat mean carries the full seating shift and one fifth of the per-reading variance.',math:String.raw`s_{\bar y}^2=s_{\rm seat}^2+\frac{s_{\rm read}^2}{5}`},
        {text:'Remove only the residual reading variance.',math:String.raw`s_{\rm seat}=\sqrt{0.09^2-0.10^2/5}=0.0781^\circ`},
      ],
      check:'A larger number of readings per seat reduces one noise source. More independent seats are needed to refine the seating estimate.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Two projector decay runs give the same initial amplitude and first interval between positive peaks. One run has a slower subsequent decay and a low-amplitude beat. The lamp may turn on only after all later excursions stay below a specified envelope. What measurement best challenges the proposed delay?',
      correct:3,
      options:[
        {text:'Take the first zero crossing in the faster run as the allowable delay.',feedback:'A zero crossing precedes subsequent excursions in oscillatory motion.'},
        {text:'Use the first peak interval to infer equal damping in both runs.',feedback:'Period and amplitude decay encode different information.'},
        {text:'Average the early peak magnitudes and ignore the beat as a small perturbation.',feedback:'Late growth can violate a maximum even when early means fit.'},
        {text:'Check late peaks against the limit over representative starts.',feedback:'The requirement concerns every later excursion, including beating.'},
      ],
      hint:'Ask which part of a time history can invalidate a claim that motion has settled.',
      solution:[
        {text:'Hold the proposed delay fixed and examine the worst post-delay excursion over a justified observation interval in independent runs.'},
        {text:'Include the difficult start conditions, account for uncertainty and revisit the decay model if beat peaks depart from its forecast.'},
      ],
      check:'A bounded test interval supports only the conditions and time horizon covered by the supporting model and measurements.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A cold-to-warm projector test records a shift of +0.17° at high lamp power over 12 min. A stable reference read on the same chain drifts by +0.06° over 18 min. Assume linear additive instrument drift shared by both. A separately drift-corrected low-power test shifts by +0.04°. Find the drift-corrected high-minus-low response to warming.',
      label:'Corrected interaction', unit:'°', value:0.09, abs:0.001,
      slips:[
        {value:0.13,feedback:'Only the low-power test is already corrected for drift.'},
        {value:0.07,feedback:'Scale the reference change to the twelve-minute test interval.'},
      ],
      hint:'Convert the reference observations into a drift rate before correcting the high-power result.',
      solution:[
        {text:'Remove the instrument shift predicted for the high-power interval.',math:String.raw`d_H=0.17-12(0.06/18)=0.13^\circ`},
        {text:'Take the specified difference of warming effects.',math:String.raw`D=0.13-0.04=0.09^\circ`},
      ],
      check:'This correction relies on the reference sharing instrument drift while staying physically stable.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A projector checks its registration error every 15 ms. After the first out-of-range sample the controller requests darkness immediately and actual extinction takes at most 9 ms. Loss can begin at any sample phase and remains detectable until extinction. During the delay angular speed starts at 16°/s and increases at 120°/s². Using this worst motion, find the largest angular travel before extinction.',
      label:'Angular travel', unit:'°', value:0.41856, abs:0.0001,
      slips:[
        {value:0.384,feedback:'The speed increases during the full detection and extinction interval.'},
        {value:0.14886,feedback:'This includes extinction delay only. A missed sample adds almost one full period.'},
      ],
      hint:'Measure elapsed time from the physical loss of registration to the last visible light.',
      solution:[
        {text:'Bound the total visible interval after crossing.',math:String.raw`T=(15+9)/1000=0.024\ \mathrm s`},
        {text:'The motion clock starts at loss of registration. During the entire polling and extinction delay the projector accelerates. Its angular speed therefore rises from 16°/s to 18.88°/s, so using only the initial speed would underestimate travel.',math:String.raw`\omega_f=16+120(0.024)=18.88\ \mathrm{deg/s}`},
        {text:'Integrate the increasing angular speed.',math:String.raw`\Delta\theta=16T+\tfrac12(120)T^2=0.41856^\circ`},
      ],
      check:'Both the initial speed and the acceleration have angular units based on seconds.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'Students report that the new projector instructions make it easier to identify a shadow. A proposed validation compares experienced assistants using the old instructions with first-time visitors using the new ones. Which replacement most directly estimates the effect of instructions for first-time visitors without practice carryover?',
      correct:1,
      options:[
        {text:'Have each visitor repeat the same pattern twice with the revised text.',feedback:'Repeated exposure mixes instruction effects with familiarity and omits the original text.'},
        {text:'Randomize new visitors between texts on equally difficult tasks.',feedback:'Independent groups avoid practice carryover and comparable tasks isolate the wording change.'},
        {text:'Compare assistants under both instruction versions after a common training session.',feedback:'The population differs from the intended first-time users.'},
        {text:'Show both instruction sheets together and ask visitors which they prefer.',feedback:'Preference is a different outcome from identifying the shadow successfully.'},
      ],
      hint:'Preserve the intended population, outcome and absence of prior exposure.',
      solution:[
        {text:'Use first-time visitors in both groups and randomize instruction version within sets of comparable pattern difficulty. Keep the display and assistance policy fixed.'},
        {text:'Record failures, assisted tasks and successes with the original assignment count. Report the contrast and its uncertainty for this population.'},
      ],
      check:'Changing both experience and instructions at once cannot distinguish their effects.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A projector validation rig has a 0.010° repeatability standard uncertainty, a 0.012° reference standard uncertainty and a quantizer of step q with uniformly distributed rounding error between ±q/2. All three are independent. The allowed expanded uncertainty is 0.040° at coverage factor two. Find the largest continuous value of q that fits this budget.',
      label:'Maximum step', unit:'°', value:Math.sqrt(12*(.02**2-.01**2-.012**2)), abs:0.0001,
      slips:[
        {value:Math.sqrt(.02**2-.01**2-.012**2),feedback:'That is the standard uncertainty left for the quantizer, before conversion to step size.'},
        {value:Math.sqrt(12*(.04**2-.01**2-.012**2)),feedback:'Divide expanded uncertainty by the coverage factor before summing variances.'},
      ],
      hint:'For uniform rounding of total width q, the variance is q squared divided by twelve.',
      solution:[
        {text:'Allocate standard variance after removing the two known contributions.',math:String.raw`\frac{q^2}{12}\le(0.040/2)^2-0.010^2-0.012^2=0.000156`},
        {text:'Convert variance to the largest allowed quantization step.',math:String.raw`q_{\max}=\sqrt{12(0.000156)}=0.04327^\circ`},
      ],
      check:'Choose a real instrument with a step no larger than this unrounded bound.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A projector indexes six patterns during each lesson. The measured cycle from starting motion to final light-on is 9 s. The service requirement concerns completed lessons per staffed hour, including resets and retries. Which additional evidence is needed to test that requirement?',
      correct:0,
      options:[
        {text:'Accepted lessons and total staffed time including resets.',feedback:'These give the numerator and denominator of the service claim.'},
        {text:'A finer sample rate for the fastest 9 s cycle.',feedback:'Improving one interval leaves the rest of the staffed hour unmeasured.'},
        {text:'The angular speed profile during the sixth index only.',feedback:'A component trace cannot identify how many lessons were completed.'},
        {text:'The total number of light-on commands divided by six.',feedback:'Retries and incomplete lessons can generate extra commands.'},
      ],
      hint:'Define the completed unit and the occupied resource separately.',
      solution:[
        {text:'Count each lesson once only when it reaches the prescribed accepted state. Include unsuccessful activities in staffed time.'},
        {text:'Divide distinct successes by total staffed hours and retain retry and reset records to explain the rate.'},
      ],
      check:'A mechanical cycle time is useful for locating delays but cannot determine the complete service rate alone.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A projected edge misses its target by +1.20 mm. Independent evidence attributes +0.30 mm to unchanged base translation and the remainder to linear bracket deflection. A redesign multiplies bracket stiffness by 2.5 at the same load. A fresh test after the change gives +0.78 mm. Find measured minus predicted edge error.',
      label:'Prediction residual', unit:'mm', value:0.12, abs:0.001,
      slips:[
        {value:0.3,feedback:'The translation remains unchanged when bracket stiffness increases.'},
        {value:-0.12,feedback:'Use the new measurement minus the predicted error.'},
      ],
      hint:'Apply the stiffness ratio only to the elastic part.',
      solution:[
        {text:'Use the same load in the old and new linear spring models. The translation is an independent contribution that the stiffness change cannot reduce. Only the 0.90 mm assigned to bracket bending scales inversely with stiffness.',math:String.raw`\frac{\delta_{\rm new}}{\delta_{\rm old}}=\frac{F/(2.5k)}{F/k}=\frac1{2.5}`},
        {text:'Separate the predicted response into translation and reduced deflection.',math:String.raw`y_{\rm pred}=0.30+\frac{1.20-0.30}{2.5}=0.66\ \mathrm{mm}`},
        {text:'Calculate the independent prediction residual.',math:String.raw`r=0.78-0.66=0.12\ \mathrm{mm}`},
      ],
      check:'Compare this residual to the combined model and measurement uncertainty before accepting or rejecting the explanation.',
    }},
    {week:'14',task:discrete({
      kind:'number',
      prompt:'A projector can run indoors at any of five candidate speeds. Mandatory guarded upper limits are 4.5 s for latency and 0.25° for angular error. The listed pairs already include the effect of measurement uncertainty. Testing on the final firmware is also mandatory. Only candidates 1, 2, 4 and 5 used that firmware. How many settings are supported for release?',
      math:String.raw`(t,e)_1=(4.6,0.15),\quad (t,e)_2=(4.5,0.21),\quad (t,e)_3=(4.2,0.22),\quad (t,e)_4=(4.0,0.25),\quad (t,e)_5=(3.8,0.29)`,
      label:'Supported settings', unit:'', value:2, abs:0,
      slips:[
        {value:3,feedback:'The central candidate has passing measurements on an earlier firmware version.'},
        {value:0,feedback:'Both upper limits are inclusive and the supplied results already contain the guard.'},
      ],
      hint:'Filter by configuration, then require both limits at each remaining setting.',
      solution:[
        {text:'Numerically acceptable candidates meet both inclusive inequalities.',math:String.raw`S_{\rm performance}=\{2,3,4\}`},
        {text:'Intersect with the set carrying the release firmware.',math:String.raw`\{2,3,4\}\cap\{1,2,4,5\}=\{2,4\}`},
      ],
      check:'Candidate three remains open until tested on the required firmware. The two outer candidates violate different performance bounds.',
    },{count:['setting','settings']})},
  ],
} satisfies Assessment
