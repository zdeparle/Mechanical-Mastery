import figures from '../figures/manufacture/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Process qualification for a bearing carrier',
  question:'Should the first production lot of bearing carriers ship, or does a passing sample conceal a process change?',
  goals:['Translate drawing, stock and inspection requirements into independent release checks.','Separate evidence for a measured part from evidence for a stable production process.','Bound the information provided by a zero-defect trial and defend a conditional release decision.'],
  needs:['Worst-case stock allowance','Control limits and Cpk','Independent Bernoulli trials'],
  workshop:'04-04',
  sections:[
    {title:'Build a traceable release record',steps:[
        {text:'A production review should be reproducible from the part revision, blank source, routing, fixture identification and measuring method. Link each requirement to one observation, the allowed interval, the uncertainty convention, the sampling population and a response if the observation fails.'},
        {text:'For a bearing carrier, identify the mounting face, bore axis and clocking locator. A bore diameter measurement alone cannot establish face flatness, axis orientation or hub location. Specify the inspection condition and which feature establishes each reference.'},
        {text:'Distinguish a failed check from missing evidence. A core outside the stock envelope needs containment of affected blanks. An absent alignment record needs an appropriate measurement. Both can prevent release for different reasons.'},
      ]},
    {title:'Make decisions at three scales',steps:[
        {text:'First evaluate each measured feature. For a corrected reading with a hard error bound E, the allowed reading band is narrower than the specification. The reading band has width U − L − 2E. At zero width only the exact midpoint qualifies. A negative width means the method cannot establish acceptance for any reading under this rule.',math:String.raw`L+E\le x_{\rm corrected}\le U-E`},
        {text:'Next compare the time history with the qualified process. A shift may require revalidation even when every inspected item clears its limits. Check stability before treating a historical spread as a forecast. Trace a tooling change to the earliest affected serial number.'},
        {text:'Finally compare capacity and cost on the same accepted-output basis. A shorter process that produces no verifiable parts cannot satisfy the release plan. Investigate the physical constraint before negotiating a larger order.'},
      ]},
    {title:'Interpret a clean sample honestly',steps:[
        {text:'For n independent representative inspections, assume perfect defect classification and constant defect probability p. The chance of seeing no defects is the product of n chances of a conforming result. Invert that probability at a chosen tail area α to obtain an exact one-sided upper confidence bound after zero observed defects.'},
        {text:'At 95 percent confidence α is 0.05. At that confidence level, 0.05 to the power 1/n equals exp(−2.996/n) to the displayed precision in the exponent. For large n a first-order expansion gives the familiar estimate 3/n. This is a frequentist procedure over repeated samples. A single clean result still permits substantial defect rates when the sample is small.',math:String.raw`(1-p_U)^n=\alpha,\qquad p_U=1-\alpha^{1/n}`},
        {text:'Repeating the measurement on a single part leaves the production sample size unchanged. Clustering by cavity, shared blind spots in an inspection or selective sampling can invalidate the bound for a full lot.'},
      ]},
    {title:'Two clean pilot results and one confidence claim',steps:[
      {text:'A teaching exercise calls for separate upper bounds of 3% on two defect probabilities, with at least 95% simultaneous confidence. Both characteristics are observed on every sampled item. Draw independent representative items from one stable process and assume the checks detect every defect. No independence between the two characteristics on one item is assumed.'},
      {text:'Give each one-sided bound a 2.5% error budget. The probability that at least one interval misses its true rate is no larger than the sum of the two individual error probabilities. This gives a conservative joint procedure.'},
      {text:'If a characteristic has zero defects in n trials, the exact upper endpoint from its clean sample is one minus 0.025 raised to the power 1/n. Find n large enough for this endpoint to be at most 0.03.',
        math:'n\\ge\\frac{\\ln(0.025)}{\\ln(0.97)}\\approx121.109'},
      {text:'The equal allocation requires 122 items with both checks clear. At 121 the upper endpoint is about 3.003%. At 122 it falls to 2.978%. The claim concerns the two individual rates together. A limit on the chance that either defect occurs on a given part is a different requirement.'}
    ]},
  ],
  worked:[
    {title:'One bore, two decisions',prompt:'The bore must measure 40.000 to 40.030 mm. A corrected reading is 40.026 mm with remaining absolute error bounded by 3 μm. A fresh subgroup of four averages 40.024 mm. Stable historical mean is 40.018 mm and known individual deviation is 3 μm. Apply a whole-interval part rule and a three-standard-error mean chart.',
      steps:[
        {text:'The individual reading covers 40.023 to 40.029 mm. This measured bore passes the stated size rule.'},
        {text:'The mean chart’s standard error is 1.5 μm. Adding 4.5 μm to the historical center gives an upper control limit of 40.0225 mm.'},
        {text:'The new subgroup signals a change. Investigate the affected interval and follow the release plan, retaining the individual measurement evidence.'},
      ],check:'The 30 μm drawing width and 9 μm control-band width describe different objects. Using drawing limits for the group mean would miss this signal.'},
    {title:'Zero failures in a pilot',prompt:'An independent pilot of 60 parts yields zero detected failures of a well-defined gauge test. Under perfect classification and constant defect probability, does the one-sided 95 percent upper confidence limit fall below 1 percent?',
      steps:[
        {text:'The exact upper limit is one minus 0.05 raised to the power one sixtieth. It is about 4.87 percent.'},
        {text:'To reduce the upper limit to 1 percent or less after zero defects, solve for the smallest integer n for which 0.99 to the power n is at most 0.05.'},
        {text:'The real-valued threshold is about 298.073. Round up to 299 independent parts. Define the plan before collecting them.'},
      ],check:'The chance of a clean sample at a true 1 percent defect rate is still about 54.7 percent for 60 parts. A clean pilot alone is weak evidence for that target.'},
    {
      title:"Can a quiet detector support the release claim?",
      prompt:"A virtual carrier pilot tests 150 independent pieces and flags none. The test detects 80% of true blemishes and never flags a good piece. Assume fixed sensitivity, a constant defect probability p and an independent test outcome for each piece. Release on this criterion requires a one-sided 95% upper bound on p of at most 2.00%. Does the pilot qualify?",
      steps:[
        {text:"A flag needs both a blemish and successful detection. Apply the zero-count model to the flag probability.",math:"P(\\text{flag})=0.80p,\\qquad P(0\\ \\text{flags})=(1-0.80p)^{150}"},
        {text:"Find the defect rate where a clean pilot has probability 0.05. The observed data fail to establish the required bound.",math:"p_U=\\frac{1-0.05^{1/150}}{0.80}\\approx0.02472=2.472\\%"},
        {text:"Ignoring missed defects would give a tempting 1.977%. That number limits flags. If the detection rate were unknown, a quiet detector could also reflect very low sensitivity.",math:"0.80p_U\\approx0.01977"},
      ],
      check:"At the proposed 2.00% boundary the chance of no flags is about 8.90%, still above 5%. The pilot cannot yet exclude that boundary using this rule.",
    },
  ],
  practice:[
    {kind:'number',label:'Stock margin',unit:'mm',value:0.02,abs:0.001,slips:[
        {value:0.32,feedback:'That is the least available radial stock before charging the cleanup requirement.'},
      ],prompt:'A 40.00 mm minimum finish bore contains a pilot at most 38.80 mm in diameter. Its straight axis can lie 0.28 mm from the intended parallel axis. The required radial cleanup is 0.30 mm. Find signed stock margin, available minus required.',hint:'Subtract both the eccentricity and the required radial cut from the concentric radius difference.',
      solution:[
        {text:'The centered radial allowance is 0.60 mm. Subtracting the offset leaves 0.32 mm.'},
        {text:'Relative to the 0.30 mm minimum this gives a positive 0.02 mm margin.'},
      ],check:'An offset larger by 0.03 mm would already exhaust this nominal reserve.'},
    {kind:'choice',correct:0,options:[
        {text:'The measured bores in that cavity passed.',feedback:'The claim stays within both the measured characteristic and its observed scope.'},
        {text:'Both cavities now have the same stable diameter process.',feedback:'A separate core can introduce a different offset or spread and has no current evidence.'},
        {text:'All bearing seats are correctly aligned.',feedback:'Diameter does not establish axis orientation or location.'},
      ],prompt:'A supplier sends a passing bore diameter report from one cavity after a core change. A second cavity has a different core and no current measurements. The order draws from both. Which release claim can the report support?',hint:'Track the population behind the observation and the dimensions actually checked.',
      solution:[
        {text:'Mark the tested cavity, time range and characteristic on the review. Track the unmeasured branch separately.'},
        {text:'Request a representative trial on the second cavity and a separate alignment check wherever required. Compare the process histories before combining results.'},
      ],check:'A pooled average could fall at nominal even if two cavity means lie on opposite sides of the tolerance.'},
    {kind:'number',label:'Upper defect bound',unit:'%',value:2.951305,abs:0.005,slips:[
        {value:0,feedback:'The observed defect fraction is zero, but uncertainty remains in the population fraction.'},
        {value:3,feedback:'This is the useful large-sample approximation. The question asks for the exact inversion.'},
      ],prompt:'A predefined trial independently classifies 100 representative parts with no observed defects. Under the constant-probability, perfect-inspection model, calculate the exact one-sided 95 percent upper confidence bound as a percentage.',hint:'Find the probability that makes 100 consecutive passes a 5 percent event.',
      solution:[
        {text:'Set the hundredth power of one minus p equal to 0.05.'},
        {text:'Solving gives p about 0.029513, or 2.9513 percent.'},
      ],check:'A larger independent clean trial would lower this bound. Rechecking the same pieces would not create that trial.'},
    {kind:'number',label:'Required start rate',unit:'starts/h',value:50,abs:0.01,slips:[
        {value:45,feedback:'This is the required arrival rate at finishing, after the first loss.'},
      ],prompt:'An established carrier route passes 90 percent of blanks to finishing, then accepts 96 percent of those. Demand averages 43.2 good carriers per scheduled hour. No rework occurs. Find the required average upstream start rate.',hint:'Compute how many finished attempts demand requires before accounting for upstream scrap.',
      solution:[
        {text:'Finishing must receive 43.2 divided by 0.96, or 45 pieces per hour.'},
        {text:'Divide the 45 finishing arrivals per hour by 0.90. The required upstream rate is 50 starts/h on the same scheduled-time basis.'},
      ],check:'At that rate five starts are lost before finishing and another 1.8 per hour at finishing on average.'},
  ],
  assignment:{title:'Chair the production readiness review',brief:'A carrier has an inclusive bore deviation band of 0 to 30 μm from 40.000 mm. Remaining gauge error is bounded by 3 μm. A previously stable process had mean 15 μm and known individual deviation 4 μm. Two consecutive groups of four parts, with independent observations within and between groups, give corrected readings (12, 15, 16, 17) and (20, 23, 25, 28) μm. Use three-standard-error mean limits. The contract requires whole-interval acceptance, evidence of stable Cpk at least 1.20 and a separate face alignment report. The report is missing. A pilot on the old setup had zero failures in 120 independent inspections. A proposed line processes up to 60 starts per hour at overall yield 0.90 against demand of 52 good units per hour.',
    deliverables:['Write an evidence table for all measured bores, the control history, capability, alignment and capacity.','Estimate the old pilot’s one-sided 95 percent upper defect bound under ideal inspection and state which claims it cannot support.','Recommend release or containment and specify the tests and acceptance criteria needed to reopen the decision.'],
    review:[
        {text:'Corrected readings must lie from 3 to 27 μm. Seven satisfy that rule. The 28 μm reading gives 25 to 31 μm, leaving conformity unresolved. The evidence cannot establish failure either.'},
        {text:'The group means are 15 and 24 μm against limits 9 and 21. Historical Cpk is 15 divided by 12, or 1.25. Only the second group signals. Its mean is 3 μm above the upper control limit. Applying the historical capability estimate to the current run would require evidence that the earlier stable process has been restored.'},
        {text:'The old pilot bound is about 2.47 percent. It refers to the old setup under independent representative sampling and cannot replace the missing alignment record. Nominal capacity of 54 per hour leaves two units of mean margin.'},
        {text:'Withhold release. Trace the changed interval, repeat the unresolved check using a method with a verified error bound of at most 2 μm if the reading remains 28 μm and obtain the alignment requirement and evidence. After correcting any cause, demonstrate stability and capability on representative new production and verify good throughput.'},
      ]},
  readings:[
    {title:'NASA Systems Engineering Handbook, verification and validation matrices',url:'https://www.nasa.gov/reference/system-engineering-handbook-appendix/',lookFor:'Match each requirement to its verification method, evidence and disposition.'},
    {title:'NIST, process capability',url:'https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm',lookFor:'Separate an estimated index from the evidence required to claim process capability.'},
    {title:'NIST Dataplot, proportion confidence intervals',url:'https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm',lookFor:'Trace the binomial tail used for a one-sided upper bound when the observed count is zero.'},
  ],
} satisfies Week
