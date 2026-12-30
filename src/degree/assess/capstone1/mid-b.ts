import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Senior design I · Definition and development · Midterm B', minutes:100,
  description:'Compare concepts for a museum carousel that presents constellation masks in an illuminated window. Each question supplies all needed measurements, constraints and scoring rules.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A museum demonstration must serve 72 visitors in 36 minutes using one illuminated mask carousel. Exactly three visitors form a group and use the window together. The educator needs 4 minutes total for introduction and closure and 10 s per group for a separate reset. There is no overlap. What is the largest uniform viewing interval available to each group?',
      label:'Viewing interval', unit:'s', value:70, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Each group could view the mask longer. After the introduction and closing, divide the remaining seconds among groups and reserve one reset per group.",
        above:"The demonstration would overrun its slot. Add reset time to each viewing interval and count one cycle for every group of visitors."
      },
      slips:[
        {value:80,feedback:'This allocates all available group time to viewing. Remove the 10 s reset from each cycle.'},
        {value:20,feedback:'The station serves three people together, so the number of cycles is 24. Check both the group count and reserved time.'},
      ],
      hint:'Translate visitors to groups and distinguish shared presentation time from the group-specific reset.',
      solution:[
        {text:'There are 24 groups and 1920 s after the common events.',math:String.raw`t_{\rm cycle}=(36-4)60/(72/3)=80\ \mathrm s`},
        {text:'The available viewing interval is 80 − 10 = 70 s per group.'},
      ],
      check:'Twenty-four groups at 80 s each and the shared four minutes fill the entire session.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A physical mask feature sits 150 mm from the carousel center. The client limits its tangential arc displacement from the commanded mark to 0.75 mm. Assume angle is the only error and use arc length exactly. What maximum angular error magnitude in degrees corresponds to this limit?',
      label:'Angular limit', unit:'°', value:.005*180/Math.PI, abs:0.0005,
      slips:[
        {value:0.005,feedback:'This is the numerical angular bound in radians. Convert to degrees or supply the explicit radian unit.'},
        {value:.005*90/Math.PI,feedback:'The radius is already supplied. Dividing by the full diameter would halve the permitted angle.'},
      ],
      hint:'Use arc displacement equal to radius times angle in radians, then convert to the specified display unit.',
      solution:[
        {text:'Divide the two lengths in matching units.',math:String.raw`|\delta\theta|\le0.75/150=0.005\ \mathrm{rad}`},
        {text:'Express the requirement in degrees.',math:String.raw`|\delta\theta|\le0.005(180/\pi)=0.28648^\circ`},
      ],
      check:'This conversion sets a total angular allowance. Mask placement, bearing motion or optical offsets would consume part of the same displacement allowance if present.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'During each of six independent visitor sessions from the same population, a carousel logs the start and finish events and 600 brightness samples. The investigator needs the sampling uncertainty of the mean session completion time. Which analysis uses the intended observation unit?',
      correct:0,
      options:[
        {text:'Use the six event durations to estimate variation between sessions.',feedback:'The outcome is a complete session. High-rate brightness readings within one session do not create independent session times.'},
        {text:'Treat all 3600 brightness samples as independent completion-time measurements.',feedback:'The brightness readings are both a different quantity and nested within only six sessions.'},
        {text:'Use the smallest brightness sample interval as the standard error of the mean time.',feedback:'Timestamp resolution does not quantify variability between sessions.'},
        {text:'Average all brightness readings first and infer a single session duration from the grand mean.',feedback:'The average removes the event timing needed to identify six completion durations.'},
      ],
      hint:'Identify which experimental unit could be repeated independently to measure another value of the requested outcome.',
      solution:[
        {text:'Derive one time per session from the common start and finish definitions.',math:String.raw`t_j=t_{{\rm finish},j}-t_{{\rm start},j},\qquad j=1,\ldots,6`},
        {text:'Use the sample standard deviation of those six values divided by √6 for a simple independent-session standard error. Assess event-time uncertainty separately.'},
      ],
      check:'Collecting more samples within the same six sessions can improve event location without increasing the number of independent visitors or sessions.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A carousel turns at 18 rpm during a transition. An incremental encoder on the motor reports 500 complete quadrature cycles per motor turn. A reducer requires 8 motor turns per carousel turn. The controller counts all four edges of each cycle. What is the mean decoded edge rate at this speed?',
      label:'Decoded edge rate', unit:'Hz', value:4800, abs:0.5,
      slips:[
        {value:1200,feedback:'This is electrical cycle frequency before counting all four edge transitions per cycle.'},
        {value:600,feedback:'This uses the output speed directly at the motor encoder. Include the reduction ratio.'},
      ],
      hint:'Express carousel speed in revolutions per second and follow the mechanical ratio to the motor before decoding.',
      solution:[
        {text:'The motor turns 8 × 18/60 = 2.4 revolutions per second.',math:String.raw`f_e=2.4(500)(4)`},
        {text:'The decoder receives 4800 edges per second at the stated steady speed.'},
      ],
      check:'This average corresponds to 208.3 μs per edge for uniform spacing. Timing jitter would require a separate minimum-interval check.',
    }},
    {week:'05',task:discrete({
      kind:'number',
      prompt:'Each independent stencil cassette covers a 46° continuous arc of a 270° exhibit panel. Adjacent views must overlap by 6° for alignment, so each additional cassette extends coverage by at most 40°. Overrun past either end is allowed. What is the least whole number of cassettes that can cover the panel?',
      label:'Cassette count', unit:'', value:7, abs:0,
      slips:[
        {value:6,feedback:'Six isolated widths exceed 270° but five required overlaps reduce useful coverage to 246°.'},
        {value:8,feedback:'Check whether seven cassettes already provide enough coverage when every overlap is held at its minimum.'},
      ],
      hint:'Count the first view at its full width and each following view by the available extra coverage.',
      solution:[
        {text:'With n cassettes the largest continuous span is',math:String.raw`L_{\max}=46^\circ+(n-1)40^\circ`},
        {text:'The inequality gives n ≥ 6.6. The minimum integer is seven.'},
      ],
      check:'Six provide 246°. Seven provide 286°, and the allowed end overrun absorbs excess coverage.',
    },{count:['cassette','cassettes']})},
    {week:'06',task:{
      kind:'choice',
      prompt:'Two carousel concepts satisfy the technical screening rules. The museum fixed linear smaller-is-better scoring anchors of 20 s for 100 points and 60 s for zero points on reset time, with clipping outside the interval. A third, slower concept is later added for comparison. How should the original two reset scores change if measured times and approved preferences stay fixed?',
      correct:3,
      options:[
        {text:'Rescale both scores using the expanded range of candidate times.',feedback:'That changes the outcome scale and can change rankings without new evidence about the original concepts.'},
        {text:'Reduce both existing scores by one third.',feedback:'These scores are anchored in measured performance rather than a share of a fixed pool of candidate points.'},
        {text:'Raise both existing scores to 100 points.',feedback:'Being faster than one alternative is different from meeting the 20 s best-reference time.'},
        {text:'Keep both existing scores at their current values.',feedback:'The fixed value function maps each time independently of which other concepts are present.'},
      ],
      hint:'Check which quantities appear in the stated scoring function.',
      solution:[
        {text:'For a measured time t,',math:String.raw`u(t)=100\max(0,\min(1,(60-t)/40))`},
        {text:'The list of alternatives does not appear in this expression. Retain the same scores unless the decision authority explicitly revises the anchors or the data.'},
      ],
      check:'A change to stakeholder priorities may justify revisiting weights. Document it separately from the arrival of another design.',
    }},
    {week:'07',task:{
      kind:'number',unitWords:'v1',
      prompt:'A candidate carousel must index through 45° and report ready within 1.20 s. The average speed over the moving interval is bounded between 50 and 65 degrees per second, including acceleration. Release and latch actions add at most 0.17 s and a separate verification dwell adds 0.16 s. Assume these actions are serial and the adverse limits can occur together. What is the signed guaranteed margin in milliseconds, defined as limit minus worst duration?',
      label:'Time margin', unit:'ms', value:-30, abs:0.1,
      slips:[
        {value:30,feedback:'The upper duration exceeds the requirement, so this definition of margin gives a negative number.'},
        {value:130,feedback:'This only accounts for the movement and release-latch action. Include the verification dwell.'},
      ],
      hint:'A slower average speed produces a longer move. Count each nonoverlapping phase once.',
      solution:[
        {text:'The speed already averages acceleration and deceleration over the move. Adding a separate acceleration allowance would count that time twice. For a fixed angle, the slow end of the speed range gives the longest move.',math:String.raw`t_{\rm move}=\frac{\Delta\theta}{\bar\omega}\le\frac{45^\circ}{50^\circ/\mathrm s}`},
        {text:'At 50 degrees per second the complete moving interval lasts 0.90 s.',math:String.raw`T_{\max}=45/50+0.17+0.16=1.23\ \mathrm s`},
        {text:'Subtract the worst duration from the requirement.',math:String.raw`M=1000(1.20-1.23)=-30\ \mathrm{ms}`},
      ],
      check:'The supplied bounds do not establish compliance for all allowed cases. A measured run at higher speed might still finish within the requirement.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A curator asks for a carousel that “keeps the queue moving.” A volunteer reports that most delay occurs while identifying and resetting the next mask, and visitors need uninterrupted viewing time. Which definition of service could expose both requirements?',
      correct:2,
      options:[
        {text:'Mean drive speed during unloaded advances between successive mask positions',feedback:'An unloaded motor speed omits mask identification, visitor use and reset activity.'},
        {text:'Button presses per session from the initial request through reset',feedback:'Repeated button presses need not correspond to completed group presentations.'},
        {text:'Full-duration views of the requested mask per session including reset',feedback:'This separates throughput from the visitor’s actual viewing service and includes reset within the process boundary.'},
        {text:'Mean mask illuminance recorded after each advance during a session',feedback:'Illuminance can be a technical requirement, but one light measurement cannot establish queue throughput.'},
      ],
      hint:'Follow a group from the previous reset to the point where the next group can start.',
      solution:[
        {text:'Define what counts as a correct presentation and the minimum usable viewing interval. Mark the start and end events for the station cycle.'},
        {text:'Count completed group services across representative sessions, including time for identification, correction and reset. Record visitor and volunteer observations separately.'},
      ],
      check:'A shorter presentation alone could improve throughput while degrading the service visitors need.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A synchronized trial pairs the original and revised carousel procedure on five independent museum sessions. The observed old-minus-new durations are +6, −2, +4, +8 and +9 s. Each duration uses two event timestamps, each with an independent hard quantization bound of ±0.10 s. Ignore sampling uncertainty and clock drift. What is the smallest compatible mean saving under simultaneous adverse timestamp errors?',
      label:'Lower timing bound', unit:'s', value:4.6, abs:0.005,
      slips:[
        {value:4.8,feedback:'Each paired difference uses four timestamps, two per duration. The two duration errors can oppose each other.'},
        {value:5,feedback:'This is the measured mean before the timing bound. The question asks for a worst compatible true value.'},
      ],
      hint:'Count the number of independently bounded event readings entering one difference. A worst-case mean need not average their bounds away.',
      solution:[
        {text:'Each paired saving uses four timestamps. To make the saving smallest, shorten the old interval by moving its finish earlier and its start later. Lengthen the new interval by doing the opposite.',math:String.raw`d=(t_{o,f}-t_{o,s})-(t_{n,f}-t_{n,s})`},
        {text:'The signed mean saving is (6 − 2 + 4 + 8 + 9)/5 = 5 s.',math:String.raw`b_{\rm pair}=2(0.10)+2(0.10)=0.40\ \mathrm s`},
        {text:'The adverse correction can occur on every pair.',math:String.raw`\bar d_{\min}=5.0-0.4=4.6\ \mathrm s`},
      ],
      check:'The timing bound describes these five observed pairs only. It does not bound the mean saving in future visitor sessions.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A concept list combines either manual or motor drive with two indexing mechanisms and three signal-processing methods. One signal method requires a powered encoder that the manual architecture explicitly excludes. All other pairings are compatible. What should the feasibility inventory contain?',
      correct:1,
      options:[
        {text:'Twelve feasible, six manual and six motor-driven.',feedback:'Two manual combinations contain the excluded encoder-based signal method.'},
        {text:'Ten feasible, four manual and six motor-driven.',feedback:'The manual path supports two indexing by two signal methods and the motor path supports two by three.'},
        {text:'Six feasible, zero manual and six motor-driven.',feedback:'The manual architecture still permits the other two signal methods.'},
        {text:'Eight feasible, four manual and four motor-driven.',feedback:'The exclusion applies to manual drive alone. Motor combinations can retain this method.'},
      ],
      hint:'Condition the option count on drive type instead of multiplying a single unrestricted set.',
      solution:[
        {text:'Count the feasible branches separately.',math:String.raw`n=2(2)+2(3)=10`},
        {text:'Two of the original twelve tuples fail the named dependency. Keep the reason in the record so that later revisions can be screened consistently.'},
      ],
      check:'Ten compatible combinations are candidates for performance checks. Compatibility alone does not verify their timing or optical requirements.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Two technically eligible museum carousel concepts have agreed higher-is-better scores. The belt drive scores 76 for viewing stability and 85 for setup. The direct drive scores 92 for stability and 55 for setup. Stability weight w may range from 0.55 to 0.80, with setup weight 1 − w. Find the smallest signed direct-minus-belt score over this interval.',
      label:'Minimum score gap', unit:'score points', value:-4.7, abs:0.01,
      slips:[
        {value:6.8,feedback:'This is the largest gap at the high stability weight. The question asks for the minimum over the allowed interval.'},
        {value:4.7,feedback:'At the lowest stability weight the direct concept trails the belt design. Retain the specified difference sign.'},
      ],
      hint:'Express the weighted gap as a linear function and evaluate its endpoints.',
      solution:[
        {text:'The signed gap is',math:String.raw`D(w)=(92-76)w+(55-85)(1-w)=46w-30`},
        {text:'The positive slope places the minimum at the lower endpoint.',math:String.raw`D(0.55)=25.30-30=-4.70`},
      ],
      check:'The gap at 0.80 is +6.8. Neither design wins throughout this weight range, so the comparison depends on stakeholder priorities.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'The maximum admitted angular mismatch at a constellation mask edge is 0.42°. The preliminary design bounds the mechanical indexing term by 0.17° and the removable cassette offset by 0.09°. The independent verification comparison needs a further 0.06° allowance. Treat terms as distinct and potentially aligned. What maximum bound is left for all encoder and controller errors combined?',
      label:'Remaining angle budget', unit:'°', value:0.1, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Part of the angle budget remains. Set aside indexing, cassette offset and verification once each, then give the balance to combined control error.",
        above:"Aligned errors could exceed the mask limit. Add your proposed bound to the indexing, cassette and verification allowances and compare the sum with the edge requirement."
      },
      slips:[
        {value:0.16,feedback:'This allocates the entire remaining physical budget and leaves nothing for the verification comparison.'},
        {value:0.25,feedback:'The cassette offset and independent comparison allowance remain to be reserved after mechanical indexing.'},
      ],
      hint:'Build one adverse-sum inequality covering the intended final comparison.',
      solution:[
        {text:'Use the reported indexing and cassette terms once each.',math:String.raw`0.17+0.09+b_{\rm control}+0.06\le0.42`},
        {text:'Solve for the remaining combined contribution.',math:String.raw`b_{\rm control}\le0.10^\circ`},
      ],
      check:'At this value the comparison uses the whole 0.42° limit. It is an allocation for later verification, not proof of the achieved control error.',
    }},
  ],
} satisfies Assessment
