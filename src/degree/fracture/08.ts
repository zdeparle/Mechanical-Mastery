import figures from '../figures/fracture/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Inspection evidence and detectable cracks',
  question:'An inspection reports no indication. How much has the evidence changed, and how many chances remain to find a growing crack?',
  goals:['Distinguish detection probability, sizing accuracy and false calls.','Update a simple defect probability after a positive or negative result.','Combine growth exposure with inspection timing and test sensitivity to shared misses.'],
  needs:['Conditional probability','Bounds on flaw size','Crack propagation over a specified interval'],
  workshop:'12-02',
  sections:[
    {title:'Define the inspection population',steps:[
        {text:'A probability-of-detection curve p(a) describes the fraction of relevant flaws of size a that a specified procedure would identify over its represented inspection conditions. Geometry, orientation, depth, access, equipment, surface and operators affect the population. A laboratory result may transfer poorly to a hidden bore.'},
        {text:'An a90/95 statement is commonly expressed as the flaw size at which a one-sided 95% lower confidence bound for detection probability reaches 0.90 under the evaluated procedure. Confidence in a fitted curve and the probability of finding a new flaw are different quantities.'},
        {text:'A detected flaw may still be sized inaccurately. Retain the sizing method and error model separately from detection capability. An absence of indication is compatible with an undetected flaw and cannot be treated as an observed size of zero.'},
      ]},
    {title:'Condition on the test outcome',steps:[
        {text:'Define D as a particular defect class in a specified population and π as its prevalence. Let p be the probability of a call given this class and f the probability of a call in its absence. Assume these summarize the relevant mix of sizes and inspection conditions.'},
        {text:'For a negative inspection, the numerator is the chance of both a defect and a miss. The denominator sums all ways of obtaining a negative result. A positive call changes both terms.',math:String.raw`P(D\mid -)=\frac{\pi(1-p)}{\pi(1-p)+(1-\pi)(1-f)},\qquad P(D\mid +)=\frac{\pi p}{\pi p+(1-\pi)f}`},
        {text:'If πp equals (1 − π)f, genuine and false calls are equally likely among positive results. At still lower prevalence most calls are false even though p and f have not changed. That is a reason to plan confirmation. Inspecting only previously suspect parts also changes the prevalence relative to a random fleet sample.'},
      ]},
    {title:'Count opportunities before the endpoint',steps:[
        {text:'Take a specified starting size and use a supported growth model to estimate the cycles until a separate terminal condition. Place inspections on a timeline. The first opportunity depends on when the flaw enters the modeled range relative to the schedule. An inspection at the terminal condition may be too late.'},
        {text:'If the flaw is present and misses at the individual opportunities are conditionally independent with known detection probabilities pⱼ, multiply their miss probabilities. A common inaccessible region can invalidate that independence.',math:String.raw`P(\text{all miss}\mid\text{flaw path})=\prod_j(1-p_j)`},
        {text:'An opportunity only helps if the result can trigger an effective response before the endpoint. Include turnaround, uncertainty in growth, missed appointments and differences between nominal and actual duty. Calculations here compare assumptions and do not authorize an operating schedule.'},
      ]},
    {title:'How many inspections can lead to a timely response?',steps:[
      {text:'In a synthetic record, a flaw enters the detectable range at an unknown point between checks spaced 40,000 cycles apart. Assume the wait W to the first check is uniform over that interval. A response takes 15,000 cycles after a call. It must finish strictly before a modeled endpoint 107,000 cycles after entry.'},
      {text:'The last useful detection must occur before 92,000 cycles. Checks at W and W + 40,000 always qualify. The third at W + 80,000 qualifies only for W below 12,000 cycles, a 30% chance.'},
      {text:'For this exercise, suppose every useful check independently misses with probability 0.20 on the fixed growth path. Condition first on the number of opportunities.',
        math:'P(\\text{no timely call})=0.70(0.20)^2+0.30(0.20)^3=0.0304'},
      {text:'When the entry phase is unknown and no distribution is justified, the two-check case gives 4% under the same miss model. A mean opportunity count of 2.3 cannot be used as a fractional number of independent inspections.'}
    ]},
  ],
  worked:[
    {title:'Interpret a fleet of indications',prompt:'Out of an illustrative population of 10000 parts, 2% have the specified defect class. A procedure detects 90% of that class and falsely calls 1% of the other parts. Find the expected fraction of genuine defects among calls and among negatives.',
      steps:[
        {text:'There are 200 defects. Expected detections are 180 and expected misses are 20. Among 9800 other parts the expected false calls are 98.'},
        {text:'There are 278 calls in expectation. Under the stated probability model the chance of a true defect given a call is 180/278 ≈ 64.75%.'},
        {text:'The corresponding probability among negatives is 20/(20 + 9702) ≈ 0.206%.'},
      ],check:'Detection probability was 90%, yet the fraction of calls attributable to the class is lower. The denominators describe different groups.'},
    {title:'Test a shared blind spot',prompt:'Suppose 10% of flaws are in a region neither of two repeated passes can access. Each pass detects an accessible flaw with probability 0.95 and the two outcomes are independent for accessible flaws. Find the chance both passes miss a flaw.',
      steps:[
        {text:'For an inaccessible flaw both passes miss with certainty. That branch contributes 0.10.'},
        {text:'For an accessible flaw, both miss with probability 0.05². Weighting by 0.90 adds 0.00225.'},
        {text:'The combined miss probability is 0.10225, or 10.225%. A single pass misses 0.10 + 0.90(0.05) = 0.145 of flaws on average. After one miss, the chance of inaccessibility is already 0.10/0.145 ≈ 69%. The second-pass miss rate in that group is much higher than 0.145. Squaring 0.145 would give only 0.0210.'},
      ],check:'Adding more identical passes cannot remove the 10% inaccessible branch. A second procedure with different access could change it.'},
    {
      title:"Can two inspection rates justify a combined claim?",
      prompt:"For a specified flaw class on the same synthetic population, methods A and B detect 85% and 90% respectively. Treat these rates as exact. There are no paired results. A review asks whether applying both methods could guarantee a combined miss probability no greater than 2% for this class. What information would settle the claim?",
      steps:[
        {text:"Among 1000 flawed pieces, A misses 150 and B misses 100 in proportion to the stated rates. The combined miss event is the overlap of those two groups.",math:"P(M_A)=0.15,\\qquad P(M_B)=0.10"},
        {text:"The groups could be disjoint. Equally, every piece missed by B could also be missed by A. Both arrangements preserve the individual rates.",math:"0\\le P(M_A\\cap M_B)\\le0.10"},
        {text:"The proposed limit depends on B’s performance specifically among flaws missed by A. A paired study must preserve those cases and establish an upper bound on that conditional miss rate.",math:"P(M_B\\mid M_A)\\le\\frac{0.02}{0.15}=\\frac{2}{15}\\approx13.33\\%"},
      ],
      check:"Independent misses would give only 1.50% combined. Shared access restrictions could yield 10% with the very same individual detection rates. The separate rates alone cannot support the 2% guarantee.",
    },
  ],
  practice:[
    {kind:'number',label:'Expected misses',unit:'misses',value:12,abs:0.02,slips:[
        {value:138,feedback:'This is the expected number of detections. The question asks for missed flaws.'},
      ],prompt:'A reference set contains 150 relevant flaws. Each has a 92% probability of detection in one examination. Find the expected number missed.',hint:'Take the complement of the detection probability for each flaw.',
      solution:[
        {text:'The miss probability is 0.08.'},
        {text:'Summing it over 150 flaws gives an expected count of 12.'},
      ],check:'The expected detected and missed counts sum to the total of 150.'},
    {kind:'choice',correct:0,options:[
        {text:'A defect of that size could still have been missed.',feedback:'A high detection probability allows a nonzero miss probability for an individual inspection.'},
        {text:'The maximum possible flaw in the part is 2 mm.',feedback:'A detection curve does not impose a deterministic upper bound after a miss.'},
        {text:'The part has exactly a 5% chance of containing a flaw.',feedback:'Confidence level is distinct from the posterior probability of a defect in this part.'},
      ],prompt:'A procedure has an evaluated a90/95 of 2 mm in representative conditions. A single inspection of a part reports no indication. What does that support?',hint:'The confidence statement concerns a detection curve evaluated over a population.',
      solution:[
        {text:'The capability statement gives evidence about detection under the evaluated conditions.'},
        {text:'A defect probability after a negative result also requires prevalence, the flaw-size population, false calls and an appropriate detection model.'},
      ],check:'A change in access or orientation can require re-evaluating whether the capability statement applies at all.'},
    {kind:'number',label:'Joint miss probability',unit:'%',value:2,abs:0.002,slips:[
        {value:72,feedback:'This is the chance of two detections under the same independence model.'},
      ],prompt:'A particular growing flaw has conditional detection probabilities of 0.80 and 0.90 at two scheduled checks. Assume independent misses given its path. Find the probability both checks miss it, in percent.',hint:'Both misses must occur, so combine their conditional probabilities by multiplication.',
      solution:[
        {text:'The miss probabilities are 0.20 and 0.10.'},
        {text:'Their product is 0.020, or 2.0%.'},
      ],check:'The complementary probability of at least one detection is 98%.'},
    {kind:'number',label:'Conditional probability of a defect after a call',unit:'%',value:50,abs:0.02,slips:[
        {value:95,feedback:'This conditions on the presence of a defect. The question conditions on a call.'},
      ],prompt:'Prevalence is 5%, detection among defects is 95% and the false-call probability among other parts is 5%. Find the probability of a real defect given a positive call.',hint:'Compute the contributions of genuine and false calls to all calls.',
      solution:[
        {text:'The true-call probability is 0.05(0.95) = 0.0475. False-call probability is 0.95(0.05) = 0.0475.'},
        {text:'The genuine share is 0.0475/(0.0475 + 0.0475) = 0.50, or 50%.'},
      ],check:'In a hypothetical 2000-part population the expected counts would be 95 genuine calls and 95 false calls.'},
  ],
  assignment:{title:'Stress test an inspection proposal',brief:'A synthetic growth history enters a relevant inspection range immediately after a scheduled check. It reaches a terminal condition 105000 cycles later. Inspections occur every 30000 cycles and an effective intervention takes 18000 cycles after a call. Accessible flaws have independent conditional detection probabilities 0.70, 0.85 and 0.95 at the first three scheduled opportunities. A separate 4% of flaws are inaccessible to this procedure at every opportunity. Treat the growth path as fixed and require completion strictly before the terminal condition.',
    deliverables:['Place inspection and completion times on a common cycle axis. Identify which detections could support timely action.','Calculate the probability of no timely detection for accessible flaws and for the entire stated flaw population.','Repeat the calculation with an intervention time of 10000 cycles. Compare with a design change that makes every flaw accessible with the original accessible-flaw detection probabilities. Retain the original delay.'],
    review:[
        {text:'Inspections occur at 30000, 60000 and 90000 cycles. With the original delay, completions occur at 48000, 78000 and 108000 cycles. Only the first two qualify.'},
        {text:'For accessible flaws the chance of missing both useful opportunities is 0.30(0.15) = 0.045. The total probability is 0.04 + 0.96(0.045) = 0.0832.'},
        {text:'With a 10,000-cycle delay, completions at 40,000, 70,000 and 100,000 cycles all qualify. The accessible-flaw miss probability falls to 0.30 × 0.15 × 0.05 = 0.00225. The probability becomes 0.04 + 0.96(0.30)(0.15)(0.05) = 0.04216. With full access and the original delay it would be 0.045. The faster response alone wins by 0.00284 in absolute miss probability. If only 5% of flaws were inaccessible instead of 4%, the faster-response result would rise to about 0.05214 and reverse that comparison.'},
        {text:'These comparisons apply to the specified flaw population and growth path. Uncertain exposure and shared errors could reverse a close ranking. Improving access and response together addresses different causes of missed intervention.'},
      ]},
  readings:[
    {title:'NASA, detectable flaw size and nondestructive evaluation',url:'https://ntrs.nasa.gov/citations/20230008599',lookFor:'Distinguish a capability demonstration from the outcome on any one flawed part.'},
    {title:'MIT 2.002, defect-tolerant fatigue and maintenance',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec20_notes/',lookFor:'Relate the growth interval to the opportunities for detection and action.'},
    {title:'NIST Dataplot, proportion confidence intervals',url:'https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm',lookFor:'Review how a one-sided probability bound differs from an observed success fraction.'},
  ],
} satisfies Week
