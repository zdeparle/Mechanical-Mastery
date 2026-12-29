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
        {text:'Frequent detection need not mean accurate sizing.',feedback:'A probability of calling a known flaw positive does not determine the error in sizing a detected flaw.'},
        {text:'High detection probability proves that the reported lengths are nearly unbiased.',feedback:'A method can detect most flaws while assigning systematically biased dimensions.'},
        {text:'A reading below 2 mm establishes a true size below 2 mm.',feedback:'A size-dependent underestimate can move a larger true length into a smaller reported interval.'},
        {text:'An absence of indications proves there are no flaws above 2 mm.',feedback:'High detection probability still leaves misses, and the posterior interpretation needs a prior and false-call model.'},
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
      prompt:'A simulated test runs for 900 s at 12 complete cycles per second, with the following fault in the exposure record. During one 150 s interval the apparatus continuously cycles but the specimen may have been unloaded for between 35 and 65 s. All remaining cycles were loaded. Take the timing bounds as exact whole-second values. Find the maximum possible number of loaded cycles.',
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
    },{count:['cycle','cycles','loaded cycles']})},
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
        {text:'Normalize to the survivors at the start.',math:String.raw`100(0.18/0.90)=20\%`},
      ],
      check:'The complementary chance of surviving to 500 h is 0.72/0.90 = 0.80. No constant-hazard assumption is needed.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two synthetic populations follow Weibull survival with common scale 800 h and shape parameters β_A = 1 and β_B = 3. No censoring or estimation uncertainty is at issue. How do survival probabilities compare at positive ages?',
      math:String.raw`S(t)=\exp[-(t/800)^\beta]`,
      correct:2,
      options:[
        {text:'A has higher survival at every age because its shape is smaller.',feedback:'At a positive age below the scale, raising a fraction to the third power reduces the cumulative hazard.'},
        {text:'B has higher survival at every age because its shape is larger.',feedback:'Above the scale, the cubic cumulative hazard grows faster than the linear one.'},
        {text:'B has higher survival before 800 h, equal survival at 800 h and lower survival after.',feedback:'The power comparison reverses as the normalized age passes through one.'},
        {text:'Survival is identical because equal scale means identical lifetime distributions.',feedback:'Scale fixes survival at one characteristic age. Shape affects other ages.'},
      ],
      hint:'Compare x and x³ first for 0 < x < 1, then for x > 1.',
      solution:[
        {text:'The normalized age is x = t/800. If 0 < x < 1 then x³ < x, so exp(−x³) is larger.',math:String.raw`S_A(800)=S_B(800)=e^{-1}`},
        {text:'For x > 1 the inequality reverses. A single common survival point cannot order both distributions over all ages.'},
      ],
      check:'At time zero both models also have survival one. The strict earlier ordering is for positive ages.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A laboratory coupon is believed to have reached a uniform remaining-ligament stress between 300 and 360 MPa at final separation. A synchronized force reading is 9.0 kN and thickness is 5.0 mm. Treat both measured values as exact and the intact region as rectangular. Find the smallest ligament width consistent with this average-stress interval.',
      label:'Minimum intact width', unit:'mm', value:5, abs:0.005,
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
      prompt:'A synthetic two-channel alarm has a shared power interruption probability of 0.03 over a mission. An interruption disables both channels for the mission. Given no interruption, channel miss probabilities are 0.10 and 0.20, independently. Either working channel suffices. Find total probability that no channel can supply an alarm, as a percentage.',
      label:'Mission failure probability', unit:'%', value:4.94, abs:0.005,
      slips:[
        {value:2,feedback:'This is the conditional probability of both independent misses when power remains available. Include the shared event.'},
        {value:5,feedback:'The shared event and powered branch are disjoint. Weight the joint miss term by the probability of no interruption.'},
      ],
      hint:'Partition the sample space into the shared interruption and its complement before using channel independence.',
      solution:[
        {text:'Partition missions by the shared power condition. The conditional miss probabilities describe only powered missions. Treating the two complete channel outcomes as independent would miss their common cause.',math:String.raw`P(F)=P(\text{outage})+P(\text{powered})P(F\mid\text{powered})`},
        {text:'With power the joint miss probability is 0.10 × 0.20 = 0.02.',math:String.raw`P(F)=0.03+(1-0.03)(0.02)`},
        {text:'The total is 0.0494, or 4.94%.'},
      ],
      check:'Total failure cannot fall below the 3% shared interruption probability even as the independent channel miss rates approach zero.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A finite-element stress concentration factor Kₜ = 2.4 is based on gross nominal stress at a smooth opening. A separate crack calibration for the same opening gives K_I = Yσ_g√(πa), with Y already incorporating the opening and σ_g defined as gross remote stress. Which substitution is consistent with that calibration?',
      correct:3,
      options:[
        {text:'Use Kₜ times σ_g with Y to include the local stress at the opening.',feedback:'The stated geometry factor already accounts for the opening relative to gross stress. A second multiplier repeats that effect.'},
        {text:'Replace Y by Kₜ because both factors are dimensionless.',feedback:'A smooth-notch peak ratio and a crack intensity correction are different calibrations despite sharing units.'},
        {text:'Use the remaining-ligament average stress because it is larger than gross stress.',feedback:'A larger stress on a different area changes the reference without updating the geometry factor.'},
        {text:'Insert gross remote stress directly with the specified Y and crack dimension.',feedback:'The supplied equation defines the reference stress and already includes the opening geometry.'},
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
      prompt:'In a prespecified matched-pair test, each pair compares original and revised teaching specimens under the same synthetic loading. Of 11 pairs, one ties and is excluded by design. The revised specimen has smaller response in 9 of the 10 remaining pairs. Under the null of independent fair signs, find the one-sided probability of at least 9 favorable signs as a percentage.',
      label:'One-sided tail', unit:'%', value:100*11/1024, abs:0.002,
      slips:[
        {value:100*10/1024,feedback:'The tail includes the case with ten favorable signs as well as exactly nine.'},
        {value:200*11/1024,feedback:'The direction was specified before the test. This doubles the requested one-sided tail.'},
      ],
      hint:'Apply the trial count after the stated tie rule and include all outcomes at least as favorable.',
      solution:[
        {text:'For ten fair signs there are 1024 equally likely sequences.',math:String.raw`P(X\ge9)=\frac{\binom{10}{9}+\binom{10}{10}}{2^{10}}`},
        {text:'A one-sided tail includes the observed nine favorable signs and the more extreme possibility of all ten. With nine favorable signs there are ten places for the single unfavorable sign. With all ten there is only one arrangement.',math:String.raw`\binom{10}{9}=10,\qquad\binom{10}{10}=1`},
        {text:'Convert the count of eleven qualifying sequences to percent.',math:String.raw`100(11/1024)=1.0742\%`},
      ],
      check:'This tail addresses a directional paired change under the null model. It is not a posterior probability of the hypothesized mechanism.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'In a fictional bracket review, the terminal force record is consistent with two possible remaining-section sizes. A prior negative inspection has high sensitivity for one candidate crack size and low sensitivity for the other. The sensitivity is below unity for both. No prior size distribution is available. Which inference is supported?',
      correct:1,
      options:[
        {text:'The high-sensitivity size is impossible after a negative inspection.',feedback:'A nonzero miss probability means even that size can produce a negative result.'},
        {text:'The miss favors the less detectable size without fixing posterior odds.',feedback:'The likelihood of a miss depends on size, and the data alone do not supply the earlier relative probability of the two hypotheses.'},
        {text:'Both sizes are equally probable because each passes the terminal force comparison.',feedback:'Compatibility is not equal probability. Detection evidence can favor one size.'},
        {text:'The low-sensitivity case is proved because the larger miss probability normalizes to one.',feedback:'A likelihood comparison alone does not establish certainty, particularly when both likelihoods are positive.'},
      ],
      hint:'Compare the probability of the observed inspection result under each possible size, then identify what is needed to invert the conditioning.',
      solution:[
        {text:'For a given flaw size a the negative likelihood is',math:String.raw`P(-\mid a)=1-P_{\rm det}(a)`},
        {text:'The ratio of these likelihoods updates a prior odds ratio. Preserve both size histories and note which evidence could discriminate between them.'},
      ],
      check:'If the two candidates referred to different inspection access conditions, detection calibration would also need to match those conditions.',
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
        {text:'Normalize the true-positive group by all positive calls.',math:String.raw`100P(D\mid+)=100(720/1272)=56.604\%`},
      ],
      check:'The high population share of sound specimens makes even a modest false-call probability important to this interpretation.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A finite-life curve measures cycles to a first 0.5 mm surface indication. A separate propagation study measures cycles from a verified 0.5 mm indication to a 2 mm depth limit. Before adding those two times to represent one duty history, what is most important to verify?',
      correct:2,
      options:[
        {text:'That both fits used the same number of specimens at each load.',feedback:'Equal sample counts do not imply that the two endpoint definitions and operating histories connect.'},
        {text:'That both data sets used the same time scale on the fitted plots.',feedback:'Matching plot scales cannot establish the crack shape, detection convention or loading at the handoff.'},
        {text:'That the stages join at the same crack state under matched duty.',feedback:'A 0.5 mm surface extent can differ from 0.5 mm depth. Compatibility must be demonstrated before combining stages.'},
        {text:'That the propagation study has a larger numerical cycle count.',feedback:'Either stage may dominate depending on the model and conditions. Relative magnitude does not establish comparability.'},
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
        {text:'The cumulative failure probability is one minus survival.',math:String.raw`100\widehat F(7)=100(1-5/9)=44.44\%`},
      ],
      check:'The failure at 9 h and censor at 12 h make no contribution to this earlier estimate.',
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
        {text:'The no-interruption mission reliabilities are equal, although long-run availability can differ.',feedback:'The first failure ends this mission, so the later repair duration does not enter its success probability.'},
        {text:'Faster repair raises the chance of avoiding an interruption.',feedback:'Rapid restoration shortens downtime after an interruption but cannot undo that first event.'},
        {text:'Equal failure rates imply equal availability.',feedback:'Availability also depends on time spent in the failed state and therefore on restoration.'},
        {text:'The slower machine has better no-interruption reliability because repair time reduces exposure.',feedback:'The specified mission begins with a functional machine and ends at the first interruption.'},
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
        {text:'Assign the full difference to the intended change in humidity.',feedback:'Changing exposure at the same time makes the comparison confounded.'},
        {text:'Divide every result by distance and declare any residual difference due only to humidity.',feedback:'A per-distance normalization assumes a proportional response that has not been established.'},
        {text:'Repeat only the high-humidity, long-distance group with more specimens.',feedback:'More repeated observations at one condition cannot separate humidity and distance effects.'},
        {text:'Randomize replicated trials of both humidities at each distance under matched loads.',feedback:'A crossed comparison separates the two effects and permits checking whether the humidity contrast changes with distance.'},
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
        {text:'Subtract the exponents of the two survival terms.',math:String.raw`100e^{-0.9^2+0.5^2}=100e^{-0.56}=57.121\%`},
      ],
      check:'A fresh unit’s 400 h survival would be larger. Increasing hazard makes the current age relevant.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A fictional coupon record admits two earlier depth hypotheses only. Before inspection, probabilities were 0.60 for a smaller depth and 0.40 for a larger one. Detection sensitivity under the recorded conditions was 0.30 for small and 0.85 for large. A negative call was recorded. Both histories remain equally consistent with the later terminal observations. Find the updated probability of the larger earlier depth as a percentage.',
      label:'Larger-depth probability', unit:'%', value:12.5, abs:0.005,
      slips:[
        {value:15,feedback:'This is the chance of a miss given the larger depth. Use both prior probabilities and both miss rates.'},
        {value:6,feedback:'The joint probability of large depth and a miss is 0.06. Normalize by the combined negative likelihood.'},
      ],
      hint:'Multiply each prior by the likelihood of the actual negative result under that size.',
      solution:[
        {text:'The negative-call contributions are 0.60 × 0.70 = 0.42 for small and 0.40 × 0.15 = 0.06 for large.',math:String.raw`P(-)=0.42+0.06=0.48`},
        {text:'Normalize the larger-depth contribution.',math:String.raw`100P(L\mid-)=100(0.06/0.48)=12.5\%`},
      ],
      check:'The negative result reduces the larger-depth probability from 40% to 12.5%. It cannot exclude that history under the assigned detection model.',
    }},
  ],
} satisfies Assessment
