import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Failure analysis and reliability · Final B', minutes:160,
  description:'Test a proposed correction against independent synthetic records. Keep the evidence for a mechanism separate from the probability of a future outcome.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'An inspection study estimates a high probability of detecting flaws of length at least 2 mm. Sizing trials for detected flaws show a systematic under-reporting of length that varies with surface curvature. Which conclusion is supported by the detection study alone?',
      correct:0,
      options:[
        {text:'The call frequency leaves the sizing accuracy undetermined.',feedback:'A probability of calling a known flaw positive does not determine the error in sizing a detected flaw.'},
        {text:'The detection rate establishes small bias in reported lengths.',feedback:'A method can detect most flaws while assigning systematically biased dimensions.'},
        {text:'A reported length below 2 mm places true length below 2 mm.',feedback:'A size-dependent underestimate can move a larger true length into a smaller reported interval.'},
        {text:'A negative call excludes flaws longer than 2 mm.',feedback:'High detection probability still leaves misses, and the posterior interpretation needs a prior and false-call model.'},
      ],
      hint:'Write the event used to measure detection and the quantity used to measure sizing error.',
      solution:[
        {text:'Detection uses the probability of a call conditional on the true flaw and test conditions. Sizing uses reported minus reference length for called cases.'},
        {text:'Use representative curvature and reference measurements to estimate the sizing bias separately. Carry uncertainty into any later size-based comparison.'},
      ],
      check:'A study restricted to flat reference panels may not represent sizing on curved surfaces.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'Two synthetic constant-stress creep tests use the same fitted activation model. Absolute temperatures are 500 and 550 K and Q/R = 6000 K. All other factors are unchanged. Find the ratio of the higher-temperature steady strain rate to the lower-temperature rate.',
      math:String.raw`\dot\varepsilon=A\sigma^n\exp[-Q/(RT)]`,
      label:'Rate ratio', unit:'', value:Math.exp(6000*(1/500-1/550)), abs:0.003,
      slips:[
        {value:Math.exp(6000*(1/550-1/500)),feedback:'The sign in each exponent is negative. The higher temperature gives a less negative exponent and a larger rate.'},
        {value:1.1,feedback:'This is the temperature ratio. The fitted relation is exponential in inverse absolute temperature.'},
      ],
      hint:'Divide the two equations at common stress and simplify the difference in exponents.',
      solution:[
        {text:'The prefactor and stress terms cancel.',math:String.raw`\frac{\dot\varepsilon_{550}}{\dot\varepsilon_{500}}=\exp[6000(1/500-1/550)]`},
        {text:'The exponent is about 1.09091, giving a ratio of 2.977.'},
      ],
      check:'The estimate is a ratio of steady rates inside an assigned fit. It does not by itself give a rupture-life ratio.',
    }},
    {week:'01',task:discrete({
      kind:'number',
      prompt:'A simulated test runs for 900 s at 12 complete cycles per second, with the following fault in the exposure record. During one 150 s interval the apparatus keeps cycling while the specimen is unloaded for at least 35 s and at most 65 s. Disengagement and re-engagement occur at cycle boundaries. All other cycles are loaded. Find the maximum possible number of loaded cycles.',
      label:'Maximum exposure', unit:'cycles', value:10380, abs:0,
      slips:[
        {value:10020,feedback:'The maximum unloaded time gives the minimum loaded exposure. Use the smallest interruption for the upper bound.'},
        {value:9000,feedback:'Only part of the 150-second uncertain interval could be unloaded. The remaining exposure within that interval counts.'},
      ],
      hint:'Keep the verified exposure and the uncertain part of the record as separate intervals.',
      solution:[
        {text:'Outside the uncertain interval all 750 seconds count. Within it, at most 115 seconds count.',math:String.raw`t_{\max}=750+(150-35)=865\ \mathrm s`},
        {text:'Apply the measured cycle rate.',math:String.raw`n_{\max}=12(865)=10380\ \mathrm{cycles}`},
      ],
      check:'The smallest compatible count is 10 020 cycles. Total rig motion of 10 800 cycles exceeds both loaded counts.',
    },{count:['cycle', 'cycles', 'loaded cycles', 'load cycle', 'load cycles']})},
    {week:'10',task:{
      kind:'number',
      prompt:'A synthetic deployment model gives survival S(300 h) = 0.90 and S(500 h) = 0.72 for the same failure endpoint. A device has already survived 300 h. What is the conditional probability of its first failure by 500 h, as a percentage? No repairs or resets occur.',
      label:'Conditional failure probability', unit:'%', value:20, abs:0.005,
      slips:[
        {value:18,feedback:'This is the unconditional percentage of the original population failing between the two ages. Condition on survival to 300 h.'},
        {value:28,feedback:'This includes earlier failures. They are excluded by the known survival to the starting age.'},
      ],
      hint:'Express the event as a fraction of those still operating at 300 hours.',
      solution:[
        {text:'The intervening failure mass is the decrease in survival.',math:String.raw`P(300<T\le500)=0.90-0.72=0.18`},
        {text:'Normalize to the survivors at the start.',math:'P(T\\le500\\mid T>300)=\\frac{0.18}{0.90}=0.20=20\\%'},
      ],
      check:'The complementary chance of surviving to 500 h is 0.72/0.90 = 0.80. No constant-hazard assumption is needed.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two synthetic bearing populations follow the fitted survival curves below, with t in hours. Use these models for ages from zero to 1800 h. At what strictly positive age do their survival probabilities agree, and which population has higher survival between zero and that age?',
      math:'S_A(t)=e^{-t/600},\\qquad S_B(t)=e^{-(t/900)^2}',
      options:[
        {text:'400 h, with A higher beforehand', feedback:'The value 400 h comes from reversing the roles of the two scales. At 400 h the exponents have magnitudes about 0.67 and 0.20, so there is no tie.'},
        {text:'1350 h, with A higher beforehand', feedback:'The crossing time fits. At 600 h the exponent for B is −4/9, closer to zero than A’s −1.'},
        {text:'1350 h, with B higher beforehand', feedback:'The quadratic cumulative hazard is smaller at first and catches the linear one at 1350 h.'},
        {text:'400 h, with B higher beforehand', feedback:'B does lead initially. At 400 h its cumulative hazard is still smaller than A’s. Square the scale of the quadratic term when solving for the crossing.'},
      ],
      correct:2,
      hint:'The exponential is one-to-one. Equate its arguments, remove the zero-age solution and compare the arguments at one earlier age.',
      solution:[
        {text:'Equal survival requires equal cumulative hazards. For positive age, divide both expressions by t.', math:'\\frac{t}{600}=\\frac{t^2}{900^2}\\quad\\Longrightarrow\\quad t=\\frac{900^2}{600}=1350\\ \\mathrm h'},
        {text:'The cumulative hazard of B divided by that of A is t/1350. Before the crossing, B accumulates less hazard and has the higher survival probability.', math:'\\frac{-\\ln S_B(t)}{-\\ln S_A(t)}=\\frac{t}{1350}'},
      ],
      check:'At 1350 h both survival fractions are exp(−2.25). At 1800 h the exponents are −3 and −4 respectively, so A has overtaken B.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A laboratory coupon is believed to have reached a uniform remaining-ligament stress between 300 and 360 MPa at final separation. A synchronized force reading is 9.0 kN and thickness is 5.0 mm. Treat both measured values as exact and the intact region as rectangular. Find the smallest ligament width consistent with this average-stress interval.',
      label:'Minimum intact width', unit:'mm', value:5, abs:0, context:'length limit',
      limitFeedback:{
        below:"The inferred stress exceeds the top of the stated range. Multiply your width by the ligament thickness and divide the measured force by that area.",
        above:"The ligament could be narrower. At fixed force the highest allowed stress gives the smallest intact area. Divide that area by thickness to find the width."
      },
      slips:[
        {value:6,feedback:'The lower stress bound gives the largest compatible area. Use the upper stress bound for minimum width.'},
        {value:25,feedback:'This is the smallest intact area in mm². Divide by the measured thickness to obtain width.'},
      ],
      hint:'Solve the average stress formula for width before choosing the bounding stress.',
      solution:[
        {text:'For the stated area the width decreases as stress increases.',math:String.raw`w=P/(t\sigma)`},
        {text:'Use the 360 MPa upper endpoint.',math:String.raw`w_{\min}=9000/(5\cdot360)=5.00\ \mathrm{mm}`},
      ],
      check:'The inferred interval is 5 to 6 mm. An independent width outside that interval would challenge one or more assumptions of the reconstruction.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'In a synthetic test rig either of two loggers can preserve the record. A shared power interruption disables both. Given uninterrupted power, the loggers lose the record independently with probabilities 0.10 and 0.20. Across all runs, 6.90% lose both records. Treat the rates as exact and assume these are the only loss paths. On what percentage of runs is power interrupted?',
      label:'Power interruptions', unit:'%', value:5, abs:0.005,
      slips:[
        {value:4.9, feedback:'Subtracting two percentage points assigns the independent branch to every run. Only runs with power enter that branch.'},
        {value:6.9, feedback:'This is the overall loss rate. Even uninterrupted power leaves a chance of two independent logger losses.'},
      ],
      hint:'Power availability changes the number of runs exposed to the two independent logger losses. Express both branches in terms of the same unknown.',
      solution:[
        {text:'Let q denote interruption probability. Both loggers lose the record in every interrupted run and in 2% of the remaining runs.', math:'0.069=q+(1-q)(0.10)(0.20)'},
        {text:'Each unit of probability moved from powered to interrupted runs increases total loss by 0.98. Solve for that shift.', math:'q=\\frac{0.069-0.020}{1-0.020}=0.050=5.00\\%'},
      ],
      check:'Out of 1,000 runs in expectation, 50 lose power and 19 of the remaining 950 lose both records. Their sum recovers the stated 69 losses.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A finite-element stress concentration factor Kₜ = 2.4 is based on gross nominal stress at a smooth opening. A separate crack calibration for the same opening gives K_I = Yσ_g√(πa), with Y already incorporating the opening and σ_g defined as gross remote stress. Which substitution is consistent with that calibration?',
      correct:3,
      options:[
        {text:'Use Y with gross stress multiplied by Kₜ.',feedback:'The stated geometry factor already accounts for the opening relative to gross stress. A second multiplier repeats that effect.'},
        {text:'Use Kₜ in place of Y with gross stress.',feedback:'A smooth-notch peak ratio and a crack intensity correction are different calibrations despite sharing units.'},
        {text:'Use Y with the average remaining-ligament stress.',feedback:'A larger stress on a different area changes the reference without updating the geometry factor.'},
        {text:'Use Y with the original gross stress.',feedback:'The supplied equation defines the reference stress and already includes the opening geometry.'},
      ],
      hint:'Check how the calibration defines its input stress and which geometry effects it already contains.',
      solution:[
        {text:'The nominal stress for the crack law is σ_g. Using Kₜσ_g instead would multiply its intensity by 2.4 at the same crack length.'},
        {text:'Use the crack-specific geometry function with its stated stress and length convention. Keep the smooth-notch stress calculation as a distinct comparison.'},
      ],
      check:'A different calibration based on local stress could be valid if its factor had been derived on that basis.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'Paired tests compare the wear depths of an original insert and a revised one. The differences below are original minus revised in μm. Before testing, the team defined a favorable result as lower wear on the revised insert and set a rule to exclude pairs with absolute difference at most 2 μm. Under the null, conditional on which pairs are retained, their signs are independent and equally likely. Find the one-sided probability of at least as many favorable signs as observed. Report a percentage.',
      math:'(+7,-3,+2,+8,-2,+5,+1,+4,-6,+9,+3)\\ \\mathrm{\\mu m}',
      label:'One-sided tail', unit:'%', value:14.453125, abs:0.002,
      slips:[
        {value:10.9375, feedback:'The probability of exactly six favorable signs omits the seven- and eight-sign outcomes.'},
        {value:11.328125, feedback:'Using every signed reading gives eight positive signs out of eleven. Both boundaries belong to the excluded band, as does the +1 μm pair.'},
      ],
      hint:'Mark the excluded pairs before counting the signs. In the retained group, enumerate every count at least as favorable as the observed one.',
      solution:[
        {text:'Exclude +2, −2 and +1 μm. Positive differences favor the revision. Six of the eight retained pairs are positive.', math:'X\\sim\\mathrm{Binomial}(8,1/2)'},
        {text:'Six, seven and eight favorable signs all count in this tail. Among the 256 equally likely sequences, the unfavorable signs can occupy two places, one place or none.', math:'P(X\\ge6)=\\frac{\\binom82+\\binom81+\\binom80}{2^8}=\\frac{37}{256}'},
        {text:'Convert the tail to a percentage.', math:'\\frac{37}{256}=0.14453125=14.453125\\%'},
      ],
      check:'Exactly six favorable signs account for 28 sequences. The other nine make this tail larger than that single probability. The test uses direction after screening and says nothing about mean wear reduction.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A simulated bracket fails at a load consistent with two crack growth histories. They predict different crack sizes at an earlier inspection that found no crack. The inspection had high sensitivity for one predicted size and low sensitivity for the other. Both were below 100%. No prior odds are available. Which inference is supported?',
      correct:1,
      options:[
        {text:'A negative inspection rules out the more detectable size.',feedback:'A nonzero miss probability means even that size can produce a negative result.'},
        {text:'A miss favors the less detectable size without determining posterior odds.',feedback:'The likelihood of a miss depends on size, and the data alone do not supply the earlier relative probability of the two hypotheses.'},
        {text:'Matching the terminal load gives both sizes equal probability.',feedback:'Compatibility is not equal probability. Detection evidence can favor one size.'},
        {text:'The larger miss likelihood normalizes to certainty for the less detectable size.',feedback:'A likelihood comparison alone does not establish certainty, particularly when both likelihoods are positive.'},
      ],
      hint:'Under each history, how likely was a miss at the time of inspection? What other information would you need to compare the probabilities of the histories after that miss?',
      solution:[
        {text:'For each history, use its predicted crack size a at the earlier inspection. A miss M has probability equal to one minus the detection probability.',math:String.raw`P(M\mid a)=1-P_{\rm det}(a)`},
        {text:'Call the histories L and H for low and high sensitivity. A miss is more likely under L, so the likelihood ratio exceeds one. It raises the odds of L relative to H. The final odds still depend on the starting odds.',math:String.raw`\frac{P(L\mid M)}{P(H\mid M)}=\frac{P(L)}{P(H)}\,\frac{P(M\mid L)}{P(M\mid H)}`},
      ],
      check:'If both histories predicted the same size at the earlier inspection under identical conditions, a miss would leave their odds unchanged even if the cracks grew at different rates later.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A fictional coupon model is in plane stress with elastic modulus 72 GPa and measured energy release rate 2.0 kJ/m². For mode I linear elasticity, infer the positive opening intensity.',
      math:String.raw`G=K_I^2/E`,
      label:'Opening intensity', unit:'MPa·√m', value:12, abs:0.005,
      slips:[
        {value:144,feedback:'That is the numerical value of intensity squared after expressing the result in MPa²·m. Take the positive square root.'},
        {value:Math.sqrt(72e9*2)/1e6,feedback:'The energy release is given in kilojoules per square meter. Convert to joules before using pascals.'},
      ],
      hint:'Place energy per area and elastic modulus in compatible SI units before taking a square root.',
      solution:[
        {text:'Use 2000 J/m² and 72 × 10⁹ Pa.',math:String.raw`K_I=\sqrt{GE}=\sqrt{2000(72\cdot10^9)}=12\cdot10^6\ \mathrm{Pa}\sqrt{\mathrm m}`},
        {text:'Convert the stress component to MPa. The intensity is 12 MPa·√m.'},
      ],
      check:'Squaring 12 MPa·√m and dividing by 72 000 MPa gives 0.002 MPa·m, or 2000 J/m².',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A synthetic inspector calls a specimen positive in 90% of cases with a defined flaw and 6% of cases without it. The flaw is present in 8% of the population. Given a positive call on a random specimen, find the probability that the defined flaw is actually present, as a percentage.',
      label:'Positive predictive probability', unit:'%', value:100*.08*.9/(.08*.9+.92*.06), abs:0.01,
      slips:[
        {value:90,feedback:'Sensitivity conditions on a known flaw. The reported positive group also contains false calls on sound specimens.'},
        {value:7.2,feedback:'This is the fraction of the entire population that is both positive and flawed. Divide by all positive calls.'},
      ],
      hint:'Use a hypothetical count of 10 000 specimens and form the two groups of positive calls.',
      solution:[
        {text:'Among 800 flawed specimens there would be 720 positive calls. Among 9200 sound specimens there would be 552.',math:String.raw`P(+)=0.08(0.90)+0.92(0.06)=0.1272`},
        {text:'Normalize the true-positive group by all positive calls.',math:'P(D\\mid+)=\\frac{0.0720}{0.1272}\\approx56.604\\%'},
      ],
      check:'The high population share of sound specimens makes even a modest false-call probability important to this interpretation.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A finite-life curve measures cycles to a first 0.5 mm surface indication. A separate propagation study measures cycles from a verified 0.5 mm indication to a 2 mm depth limit. Before adding those two times to represent one duty history, what is most important to verify?',
      correct:2,
      options:[
        {text:'Equal specimen counts for the two fits at each load',feedback:'Equal sample counts do not imply that the two endpoint definitions and operating histories connect.'},
        {text:'Common time scales for the two fitted plots',feedback:'Matching plot scales cannot establish the crack shape, detection convention or loading at the handoff.'},
        {text:'Matching crack state and duty at the connection',feedback:'A 0.5 mm surface extent can differ from 0.5 mm depth. Compatibility must be demonstrated before combining stages.'},
        {text:'A longer cycle count for propagation than for initiation',feedback:'Either stage may dominate depending on the model and conditions. Relative magnitude does not establish comparability.'},
      ],
      hint:'Identify the physical state that would be passed from the first model to the second.',
      solution:[
        {text:'A nominally equal number may describe different dimensions or detection thresholds. Document the crack shape, measuring convention and duty at the connection.'},
        {text:'Check that no cycles are double counted and no interval is omitted. If the first endpoint cannot initialize the second model, report the stages separately.'},
      ],
      check:'Cycles to first detectable indication and cycles to material separation are different endpoints even when both are labeled fatigue life.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A sample of six independent seals has failure times 3, 7 and 9 h and right-censoring times 4, 5 and 12 h. With no delayed entries, find the Kaplan–Meier cumulative failure probability immediately after the failure at 7 h, as a percentage.',
      label:'Estimated failure probability', unit:'%', value:100*(1-(5/6)*(2/3)), abs:0.01,
      slips:[
        {value:100*5/9,feedback:'This is estimated survival after 7 h. Report its complement.'},
        {value:100*2/6,feedback:'The two earlier censors reduce the risk set at the second failure. A raw count over the initial six misses this change.'},
      ],
      hint:'Draw the risk set just before 3 h and then just before 7 h, excluding previous failures and censors.',
      solution:[
        {text:'Six are at risk at 3 h. Three remain at risk at 7 h after the first failure and two intervening censors.',math:String.raw`\widehat S(7)=(5/6)(2/3)=5/9`},
        {text:'The cumulative failure probability is one minus survival.',math:'\\widehat F(7)=1-\\frac59=\\frac49\\approx44.44\\%'},
      ],
      check:'The seals observed until 9 h and 12 h are both at risk just before 7 h. Their later event times add no further multiplier to the estimate at 7 h.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A closed repeating stress history follows the turning points 0 → 180 → 60 → 120 → 0 MPa. Under the assigned nested-cycle rule, the inner 60-to-120 excursion counts as one complete cycle and removing it leaves the outer 0-to-180 cycle. Matched constant-amplitude tests at those respective ranges give lives of 200 000 and 20 000 cycles. Find the linear damage index accumulated by 4000 complete histories.',
      label:'Damage index', unit:'', value:0.22, abs:0.0005,
      slips:[
        {value:0.2,feedback:'This uses the outer cycle alone. The smaller inner cycle also contributes once per history.'},
        {value:0.44,feedback:'The supplied counts are complete cycles per history. Do not count both turning points as separate full cycles.'},
      ],
      hint:'Apply each matched endpoint life to the assigned complete-cycle count before summing.',
      solution:[
        {text:'Each complete history contributes one inner and one outer cycle.',math:String.raw`D=4000/200000+4000/20000`},
        {text:'Add the two dimensionless contributions.',math:String.raw`D=0.02+0.20=0.22`},
      ],
      check:'The larger-range cycle contributes ten times as much per history under this model. The damage sum is not a failure probability.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'Two machines have independent exponential times to failure with the same rate λ. One is restored rapidly after each failure, the other slowly. Both start functional. A mission is successful only if there is no interruption for time t. Under this definition, what follows?',
      correct:0,
      options:[
        {text:'Mission reliability matches and long-run availability can differ.',feedback:'The first failure ends this mission, so the later repair duration does not enter its success probability.'},
        {text:'Faster repair raises mission reliability and long-run availability.',feedback:'Rapid restoration shortens downtime after an interruption but cannot undo that first event.'},
        {text:'Equal failure rates give equal mission reliability and availability.',feedback:'Availability also depends on time spent in the failed state and therefore on restoration.'},
        {text:'Slower repair raises mission reliability by reducing operating exposure.',feedback:'The specified mission begins with a functional machine and ends at the first interruption.'},
      ],
      hint:'Locate the first event that ends a successful mission, then ask whether a repair can precede it.',
      solution:[
        {text:'Both time-to-first-failure models give',math:String.raw`R(t)=P(T>t)=e^{-\lambda t}`},
        {text:'A recovery process is relevant to the fraction of time a system is ready over repeated operation. It cannot change the uninterrupted first mission after that failure occurs.'},
      ],
      check:'An alternative definition allowing a limited outage would require repair-time information and could lead to another ranking.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'During one tensile cycle of a simulated coupon the stress ratio R = σ_min/σ_max is 0.25. The geometry and crack length are constant within the cycle, and the opening intensity is proportional to tensile stress. A range ΔK = 12 MPa·√m is reported. Find the maximum intensity.',
      label:'Peak intensity', unit:'MPa·√m', value:16, abs:0.005,
      slips:[
        {value:12,feedback:'The minimum intensity is positive. The range falls below the maximum.'},
        {value:48,feedback:'The stress ratio relates minimum to maximum, not range to maximum. Divide the range by 1 − R.'},
      ],
      hint:'Relate the minimum to the peak first, then subtract to obtain the range.',
      solution:[
        {text:'Use the same positive multiplier for both stresses because neither geometry nor crack size changes during this cycle. That multiplier cancels in the ratio, even though its numerical value is unknown.',math:String.raw`K_{\max}=C\sigma_{\max},\quad K_{\min}=C\sigma_{\min},\qquad K_{\min}/K_{\max}=R`},
        {text:'At fixed geometry the intensity ratio equals the stress ratio.',math:String.raw`K_{\min}=0.25 K_{\max},\qquad \Delta K=(1-0.25)K_{\max}`},
        {text:'Use the supplied range.',math:String.raw`K_{\max}=12/0.75=16\ \mathrm{MPa}\sqrt{\mathrm m}`},
      ],
      check:'A minimum intensity of 4 MPa·√m gives the measured difference of 12 MPa·√m.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A comparative wear program changes humidity and sliding distance at the same time. The high-humidity group has more mass loss but also traveled twice as far. No validated distance scaling has been demonstrated for these materials. Which follow-up most directly tests a humidity contribution?',
      correct:3,
      options:[
        {text:'Use the difference between the original groups as the humidity effect.',feedback:'Changing exposure at the same time makes the comparison confounded.'},
        {text:'Normalize by distance and attribute the remaining difference to humidity.',feedback:'A per-distance normalization assumes a proportional response that has not been established.'},
        {text:'Expand the high-humidity sample at the longer sliding distance.',feedback:'More repeated observations at one condition cannot separate humidity and distance effects.'},
        {text:'Randomize replicated tests of both humidities at each distance under matched loads.',feedback:'A crossed comparison separates the two effects and permits checking whether the humidity contrast changes with distance.'},
      ],
      hint:'Ask which comparisons would hold distance fixed while changing only humidity.',
      solution:[
        {text:'The existing two groups identify only a combined difference. They cannot isolate the humidity effect without a model for distance.'},
        {text:'Run both humidity levels at matching exposures and preserve material and loading records. Use replicated differences to estimate variability and examine interactions.'},
      ],
      check:'A real environmental effect and a distance effect may coexist, so an investigation should allow both contributions.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A synthetic two-parameter Weibull lifetime model has survival S(t) = exp[−(t/1000)²], with t in hours. Given survival through 500 h, find the probability of continuing without a first failure to 900 h as a percentage.',
      label:'Conditional survival', unit:'%', value:100*Math.exp(-.56), abs:0.01,
      slips:[
        {value:100*Math.exp(-.81),feedback:'This is survival from time zero. Divide by the survival probability at the known starting age.'},
        {value:100*Math.exp(-.16),feedback:'That treats the next 400 h as a new unit’s lifetime. The assigned Weibull shape has age-dependent hazard.'},
      ],
      hint:'Apply the conditional survival ratio before simplifying the two exponential terms.',
      solution:[
        {text:'Reaching 900 h implies having reached 500 h.',math:String.raw`P(T>900\mid T>500)=S(900)/S(500)`},
        {text:'The two survival probabilities refer to ages measured from the original start. Their ratio restricts the population to devices still running after 500 h. Replacing both ages by the extra 400 h would describe an unaged device.',math:String.raw`\frac{S(900)}{S(500)}=\frac{\exp[-(900/1000)^2]}{\exp[-(500/1000)^2]}`},
        {text:'Subtract the exponents of the two survival terms.',math:'e^{-0.9^2+0.5^2}=e^{-0.56}\\approx57.121\\%'},
      ],
      check:'A fresh unit’s 400 h survival would be larger. Increasing hazard makes the current age relevant.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'Two mutually exclusive histories exhaust a simulated crack review. Immediately before the first inspection their probabilities were 0.75 for a shallow crack and 0.25 for a deep crack. Detection probabilities were 0.20 and 0.80 respectively. A later surface feature appears with probability 0.15 under the shallow history and 0.90 under the deep one. Within each history the two observations are independent. Inspection was negative and the feature appeared. Find the updated probability of the deep history as a percentage.',
      label:'Updated deep probability', unit:'%', value:33.333333333333336, abs:0.005,
      slips:[
        {value:7.6923076923076925, feedback:'A negative inspection alone gives this result. The later feature is six times as likely under the deep history.'},
        {value:66.66666666666667, feedback:'The feature alone gives this probability. The inspection miss is more likely under the shallow history and also needs to enter the weights.'},
      ],
      hint:'Write the probability of seeing both recorded outcomes under each history. The inspection entry is a miss, while the later feature is present.',
      solution:[
        {text:'A miss has probability 0.80 for a shallow crack and 0.20 for a deep one. Weight the joint likelihood in each branch by the prior.', math:'w_S=0.75(0.80)(0.15)=0.090'},
        {text:'The later feature favors the deep history despite its smaller chance of a miss.', math:'w_D=0.25(0.20)(0.90)=0.045'},
        {text:'Divide the deep branch by the total weight of records like this one.', math:'\\frac{0.045}{0.090+0.045}=\\frac13\\approx33.333\\%'},
      ],
      check:'Prior deep-to-shallow odds of 1 to 3 fall by a factor of four after the miss and rise by a factor of six after the feature. The final odds are 1 to 2. A dependence between observations within a history would require their joint likelihood.',
    }},
  ],
} satisfies Assessment
