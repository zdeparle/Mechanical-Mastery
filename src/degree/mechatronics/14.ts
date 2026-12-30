import figures from '../figures/mechatronics/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Integration review for a positioning stage',
  question:'A stage reaches its encoder target on every trial. Is the complete positioning system ready for a new payload?',
  goals:['Build an end-to-end test that retains reference validity, actual actuation and independent payload evidence.','Find the first failed condition in a synchronized acceptance record.','Defend a design decision under simultaneous force, voltage, timing and measurement constraints.'],
  needs:['Force and voltage envelopes','Position and time uncertainty','Sampled supervisor logic'],
  workshop:'04-04',
  sections:[
    {title:'Define the boundary of the demonstration',steps:[
        {text:'Write a trial card before studying the traces. State the payload, direction of approach, command and start time, position reference, update rate, actuator limits, ambient conditions and initial controller state. Record whether each value is commanded, estimated, simulated or independently measured.'},
        {text:'A valid motion trial has both numerical and logical conditions. The stage may need a current reference latch, no data gap, bounded command age, credible sensor health and a complete settling window. A table of final position errors cannot establish all of those conditions.'},
        {text:'Use a proposed test matrix with rows for nominal motion, reversal, heavier payload, measurement loss, stale messages and restart. For every row, write the expected response in advance. A deliberately invalid input should produce the specified diagnostic behavior.'},
      ]},
    {title:'Trace the limiting interface',steps:[
        {text:'At the largest simultaneous speed and force, map the load to current and check voltage, including the rate of current change. Compare peak current against the drive ceiling, RMS heating against the duty model and actual tracking against the independent reference.'},
        {text:'Estimate how old a position observation can be when applied. Include acquisition, queueing, computation, command transfer and any hold period relevant to the requirement. Use only nonoverlapping intervals and one clock convention.'},
        {text:'If a change in reduction buys torque margin but removes speed margin, test both points with the same candidate. Passing the force test on one design and the speed test on another does not qualify either design.'},
      ]},
    {title:'Separate sampled evidence from a continuous bound',steps:[
        {text:'For an independent position estimate y, target r and absolute reading-error bound E, require the measured absolute error plus E to fit the allowed error ε at each required time. Use an inclusive comparison if the specification includes equality.',math:String.raw`|y_k-r|+E\le\varepsilon`},
        {text:'If the requirement is continuous, samples alone can miss a brief excursion. For a constant target and a credible absolute speed bound V between samples separated by at most h, every interior time lies within h over two of a sample when both endpoints are present.',math:String.raw`|x(t)-r|\le\max_k|y_k-r|+E+Vh/2`},
        {text:'A missing endpoint, larger actual sample gap or moving target changes this result. For a moving target bound the speed of tracking error itself. If this global bound exceeds the limit, inspect each interval. Let A and B be bounds on absolute error at its two endpoints separated by time h. At elapsed time s the error magnitude is bounded both by A + Vs and by B + V(h − s). The smaller is at most their average, (A + B + Vh)/2. This sharper bound can settle a case that the global estimate leaves open.'},
      ]},
    {title:'When do signed endpoints sharpen a continuous error bound?',steps:[
      {text:'A simulated carriage holds a fixed target. The signed position errors at the ends of a 2 ms interval read +12 and −6 μm, each within ±1 μm. Speed magnitude stays below or equal to 12 μm/ms. Require true absolute error no larger than 17 μm throughout.'},
      {text:'Using only endpoint magnitudes gives (13 + 7 + 24)/2 = 22 μm. Retain the signs instead. At elapsed time s in milliseconds, both endpoint upper bounds apply.',
        math:'e(s)\\le\\min\\{13+12s,-5+12(2-s)\\}\\le16\\quad(\\mathrm{\\mu m})'},
      {text:'The minimum of two numbers cannot exceed their average. For a lower bound use the maximum of the two lower estimates, which is at least their average.',
        math:'e(s)\\ge\\max\\{11-12s,-7-12(2-s)\\}\\ge-10\\quad(\\mathrm{\\mu m})'},
      {text:'This interval clears the requirement by at least 1 μm. A path from +13 to +16 in 0.25 ms and then to −5 in 1.75 ms attains the upper bound at the allowed speed.'}
    ]},
  ],
  worked:[
    {title:'Why the final reading is insufficient',prompt:'A simulated settled-position check requires independent error within ±40 μm at five scheduled instants. The signed errors are 18, 28, 38, 25 and 14 μm. Each observation has a hard error bound of 4 μm. Require the full measurement interval to fit.',
      steps:[
        {text:'The last error has a worst-case magnitude of just 18 μm. It would pass a final-only check.'},
        {text:'Predict which one-based indices fail the evidence rule and how much margin remains at the worst point.',program:{source:String.raw`errors = [18, 28, 38, 25, 14]
margins = [40-abs(x)-4 for x in errors]
bad = [j for j,m in enumerate(margins,1) if m<0]
print(bad, min(margins))`,output:'[3] -2',explain:'The first and last readings have positive margin. The third reading alone makes the whole window inconclusive.'}},
        {text:'The third sample can be as high as 42 μm and as low as 34 μm. It is inconclusive relative to the requirement. This trace cannot support an unconditional pass.'},
      ],check:'A bound reduced to 2 μm at the third sample would just meet the inclusive requirement if the center reading did not move.'},
    {title:'Check the voltage during a payload change',prompt:'A direct-drive model has force constant 10 N/A, induced voltage constant 10 V per m/s, winding resistance 2 Ω and inductance 4 mH. It must accelerate 8 kg at 3 m/s² against 6 N at 0.5 m/s. Current is rising at 500 A per second. Limits are 4 A and 12 V. Does the simultaneous demand fit, and what current rate would place it exactly on the voltage ceiling?',
      steps:[
        {text:'The total demand is 30 N. Required current is 3 A, within the amplitude ceiling.'},
        {text:'Resistive, motion and inductive voltage components are 6, 5 and 2 V. The 13 V sum exceeds the available voltage by 1 V.'},
        {text:'At this operating instant only 1 V is available for current rise after resistance and induced voltage. This bounds current rate at 250 A per second.'},
      ],check:'A steady-current check would predict 11 V and miss the shortfall. A changed motion profile needs a fresh simultaneous check.'},
    {
      title:"Does a faster sample path make the move feasible?",
      prompt:"A horizontal 4.00 kg carriage must travel 0.120 m forward from rest to rest in at most 0.500 s. A 10 N/A actuator allows ±1.00 A. Drag is 2 N backward during forward motion. The timing contract requires peak speed times maximum sample age to stay within 0.120 mm. Compare ages of 0.400 and 0.350 ms. Assume instantaneous switching, adequate voltage and no other limits.",
      steps:[
        {text:"The current limit gives 10 N of force in either direction. Drag subtracts during launch and adds to braking. The fastest admissible motion uses maximum acceleration, then the allowed speed, then maximum braking.",math:"a_+=(10-2)/4=2,\\qquad a_-=(10+2)/4=3\\quad(\\mathrm{m/s^2})"},
        {text:"At 0.400 ms the speed cap is 0.300 m/s. Accelerating and braking consume 0.0375 m together. The remaining 0.0825 m requires 0.275 s of cruise. Total time is 0.525 s, too long."},
        {text:"At 0.350 ms the cap rises to about 0.34286 m/s. The two ramps still fit inside the stroke. Substitute their distances into the cruise time and add both ramp times.",math:"T=\\frac{D}{V}+\\frac{V}{2}\\left(\\frac{1}{a_+}+\\frac{1}{a_-}\\right)\\approx0.49286\\ \\mathrm s"},
        {text:"The shorter age admits a feasible ideal trajectory. Its roughly 7.14 ms margin must cover any extra delays omitted from this model."},
      ],
      check:"For a fixed 0.500 s, the speed trace lies below the launch ramp, speed cap and backward braking ramp. Their lower envelope encloses at most 0.1125 m with the first cap and about 0.12245 m with the second. Only the latter spans the stroke.",
    },
  ],
  practice:[
    {kind:'number',label:'Maximum count age',unit:'ms',value:0.4,abs:0.002,slips:[
        {value:0.75,feedback:'This assigns the entire tolerance to timing.'},
      ],prompt:'A moving-stage budget permits 90 μm total error. Static and tracking terms consume 42 μm. Speed is bounded by 120 mm/s. Find maximum sample age if no other allowance is required.',hint:'Convert the remaining distance to time using the largest allowed speed.',
      solution:[
        {text:'The remaining 48 μm must cover motion at up to 120 μm per millisecond.'},
        {text:'The maximum age is 48 divided by 120, or 0.40 ms.'},
      ],check:'A scheduled interval of 0.40 ms would leave no extra age for a delayed measurement if the entire interval were spent holding it.'},
    {kind:'choice',correct:1,options:[
        {text:'Accept on the zero motor error.',feedback:'Motor equality cannot establish tray position while the independent channel is absent.'},
        {text:'Await a complete independent record.',feedback:'The required evidence is incomplete even though the inner loop appears consistent.'},
        {text:'Report an established carriage error violation.',feedback:'The missing samples do not establish the value of the actual error either.'},
      ],prompt:'A trace loses its independent position reference for three required samples. Motor position and command agree throughout. The rule requires valid independent observations across the window. How should the trial be judged?',hint:'Does any retained signal observe the missing part of the load path?',
      solution:[
        {text:'A valid test needs independent evidence at every specified observation.'},
        {text:'Investigate why the reference disappeared and repeat the entire trial under the prescribed conditions. Retain the failed test record with its time gap.'},
      ],check:'Successful feedback can coexist with a downstream slip or reference error that only the independent channel would observe.'},
    {kind:'number',label:'Continuous error bound',unit:'μm',value:36,abs:0.01,slips:[
        {value:48,feedback:'A full-gap allowance is conservative but misses the tighter nearest-endpoint result requested.'},
      ],prompt:'A stationary target has a complete set of endpoint samples at gaps no larger than 2 ms. Maximum observed error magnitude is 20 μm and instrument error is bounded by 4 μm. Independent evidence bounds speed at 12 mm/s throughout. Find the nearest-sample bound between observations.',hint:'Every interior instant lies at most half a gap from a sample when both endpoints are present.',
      solution:[
        {text:'At most 1 ms separates any instant from a sampled endpoint, permitting 12 μm of travel.'},
        {text:'Add 20 μm observed error and 4 μm instrument error to obtain 36 μm.'},
      ],check:'The extra term would vanish for a verified stationary load, leaving just the measured error allowance.'},
    {kind:'number',label:'Voltage margin',unit:'V',value:-1.2,abs:0.005,slips:[
        {value:0.8,feedback:'This is the margin calculated after omitting the current-rate demand.'},
      ],prompt:'A drive has an 18 V positive ceiling. At one simultaneous demand, induced voltage is 10 V, current is 4 A through 1.8 Ω, and current rises at 1,000 A per second through 2 mH. Compute available voltage minus required voltage.',hint:'Count the inductive term with a positive sign for the rising current.',
      solution:[
        {text:'The resistance drop is 7.2 V and inductance requires 2 V.'},
        {text:'Including the 10 V induced term gives a 19.2 V request. The signed margin is 18 − 19.2 = −1.2 V.'},
      ],check:'Reducing current slew at that instant to 400 A per second would just meet the ceiling under the ideal linear model.'},
  ],
  assignment:{title:'Defend the next stage revision',brief:'Review a synthetic direct-drive stage with total moving mass 6 kg, force constant 12 N/A, induced voltage constant 12 V per m/s, R of 2 Ω and L of 3 mH. Limits are 3 A and 15 V. A recorded demand combines 4 m/s² acceleration, 6 N resistance, speed 0.60 m/s and current rate 1,000 A per second. In a separate moving interval, speed is bounded by 0.60 m/s for the entire sample age of at most 0.18 ms. The age allocation is 0.10 mm. In the settled window the independent signed errors at 0, 2, 4, 6 and 8 ms are 12, 22, 26, 20 and 16 μm, each with ±3 μm hard error. Require continuous error within ±35 μm for that window. Speed is independently bounded by 8 mm/s then. A replayed missing-reference trial correctly raises a flag but reports the move complete despite a rule requiring valid reference throughout.',
    deliverables:['Write a four-row review covering simultaneous actuation, moving sample age, continuous settled error and missing-reference response.','Classify demonstrated failures separately from insufficient evidence and compute the relevant margins.','Propose a revision and an independent repeat plan covering both directions, deadline variation and an injected missing sample.'],
    review:[
        {text:'Actuation needs 30 N and 2.5 A. The voltage terms are 5, 7.2 and 3 V, totaling 15.2 V. Current has 0.5 A margin but voltage falls short by 0.2 V. The maximum current rate at this instant is about 933 A per second.'},
        {text:'Moving age permits 0.108 mm of travel. The bound exceeds the allocation by 0.008 mm. At this speed bound the age must be at most 1/6 ms. A limit of 166 μs on a whole-microsecond grid would fit. Alternatively, reduce the speed bound. The record alone does not prove an actual 0.108 mm tracking error.'},
        {text:'The settled samples individually clear the limit. The global estimate 26 + 3 + 8 = 37 μm is inconclusive. Use both endpoints of each 2 ms interval. Individual absolute bounds are 15, 25, 29, 23 and 19 μm. At 8 μm/ms, each pair A, B gives an interval bound (A + B + 16)/2. These are 28, 35, 34 and 29 μm. The whole window therefore meets the inclusive 35 μm requirement with zero guaranteed reserve. For example, a true error of 25 μm at 2 ms could reach 35 μm at 3.25 ms and fall to 29 μm at 4 ms.'},
        {text:'The missing-reference replay directly contradicts the completion rule. Withhold acceptance. Retest a revised trajectory and timing budget, replay the gap at each supervisor transition and obtain new independent position data. Repeat on a 1 ms grid with both approaches under the revised payload. Exercise the largest permitted delivery delays. Verify that an injected loss suppresses completion and that no stale reference is reused. Recompute the bound from the new measurements because a faster grid can reveal a larger observed maximum.'},
      ]},
  readings:[
    {title:'MIT 2.737, mechatronics laboratory and project scope',url:'https://ocw.mit.edu/courses/2-737-mechatronics-fall-2014/pages/syllabus/',lookFor:'Inspect the expectations for experimental evidence and an integrated mechatronic project.'},
    {title:'NASA Systems Engineering Handbook, verification and validation matrices',url:'https://www.nasa.gov/reference/system-engineering-handbook-appendix/',lookFor:'Match each review row with a named independent observation or a required fault response.'},
    {title:'NASA, fault protection practices',url:'https://extapps.ksc.nasa.gov/reliability/Documents/Preferred_Practices/1243.pdf',lookFor:'Distinguish recognizing an invalid signal from carrying out the required recovery action.'},
  ],
} satisfies Week
