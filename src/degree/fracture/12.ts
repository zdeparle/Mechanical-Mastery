import figures from '../figures/fracture/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'System reliability and shared causes',
  question:'A second actuator greatly improves the component calculation. Why might it barely change the probability of completing the mission?',
  goals:['Translate a mission definition into series, parallel and voting conditions.','Condition on a shared failure event without counting it twice.','Distinguish competing causes of first failure from availability after repair.'],
  needs:['Products of independent probabilities','Complement and conditional probability','Survival functions and hazard'],
  onPaper: {
    after:"Condition on the shared cause once",
    title:"A spare that starts only on demand",
    ask:"Can a spare logger raise recording reliability to 90% for a 100 h mission? Each logger has an independent exponential operating life with hazard 0.005 per hour. The spare cannot fail in storage. When the primary fails, transfer succeeds instantly with independent probability 0.95. A failed transfer ends the record. Assume no repairs. What transfer probability would meet the target?",
    steps:[
      {text:"The primary may survive the whole mission. Otherwise it must survive to time t, fail in a short interval dt and hand over to a spare that then survives only the remaining time."},
      {text:"Let c be transfer success, T mission time and λ operating hazard. The exponential terms combine to the same factor at every possible transfer time.",
        math:"\\begin{aligned}R&=e^{-\\lambda T}+\\int_0^T\\lambda e^{-\\lambda t}c\\,e^{-\\lambda(T-t)}\\,dt\\\\&=e^{-\\lambda T}(1+c\\lambda T)\\end{aligned}"},
      {text:"At c = 0.95 the mission success probability is about 89.46%. Invert the requirement before rounding the transfer specification.",
        math:"c\\ge\\frac{0.90e^{0.5}-1}{0.5}\\approx0.96770"},
    ],
    verify:"With no transfer the result reduces to 60.65% primary survival. Perfect transfer raises it to only 90.98%. Counting two independent loggers both exposed for 100 h would describe a different arrangement.",
  },
  sections:[
    {title:'Define success at the system output',steps:[
        {text:'State the required function, duty duration and treatment of repairs. Two electric drives may be physically installed in parallel while both are required to meet a torque demand. In that mission each is essential. The reliability diagram describes functional logic.'},
        {text:'For independent component successes with probabilities Rᵢ at the same mission duration, multiply the probabilities if every component must work. If any one of several independently capable branches suffices, take the complement of all failing.',math:String.raw`R_{\rm all}=\prod_iR_i,\qquad R_{\rm any}=1-\prod_i(1-R_i)`},
        {text:'These expressions assume each component retains its specified behavior under the considered system state. If losing one branch doubles a surviving load, or a standby unit needs a switching operation, include those conditions explicitly.'},
      ]},
    {title:'Condition on the shared cause once',steps:[
        {text:'A common power supply, blocked cooling path, shared software command or contaminated material batch can affect several branches simultaneously. Explicitly identify the event and condition the remaining calculations on its absence or presence.'},
        {text:'Suppose a common event disables all branches with probability q. Given that it does not happen, the branches have independent failure probabilities pᵢ. The common event is mutually exclusive with the second term below.',math:String.raw`P(\text{all fail})=q+(1-q)\prod_i p_i`},
        {text:'Do not use an unconditional branch failure rate already including that same event in place of pᵢ. When only marginal probabilities are available, exact joint failure may be unidentified. For two events with unconditional probabilities r₁ and r₂, their intersection cannot exceed either marginal. Since the union has probability at most one, the intersection is at least r₁ + r₂ − 1 and at least zero. This gives the bounds max(0, r₁ + r₂ − 1) and min(r₁,r₂).'},
        {text:'For three independent identical channels with a perfect two-out-of-three voter, success requires either exactly two successes or three. Predict the printed mission success probability when each channel has probability 0.9.',program:{source:String.raw`p = 0.9
two = 3*p*p*(1-p)
three = p**3
print(round(two + three, 4))`,output:'0.972',explain:'Three possible choices of the failed channel contribute to exactly two successes. The three-success case is separate.'}},
      ]},
    {title:'Separate failure mechanisms from repairs',steps:[
        {text:'For a nonrepairable component with independent latent failure times for two mechanisms, the first to occur ends the mission. Survival requires both latent times to exceed the mission duration, so the two survival functions multiply and their hazard rates add.',math:String.raw`S(t)=S_1(t)S_2(t),\qquad h(t)=h_1(t)+h_2(t)`},
        {text:'To see why the hazards add, take the negative logarithm of the survival product and differentiate with respect to time. A competing failure can prevent observing another mechanism. The fraction of all tested units that actually fail from a particular cause depends on the other causes also operating. Do not equate a single-mechanism failure distribution with the observed cumulative incidence without examining the competition.'},
        {text:'For a repairable machine, service restoration can improve availability. If an interruption itself fails the mission, recovery afterward does not convert that attempt into a success. State which metric the redesign is intended to improve.'},
      ]},
    {title:'How often will the first failure be due to wear?',steps:[
      {text:'In a synthetic first-failure register, independent wear and electrical failure times have constant hazards of 0.002 and 0.004 per hour. Follow each unit for 100 operating hours or until its first failure. Which fraction of the starting population should record wear first within that time?'},
      {text:'An observed wear failure near time t requires survival of both mechanisms up to t. Multiply that survival by the wear hazard before integrating.',
        math:'P(\\text{wear first by 100 h})=\\int_0^{100}0.002e^{-0.006t}\\,dt=\\frac{1-e^{-0.6}}3'},
      {text:'The estimate is 15.04%. Ignoring electrical failures gives 1 − exp(−0.2) ≈ 18.13%, the probability under the wear process alone.'},
      {text:'Electrical failure first has twice the probability of wear first in this constant-rate example. Their sum plus the 54.88% still functioning gives 100% before rounding. Removing an electrical failure mode could increase recorded wear failures while improving overall survival.'}
    ]},
  ],
  worked:[
    {title:'Compare two physically similar arrangements',prompt:'Two identical pumps each have independent mission reliability 0.96 at the specified load. A low-flow mission needs one working pump. A high-flow mission needs both. Assume that each stated reliability still applies when its companion stops, with no switchover penalty in the low-flow case.',
      steps:[
        {text:'For low flow both would have to fail to interrupt the mission. Failure probability is 0.04² = 0.0016.'},
        {text:'The low-flow reliability is 0.9984. The high-flow reliability is 0.96² = 0.9216.'},
        {text:'The same pair can provide redundancy or introduce two necessary links depending on the required capacity.'},
      ],check:'The probability of exactly one success is 2(0.96)(0.04) = 0.0768. This is also the difference between the two mission reliabilities.'},
    {title:'Test a common cooling path',prompt:'Two control channels each have conditional failure probability 0.02 given adequate cooling. They are conditionally independent. Cooling is lost with probability 0.01 and disables both. Either working channel suffices.',
      steps:[
        {text:'The probability both fail despite cooling is 0.02² = 0.0004 conditional on adequate cooling.'},
        {text:'The total failure probability is 0.01 + 0.99(0.0004) = 0.010396. Reliability is 0.989604.'},
        {text:'Even perfect channels would be limited to reliability 0.99 by this shared cooling requirement.'},
      ],check:'The unconditional failure probability of a single channel is 0.01 + 0.99(0.02) = 0.0298. Squaring this marginal would hide the common cause.'},
    {
      title:"What is the value of a transfer link?",
      prompt:"Two recording paths normally run A then B, and C then D. For a recording to survive, one complete path must work. A and C each work with probability 0.95, B and D with 0.90. A bidirectional link between the two midpoints works with probability 0.80 and permits either working input to feed either working output. All five states are independent and a failed link leaves both original paths intact. Can the system reach 98.5% mission reliability?",
      steps:[
        {text:"If the link fails, the intact paths are independent of each other. Calculate the complement of losing both paths.",math:"R_0=1-(1-0.95\\cdot0.90)^2=0.978975"},
        {text:"If the link works, any surviving input and any surviving output suffice. Group the two sides of the network separately.",math:"R_1=(1-0.05^2)(1-0.10^2)=0.987525"},
        {text:"Weight the two mutually exclusive link states. The fitted model clears the target by less than one tenth of a percentage point.",math:"R=0.20R_0+0.80R_1=0.985815\\approx98.58\\%"},
      ],
      check:"The link rescues exactly two crossed configurations. Either only A and D work among the four components, or only C and B work. Their combined contribution with the link working is 0.00684, the gain over the original paths.",
    },
  ],
  practice:[
    {kind:'number',label:'Mission reliability',unit:'%',value:94.05,abs:0.005,slips:[
        {value:99.95,feedback:'This is the result when either component alone can complete the mission.'},
      ],prompt:'A mission requires both an independent actuator of reliability 0.95 and a controller of reliability 0.99. What is the mission success probability in percent?',hint:'Failure of either component ends the mission.',
      solution:[
        {text:'The joint success probability is 0.95(0.99) = 0.9405.'},
        {text:'As a percentage it is 94.05%.'},
      ],check:'A required pair cannot have higher success probability than its less reliable member.'},
    {kind:'choice',correct:2,options:[
        {text:'Exactly 0.0009.',feedback:'The product requires a joint independence assumption.'},
        {text:'Exactly 0.06.',feedback:'Adding the probabilities bounds the union, while the system fails only on their intersection.'},
        {text:'From 0 to 0.03.',feedback:'Two 3% event sets can be disjoint, identical or partially overlapping.'},
      ],prompt:'Measured failure probability is 0.03 for each of two alternative channels, and either can handle the mission. Their failures may be dependent. What can these marginal data alone establish about the joint failure probability?',hint:'Consider perfectly coincident failures and failures on disjoint missions.',
      solution:[
        {text:'The greatest possible intersection is the smaller marginal, 0.03.'},
        {text:'The smallest possible intersection is zero because the marginal probabilities sum to less than one.'},
      ],check:'A shared-cause model or paired mission records could narrow this range.'},
    {kind:'number',label:'Probability of system failure',unit:'%',value:1.99,abs:0.002,slips:[
        {value:2,feedback:'The 1% branch-pair failure probability is conditional on supply survival and needs its 0.99 weight.'},
      ],prompt:'Given that the shared supply works, two branches fail independently with probability 0.10 each. Supply loss has probability 0.01 and disables both. Find total mission failure probability in percent if either working branch suffices.',hint:'Use disjoint supply-down and supply-up cases.',
      solution:[
        {text:'The supply-down case contributes 0.01.'},
        {text:'The supply-up case contributes 0.99(0.10²) = 0.0099. Total is 0.0199, or 1.99%.'},
      ],check:'With a perfect supply the result would drop to 1%.'},
    {kind:'number',label:'Survival over 100 h',unit:'%',value:74.0818,abs:0.01,slips:[
        {value:70,feedback:'A rate times the entire mission duration is a first-order approximation. Use the exponential survival law.'},
      ],prompt:'Independent competing lifetime mechanisms have constant hazards 0.001 and 0.002 per hour. Either causes first failure. Find the percentage surviving 100 h.',hint:'Multiply the conditional survival of both latent mechanisms or add their hazards before exponentiating.',
      solution:[
        {text:'Combined hazard is 0.003 per hour.'},
        {text:'After 100 h, the survival probability is exp(−0.003 × 100) ≈ 0.74082, or 74.082%.'},
      ],check:'Survival requires both independent mechanisms to last 100 h. Their survival probabilities multiply to exp(−0.1) exp(−0.2) ≈ 0.74082.'},
  ],
  assignment:{title:'Choose between another branch and a better interface',brief:'A machine must complete a mission without repair. The controller works with probability 0.990. Independent of it, a common interface works with probability 0.995. Either of two branches can supply the full load. Given controller and interface success, branches independently succeed with probability 0.96 each. The required system reliability is at least 0.985. Compare adding a third identical branch with improving the shared interface to 0.998.',
    deliverables:['Calculate baseline reliability and both redesign results. Preserve full precision at the requirement.','Determine the maximum possible success probability with the original controller and interface, even with perfect branches.','Identify one change in duty that would invalidate the branch model and specify the data to request before recommending a design.'],
    review:[
        {text:'Baseline reliability is 0.990(0.995)(1 − 0.04²) = 0.98347392. A third branch gives 0.990(0.995)(1 − 0.04³) = 0.9849869568. The shortfall is 0.0000130432 in absolute probability. Comparing after rounding to three decimals would incorrectly give a pass.'},
        {text:'The interface improvement gives 0.990(0.998)(1 − 0.04²) = 0.986439168, clearing the stated target in the model. The conditional probability that at least one branch works stays at 0.9984. The improvement comes from raising the probability that both common components work.'},
        {text:'With the original shared elements, the ceiling is 0.990(0.995) = 0.98505. That leaves only 0.00005 absolute probability above the target before branch failures are considered.'},
        {text:'A load increase that requires two branches simultaneously changes the success logic. Ask for load capability, behavior after one loss, paired failure records and dependence on shared environmental events.'},
      ]},
  readings:[
    {title:'NIST Engineering Statistics Handbook, series model',url:'https://www.itl.nist.gov/div898/handbook/apr/section1/apr182.htm',lookFor:'Check the assumptions required for a series reliability calculation.'},
    {title:'NIST Engineering Statistics Handbook, parallel reliability',url:'https://www.itl.nist.gov/div898/handbook/apr/section1/apr183.htm',lookFor:'Identify how the complement of joint failure gives parallel mission success.'},
    {title:'NIST Engineering Statistics Handbook, competing risks',url:'https://www.itl.nist.gov/div898/handbook/apr/section1/apr181.htm',lookFor:'Distinguish a component with competing failure mechanisms from an assembly restored by repair.'},
  ],
} satisfies Week
