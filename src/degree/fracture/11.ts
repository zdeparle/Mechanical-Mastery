import figures from '../figures/fracture/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Weibull models and uncertainty',
  question:'A supplier reports a characteristic life of 2000 h. How soon could 5% of a population fail under the stated model?',
  goals:['Relate Weibull shape and scale to hazard and survival.','Obtain a low failure quantile and conditional survival over a later duty interval.','Use transformed data and sensitivity cases to expose uncertain extrapolations.'],
  needs:['Survival probabilities and censoring','Natural logarithms','Power-law slopes'],
  sections:[
    {title:'Interpret both parameters',steps:[
        {text:'Let η > 0 be a time scale and β > 0 a shape parameter for a two-parameter Weibull lifetime model. This model takes the time origin as zero without an added threshold duration. Check notation carefully because some sources swap the symbols used for shape and scale.',math:String.raw`S(t)=\exp[-(t/\eta)^\beta],\qquad h(t)=\frac{\beta}{\eta}\left(\frac{t}{\eta}\right)^{\beta-1}`},
        {text:'At t = η the survival probability is exp(−1) ≈ 0.368. Thus about 63.2% of the population has failed at its characteristic life under this model. Neither the median nor a low failure quantile generally equals η.'},
        {text:'The cumulative hazard −ln S(t) equals (t/η)ᵝ. Its derivative is the displayed hazard. At positive ages, shape below one gives decreasing hazard, one gives the constant-hazard exponential and values above one give increasing hazard. These trends are statistical descriptions. A mixture of production lots or exposure conditions can distort the apparent trend even with no change in an individual damage law.'},
      ]},
    {title:'Solve for the fraction that matters',steps:[
        {text:'Let tₚ be the time by which a fraction p has failed. Set S(tₚ) = 1 − p, take the logarithm and solve for time. For B10 life enter p = 0.10.',math:String.raw`t_p=\eta[-\ln(1-p)]^{1/\beta}`},
        {text:'At a fixed scale and small p, a larger β pushes early quantiles closer to η. Changing the estimated slope can therefore change a low-percentile decision substantially while all fitted curves cross the same characteristic point.'},
        {text:'For an item already in service at age t, use S(t + s)/S(t) for an additional interval s. This ratio depends on starting age whenever β differs from one. For example, raising a component’s age from η/2 to η adds cumulative hazard 1 − (1/2)ᵝ. The first half of that mission adds only (1/2)ᵝ. For β > 1 the second increment is larger.'},
      ]},
    {title:'Inspect the fit and its limitations',steps:[
        {text:'Transform positive times and estimated survival levels strictly between zero and one. A two-parameter Weibull model gives a straight line in the following coordinates, with slope β. Take time ratios against a fixed reference t₀ so logarithm arguments are dimensionless.',math:String.raw`\ln[-\ln S(t)]=\beta\ln(t/t_0)-\beta\ln(\eta/t_0)`},
        {text:'A two-point calculation illustrates the slope but cannot establish a population model. Use suitable plotting positions or estimates respecting censoring, inspect residual patterns and compare the implied failure process with material evidence. Fit censored data with an appropriate likelihood when estimating parameters.'},
        {text:'Separate uncertainty in β and η from lifetime scatter at a known pair. Varying one parameter while fixing the other demonstrates sensitivity. It is a confidence calculation only if the parameter set and its coverage come from a justified statistical procedure.'},
      ]},
    {title:'What does a censored observation contribute to a Weibull fit?',steps:[
      {text:'Suppose independent first-failure times follow a Weibull model with shape fixed at 2 by a separate calibration. Two units fail after 300 and 400 h. A third is still running at an independently scheduled cutoff of 500 h. All start new. Fit the scale η.'},
      {text:'Square the observed ages. If Z = T², the survival curve in this transformed time has constant rate 1/η² per squared hour.',
        math:'P(Z>z)=P(T>\\sqrt z)=\\exp(-z/\\eta^2)'},
      {text:'The exponential fit divides the number of failures by the total transformed exposure. Only two records contribute failures. All three contribute exposure.',
        math:'\\widehat\\eta=\\sqrt{\\frac{300^2+400^2+500^2}{2}}=500\\ \\mathrm h'},
      {text:'Dropping the surviving unit would give about 354 h. Entering a failure at its cutoff would give about 408 h. Neither preserves what the observation says. This shortcut requires a known shape. Three observations alone give little evidence for that assumption.'}
    ]},
  ],
  worked:[
    {title:'Recover shape from two survival levels',prompt:'An idealized survival curve gives S(500 h) = exp(−0.25) and S(1000 h) = exp(−1). Estimate η and β assuming an exact two-parameter Weibull model.',
      steps:[
        {text:'The second level identifies η = 1000 h because the negative log survival is one.'},
        {text:'At 500 h, (500/1000)ᵝ = 0.25. Taking logs gives β = ln(0.25)/ln(0.5) = 2.'},
        {text:'The fitted hazard increases in direct proportion to time. At 500 h it is 0.001 per hour.'},
      ],check:'Doubling time multiplies the negative log survival by four, consistent with the assumed shape.'},
    {title:'Compare two ages',prompt:'A component has η = 2000 h and β = 2. Compare a fresh unit surviving 1000 h with a 1000 h survivor reaching 2000 h.',
      steps:[
        {text:'A fresh unit has S(1000) = exp(−0.25) ≈ 0.7788.'},
        {text:'From age 1000 h to 2000 h the conditional probability is exp(−1)/exp(−0.25) = exp(−0.75) ≈ 0.4724.'},
        {text:'The same mission duration carries a lower conditional chance of completion at the later age under this model.'},
      ],check:'Their product equals exp(−1), the probability that a fresh unit reaches 2000 h through both successive intervals.'},
    {
      title:"Does a falling hazard mean each seal improves?",
      prompt:"A synthetic population starts with equal numbers from two seal lots. Within each lot lifetimes are exponential. The constant hazards are 0.0005 and 0.0020 per hour. Lot identity was omitted from a pooled plot. Could its declining hazard mimic a Weibull shape below one even though neither individual rate changes? Compare the initial hazard with the rate at 1000 h.",
      steps:[
        {text:"The initial rate weights the two hazards equally. At a later age, weight each lot by how many of its members remain exposed.",math:"h(0)=0.00125\\ \\mathrm{h^{-1}},\\qquad S(t)=\\tfrac12e^{-0.0005t}+\\tfrac12e^{-0.0020t}"},
        {text:"Only 37.09% of the initial population is expected to survive to 1000 h. Most survivors belong to the slower-failing lot.",math:"w_{\\rm slow}=\\frac{e^{-0.5}}{e^{-0.5}+e^{-2}}\\approx0.8176"},
        {text:"Average the hazards with these updated weights. A decreasing pooled rate is compatible with simple selection among survivors. Examine the two lot histories separately before assigning a wear mechanism.",math:"h(1000)=0.0005w_{\\rm slow}+0.0020(1-w_{\\rm slow})\\approx0.000774\\ \\mathrm{h^{-1}}"},
      ],
      check:"As age grows the slower lot dominates, so the pooled hazard approaches 0.0005 per hour. A Weibull hazard with shape strictly between zero and one approaches zero. The two models need not extrapolate alike.",
    },
  ],
  practice:[
    {kind:'number',label:'Failure fraction at characteristic life',unit:'%',value:63.2121,abs:0.01,slips:[
        {value:36.7879,feedback:'This is the percentage still surviving at the characteristic time.'},
      ],prompt:'For a two-parameter Weibull population of any positive shape, what percentage has failed by t = η?',hint:'The ratio t/η is exactly one. Compute the complement of survival.',
      solution:[
        {text:'The survival exponent is −1 regardless of β.'},
        {text:'The failure fraction is 1 − exp(−1) ≈ 0.63212, or 63.212%.'},
      ],check:'Because more than half have failed, the median occurs earlier than η.'},
    {kind:'number',label:'B10 life',unit:'h',value:324.593,abs:0.1,slips:[
        {value:1517.43,feedback:'This solves for 10% surviving, corresponding to 90% failed.'},
      ],prompt:'A population follows β = 2 and η = 1000 h. Find the time at which 10% have failed.',hint:'Set survival to 90% before taking the natural logarithm.',
      solution:[
        {text:'The equation is (t/1000)² = −ln(0.90).'},
        {text:'Hence t = 1000√(−ln(0.90)) ≈ 324.59 h.'},
      ],check:'This low failure quantile is well below the 1000 h characteristic time.'},
    {kind:'choice',correct:0,options:[
        {text:'Fitted hazard increases, with the cause unresolved.',feedback:'The fitted hazard varies as time to the power β − 1. Examine lot and temperature effects before attributing that trend to a mechanism.'},
        {text:'The slope identifies fatigue as the cause of failure.',feedback:'A probability law by itself cannot identify a fracture mechanism.'},
        {text:'All surviving units will fail at the characteristic time.',feedback:'The lifetime model describes a distribution, with nonzero survival beyond that time.'},
      ],prompt:'A Weibull lifetime fit gives shape parameter β > 1. The sample combines two lots operated at different temperatures. Which conclusion is justified?',hint:'Separate the fitted population trend from proof of a specific physical mechanism.',
      solution:[
        {text:'The sign of β − 1 determines the direction of change of the fitted hazard.'},
        {text:'Review failure definitions, histories, censored units and a stratified fit before linking that trend to an engineering cause.'},
      ],check:'Surface evidence and controlled tests can support a mechanism that a life plot alone cannot establish.'},
    {kind:'number',label:'Shape parameter',unit:'',value:3,abs:0.002,slips:[
        {value:8,feedback:'This is the ratio of cumulative hazards. It equals two raised to the shape.'},
      ],prompt:'Fitted negative log survival is 0.10 at 100 h and 0.80 at 200 h. Find β for a two-parameter Weibull model.',hint:'Divide the negative log survival values before taking the log of that ratio.',
      solution:[
        {text:'The ratio 0.80/0.10 is 8. The time ratio is 2.'},
        {text:'Solve 2ᵝ = 8 to obtain β = 3.'},
      ],check:'Tripling age would multiply negative log survival by 27 with this shape.'},
  ],
  assignment:{title:'Review a proposed early replacement time',brief:'A supplier gives characteristic life η = 2000 h and estimates β = 2 from a small test. For sensitivity only, also consider β = 1.5 and 2.5 at the same η. A planner proposes a 400 h replacement age and seeks no more than 5% failures before replacement for a fresh unit. Assume identical duty and no repair before 400 h.',
    deliverables:['Compute the B5 time in all three cases and screen the proposed age.','Compare the three estimates of survival through 1000 h and the conditional probability of reaching 2000 h from 1000 h.','Describe what evidence would convert this sensitivity study into a defensible statistical recommendation.'],
    review:[
        {text:'Using η[−ln(0.95)]^(1/β), the B5 values for β = 1.5, 2 and 2.5 are about 276.10, 452.96 and 609.61 h. At 400 h compute 1 − exp[−(400/2000)ᵝ]. Predicted failure fractions are about 8.56%, 3.92% and 1.77%, respectively. The first exceeds 5% and the other two fall below it.'},
        {text:'First-interval survival is about 0.7022, 0.7788 and 0.8380. Corresponding second-interval conditional survival is about 0.5239, 0.4724 and 0.4390.'},
        {text:'Each pair multiplies to exp(−1). For β = 2.5, the fraction of original units failing in the second interval is about 0.8380 − 0.3679 = 0.4701. The failure fraction among its starters is instead 1 − 0.4390 = 0.5610.'},
        {text:'Request raw time, censoring and mechanism records. Assess a compatible population model, the joint uncertainty in shape and scale, and the resulting lower confidence bound on the early quantile. The three hypothetical shapes do not establish confidence coverage.'},
      ]},
  readings:[
    {title:'NIST Engineering Statistics Handbook, Weibull distribution',url:'https://www.itl.nist.gov/div898/handbook/apr/section1/apr162.htm',lookFor:'Compare characteristic life, quantiles and hazard for the two-parameter Weibull family.'},
    {title:'NIST Engineering Statistics Handbook, Weibull plot',url:'https://www.itl.nist.gov/div898/handbook/eda/section3/weibplot.htm',lookFor:'Interpret the slope of a probability plot and examine deviations from linearity.'},
    {title:'NIST Engineering Statistics Handbook, reliability model assumptions',url:'https://www.itl.nist.gov/div898/handbook/apr/section2/apr23.htm',lookFor:'Check what evidence supports selection of a lifetime model.'},
  ],
} satisfies Week
