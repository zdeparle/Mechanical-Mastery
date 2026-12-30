import figures from '../figures/fracture/13'
import {discrete} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Failure modes, test design and corrective action',
  question:'A redesigned part performs better in a small trial. What evidence connects that result to the original failure and to the fleet requirement?',
  goals:['Trace a failure mode through local, assembly and mission effects.','Distinguish prevention, detection and mitigation in an action plan.','Use matched comparisons to test a mechanism and a separate trial to check reliability.'],
  needs:['Conditional probability','Binomial counts','Failure mechanism and exposure records'],
  sections:[
    {title:'Trace a loss of function in both directions',steps:[
        {text:'A failure modes and effects analysis starts with an item and its required function. Describe a specific departure such as a valve failing to close on command. Identify the immediate effect, the effect one level higher and the consequence for the mission. Include the operating phase.'},
        {text:'Keep cause, mode and effect in separate fields. A worn guide can be a cause of sticking. Sticking can be the valve mode that permits continued flow. Continued flow can be a local effect or a system hazard depending on the connected process.'},
        {text:'A fault tree starts from a defined undesirable outcome and works toward combinations of contributing events. Use an OR when any input suffices and an AND when all inputs must occur. A repeated event keeps the same identity everywhere in the tree. If two branches fail on either a common outage C or their respective faults A and B, losing both means C occurs or both A and B occur. Counting two copies of C as independent would give a different result.'},
        {text:'Prioritize severe consequences and single points of failure explicitly. Ordinal scores may help structure discussion, but products of rating labels do not automatically represent physical event probabilities or expected losses.'},
      ]},
    {title:'Define what a change should alter',steps:[
        {text:'A prevention action changes the occurrence mechanism. Examples are relieving a stress concentration or eliminating a chemical incompatibility. A detection action improves the chance of recognizing a developing condition in time. A mitigation action limits the consequence after a condition occurs.'},
        {text:'Suppose a trigger occurs with probability p. Given the trigger, an alarm detects it with probability d. Given detection, an intervention averts the consequence with probability a. If this is the only response path and every uncontrolled trigger leads to the consequence, the residual probability is as follows.',math:String.raw`P(\text{consequence})=p[(1-d)+d(1-a)]=p(1-da)`},
        {text:'The two conditional terms describe different test objectives. A reliable alarm gives little protection if no timely response follows it. Include a separate check for adverse consequences from the control itself, such as nuisance interruptions or new loads.'},
      ]},
    {title:'Design the evidence before changing the part',steps:[
        {text:'Block nuisance differences by matching specimens within material lots or comparable duty histories. Randomize treatment assignment within each block. Define the endpoint, direction of improvement and handling of ties, withdrawals and missing readings before reviewing results.'},
        {text:'For independent pairs with continuous outcomes, a simple null model gives either member an equal chance of showing the smaller response. With n non-tied pairs and k favorable signs, sum the fair-coin probabilities at k and above for a prespecified one-sided test.',math:String.raw`P(X\ge k)=2^{-n}\sum_{j=k}^{n}\binom{n}{j}`},
        {text:'The test uses direction only. A consistently favorable but tiny reduction might miss the engineering limit. Follow the mechanism comparison with a verification at the required duty, including a representative population and independent mission evidence when reliability is claimed.'},
      ]},
  ],
  worked:[
    {title:'Separate missed detection from failed intervention',prompt:'A simulated fault occurs on 1% of missions. It triggers a diagnostic with probability 0.95. A triggered response averts the loss with probability 0.80. Assume any missed or unsuccessful response leads to the loss.',
      steps:[
        {text:'The contribution from missed detection is 0.01(0.05) = 0.0005.'},
        {text:'The contribution from ineffective response after detection is 0.01(0.95)(0.20) = 0.0019.'},
        {text:'Together these paths give a 0.0024 probability of loss from this fault, or 0.24% per mission. The larger contribution follows a successful detection.'},
      ],check:'Making detection perfect alone leaves 0.20% mission loss. Making the response perfect at the original detection level leaves just 0.05%. A response improvement deserves investigation.'},
    {title:'Interpret paired evidence',prompt:'Ten independent matched pairs compare an old and a revised notch. The revised part has lower measured peak strain in nine pairs and higher strain in one. No ties occur. Lower strain was the prespecified direction. Evaluate a one-sided fair-sign test.',
      steps:[
        {text:'Under the null there are 2¹⁰ equally probable sign patterns. Exactly nine favorable signs can occur ten ways.'},
        {text:'All ten favorable signs add one more pattern. The one-sided probability is 11/1024 ≈ 0.01074.'},
        {text:'These data would be unusual under the stated null. Quantify the strain reductions and check the original mechanism and requirement separately.'},
      ],check:'If either direction would have been treated as noteworthy after seeing the data, the prespecified one-sided interpretation would no longer match the procedure.'},
    {
      title:"When can a better alarm lose more missions?",
      prompt:"A simulated sorter jams on 0.50% of runs. Each jam would end the run. An alarm detects 96% of jams and recovery then succeeds 80% of the time. Among runs without a jam, 0.40% trigger a false shutdown. Every false shutdown loses the run. Assume no other losses or changes in the jam rate. Does the alarm reduce overall mission loss?",
      steps:[
        {text:"Work in expected counts per 100,000 runs. Of 500 jammed runs, the alarm detects 480 and recovery saves 384. This leaves 116 lost to jams.",math:"L_{\\rm jam}=500(1-0.96\\cdot0.80)=116"},
        {text:"The false-shutdown fraction applies to the much larger group of unaffected runs. These losses outweigh the recoveries.",math:"L_{\\rm false}=99500(0.004)=398,\\qquad L_{\\rm total}=514"},
        {text:"Loss rises from 0.500% to 0.514%, an increase of 0.014 percentage points. To improve the result at unchanged detection and recovery, the false-shutdown fraction must fall below the break-even value.",math:"f_*=\\frac{384}{99500}\\approx0.38593\\%"},
      ],
      check:"With no false shutdowns, loss would fall to 0.116%. A trial restricted to deliberately jammed runs can estimate recovery but cannot test the false-shutdown term.",
    },
  ],
  practice:[
    {kind:'choice',correct:1,options:[
        {text:'Inspection changes the cyclic stress at the crack.',feedback:'A new observation alone does not change an operating stress concentration.'},
        {text:'Detection can enable removal before service failure.',feedback:'The combined action changes the path from an existing crack to service failure.'},
        {text:'Detection offers no benefit without changing crack initiation.',feedback:'Detection and effective intervention can reduce exposure to consequences even if initiation is unchanged.'},
      ],prompt:'A team labels an added crack inspection as a prevention action because fewer failed parts reach users. Which description best separates the mechanisms?',hint:'Ask whether the change alters initiation or changes the response after damage exists.',
      solution:[
        {text:'The initial defect mechanism remains unless a physical or process change addresses it.'},
        {text:'A review should test detection probability, response time and the effect of any intervention separately.'},
      ],check:'A revised root radius or surface process would target initiation through a different causal path.'},
    {kind:'number',label:'Residual consequence probability',unit:'%',value:0.56,abs:0.002,slips:[
        {value:0.2,feedback:'This counts missed alarms alone. Some detected triggers still lead to unsuccessful intervention.'},
      ],prompt:'A trigger occurs on 2% of missions. Detection given a trigger is 0.90 and successful intervention given detection is 0.80. Assume every uncontrolled trigger causes a loss and no other event does. Find loss probability in percent.',hint:'Find the fraction of triggers controlled by both steps and take its complement.',
      solution:[
        {text:'The controlled fraction is 0.90(0.80) = 0.72.'},
        {text:'The loss probability is 0.02(0.28) = 0.0056, or 0.56%.'},
      ],check:'The result is below the 2% trigger rate but above the loss contribution from missed detection alone.'},
    {kind:'number',label:'One-sided sign probability',unit:'',value:0.03125,abs:0.00005,slips:[
        {value:0.0625,feedback:'This includes the all-worse pattern as well. The stated alternative is one-sided.'},
      ],prompt:'Five independent non-tied matched pairs all favor the revised part. Under a fair-sign null and a prespecified improvement direction, find the probability of a result at least this favorable.',hint:'Only one sign pattern has five improvements in five pairs.',
      solution:[
        {text:'Each independent favorable sign has probability 0.5 under the null.'},
        {text:'The product is 0.5⁵ = 0.03125.'},
      ],check:'A sixth independent success would halve the one-sided probability for the all-success pattern.'},
    discrete({kind:'number',label:'Minimum independent missions',unit:'count',value:59,abs:0.001,slips:[
        {value:58,feedback:'Rounding down gives a tail probability slightly above 0.05.'},
      ],prompt:'A separate all-success demonstration targets reliability 0.95 at one-sided 95% confidence. Under independent representative mission trials and the exact binomial rule, find the minimum number of complete successes with no failures.',hint:'The probability of all successes under the target reliability must be no greater than 0.05.',
      solution:[
        {text:'Solve 0.95ⁿ ≤ 0.05. Both logarithms are negative and dividing by ln(0.95) reverses the inequality.'},
        {text:'The bound is about 58.40 and the minimum integer is 59.'},
      ],check:'A paired strain study and a reliability demonstration measure different outcomes. A favorable pair cannot be counted as a completed service mission.'},{count:['mission','missions','trial','trials','success','successes']}),
  ],
  assignment:{title:'Challenge a corrective-action claim',brief:'A clamped sensor mount shifts under reversal. A team increases clamp retention. Eight independently matched lots each supply an old and revised mount, randomly assigned within each pair. Revised minus old endpoint error magnitudes in μm are −12, −8, −5, −7, −9, −4, −6 and +2. Revised absolute errors are 48, 52, 49, 55, 45, 47, 51 and 46 μm. The exercise limit is 50 μm and measurement error is negligible here. Reduced error was prespecified as favorable.',
    deliverables:['Calculate the one-sided sign probability and the mean paired change. Count revised parts exceeding the requirement.','Build a mode and effects record covering reversal, mount motion, the measurement consequence and at least one alternative cause.','Write a decision separating evidence of improvement, compliance and fleet performance. Specify a test that checks the proposed mechanism more directly.'],
    review:[
        {text:'Seven of eight pairs improve. The fair-sign tail is (8 + 1)/256 = 0.03515625. The signed differences sum to −49 μm, giving a mean change of −6.125 μm.'},
        {text:'Three revised readings, 52, 55 and 51 μm, exceed the limit. Pairs 2, 4 and 7 improve by 8, 7 and 6 µm, respectively, yet each revised reading still exceeds 50 µm. A sign comparison rewards improvement even when it falls short of the specification.'},
        {text:'One path is loss of retained preload, interface slip on reversal and an erroneous sensor datum. A compliant bracket or reference drift could also alter observed position. Measure retained preload, relative slip across the joint and sensor output during matched reversals. A slipping joint predicts a step in the relative reading. An elastic bracket can change output while the faces remain fixed and return on unloading. Include an unloaded reference to check drift.'},
        {text:'The data support further study of the revision and fail to demonstrate universal compliance. A fleet claim requires a defined mission population, representative service conditions and a suitable reliability assessment.'},
      ]},
  readings:[
    {title:'NASA Goddard, failure modes and effects analysis and risk assessment',url:'https://standards.nasa.gov/sites/default/files/standards/GSFC/Baseline/0/GSFC-HDBK-8004_Approved_1.pdf',lookFor:'Compare the local, higher-level and final effects recorded for a failure mode.'},
    {title:'NIST Engineering Statistics Handbook, randomized blocks',url:'https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm',lookFor:'Identify the sources of variation controlled by blocking and randomization.'},
    {title:'NIST Dataplot, the sign test',url:'https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/signtest.htm',lookFor:'Review the hypotheses and treatment of ties in a paired sign test.'},
    {title:'NIST Dataplot, proportion confidence intervals',url:'https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm',lookFor:'Separate an exact binomial confidence limit from a test of paired differences.'},
  ],
} satisfies Week
