import figures from '../figures/fracture/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Life data, censoring and survival',
  question:'When half the specimens are still running as the test ends, how much life information is available?',
  goals:['Write survival, failure probability and conditional hazard for a specified population.','Build a Kaplan–Meier estimate from failures and right-censored observations.','Fit a constant hazard model from total exposure and state its assumptions.'],
  needs:['Conditional probability and products','Logarithms and exponentials','Units of a rate'],
  onPaper: {
    after: 'Test a constant-rate alternative',
    title: 'A seal already in service',
    ask: 'What is the estimated constant hazard when units enter at different ages? Three seals have independent exponential lifetimes with a common rate. A is observed from age 0 h and fails at 20 h. B enters at age 10 h and is censored at 50 h. C enters at age 30 h and fails at 70 h. Only seals surviving to their scheduled entry ages join the register. Entry and censoring schedules are independent of lifetimes.',
    steps: [
      {
        text: 'Condition on survival to entry age a. A failure at age t contributes a density divided by the chance of reaching a. A censored observation contributes a survival ratio.',
        math: '\\begin{aligned}\\frac{f(t)}{S(a)}&=\\lambda e^{-\\lambda(t-a)}\\\\\\frac{S(t)}{S(a)}&=e^{-\\lambda(t-a)}\\end{aligned}',
      },
      {
        text: 'Add only time under observation. B contributes exposure up to its scheduled removal even though no failure is recorded.',
        math: '\\begin{aligned}T_e&=(20-0)+(50-10)+(70-30)\\\\&=100\\ \\mathrm{unit\\,h}\\end{aligned}',
      },
      {
        text: 'The likelihood is proportional to λ² exp(−100λ) with age in hours. Two failures in 100 unit-hours give a fitted hazard of 0.020 h⁻¹.',
      },
    ],
    verify:
      'Count the risk set just before age 20 h. Only A and B are under observation. Adding all three exit ages would credit 40 unit-hours that the register never observed.',
  },
  sections:[
    {title:'Define the clock and endpoint',steps:[
        {text:'Let T be the operating time from entry into a defined state until the first occurrence of a specified failure. This could be time to leakage above a threshold or cycles to a measured crack size. A test that repairs and restarts one machine produces a different type of record.'},
        {text:'For continuous lifetimes the survival function S(t) is the probability that the endpoint has not occurred by t. The hazard h(t) describes the instantaneous failure rate among survivors. Its units are inverse time or inverse exposure.',math:String.raw`S(t)=P(T>t)=1-F(t),\qquad h(t)=\frac{f(t)}{S(t)},\qquad P(T>t+s\mid T>t)=\frac{S(t+s)}{S(t)}`},
        {text:'A hazard is a rate. Multiplying it by a very short interval approximates a conditional probability when the rate varies little. Since f(t) = −S′(t), the hazard is −d ln S/dt wherever S is positive. Integrate over the interval and exponentiate the negative result to obtain conditional survival. Failure probability is its complement.'},
      ]},
    {title:'Keep the survivors in the data',steps:[
        {text:'A right-censored record states only that the endpoint lies beyond the last observed time. A specimen removed on schedule at 400 h contributes 400 h of exposure. A specimen retired because of alarming vibration may be informatively censored. Investigate why it left the test.'},
        {text:'The Kaplan–Meier estimator multiplies conditional survival fractions at failure times tⱼ. Let nⱼ be the number at risk immediately before the time and dⱼ the number failing there. A censoring time removes a specimen from later risk sets without creating a downward step.',math:String.raw`\widehat S(t)=\prod_{t_j\le t}\left(1-\frac{d_j}{n_j}\right)`},
        {text:'Assume a common target population and independent censoring, possibly after conditioning on relevant operating differences. When recorded times tie, specify the convention. Here failures at a given time are counted before scheduled censoring at that time.'},
        {text:'A survival step continuing to the final observation does not establish survival beyond the window. The median may be unobserved when the estimated curve stays above one half.'},
      ]},
    {title:'When does a surviving unit enter the risk set?',steps:[
      {text:'Use operating age, with one defined failure endpoint. Units A and B are followed from new. A fails at 40 h and B is independently withdrawn at 100 h. C enters observation at age 60 h after surviving to entry and fails at age 80 h. Assume independent entry timing apart from required survival.'},
      {text:'At age 40 only A and B are under observation. C joins later. At 80 h the two at risk are B and C. Use the product-limit estimator with this delayed entry.',
        math:'\\widehat S(80)=(1-1/2)(1-1/2)=0.25'},
      {text:'Counting C from age zero would credit it with guaranteed early survival because of how it was selected. The resulting estimate would be one third.'},
      {text:'A different protocol installing C new on calendar day 60 and recording all its operating ages would include C in the age-40 risk set. Staggered installation and first observing a used survivor have different implications.'}
    ]},
    {title:'Test a constant-rate alternative',steps:[
        {text:'For the exponential model S(t) = exp(−λt), the hazard is constant. A failure contributes λ exp(−λtᵢ) to the lifetime likelihood, while a right-censored observation contributes exp(−λtᵢ). Under independent censoring the factors for the censoring mechanism can be separated.'},
        {text:'With d failures and total observed unit exposure Tₑ, the rate-dependent log likelihood is d ln λ − λTₑ. For d > 0 the derivative d/λ − Tₑ vanishes at λ = d/Tₑ. Its slope is negative there, giving a maximum. Count exposure from both failed and censored units. If no failures occur the fitted boundary value zero still leaves substantial uncertainty about positive rates.',math:String.raw`L(\lambda)\propto\lambda^d e^{-\lambda T_e},\qquad \widehat\lambda=\frac{d}{\sum_i t_i}`},
        {text:'A constant hazard has no age effect on conditional survival. Progressive wear or early defects may make it a poor description. Compare the model with the observed survival pattern and the physical failure mechanism before projecting beyond the test.'},
      ]},
  ],
  worked:[
    {title:'Build a risk table',prompt:'Five units start together. Failures occur at 100, 250 and 400 h. Other units are independently censored at 200 and 500 h. Find estimated survival immediately after 400 h.',
      steps:[
        {text:'At 100 h the risk set is five and the survival factor is 4/5. The censoring at 200 h reduces the next risk set to three.'},
        {text:'At 250 h the survival factor is 2/3. At 400 h it is 1/2 because two units are still observed just before the failure.'},
        {text:'Estimated survival is (4/5)(2/3)(1/2) = 4/15 ≈ 0.2667. Censoring at 500 h does not reduce it again.'},
      ],check:'Counting all three failures against the original five would give 0.40, overlooking that one unit was no longer observed during later failures.'},
    {title:'Fit an exponential rate',prompt:'Use the same five records to estimate a constant hazard and the model probability of surviving another 100 h after reaching 250 h.',
      steps:[
        {text:'Total time is 100 + 200 + 250 + 400 + 500 = 1450 unit-hours. The estimate is 3/1450 ≈ 0.002069 per hour.'},
        {text:'Conditional survival over 100 h is exp(−100 × 3/1450) ≈ 0.8131.'},
        {text:'Predict the printed rate and conditional survival. The Boolean values identify failures, so scheduled removals enter only the exposure sum.',program:{source:String.raw`from math import exp
hours = [100, 200, 250, 400, 500]
failed = [True, False, True, True, False]
rate = sum(failed) / sum(hours)
print(round(rate, 6), round(exp(-100*rate), 4))`,output:'0.002069 0.8131',explain:'The two censored specimens increase the denominator. The 100-hour conditional probability uses the complete fitted rate.'}},
      ],check:'Under a constant hazard the same 100 h conditional survival applies at any starting age. This consequence is a testable model assumption.'},
    {
      title:"How much of a 50-hour mission can the seals deliver?",
      prompt:"Six synthetic seals enter a study at age zero. Two fail at 10 and 30 h. Other observations end without failure at 20, 40, 60 and 60 h. Assume independent censoring. For a nonrepairable seal, estimate expected operating hours during the first 50 h, counting an intact seal for 50 h at most. Does the point estimate reach 40 h?",
      steps:[
        {text:"Track the risk set. Five seals survive the first failure. One leaves observation at 20 h, so four are still at risk at the second failure.",math:"\\hat S(10)=5/6,\\qquad \\hat S(30)=(5/6)(3/4)=5/8"},
        {text:"Every small hour interval contributes its length times the chance of reaching it. Integrate the estimated survival steps up to 50 h. The censor at 40 h does not lower the curve.",math:"\\widehat{E[\\min(T,50)]}=10+20(5/6)+20(5/8)\\approx39.17\\ \\mathrm h"},
        {text:"The point estimate falls short. The calculation credits the observed survivors without inventing a failure time for any censored seal. It gives no estimate of service beyond the chosen horizon."},
      ],
      check:"Allocate probability by the drops in survival. Failure at 10 h carries 1/6, failure at 30 h carries 5/24, and 5/8 reaches the cap. Their weighted hours give the same result.",
    },
  ],
  practice:[
    {kind:'number',label:'Survival after a failure',unit:'%',value:60,abs:0.01,slips:[
        {value:70,feedback:'Dividing the three failures by the original ten treats all four censored units as still at risk at 30 h.'},
      ],prompt:'Ten units enter a test. Two fail at 10 h, four are independently censored at 20 h and one fails at 30 h. Find Kaplan–Meier survival just after 30 h.',hint:'Use actual whole-unit events in a risk table.',
      solution:[
        {text:'At 10 h the survival factor is 0.8. The censoring removes four more units before the next failure.'},
        {text:'At 30 h one of four fails, giving 0.8(3/4) = 0.60, or 60%.'},
      ],check:'A censoring time has no jump but changes the size of the next jump.'},
    {kind:'choice',correct:2,options:[
        {text:'Unequal observation times invalidate the record.',feedback:'Unequal follow-up is an intended use of survival methods when censoring assumptions hold.'},
        {text:'A larger sample restores independent censoring.',feedback:'A systematic stopping rule can remain informative at any sample size.'},
        {text:'Early removal can selectively hide shorter remaining lives.',feedback:'The withdrawal process depends on observed damage, which is related to impending failure.'},
      ],prompt:'Technicians remove specimens early whenever crack growth looks unusually fast. They record those times as ordinary independent censoring. What concern dominates?',hint:'Ask whether the decision to stop observation is related to the future failure time.',
      solution:[
        {text:'Document the withdrawal criteria and preserve the damage measurements.'},
        {text:'Consider whether onset of a defined damage level is itself the relevant endpoint or whether a model conditional on damage is supportable.'},
      ],check:'Administrative closure at a fixed preplanned time has a different interpretation from removal prompted by degradation.'},
    {kind:'number',label:'Constant hazard estimate',unit:'h⁻¹',value:0.0025,abs:0.000002,slips:[
        {value:400,feedback:'This is total time divided by failures, a fitted mean lifetime in hours. The requested rate is its reciprocal.'},
      ],prompt:'Four failures occur across independent right-censored tests with 1600 total observed unit-hours. Under the exponential model find the fitted hazard in inverse hours.',hint:'Use the total time contributed by all units until failure or withdrawal.',
      solution:[
        {text:'The likelihood score for a positive rate satisfies 4/λ − 1600 = 0.'},
        {text:'The estimate is 4/1600 = 0.0025 per hour.'},
      ],check:'At that rate the expected survival over 400 h is exp(−1), rather than zero.'},
    {kind:'number',label:'Conditional survival',unit:'%',value:75,abs:0.01,slips:[
        {value:60,feedback:'This uses the original population as the denominator. Condition on the 200 h survivors.'},
      ],prompt:'A population survival model gives S(200 h) = 0.80 and S(400 h) = 0.60. Among units that reach 200 h, what percentage also reaches 400 h?',hint:'Every unit surviving to 400 h belongs to the group that survived to 200 h.',
      solution:[
        {text:'The fraction is S(400)/S(200).'},
        {text:'Dividing 0.60 by 0.80 gives 0.75, or 75%.'},
      ],check:'Of 80 early survivors per 100 original units, 60 would be expected to remain in this model.'},
  ],
  assignment:{title:'Compare a survival table with a smooth model',brief:'Eight test units enter at zero. Failure times in hours are 100, 300, 300 and 600. Independent censoring times are 200, 300, 500 and 700 h. Count failures before censoring at tied times. Treat this as synthetic first-failure data.',
    deliverables:['Build a Kaplan–Meier risk table at each failure time and locate the first time survival is at most one half.','Estimate an exponential hazard and survival at 600 h using all exposure.','Compare the estimates at 600 h and describe two reasons to avoid a strong claim about wear-out from this sample.'],
    review:[
        {text:'The first factor is 7/8. One withdrawal at 200 h leaves six at risk at 300 h. Two fail together, contributing 4/6. The tied withdrawal then leaves three, and the 500 h withdrawal leaves two at 600 h.'},
        {text:'The last failure contributes 1/2. Survival is 0.875, about 0.5833 and about 0.2917 at the three failure times. The estimated median is 600 h.'},
        {text:'Total exposure is 3000 unit-hours, giving λ = 4/3000 per hour and S(600) = exp(−0.8) ≈ 0.4493.'},
        {text:'At 600 h the smooth survival exceeds the stepped estimate by about 0.158. Only two units remain at risk immediately before the last failure, so the final step depends heavily on one observation. A discrepancy with one fitted model does not identify an aging mechanism. Check duty comparability, withdrawal reasons and additional observations.'},
      ]},
  readings:[
    {title:'NIST Engineering Statistics Handbook, censoring',url:'https://www.itl.nist.gov/div898/handbook/apr/section1/apr131.htm',lookFor:'Distinguish scheduled end-of-test censoring from known failure times.'},
    {title:'NIST Engineering Statistics Handbook, Kaplan–Meier estimation',url:'https://www.itl.nist.gov/div898/handbook/apr/section2/apr215.htm',lookFor:'Follow the risk set and conditional factors of the product-limit estimate.'},
    {title:'NIST Engineering Statistics Handbook, maximum likelihood estimation',url:'https://www.itl.nist.gov/div898/handbook/apr/section4/apr412.htm',lookFor:'Compare failure and censored contributions to the likelihood.'},
  ],
} satisfies Week
