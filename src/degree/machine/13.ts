import figures from '../figures/machine/13'
import {discrete} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Verification, failure review and maintainability',
  question:'A prototype repeats a move thousands of times. What can this establish about production units, and what remains untested?',
  goals:['Define verification at the physical location and operating state of a requirement.','Separate independent mission evidence from a long exposure on one unit.','Turn a failure signature into a diagnostic test and a maintainability decision.'],
  needs:['Probability of independent events','Logarithms and inequalities','Bounds on a measured quantity'],
  workshop:'12-04',
  sections:[
    {title:'Make a claim narrow enough to test',steps:[
        {text:'For each requirement record the configuration, stimulus, output location, measurement method, acceptance rule and evidence. A travel encoder can verify motor displacement while the function depends on the position of a cutting edge. Consider structural deflection and reversal at the actual endpoint.'},
        {text:'Verification asks whether the delivered configuration meets the specified requirements. Validation asks whether those requirements and the resulting system address the intended use. A correctly verified unloaded position can leave the loaded user task unresolved.'},
        {text:'For a signed measured error z with a credible absolute error bound b, the entire interval from z − b to z + b lies within a symmetric ±L limit when |z| + b ≤ L. A straddling interval needs better evidence or the disposition specified by the acceptance plan.'},
      ]},
    {title:'Count independent missions',steps:[
        {text:'Define a mission with a duration, duty, environment and pass criterion. Suppose n independent representative units each attempt one mission and each has the same success probability R. The chance of seeing no failures under that model is R raised to n.'},
        {text:'For an all-success outcome the exact one-sided binomial lower confidence bound at confidence 1 − α solves the following equation. For a prespecified all-success demonstration, require R₀ⁿ ≤ α. Taking logs gives n ln R₀ ≤ ln α. Because ln R₀ is negative for 0 < R₀ < 1, division reverses the inequality. Round the resulting count up.',math:String.raw`R_L^n=\alpha,\qquad R_L=\alpha^{1/n},\qquad n\ge\frac{\ln\alpha}{\ln R_0}`},
        {text:'This confidence procedure concerns repeated sampling under stated assumptions. It cannot assign the probability that a particular installed unit will last forever. An observed failure requires the full binomial calculation or a revised model.'},
        {text:'Repeated cycles on one specimen can provide valuable endurance evidence while sharing its material, assembly and accumulated wear. Counting each cycle as another independently manufactured unit would ignore those shared conditions.'},
      ]},
    {title:'What if the test plan allows one failure?',steps:[
      {text:'Suppose a plan will accept at most one mission failure among n independent, representative assemblies. Each attempts one identical mission. Choose n in advance so a process with success probability 0.90 has at most a 5% chance to pass. A smaller success probability makes passing even less likely.'},
      {text:'At the boundary, all successes have probability 0.90 to the power n. With exactly one failure, any of the n units can be the exception. Add the mutually exclusive events.',
        math:'P_{\\rm pass}=0.90^n+n(0.10)(0.90)^{n-1}'},
      {text:'At 45 assemblies this is 0.05237. At 46 it is 0.04800. Adding another trial cannot turn two failures into one, so 46 is the smallest fixed count meeting the condition.'},
      {text:'This plan treats one failure as an observation requiring investigation. Deleting it and applying the zero-failure formula to the survivors would overstate the evidence. Restarting repeatedly until a set passes would also change the probability being controlled.'}
    ]},
    {title:'Separate the symptom from the mechanism',steps:[
        {text:'Start a failure review with the observed loss of function and its consequence. Propose competing physical causes, including a measurement artifact. For each, predict a different observation under a controlled change before adjusting the assembly.'},
        {text:'Suppose a stage drifts with temperature and also jumps after reversal. Simultaneous motor and stage readings can reveal motion downstream of the encoder. Holding the load and direction fixed while changing temperature can separate thermal drift from backlash. Keep the original data and configuration record.'},
        {text:'For a repairable machine, define the time when operation is required and identify which delays count as downtime. Demonstrated availability measures the fraction of required time available. A replaceable cartridge may reduce outage duration even when the failure frequency stays the same.',math:String.raw`A_{\rm obs}=\frac{t_{\rm up}}{t_{\rm up}+t_{\rm down}}`},
      ]},
  ],
  worked:[
    {title:'Read an all-success report',prompt:'Twenty independently selected assemblies each complete one specified duty without failure. Find the one-sided 95% lower confidence bound and the planned all-success count for a lower bound of 0.95.',
      steps:[
        {text:'The tail probability is 0.05. The lower bound is 0.05^(1/20) ≈ 0.861.'},
        {text:'For the stronger target, use ln(0.05)/ln(0.95) ≈ 58.40 and round upward to 59 assemblies.'},
        {text:'Each assembly must complete the defined mission for this particular demonstration rule. Exposure outside that population or mission needs separate justification.'},
      ],check:'At R = 0.95 the probability of all successes is just above 0.05 for 58 units and just below it for 59. This checks the rounding direction.'},
    {title:'Evaluate service access',prompt:'A stage is required for 500 h. Three faults each take 1.5 h to diagnose, 3 h to access and 0.5 h to repair and verify. Compare a revised access panel reducing access time to 0.5 h. Include every listed delay and assume no other outages.',
      steps:[
        {text:'Current downtime is 3(1.5 + 3 + 0.5) = 15 h. Observed availability is 485/500 = 0.970.'},
        {text:'Holding the event count fixed, the alternative would need 3(1.5 + 0.5 + 0.5) = 7.5 h of downtime.'},
        {text:'The projected availability becomes 492.5/500 = 0.985. The design recovers 7.5 required hours.'},
      ],check:'The projection does not establish a lower failure rate. It assumes that the new access method leaves fault frequency and verification effort unchanged.'},
    {
      title:"Does the positioning error follow the encoder?",
      prompt:"Two indexers A and B can each use either encoder X or Y. A simulated crossover trial gives signed endpoint errors in μm of AX = 42, AY = 37, BX = 18 and BY = 31 at one target and approach direction. Allow ±2 μm per observation, with any combination possible. Could a fixed indexer bias plus a fixed encoder bias explain the readings?",
      steps:[
        {text:"Under the proposed model, changing only the encoder must change the error by the same amount on either machine.",math:"e_{ij}=b_i+c_j,\\qquad e_{iX}-e_{iY}=c_X-c_Y"},
        {text:"Subtract the readings within each indexer. Even the sign of the apparent encoder effect changes.",math:"\\Delta_A=+5\\ \\mathrm{\\mu m},\\qquad \\Delta_B=-13\\ \\mathrm{\\mu m}"},
        {text:"Subtract once more to remove both proposed fixed effects. Even if all four reading errors reinforce one another, they can account for only 8 μm of the observed 18 μm contrast.",math:"\\Delta_A-\\Delta_B\\in[10,26]\\ \\mathrm{\\mu m}"},
        {text:"Zero lies outside the possible interval. Repeat with the swap order reversed and a fixed thermal condition to separate time drift from an encoder–mount interaction before replacing a component."},
      ],
      check:"Predict BY from the other three readings. The additive model gives 37 + 18 − 42 = 13 μm with a 6 μm bound, far below the 29 to 33 μm interval measured for BY.",
    },
  ],
  practice:[
    {kind:'choice',correct:2,options:[
        {text:'A production sample of 500 units has passed one mission each.',feedback:'The cycles share one specimen, including its dimensions, wear and environment.'},
        {text:'The carriage will complete every future reversal.',feedback:'The test provides a finite exposure and cannot exclude later wear or an environmental change.'},
        {text:'This specimen survived the recorded duty through 500 cycles.',feedback:'The result is meaningful endurance evidence tied to the tested configuration.'},
      ],prompt:'A team runs 500 reversal cycles on one carriage. Which conclusion is warranted from a complete run without failure?',hint:'Identify what was independently selected from production.',
      solution:[
        {text:'Record one specimen, the full 500-cycle exposure and the defined failure threshold.'},
        {text:'To infer a fleet mission probability, plan representative independent unit trials or justify a model linking repeated exposures to population variability.'},
      ],check:'A new payload or different thermal environment changes the mission to which the observation applies.'},
    discrete({kind:'number',label:'Minimum count',unit:'count',value:29,abs:0.001,slips:[
        {value:28,feedback:'At the target reliability, the chance of 28 successes is still above the stated tail probability.'},
      ],prompt:'Plan an all-success demonstration for a one-sided 95% lower confidence bound of at least 0.90. How many independent complete unit missions are needed under the binomial model?',hint:'Use a tail probability of 0.05. Check the two integers adjacent to the logarithmic result.',
      solution:[
        {text:'Solve 0.90ⁿ ≤ 0.05. The logarithmic ratio is about 28.43.'},
        {text:'Round up to 29 missions. They must be independent, and all 29 must succeed.'},
      ],check:'The probabilities at 28 and 29 are about 0.0523 and 0.0471, respectively.'},{count:['mission','missions','trial','trials','success','successes','unit mission','unit missions','complete unit missions']}),
    {kind:'number',label:'Largest acceptable reading magnitude',unit:'μm',value:72,abs:0,context:'length limit',slips:[
        {value:88,feedback:'That outer reading can include an actual magnitude of 96 μm.'},
      ],prompt:'A design requires actual endpoint error within ±80 μm. A measurement has bounded error ±8 μm. Find the largest displayed error magnitude that guarantees compliance under the bound.',hint:'Place the entire measurement interval within the acceptance limits.',
      solution:[
        {text:'The largest compatible actual magnitude for a given reading magnitude m is m + 8 μm.'},
        {text:'Requiring m + 8 ≤ 80 gives m ≤ 72 μm.'},
      ],check:'A reading of 72 μm is on the inclusive boundary. Any increase, even to 72.01 μm, allows a true error above the limit. A reading of 73 μm spans 65 to 81 μm and remains inconclusive.'},
    {kind:'number',label:'Demonstrated availability',unit:'%',value:98.5,abs:0.005,slips:[
        {value:99.125,feedback:'This includes active repair only. The definition also counts the wait for parts.'},
      ],prompt:'A machine is required for 800 h. It loses 7 h during active repairs and 5 h waiting for parts. Both delays count and do not overlap. Find observed availability as a percentage.',hint:'Count all disjoint intervals that the machine was unavailable while required.',
      solution:[
        {text:'Available time is 800 − 7 − 5 = 788 h.'},
        {text:'Divide by 800 and multiply by 100 to get 98.5%.'},
      ],check:'Eliminating the wait alone could recover at most 5 h under the stated event record.'},
  ],
  assignment:{title:'Review repeatability and service claims',brief:'A team requires the magnitude of carriage endpoint error to be at most 0.060 mm after approaching the same target from either direction. A reference instrument with a ±0.008 mm error bound gives +0.046 mm from the left and −0.056 mm from the right on one prototype. A separate durability trial records 40 representative independent units completing a stated mission with zero failures. The fleet goal is a one-sided 90% lower confidence bound of 0.98 for that mission. Required uptime is tracked over 1000 h with two outages of 9 h each.',
    deliverables:['Classify each endpoint reading and propose a controlled test to distinguish drivetrain lost motion from an instrument zero error.','Determine the demonstrated lower bound and the required total independent all-success sample for the fleet goal.','Calculate observed availability and estimate the effect of halving each outage. Explain which claims the repair change leaves open.'],
    review:[
        {text:'The first interval runs from +0.038 to +0.054 mm and passes. The second runs from −0.064 to −0.048 mm and straddles the lower limit. Compare both directions using a second calibrated reference, holding temperature and payload fixed.'},
        {text:'Subtracting the observations cancels a common constant zero shift. Even allowing two opposing 0.008 mm instrument errors leaves at least 0.102 − 0.016 = 0.086 mm between the two true positions. Compare motor and output traces to distinguish lost motion downstream of the motor from control behavior. Avoid identifying a specific faulty part from two readings.'},
        {text:'The mission bound is 0.10^(1/40) ≈ 0.9441. A prespecified demonstration with the same model needs at least 114 independent all-success missions. Keep the trial plan explicit before combining evidence.'},
        {text:'Observed availability is 982/1000 = 0.982. Projected availability with both outages halved is 0.991. The shorter repair has no demonstrated effect on the failure probability or the endpoint errors.'},
      ]},
  readings:[
    {title:'NASA Systems Engineering Handbook, product verification and validation',url:'https://www.nasa.gov/reference/5-0-product-realization/',lookFor:'Compare verification of specified requirements with validation under representative use.'},
    {title:'NIST Dataplot, proportion confidence intervals',url:'https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm',lookFor:'Identify which confidence limit and tail apply to a run of successes.'},
    {title:'NASA Kennedy Space Center, availability',url:'https://extapps.ksc.nasa.gov/Reliability/Documents/Availability_What_is_it.pdf',lookFor:'Compare the uptime and downtime terms in different definitions of availability.'},
  ],
} satisfies Week
